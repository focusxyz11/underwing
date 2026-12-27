"""How freshwater fish are shaped: FISHMORPH (Brosse and others 2021, CC BY 4.0) -> src/data/fish.json.

    pip install rdata numpy pandas
    python3 data/make/fish.py RAW

RAW holds fishmorph.rda, from github.com/RS-eco/traitdata. That copy has lost the decimal point of the first number (length
for depth): 1.51 and 15.1 are both written 151. A fish is between 1 and 40 times as long as it is deep, so 3 to 9.99 is clear.
For the rest, the other nine numbers of the body, and its relatives, say which of the two it is. Those that stay unclear are
left out, and so are pipefish and morays, whose 3 may be a 30. The greatest length is left out: it came from FishBase."""
import base64, json, sys, warnings
import numpy as np, pandas as pd, rdata

warnings.filterwarnings('ignore')
p = rdata.parser.parse_file(sys.argv[1].rstrip('/') + '/fishmorph.rda', extension='rda')
F = rdata.conversion.convert(p, default_encoding='latin-1', force_default_encoding=True)['fishmorph']
F.columns = [str(c) for c in F.columns]
N = json.load(open('data/make/more-names.json'))
KEEP = ['VEp', 'REs', 'OGp', 'RMl', 'BLs', 'PFv', 'PFs', 'CPt']
for c in KEEP + ['BEl']:
    F[c] = pd.to_numeric(F[c], errors='coerce').astype(float)
for c in ['Order', 'Family', 'Genus', 'Species']:
    F[c] = F[c].astype(str).str.strip()
F['a'] = [np.nan if x != x else float(str(int(x))[0] + '.' + (str(int(x))[1:] or '0')) for x in F.BEl]
X = np.log(pd.DataFrame(dict(b=F.BLs, c=F.CPt.where(F.CPt > 0.5), p=F.PFs.where(F.PFs > 0.02), e=F.REs.where(F.REs > 0.02))))
X = X.fillna(X.median())
X = (X - X.mean()) / X.std()
clear, y = F.a.between(3, 9.9999), np.log(F.a)
val = pd.Series(np.where(clear, y, np.nan), index=F.index, dtype=float)
for _ in range(4):
    use = val.notna()
    b = np.linalg.lstsq(np.c_[np.ones(use.sum()), X[use].values], val[use].values, rcond=None)[0]
    guess = pd.Series(np.c_[np.ones(len(X)), X.values] @ b, index=F.index)
    for key in ['Order', 'Family', 'Genus']:
        g = (val - guess).groupby(F[key]).agg(['sum', 'count'])
        guess += (g['sum'] / (g['count'] + 2)).reindex(F[key]).fillna(0).values
    sd = (val - guess).std()
    m = ((y + np.log(10) - guess).abs() - (y - guess).abs()) / sd
    val = pd.Series(np.where(clear, y, np.where(m > 1.5, y, np.where(m < -1.5, y + np.log(10), np.nan))), index=F.index)
F['E'] = np.exp(val)
long = F[~clear & F.a.notna()].assign(t=lambda d: d.E > 9.99).groupby('Family').t.mean()
bad = F.Family.isin(['Syngnathidae', 'Muraenidae']) | ((F.Family.map(long) > 0.5) & ~clear & (F.E < 3))
G = F[F.E.notna() & ~bad & F.Species.ne('nan') & F.BLs.notna()].copy()
G['n'] = G.Genus + ' ' + G.Species
G = G.drop_duplicates('n').sort_values('n').reset_index(drop=True)
fam = sorted(set(zip(G.Family, G.Order)))
fi = {f: i for i, f in enumerate(fam)}
kind = lambda o: {'Siluriformes': 1, 'Gymnotiformes': 2, 'Anguilliformes': 2, 'Synbranchiformes': 2}.get(o, 0)
top = dict(E=(0, 1.6), VEp=(0, 1.1), REs=(0, 1.1), OGp=(0, 1.1), RMl=(0, 2), BLs=(0, 1.3), PFv=(0, 1.1), PFs=(0, 0.6), CPt=(0, 16))
q = lambda x, t: np.where(np.isfinite(x), np.clip(np.round((np.nan_to_num(x) - t[0]) / (t[1] - t[0]) * 65534), 0, 65534), 65535).astype('<u2')
cols = [q(np.log10(G.E.values), top['E'])] + [q(G[c].values, top[c]) for c in KEEP] + [np.array([fi[(f, o)] for f, o in zip(G.Family, G.Order)], dtype='<u2')]
json.dump(
    dict(
        b=base64.b64encode(np.stack(cols, 1).astype('<u2').tobytes()).decode(),
        r=[top[c] for c in ['E'] + KEEP],
        n='\n'.join(n + (f"\t{N['fish'][n]}" if n in N['fish'] else '') for n in G.n),
        f=[[f, N['families'].get(f) or N['orders'].get(o) or 'freshwater fish', 1 if f in ('Loricariidae', 'Callichthyidae') else 0, kind(o)] for f, o in fam],
    ),
    open('src/data/fish.json', 'w'),
    ensure_ascii=False,
    separators=(',', ':'),
)
print(len(G), 'fish,', len(F) - len(G), 'left out,', int((~clear.loc[F.index] & F.E.notna()).sum()), 'decimal points put back from the rest of the body')
