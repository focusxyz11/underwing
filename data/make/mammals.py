"""What beat.py and breath.py share: names, grown weights, longest lives and fires (PanTHERIA), and a fit with relatives counted as relatives.

RAW holds, as for burn.py: pantheria.rda, mdd.csv (English names), mammal.tre."""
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
name = lambda n: N['said'].get(n) or said[n].replace("'", '’')
SEAFAM = ['Phocidae', 'Otariidae', 'Odobenidae']


class Kind:
    """one kind, as PanTHERIA has it"""
    def __init__(s, n):
        s.n, s.p = n, P.loc[N['as'].get(n, n)] if N['as'].get(n, n) in P.index else None
        s.fam, s.ord = str(s.p.Family).strip(), str(s.p.Order).strip()

    def get(s, k, z):
        return round(float(s.p[k]) / z, 5) if s.p is not None and s.p[k] == s.p[k] else 0

    def fire(s, M):
        """its own fire at rest, brought to this weight, in W"""
        if not (s.get('BasalMetRate_mLO2hr', 1) and s.get('BasalMetRateMass_g', 1)): return 0
        return float(f"{s.get('BasalMetRate_mLO2hr', 1) * 20.083 / 3600 * (M / s.get('BasalMetRateMass_g', 1e3)) ** .75:.4g}")


src = open('data/make/kin.py').read()
kin = dict(np=np, re=re, csv=csv, collections=collections, cholesky=cholesky, solve_triangular=solve_triangular, minimize_scalar=minimize_scalar, IN=RAW)
exec(src[src.index('class Tree:'):src.index('def plants')] + src[src.index('def two'):src.index('def singles')], kin)
tr = kin['nexus'](RAW + 'mammal.tre'); tip = {'_'.join(k.split('_')[:2]): i for k, i in tr.tip.items()}; old = {v: k for k, v in now.items()}
TREE = tr, tip, {}


def fit(Q, y, tree=None):
    """the power, how sure, how far a kind stands from it, and the power with relatives counted as relatives (the two ways of kin.py)"""
    x, y = np.log10(Q.M.values), np.log10(np.asarray(y, float)); a, b = np.polyfit(x, y, 1); r = y - a * x - b
    tr, tip, also = tree or TREE
    K = [(i, z) for i, n in enumerate(Q.n) if (z := next((z.replace(' ', '_') for z in map(str, [n, old.get(n, ''), kin['NEW'].get(n, ''), N['tree'].get(n, ''), *also.get(n, [])]) if z.replace(' ', '_') in tip), None))]
    C = tr.past(tr.place([tip[z] for _, z in K])); I = [i for i, _ in K]
    s = np.sign(a); two = kin['kinds'](C, x[I], s * y[I])
    return dict(n=len(Q), power=round(float(a), 3), sure=round(float(1.96 * r.std(ddof=2) / np.sqrt(((x - x.mean()) ** 2).sum())), 3), off=round(float(10 ** r.std(ddof=2)), 2), related=len(I), kin=[round(float(s * v), 3) for v in two])


def birdtree():
    """the family tree of the birds, and the names it has for those of the book"""
    t = kin['nexus'](RAW + 'bird.nex'); also = collections.defaultdict(list)
    for q in csv.DictReader(open(RAW + 'bird_names.csv')):
        for z in re.split('[;,]', q['Birdlife_name'] or ''): also[z.strip()].append(q['SCI_NAME'])
    return t, {'_'.join(k.split('_')[:2]): i for k, i in t.tip.items()}, also


def packed(path, cols, k):
    """the rows of a table that is kept as 16-bit numbers; k: one pair of ends for each of the first columns"""
    J = json.load(open(path)); raw = np.frombuffer(base64.b64decode(J['b']), '<u2').reshape(-1, cols)
    return J, raw, lambda i, j: 10 ** ((k or J['r'])[j][0] + raw[i, j] / 65535 * ((k or J['r'])[j][1] - (k or J['r'])[j][0]))


def birds():
    """the birds of the book: weight in kg, family, name; and weight and fire (W) of those that were measured at rest"""
    J, raw, at = packed('src/data/birds.json', 9, None); L = [(l + '\t').split('\t')[:2] for l in J['n'].split('\n')]
    B = {n: (at(i, 0), J['f'][raw[i, 8] & 511][0], {'Gygis alba': 'White Tern'}.get(n, c) or n) for i, (n, c) in enumerate(L)}
    J, raw, at = packed('src/data/burn.json', 6, [(-9, 3), (-9, 3)])
    return B, {l.split('\t')[0]: (at(i, 0), at(i, 1)) for i, l in enumerate(J['n'].split('\n')) if raw[i, 5] >> 8 == 1}


# the middle, and the span that holds eight in ten
per = lambda x: [float(f'{q:.3g}') for q in np.quantile(x, [.5, .1, .9])]


def save(path, F, T):
    for k, v in F.items(): print(k, v)
    assert T.fam.notna().all()
    with open(path, 'w') as f: f.write(json.dumps(dict(fit=F, a=T.sort_values('n').to_dict('records')), ensure_ascii=False, separators=(',', ':')) + '\n')
