// Things people make, under the same laws as a tree, a leg and a wing. A thing is a row of numbers and a kind; anybody's own is one more row.
import { LIM, len, times, G0 } from './trees.js';
import { kg } from './bones.js';
import '../draw/made.js';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  AIR = 1.225,
  THIN = 0.95, // no wall thinner than this ≈
  DEEP = 20, // how many times deeper a sag is drawn
  part = u => Math.cbrt(Math.min(u, 1)),
  block = M => Math.cbrt(M / 1000), // a length for a weight: the side of a cube of water that weighs as much
  pc = x => (x < 9.95 ? +x.toPrecision(2) + '%' : Math.round(x).toLocaleString('en-US') + '%'),
  g3 = x => (+x.toPrecision(3)).toLocaleString('en-US', { maximumSignificantDigits: 3 }),
  mins = t => (t >= 600 ? Math.round(t / 60) + ' min' : t >= 60 ? +(t / 60).toPrecision(2) + ' min' : Math.round(t) + ' s'),
  McM = ['McMahon 1973', 'https://doi.org/10.1126/science.179.4079.1201'],
  PLA = ['Lalegani Dezaki 2020, from the maker’s sheet', 'https://doi.org/10.3390/polym12122792'],
  WH = ['Wood Handbook', 'https://research.fs.usda.gov/treesearch/62244'],
  MIT = [
    'MIT table of materials',
    'https://ocw.mit.edu/courses/3-91-mechanical-behavior-of-plastics-spring-2007/75de4a5cfaba0c00a5a72b25500b1149_props.pdf',
  ],
  LIB = [
    'LibreTexts, Strength of Materials',
    'https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Strength_of_Materials/16:_Appendices/16.03:_Material_Properties',
  ],
  BAU = ['Bauersfeld & Scaramuzza 2022', 'https://arxiv.org/abs/2109.04741'];
// what it is made of, from the least to the most stiffness for its weight. tex: 0 wood, 1 printed in layers, 2 smooth
export const STUFF = [
  { n: 'printed plastic', w: 'plastic', E: 2.64e9, ro: 1170, tex: 1, src: PLA },
  { n: 'white pine', w: 'wood', E: 8.5e9, ro: 390, tex: 0, src: WH },
  { n: 'concrete', w: 'concrete', E: 29e9, ro: 2380, tex: 2, src: LIB },
  { n: 'bone', w: 'bone', E: 14e9, ro: 2000, tex: 2, src: MIT },
  { n: 'aluminium', w: 'aluminium', E: 70e9, ro: 2700, tex: 2, src: MIT },
  { n: 'glass', w: 'glass', E: 65e9, ro: 2500, tex: 2, src: MIT },
  { n: 'steel', w: 'steel', E: 210e9, ro: 7800, tex: 2, src: MIT },
  { n: 'carbon fibre', w: 'carbon', E: 53e9, ro: 1500, tex: 2, src: MIT },
].sort((a, b) => a.E / a.ro - b.E / b.ro);
const of = n => STUFF.findIndex(s => s.n === n),
  st = p => STUFF[Math.round(p.st)],
  srcs = [PLA, WH, MIT, LIB];
/* handles. u: how a typed value is read */
const madeOf = p0 => ({
    id: 'st',
    n: 'made of',
    a: 0,
    b: STUFF.length - 1,
    s: p0.st,
    int: 1,
    l: null,
    f: v => STUFF[Math.round(v)].n,
    try: v => (Math.round(v) === of('steel') ? [of('white pine'), 'white pine in place of steel'] : [of('steel'), 'steel in place of it']),
  }),
  size = (p0, id, n, l, f, m = 8) => ({ id, n, a: p0[id] / m, b: p0[id] * m, s: p0[id], log: 1, l, u: 'len', f }),
  hollow = (p0, l) => ({
    id: 'hl',
    n: 'hollow',
    a: 0,
    b: THIN,
    s: p0.hl,
    l,
    u: 'pct',
    f: v => (v < 0.02 ? 'solid' : `hollow: the hole is ${Math.round(v * 100)}% of the width`),
    try: v => (v < 0.02 ? [0.5, 'a hole half as wide as it is'] : [Math.min(THIN, v * 1.1), 'hollow']),
  }),
  load = (p0, l, n) => ({ id: 'Ms', n, a: p0.Ms / 30, b: p0.Ms * 30, s: p0.Ms, log: 1, l, u: 'kg', f: v => kg(v) + ' in all' }),
  count = (p0, id, l, n, one, f, a, b) => ({ id, n, a, b, s: p0[id], int: 1, l, u: 'int', f, try: v => [v + 1, one] });
/* ways out. c: how many times stronger. set: its new numbers. cost: how much more stuff. parts: how many more pieces */
const more = c => (c < 9.95 ? +c.toFixed(1) : Math.round(c)) + '×',
  up = (n, c) => Math.ceil(n * c - 1e-9),
  gain = h => (1 + h * h) / (1 - h * h), // how much stiffer a tube is than a solid rod of the same stuff
  tube = (h0, c) => {
    const q = c * gain(h0),
      h = Math.sqrt((q - 1) / (q + 1));
    return { h, k: Math.sqrt((1 - h0 * h0) / (1 - h * h)) };
  },
  hollowed = (n, ids) => ({
    n,
    as: 'like bamboo',
    to: 'life/tubes/bamboo',
    max: p => Math.max(1, gain(THIN) / gain(p.hl)),
    no: 'the wall would be too thin ≈',
    set: (p, c) => {
      const t = tube(p.hl, c);
      return { hl: t.h, ...Object.fromEntries(ids.map(i => [i, p[i] * t.k])) };
    },
    cost: () => 1,
    say: (c, p) => `${p.hl > 0.02 ? 'a thin tube' : 'a tube'} ${more(tube(p.hl, c).k)} as wide, same ${st(p).w}`,
  });
export const LEAF = 4; // ribs under a board ≈
const RIB = 10; // a rib deeper than this many times its width would fold over ≈
/* a mast stands alone, like a tree */
const mast = {
  id: 'mast',
  col: 0,
  life: 'tree',
  how: ['Stands alone', 'like a tree', 'law/stand'],
  say: 'It stands alone, like a tree, and carries only itself.',
  miss: 'Wind is left out, and so is a thin wall that crumples.',
  x: p => p.Ht,
  u: v => (v[3] / 100) ** 3,
  is: (p, z) => len(p.Ht * z) + ' tall',
  ends: () => 'falls',
  over: () => 'it falls',
  k: p0 => [
    madeOf(p0),
    size(p0, 'Dw', 'width', 1, v => len(v) + ' wide'),
    hollow(p0, 1),
    size(p0, 'Ht', 'height', 2, v => len(v) + ' tall'),
  ],
  sel: 'Dw',
  d: [
    ['cut', 'it is made of', (v, p) => st(p).n, (v, p) => p.Dw * 1.6, 'st'],
    ['foot', 'stiffness for its weight', v => g3(v / 1e3) + ' km ≈', (v, p) => p.Dw * 40],
    ['could', 'it could stand up to', v => len(v) + ' ≈', v => 1.3 * v[2]],
    ['share', 'share of that in use', v => pc(v) + ' ≈', (v, p) => 1.3 * Math.max(v[2], p.Ht)],
    ['grown', 'it would fall at', v => times(v) + ' ≈', (v, p) => 1.3 * p.Ht * v[4]],
  ],
  l: [
    {
      eq: 'E ÷ (ρ g)',
      w: 'stiff and light is what counts',
      lean: 'half_below',
      proves: 'Stuff just as stiff but half as heavy is worth exactly twice as much.',
      assume: 'One typical number for each stuff ≈. Real wood has knots, and a print can be weaker across its layers.',
      src: srcs,
      take: 'any one stuff all the way up',
      now: (v, p) => `${g3(st(p).E / 1e9)} GPa ÷ (${st(p).ro} kg/m³ × 9.81) = ${g3(v[1] / 1e3)} km`,
    },
    {
      eq: 'H³ = 0.5 x (D² + d²)',
      w: 'the law of a tree, with a hole',
      lean: 'mast_taller',
      with: 'hollow_pays',
      proves: 'Eight times the width, hole and all, stands exactly four times as tall, whatever the stuff.',
      assume:
        'A straight, even mast with no wind and nothing on top. A very thin wall would crumple first, and this law does not see that.',
      src: [McM],
      take: 'a mast that stands alone, solid or hollow',
      now: (v, p) => `(0.497 × ${g3(v[1] / 1e3)} km × (${len(p.Dw)}² + ${p.hl < 0.02 ? 0 : len(p.Dw * p.hl)}²))^⅓ = ${len(v[2])}`,
    },
    {
      eq: 'h ÷ H',
      w: 'how much of it is in use',
      lean: 'stands_when',
      proves: 'It stands exactly when this share is no more than the whole.',
      assume: 'The height is the one you choose.',
      src: [McM],
      take: 'any height',
      now: (v, p) => `${len(p.Ht)} ÷ ${len(v[2])} = ${pc(v[3])}`,
    },
    {
      eq: '1 ÷ share³',
      w: 'weight grows faster than width',
      lean: 'holds_until',
      with: 'mast_grows',
      proves: 'In a copy z times bigger, share³ is z times greater. So it stands up to 1 ÷ share³ times its size, and not one bit further.',
      assume: 'That the copy keeps its shape and its stuff.',
      src: [McM],
      take: 'any share above zero',
      now: v => `1 ÷ ${+(v[3] / 100).toPrecision(3)}³ = ${times(v[4])}`,
    },
  ],
  lim: [[2, v => v[3] > 100, 'it falls under its own weight']],
  f(p) {
    const s = st(p),
      x = s.E / (s.ro * G0),
      H = LIM(p.Dw, x) * Math.cbrt(1 + p.hl * p.hl),
      q = p.Ht / H;
    return [s.E, x, H, q * 100, q ** -3];
  },
  // the thing itself at a share u of its limit; the pole beside it is as tall as it could stand
  pic: (p, u, over) => ({
    k: 'stand',
    s: { P: [0, p.Dw / p.Ht, 0, 0], Q: [over ? 0.62 : 0, 5.6 * part(u), 1.2, 5.6], zoom: 1.14, seed: 1 },
  }),
  frame(n, p, v) {
    const f = v[3] / 100,
      pole = (H, h1, bend, side) => ({ k: 'stand', s: { P: [0, p.Dw / H, 0, 0], Q: [bend, h1, 1.2, side], zoom: 1.14, seed: 1 } });
    if (n === 'cut') return { k: 'tube', s: { P: [p.hl, st(p).tex, 0, 0], Q: [0, 0, 0, 0] } };
    if (n === 'foot') return { k: 'stand', s: { P: [0, 0.055, 0, 0], Q: [0, 9, 1.2, 0], zoom: 1.5, seed: 1 } };
    if (n === 'could') return pole(v[2], 5.6, 0.05, 0);
    if (n === 'grown') return pole(p.Ht, 5.6, 0.45, 0);
    return pole(p.Ht, 5.6 * Math.min(1, f), f <= 1 ? 0 : cl(0.28 + (f - 1) * 0.9, 0.28, 1.05), (5.6 * Math.min(1, f)) / f);
  },
  ways: [
    {
      n: 'thicker',
      as: 'like a tree',
      to: 'law/stand',
      max: () => 1e4,
      set: (p, c) => ({ Dw: p.Dw * Math.sqrt(c) }),
      cost: c => c,
      say: (c, p) => `${more(Math.sqrt(c))} as wide, ${more(c)} the ${st(p).w}`,
    },
    hollowed('hollow', ['Dw']),
  ],
};
/* a table stands on legs, like an animal */
const table = {
  id: 'table',
  col: 1,
  life: 'animal',
  how: ['Stands on legs', 'like an animal', 'law/carry'],
  say: 'Its legs carry it, like an animal’s. But they are straight already, so it cannot use the animal’s escape.',
  miss: 'A floor that is not flat, and a thin wall that crumples, are left out.',
  x: p => block(p.Ms),
  u: v => v[3] / 100,
  is: (p, z) => kg(p.Ms * z ** 3) + ' on it',
  ends: () => 'folds',
  over: () => 'its legs fold',
  k: p0 => [
    madeOf(p0),
    size(p0, 'Dw', 'leg width', 0, v => 'legs ' + len(v) + ' wide'),
    hollow(p0, 0),
    size(p0, 'Lg', 'leg length', 1, v => 'legs ' + len(v) + ' long'),
    load(p0, 2, 'weight, table and all'),
    count(p0, 'nl', 2, 'how many legs', 'one more leg', v => Math.round(v) + ' legs', 3, 16),
  ],
  sel: 'Dw',
  d: [
    ['cut', 'its legs are made of', (v, p) => st(p).n, (v, p) => p.Dw * 1.6, 'st'],
    ['strut', 'one leg resists bending with', v => g3(v) + ' N·m² ≈', (v, p) => p.Lg * 1.5],
    ['fold', 'one leg folds under', v => kg(v) + ' ≈', (v, p) => p.Lg * 1.5],
    ['table', 'share of that in use', v => pc(v) + ' ≈', (v, p) => p.Lg * 2.2],
    ['grown', 'its legs would fold at', v => times(v) + ' ≈', (v, p) => p.Lg * 2.2 * v[4]],
  ],
  l: [
    {
      eq: 'B = E π (D⁴ − d⁴) ÷ 64',
      w: 'stuff far from the middle counts most',
      lean: 'leg_stiffer',
      with: 'hollow_pays',
      proves: 'A leg twice as wide, hole and all, is exactly 16 times as stiff.',
      assume: 'One typical number for each stuff ≈, without knots or flaws. A round, straight leg.',
      src: srcs,
      take: 'a round leg, solid or hollow',
      now: (v, p) => `${g3(st(p).E / 1e9)} GPa × π × (${len(p.Dw)}⁴ − ${p.hl < 0.02 ? 0 : len(p.Dw * p.hl)}⁴) ÷ 64 = ${g3(v[1])} N·m²`,
    },
    {
      eq: 'P = π² B ÷ (2L)²',
      w: 'longer legs fold far sooner',
      lean: 'leg_longer',
      with: 'units_made',
      proves: 'A leg twice as long folds under exactly a quarter of the load.',
      assume:
        'Euler’s law for a leg held firm at the top, with a foot that can turn. The whole table can sway, so each leg counts as twice its length.',
      src: [],
      take: 'a slender leg: a short thick one is crushed instead',
      now: (v, p) => `π² × ${g3(v[1])} N·m² ÷ (2 × ${len(p.Lg)})² = ${kg(v[2])} on one leg`,
    },
    {
      eq: 'W ÷ n ÷ P',
      w: 'the legs share the weight',
      lean: 'shares_add_up',
      proves: 'However many legs, their shares add up to the whole weight.',
      assume: 'Every leg carries the same. On a real floor one often carries more.',
      src: [],
      take: 'any weight, spread evenly',
      now: (v, p) => `${kg(p.Ms)} ÷ ${Math.round(p.nl)} ÷ ${kg(v[2])} = ${pc(v[3])}`,
    },
    {
      eq: '1 ÷ share',
      w: 'weight grows faster than legs',
      lean: 'holds_until',
      with: 'table_grows',
      proves:
        'A table z times bigger, with all that stands on it, uses z times more. So it holds up to 1 ÷ share times its size, and not one bit further.',
      assume: 'That everything on the table grows with it.',
      src: [],
      take: 'any share above zero',
      now: v => `1 ÷ ${+(v[3] / 100).toPrecision(3)} = ${times(v[4])}`,
    },
  ],
  lim: [[2, v => v[3] > 100, 'its legs fold']],
  f(p) {
    const B = (st(p).E * Math.PI * p.Dw ** 4 * (1 - p.hl ** 4)) / 64,
      P = (Math.PI ** 2 * B) / (2 * p.Lg) ** 2 / G0,
      q = p.Ms / Math.round(p.nl) / P;
    return [st(p).E, B, P, q * 100, 1 / q];
  },
  pic: (p, u, over) => ({
    k: 'table',
    s: { P: [p.Dw / p.Lg, Math.round(p.nl), 0.25 + 0.75 * part(u), 0], Q: [over ? 0.8 : 0, 0, 0, 0], zoom: 1.02 },
  }),
  frame(n, p, v) {
    const f = v[3] / 100;
    if (n === 'cut') return { k: 'tube', s: { P: [p.hl, st(p).tex, 0, 0], Q: [0, 0, 0, 0] } };
    if (n === 'strut') return { k: 'strut', s: { P: [p.Dw / p.Lg, p.hl, 0, 0], Q: [0.12, 0, 0, 0] } };
    if (n === 'fold') return { k: 'strut', s: { P: [p.Dw / p.Lg, p.hl, 0, 0], Q: [0.75, 0, 0, 0] } };
    return this.pic(p, n === 'grown' ? 1 : f, n === 'grown' || f > 1);
  },
  ways: [
    hollowed('hollow legs', ['Dw']),
    {
      n: 'thicker legs',
      as: 'like a tree',
      to: 'law/stand',
      max: () => 1e4,
      set: (p, c) => ({ Dw: p.Dw * c ** 0.25 }),
      cost: c => Math.sqrt(c),
      say: (c, p) => `${more(c ** 0.25)} as wide, ${more(Math.sqrt(c))} the ${st(p).w}`,
    },
    {
      n: 'more legs',
      as: 'like a centipede',
      max: p => 16 / Math.round(p.nl),
      no: 'more than 16 legs',
      set: (p, c) => ({ nl: up(Math.round(p.nl), c) }),
      cost: (c, p) => up(Math.round(p.nl), c) / Math.round(p.nl),
      parts: (c, p) => up(Math.round(p.nl), c),
      say: (c, p) => `${up(Math.round(p.nl), c)} legs, ${more(up(Math.round(p.nl), c) / Math.round(p.nl))} the ${st(p).w}`,
    },
  ],
};
/* a shelf, a lamp arm and a bridge reach across, like a leaf */
const spans = p => Math.max(1, Math.round(p.np) - 1),
  held = v =>
    v < 1.5
      ? 'held at one end'
      : v < 2.5
        ? 'held at both ends'
        : `held at both ends, ${Math.round(v) - 2} ${v < 3.5 ? 'post' : 'posts'} between`,
  sagK = p => (p.np < 1.5 ? 1 / 3 : 5 / 384),
  // one rib, or the whole board where there are none
  deep = p => p.tk * (p.rb || 1),
  broad = p => (p.rb > 1.03 ? p.bw / (LEAF * p.rb) : p.bw);
const reach = {
  id: 'reach',
  col: 1,
  life: 'animal',
  how: ['Reaches across', 'like a water lily’s leaf', 'reach/lily'],
  say: 'It reaches across, like a water lily’s leaf or a fig’s branch. Long before it breaks, it sags.',
  miss: `On paper the sag is drawn ${DEEP} times too deep. Creep is left out: wood under a load goes on sagging for years.`,
  x: p => block(p.Ms),
  u: v => v[3] / 100,
  is: (p, z) => `${len(p.Lg * z)} long, ${kg(p.Ms * z ** 3)}`,
  ends: () => 'sags too far',
  over: () => 'it sags too far',
  k: p0 => [
    madeOf(p0),
    size(p0, 'tk', 'thickness', 0, v => len(v) + ' thick'),
    size(p0, 'bw', 'width', 0, v => len(v) + ' wide'),
    hollow(p0, 0),
    {
      id: 'rb',
      n: 'depth of the ribs',
      a: 1,
      b: Math.max(2, Math.sqrt((RIB * p0.bw) / (LEAF * p0.tk))),
      s: p0.rb || 1,
      log: 1,
      l: 0,
      u: 'rib',
      f: v => (v < 1.03 ? 'flat, no ribs' : `ribs ${+v.toPrecision(2)}× as deep`),
      try: v => [v * 2, 'ribs twice as deep'],
    },
    size(p0, 'Lg', 'length', 1, v => len(v) + ' long'),
    load(p0, 1, 'weight on it, and its own'),
    { ...count(p0, 'np', 1, 'supports', 'one more support', held, 1, 9), u: null },
    {
      id: 'sg',
      n: 'how far it may sag',
      a: 50,
      b: 1000,
      s: p0.sg,
      log: 1,
      l: 2,
      u: 'sag',
      f: v => `it may sag 1 part in ${Math.round(v)} ≈`,
    },
  ],
  sel: 'tk',
  d: [
    ['cut', 'it is made of', (v, p) => st(p).n, (v, p) => 1.6 * Math.max(broad(p), deep(p)), 'st'],
    ['bar', 'it resists bending with', v => g3(v) + ' N·m² ≈', (v, p) => p.Lg * 1.15],
    ['sag', 'under its load it sags', v => len(v) + ' ≈', (v, p) => p.Lg * 1.15],
    ['share', 'share of the sag you allow', v => pc(v) + ' ≈', (v, p) => p.Lg * 1.15],
    ['grown', 'it would sag too far at', v => times(v) + ' ≈', (v, p) => p.Lg * 1.15 * v[4]],
  ],
  l: [
    {
      eq: 'B = E w t³ k² (1−h⁴) ÷ 12',
      w: 'deep beats wide',
      lean: 'slab_stiffer',
      with: 'on_edge',
      proves: 'Twice as thick is exactly 8 times as stiff. The same stuff on its edge, k times as deep, is k² times as stiff.',
      assume:
        'One typical number for each stuff ≈, without knots or flaws. A straight bar. h is the hole’s share of its width. k is how many times as deep its ribs are; all of its stuff is in them, and a flat board has k = 1.',
      src: srcs,
      take: 'a board, a beam or a square tube',
      now: (v, p) =>
        `${g3(st(p).E / 1e9)} GPa × ${len(p.bw)} × ${len(p.tk)}³${p.rb > 1.03 ? ` × ${+p.rb.toPrecision(3)}²` : ''}${p.hl > 0.02 ? ` × (1 − ${+(p.hl ** 4).toFixed(2)})` : ''} ÷ 12 = ${g3(v[1])} N·m²`,
    },
    {
      eq: 's = k W L³ ÷ B',
      w: 'longer sags far more',
      lean: 'sag_longer',
      with: 'posts_pay',
      proves: 'The same weight on a bar twice as long sags exactly 8 times as far.',
      assume:
        'The textbook law of a slender bar. Held at one end, the weight hangs at the other and k is 1/3. Held at both, the weight is spread, k is 5/384, and each part between two posts bends alone.',
      src: [],
      take: 'a slender bar and a small sag',
      now: (v, p) =>
        `${p.np < 1.5 ? '1/3' : '5/384'} × ${kg(p.Ms / spans(p))} × 9.81 × (${len(p.Lg / spans(p))})³ ÷ ${g3(v[1])} N·m² = ${len(v[2])}`,
    },
    {
      eq: 's ÷ L × N',
      w: 'how much sag is too much is your choice',
      lean: 'holds_until',
      proves: 'It stays within the sag you allow exactly as long as this share is no more than the whole.',
      assume: 'That 1 part in N is where a sag begins to matter. It is a choice, not a law of nature.',
      src: [],
      take: 'any choice',
      now: (v, p) => `${len(v[2])} ÷ ${len(p.Lg / spans(p))} × ${Math.round(p.sg)} = ${pc(v[3])}`,
    },
    {
      eq: '1 ÷ share',
      w: 'weight grows faster than stiffness',
      lean: 'holds_until',
      with: 'sag_grows',
      proves:
        'A copy z times bigger, with all that it carries, sags z times more for its length. So it is good up to 1 ÷ share times its size, and not one bit further.',
      assume: 'That everything on it grows with it.',
      src: [],
      take: 'any share above zero',
      now: v => `1 ÷ ${+(v[3] / 100).toPrecision(3)} = ${times(v[4])}`,
    },
  ],
  lim: [
    [2, v => v[3] > 100, 'it sags too far'],
    [0, (v, p) => p.rb > 1.03 && (LEAF * p.tk * p.rb ** 2) / p.bw > RIB * 1.001, 'ribs this thin would fold over ≈'],
  ],
  f(p) {
    const B = (st(p).E * p.bw * p.tk ** 3 * (p.rb || 1) ** 2 * (1 - p.hl ** 4)) / 12,
      m = spans(p),
      a = p.Lg / m,
      s = (sagK(p) * (p.Ms / m) * G0 * a ** 3) / B,
      q = (s / a) * p.sg;
    return [st(p).E, B, s, q * 100, 1 / q];
  },
  // the sag in the picture is the calculated one, DEEP times over
  draw: (p, u, S) => ({
    k: 'reach',
    s: {
      P: [p.bw / p.Lg, (p.tk * (p.rb || 1)) / p.Lg, 0.35 + 0.65 * part(u), 0],
      Q: [cl(S, 0, 1.3), p.np, p.rb > 1.03 ? p.rb : 0, p.lk || 0],
      zoom: 1,
      ...(p.rb > 1.03 ? { cam: [-0.9, 0.2, 11.2] } : {}),
    },
  }),
  pic(p, u, over) {
    return this.draw(p, u, over ? 1.2 : (u / spans(p) / p.sg) * 5.2 * DEEP);
  },
  frame(n, p, v) {
    const f = v[3] / 100;
    if (n === 'cut') return { k: 'bar', s: { P: [deep(p) / broad(p), p.hl, st(p).tex, 0], Q: [0, 0, 0, 0] } };
    if (n === 'bar') return this.draw(p, 0.02, 0);
    if (n === 'grown') return this.pic(p, 1, 1);
    return this.pic(p, f, f > 1);
  },
  ways: [
    {
      n: 'deep ribs',
      as: 'like a water lily',
      to: 'reach/lily',
      ok: p => p.np > 1.5 && p.hl < 0.02,
      max: p => Math.max(1, (RIB * p.bw) / (LEAF * p.tk * (p.rb || 1) ** 2)),
      no: 'ribs this thin would fold over ≈',
      set: (p, c) => ({ rb: (p.rb || 1) * Math.sqrt(c) }),
      cost: () => 1,
      say: (c, p) => `ribs ${more(Math.sqrt(c))} as deep, same ${st(p).w}`,
    },
    {
      n: 'posts',
      as: 'like a fig',
      to: 'reach/fig',
      ok: p => p.np > 1.5,
      max: p => (8 / spans(p)) ** 3,
      no: 'more than 7 posts',
      set: (p, c) => ({ np: up(spans(p), Math.cbrt(c)) + 1 }),
      cost: () => 1,
      parts: (c, p) => up(spans(p), Math.cbrt(c)) - spans(p),
      say: (c, p) => {
        const n = up(spans(p), Math.cbrt(c)) - 1;
        return `${n} ${n === 1 ? 'post' : 'posts'} beneath, same board`;
      },
    },
    { ...hollowed('hollow', ['bw', 'tk']), ok: p => p.np < 1.5 },
    {
      n: 'thicker',
      as: 'like a tree',
      to: 'law/stand',
      max: () => 1e4,
      set: (p, c) => ({ tk: p.tk * Math.cbrt(c) }),
      cost: c => Math.cbrt(c),
      say: (c, p) => `${more(Math.cbrt(c))} as thick, ${more(Math.cbrt(c))} the ${st(p).w}`,
    },
  ],
};
/* a drone holds itself up on air, like a bird */
const quad = (n, R, M, o = {}) => {
  // everything keeps its true size against the rest; the body is a guess from its weight ≈
  const b = 0.5 * Math.cbrt(M / 500),
    A = Math.max((R * 1.08) / Math.sin(Math.PI / n), b * 1.2 + R * 0.35),
    q = 2.75 / (A + R);
  return {
    k: 'quad',
    q,
    s: { P: [n, R * q, b * q, 0], Q: [o.tilt || 0, o.ground ? 1 : 0, 0, 0], zoom: o.zoom || 1, cam: o.cam || [-0.4, 0.5, 11] },
  };
};
const drone = {
  id: 'drone',
  col: 2,
  life: 'bird',
  how: ['Rests on air', 'like a bird', 'law/fly'],
  say: 'It holds itself up on air, like a bird. The air must go down as fast as its weight asks.',
  miss: 'Wider rotors weigh more too, and need stronger motors. That is left out.',
  x: p => block(p.Ms),
  u: v => 1 / v[4],
  is: (p, z) => kg(p.Ms * z ** 3),
  ends: p => `under ${Math.round(p.Tm)} min`,
  over: p => `it cannot hover ${Math.round(p.Tm)} min`,
  k: p0 => [
    { ...load(p0, 0, 'weight'), f: v => kg(v) + ' in all' },
    count(p0, 'nr', 0, 'how many rotors', 'one more rotor', v => Math.round(v) + ' rotors', 3, 16),
    size(p0, 'Rd', 'rotor width', 0, v => 'rotors ' + len(v) + ' wide', 10),
    { id: 'ef', n: 'motors and rotors use well', a: 0.2, b: 0.8, s: p0.ef, l: 1, u: 'pct', f: v => Math.round(v * 100) + '% ≈' },
    {
      id: 'eb',
      n: 'battery for each kilo of drone',
      a: 20,
      b: 250,
      s: p0.eb,
      log: 1,
      l: 2,
      u: 'num',
      f: v => Math.round(v) + ' Wh for each kilo ≈',
    },
    { id: 'Tm', n: 'it should hover for', a: 3, b: 60, s: p0.Tm, l: 3, u: 'num', f: v => 'for ' + Math.round(v) + ' min or more ≈' },
  ],
  sel: 'Rd',
  d: [
    ['top', 'weight on each m² of rotor', v => g3(v) + ' kg', (v, p) => p.Rd * 3, 'Ms'],
    ['air', 'so the air goes down at', v => g3(v) + ' m/s', (v, p) => p.Rd * 3],
    ['watt', 'power for each kilo', v => g3(v) + ' W ≈', (v, p) => p.Rd * 1.4],
    ['time', 'it can hover for', v => mins(v) + ' ≈', (v, p) => p.Rd * 3],
    ['grown', 'too heavy to hover that long at', v => times(v) + ' ≈', (v, p) => p.Rd * 3 * v[4]],
  ],
  l: [
    {
      eq: 'v² = w g ÷ (2 ρ)',
      w: 'the same push, from the air',
      lean: 'air_carries',
      proves: 'At exactly this speed, the air pushed down carries the whole weight.',
      assume: 'Smooth, still air at sea level, pushed down evenly under every rotor. Real air swirls, which costs more.',
      src: [BAU],
      take: 'a drone that hovers, not one that flies along',
      now: v => `√(${g3(v[0])} kg/m² × 9.81 ÷ (2 × 1.225)) = ${g3(v[1])} m/s`,
    },
    {
      eq: 'g v ÷ e',
      w: 'faster air costs more',
      lean: 'half_below',
      proves: 'If half as much of the battery ends up in the air, it takes exactly twice the power.',
      assume: 'That 45% of the battery’s power ends up in the air: rotors 60%, motors 75%. The paper’s own typical numbers.',
      src: [BAU],
      take: 'any speed above zero',
      now: (v, p) => `9.81 × ${g3(v[1])} ÷ ${+p.ef.toPrecision(2)} = ${g3(v[2])} W for each kilo`,
    },
    {
      eq: 't = battery ÷ power',
      w: 'the battery runs down',
      lean: 'hovers_half',
      with: 'units_made',
      proves: 'If the air must go down twice as fast, it hovers exactly half as long.',
      assume: 'The whole battery is used, right down to empty. In real use you land well before that.',
      src: [BAU],
      take: 'a drone with nothing extra on board',
      now: (v, p) => `${Math.round(p.eb)} Wh/kg ÷ ${g3(v[2])} W/kg = ${mins(v[3])}`,
    },
    {
      eq: '(t ÷ t₀)²',
      w: 'weight grows faster than rotors',
      lean: 'hovers_until',
      with: 'drone_grows',
      proves: 'It hovers for the time you ask, t₀, up to (t ÷ t₀)² times its size, and not one bit further.',
      assume: 'That the copy keeps its shape, and the same share of battery. The time you ask for is a choice, not a law.',
      src: [BAU],
      take: 'any time above zero',
      now: (v, p) => `(${mins(v[3])} ÷ ${Math.round(p.Tm)} min)² = ${times(v[4])}`,
    },
  ],
  lim: [[3, v => v[4] < 1, 'it cannot hover as long as you ask']],
  f(p) {
    const n = Math.round(p.nr),
      w = p.Ms / (n * Math.PI * (p.Rd / 2) ** 2),
      v = Math.sqrt((w * G0) / (2 * AIR)),
      P = (G0 * v) / p.ef,
      t = (p.eb * 3600) / P;
    return [w, v, P, t, (t / (p.Tm * 60)) ** 2];
  },
  pic(p, u, over, p0 = p) {
    const f = quad(Math.round(p.nr), p.Rd / 2, p.Ms, { tilt: over ? 0.5 : 0 }),
      a = quad(Math.round(p0.nr), p0.Rd / 2, p0.Ms);
    f.s.zoom = Math.min(1.25, (1.05 * part(u) * a.q) / f.q);
    return { k: f.k, s: f.s };
  },
  frame(n, p, v) {
    const q = o => {
      const f = quad(Math.round(p.nr), p.Rd / 2, p.Ms, o);
      return { k: f.k, s: f.s };
    };
    if (n === 'top') return q({ cam: [0, 1.45, 11] });
    if (n === 'air') return q({ cam: [-0.4, 0.22, 11] });
    if (n === 'watt') return q({ cam: [-0.9, 0.42, 11], zoom: 2.1 });
    if (n === 'grown') return q({ tilt: 0.5, ground: 1 });
    return q({ tilt: v[4] < 1 ? 0.5 : 0, ground: v[4] < 1 });
  },
  ways: [
    {
      n: 'wider rotors',
      as: 'like a bird’s wings',
      to: 'law/fly',
      max: () => 1e4,
      set: (p, c) => ({ Rd: p.Rd * Math.sqrt(c) }),
      cost: c => c,
      say: c => `rotors ${more(Math.sqrt(c))} as wide`,
    },
    {
      n: 'more rotors',
      as: 'many small wings',
      max: p => 16 / Math.round(p.nr),
      no: 'more than 16 rotors',
      set: (p, c) => ({ nr: up(Math.round(p.nr), c) }),
      cost: c => c,
      parts: (c, p) => up(Math.round(p.nr), c),
      say: (c, p) => `${up(Math.round(p.nr), c)} rotors, not ${Math.round(p.nr)}`,
    },
  ],
};
export const KINDS = { mast, table, reach, drone };
/* the things. from: their numbers; a size that nobody measured is a choice ≈ */
const flies = (id, c, Ms, nr, r, cells, Ah, spec, own) => ({
    id,
    c,
    k: drone,
    spec,
    own,
    // 3.7 V a cell, 98% of it usable
    from: { Ms, nr, Rd: 2 * r, eb: +((Ah * 3.7 * cells * 0.98) / Ms).toFixed(1), ef: 0.45, Tm: 15 },
    sure: `Weight, rotors and battery of the ${c === 'Camera drone' ? 'DJI Mavic 3' : c}, from a paper on drone flight. Its maker says ${spec} minutes. That it should hover for 15 is a choice ≈.`,
  }),
  pine = of('white pine');
export const MADE = [
  {
    id: 'mast',
    c: 'Printed mast',
    k: mast,
    from: { st: of('printed plastic'), Dw: 0.01, hl: 0, Ht: 1 },
    sure: 'One metre of printed plastic, one centimetre wide. The size is a choice ≈. No wind blows here, and a real mast feels wind.',
  },
  {
    id: 'lamppost',
    c: 'Steel lamp post',
    k: mast,
    from: { st: of('steel'), Dw: 0.15, hl: 0.94, Ht: 8 },
    sure: 'A steel tube, 8 metres tall and 15 centimetres wide. The sizes are a choice ≈. Real ones are this thick because of wind, which is left out here.',
  },
  {
    id: 'table',
    c: 'Pine table',
    k: table,
    from: { st: pine, Dw: 0.04, hl: 0, Lg: 0.72, Ms: 150, nl: 4 },
    sure: 'Four pine legs, 72 cm long and 4 cm wide, with 150 kg on them, table and all. The sizes are a choice ≈.',
  },
  {
    id: 'shelf',
    c: 'Pine shelf',
    k: reach,
    from: { st: pine, bw: 0.25, tk: 0.018, hl: 0, Lg: 0.8, Ms: 30, rb: 1, np: 2, sg: 200 },
    sure: 'A pine board, 80 cm long and 1.8 cm thick, with 30 kg of books and board. The sizes are a choice ≈.',
  },
  {
    id: 'lamp',
    c: 'Lamp arm',
    k: reach,
    from: { st: of('aluminium'), bw: 0.02, tk: 0.02, hl: 0.8, Lg: 0.6, Ms: 1, rb: 1, np: 1, sg: 200 },
    sure: 'A square aluminium tube, 60 cm long and 2 cm wide, with a lamp of 1 kg at its end. The sizes are a choice ≈.',
  },
  {
    id: 'bridge',
    c: 'Plank bridge',
    k: reach,
    from: { st: pine, bw: 1.2, tk: 0.08, hl: 0, Lg: 4, Ms: 500, rb: 1, np: 2, sg: 200, lk: 1 },
    sure: 'Pine planks 4 metres long and 8 cm thick, with 500 kg: the bridge and a few people. The sizes are a choice ≈.',
  },
  flies('drone', 'Camera drone', 0.9, 4, 0.119, 4, 5, 46, 48),
  flies('m600', 'DJI Matrice 600 Pro', 15.5, 6, 0.267, 6, 34.2, 18, 18),
  flies('anafi', 'Parrot Anafi AI', 0.9, 4, 0.057, 4, 6.8, 32, 31),
  flies('mavic2', 'DJI Mavic 2', 0.91, 4, 0.11, 4, 3.9, 31, 33),
  flies('skydio', 'Skydio 2', 0.78, 4, 0.085, 3, 4.3, 23, 26),
  flies('m200', 'DJI Matrice 200', 6.14, 4, 0.216, 6, 15.3, 24, 23),
];
export const byMade = Object.fromEntries(MADE.map(m => [m.id, m]));
export function madeChain(m, from = m.from) {
  const k = m.k;
  return {
    kd: k.id,
    sel: k.sel,
    k: k.k(from),
    d: k.d,
    l: k.l,
    lim: k.lim,
    f: p => k.f(p),
    id: 'made/' + m.id,
    made: m,
    soft: 1,
    stopAt: null,
    frame: (i, p, v) => k.frame(k.d[i][0], p, v),
  };
}
/* anybody's own: a thing to start from, a name, and the numbers that were changed. Its address holds all of it */
export const HARD = { len: [1e-4, 1e4], kg: [1e-3, 1e7], pct: [0, THIN], num: [1, 600], rib: [1, 12], sag: [20, 2000] };
export const codeOf = (m, n, p) =>
  `${m.id}~${n.replace(/[~/#%]/g, ' ').trim() || 'My ' + m.c.toLowerCase()}~${Object.keys(m.from)
    .filter(k => Math.abs(p[k] - m.from[k]) > 1e-9 * Math.abs(m.from[k] || 1))
    .map(k => k + '=' + +p[k].toPrecision(5))
    .join(',')}`;
export function readCode(t) {
  const [id, n, q] = t.split('~'),
    m = byMade[id];
  if (!m) return null;
  if (n == null) return { m, p: { ...m.from } };
  const p = { ...m.from },
    K = m.k.k(m.from);
  for (const a of (q || '').split(',')) {
    const [k, x] = a.split('='),
      h = K.find(o => o.id === k),
      v = parseFloat(x);
    if (!h || !isFinite(v)) continue;
    const [lo, hi] = h.int || !HARD[h.u] ? [h.a, h.b] : HARD[h.u];
    p[k] = h.int ? Math.round(cl(v, lo, hi)) : cl(v, lo, hi);
  }
  return { m, p, n: n.slice(0, 40) };
}
// what a person types: '80 cm', '1.2 t', '45%', '1 in 200'. was: how the size is printed now, for its unit
export function typed(h, t, was = '') {
  const M = [
    ...t
      .replace(/(\d),(\d{3})\b/g, '$1$2')
      .replace(/(\d),(\d)/g, '$1.$2')
      .matchAll(/(\d*\.?\d+)\s*([a-zµ%"′″]*)/gi),
  ];
  if (!M.length) return null;
  const U = {
      len: { mm: 1e-3, cm: 1e-2, m: 1, km: 1e3, in: 0.0254, '"': 0.0254, ft: 0.3048, µm: 1e-6 },
      kg: { g: 1e-3, kg: 1, t: 1e3, lb: 0.4536, lbs: 0.4536 },
    }[h.u],
    [, a, u] = h.u === 'sag' ? M[M.length - 1] : M[0];
  let x = +a;
  if (U) x *= U[u.toLowerCase()] ?? U[(was.match(/[\d.,]+\s*([a-zµ]+)/) || [])[1]] ?? 1;
  if (h.u === 'pct') x /= 100;
  const [lo, hi] = HARD[h.u] || [h.a, h.b];
  return h.int ? Math.round(cl(x, h.a, h.b)) : cl(x, lo, hi);
}
/* which living trick fits: the ways that can do it, the one that needs least new stuff first, then the one with fewest new parts */
// how many times stronger it must be. One that is too weak already comes down to half of its limit ≈
export const HALF = 0.5;
export const mustBe = (u, z) => (u > 1 ? u / HALF : 1) * z;
export const waysOf = (k, p) => k.ways.filter(w => !w.ok || w.ok(p));
export const fitting = (k, p, c) =>
  waysOf(k, p)
    .map(w => ({ w, can: c <= w.max(p) * (1 + 1e-9), a: w.cost(c, p), b: w.parts ? w.parts(c, p) : 0 }))
    .sort((x, y) => y.can - x.can || (x.can ? Math.log(x.a / y.a) || x.b - y.b : 0));
// the same things, for the page that makes things bigger: a column for the trees, one for the mammals, one for the birds
export const built = (mine = []) =>
  [0, 1, 2].map(j => {
    const T = [...MADE.map(m => ({ m, c: m.c, p: m.from, id: m.id })), ...mine].filter(t => t.m.k.col === j),
      K = i => T[i].m.k;
    return {
      T,
      id: 'made',
      X: T.map((t, i) => K(i).x(t.p)),
      U: T.map((t, i) => K(i).u(K(i).f(t.p))),
      s: i => T[i],
      is: (i, z) => K(i).is(T[i].p, z),
      ends: i => K(i).ends(T[i].p),
      over: i => K(i).over(T[i].p),
      ways: i => waysOf(K(i), T[i].p),
      fit: (i, c) => fitting(K(i), T[i].p, c),
      most: (i, w) => w.max(T[i].p),
      pay: (c, i, w) => w.say(c, T[i].p),
      draw(i, u, over, c, w) {
        const p = T[i].p;
        return K(i).pic({ ...p, ...(c > 1 ? w.set(p, c) : {}) }, u, over, p);
      },
      real(x, i) {
        return this.U[i] > 1 ? HALF : this.U[i]; // as safe as before
      },
      max: Infinity,
    };
  });
