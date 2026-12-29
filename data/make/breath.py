"""How fast a mammal breathes: data/breaths.csv, beat.json and PanTHERIA -> src/data/breath.json.

    python3 data/make/breath.py RAW        after beat.py; then data/make/build.py, for how they are built

data/breaths.csv holds one row for each measurement (all CC BY 4.0):
  He 2023       mammals of 10 kg and more, awake: github.com/stacyderuiter/mammal-allometry, for doi.org/10.14814/phy2.15698
  Fahlman 2025  34 kinds, grown, calm and with an empty stomach: github.com/stacyderuiter/breath-allometry, for doi.org/10.1113/EP091868;
                the middle of all animals of one kind, each by its own middle breath
  one paper     nearly all under 10 kg, and three kinds of whale and wombat: found one at a time; src/laws/breath.js says where each is
Left out by hand: a pig and a red deer with one and the same weight and pace, for one was copied from the other; a row for two kinds of
elephant; a mule; dolphins of mixed kind. Not used: a rabbit in a tight box, which breathed 360 times a minute.

state: rest (grown, awake, calm), some asleep (the same, but nights were counted too, so the page says so), awake (whether it was calm is not said), young. A kind goes by the calmest state it has, by the middle
(geometric mean) of the rows in it; the young do not count. Where a paper gives no weight, the usual one of its kind stands in (w = 1, ≈)."""
import json
import numpy as np, pandas as pd
from mammals import SEAFAM, Kind, D, P, fit, gm, name, per, save

H = pd.read_csv('data/breaths.csv').rename(columns={'name': 'n', 'breaths a minute': 'f', 'measured by': 'who', 'collected by': 'src', 'mL a breath': 'ml'})
assert H.n.isin(D.n).all(), H.n[~H.n.isin(D.n)].unique()
H['s'] = H.state.map({'rest': 0, 'some asleep': 0, 'awake': 1, 'young': 2})
H['usual'] = H.kg.isna()
H['kg'] = H.kg.fillna(H.n.map(P.AdultBodyMass_g / 1e3)).round(4)
V, H = H[H.ml.notna() & (H.s < 2)], H[H.f.notna()]
# where a kind's own fire was not measured: the middle one of its family, or without that of its order; at 1 kg, in W, and of how many kinds
Q = P[(P.BasalMetRate_mLO2hr > 0) & (P.BasalMetRateMass_g > 0)].assign(w=lambda q: q.BasalMetRate_mLO2hr * 20.083 / 3600 * (q.BasalMetRateMass_g / 1e3) ** -.75)
def lent(k):
    for c, who in (('Family', k.fam), ('Order', k.ord)):
        L = Q.w[Q[c].str.strip() == who]
        if len(L): return [float(f'{gm(L):.4g}'), int(len(L)), int(c == 'Order')]
    return 0
pulse = {a['n']: a for a in json.load(open('src/data/beat.json'))['a'] if a['s'] < 2 and not a['young']}
rows = []
for n, q in H.groupby('n'):
    if q.s.min() > 1: print('only young:', n); continue
    b, k = q[q.s == q.s.min()], Kind(n)
    M, h, v = gm(b.kg), pulse.get(n), V[V.n == n]
    rows.append(dict(n=n, c=name(n), fam=k.fam, ord=k.ord, M=float(f'{M:.4g}'), f=float(f'{gm(b.f):.4g}'), s=int(q.s.min()), w=int(b.usual.any()),
        # does it live in the sea?
        sea=int(k.ord in ('Cetacea', 'Sirenia') or k.fam in SEAFAM), B=k.fire(M), lent=0 if k.fire(M) else lent(k),
        # its own pulse, brought to this weight
        h=float(f"{h['f'] * (h['M'] / M) ** .25:.4g}") if h else 0,
        # air with each breath, mL for each kg, and who measured it
        v=[round(gm(v.ml / v.kg), 3), v.who.iloc[0]] if len(v) else 0,
        of=[[r.kg, r.f, int(r.s), r.who, r.src[0], int(r.animals) if r.animals == r.animals else 0, *([1] if r.state == 'some asleep' else [])] for r in q.itertuples()]))
T = pd.DataFrame(rows); land, sea = T[T.sea == 0], T[T.sea == 1]
S = V.assign(M=V.kg)[['n', 'M', 'ml']].groupby('n').agg(gm).reset_index(); wet = S.n.isin(sea.n)
pace = lambda q: float(f'{gm(q.f * q.M ** .25):.4g}')
F = dict(all=fit(T, T.f), land=fit(land, land.f), sea=fit(sea, sea.f), air=fit(S[~wet], S.ml[~wet]), deep=fit(S[wet], S.ml[wet]))
F['land']['at'], F['sea']['at'] = pace(land), pace(sea)
for k, q in [('air', S[~wet]), ('deep', S[wet])]: F[k].update(at=per(q.ml / q.M)[0], span=per(q.ml / q.M)[1:])
for k, q in [('beats', land), ('dive', sea)]:
    q = q[q.h > 0]; F[k] = fit(q, q.h / q.f); F[k].update(at=per(q.h / q.f)[0], span=per(q.h / q.f)[1:])
save('src/data/breath.json', F, T)
print(len(T), 'mammals,', len(sea), 'of the sea;', T.s.value_counts().to_dict(), '; usual weight', list(T.c[T.w == 1]), '; own air', int((T.v != 0).sum()), '; own pulse', int((T.h > 0).sum()), '; own fire', int((T.B > 0).sum()))
print(list(T.c))
print({r['c']: r['lent'] for r in rows})
