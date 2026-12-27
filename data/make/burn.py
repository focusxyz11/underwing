"""How fast a body burns at rest: AnimalTraits and PanTHERIA -> src/data/burn.json.

    pip install pyreadr numpy scipy pandas
    python3 data/make/burn.py RAW

RAW holds, as downloaded:
  observations.csv                         github.com/animaltraits/animaltraits.github.io, docs/   Herberstein and others 2022, CC0
  pantheria.rda                            github.com/RS-eco/traitdata                             Jones and others 2009, CC0
  mdd.csv                                  github.com/mammaldiversity/mammaldiversity.github.io    only the English names of mammals, MIT
  mammal.tre, bird.nex, bird_names.csv     as for data/make/kin.py                                 which are related

Mammals come from PanTHERIA first: oxygen used by an animal at rest, awake, in a warm room, with an empty stomach, and its
weight on that day. A mL of oxygen is taken as 20.083 J, as if it burned fat and sugar together. All others, and the mammals that
PanTHERIA lacks, come from AnimalTraits: what was measured in the field is left out, and so is what has no full name. What a
cold-blooded animal burns depends on how warm it is, so AnimalTraits moved all of them to 25 degrees.
One row for each kind: the middle (geometric mean) of all that was measured on it. A row that stands more than four times as far
from its group's line as the usual one, or was weighed at a quarter or four times of what its kind weighs, is a slip: left out."""
import base64, collections, csv, json, re, sys, warnings
import numpy as np, pandas as pd, pyreadr
from scipy.linalg import cholesky, solve_triangular
from scipy.optimize import minimize_scalar

warnings.filterwarnings('ignore')
RAW = sys.argv[1].rstrip('/') + '/'
N = json.load(open('data/make/more-names.json'))['burn']
SLIP = dict(a.split(': ') for a in N['slips'])
gm = lambda x: float(np.exp(np.log(x).mean()))
full = lambda n: bool(re.fullmatch(r'[A-Z][a-z]+ [a-z-]+', n)) and not re.search(r' (sp|spp|indet)$', n)

D = pd.read_csv(RAW + 'mdd.csv', low_memory=False, encoding_errors='replace')
D['n'], D['old'] = D.sciName.str.replace('_', ' '), D.MSW3_sciName.astype(str).str.replace('_', ' ')
said, now = dict(zip(D.n, D.mainCommonName)), dict(zip(D.old, D.n))
today = lambda n: n if n in said else now.get(n, SLIP.get(n, n))

P = list(pyreadr.read_r(RAW + 'pantheria.rda').values())[0]
P = P[P.BasalMetRate_mLO2hr.notna() & P.BasalMetRateMass_g.notna()].copy()
P['n'] = (P.Genus.str.strip() + ' ' + P.Species.str.strip()).map(today)
P['M'], P['B'], P['k'], P['fam'], P['ord'], P['ref'] = P.BasalMetRateMass_g / 1e3, P.BasalMetRate_mLO2hr * 20.083 / 3600, 'Mammalia', P.Family.str.strip(), P.Order.str.strip(), 'PanTHERIA'
P['L'] = P.AdultHeadBodyLen_mm / 1e3
own = P.BasalMetRateMass_g / P.AdultBodyMass_g
print('weighed far from its kind:', P[(own > 4) | (own < 1 / 4)].n.unique())
P = P[(own <= 4) & (own >= 1 / 4)].drop_duplicates('n')
A = pd.read_csv(RAW + 'observations.csv', low_memory=False)
A = A[A['metabolic rate'].notna() & A['body mass'].notna() & (A['metabolic rate - method'] != 'field metabolic rate')].copy()
A['n'] = [today(n) if c == 'Mammalia' else SLIP.get(n, n) for n, c in zip(A.species.str.capitalize(), A['class'])]
A = A[A.n.map(full)]
A['M'], A['B'], A['k'], A['fam'], A['ord'] = A['body mass'], A['metabolic rate'], A['class'], A.family, A.order
def who(r):
    a, y = re.match(r'^\(?(.*?),? \(?(\d{4})\w?\)?$', r.strip()).groups() if re.search(r'\d{4}', r) else (r, '')
    a = [re.sub(r' (Jr|III|II)\b\.?', '', x).strip() for x in re.split(r',|&| and ', a) if x.strip()]
    return (a[0] if len(a) == 1 else ' & '.join(a) if len(a) == 2 else a[0] + ' and others') + ' ' + y
A['ref'] = A.inTextReference.map(who)
T = pd.concat([P[['n', 'M', 'B', 'k', 'fam', 'ord', 'ref', 'L']], A[~A.n.isin(P.n)][['n', 'M', 'B', 'k', 'fam', 'ord', 'ref']]], ignore_index=True)
T['t'] = pd.concat([pd.Series([np.nan] * len(P)), pd.to_numeric(A[~A.n.isin(P.n)]['original temperature'], errors='coerce')], ignore_index=True).values
T = T.groupby('n').agg(M=('M', gm), B=('B', gm), k=('k', 'first'), fam=('fam', 'first'), ord=('ord', 'first'), ref=('ref', lambda r: r.value_counts().index[0]), t=('t', 'mean'), L=('L', 'first')).reset_index()
G = {'Mammalia': 0, 'Aves': 1, 'Reptilia': 2, 'Insecta': 3, 'Arachnida': 4, 'Malacostraca': 5, 'Chilopoda': 5}
T['g'] = T.k.map(G)
line = lambda x, y: np.polyfit(x, y, 1)
far = np.zeros(len(T), bool)
for g in range(5):
    I = T.index[T.g == g]; x, y = np.log10(T.M[I]), np.log10(T.B[I])
    r = y - np.polyval(line(x, y), x); s = 1.4826 * np.median(np.abs(r - np.median(r)))
    far[I[np.abs(r - np.median(r)) > 4 * s]] = True
print('left out as slips:', [f'{n} {b:.3g} W for {m:.3g} kg' for n, m, b in T[far][['n', 'M', 'B']].values])
T = T[~far].sort_values('n').reset_index(drop=True)

# how fire grows with weight, with relatives counted as relatives where there is a family tree (as in kin.py)
src = open('data/make/kin.py').read()
kin = dict(np=np, re=re, csv=csv, collections=collections, cholesky=cholesky, solve_triangular=solve_triangular, minimize_scalar=minimize_scalar, IN=RAW)
exec(src[src.index('class Tree:'):src.index('def plants')] + src[src.index('def two'):src.index('def singles')], kin)
fits = {}
for g, name in enumerate(['mammals', 'birds', 'reptiles', 'insects', 'spiders and kin']):
    Q = T[T.g == g]; x, y = np.log10(Q.M.values), np.log10(Q.B.values)
    a, b, *_ = kin['two'](x, y, np.ones(len(x))); r = y - np.polyval(line(x, y), x)
    f = dict(n=len(Q), strangers=round(float(a), 3), sure=round(float(1.96 * r.std(ddof=2) / np.sqrt(((x - x.mean()) ** 2).sum())), 3), off=round(float(10 ** r.std(ddof=2)), 2), at=round(float(10 ** np.mean(y - .75 * x)), 3))
    if g < 2:
        # those the family tree does not know are set aside
        tr = kin['nexus'](RAW + ['mammal.tre', 'bird.nex'][g]); tips = {'_'.join(k.split('_')[:2]) for k in tr.tip}
        old = {v: k for k, v in now.items()}
        also = collections.defaultdict(list)
        if g: [also[z.strip()].append(q['SCI_NAME']) for q in csv.DictReader(open(RAW + 'bird_names.csv')) for z in re.split('[;,]', q['Birdlife_name'] or '')]
        pick = [next((z for z in [n, old.get(n, ''), *also[n], kin['NEW'].get(n, '')] if z.replace(' ', '_') in tips), None) for n in Q.n]
        K = [i for i, z in enumerate(pick) if z]; tip = {'_'.join(k.split('_')[:2]): i for k, i in tr.tip.items()}
        C = tr.past(tr.place([tip[pick[i].replace(' ', '_')] for i in K]))
        f.update(related=len(K), kin=[round(v, 3) for v in kin['kinds'](C, x[K], y[K])])
    fits[name] = f; print(name, f)

L = lambda v, lo, hi: np.clip(np.round((np.log10(v) - lo) / (hi - lo) * 65535), 0, 65535).astype('<u2')
F = sorted({(f, o) for f, o in zip(T.fam, T.ord)}); R = sorted(set(T.ref))
assert T.M.between(1e-9, 1e3).all() and T.B.between(1e-9, 1e3).all() and T['L'].dropna().between(1e-2, 10).all()
num = np.stack([L(T.M, -9, 3), L(T.B, -9, 3), np.where(T.L.notna(), L(T.L.fillna(1), -2, 1), 0).astype('<u2'), T.fam.map({f: i for i, (f, _) in enumerate(F)}).values.astype('<u2'), T.ref.map({r: i for i, r in enumerate(R)}).values.astype('<u2'), (T.g * 256 + np.where(T.t.notna(), np.round(T.t.fillna(0) * 4) + 1, 0)).astype('<u2')], 1)
name = lambda n: N['said'].get(n) or (said.get(n) if isinstance(said.get(n), str) else '')
name = (lambda f: lambda n: f(n).replace("'", '’'))(name)
json.dump(dict(b=base64.b64encode(num.astype('<u2').tobytes()).decode(), f=[list(f) for f in F], r=R, fit=fits, n='\n'.join(n + (f'\t{name(n)}' if name(n) else '') for n in T.n)), open('src/data/burn.json', 'w'), ensure_ascii=False, separators=(',', ':'))
open('src/data/burn.json', 'a').write('\n')
print(len(T), 'animals:', T.g.map(dict(enumerate(['mammals', 'birds', 'reptiles', 'insects', 'spiders and kin', 'woodlice and a centipede']))).value_counts().to_dict(), '; with an English name:', sum(bool(name(n)) for n in T.n), '; from', len(R), 'sources')
