"""How fast a heart beats: data/hearts.csv and PanTHERIA -> src/data/beat.json.

    python3 data/make/beat.py RAW          then data/make/build.py, for how they are built

RAW holds, as for burn.py: pantheria.rda (weight of the grown, longest known life, fire at rest), mdd.csv (English names), mammal.tre.

data/hearts.csv holds one row for each measurement, as two free collections give them (both CC BY 4.0):
  Storlund 2021   69 mammals, by the electric trace of the heart: Table S1 of doi.org/10.3389/fphys.2021.690029
  He 2023         mammals of 10 kg and more, awake: github.com/stacyderuiter/mammal-allometry, for doi.org/10.14814/phy2.15698
Left out by hand: animals that He 2023 marks as drugged (several were ill), and a row that names no kind. Old names were brought up to date.

state: rest (grown, awake, at rest), awake (awake; whether grown or at rest is not said), drugged. A kind goes by the best state it has, by the
middle (geometric mean) of all rows in that state. One that weighed less than half of what its kind weighs,
and that nobody calls grown, may have been young: its heart is shown, but not the beats of its life."""
import base64, collections, csv, json, re, sys, warnings
import numpy as np, pandas as pd, pyreadr
from scipy.linalg import cholesky, solve_triangular
from scipy.optimize import minimize_scalar

warnings.filterwarnings('ignore')
RAW = sys.argv[1].rstrip('/') + '/'
N = json.load(open('data/make/more-names.json'))['beat']
gm = lambda x: float(np.exp(np.log(x).mean()))
D = pd.read_csv(RAW + 'mdd.csv', low_memory=False, encoding_errors='replace')
D['n'], D['old'] = D.sciName.str.replace('_', ' '), D.MSW3_sciName.astype(str).str.replace('_', ' ')
said, now = dict(zip(D.n, D.mainCommonName)), dict(zip(D.old, D.n))
P = list(pyreadr.read_r(RAW + 'pantheria.rda').values())[0]
P['n'] = (P.Genus.str.strip() + ' ' + P.Species.str.strip()).map(lambda n: n if n in said else now.get(n, n))
P = P.drop_duplicates('n').set_index('n')
H = pd.read_csv('data/hearts.csv').rename(columns={'name': 'n', 'beats a minute': 'f', 'measured by': 'who', 'collected by': 'src', 'mL a beat': 'ml'})
assert H.n.isin(D.n).all(), H.n[~H.n.isin(D.n)].unique()
H['s'] = H.state.map({'rest': 0, 'awake': 1, 'drugged': 2})
V, H = H[H.ml.notna()], H[H.f.notna()]
rows = []
for n, q in H.groupby('n'):
    b = q[q.s == q.s.min()]
    p = P.loc[N['as'].get(n, n)] if N['as'].get(n, n) in P.index else None
    get = lambda k, z: round(float(p[k]) / z, 5) if p is not None and p[k] == p[k] else 0
    M, own = gm(b.kg), get('AdultBodyMass_g', 1e3)
    rows.append(dict(n=n, c=N['said'].get(n) or said[n].replace("'", '’'), fam=str(p.Family).strip(), ord=str(p.Order).strip(), M=float(f'{M:.4g}'), f=float(f'{gm(b.f):.4g}'), s=int(q.s.min()),
        # its longest known life, in years; how heavy the grown are; whether this one was young
        y=round(get('MaxLongevity_m', 12), 2), own=own, young=int(bool(own) and M < own / 2 and b.s.iloc[0] > 0),
        # its own fire at rest, brought to this weight, in W
        B=float(f"{get('BasalMetRate_mLO2hr', 1) * 20.083 / 3600 * (M / get('BasalMetRateMass_g', 1e3)) ** .75:.4g}") if get('BasalMetRate_mLO2hr', 1) and get('BasalMetRateMass_g', 1) else 0,
        # blood with each beat, mL for each kg, and who measured it
        v=[round(gm(V[V.n == n].ml / V[V.n == n].kg), 3), V[V.n == n].who.iloc[0]] if (V.n == n).any() else 0,
        of=[[r.kg, r.f, int(r.s), r.who, r.src[0]] for r in q.itertuples()]))
T = pd.DataFrame(rows)

src = open('data/make/kin.py').read()
kin = dict(np=np, re=re, csv=csv, collections=collections, cholesky=cholesky, solve_triangular=solve_triangular, minimize_scalar=minimize_scalar, IN=RAW)
exec(src[src.index('class Tree:'):src.index('def plants')] + src[src.index('def two'):src.index('def singles')], kin)
tr = kin['nexus'](RAW + 'mammal.tre'); tip = {'_'.join(k.split('_')[:2]): i for k, i in tr.tip.items()}; old = {v: k for k, v in now.items()}
def fit(Q, y):
    """the power, how sure, how far a kind stands from it, and the power with relatives counted as relatives (the two ways of kin.py)"""
    x, y = np.log10(Q.M.values), np.log10(np.asarray(y, float)); a, b = np.polyfit(x, y, 1); r = y - a * x - b
    K = [(i, z) for i, n in enumerate(Q.n) if (z := next((z.replace(' ', '_') for z in [n, old.get(n, ''), kin['NEW'].get(n, ''), N['tree'].get(n, '')] if z.replace(' ', '_') in tip), None))]
    C = tr.past(tr.place([tip[z] for _, z in K])); I = [i for i, _ in K]
    s = np.sign(a); two = kin['kinds'](C, x[I], s * y[I])
    return dict(n=len(Q), power=round(float(a), 3), sure=round(float(1.96 * r.std(ddof=2) / np.sqrt(((x - x.mean()) ** 2).sum())), 3), off=round(float(10 ** r.std(ddof=2)), 2), related=len(I), kin=[round(float(s * v), 3) for v in two])
A = T[(T.s < 2) & (T.young == 0)]; L = A[A.y > 0]; W = A[A.B > 0]; SEA = ['Cetacea', 'Sirenia']; sea = A.ord.isin(SEA) | A.fam.isin(['Phocidae', 'Otariidae', 'Odobenidae'])
S = V.assign(M=V.kg)[['n', 'M', 'ml']].groupby('n').agg(gm).reset_index()
beats = L.f * L.y * 525960
per = lambda x: [float(f'{q:.3g}') for q in np.quantile(x, [.5, .1, .9])]
F = dict(rate=fit(A, A.f), land=fit(A[~sea], A.f[~sea]), sea=fit(A[sea], A.f[sea]), life=fit(L, beats), blood=fit(S, S.ml), joule=fit(W, W.B / (W.f / 60)))
F['rate']['at'] = float(f'{10 ** np.mean(np.log10(A.f) + .25 * np.log10(A.M)):.4g}')
F['life'].update(at=per(beats)[0], span=per(beats)[1:], near=round(float(((beats > beats.median() / 2) & (beats < 2 * beats.median())).mean()), 3))
F['blood']['at'] = per(S.ml / S.M)[0]; F['joule'].update(at=per(W.B / (W.f / 60) / W.M)[0], span=per(W.B / (W.f / 60) / W.M)[1:])
for k, v in F.items(): print(k, v)
assert T.fam.notna().all()
json.dump(dict(fit=F, a=T.sort_values('n').to_dict('records')), open('src/data/beat.json', 'w'), ensure_ascii=False, separators=(',', ':'))
open('src/data/beat.json', 'a').write('\n')
print(len(T), 'mammals; best state', T.s.value_counts().to_dict(), '; young', list(T.c[T.young == 1]), '; no known life', list(T.c[T.y == 0]), '; own fire', int((T.B > 0).sum()), '; own blood', int((T.v != 0).sum()))
