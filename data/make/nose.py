"""How faint a scent an animal still smells: data/noses.csv and PanTHERIA -> src/data/nose.json.

    python3 data/make/nose.py RAW        after burn.py and ear.py (RAW as for them)

data/noses.csv holds one row for each animal and scent: the faintest scent that the keenest single animal still told from clean air, after it was
trained to choose; for people the lowest average of a group. Three open sources:
  Can Güven & Laska 2012 (10.1371/journal.pone.0034301, CC BY)   the mice from table 1; eight more from figure 7, which draws what others measured. Read off
                                                                 the picture to about 0.03 of a power of ten; the mice, read in the same way, came out as printed
  Sarrafchi and others 2013 (10.1371/journal.pone.0080621, CC BY)   tables 1 to 3: six scents of hunters, for mice, spider monkeys and people
  Hammock 2005, a thesis (MIT and Woods Hole)                    two sea otters; single numbers from its text
Every kind in the book was tested with butanoic acid, which smells of rancid butter. Left out: the rat, which the picture has for another scent only."""
import base64, csv, json, math
import numpy as np, pandas as pd
from mammals import Kind, name

MOL = 6.02214e23
AIR = 24465  # cm³ of one mole of air at 25 °C
# grams in a mole, the plain name, and what it is known from
SCENT = {
    'ethanoic acid': (60.05, 'vinegar', 'acid'), 'propanoic acid': (74.08, 'Swiss cheese', 'acid'), 'butanoic acid': (88.11, 'rancid butter', 'acid'),
    'pentanoic acid': (102.13, 'valerian root', 'acid'), 'hexanoic acid': (116.16, 'goats', 'acid'), 'heptanoic acid': (130.19, 'old fat', 'acid'), 'octanoic acid': (144.21, 'goat’s cheese', 'acid'),
    '2-propylthietane': (116.23, 'stoat, first scent', 'hunter'), '2,2-dimethylthietane': (102.20, 'stoat, second scent', 'hunter'),
    '3-mercapto-3-methylbutan-1-ol': (120.21, 'cat, first scent', 'hunter'), '3-mercapto-3-methylbutyl formate': (148.22, 'cat, second scent', 'hunter'),
    '3-methyl-1-butanethiol': (104.21, 'skunk', 'hunter'), 'methyl-2-phenylethyl sulfide': (152.26, 'red fox', 'hunter')}
TO = {'log ppm': lambda v: 10**v * 1e-6 * MOL / AIR, 'log mol/L': lambda v: 10**v * MOL / 1e3, 'molecules/cm3': lambda v: v}
two = lambda x: float(f'{x:.3g}')
J = json.load(open('src/data/burn.json')); raw = np.frombuffer(base64.b64decode(J['b']), '<u2').reshape(-1, 6)
B = {l.split('\t')[0]: 10 ** (raw[i, 0] / 65535 * 12 - 9) for i, l in enumerate(J['n'].split('\n'))}
for j in ('sleep', 'breath', 'beat', 'ear'): B.update({a['n']: a['M'] for a in json.load(open(f'src/data/{j}.json'))['a'] if a.get('M')})
R = {}
for r in csv.DictReader(open('data/noses.csv')): R.setdefault(r['name'], []).append((list(SCENT).index(r['scent']), two(TO[r['unit']](float(r['value']))), r['from']))
A = []
for n, L in sorted(R.items()):
    k = Kind({'Canis familiaris': 'Canis lupus'}.get(n, n)); M = B.get(n) or k.get('AdultBodyMass_g', 1e3)
    own = [q for q in L if q[0] == 2]
    assert len(own) == 1 and M, n
    A.append(dict(n=n, c='Dog' if n == 'Canis familiaris' else name(n), fam=k.fam, ord=k.ord, M=two(M), K=own[0][1], src=own[0][2], all=[[i, K] for i, K, _ in sorted(L)]))
# the finest against the dullest, and how often people beat mice
K = [a['K'] for a in A]
by = {a['n']: dict(a['all']) for a in A}; m, h = by['Mus musculus'], by['Homo sapiens']
best = [min((dict(a['all'])[i], a['n']) for a in A if i in dict(a['all']))[1] for i in range(len(SCENT))]
F = dict(finer=two(max(K) / min(K)), both=len(m.keys() & h.keys()), people=sum(h[i] < m[i] for i in m.keys() & h.keys()), best=len(set(best)), tests=sum(len(a['all']) for a in A))
json.dump(dict(fit=F, scents=[list(v) for v in SCENT.values()], a=A), open('src/data/nose.json', 'w'), ensure_ascii=False, separators=(',', ':')); open('src/data/nose.json', 'a').write('\n')
print(F, best)
for a in sorted(A, key=lambda a: a['K']): print(a['c'], a['n'], a['M'], f"{a['K']:.3g}", len(a['all']), a['fam'], a['ord'])
