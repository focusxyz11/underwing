"""How long a mammal sleeps: data/sleeps.csv, AnimalTraits and PanTHERIA -> src/data/sleep.json.

    python3 data/make/sleep.py RAW        after dive.py; then data/make/build.py, for how they are built

data/sleeps.csv holds one row for each measurement, by hand:
  Savage 2007     the table of Savage & West 2007 (doi.org/10.1073/pnas.0610080104), as it comes with ggplot2 (msleep, MIT): animals kept by people.
                  It names some kinds by genus only ("genus" in the column how); which kind it was is then our reading ≈.
  the others      one paper each (src/laws/sleep.js says where): from the waves of the brain, from an implant that feels every move, or by watching
Left out by hand: rows for a whole genus of many kinds (macaque, baboon, vole, deer mouse, mole rat, a western chipmunk) and a "phalanger" of
unknown kind; the big brown bat, whose 19.7 hours nobody can trace (Harding and others 2022); cows and ponies wired by others, for they doze while they chew,
and nobody has settled how much of that is sleep; papers on
animals that were not grown (a walrus, a sea lion, a harp seal).

A kind goes by the wild one where it was measured in the wild, then by a paper of its own, then by the table. Weights that are not given are the usual ones (w = 1, ≈).
brain: observations.csv of AnimalTraits (CC0), the middle of the kind (b = 1); then the one in the table (b = 2); without either, that of its family or order
for its weight, lent (≈); and where no relative was weighed either (three whales and a manatee), that of the middle mammal (≈)."""
import json, warnings
import numpy as np, pandas as pd
from mammals import RAW, SEAFAM, Kind, D, P, fit, gm, name, old, per, save

H = pd.read_csv('data/sleeps.csv'); H.columns = ['n', 'kg', 'h', 'where', 'how', 'num', 'who', 'src', 'g']
assert H.n.isin(D.n).all(), H.n[~H.n.isin(D.n)].unique()
H['s'] = np.where(H['where'] == 'wild', 0, np.where(H.src != 'Savage 2007', 1, 2))
O = pd.read_csv(RAW + 'observations.csv', low_memory=False); O = O[(O['class'] == 'Mammalia') & (O['brain size'] > 0)]
now = {v: k for k, v in old.items()}; O['n'] = O.species.map(lambda n: now.get(n, n))
brain = {**{k: gm(q) * 1e3 for k, q in O.groupby('species')['brain size']}, **{k: gm(q) * 1e3 for k, q in O.groupby('n')['brain size']}}  # g
usual = P.AdultBodyMass_g / 1e3
E = pd.DataFrame([dict(n=n, q=g / usual[n] ** .75, fam=str(P.Family[n]).strip(), ord=str(P.Order[n]).strip()) for n, g in brain.items() if n in usual.index and usual[n] > 0])
def lent(k):
    for c, who in (('fam', k.fam), ('ord', k.ord)):
        L = E.q[E[c] == who]
        if len(L): return [float(f'{gm(L):.4g}'), int(len(L)), int(c == 'ord')]
    return 0
rows = []
for n, q in H.groupby('n'):
    k, b = Kind(n), q[q.s == q.s.min()]
    kg = b.kg.dropna() if b.kg.notna().any() else q.kg.dropna(); u = not len(kg)
    M = gm(kg) if len(kg) else k.get('AdultBodyMass_g', 1e3)
    g = brain.get(n) or brain.get(old.get(n, '')) or brain.get({'Canis familiaris': 'Canis lupus familiaris'}.get(n, ''))
    own = 1 if g else 2 if q.g.notna().any() else 0; g = g or (gm(q.g.dropna()) if own else 0)
    rows.append(dict(n=n, c=name(n), fam=k.fam, ord=k.ord, M=float(f'{M:.4g}'), h=round(float(b.h.mean()), 2), s=int(b.s.iloc[0]), w=int(u),
        sea=int(k.ord in ('Cetacea', 'Sirenia') or k.fam in SEAFAM), g=float(f'{g:.4g}') if g else 0, b=own, lent=0 if g else lent(k),
        y=round(k.get('MaxLongevity_m', 12), 1), B=k.fire(M),
        of=[[float(r.h), int(r.s), '' if r.how != r.how else r.how, 0 if r.num != r.num else int(r.num), '' if r.who != r.who else r.who] for r in q.sort_values('s').itertuples()]))
T = pd.DataFrame(rows); T['r'] = T.h / (24 - T.h)
G = T[T.g > 0]; W = T[T.s == 0]; K = H[H.s > 0].groupby('n').h.mean(); K = T[T.n.isin(K.index)].assign(h=lambda t: t.n.map(K)); K['r'] = K.h / (24 - K.h)
def inside(T):
    """the same slope between animals of one order only: does weight still say anything among relatives?"""
    q = T[T.groupby('ord').n.transform('size') > 1]; x, y = np.log10(q.M), np.log10(q.r)
    x, y = x - x.groupby(q.ord).transform('mean'), y - y.groupby(q.ord).transform('mean'); a = (x * y).sum() / (x * x).sum()
    return dict(n=len(q), power=round(float(a), 3), sure=round(float(1.96 * np.sqrt(((y - a * x) ** 2).sum() / (len(q) - q.ord.nunique() - 1) / (x * x).sum())), 3))
F = dict(all=fit(T, T.r), kept=fit(K, K.r), brain=fit(G.assign(M=G.g), G.r), size=fit(G, G.g), inside=inside(T))
F['all'].update(at=per(T.r * T.M ** .1875)[0]); F['brain'].update(at=per(G.r * G.g ** .25)[0], span=per(G.r * G.g ** .25)[1:]); F['size'].update(at=per(G.g / G.M ** .75)[0])
L = T[T.y > 0]; F['life'] = fit(L, L.y * L.h / 24); F['life'].update(at=per(L.y / L.M ** .25)[0])
save('src/data/sleep.json', F, T.drop(columns=['r']))
print(len(T), 'mammals,', len(W), 'in the wild:', dict(zip(W.c, W.h)), '; own brain', len(G), '; usual weight', list(T.c[T.w == 1]), '; no life', list(T.c[T.y == 0]))
print({o: (len(q), round(gm(q.h), 1)) for o, q in T.groupby('ord')})
for o, i in (('both', T[T.s == 0]),):
    for r in i.itertuples(): print(r.c, r.of)
print(T.sort_values('h')[['c', 'M', 'g', 'h', 's', 'y', 'fam']].to_string())
