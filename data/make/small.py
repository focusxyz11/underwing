"""Lives without lungs or blood: bacteria and archaea, spores of fungi, eggs of insects -> src/data/small.json.

    python3 data/make/small.py RAW

RAW holds, as downloaded:
  condensed_species_NCBI.csv        github.com/bacteria-archaea-traits/bacteria-archaea-traits   Madin and others 2020, CC BY 4.0
  funtothefun.csv                   github.com/traitecoevo/fungaltraits                          Zanne, Cornwell and others, MIT
  egg_database_final_values.tsv     github.com/shchurch/Insect_Egg_Evolution                     Church and others 2019, CC BY 4.0

Every one is taken as a rod with round ends, as long and as wide as it was measured. Where a range was given, the middle one
is taken (the root of low times high). Eggs wider than long are left out: they are no rods."""
import base64, json, sys
import numpy as np, pandas as pd

RAW = sys.argv[1].rstrip('/') + '/'
N = json.load(open('data/make/more-names.json'))
mid = lambda a, b: np.where(b.notna(), np.sqrt(a * b), a)
gm = lambda x: np.exp(np.log(x).mean())
B = pd.read_csv(RAW + 'condensed_species_NCBI.csv', low_memory=False)
B = B[B.d1_lo.notna()].copy()
B['a'], B['b'] = mid(B.d1_lo, B.d1_up), mid(B.d2_lo, B.d2_up)
ball = B.b.isna() & B.cell_shape.eq('coccus')
B.loc[ball, 'b'] = B.a[ball]
B = B[B.b.notna()]
B['w'], B['l'], B['n'] = B[['a', 'b']].min(axis=1), B[['a', 'b']].max(axis=1), B.species.str.replace(r'[\[\]\']', '', regex=True)
B['k'] = np.where(B.superkingdom.eq('Archaea'), 'an archaeon', 'a bacterium')
HOME = [('water_hotspring', 'hot springs'), ('hydrothermal', 'hot vents on the sea floor'), ('hypersaline', 'very salty water'), ('water_marine', 'the sea'), ('sediment_marine', 'mud of the sea floor'), ('intestinal', 'the gut of warm animals'), ('oral', 'the mouth'), ('endotherm', 'warm-blooded animals'), ('ectotherm', 'cold-blooded animals'), ('plant', 'plants and their roots'), ('soil', 'soil'), ('food', 'food'), ('fresh', 'fresh water'), ('wastewater', 'waste water'), ('sludge', 'waste water'), ('groundwater', 'water under the ground'), ('rock', 'rock deep down'), ('compost', 'compost'), ('water', 'water'), ('sediment', 'mud'), ('host', 'other living things')]
B['home'] = [next((w for k, w in HOME if k in str(s)), '') for s in B.isolation_source]
B['air'] = [{'aerobic': 'breathes air', 'obligate aerobic': 'cannot live without air', 'anaerobic': 'lives without air', 'obligate anaerobic': 'air kills it', 'facultative': 'with or without air', 'microaerophilic': 'needs a little air'}.get(m, '') for m in B.metabolism]
B['go'] = [{'yes': 'it swims', 'flagella': 'it swims, with turning tails', 'gliding': 'it glides', 'axial filament': 'it corkscrews', 'no': 'it stays where it is'}.get(m, '') for m in B.motility]
B['t'] = B.optimum_tmp.where(B.optimum_tmp.notna(), B.growth_tmp)
U = pd.read_csv(RAW + 'funtothefun.csv', low_memory=False, encoding='latin-1')
U = U[U.trait_name.isin(['spore_length', 'spore_width', 'higher_clade'])].pivot_table(index=['obj_id', 'speciesMatched'], columns='trait_name', values='value', aggfunc='first').reset_index()
U = U[U.spore_length.notna() & U.spore_width.notna()]
U['x'], U['y'] = U.spore_length.astype(float), U.spore_width.astype(float)
U['l'], U['w'] = U[['x', 'y']].max(axis=1), U[['x', 'y']].min(axis=1)
U = U.groupby('speciesMatched').agg(l=('l', gm), w=('w', gm), c=('higher_clade', 'first')).reset_index().rename(columns={'speciesMatched': 'n'})
U['k'] = ['a fungus that lives in roots' if 'lomero' in str(c) else 'a fungus' for c in U.c]
E = pd.read_csv(RAW + 'egg_database_final_values.tsv', sep='\t', low_memory=False)
E = E[E.X1.notna() & E.X2.notna() & (E.X1 >= E.X2 * 0.999) & E.species.notna()].copy()
E['n'] = E.name.str.replace('_', ' ')
E = E.groupby('n').agg(l=('X1', lambda x: 1e3 * gm(x)), w=('X2', lambda x: 1e3 * gm(x)), o=('order', 'first'), fam=('family', 'first'), s=('asym', 'median'), v=('curv', 'median')).reset_index()
E['k'] = [N['insects'].get(o, 'an insect') for o in E.o]
T = pd.concat([B.assign(g=0), U.assign(g=1), E.assign(g=2)], ignore_index=True)
T = T[T.n.str.match(r'^[A-Z][a-z-]+ [a-z]') & (T.w > 0)]
T['l'] = T[['l', 'w']].max(axis=1)
T = T.drop_duplicates('n').sort_values('n').reset_index(drop=True)
book = lambda col: [''] + sorted(set(T[col].dropna()) - {''})
words = {c: book(c) for c in ['k', 'home', 'air', 'go']}
at = {c: {w: i for i, w in enumerate(L)} for c, L in words.items()}
lg = lambda x: np.clip(np.round((np.log10(x) + 1.2) / 5.6 * 65535), 0, 65535).astype('<u2')
part = lambda x, m: np.where(x.notna(), np.clip(np.round(x.fillna(0) / m * 254), 0, 254) + 1, 0).astype(int)
num = np.stack([lg(T.w), lg(T.l)], 1).astype('<u2')
small = np.stack([T.g.astype(int)] + [np.array([at[c].get(w, 0) if isinstance(w, str) else 0 for w in T[c]]) for c in ['k', 'home', 'air', 'go']] + [part(T.t, 120), part(T.s, 1.5), part(T.v, 180)], 1).astype('u1')
json.dump(
    dict(
        b=base64.b64encode(num.tobytes()).decode(),
        s=base64.b64encode(small.tobytes()).decode(),
        w=[words[c] for c in ['k', 'home', 'air', 'go']],
        n='\n'.join(n + (f"\t{N['small'][n]}" if n in N['small'] else '') for n in T.n),
    ),
    open('src/data/small.json', 'w'),
    ensure_ascii=False,
    separators=(',', ':'),
)
print(len(T), 'small lives:', T.g.map({0: 'bacteria and archaea', 1: 'spores', 2: 'eggs'}).value_counts().to_dict())
