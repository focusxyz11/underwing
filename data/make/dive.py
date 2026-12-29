"""How long the oxygen on board lasts: data/divers.csv and PanTHERIA -> src/data/dive.json.

    python3 data/make/dive.py RAW        after breath.py; then data/make/build.py, for how they are built

data/divers.csv holds one row for each kind, by hand: single numbers out of papers and one book (src/laws/dive.js says where each is).
  blood, Hb (the red stuff of blood, haemoglobin), Mb (that of muscle, myoglobin), how much of the body is muscle, the air it dives with,
  and the longest dive that anybody measured ("at least" where the source says more than).
What a source does not give is lent (≈): a weight by the usual one of its kind; blood by a rule from its Hb (Snyder 1983, as in Velten 2013);
muscle and air by the middle of its own group here. The Hb of the harp and hooded seal and of the ones from Ponganis 2015 are rounded there.
Not used: 106 mL of blood for the hooded seal, where the paper itself says 194."""
import json
import numpy as np, pandas as pd
from mammals import SEAFAM, Kind, D, P, fit, gm, name, per, save

# the middle mammal's fire, at 1 kg, in W: for whales, of which nobody measured one at rest
MID = json.load(open('src/data/burn.json'))['fit']['mammals']['at']
H = pd.read_csv('data/divers.csv'); H.columns = ['n', 'kg', 'b', 'hb', 'mb', 'ms', 'air', 'long', 'more', 'by', 'dive']
assert H.n.isin(D.n).all(), H.n[~H.n.isin(D.n)].unique()
Q = P[(P.BasalMetRate_mLO2hr > 0) & (P.BasalMetRateMass_g > 0)].assign(w=lambda q: q.BasalMetRate_mLO2hr * 20.083 / 3600 * (q.BasalMetRateMass_g / 1e3) ** -.75)
def lent(k):
    for c, who in (('Family', k.fam), ('Order', k.ord)):
        L = Q.w[Q[c].str.strip() == who]
        if len(L): return [float(f'{gm(L):.4g}'), int(len(L)), int(c == 'Order')]
    return 0
K = {n: Kind(n) for n in H.n}
H['fam'], H['ord'] = [K[n].fam for n in H.n], [K[n].ord for n in H.n]
H['grp'] = np.where(H.ord == 'Cetacea', 'whale', np.where(H.fam == 'Phocidae', 'seal', np.where(H.fam.isin(SEAFAM), 'eared', 'land')))
usual = H.kg.isna(); H['kg'] = H.kg.fillna(H.n.map(P.AdultBodyMass_g / 1e3)).round(4)
less = {c: H[c].isna() for c in ('b', 'ms', 'air')}
H['b'] = H.b.fillna(.813 * H.hb - 38.6).round(1)
for c in ('ms', 'air'): H[c] = H[c].fillna(H.grp.map(H.groupby('grp')[c].median())).round(4)
rows = []
for r, u in zip(H.itertuples(), usual):
    k = K[r.n]; M = float(f'{r.kg:.4g}')
    rows.append(dict(n=r.n, c=name(r.n), fam=k.fam, ord=k.ord, M=M, w=int(u), sea=int(r.grp != 'land'), B=k.fire(M), lent=0 if k.fire(M) else lent(k),
        b=r.b, hb=r.hb, mb=r.mb, ms=r.ms, air=r.air, no=''.join(x for x, c in zip('bma', ('b', 'ms', 'air')) if less[c][r.Index]),
        long=0 if np.isnan(r.long) else r.long, more=int(r.more == 1), by=r.by.split('; '), dive='' if r.dive != r.dive else r.dive))
T = pd.DataFrame(rows)
T['w0'] = [r.B / r.M ** .75 if r.B else (r.lent[0] if r.lent else MID) for r in T.itertuples()]
store = T.b * T.hb * 1.34e-3 + T.mb * T.ms * 1.34 + T.air * .15
last = store * T.M / (60 * T.w0 * T.M ** .75 / 20.1)
print(T.assign(store=store.round(1), last=last.round(2), x=(T.long / last).round(2))[['c', 'M', 'b', 'hb', 'mb', 'ms', 'air', 'no', 'store', 'last', 'long', 'x']].to_string())
q = T[T.long > 0]; L = last[T.long > 0]
F = dict(long=fit(q, q.long), last=fit(T, last), store=fit(T, store))
F['long']['times'] = per(q.long / L)
F['store'].update(at=per(store)[0], span=per(store)[1:])
save('src/data/dive.json', F, T.drop(columns=['w0']))
