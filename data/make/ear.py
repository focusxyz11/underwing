"""How high an animal hears: data/ears.csv, PanTHERIA and a tree of relatives -> src/data/ear.json.

    python3 data/make/ear.py RAW        after burn.py (RAW as for kin.py and burn.py); then data/make/build.py, for how they are built

data/ears.csv holds one row for each kind that was asked, by training, which tones it hears. How high and how low: the highest and the lowest tone
that it still hears at 60 decibels, about as loud as talk. From ear to ear: how long a sound takes for the way round the head from one ear to the
other; for the dolphin, which hears in water, straight through the head.
  Heffner, Koay, Heffner & Mason 2022   table 1 of the free first version (10.21203/rs.3.rs-1466661, CC BY 4.0): 64 land mammals
  Heffner 2004 (10.1002/ar.a.20117)     how high five more monkeys and apes hear; their heads from Charlton, Owen & Swaisgood 2019 (10.1038/s41467-019-10768-y, CC BY 4.0)
  Heffner & Heffner 2010 (10.1002/ar.21292)   the bottlenose dolphin
Left out: kinds without a head or without a highest tone (red fox, mangabey, sheep, a gleaning bat), and all that were not asked but had their nerves measured.
Names were made those of the Mammal Diversity Database (Lemur fulvus, Marmosa elegans, Spalax, Felis domesticus and spelling mistakes)."""
import base64, json
import numpy as np, pandas as pd
from mammals import Kind, fit, name, per, save

H = pd.read_csv('data/ears.csv'); H.columns = ['n', 'med', 't', 'f', 'lo', 'src']
DIG = ['Nannospalax ehrenbergi', 'Heterocephalus glaber', 'Geomys bursarius']  # live in tunnels; cannot tell where a short sound comes from
J = json.load(open('src/data/burn.json')); raw = np.frombuffer(base64.b64decode(J['b']), '<u2').reshape(-1, 6)
B = {l.split('\t')[0]: 10 ** (raw[i, 0] / 65535 * 12 - 9) for i, l in enumerate(J['n'].split('\n'))}
for j in ('eye', 'sleep', 'breath', 'beat'): B.update({a['n']: a['M'] for a in json.load(open(f'src/data/{j}.json'))['a'] if a.get('M')})
LIKE = {'Lama pacos': 'Lama glama', 'Chlorocebus pygerythrus': 'Chlorocebus aethiops'}  # for its family, and the vervet's weight; the alpaca's own is in breath.json
SAID = {'Mustela putorius': 'Ferret', 'Canis familiaris': 'Dog'}
rows = []
for r in H.itertuples():
    k = Kind(LIKE.get(r.n, r.n)); M = k.get('AdultBodyMass_g', 1e3) or B.get(r.n)
    assert k.p is not None and M, (r.n, k.p is None, M)
    rows.append(dict(n=r.n, c=SAID.get(r.n) or name(r.n), fam=k.fam, ord=k.ord, M=float(f'{M:.4g}'), t=float(r.t), f=float(f'{r.f:.4g}'), lo=0 if r.lo != r.lo else r.lo, sea=int(r.med == 'water'), dig=int(r.n in DIG), src=r.src))
T = pd.DataFrame(rows)
up = T[T.dig == 0]
F = dict(all=fit(T.assign(M=T.t), T.f), up=fit(up.assign(M=up.t), up.f), weight=fit(up, up.f), head=fit(T[T.sea == 0], T.t[T.sea == 0]))
w = up.t * up.f / 1e3
F['up'].update(waves=per(w)[0], span=per(w)[1:], least=float(f'{w.min():.3g}'), most=float(f'{w.max():.3g}'))
F['dig'] = [float(f'{x:.2g}') for x in sorted(T.t[T.dig == 1] * T.f[T.dig == 1] / 1e3)]
save('src/data/ear.json', F, T)
print(len(T), 'kinds'); T['w'] = T.t * T.f / 1e3
print(T.sort_values('w')[['c', 'n', 'M', 't', 'f', 'w', 'fam', 'ord']].to_string())
