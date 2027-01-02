"""How fast a heart beats: data/hearts.csv, PanTHERIA, and for birds AVONET and the fires of burn.json -> src/data/beat.json.

    python3 data/make/beat.py RAW          then data/make/build.py, for how they are built

RAW holds, as for burn.py: pantheria.rda (weight of the grown, longest known life, fire at rest), mdd.csv (English names), mammal.tre.

data/hearts.csv holds one row for each measurement, as two free collections give them (both CC BY 4.0):
  Storlund 2021   69 mammals, by the electric trace of the heart: Table S1 of doi.org/10.3389/fphys.2021.690029
  He 2023         mammals of 10 kg and more, awake: github.com/stacyderuiter/mammal-allometry, for doi.org/10.14814/phy2.15698
The 32 birds come by hand from one paper each, all of them at rest: asleep or at night, on the nest, or long undisturbed, read from afar; only the albatross was awake, on the water. A bird
without a weight in its paper has the usual one of its kind. how: night (asleep or dark), nest (sitting on eggs), quiet (long undisturbed), lowest (the lowest of the day), sea (awake on
the water). The shag of South Georgia and the white tern of the Seychelles stand under the names that AVONET has for them. Left out: birds that were held or had just been caught, chicks, and a list of round numbers that names no measurement. Longest
known lives: AnAge (CC BY 3.0, doi.org/10.1093/nar/gkad927). Most are of wild birds with rings. Blood in a beat: emu and pigeon, and for the rest the nine birds of Grubb 1983.
Left out by hand: animals that He 2023 marks as drugged (several were ill), and a row that names no kind. Old names were brought up to date.

state: rest (grown, awake, at rest), awake (awake; whether grown or at rest is not said), drugged. A kind goes by the best state it has, by the
middle (geometric mean) of all rows in that state. One that weighed less than half of what its kind weighs,
and that nobody calls grown, may have been young: its heart is shown, but not the beats of its life."""
import numpy as np, pandas as pd
from mammals import SEAFAM, Kind, D, birdtree, fit, gm, name, packed, per, save

H = pd.read_csv('data/hearts.csv').rename(columns={'name': 'n', 'beats a minute': 'f', 'measured by': 'who', 'collected by': 'src', 'mL a beat': 'ml', 'longest life': 'y'})
# the birds of the book: weight, family, name; and the fires of birds at rest
J, raw, at = packed('src/data/birds.json', 9, None); BIRD = {n: (at(i, 0), J['f'][raw[i, 8] & 511][0], c or n) for i, (n, c) in enumerate((l + '\t').split('\t')[:2] for l in J['n'].split('\n'))}
J, raw, at = packed('src/data/burn.json', 6, [(-9, 3), (-9, 3)]); BURN = {l.split('\t')[0]: (at(i, 0), at(i, 1)) for i, l in enumerate(J['n'].split('\n')) if raw[i, 5] >> 8 == 1}
bird = H.n.isin(BIRD) & ~H.n.isin(D.n); W2, H = H[bird].copy(), H[~bird]
assert H.n.isin(D.n).all(), H.n[~H.n.isin(D.n)].unique()
H['s'] = H.state.map({'rest': 0, 'awake': 1, 'drugged': 2})
V, H = H[H.ml.notna()], H[H.f.notna()]
rows = []
for n, q in H.groupby('n'):
    b = q[q.s == q.s.min()]
    k = Kind(n)
    M, own = gm(b.kg), k.get('AdultBodyMass_g', 1e3)
    rows.append(dict(n=n, c=name(n), fam=k.fam, ord=k.ord, M=float(f'{M:.4g}'), f=float(f'{gm(b.f):.4g}'), s=int(q.s.min()),
        # its longest known life, in years; how heavy the grown are; whether this one was young
        y=round(k.get('MaxLongevity_m', 12), 2), own=own, young=int(bool(own) and M < own / 2 and b.s.iloc[0] > 0),
        B=k.fire(M),
        # blood with each beat, mL for each kg, and who measured it
        v=[round(gm(V[V.n == n].ml / V[V.n == n].kg), 3), V[V.n == n].who.iloc[0]] if (V.n == n).any() else 0,
        of=[[r.kg, r.f, int(r.s), r.who, r.src[0]] for r in q.itertuples()]))
T = pd.DataFrame(rows)

rows = []
for n, q in W2.assign(s=W2.state.map({'rest': 0, 'awake': 1})).groupby('n'):
    own, fam, c = BIRD[n]; c = {'Gygis alba': 'White Tern'}.get(n, c); k = q.assign(w=q.kg.isna().astype(int), kg=q.kg.fillna(own)); M = gm(k.kg); fire = BURN.get(n); y = q.y.max(); b = k[k.ml.notna()]
    rows.append(dict(n=n, c=c, fam=fam, ord='', M=float(f'{M:.4g}'), f=float(f'{gm(k.f):.4g}'), s=int(q.s.min()), y=float(y) if y == y else 0, own=round(own, 5), young=0,
        B=float(f'{fire[1] * (M / fire[0]) ** .75:.4g}') if fire else 0, v=[round(gm(b.ml / b.kg), 3), b.who.iloc[0]] if len(b) else 0,
        of=[[round(r.kg, 5), r.f, int(r.s), r.who, '', r.w, r.how] for r in k.itertuples()], g='bird'))
Z = pd.DataFrame(rows); tree = birdtree()

A = T[(T.s < 2) & (T.young == 0)]; L = A[A.y > 0]; W = A[A.B > 0]; SEA = ['Cetacea', 'Sirenia']; sea = A.ord.isin(SEA) | A.fam.isin(SEAFAM)
S = V.assign(M=V.kg)[['n', 'M', 'ml']].groupby('n').agg(gm).reset_index()
beats = L.f * L.y * 525960
F = dict(rate=fit(A, A.f), land=fit(A[~sea], A.f[~sea]), sea=fit(A[sea], A.f[sea]), life=fit(L, beats), blood=fit(S, S.ml), joule=fit(W, W.B / (W.f / 60)))
F['rate']['at'] = float(f'{10 ** np.mean(np.log10(A.f) + .25 * np.log10(A.M)):.4g}')
F['life'].update(at=per(beats)[0], span=per(beats)[1:], near=round(float(((beats > beats.median() / 2) & (beats < 2 * beats.median())).mean()), 3))
F['blood']['at'] = per(S.ml / S.M)[0]; F['joule'].update(at=per(W.B / (W.f / 60) / W.M)[0], span=per(W.B / (W.f / 60) / W.M)[1:])
# the birds, in the same way
L = Z[Z.y > 0]; W = Z[Z.B > 0]; beats = L.f * L.y * 525960; mb, fb = np.log10(np.array(list(BURN.values()))).T; slope, high = np.polyfit(mb, fb, 1)
F['bird'] = dict(rate=fit(Z, Z.f, tree), life=fit(L, beats, tree), joule=fit(W, W.B / (W.f / 60), tree), blood=dict(n=9, power=.97, at=1.72), fire=[round(10 ** high, 3), round(slope, 3)])
F['bird']['rate']['at'] = float(f'{10 ** np.mean(np.log10(Z.f) + .25 * np.log10(Z.M)):.4g}')
F['bird']['life'].update(at=per(beats)[0], span=per(beats)[1:], near=round(float(((beats > beats.median() / 2) & (beats < 2 * beats.median())).mean()), 3))
F['bird']['joule'].update(at=per(W.B / (W.f / 60) / W.M)[0], span=per(W.B / (W.f / 60) / W.M)[1:])
T['g'] = 'mammal'
save('src/data/beat.json', F, pd.concat([T, Z]))
print(len(Z), 'birds; own fire', len(W), '; a longest life', len(L))
print(len(T), 'mammals; best state', T.s.value_counts().to_dict(), '; young', list(T.c[T.young == 1]), '; no known life', list(T.c[T.y == 0]), '; own fire', int((T.B > 0).sum()), '; own blood', int((T.v != 0).sum()))
