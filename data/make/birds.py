"""Birds: from AVONET, the wingspans of Fox 2026 and the names of AviList to src/data/birds.json.
Run: python data/make/birds.py <AVONET Supplementary dataset 1.xlsx> <wingspan_fox2026_AppendixS1.xlsx> <AviList-v2025b-10Jun2026-extended.xlsx> <where to write birds.json>"""
import sys, json, re, base64
import pandas as pd, numpy as np

A = pd.read_excel(sys.argv[1], sheet_name='AVONET1_BirdLife')
W = pd.read_excel(sys.argv[2], sheet_name='wingspan data')
V = pd.read_excel(sys.argv[3], sheet_name=0, header=0)

# the span: measured if anyone did, else the paper's own prediction, else its general rule
B = A.merge(W[['Species1', 'model_used', 'wingspan_reported_mid_all', 'wingspan_predicted_order', 'wingspan_predicted_global']], on='Species1', how='left')
WLc = B['Wing.Length'] / 10
gl = 3.7 * WLc - 7.57
B['WS'] = np.where(B.model_used == 'empirical', B.wingspan_reported_mid_all, np.where(B.model_used == 'order_model', B.wingspan_predicted_order, np.where(B.model_used == 'global_model', B.wingspan_predicted_global, gl)))
B['src'] = np.where(B.model_used == 'empirical', 'm', np.where(B.model_used.isna(), 'g', 'p'))
low = B.WS < 2.2 * WLc
B.loc[low, 'WS'] = 2.2 * WLc[low]
B['S'] = (np.pi / 2 * WLc * B.Secondary1 / 10 + (B.WS - 2 * WLc) * B.Secondary1 / 10) / 10000.0
B['M'] = B.Mass / 1000
rho = 1.225
g = 9.81
CL = 1.6
B['wl'] = B.M * g / B.S
B['vmin'] = np.sqrt(2 * B.wl / (rho * CL))
B['ue'] = 4.3 * B.wl ** 0.31
# birds that cannot fly, marked by hand
FF = ['Spheniscidae', 'Apterygidae', 'Casuariidae', 'Rheidae', 'Struthionidae']
NF = ['Strigops habroptilus', 'Phalacrocorax harrisi', 'Tachyeres brachypterus', 'Tachyeres pteneres', 'Tachyeres leucocephalus', 'Rollandia microptera', 'Podiceps taczanowskii', 'Porphyrio hochstetteri', 'Gallirallus australis', 'Gallirallus sylvestris', 'Hypotaenidia sylvestris', 'Atlantisia rogersi', 'Laterallus rogersi', 'Megacrex inepta', 'Habroptila wallacii', 'Gallirallus okinawae', 'Hypotaenidia okinawae', 'Anas aucklandica', 'Anas nesiotis', 'Gallirallus owstoni', 'Hypotaenidia owstoni', 'Tribonyx mortierii', 'Aramidopsis plateni', 'Gallinula comeri', 'Gymnocrex', 'Porzana atra', 'Zapornia atra']
B['nofly'] = B.Family1.isin(FF) | B.Species1.isin(NF)

B.loc[B.Species1 == 'Nannopterum harrisi', 'nofly'] = True
sp = V[V.Taxon_rank == 'species'].copy()
nm = lambda r: next((str(r[c]).strip() for c in ('English_name_BirdLife_v10', 'English_name_AviList', 'English_name_Clements_v2025') if isinstance(r[c], str) and r[c].strip()), None)
sp['en'] = sp.apply(nm, axis=1)
byid = {str(a).strip(): e for a, e in zip(sp.AvibaseID, sp.en) if isinstance(a, str)}
byn = dict(zip(sp.Scientific_name.str.strip(), sp.en))
# how a bird stands, by family, a guess: neck in body widths, slope of the body, 1 hooked beak, 2 webbed feet
F = {}

def put(names, neck=None, ang=None, form=0):
    for n in names.split():
        F[n] = [neck, ang, form]
put('Accipitridae Cathartidae Pandionidae Sagittariidae Falconidae', 0.55, 42, 1)
put('Strigidae Tytonidae', 0.15, 62, 1)
put('Psittacidae Psittaculidae Cacatuidae Strigopidae', 0.35, 55, 1)
put('Anatidae', 1.7, 8, 2)
put('Anhimidae', 1.6, 12, 0)
put('Ardeidae Ciconiidae Threskiornithidae Balaenicipitidae Scopidae', 2.3, 28, 0)
put('Gruidae Aramidae', 2.6, 22, 0)
put('Phoenicopteridae', 4.2, 12, 2)
put('Struthionidae Rheidae Casuariidae', 2.9, 16, 0)
put('Apterygidae', 0.9, 18, 0)
put('Spheniscidae', 0.55, 80, 2)
put('Laridae Stercorariidae Procellariidae Diomedeidae Hydrobatidae Oceanitidae Alcidae', 0.55, 12, 2)
put('Phalacrocoracidae Anhingidae', 2.0, 48, 2)
put('Sulidae Pelecanidae Fregatidae Phaethontidae', 1.5, 24, 2)
put('Gaviidae Podicipedidae', 1.7, 14, 2)
put('Otididae Cariamidae', 1.8, 18, 0)
put('Phasianidae Numididae Cracidae Megapodiidae Odontophoridae Tinamidae', 1.1, 20, 0)
put('Rallidae Jacanidae Heliornithidae', 0.9, 18, 0)
put('Scolopacidae Charadriidae Recurvirostridae Haematopodidae Burhinidae Glareolidae Rostratulidae Ibidorhynchidae Dromadidae', 0.8, 18, 0)
put('Apodidae Hemiprocnidae Hirundinidae', 0.2, 34, 0)
put('Trochilidae', 0.4, 46, 0)
put('Columbidae', 0.7, 26, 0)
put('Picidae', 0.4, 66, 0)
put('Alcedinidae Bucerotidae Ramphastidae', 0.4, 46, 0)
fam = sorted(B.Family1.unique())
ft = [[f, *(F.get(f) or [0.4, 30 if B[B.Family1 == f]['Primary.Lifestyle'].mode()[0] == 'Terrestrial' else 42, 0])] for f in fam]
fi = {f: i for i, f in enumerate(fam)}
B = B.sort_values('Species1').reset_index(drop=True)
q = lambda x, a, b: np.clip(np.round((np.log10(np.asarray(x, float).clip(1e-09)) - a) / (b - a) * 65535), 0, 65535).astype('<u2')
cols = dict(M=(B.M, -3, 2.3), WS=(B.WS / 100, -1.6, 0.8), WL=(B['Wing.Length'] / 1000, -2.6, 0.3), S1=(B.Secondary1 / 1000, -2.8, 0.2), T=(B['Tail.Length'] / 1000, -2.8, 0.4), BL=(B['Beak.Length_Culmen'] / 1000, -3, 0), BD=(B['Beak.Depth'] / 1000, -3.4, -0.8), TA=(B['Tarsus.Length'] / 1000, -3, 0))
B['en'] = [byn.get(s_) or byid.get('avibase-' + str(i).strip().split('-')[-1]) for s_, i in zip(B.Species1, B['Avibase.ID1'])]

# a name through the second half of the Latin one, when only one bird of the family has it
st = lambda s_: re.sub('(us|a|um|is|e|er|ra|rum|i|ii|ensis|ense)$', '', s_.split()[1])
idx = {}
for s_, f_, e_ in zip(sp.Scientific_name, sp.Family, sp.en):
    idx.setdefault((str(f_).strip(), st(s_)), set()).add(e_)
for i in B[B.en.isna()].index:
    c_ = idx.get((B.Family1[i], st(B.Species1[i])))
    if c_ and len(c_) == 1:
        B.loc[i, 'en'] = next(iter(c_))
# weights that do not fit the rest of the bird
L_ = np.log10
ok_ = ~B.nofly
X_ = np.c_[np.ones(len(B)), L_(B['Wing.Length']), L_(B['Tarsus.Length']), L_(B['Tail.Length'].clip(1)), L_(B['Beak.Length_Culmen'])]
fmz = B.Family1.values
be, *_ = np.linalg.lstsq(X_[ok_], L_(B.M)[ok_], rcond=None)
r0 = L_(B.M) - X_ @ be
rs = r0 - r0.groupby(fmz).transform('median')
mad = rs.abs().groupby(fmz).transform('median').clip(lower=0.02) * 1.4826
B['zf'] = rs / mad
B['rs'] = rs
B['odd'] = ~B.nofly & ((B.zf.abs() > 6) & (B.rs.abs() > 0.25) | (B.rs.abs() > 0.42))
fc = np.array([fi[f] for f in B.Family1], dtype=int) | np.where(B.src == 'm', 0, np.where(B.src == 'p', 1, 2)).astype(int) << 9 | B.nofly.values.astype(int) << 11 | (B.Inference == 'YES').values.astype(int) << 12 | B.odd.values.astype(int) << 13
arr = np.stack([q(*v_) for v_ in cols.values()] + [fc.astype('<u2')], 1).astype('<u2')
# how it lives: home, food, way of life, travels; the middle of its range, how far north and south, and how big
HOME = ['Forest', 'Shrubland', 'Woodland', 'Grassland', 'Wetland', 'Marine', 'Rock', 'Human Modified', 'Coastal', 'Riverine', 'Desert']
FOOD = ['Invertivore', 'Omnivore', 'Frugivore', 'Aquatic predator', 'Granivore', 'Nectarivore', 'Vertivore', 'Herbivore terrestrial', 'Herbivore aquatic', 'Scavenger']
WAYS = ['Insessorial', 'Terrestrial', 'Generalist', 'Aerial', 'Aquatic']
no = lambda L, x: L.index(x) + 1 if x in L else 0
lat = lambda x: 0 if pd.isna(x) else int(np.clip(round(x + 91), 1, 181))
life = bytearray()
for h_, f_, w_, m_, a_, o_, lo_, hi_, r_ in zip(B.Habitat, B['Trophic.Niche'], B['Primary.Lifestyle'], B.Migration, B['Centroid.Latitude'], B['Centroid.Longitude'], B['Min.Latitude'], B['Max.Latitude'], B['Range.Size']):
    # range size: 255 steps of a tenth root, from 1 to 10^8.2 square kilometres
    life += bytes([no(HOME, h_) << 4 | no(FOOD, f_), no(WAYS, w_) << 4 | (0 if pd.isna(m_) else int(m_)), lat(a_), 0 if pd.isna(o_) else int(np.clip(round((o_ + 180) / 2) + 1, 1, 181)), lat(lo_), lat(hi_), 0 if pd.isna(r_) or r_ <= 0 else int(np.clip(round(np.log10(max(r_, 1)) / 8.2 * 254) + 1, 1, 255))])
names = '\n'.join(f"{s_}\t{(e_ if isinstance(e_, str) else '').replace(chr(39), '’')}" for s_, e_ in zip(B.Species1, B.en))
json.dump(dict(b=base64.b64encode(arr.tobytes()).decode(), r=[[v_[1], v_[2]] for v_ in cols.values()], n=names, f=ft, life=base64.b64encode(bytes(life)).decode(), ind=int(B['Total.individuals'].sum())), open(sys.argv[4], 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(B), 'birds,', int(B.nofly.sum()), 'cannot fly,', int(B.odd.sum()), 'marked odd')
