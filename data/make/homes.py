"""Where each of the first lives is at home: data/homes.json (one row for each life, written by people) -> src/data/homes.json.

    pip install pyreadr pillow numpy pandas
    python3 data/make/homes.py RAW

RAW holds, as downloaded:
  wcvp_distributions.rda, wcvp_names.rda   github.com/matildabrown/rWCVPdata   Kew's World Checklist of Vascular Plants
  level3.geojson                           github.com/tdwg/wgsrpd              the botanical regions of the world
  fb.2fcountry.tsv.bz2, fb.2fspecies.tsv.bz2, github.com/ropensci/rfishbase, release fb-19.04   FishBase
  countries.geojson                        npm world-atlas, countries-110m, made plain with topojson-client
  elton_mammals.rda, pantheria.rda         github.com/RS-eco/traitdata         what mammals eat, how far north and south

A row names a species, and the rest follows: a plant's lands from Kew, a fish's from FishBase, a mammal's food from
EltonTraits. Only what no list holds is written in the row: regions, a box of coast, or the places where it was caught.
The land is hatched as an old map would be: lines 3 degrees apart, in the 720 by 360 frame of src/data/land.json."""
import json, re, sys
import numpy as np, pandas as pd, pyreadr
from PIL import Image, ImageDraw

RAW = sys.argv[1].rstrip('/') + '/'
ROWS = json.load(open('data/homes.json'))
rda = lambda f: list(pyreadr.read_r(RAW + f).values())[0]
tsv = lambda f: pd.read_csv(RAW + f, sep='\t', compression='bz2', encoding='latin-1', low_memory=False)
names, dist = rda('wcvp_names.rda'), rda('wcvp_distributions.rda')
fish, lands = tsv('fb.2fspecies.tsv.bz2'), tsv('fb.2fcountry.tsv.bz2')
elton, panth = rda('elton_mammals.rda'), rda('pantheria.rda')
S = 2  # cells for each half degree on a side
W, H = 720 * S, 360 * S


def draw(shapes):
    im = Image.new('1', (W, H))
    d = ImageDraw.Draw(im)
    for g in shapes:
        for P in g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]:
            q = [((x + 180) * 2 * S, (90 - y) * 2 * S) for x, y in P[0]]
            if len(q) > 2 and max(a[0] for a in q) - min(a[0] for a in q) < 0.97 * W:  # not a coast that is drawn round the back
                d.polygon(q, fill=1, outline=1)
            for R in P[1:]:
                if len(R) > 3:
                    d.polygon([((x + 180) * 2 * S, (90 - y) * 2 * S) for x, y in R], fill=0)
    return np.array(im)


L3 = {}
for f in json.load(open(RAW + 'level3.geojson'))['features']:
    L3.setdefault(f['properties']['LEVEL3_COD'], []).append((f['geometry'], str(f['properties']['LEVEL2_COD']), str(f['properties']['LEVEL1_COD'])))
ISO = {str(f['id']).zfill(3): f['geometry'] for f in json.load(open(RAW + 'countries.geojson'))['features'] if f.get('id')}
LAND = draw([g for L in L3.values() for g, _, _ in L])


def near(m, r):  # everything within r degrees: a coast, and the water before it
    n = int(r * 2 * S)
    out = m.copy()
    for k in range(1, n + 1):
        out |= np.roll(m, k, 1) | np.roll(m, -k, 1)
    a = out.copy()
    for k in range(1, n + 1):
        out[k:] |= a[:-k]
        out[:-k] |= a[k:]
    return out


def box(b):
    s, n, w, e = b
    m = np.zeros((H, W), bool)
    m[int((90 - n) * 2 * S) : int((90 - s) * 2 * S), int((w + 180) * 2 * S) : int((e + 180) * 2 * S)] = True
    return m


def region(c):
    if isinstance(c, list):
        return LAND & box(c)
    if c.endswith('*'):
        return draw([g for L in L3.values() for g, l2, l1 in L if c[:-1] in (l2, l1)])
    return draw([g for g, _, _ in L3[c]])


def plant(name):
    if ' ' in name:
        a = names[names.taxon_name == name]
        a = a[a.taxon_status.isin(['Accepted', 'Synonym'])].sort_values('taxon_status').iloc[0]
        me = names[names.plant_name_id == a.accepted_plant_name_id].iloc[0]
        ids, kinds = [me.plant_name_id], 1
    else:
        a = names[(names.genus == name) & (names.taxon_status == 'Accepted') & (names.taxon_rank == 'Species')]
        me, ids, kinds = None, a.plant_name_id, len(a)
    q = dist[dist.plant_name_id.isin(ids) & (dist.introduced == 0) & (dist.extinct == 0) & (dist.location_doubtful == 0)]
    codes = sorted(set(q.area_code_l3.astype(str)) & set(L3))
    word = lambda v: None if v is None or str(v) in ('nan', 'None', '') else str(v)
    return codes, kinds, word(me.lifeform_description) if me is not None else None, word(me.climate_description) if me is not None else None


FOOD = {'Inv': 'insects and other small animals', 'Vend': 'mammals and birds', 'Vect': 'reptiles and frogs', 'Vfish': 'fish', 'Vunk': 'other animals', 'Scav': 'dead animals', 'Fruit': 'fruit', 'Nect': 'nectar', 'Seed': 'seeds', 'PlantO': 'leaves, roots and other plants'}


def mammal(name):
    g, s = name.split()
    r = elton[(elton.Genus == g) & (elton.Species == s)].iloc[0]
    d = sorted(((float(r['Diet.' + k]), v) for k, v in FOOD.items() if str(r['Diet.' + k]) not in ('nan', '0', '0.0')), key=lambda a: -a[0])
    q = panth[(panth.Genus == g) & (panth.Species == s)].iloc[0]
    when = [w for k, w in (('Diurnal', 'by day'), ('Crepuscular', 'at dawn and dusk'), ('Nocturnal', 'at night')) if int(r['Activity.' + k])]
    return [[int(a), b] for a, b in d], ' and '.join(when), None if np.isnan(q.GR_MinLat_dd) else [round(q.GR_MinLat_dd), round(q.GR_MaxLat_dd)]


def hatch(m):
    s, x0, y0 = '', 0, 0
    for y in range(3 * S, H, 6 * S):  # every third degree
        row = m[y - 1 : y + 2].any(0)
        e = np.flatnonzero(np.diff(np.concatenate([[0], row.astype(int), [0]])))
        for a, b in zip(e[::2], e[1::2]):
            if b - a >= S:
                s += f'M{a // S} {y // S}h{max(1, round((b - a) / S))}'
    return s


out = {}
for k, r in ROWS.items():
    o, m = {}, np.zeros((H, W), bool)
    if 'plant' in r:
        codes, kinds, grows, climate = plant(r['plant'])
        o.update(n=len(codes), kinds=kinds, grows=grows, climate=climate)
        m |= draw([g for c in codes for g, _, _ in L3[c]])
    if 'fish' in r:
        g, s = r['fish'].split()
        c = fish[(fish.Genus == g) & (fish.Species == s)].SpecCode.iloc[0]
        q = lands[(lands.SpecCode == c) & lands.Status.str.lower().isin(['native', 'endemic'])].C_Code.astype(str)
        codes = sorted({re.sub('[A-Z]', '', a).zfill(3) for a in q})
        o['n'] = len(codes)
        a = draw([ISO[c] for c in codes if c in ISO])
        m |= near(a, 2) & ~LAND & ~a & box([*r['salt'], -180, 180]) if r.get('salt') else a
    if 'mammal' in r:
        o['food'], o['when'], lat = mammal(r['mammal'])
        if lat:
            o['lat'] = lat
    for c in r.get('land', []):
        m |= region(c)
    for b in r.get('sea', []):
        m |= near(LAND, 1.5) & ~LAND & box(b)
    if m.any():
        o['p'] = hatch(m)
        ys, xs = np.nonzero(m)
        if m.sum() < 900 * S:  # too small to see: a ring around it
            o['at'] = [round(90 - ys.mean() / 2 / S, 1), round(xs.mean() / 2 / S - 180, 1)]
    out[k] = {a: b for a, b in o.items() if b is not None}
json.dump(out, open('src/data/homes.json', 'w'), separators=(',', ':'), ensure_ascii=False)
print(len(out), 'homes,', sum('p' in o for o in out.values()), 'hatched,', len(json.dumps(out)) // 1000, 'kB')
