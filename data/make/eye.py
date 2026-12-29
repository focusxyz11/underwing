"""How sharply an animal sees: data/eyes.csv, PanTHERIA and two trees of relatives -> src/data/eye.json.

    python3 data/make/eye.py RAW        after burn.py (RAW as for kin.py and burn.py); then data/make/build.py, for how they are built

data/eyes.csv holds one row for each eye, from three free tables:
  Veilleux & Kirk 2014   91 mammals (figshare 5126077, CC BY 4.0)
  Caves 2024             94 birds (Dryad bzkh189g3, CC0)
  Heras & Laughlin 2026  10 insects (eLife 96517, file S1, CC BY 4.0): a lens, and the angle to the next, in the part of the eye that sees best
how: seen = the animal was asked, by training or by a turning drum; counted = worked out from the length of the eye and the cells counted at the back of it.
A counted one holds the length of the eye in its own sum, so only the seen ones test the law; the page says so, and gives both slopes.
Two kinds of mammal came without a word on how (a weasel, a lynx): the titles of their papers say it was asked of the animal, so they count as seen.
Left out by hand:
  97 fish and sharks of Caves 2023 (10.1007/s00359-023-01661-7): for 68 of 94 the table in the paper and the file beside it (10.25349/D9K330) give different sharpness
Eight names were spelt otherwise in the tables (Myotis dabentonii, Sarcrophilus, fulginosus, Setonyx, caroliniensis, rouxi, leoporina, candensis), and nine
mammals have a newer one. Three birds go by the name that they have in birds.json (Corvus monedula, Falcipennis canadensis, Passerella arborea).

The depth of an eye, from the middle of its lens to the back, is a share of its length: 0.643 in animals of the day, 0.547 of the night, 0.623 of both
(Veilleux & Kirk 2014, 23 kinds). When an animal is awake: the table, else PanTHERIA, else both."""
import json
import numpy as np, pandas as pd
from mammals import D, Kind, fit, kin, name, per

H = pd.read_csv('data/eyes.csv'); H.columns = ['n', 'g', 'c', 'how', 'A', 'kg', 'light', 'D', 'a', 'where', 'src']
H.loc[H.n.isin(['Mustela nivalis', 'Lynx lynx']), 'how'] = 'seen'
DEEP = dict(day=.643, night=.547, both=.623)
B = {l.split('\t')[0]: l.split('\t')[1] for l in json.load(open('src/data/birds.json'))['n'].split('\n') if '\t' in l}
LIKE = {'Tyto furcata': 'Tyto alba'}  # the book's list of birds has the two barn owls as one
TREE = {'Falcipennis canadensis': 'Canachites canadensis', **LIKE}
rows = []
for r in H.itertuples():
    o = dict(n=r.n, g=r.g, how=r.how, light=r.light if r.light == r.light else '')
    if r.g == 'mammal':
        assert (D.n == r.n).any(), r.n
        k = Kind(r.n); act = k.get('ActivityCycle', 1)
        o.update(c=name(r.n), fam=k.fam, ord=k.ord, lit=int(o['light'] != ''))
        o['light'] = o['light'] or {1: 'night', 2: 'both', 3: 'day'}.get(int(act), 'both')
    if r.g == 'bird': o.update(c=B.get(r.n) if r.n not in LIKE else 'American Barn Owl', like=LIKE.get(r.n, ''), lit=1)
    if r.g == 'insect': o.update(D=r.D, a=r.a, where=r.where, v=1 / (2 * r.a), A=round(r.D / 1e3 / np.radians(r.a), 4))
    else: o.update(A=r.A, v=r.c, M=r.kg, f=round(DEEP[o['light']] * r.A, 4))
    rows.append(o)
T = pd.DataFrame(rows)

G = {'Apis mellifera': 'Honey Bee', 'Bibio marci': 'St Mark’s Fly', 'Calliphora vicina': 'Bluebottle', 'Coenosia attenuata': 'Killer Fly', 'Dilophus febrilis': 'Fever Fly',
     'Drosophila melanogaster': 'Fruit Fly', 'Holcocephala fusca': 'Dwarf Robber Fly', 'Musca domestica': 'House Fly', 'Sympetrum': 'Darter Dragonfly', 'Tenodera australasiae': 'Praying Mantis'}
FAM = {'Apis mellifera': 'Apidae', 'Bibio marci': 'Bibionidae', 'Calliphora vicina': 'Calliphoridae', 'Coenosia attenuata': 'Muscidae', 'Dilophus febrilis': 'Bibionidae',
       'Drosophila melanogaster': 'Drosophilidae', 'Holcocephala fusca': 'Asilidae', 'Musca domestica': 'Muscidae', 'Sympetrum': 'Libellulidae', 'Tenodera australasiae': 'Mantidae'}
I = T.g == 'insect'
T.loc[I, 'c'], T.loc[I, 'fam'] = T.n[I].map(G), T.n[I].map(FAM)
T.loc[I, 'ord'] = T.n[I].map(lambda n: {'Apis mellifera': 'Hymenoptera', 'Sympetrum': 'Odonata', 'Tenodera australasiae': 'Mantodea'}.get(n, 'Diptera'))
assert T.c.notna().all(), T.n[T.c.isna()].tolist()
bird, mammal, bug = T[T.g == 'bird'], T[T.g == 'mammal'], T[I]


def slope(Q, x, y):
    x, y = np.log10(Q[x].astype(float)), np.log10(Q[y].astype(float)); a, b = np.polyfit(x, y, 1); r = y - a * x - b
    return dict(n=len(Q), power=round(float(a), 3), sure=round(float(1.96 * r.std(ddof=2) / np.sqrt(((x - x.mean()) ** 2).sum())), 3), off=round(float(10 ** r.std(ddof=2)), 2))


def birds(Q):
    x, y = np.log10(Q.A.values.astype(float)), np.log10(Q.v.values.astype(float))
    two = kin['kinds'](kin['birds']([TREE.get(n, n) for n in Q.n]), x, y)
    return dict(slope(Q, 'A', 'v'), related=len(Q), kin=[round(float(v), 3) for v in two])


mam = lambda Q: fit(Q.assign(M=Q.A), Q.v)
seen = lambda Q: Q[Q.how == 'seen']
grain = lambda Q: Q.f * 1e3 * np.pi / 360 / Q.v  # µm between two grains, from the sharpness and the depth
F = dict(mammals=mam(mammal), mammals_seen=mam(seen(mammal)), birds=birds(bird), birds_seen=birds(seen(bird)), bugs=slope(bug, 'A', 'v'))
for k, q in (('mammals', mammal), ('birds', bird)): F[k].update(grain=per(grain(q))[0], span=per(grain(q))[1:])
F['bugs'].update(blur=per(bug.D * np.radians(bug.a))[0])  # lens × angle, µm: light itself allows no less than half a wave, 0.25
E = T.where(T.notna(), None).to_dict('records')
for e in E:
    for k in [k for k, v in e.items() if v is None or v == '' or v != v]: del e[k]
for k, v in F.items(): print(k, v)
with open('src/data/eye.json', 'w') as f: f.write(json.dumps(dict(fit=F, a=sorted(E, key=lambda e: e['n'])), ensure_ascii=False, separators=(',', ':')) + '\n')
print(len(T), 'eyes', T.g.value_counts().to_dict(), T.groupby(['g', 'how']).size().to_dict(), 'awake not in the table:', int((T.lit == 0).sum()))
T['grain'] = grain(T)
print(T.sort_values('v')[['c', 'g', 'how', 'A', 'v', 'light', 'grain', 'fam']].to_string())
