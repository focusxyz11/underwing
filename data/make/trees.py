"""Trees: from the BAAD database to src/data/trees.json.
Run: python data/make/trees.py <folder of github.com/dfalster/baad> <where to write trees.json>
BAAD keeps each study as it was sent in, with a table that says how to read it. This follows those tables."""
import sys, os, re, json, base64, warnings, collections
import numpy as np, pandas as pd

warnings.filterwarnings('ignore')
R = sys.argv[1]
s = sorted(os.listdir(R + '/data'))
# the longest trunk that stands: H = C D^(2/3), McMahon 1973
C = .792 * (1.05e5 / 6.18e-4 / 100) ** (1 / 3)
vd = pd.read_csv(R + '/config/variableDefinitions.csv', encoding='latin-1')
vc = pd.read_csv(R + '/config/variableConversion.csv', encoding='latin-1')
man = {}
for q in s:
    f = f'{R}/data/{q}/dataManipulate.R'
    if os.path.exists(f):
        t = re.sub('#.*', '', open(f, encoding='latin-1').read()).strip()
        b = re.sub('\\s+', ' ', t)
        if b and (not re.fullmatch('manipulate <- (function\\(raw\\) ?\\{? ?raw ?\\}?|identity)', b)):
            man[q] = b

need = ['h.t', 'h.c', 'd.ba', 'd.bh', 'h.bh', 'a.stba', 'a.stbh', 'a.cp', 'd.cr', 'c.d', 'species', 'pft', 'growingCondition', 'age', 'r.st']
conv = {}
for _, r in vc.iterrows():
    conv[str(r.iloc[0]), str(r.iloc[1])] = str(r.iloc[2])

def cv(x, a, b):
    if a == b or a in ('nan', 'NA') or b in ('nan', 'NA'):
        return x
    e = conv.get((a, b))
    if e is None:
        raise KeyError((a, b))
    if not re.fullmatch(r'(?:pi|sqrt|x|[-+*/^().\d\s]|(?<=\d)[eE])+', e):  # the file is data: only plain sums are run
        raise ValueError(e)
    return eval(e.replace('^', '**'), {'__builtins__': {}}, {'x': x, 'pi': np.pi, 'sqrt': np.sqrt})
units = dict(zip(vd.variable, vd.units.astype(str)))
lo = dict(zip(vd.variable, vd.minValue))
hi = dict(zip(vd.variable, vd.maxValue))
out = []
held = {}
unk = collections.Counter()
for q in s:
    P = f'{R}/data/{q}/'
    try:
        mc = pd.read_csv(P + 'dataMatchColumns.csv', encoding='latin-1', dtype=str)
        mc.columns = [c.strip() for c in mc.columns]
        raw = pd.read_csv(P + 'data.csv', encoding='latin-1', dtype=str, skipinitialspace=True)
    except Exception as e:
        held[q] = 'could not read: ' + str(e)[:80]
        continue
    raw.columns = [c.strip() for c in raw.columns]
    if q == 'Sillett2010':
        for c in raw.columns[1:]:
            raw[c] = raw[c].astype(str).str.split('_').str[0]
    m = mc[mc.var_out.isin(need)]
    scr = man.get(q, '')
    size = m[m.var_out.isin(['h.t', 'd.ba', 'd.bh', 'a.stba', 'a.stbh', 'species'])]
    hit = [v for v in size.var_in if v and ('"' + v + '"' in scr or "'" + v + "'" in scr or re.search('raw\\$' + re.escape(v) + '\\b', scr))]
    miss = [v for v in size.var_in if v not in raw.columns]
    if (hit or miss) and q != 'Sillett2010':
        held[q] = 'script changes ' + ','.join(hit + miss)
        continue
    d = pd.DataFrame(index=raw.index)
    try:
        for _, r in m.iterrows():
            if r.var_in not in raw.columns:
                continue
            x = raw[r.var_in]
            if r.var_out in ('species', 'pft', 'growingCondition'):
                d[r.var_out] = x
            else:
                d[r.var_out] = cv(pd.to_numeric(x, errors='coerce').astype(float), str(r.unit_in), units[r.var_out])
    except Exception as e:
        held[q] = 'unit ' + str(e)
        continue
    nw = pd.read_csv(P + 'dataNew.csv', encoding='latin-1', dtype=str, keep_default_na=False) if os.path.exists(P + 'dataNew.csv') else None
    if nw is not None:
        for _, r in nw.iterrows():
            v = r.get('newVariable', '').strip()
            if v not in need:
                continue
            val = r['newValue']
            val = pd.to_numeric(val, errors='coerce') if v not in ('species', 'pft', 'growingCondition') else val
            a = str(r['lookupVariable']).strip()
            if a in ('', 'NA'):
                d[v] = val
            else:
                src = raw[a] if a in raw.columns else d[a] if a in d.columns else None
                if src is None:
                    unk[q] += 1
                    continue
                if v not in d:
                    d[v] = np.nan if v not in ('species', 'pft', 'growingCondition') else None
                d.loc[src.astype(str).str.strip() == str(r['lookupValue']).strip(), v] = val
    d['study'] = q
    out.append(d)
A = pd.concat(out, ignore_index=True)
for v in need:
    if v not in A:
        A[v] = np.nan
    if v in lo and v not in ('species', 'pft', 'growingCondition'):
        A[v] = pd.to_numeric(A[v], errors='coerce')
        A.loc[(A[v] <= 0) & (v != 'h.c') | (A[v] > hi[v]), v] = np.nan

N = lambda r, c: pd.to_numeric(r[c], errors='coerce')

def nz(r, c):
    r[c] = N(r, c).where(N(r, c) != 0)
    return r

def T(q, r):
    f = lambda c: N(r, c)
    if q == 'Aiba2005':
        r['Species'] = r['Genus'].str.strip() + ' ' + r['Species'].str.strip()
    elif q == 'Aiba2007':
        r['species'] = r['genus'].str.strip() + ' ' + r['species'].str.strip()
    elif q == 'BondLamberty2002':
        r['DBH'] = f('DBH').where(~(f('Height') < 137))
    elif q == 'Brown1978':
        r['h_c'] = f('h_t') - f('h_c')
    elif q in ('Delagrange0000b',):
        r['h.c'] = f('h.t') - f('h.c')
    elif q == 'Ghannoum2010b':
        r['Species'] = 'Eucalyptus saligna'
    elif q == 'Kenzo2009':
        r['a.stbh.cm'] = f('a.stbh.cm').where(~(f('h.t.m') <= 1.3))
    elif q == 'Kohyama1987':
        r['D.av'] = 0.5 * (f('D1.cm') + f('D2.cm'))
        r['h.bh_'] = 0.1 * f('H.cm')
    elif q == 'OHara1995':
        r['dbh'] = f('dbh') * 2.54
    elif q == 'Osada0000':
        r = r[~r['Source'].isin(['Osada et al. (2003) Forest Ecology and Management', 'Osada (2005) Canadian Journal of Botany'])]
    elif q == 'Osada2003':
        r = r[r['Source'] == 'Osada et al. (2003) Forest Ecology and Management']
    elif q == 'Osada2005':
        r = r[r['Source'] == 'Osada (2005) Canadian Journal of Botany']
    elif q == 'Poorter1999':
        r['d.cr'] = np.sqrt(f('d.cr') * f('d.cr2'))
    elif q == 'Roberts2004':
        r['cw'] = (f('CW1') + f('CW2')) / 2
    elif q == 'Roth2007':
        w = np.sqrt(f('Cwalong') * f('Cwacross'))
        r['CW'] = w.where(~(w < 10), 100 * w).where(f('Cwalong') != 0)
        r['speciesfix'] = np.where(r['Species2'] == 'S', 'Pinus elliottii', 'Pinus taeda')
    elif q == 'Selaya2010':
        r = r.drop(r.index[162])
        a = f('a.st')
        r['a.st'] = a.where((a > 0) & (a <= 0.2))
        h_ = f('h.t') - f('h.c')
        r['h.c'] = h_
    elif q == 'Sterck2001':
        r['CW'] = np.sqrt(f('CW1') * f('CW2'))
    elif q == 'Vanninen2005':
        r['hcb'] = f('tree height CM') - f('crown length cm')
    elif q == 'Ximenes2004':
        r2 = pd.read_csv(f'{R}/data/{q}/data2.csv', encoding='latin-1', dtype=str, skipinitialspace=True)
        r2.columns = [c.strip() for c in r2.columns]
        r = r.merge(r2, on=['Tree No', 'Site', 'Species'])
        h_ = N(r, 'Tree length (m)') + N(r, 'Stump height (cm)') / 100
        r['h.t'] = h_.where(h_ >= 2)
        r = r[~r.Species.isin(['DEAD', 'NCO'])]
    return r
ok_ = 'Aiba2005 Aiba2007 BondLamberty2002 Brown1978 Claveau2002 Coll2008 Delagrange0000a Delagrange0000b Delagrange2004 Gargaglione2010 Ghannoum2010b Harja2012 Kawahara1981 Kenzo2009 King1994 King1996 Kohyama1987 Kohyama1990 Lusk2002 Martin1998 Mori1991 Nouvellon2010 OHara1995 OHara2014 Osada0000 Osada2003 Osada2005 Petritan2009 Poorter1999 Roberts2004 Roth2007 Selaya2010 Sterck2001 Vanninen2005 Wang1995 Wang1996 Wang2000 Ximenes2004 vanBreugel2011'.split()
more = []
still = []
for q in held:
    if q not in ok_:
        still.append(q)
        continue
    P = f'{R}/data/{q}/'
    try:
        mc = pd.read_csv(P + 'dataMatchColumns.csv', encoding='latin-1', dtype=str)
        m = mc[mc.var_out.isin(need)]
        raw = pd.read_csv(P + 'data.csv', encoding='latin-1', dtype=str, skipinitialspace=True)
        raw.columns = [c.strip() for c in raw.columns]
        if not set(['x']) & set(raw.columns):
            alt = {re.sub('[^A-Za-z0-9]', '.', c): c for c in raw.columns}
            raw = raw.rename(columns={alt[v]: v for v in m.var_in if v not in raw.columns and v in alt})
        raw = T(q, raw.copy())
        d = pd.DataFrame(index=raw.index)
        for _, r in m.iterrows():
            if r.var_in not in raw.columns:
                continue
            x = raw[r.var_in]
            d[r.var_out] = x if r.var_out in ('species', 'pft', 'growingCondition') else cv(pd.to_numeric(x, errors='coerce').astype(float), str(r.unit_in), units[r.var_out])
        nw = pd.read_csv(P + 'dataNew.csv', encoding='latin-1', dtype=str, keep_default_na=False)
        for _, r in nw.iterrows():
            v = r.get('newVariable', '').strip()
            if v not in need:
                continue
            tx = v in ('species', 'pft', 'growingCondition')
            val = r['newValue'] if tx else pd.to_numeric(r['newValue'], errors='coerce')
            a = str(r['lookupVariable']).strip()
            if a in ('', 'NA'):
                d[v] = val
            else:
                src = raw[a] if a in raw.columns else d[a] if a in d.columns else None
                if src is None:
                    unk[q] += 1
                    continue
                if v not in d:
                    d[v] = None if tx else np.nan
                d.loc[src.astype(str).str.strip() == str(r['lookupValue']).strip(), v] = val
        if q in ('King1994', 'King1996', 'Kohyama1987', 'Kohyama1990', 'Osada0000', 'Osada2005'):
            d['h.bh'] = 0.1 * d['h.t']
        d['study'] = q
        more.append(d)
    except Exception as e:
        still.append(q + ': ' + repr(e)[:90])
B = pd.concat([A] + more, ignore_index=True)
for v in need:
    if v not in ('species', 'pft', 'growingCondition'):
        B[v] = pd.to_numeric(B[v], errors='coerce')
        B.loc[(B[v] <= 0) & (v != 'h.c') | (B[v] > hi[v]), v] = np.nan
tx = pd.read_csv(R + '/config/taxon_updates.csv', encoding='latin-1')
up = dict(zip(tx.iloc[:, 0].astype(str).str.strip(), tx.iloc[:, 1].astype(str).str.strip()))
B['sp'] = B.species.astype(str).str.strip().str.replace('\\s+', ' ', regex=True).map(lambda x: up.get(x, x))
B['Dba'] = B['d.ba'].fillna(np.sqrt(4 * B['a.stba'] / np.pi))
B['Dbh'] = B['d.bh'].fillna(np.sqrt(4 * B['a.stbh'] / np.pi))
hb = B['h.bh'].fillna(1.3)
okb = B.Dbh.notna() & (hb <= 0.25 * B['h.t'] * 1.001)
B['D'] = np.where(B.Dba.notna(), B.Dba, np.where(okb, B.Dbh, np.nan))
B['at'] = np.where(B.Dba.notna(), 'base', 'breast')

# a plant listed by two studies counts once; a kind needs a full Latin name
G = B[B['h.t'].notna() & B.D.notna()].copy()
key = ['sp', 'h.t', 'D']
first = G.groupby(key).study.transform('first')
G = G[G.study.eq(first)]
G = G[G.sp.str.fullmatch('[A-Z][a-z\\-]+ [a-z\\-]+.*') & ~G.sp.str.contains(' sp\\.?\\b|Unknown|spp| x$')]
G['r'] = G['h.t'] / G.D ** (2 / 3)
G['f'] = G.r / C
CL = ['Wisteria floribunda', 'Vitis saccharifera', 'Cocculus trilobus', 'Akebia trifoliata', 'Adenocalymma impressum']
G['climb'] = G.sp.isin(CL)
X = G[~G.climb]

big = X[X['h.t'] > 5]

def bib(q):
    t = open(f'{R}/data/{q}/studyRef.bib', encoding='utf-8', errors='replace').read()
    g = lambda k: (re.search(k + '\\s*=\\s*[{"](.*?)[}"]\\s*,?\\s*\\n', t, re.S | re.I) or [None, ''])[1].replace('{', '').replace('}', '').strip()
    au = re.split('\\s+and\\s+', g('author'))
    ln = lambda a: (a.split(',')[0] if ',' in a else a.split(' ')[-1]).strip()
    return [ln(au[0]) + (' et al.' if len(au) > 2 else ' & ' + ln(au[1]) if len(au) == 2 else '') if au[0] else q, g('year'), g('doi')]
G['cw'] = G['d.cr'].fillna(np.sqrt(4 * G['a.cp'] / np.pi))
G['hc'] = G['h.c'].fillna(G['h.t'] - G['c.d'])
G.loc[(G.hc < 0) | (G.hc >= G['h.t']), 'hc'] = np.nan
sp = []
names = sorted(G.sp.unique())
ix = {n: i for i, n in enumerate(names)}
rn = lambda x, k=3: None if x is None or not np.isfinite(x) else float(f'{x:.{k}g}')
for n in names:
    d = G[G.sp == n]
    t = d.loc[d['h.t'].idxmax()]
    w = d.dropna(subset=['cw'])
    h_ = d.dropna(subset=['hc'])
    b = bib(t.study)
    sp.append([n, d.pft.dropna().iloc[0] if d.pft.notna().any() else '', len(d), int(d.study.nunique()), rn(t['h.t'], 4), rn(t.D, 4), 1 if t['at'] == 'base' else 0, rn(t.hc), rn(t.cw), rn(d.f.median()), rn(d.f.min()), rn(d.f.max()), b[0], b[1], b[2], 1 if n in CL else 0, rn(float(d['h.t'].min()))])
g = G.sort_values(['D'])
x = np.round((np.log10(g.D) + 4.5) / 5.0 * 65535).astype('<u2')
y = np.round((np.log10(g['h.t']) + 2.6) / 4.6 * 65535).astype('<u2')
z = g.sp.map(ix).astype('<u2')
pts = base64.b64encode(np.stack([x, y, z], 1).astype('<u2').tobytes()).decode()
stat = dict(n=len(G), species=len(names), studies=int(G.study.nunique()), C=round(C, 2), tall=int(len(big)), med=round(float(big.f.median()), 3), past=int((G.f > 1).sum()), climb=int(G.climb.sum()), other=int((X.f > 1).sum()))
# where each kind was measured, and the forest there, as each study gives it
def site(q):
    P, L, V = f'{R}/data/{q}/', set(), set()
    raw = pd.read_csv(P + 'data.csv', encoding='latin-1', dtype=str, skipinitialspace=True)
    raw.columns = [c.strip() for c in raw.columns]
    mc = pd.read_csv(P + 'dataMatchColumns.csv', encoding='latin-1', dtype=str)
    mc.columns = [c.strip() for c in mc.columns]
    col = {o: raw[i] for i, o in zip(mc.var_in, mc.var_out) if i in raw.columns and o in ('latitude', 'longitude', 'vegetation')}
    if 'latitude' in col and 'longitude' in col:
        L |= {(a, o) for a, o in zip(col['latitude'], col['longitude'])}
    if 'vegetation' in col:
        V |= set(col['vegetation'].dropna())
    nw = pd.read_csv(P + 'dataNew.csv', encoding='latin-1', dtype=str, keep_default_na=False)
    by = {}
    for _, r in nw.iterrows():
        v = r['newVariable'].strip()
        if v == 'vegetation':
            V.add(r['newValue'].strip())
        elif v in ('latitude', 'longitude'):
            by.setdefault((r['lookupVariable'], r['lookupValue']), {})[v] = r['newValue']
    L |= {(d['latitude'], d['longitude']) for d in by.values() if len(d) == 2}
    out = set()
    for a, o in L:
        a, o = pd.to_numeric(a, errors='coerce'), pd.to_numeric(o, errors='coerce')
        if np.isfinite(a) and np.isfinite(o) and abs(a) <= 90 and abs(o) <= 180:
            out.add((round(float(a), 1), round(float(o), 1)))
    return sorted(out), sorted(V - {'', 'NA'})
sites = {q: site(q) for q in G.study.unique()}
at = []
for n in names:
    Q = G[G.sp == n].study.unique()
    at.append([sorted({x for q in Q for x in sites[q][0]})[:16], sorted({x for q in Q for x in sites[q][1]})])
json.dump(dict(stat=stat, sp=sp, pts=pts, at=at), open(sys.argv[2], 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(G), 'plants of', len(names), 'kinds from', G.study.nunique(), 'studies')
