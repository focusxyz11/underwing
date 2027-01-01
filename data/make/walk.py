"""How animals walk when they choose the pace: data/walks.csv and data/legs.csv -> src/data/walk.json.

    python3 data/make/walk.py RAW        after build.py (RAW as for burn.py)

data/walks.csv holds one row for each film: 161 of 77 kinds of mammal that walked as they liked, in the wild or in a zoo, timed on film by Lees and others
2016 (10.1038/srep28825, table S1, CC BY); and ten men at their own pace, by Sun and others 2018 (10.7717/peerj.5517, table 2, CC BY). Their names are the book's own.
data/legs.csv holds one row for each kind: the hind legs of 44 kinds, for many of them the mean of several animals, measured, weighed and swung by Kilbourne & Hoffman 2015 (Zenodo 4965150, CC0);
and the speed and the Froude number of 36 kinds on film, by Catavitello and others 2018 (10.7554/eLife.38190, table 1, CC BY), from which
the height of the hip follows: v² ÷ (g × Froude). With a Froude number below 0.05 rounding alone moves it by more than a tenth, so those are left out.

The leg of a walker is taken from the nearest of these: its own, its own arm bones (build.json), its own hip on film, then its genus, then its family, each
brought to its weight as length ~ weight^(1/3). On film the hip comes out a little low where one animal walked at several speeds, so bones go first.

31 kinds of bird stand on the same films (64 of them; fattened farm ducks are left out, and the weight of the chukar, which cannot be right there). Their leg is thigh, shin and foot bone laid in one line:
measured by Bishop and others 2018 (10.1371/journal.pone.0192172, table 1, CC BY), Schaller 2008 (Heidelberg, 8852) and Ksepka and others 2015 (10.1111/joa.12367; the foot bone
is about 50 mm); the mute swan and the pintail by Böhmer and others 2019 (10.1098/rsos.181588, table S4, CC BY), read in a copy of that table. Any other bird brings its own foot bone
(the tarsus, AVONET), and the rest is as long as in its nearest measured relatives. A penguin's tarsus says little, so its three bones come from its weight, by the lines of
Jadwiszczak 2001 (Polish Polar Research 22, table 2) through 8 to 12 measured penguins. How a bird's leg swings was worked out from two that were cut up and weighed: an emu (Goetz and others 2008,
10.1016/j.jbiomech.2007.11.022, tables 1 and 2) and a guineafowl (Rubenson & Marsh 2009, 10.1152/japplphysiol.91115.2008, table 2; its bones as shares of its leg as in a chicken ≈)."""
import base64, csv, json, math
import numpy as np, pandas as pd
from mammals import Kind, name, fit, per

G = 9.80665
NOW = {'Canis lupus familiaris': 'Canis familiaris', 'Equus burchellii': 'Equus quagga', 'Equus quagga burchellii': 'Equus quagga', 'Hippopotamus amphibious': 'Hippopotamus amphibius',
       'Martes pennanti': 'Pekania pennanti', 'Equus': 'Equus caballus', 'Mus': 'Mus musculus'}
AS = {'Canis familiaris': 'Canis lupus', 'Canis lupus dingo': 'Canis lupus', 'Neovison vison': 'Martes martes', 'Cervus canadensis': 'Cervus elaphus'}  # only for the family and the weight
CALL = {'Canis lupus dingo': 'Dingo', 'Panthera pardus': 'Leopard', 'Cervus elaphus': 'Red Deer', 'Damaliscus lunatus': 'Topi', 'Tapirus bairdii': 'Baird’s Tapir'}
gm = lambda x: float(np.exp(np.mean(np.log(x)))); R = lambda x, k=4: float(f'{x:.{k}g}')
kind = lambda n: Kind(AS.get(n, n))
num = lambda s: float(s) if s else 0

# the birds of the book: their weight, tarsus, family and name
J = json.load(open('src/data/birds.json')); raw = np.frombuffer(base64.b64decode(J['b']), '<u2').reshape(-1, 9); at = lambda i, j: 10 ** (J['r'][j][0] + raw[i, j] / 65535 * (J['r'][j][1] - J['r'][j][0]))
BIRD = {n: dict(M=at(i, 0), TA=at(i, 7), fam=J['f'][raw[i, 8] & 511][0], c=c or n) for i, (n, c) in enumerate((l + '\t').split('\t')[:2] for l in J['n'].split('\n'))}
ORDER = {**{f: 'fowl' for f in ('Phasianidae', 'Numididae', 'Megapodiidae', 'Cracidae', 'Odontophoridae')}, 'Anatidae': 'waterfowl'}

legs, swing, bones3 = [], [], []
for r in csv.DictReader(open('data/legs.csv')):
    if r['name'] in BIRD:
        bones3.append((r['name'], num(r['kg']), num(r['leg cm']) / 100)); continue
    n = NOW.get(r['name'], r['name']); k = kind(n); M = num(r['kg']) or k.get('AdultBodyMass_g', 1e3)
    if r['leg cm']:
        L = num(r['leg cm']) / 100; swing.append(G * (num(r['one free swing s']) / 2 / math.pi) ** 2 / L); legs.append((n, k.fam, M, L, 'limb', bool(r['kg'])))
    elif num(r['froude']) >= .05: legs.append((n, k.fam, M, num(r['walks m/s']) ** 2 / G / num(r['froude']), 'film', True))
SHARE = round(float(np.mean(swing)), 2)  # a leg swings like a string this much of its length
bones = json.load(open('src/data/build.json'))['s']
arm = lambda n, lv: (bones.get(n, {}).get('A') or [0, 0, 9])[0] if (bones.get(n, {}).get('A') or [0, 0, 9])[2] == lv else 0
# the arm bones are kept at the weight that an animal has in the book
J = json.load(open('src/data/burn.json')); raw = np.frombuffer(base64.b64decode(J['b']), '<u2').reshape(-1, 6)
KG = {l.split('\t')[0]: 10 ** (raw[i, 0] / 65535 * 12 - 9) for i, l in enumerate(J['n'].split('\n'))}
for j in ('beat', 'breath', 'dive', 'sleep', 'ear', 'eye'): KG = {**{a['n']: a['M'] for a in json.load(open(f'src/data/{j}.json'))['a'] if a.get('M')}, **KG}
both = [L / (arm(n, 0) * (M / KG[n]) ** (1 / 3)) for n, _, M, L, how, w in legs if how == 'limb' and w and arm(n, 0) and n in KG]
ARM = round(gm(both), 2)  # a hind leg for each length of upper arm and radius


def leg(n, fam, M):
    """metres, and how near: 0 its own leg, 1 its own arm, 2 its own hip on film, 3 its genus, 4 its family, 5 only its weight"""
    to = lambda Q: gm([L * (M / m) ** (1 / 3) if w else L for _, _, m, L, _, w in Q])
    grown = ARM * (M / KG.get(n, M)) ** (1 / 3); gen = n.split()[0]
    limb, film = [q for q in legs if q[4] == 'limb'], [q for q in legs if q[4] == 'film']
    kin = [q for q in limb if q[0].split()[0] == gen and q[5]]
    # a leg that was measured without its weight may be a young one's: it counts only where its genus has no other
    own = [q for q in limb if q[0] == n and (q[5] or not kin)]
    for lv, Q, a in ((0, own, 0), (1, [], arm(n, 0)), (2, [q for q in film if q[0] == n], 0), (3, kin, arm(n, 1)), (3, [q for q in film if q[0].split()[0] == gen], 0),
                     (4, [q for q in limb if q[1] == fam and q[5]], arm(n, 2)), (4, [q for q in film if q[1] == fam], 0), (5, [q for q in limb if q[5]], 0)):
        if Q: return to(Q), lv
        if a: return a * grown, lv


# a bird's leg, cut up: for thigh, shin and foot bone their weight, length, centre from the upper end and how hard each is to turn about that centre; the toes lie at the end.
# Hung up straight, it would swing like a weight on a string this much of its length
def hung(P, toes):
    at, turn, pull = 0, 0, 0
    for m, l, c, i in P: turn += m * (at + c * l) ** 2 + i; pull += m * (at + c * l); at += l
    return (turn + toes * at * at) / (pull + toes * at) / at
CUT = dict(emu=hung([(2.7, .25, .33, .0166), (3.0, .42, .29, .0306), (.7, .41, .38, .0093)], .3),
           guineafowl=hung([(m, l, c, m * (r * l) ** 2) for m, l, c, r in ((.0625, .29, .411, .437), (.0492, .41, .343, .294), (.0082, .30, .475, .371))], .0062))
WING = round(float(np.mean(list(CUT.values()))), 2)
PENGUIN = lambda M: (52.88 * M ** .230 + 73.60 * M ** .288 + 23.05 * M ** .213) / 1e3


def perch(n, M):
    """the same for a bird: 0 its own leg, 4 its family, for its weight, 6 its own foot bone, and the rest as in its nearest measured relatives"""
    b = BIRD[n]; own = [q for q in bones3 if q[0] == n]
    if own: return gm([L * (M / m) ** (1 / 3) if m else L for _, m, L in own]), 0
    if b['fam'] == 'Spheniscidae': return PENGUIN(M), 4
    for near in (lambda q: q.split()[0] == n.split()[0], lambda q: BIRD[q]['fam'] == b['fam'], lambda q: ORDER.get(BIRD[q]['fam']) == ORDER[b['fam']]):
        Q = {}
        for q, m, L in bones3:
            if near(q): Q.setdefault(q, []).append(L * ((BIRD[q]['M'] / m) ** (1 / 3) if m else 1) / BIRD[q]['TA'])
        if Q: return b['TA'] * (M / b['M']) ** (1 / 3) * gm([gm(v) for v in Q.values()]), 6


W, A, B = {}, [], []
for r in csv.DictReader(open('data/walks.csv')): W.setdefault(r['name'], []).append([float(r[k]) if r[k] else BIRD[r['name']]['M'] for k in ('kg', 'strides per second', 'share on the ground')])
for n, V in sorted(W.items()):
    if n in BIRD:
        M, f, d = gm([v[0] for v in V]), gm([v[1] for v in V]), float(np.mean([v[2] for v in V])); L, lv = perch(n, M)
        B.append(dict(n=n, c=BIRD[n]['c'], fam=BIRD[n]['fam'], g='bird', M=R(M), L=R(L, 3), lv=lv, T=R(1 / f, 3), d=R(d, 3), k=len(V), to=[R(1 / max(v[1] for v in V), 3), R(1 / min(v[1] for v in V), 3)])); continue
    k = kind(n); M, f, d = gm([v[0] for v in V]), gm([v[1] for v in V]), float(np.mean([v[2] for v in V])); L, lv = leg(n, k.fam, M)
    A.append(dict(n=n, c=CALL.get(n) or name(n), fam=k.fam, ord=k.ord, M=R(M), L=R(L, 3), lv=lv, T=R(1 / f, 3), d=R(d, 3), k=len(V), to=[R(1 / max(v[1] for v in V), 3), R(1 / min(v[1] for v in V), 3)]))
T = pd.DataFrame(A)
T['half'] = math.pi * np.sqrt(SHARE * T.L / G); T['air'] = T['T'] * (1 - T.d); T['q'] = T.air / T.half
F = dict(share=SHARE, off=R(float(np.std(swing)), 2), span=[R(min(swing), 2), R(max(swing), 2)], legs=len(swing), lo=R(min(l[2] for l in legs if l[4] == 'limb'), 2), hi=R(max(l[2] for l in legs if l[4] == 'limb'), 2), arm=ARM, films=sum(a['k'] for a in A) - 1,
         stride=fit(T, T['T']), air=fit(T, T.air), q=per(T.q), ends=[R(T.q.min(), 2), R(T.q.max(), 2)], d=per(T.d))
b = lambda y, x: np.polyfit(np.log10(x), np.log10(y), 1)
F['rule'] = [R(10 ** b(T['T'], T.M)[1], 3), F['stride']['power']]; F['leg'] = [R(10 ** b([l[3] for l in legs if l[4] == 'limb' and l[5]], [l[2] for l in legs if l[4] == 'limb' and l[5]])[1], 3), R(b([l[3] for l in legs if l[4] == 'limb' and l[5]], [l[2] for l in legs if l[4] == 'limb' and l[5]])[0], 3)]
x, y = np.log10(T.L.values), np.log10(T['T'].values); g = np.random.default_rng(1).integers(0, len(T), (5000, len(T)))  # drawn again and again from the same walkers
slope = lambda x, y, g: [R(v, 2) for v in (np.polyfit(x, y, 1)[0], *np.quantile([np.polyfit(x[i], y[i], 1)[0] for i in g], [.025, .975]))]
F['byleg'] = slope(x, y, g)
# the same with only those walkers whose own leg was measured
x, y = x[(T.lv == 0).values], y[(T.lv == 0).values]; some = lambda n: np.random.default_rng(1).integers(0, n, (5000, n))
F['own'] = [len(x)] + slope(x, y, some(len(x)))
# the birds, in the same way
Q = {}
for n, m, L in bones3:
    if BIRD[n]['fam'] != 'Spheniscidae': Q.setdefault(n, []).append(L * ((BIRD[n]['M'] / m) ** (1 / 3) if m else 1))
LEG = np.linalg.lstsq(np.c_[np.ones(len(Q)), np.log([(BIRD[n]['TA'], BIRD[n]['M']) for n in Q])], np.log([gm(v) for v in Q.values()]), rcond=None)[0]; LEG = [R(math.exp(LEG[0]), 3), R(LEG[1], 3), R(LEG[2], 3)]
U = pd.DataFrame(B); U['half'] = math.pi * np.sqrt(WING * U.L / G); U['air'] = U['T'] * (1 - U.d); U['q'] = U.air / U.half
x, y = np.log10(U.L.values), np.log10(U['T'].values); o = (U.lv == 0).values
F['bird'] = dict(n=len(U), films=int(U.k.sum()), share=WING, cut=[R(v, 2) for v in CUT.values()], q=per(U.q), ends=[R(U.q.min(), 2), R(U.q.max(), 2)], d=per(U.d), byleg=slope(x, y, some(len(x))), own=[int(o.sum())] + slope(x[o], y[o], some(int(o.sum()))), legs=len({q[0] for q in bones3}),
                 # a bird's leg from its foot bone and its weight, through all that were measured but the penguin ≈; and the families that were seen to walk
                 leg=LEG, fams=sorted(set(U.fam)),
                 # how much of the differences between strides the leg tells, and how much the weight
                 tells=[R(np.corrcoef(np.log10(U[k]), y)[0, 1] ** 2, 2) for k in ('L', 'M')])
# how fast a walk is when nobody hurries: the Froude number, by weight ≈
C = [(num(r['kg']), num(r['froude'])) for r in csv.DictReader(open('data/legs.csv')) if r['froude']]
F['fr'] = [R(10 ** b([c[1] for c in C], [c[0] for c in C])[1], 2), R(b([c[1] for c in C], [c[0] for c in C])[0], 2)]
json.dump(dict(fit=F, a=A + B), open('src/data/walk.json', 'w'), ensure_ascii=False, separators=(',', ':')); open('src/data/walk.json', 'a').write('\n')
for k, v in F.items(): print(k, v)
print(T.lv.value_counts().to_dict()); print(T.sort_values('M')[['n', 'c', 'M', 'L', 'lv', 'T', 'd', 'k', 'half', 'air', 'q']].round(3).to_string())
print(U.sort_values('M')[['n', 'c', 'M', 'L', 'lv', 'T', 'd', 'k', 'half', 'air', 'q']].round(3).to_string())
