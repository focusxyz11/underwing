// 418 kinds of tree and shrub, each drawn and calculated from its own measurements (BAAD). One law: how tall can a trunk stand?
import T from '../data/trees.json';
import '../draw/trees.js';
export const STAT = T.stat,
  ER = 1.05e5 / 6.18e-4 / 100,
  LIM = (D, e = ER) => 0.792 * Math.cbrt(e) * Math.pow(D, 2 / 3);
const CON =
  /^(Abies|Picea|Pinus|Larix|Tsuga|Pseudotsuga|Thuja|Cryptomeria|Chamaecyparis|Juniperus|Metasequoia|Thujopsis|Araucaria|Podocarpus|Saxegothaea|Phyllocladus) /;
const CN = {
  'Abies balsamea': 'Balsam fir',
  'Abies lasiocarpa': 'Subalpine fir',
  'Abies sachalinensis': 'Sakhalin fir',
  'Abies firma': 'Momi fir',
  'Acer pseudoplatanus': 'Sycamore maple',
  'Acer rubrum': 'Red maple',
  'Acer saccharum': 'Sugar maple',
  'Acer platanoides': 'Norway maple',
  'Akebia trifoliata': 'Three-leaf akebia',
  'Araucaria araucana': 'Monkey puzzle',
  'Beilschmiedia tawa': 'Tawa',
  'Beilschmiedia tarairi': 'Taraire',
  'Betula alleghaniensis': 'Yellow birch',
  'Betula ermanii': 'Erman’s birch',
  'Betula papyrifera': 'Paper birch',
  'Betula pendula': 'Silver birch',
  'Betula pubescens': 'Downy birch',
  'Camellia japonica': 'Camellia',
  'Camellia sasanqua': 'Sasanqua camellia',
  'Castanea crenata': 'Japanese chestnut',
  'Cedrela odorata': 'Spanish cedar',
  'Chamaecyparis obtusa': 'Hinoki cypress',
  'Cinnamomum camphora': 'Camphor tree',
  'Corymbia maculata': 'Spotted gum',
  'Cryptomeria japonica': 'Japanese cedar',
  'Diospyros kaki': 'Persimmon',
  'Durio zibethinus': 'Durian',
  'Enterolobium cyclocarpum': 'Elephant-ear tree',
  'Eucalyptus grandis': 'Flooded gum',
  'Eucalyptus pilularis': 'Blackbutt',
  'Eucalyptus saligna': 'Sydney blue gum',
  'Eucalyptus sideroxylon': 'Red ironbark',
  'Eucalyptus tetrodonta': 'Darwin stringybark',
  'Euterpe precatoria': 'Açaí palm of the Amazon',
  'Fagus crenata': 'Japanese beech',
  'Fagus grandifolia': 'American beech',
  'Fagus sylvatica': 'European beech',
  'Falcataria moluccana': 'Moluccan albizia',
  'Fraxinus americana': 'White ash',
  'Fraxinus excelsior': 'European ash',
  'Fraxinus mandshurica': 'Manchurian ash',
  'Hevea brasiliensis': 'Rubber tree',
  'Hura crepitans': 'Sandbox tree',
  'Juniperus rigida': 'Temple juniper',
  'Knightia excelsa': 'Rewarewa',
  'Larix kaempferi': 'Japanese larch',
  'Larix laricina': 'Tamarack',
  'Larix occidentalis': 'Western larch',
  'Magnolia kobus': 'Kobushi magnolia',
  'Metasequoia glyptostroboides': 'Dawn redwood',
  'Ochroma pyramidale': 'Balsa',
  'Phellodendron amurense': 'Amur cork tree',
  'Picea abies': 'Norway spruce',
  'Picea engelmannii': 'Engelmann spruce',
  'Picea glauca': 'White spruce',
  'Picea mariana': 'Black spruce',
  'Picea rubens': 'Red spruce',
  'Pinus albicaulis': 'Whitebark pine',
  'Pinus banksiana': 'Jack pine',
  'Pinus contorta': 'Lodgepole pine',
  'Pinus densiflora': 'Japanese red pine',
  'Pinus elliottii': 'Slash pine',
  'Pinus monticola': 'Western white pine',
  'Pinus ponderosa': 'Ponderosa pine',
  'Pinus radiata': 'Monterey pine',
  'Pinus sylvestris': 'Scots pine',
  'Pinus taeda': 'Loblolly pine',
  'Pinus thunbergii': 'Japanese black pine',
  'Populus tremuloides': 'Quaking aspen',
  'Prunus pensylvanica': 'Pin cherry',
  'Prunus sargentii': 'Sargent’s cherry',
  'Pseudotsuga menziesii': 'Douglas fir',
  'Quercus acutissima': 'Sawtooth oak',
  'Quercus glauca': 'Ring-cupped oak',
  'Quercus mongolica': 'Mongolian oak',
  'Quercus rubra': 'Red oak',
  'Quercus serrata': 'Konara oak',
  'Quercus variabilis': 'Chinese cork oak',
  'Swietenia macrophylla': 'Mahogany',
  'Tabebuia rosea': 'Pink trumpet tree',
  'Tectona grandis': 'Teak',
  'Thuja plicata': 'Western redcedar',
  'Thujopsis dolabrata': 'Hiba',
  'Tsuga heterophylla': 'Western hemlock',
  'Ulmus americana': 'American elm',
  'Vitex lucens': 'Puriri',
  'Vitis saccharifera': 'Wild grape',
  'Wisteria floribunda': 'Japanese wisteria',
  'Cordia alliodora': 'Spanish elm',
  'Kunzea ericoides': 'Kānuka',
  'Nothofagus menziesii': 'Silver beech',
  'Nothofagus antarctica': 'Antarctic beech',
  'Drimys winteri': 'Winter’s bark',
  'Gmelina arborea': 'White teak',
};
export const SP = T.sp.map((s, i) => {
  const [n, pf, k, st, H, D, base, hc, cw, m, lo, hi, au, yr, doi, cl, mn] = s;
  const F = cl ? 4 : H < 1.5 ? 3 : /^Euterpe/.test(n) ? 2 : CON.test(n) ? 1 : 0;
  return {
    i,
    n,
    c: CN[n] || n,
    pft: pf,
    at: T.at[i],
    k,
    st,
    H,
    D,
    base,
    hc,
    cw,
    m,
    lo,
    hi,
    au,
    yr,
    doi,
    cl,
    mn,
    F,
    f: H / LIM(D),
    id: n
      .toLowerCase()
      .replace(/[^a-z]+/g, '-')
      .replace(/-$/, ''),
    seed: 1 + (i % 17),
  };
});
export const byTree = Object.fromEntries(SP.map(s => [s.id, s]));
// every plant: trunk width, height, which kind
export const PT = (() => {
  const b = atob(T.pts),
    n = b.length / 6,
    o = new Float32Array(n * 3),
    u = i => b.charCodeAt(i) | (b.charCodeAt(i + 1) << 8);
  for (let i = 0; i < n; i++) {
    o[i * 3] = 10 ** ((u(i * 6) / 65535) * 5 - 4.5);
    o[i * 3 + 1] = 10 ** ((u(i * 6 + 2) / 65535) * 4.6 - 2.6);
    o[i * 3 + 2] = u(i * 6 + 4);
  }
  return o;
})();
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const len = x =>
  x >= 1 ? +x.toPrecision(3) + ' m' : x >= 0.01 ? +(x * 100).toPrecision(3) + ' cm' : +(x * 1000).toPrecision(2) + ' mm';
const ZM = 1.14,
  FR = (2 * 11) / 2.6 / ZM;
const crown = s => [(s.cw || 0.4 * s.H) / s.H, (s.hc ? s.hc : (s.F === 1 ? 0.42 : 0.4) * s.H) / s.H];
export const sprite = (s, zoom = 1.32) => ({
  k: 'stand',
  s: { P: [s.F, s.D / s.H, ...crown(s)], Q: [0, 5.6, 2, 0], zoom, seed: s.seed, cam: [-0.35, 0.06, 11] },
});
// one plant, live, from its own height and width
export const plant = (s, D, H, ground = 1) => {
  const f = H / LIM(D);
  return {
    k: 'stand',
    s: { P: [H < 1.5 && s.F < 2 ? 3 : s.F, D / H, ...crown(s)], Q: [0, 5.6, ground ? 0 : 2, 0], zoom: ground ? ZM : 1.3, seed: s.seed },
    f,
  };
};
export const RW = 618,
  G0 = 9.81,
  EW = ER * RW * G0; // green wood: weight and stiffness, McMahon 1973
export const times = x =>
  (x >= 9.5
    ? +x.toPrecision(2) >= 1e3
      ? (+x.toPrecision(2)).toLocaleString('en-US')
      : String(+x.toPrecision(2))
    : x < 0.001
      ? 'under 0.001'
      : x >= 0.95 && x < 9.95
        ? x.toFixed(1)
        : String(+x.toPrecision(2))) + '× its size';
const McM = ['McMahon 1973', 'https://doi.org/10.1126/science.179.4079.1201'],
  BA = ['BAAD 2015', 'https://doi.org/10.1890/14-1889.1'],
  pc = x => (x < 9.95 ? +x.toPrecision(2) + '%' : Math.round(x) + '%'),
  km = x => (+(x / 1e3).toPrecision(3)).toLocaleString('en-US') + ' km';
// The ink pen puts a rim round everything. A trunk is thin, so the rim is taken off first; what is thinner than rim and line together is
// drawn thicker, and the page says how much (fat). r: width ÷ height, hu: how tall it is drawn, y: how far up its width was measured
const RIM = 0.013,
  LEAST = 0.004;
export function stout(r, hu, y, vine) {
  const real = 0.5 * r * hu,
    rim = vine ? 0.022 : RIM,
    least = vine ? 0.008 : LEAST,
    at = q => (vine ? 1 : (1 - 0.84 * y ** 0.8) * (1 + 0.55 * Math.exp((-y * hu) / (q * 2.2 + 0.02)))); // the trunk narrows upward, and has a foot
  let q = Math.max(1e-4, real - rim);
  for (let i = 0; i < 12; i++) q = Math.max(1e-4, real - rim) / at(q);
  return { y: (2 * q) / hu, fat: (Math.max(least, q * at(q)) + rim) / real };
}
export function treeChain(s) {
  const h = len,
    by = s.doi ? [s.au + ' ' + s.yr, 'https://doi.org/' + s.doi] : BA;
  const c = {
    kd: 'stand',
    id: 'tree/' + s.id,
    tree: s,
    sel: 'Dw',
    soft: 1,
    stopAt: null,
    k: [
      { id: 'E', n: 'stiffness of the wood', a: 1e9, b: 6e10, s: EW, log: 1, l: null, f: v => +(v / 1e9).toPrecision(3) + ' GPa ≈' },
      { id: 'ro', n: 'weight of the wood', a: 80, b: 1400, s: RW, log: 1, l: 0, f: v => 'wood of ' + Math.round(v) + ' kg/m³ ≈' },
      { id: 'Dw', n: 'trunk width', a: s.D / 6, b: s.D * 6, s: s.D, log: 1, l: 1, f: v => 'trunk ' + h(v) + ' wide' },
      { id: 'Ht', n: 'height', a: s.H / 8, b: s.H * 8, s: s.H, log: 1, l: 2, f: v => 'it stands ' + h(v) + ' tall' },
    ],
    d: [
      ['wood', 'green wood, this stiff', v => +(v / 1e9).toPrecision(3) + ' GPa ≈', () => 300e-6, 'E'],
      ['foot', 'stiffness for its weight', v => km(v) + ' ≈', (v, p) => p.Dw * 2.12],
      ['could', 'its trunk could stand up to', v => h(v) + ' ≈', v => (FR * v[2]) / 5.6],
      ['share', 'share of that in use', v => pc(v) + ' ≈', (v, p) => (FR * Math.max(v[2], p.Ht)) / 5.6],
      ['grown', 'it would fall at', v => times(v) + ' ≈', (v, p) => (FR * p.Ht * v[4]) / 5.6],
    ],
    l: [
      {
        eq: 'E ÷ (ρ g)',
        w: 'stiff and light is what counts',
        lean: 'half_below',
        proves: 'Wood just as stiff but half as heavy is worth exactly twice as much.',
        assume: 'That every tree here is made of the same typical green wood. Nobody measured the wood of these ones.',
        src: [McM],
        take: 'any solid wood',
        now: (v, p) => `${+(p.E / 1e9).toPrecision(3)} GPa ÷ (${Math.round(p.ro)} kg/m³ × 9.81) = ${km(v[1])}`,
      },
      {
        eq: 'H = 0.79 x^⅓ D^⅔',
        w: 'taller, and it bends over',
        lean: 'wider_taller',
        proves: 'Eight times the width stands exactly four times as tall, whatever the wood.',
        assume: 'A straight, upright, even pole with no wind and no leaves. 0.79 is the paper’s own number for such a pole.',
        src: [McM],
        take: 'a solid trunk that stands alone, not a hollow one',
        now: (v, p) => `0.792 × ${km(v[1])}^⅓ × ${h(p.Dw)}^⅔ = ${h(v[2])}`,
      },
      {
        eq: 'h ÷ H',
        w: s.cl ? 'it leans on others' : 'grown trees use about half',
        lean: 'stands_when',
        proves: 'It stands exactly when this share is no more than the whole.',
        assume: `Height and trunk were measured, the trunk ${s.base ? 'where it leaves the ground' : 'at chest height, 1.3 m up'}. The limit above it was calculated.`,
        src: [by, BA],
        take: 'any height',
        now: (v, p) => `${h(p.Ht)} ÷ ${h(v[2])} = ${pc(v[3])}`,
      },
      {
        eq: '1 ÷ share³',
        w: 'weight grows faster than width',
        lean: 'tree_falls_at',
        with: 'tree_grows',
        proves:
          'In a copy z times bigger, share³ is z times greater. So it stands up to 1 ÷ share³ times its size, and not one bit further.',
        assume: 'That the copy keeps its shape and its wood. Real trees do not: they grow thicker as they grow tall.',
        src: [McM],
        take: 'any share above zero',
        now: v => `1 ÷ ${+(v[3] / 100).toPrecision(3)}³ = ${times(v[4])}`,
      },
    ],
    lim: [[2, v => v[3] > 100, s.cl ? 'alone it would fall, so it climbs on others' : 'it buckles under its own weight']],
    f: p => {
      const x = p.E / (p.ro * G0),
        H = LIM(p.Dw, x),
        q = p.Ht / H;
      return [p.E, x, H, q * 100, q ** -3];
    },
    // how many times thicker than its number the trunk is on paper
    fat(i, p, v) {
      const n = c.d[i][0],
        H = n === 'could' ? v[2] : p.Ht,
        hu = n === 'share' ? 5.6 * Math.min(1, v[3] / 100) : 5.6;
      return n === 'wood' || n === 'foot' ? null : stout(p.Dw / H, hu, s.base ? 0.03 : Math.min(0.1, 1.3 / H), s.F === 4 && n !== 'could');
    },
    thick: (i, p, v) => {
      const q = c.fat(i, p, v)?.fat;
      return q > 1.15 ? ` Its ${s.F === 4 ? 'stem' : 'trunk'} is drawn ${+q.toPrecision(2)} times thicker.` : '';
    },
    frame(i, p, v) {
      const n = c.d[i][0],
        F = s.F,
        [cw, hc] = crown(s),
        f = v[3] / 100,
        ar = c.fat(i, p, v)?.y;
      if (n === 'wood') return { k: 'wood', s: { P: [F === 1 ? 1 : 0, 0, 0, 0], Q: [0, 0, 0, 0] } };
      if (n === 'foot')
        return {
          k: 'foot2',
          s: { P: [F === 1 ? 1 : 0, cl(Math.log(p.Dw / 0.004) / Math.log(100), 0.05, 1), p.Dw > 0.1 ? 1 : 0, 0], Q: [0, 0, 0, 0] },
        };
      if (n === 'could')
        return {
          k: 'stand',
          s: {
            P: [F === 4 ? 0 : F, ar, Math.min(cw, 0.5), Math.max(hc, 0.55)],
            Q: [0.07, 5.6, 0, 0],
            X: [1, 0, 0, 0],
            zoom: ZM,
            seed: s.seed,
          },
        };
      if (n === 'grown') return { k: 'stand', s: { P: [F, ar, cw, hc], Q: [0.42, 5.6, 0, 0], X: [1, 0, 0, 0], zoom: ZM, seed: s.seed } };
      const bend = F === 4 || f <= 1 ? 0 : cl(0.28 + (f - 1) * 0.9, 0.28, 1.05),
        h1 = 5.6 * Math.min(1, f);
      return { k: 'stand', s: { P: [F, ar, cw, hc], Q: [bend, h1, 0, h1 / f], X: [1, 0, 0, 0], zoom: ZM, seed: s.seed } };
    },
  };
  return c;
}
// which few to draw, chosen by rule: the record holders first, then whatever is furthest from all those already drawn
export const PICK = (() => {
  const L = s => [Math.log10(s.D) / 5, Math.log10(s.H) / 4.6],
    o = [],
    S = SP.filter(s => !s.cl),
    add = (s, w) => {
      if (s && !o.some(q => q.s === s)) o.push({ s, w });
    };
  const best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x));
  add(
    best(S, s => s.H),
    'the tallest',
  );
  add(
    best(
      S.filter(s => s.k >= 5 && s.f < 1),
      s => s.f,
    ),
    'closest to its limit',
  );
  add(
    best(
      S.filter(s => s.H > 5 && s.k >= 5),
      s => -s.f,
    ),
    'grown, and furthest from it',
  );
  add(
    best(
      SP.filter(s => s.cl && s.k >= 5),
      s => s.k,
    ),
    'a climber, past its limit',
  );
  add(
    best(
      S.filter(s => s.k >= 5),
      s => -s.H,
    ),
    'only seedlings were measured',
  );
  add(
    best(S, s => s.k),
    'measured most',
  );
  while (o.length < 10) {
    add(
      best(
        S.filter(s => s.k >= 3 && s.c !== s.n && !o.some(q => q.s === s)),
        s => Math.min(...o.map(q => Math.hypot(L(s)[0] - L(q.s)[0], L(s)[1] - L(q.s)[1]))),
      ),
      '',
    );
  }
  return o;
})();
