"""How mammals are built: the bones of the arm, the tail, the ears, the forearm of a bat, to src/data/build.json.
Run after burn.py, beat.py, breath.py, dive.py, sleep.py, eye.py and ear.py: python data/make/build.py <folder with the files below>   (needs numpy, pandas and pyreadr)

  Table_S01.csv      Caleb-M-Gordon/limb-proportions-aquatic-amniotes-2025, input_data/Table_S01.csv (MIT)
                     limb bones of living and fossil animals, measured by Gordon and others 2025
  neon/*.csv         small mammals caught, measured and let go by NEON, 2013 to 2017: every file of weecology/neon-mammal-size
                     and courttini-AR1-small-mammals with a tail in it, and their weights
  atlantic.csv       fhmgoncalves/Goncalves-et-al.-2018..., ATLANTIC_TR_means.csv (free of restrictions): tails and forearms
  pantheria.rda      as in burn.py (CC0): weights, and the forearms of bats

  src/data/bones.json   the length of the upper arm of animals that were weighed themselves

An animal's own bones come first. Without them, those of its nearest measured relative: the same genus, then the family,
each brought to its weight as length ~ weight^(1/3). Further than a family nothing is taken."""
import sys, csv, json, glob, base64, collections
import numpy as np, pandas as pd, pyreadr
RAW = sys.argv[1] + '/'
B = json.load(open('src/data/burn.json')); raw = np.frombuffer(base64.b64decode(B['b']), '<u2').reshape(-1, 6)
names = [l.split('\t')[0] for l in B['n'].split('\n')]
M = {n: 10 ** (raw[i, 0] / 65535 * 12 - 9) for i, n in enumerate(names)}
fam = {n: B['f'][raw[i, 3]][0] for i, n in enumerate(names) if raw[i, 5] >> 8 == 0}
# and the animals whose hearts, breaths, dives, nights, eyes or ears were measured
for a in json.load(open('src/data/beat.json'))['a'] + json.load(open('src/data/breath.json'))['a'] + json.load(open('src/data/dive.json'))['a'] + json.load(open('src/data/sleep.json'))['a'] + json.load(open('src/data/ear.json'))['a'] + [a for a in json.load(open('src/data/eye.json'))['a'] if a['g'] == 'mammal']:
    if a['n'] not in M and a.get('g') != 'bird' and a['ord'] not in ('Cetacea', 'Sirenia') and a['n'] != 'Homo sapiens': M[a['n']], fam[a['n']] = a['M'], a['fam']
P = pyreadr.read_r(RAW + 'pantheria.rda'); P = P[list(P)[0]]
P['n'] = P.Genus.astype(str) + ' ' + P.Species.astype(str)
WAS = {'Eudorcas': 'Gazella', 'Nanger': 'Gazella', 'Parahyaena': 'Hyaena'}  # PanTHERIA has older names
kg = {**{n: g / 1e3 for n, g in zip(P.n, P.AdultBodyMass_g) if g > 0}, **M}
# and the walkers, at the weight of those on film
for n in sorted({r['name'] for r in csv.DictReader(open('data/walks.csv')) if (P.Genus == WAS.get(r['name'].split()[0], r['name'].split()[0])).any()} - {*M, 'Homo sapiens'}):  # the birds are not in PanTHERIA
    M[n] = float(np.exp(np.mean([np.log(float(r['kg'])) for r in csv.DictReader(open('data/walks.csv')) if r['name'] == n])))
    fam[n] = str(P[P.Genus == WAS.get(n.split()[0], n.split()[0])].Family.iloc[0]).strip(); kg[n] = M[n]
FAM = {**dict(zip(P.n, P.Family.astype(str))), **fam}; ORD = dict(zip(P.Family.astype(str), P.Order.astype(str)))
# a camel or llama that nobody named more closely lends its proportions
kg['Camelid sp'], FAM['Camelid sp'] = 1, 'Camelidae'
gm = lambda v: float(np.exp(np.mean(np.log(v))))
two = lambda n: ' '.join(n.replace('_', ' ').split()[:2])

# the arm: upper arm and radius, and the hand to the tip of its longest finger, in metres; one row for each kind
f = lambda x: float(x) if x and x.replace('.', '', 1).isdigit() else np.nan
L, H = collections.defaultdict(list), collections.defaultdict(list)
for r in csv.DictReader(open(RAW + 'Table_S01.csv', encoding='utf-8-sig')):
    if r['MajorClade'] != 'Pan-Mammalia' or r['Length_units'] != 'mm' or r['Subgroup2'] == 'Cetacea' or r['Neonate?'] == 'Yes' or r['last_occurrence (mya)'].strip() not in ('0', '0.0'): continue
    h, u, w = (f(r[k]) / 1e3 for k in ('Humerus', 'Radius', 'Hand'))
    if h == h and u == u and two(r['Taxon']) in kg and ORD.get(FAM.get(two(r['Taxon']))) not in ('Cetacea', 'Sirenia'): L[two(r['Taxon'])].append((h + u, w)); H[two(r['Taxon'])].append(h)
# a skeleton in a drawer has no weight: where one is far smaller or larger than its family's that were weighed, only its proportions are used
arm = {n: (gm([a for a, _ in v]), gm([w for _, w in v if w == w]) if any(w == w for _, w in v) else np.nan) for n, v in L.items()}
fore = {n: arm[n][0] / gm([f0 for f0 in H[n]]) for n in arm}; palm = {n: arm[n][1] / arm[n][0] for n in arm if arm[n][1] == arm[n][1]}
def near(D, n, all=1):
    for kin in ([n] if n in D else [], [k for k in D if k.split()[0] == n.split()[0]], [k for k in D if FAM.get(k) == FAM.get(n)], [k for k in D if ORD.get(FAM.get(k)) == ORD.get(FAM.get(n))] if all else [], [*D] if all else []):
        if kin: return gm([D[k] for k in kin])
W = {two(r[1]): (r[7] / 1e3, r[3]) for r in json.load(open('src/data/bones.json'))['an'] if r[2] not in 'ra' and r[7] and two(r[1]) in FAM}
per = {n: h * near(fore, n) / m ** (1 / 3) for n, (h, m) in W.items()}
out_of = []
for n in arm:
    x, y = arm[n][0] / kg[n] ** (1 / 3), near(per, n, 0)
    if n in per or n == 'Camelid sp': continue
    if y and not .75 < x / y < 1.33: out_of.append(n); continue
    per[n] = x
print('a skeleton of another size than its kind, left to its proportions:', out_of)
out = collections.defaultdict(dict)
R4 = lambda x: float(f'{x:.4g}')
for n in fam:
    for lv, kin in enumerate([[n] if n in per else [], [k for k in per if k.split()[0] == n.split()[0]], [k for k in per if FAM.get(k) == fam[n]]]):
        if not kin: continue
        a = gm([per[k] for k in kin]) * M[n] ** (1 / 3)
        out[n]['A'] = [R4(a), R4(a * near(palm, n)), lv, kin[0] if len(kin) == 1 else len(kin), int(any(k in arm for k in kin)) + 2 * int(any(k in W for k in kin))]
        break

# tails and ears of live animals, for their weight
N = collections.defaultdict(lambda: collections.defaultdict(list)); seen = set()
for file in sorted(glob.glob(RAW + 'neon/*.csv')):
    for r in csv.DictReader(open(file, encoding='utf8', errors='replace')):
        i = r.get('uid') or r.get('nightuid', '') + r.get('trapCoordinate', '')
        if r.get('lifeStage') != 'adult' or i in seen: continue
        seen.add(i)
        for k in ('earLength', 'tailLength', 'weight'):
            if f(r.get(k)) > 0: N[two(r['scientificName'])][k].append(f(r[k]))
A = pd.read_csv(RAW + 'atlantic.csv', encoding='latin1').set_index('binomial')
def small(n):
    """tail, ear in metres and the weight of those that were measured; at least five of them"""
    o = {}
    v = N.get(n)
    if v and len(v['weight']) >= 5:
        for k, q in (('T', 'tailLength'), ('E', 'earLength')):
            if len(v[q]) >= 5: o[k] = [np.median(v[q]) / 1e3, np.median(v['weight']) / 1e3, len(v[q]), 0]
    if 'T' not in o and n in A.index and A.N_tail_length[n] >= 3 and A.Body_mass_mean[n] > 0: o['T'] = [A.tail_length_mean[n] / 1e3, A.Body_mass_mean[n] / 1e3, int(A.N_tail_length[n]), 1]
    return o
S = {n: o for n in {*N, *A.index} if len(n.split()) == 2 and (o := small(n))}
for n in fam:
    for k in 'TE':
        kin = [n] if n in S and k in S[n] else [q for q in S if q.split()[0] == n.split()[0] and k in S[q]]
        if kin:
            x = gm([S[q][k][0] / S[q][k][1] ** (1 / 3) for q in kin]) * M[n] ** (1 / 3)
            out[n][k] = [R4(x), int(kin != [n]), S[n][k][2] if kin == [n] else kin[0] if len(kin) == 1 else len(kin), S[kin[0]][k][3]]

# bats: the forearm, which is what people measure on a bat
wing = {n: x / 1e3 for n, x in zip(P.n, P.AdultForearmLen_mm) if x > 0}
wing.update({n: A.forearm_mean[n] / 1e3 for n in A.index if n not in wing and A.N_forearm[n] >= 3})
bats = [n for n in fam if n in wing]
for n in bats: out[n]['F'] = R4(wing[n])
k = gm([wing[n] / M[n] ** (1 / 3) for n in bats])
json.dump(dict(bat=R4(k), s={n: out[n] for n in sorted(out)}), open('src/data/build.json', 'w'), separators=(',', ':'))
open('src/data/build.json', 'a').write('\n')
c = lambda q: sum(1 for o in out.values() if q(o))
print('mammals', len(fam), '| arms: own', c(lambda o: 'A' in o and o['A'][2] == 0), 'genus', c(lambda o: 'A' in o and o['A'][2] == 1), 'family', c(lambda o: 'A' in o and o['A'][2] == 2),
      '| tails: own', c(lambda o: 'T' in o and not o['T'][1]), 'genus', c(lambda o: 'T' in o and o['T'][1]), '| ears: own', c(lambda o: 'E' in o and not o['E'][1]), 'genus', c(lambda o: 'E' in o and o['E'][1]), '| forearms', len(bats))
