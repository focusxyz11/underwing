"""Relatives: how width grows with size, with cousins counted as cousins, to src/data/kin.json.
Run: python data/make/kin.py <folder with the four files below> <where to write kin.json>   (needs numpy, scipy and node)

  bird.nex        McTavishLab/AvesData 4af84f1, Tree_versions/Aves_1.3/Clements2023/summary_dated_clements.nex
  bird_names.csv  the same, Taxonomy_versions/Clements2023/OTT_crosswalk_2023.csv
  mammal.tre      n8upham/MamPhy_v1 740b701, _DATA/MamPhy_fullPosterior_BDvr_Completed_5911sp_topoCons_NDexp_MCC_v2_target.tre
  plant.tre       megatrees/plant_20221117 f6981de, plant_megatree.tre

Two kinds are alike partly because they share a past. The family tree says how much of it; the data say how much that
matters (Pagel's lambda, by maximum likelihood). The page averages two ways to fit a line, so both are done here.
Trees: every single tree is kept, with its kind placed on the family tree, and what is odd about a kind set apart.
Legs: the rule for how much a leg helps its muscles rests on 12 animals, so how sure it is comes from them too."""
import sys, os, re, csv, json, subprocess, collections
import numpy as np
from scipy.linalg import cholesky, solve_triangular, cho_factor, cho_solve
from scipy.optimize import minimize, minimize_scalar

IN, OUT = sys.argv[1] + '/', sys.argv[2]
PTS = json.loads(subprocess.check_output(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kin.points.mjs')]))

class Tree:
    def __init__(s, nwk, names={}):
        s.par, s.L, s.kids, label = [], [], [], []
        def new(p):
            s.par.append(p); s.L.append(0.); s.kids.append([]); label.append('')
            if p >= 0: s.kids[p].append(len(s.par) - 1)
            return len(s.par) - 1
        at = new(-1)
        for t in re.findall(r"[(),]|:[^(),:;]+|'[^']*'|[^(),:;']+", re.sub(r'\[[^\]]*\]', '', nwk)):
            if t == '(': at = new(at)
            elif t == ',': at = new(s.par[at])
            elif t == ')': at = s.par[at]
            elif t[0] == ':': s.L[at] = float(t[1:])
            else: label[at] = t.strip().strip("'")
        s.dep = [0.] * len(s.par)
        for i in range(1, len(s.par)): s.dep[i] = s.dep[s.par[i]] + s.L[i]  # a parent always comes first
        s.top = max(s.dep)
        s.tip = {names.get(label[i], label[i]): i for i in range(len(s.par)) if not s.kids[i]}
    def up(s, i):
        o = [i]
        while s.par[o[-1]] >= 0: o.append(s.par[o[-1]])
        return o
    def shared(s, I):
        a = s.up(I[0])
        for i in I[1:]:
            b = set(s.up(i)); a = a[next(k for k, x in enumerate(a) if x in b):]
        return a[0]
    def add(s, p, at):
        """a new tip that leaves node p's line at depth `at`"""
        s.par.append(p); s.L.append(s.top - at); s.kids.append([]); s.kids[p].append(len(s.par) - 1); s.dep.append(s.top)
        return len(s.par) - 1
    def place(s, tips):
        """two of ours on one tip become sisters, a million years apart"""
        seen, out = set(), []
        for i in tips:
            if i in seen: i = s.add(s.par[i], max(s.dep[s.par[i]], s.top - 1))
            seen.add(i); out.append(i)
        return out
    def past(s, I):
        """the past that every two share, from 0 (nothing since the oldest split here) to 1 (all of it)"""
        n = len(I); C = np.zeros((n, n)); has = {}
        for k, i in enumerate(I):
            for u in s.up(i): has.setdefault(u, []).append(k)
        for u in has:
            done = []
            for g in [has[c] for c in s.kids[u] if c in has]:
                if done: C[np.ix_(done, g)] = s.dep[u]; C[np.ix_(g, done)] = s.dep[u]
                done = done + g
        C[np.arange(n), np.arange(n)] = [s.dep[i] for i in I]
        C /= s.top
        return (C - C.min()) / (1 - C.min())

def nexus(f):
    t = open(f).read(); m = re.search(r'translate(.*?);', t, re.S | re.I)
    names = {a.split()[0]: a.split()[1].strip("'") for a in m.group(1).split(',') if len(a.split()) > 1} if m else {}
    return Tree(re.sub(r'\[[^\]]*\]', '', re.search(r'\n\s*tree [^=]*=\s*(.*?;)\s*\n', t, re.S | re.I).group(1)), names)

# old names, and slips in the source, by the name the family tree uses
NEW = dict(a.split(': ') for a in '''Alopex lagopus: Vulpes lagopus|Urocyon cinereoargentus: Urocyon cinereoargenteus|Panthera tigris_altaica: Panthera tigris|Panthera tigris_tigris: Panthera tigris|Panthera unica: Panthera uncia|Galerella sanguinea: Herpestes sanguineus|Suricata suricata: Suricata suricatta|Lutra canadensis: Lontra canadensis|Mustela erminae: Mustela erminea|Mustela vison: Neovison vison|Taxidae taxus: Taxidea taxus|Saguinus sp.: Saguinus oedipus|Pongo Pygmaeus: Pongo pygmaeus|Oryzomys albigularis: Nephelomys albigularis|Dasyprocta aguti: Dasyprocta leporina|Echimys didelphoides: Makalata didelphoides|Echimys semivillosus: Pattonomys semivillosus|Thomomys Talpoides: Thomomys talpoides|Hydrochaeris hydrochaeris: Hydrochoerus hydrochaeris|Cynomys leucurus?: Cynomys leucurus|Funisciurus pyrrhopus: Funisciurus pyrropus|Spermophilus adocetus: Notocitellus adocetus|Spermophilus franklinii: Poliocitellus franklinii|Spermophilus lateralis: Callospermophilus lateralis|Spermophilus richardsonii: Urocitellus richardsonii|Spermophilus tridecemlineatus: Ictidomys tridecemlineatus|Aepyceros malampus: Aepyceros melampus|Cervus duvaucelii: Rucervus duvaucelii|Equus burchelli?: Equus quagga|Amazilia amabilis: Polyerata amabilis|Amazilia chionogaster: Elliotomyia chionogaster|Amazilia decora: Polyerata decora|Amazilia edward: Saucerottia edward|Amazilia eliciae: Chlorestes eliciae|Amazilia oenone: Chrysuronia oenone|Amazilia saucerottei: Saucerottia saucerottei|Campylopterus cuvierii: Phaeochroa cuvierii|Cyanecula svecica: Luscinia svecica|Elvira chionura: Microchera chionura|Nannopterum auritus: Nannopterum auritum|Polihierax insignis: Neohierax insignis|Sylvia communis: Curruca communis|Sylvia curruca: Curruca curruca|Sylvia hortensis: Curruca hortensis|Sylvia nisoria: Curruca nisoria'''.split('|'))
# a genus that the plant tree lacks, by a close one
NEAR = dict(Allophylus='Cupania', Cerasus='Prunus', Conostegia='Miconia', Fagraea='Gentiana', Falcataria='Albizia', Laetia='Casearia', Milletia='Millettia', Thevetia='Cerbera', Trichospermum='Grewia')
key = lambda n: n.replace(' ', '_')

def birds(names):
    t = nexus(IN + 'bird.nex'); also = collections.defaultdict(list)
    for r in csv.DictReader(open(IN + 'bird_names.csv')):
        for x in re.split('[;,]', r['Birdlife_name'] or ''): also[x.strip()].append(r['SCI_NAME'])
    pick = lambda n: next(t.tip[key(x)] for x in [n, *also[n], NEW.get(n, '')] if key(x) in t.tip)
    return t.past(t.place([pick(n) for n in names]))
def mammals(names):
    t = nexus(IN + 'mammal.tre'); tip = {'_'.join(k.split('_')[:2]): i for k, i in t.tip.items()}
    pick = lambda n: next(tip[key(x)] for x in (n, NEW.get(n, '')) if key(x) in tip)
    return t.past(t.place([pick(n) for n in names]))
def plants(names):
    t = Tree(open(IN + 'plant.tre').read()); of = collections.defaultdict(list); node = {}
    for k, i in list(t.tip.items()): of[k.split('_')[0]].append(i)
    def pick(n):
        if key(n) in t.tip: return t.tip[key(n)]
        g = n.split()[0]; g = g if g in of else NEAR[g]
        if g not in node: node[g] = t.shared(of[g]) if len(of[g]) > 1 else t.par[of[g][0]]
        return t.add(node[g], t.dep[node[g]])
    print('kinds of tree set beside their relatives:', sum(key(n) not in t.tip for n in names), 'of', len(names))
    return t.past([pick(n) for n in names])

def two(x, y, o):
    x = x - o * (o @ x) / (o @ o); y = y - o * (o @ y) / (o @ o)
    return x @ y / (x @ x), np.sqrt(y @ y / (x @ x)), x, y
def kinds(C, x, y):
    n = len(x); d = np.arange(n)
    def white(l):
        R = l * C; R[d, d] = np.diag(C); L = cholesky(R, lower=True)
        return [solve_triangular(L, a, lower=True) for a in (x, y, np.ones(n))], 2 * np.log(np.diag(L)).sum()
    def off(l, both):
        (a, b, o), det = white(l); s, _, a, b = two(a, b, o)
        if both: return n * np.log(np.linalg.det(np.array([[a @ a, a @ b], [a @ b, b @ b]]) / n)) + 2 * det
        r = b - s * a; return n * np.log(r @ r / n) + det
    out = []
    for both in (False, True):
        q = minimize_scalar(lambda l: off(l, both), bounds=(0, 1), method='bounded', options=dict(xatol=1e-4))
        out.append(float(two(*white(q.x)[0])[both]))
    return out
def singles(C, of, x, y):
    N = np.bincount(of).astype(float); K, n = len(N), len(x)
    def slope(x, y):
        X = np.c_[np.ones(n), x]; Zx = np.c_[N, np.bincount(of, x)]; Zy = np.bincount(of, y)
        def go(p, last=False):
            s1, s2, e = np.exp(p); Lg = cholesky(s1 * C + s2 * np.eye(K), lower=True)
            M = cho_factor(cho_solve((Lg, True), np.eye(K)) + np.diag(N) / e, lower=True)
            A = X.T @ X / e - Zx.T @ cho_solve(M, Zx) / e**2; c = X.T @ y / e - Zx.T @ cho_solve(M, Zy) / e**2; b = np.linalg.solve(A, c)
            return b[1] if last else n * np.log(e) + 2 * np.log(np.diag(Lg)).sum() + 2 * np.log(np.diag(M[0])).sum() + y @ y / e - Zy @ cho_solve(M, Zy) / e**2 - b @ c
        r = min((minimize(go, s, method='Nelder-Mead', options=dict(xatol=1e-4, fatol=1e-5, maxiter=900)) for s in ([-5, -5, -5], [-3, -6, -4])), key=lambda r: r.fun)
        return go(r.x, True)
    a, b = slope(x, y), slope(y, x)
    return [float(a), float(np.sqrt(a / b))]

res = {}
for g, P in PTS.items():
    x, y = np.log10([p[0] for p in P]), np.log10([p[1] for p in P]); names = sorted({p[2] for p in P}) if g == 'tree' else [p[2] for p in P]
    old = [float(v) for v in two(x, y, np.ones(len(x)))[:2]]
    new = singles(plants(names), np.array([names.index(p[2]) for p in P]), x, y) if g == 'tree' else kinds({'bird': birds, 'animal': mammals}[g](names), x, y)
    res[g] = dict(n=len(P), kinds=len(names), strangers=[round(v, 4) for v in old], fit=[round(v, 4) for v in new])
    print(g, res[g])

# weight in kg, and the pull of the ground / the pull of the muscles: read from the drawn dots of Hutchinson 2021, fig. 3A
# (doi 10.1242/jeb.217463, CC BY 4.0; his own line: slope 0.26, 0.19 to 0.33). It names no animal: these are the likeliest, by weight
LEGS = [(0.0231, 0.162), (0.0363, 0.153), (0.0598, 0.13), (0.0926, 0.0846), (0.128, 0.144), (1.17, 0.164), (2.93, 0.511), (27.1, 0.879), (33.4, 0.81), (39.8, 0.496), (64.6, 0.779), (273, 1.21)]
WHO = ['Peromyscus maniculatus', 'Mus musculus', 'Elephantulus rufescens', 'Tamias striatus', 'Ictidomys tridecemlineatus', 'Cynomys ludovicianus', 'Dasyprocta punctata', 'Capra hircus', 'Canis lupus', 'Hydrochoerus hydrochaeris', 'Odocoileus virginianus', 'Equus caballus']
def legs():
    x, y = np.log10(np.array(LEGS)).T; n = len(x); C = mammals(WHO)
    def go(l, last=False):
        V = l * C; V[np.arange(n), np.arange(n)] = np.diag(C); L = cholesky(V, lower=True)
        X, Y = [solve_triangular(L, a, lower=True) for a in (np.c_[np.ones(n), x], y)]; b = np.linalg.lstsq(X, Y, rcond=None)[0]; r = Y - X @ b
        return (b, L * np.sqrt(r @ r / (n - 2))) if last else n * np.log(r @ r / n) + 2 * np.log(np.diag(L)).sum()
    b, L = go(minimize_scalar(go, bounds=(0, 1), method='bounded', options=dict(xatol=1e-4)).x, True)
    # 3,000 made-up sets of 12 animals, drawn from the fit: where 95 of 100 of them land
    rnd = np.random.default_rng(3)
    made = [np.mean(kinds(C, x, b[0] + b[1] * x + L @ rnd.standard_normal(n))) for _ in range(3000)]
    return dict(n=n, strangers=[round(float(v), 4) for v in two(x, y, np.ones(n))[:2]], fit=[round(v, 4) for v in kinds(C, x, y)], sure=[round(float(v), 3) for v in np.percentile(made, [2.5, 97.5])])
res['legs'] = legs(); print('legs', res['legs'])
json.dump(res, open(OUT, 'w')); open(OUT, 'a').write('\n')
