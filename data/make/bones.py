"""Leg bones: from the tables of the R package MASSTIMATE (GPL) to src/data/bones.json.
Run: python data/make/bones.py <folder of MASSTIMATE> <where to write bones.json>"""
import sys, os, json
import pandas as pd, numpy as np

P = sys.argv[1] + '/data/'
def rd(f):
    t = open(P + f + '.csv', encoding='latin-1').readline()
    sep = ';' if t.count(';') > t.count(',') else '\t' if '\t' in t else ',' if ',' in t else '\\s+'
    return pd.read_csv(P + f + '.csv', encoding='latin-1', sep=sep, engine='python')
E = rd('extants')
DC = rd('dino_comparisons')

E['D'] = E.FC / np.pi / 1000
E['M'] = E.BM / 1000

def ols(x, y):
    X_ = np.c_[np.ones(len(x)), x]
    b, *_ = np.linalg.lstsq(X_, y, rcond=None)
    r = y - X_ @ b
    s = np.sqrt((r ** 2).sum() / (len(x) - 2))
    se = s / np.sqrt(((x - x.mean()) ** 2).sum())
    return (b[0], b[1], se, 1 - (r ** 2).sum() / ((y - y.mean()) ** 2).sum(), s)
lM, lD = (np.log10(E.M), np.log10(E.D))
a = ols(lM, lD)
D_ = DC.groupby(['Taxon', 'Gait', 'FC', 'HC'], dropna=False).agg(n=('Recon.BM', 'count'), lo=('Recon.BM', 'min'), hi=('Recon.BM', 'max'), med=('Recon.BM', 'median'), clade=('Clade', 'first')).reset_index()

# a bone is taken as hollow for 0.6 of its width
KIN = 0.6
WALL = 1 - KIN ** 2
# the length of a bone from its width, for the ones whose length was not given
q = E.dropna(subset=['Femur.Length', 'Humerus.Length'])
lf = ols(np.log10(q.FC), np.log10(q['Femur.Length']))
lh = ols(np.log10(q.HC), np.log10(q['Humerus.Length']))
cor = {'Tyrannosaurus rex': 1.815}
D_['Taxon'] = D_.Taxon.str.strip().str.replace('dukei dukei', 'dukei')
bad = D_.Taxon.str.contains('indet|sp\\.') | ~D_.Taxon.str.contains(' ')
X = D_[~bad].copy()

# weight (g) from the bone's girth (mm): Campione & Evans 2012 and 2014
def w(r):
    if r.Gait == 'bip':
        return 10 ** (2.754 * np.log10(r.FC * np.sqrt(cor.get(r.Taxon, 2))) - 1.097)
    return 10 ** (2.749 * np.log10(r.FC + r.HC) - 1.104)
X['w'] = X.apply(w, axis=1)
r2 = X.groupby('Taxon').agg(lo=('lo', 'min'), hi=('hi', 'max'), n=('n', 'sum'))
X = X.sort_values(['Taxon', 'FC']).drop_duplicates('Taxon', keep='last').drop(columns=['lo', 'hi', 'n']).merge(r2, left_on='Taxon', right_index=True)
rn = lambda x, k=4: None if x is None or not np.isfinite(x) else float(f'{x:.{k}g}')
G_ = {'Glires': 'g', 'Carnivora': 'c', 'Reptilia': 'r', 'Ungulata': 'u', 'Euarchonta': 'p', 'Marsupialia': 'm', 'Afrotheria': 'a', 'Xenarthra': 'x', 'Eulipotyphla': 'i'}
NAMES = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'animal-names.json')))  # tidied by hand
an = [[NAMES[r.Species.strip()], r.Species.strip(), G_[r['Mon.Groups']], rn(r.M), rn(r.FC), rn(r.HC), rn(r['Femur.Length']), rn(r['Humerus.Length']), r['SP.']] for _, r in E.iterrows()]
di = [[r.Taxon, r.Taxon, 'd' if r.Gait == 'quad' else 'b', rn(r.w / 1000.0), rn(r.FC), rn(r.HC) if r.Gait == 'quad' else None, None, None, '', rn(r.lo / 1000.0, 3), rn(r.hi / 1000.0, 3), int(r.n), r.Clade if 'Clade' in r else r.clade] for _, r in X.iterrows()]
json.dump(dict(an=an, di=di, fit=[round(a[0], 4), round(a[1], 4)], lf=[round(v, 4) for v in lf[:2]], lh=[round(v, 4) for v in lh[:2]], wall=WALL), open(sys.argv[2], 'w'), ensure_ascii=False, separators=(',', ':'))

# what models of the whole body say, only for a bone of the same width (within 5%)
DC2 = DC.copy()
DC2['Taxon'] = DC2.Taxon.str.strip().str.replace('dukei dukei', 'dukei')
J = json.load(open(sys.argv[2]))
for d in J['di']:
    k = DC2[(DC2.Taxon == d[0]) & (abs(DC2.FC / d[4] - 1) <= 0.05)]
    d[9] = rn(k['Recon.BM'].min() / 1000.0, 3)
    d[10] = rn(k['Recon.BM'].max() / 1000.0, 3)
    d[11] = len(k)
json.dump(J, open(sys.argv[2], 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(an), 'living animals,', len(di), 'dinosaurs')
