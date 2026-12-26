// Lives that reach wide with little stuff, under the laws of a shelf: ribs beneath, or posts.
import { len, G0 } from './trees.js';
import { kg } from './bones.js';
import { byBird } from './birds.js';
import '../draw/reach.js';
const g3 = x => (+x.toPrecision(3)).toLocaleString('en-US', { maximumSignificantDigits: 3 }),
  WATER = 9810, // N for each cubic metre
  BOX = ['Box 2022', 'https://doi.org/10.1126/sciadv.abg3790'],
  MOL = ['Moles 2019', 'https://doi.org/10.1371/journal.pone.0226845'];
export const WADER = byBird['jacana-jacana'];
const size = (id, n, s, l, f, m = 6) => ({ id, n, a: s / m, b: s * m, s, log: 1, l, u: 'len', f });
const lily = {
  id: 'lily',
  c: 'Giant water lily',
  n: 'Victoria cruziana',
  t: 'A leaf as wide as a table, as soft as rubber, that birds walk on.',
  trick:
    'It grows in pools that dry within months, so it must cover water fast and cheaply. It puts most of its stuff into ribs beneath, eight at the stalk, each forking again and again.',
  seen: 'The leaves tested were 82 cm across, and the largest reach 3 m. Pushed down, one pushes back 5 to 10 times harder than a flat sheet of the same stuff, and 22 times harder than the leaf of a common water lily.',
  facts: [
    ['Home', 'South America, in pools that flood and dry up'],
    ['Lives', 'less than six months'],
    ['Skin', 'about 1 mm thick, with pores that let rain drain away'],
    ['Beneath', 'spines, against whatever would eat it'],
  ],
  how: 'Six leaves were pushed down at the stalk, in the pond of a botanic garden. Size, stuff and softness were measured on the same kind.',
  src: BOX,
  kd: 'lily',
  sel: 'H',
  k: [
    { id: 'E', n: 'how stiff the flesh is', a: 5e4, b: 5e7, s: 6e5, log: 1, l: null, f: v => g3(v / 1e6) + ' MPa' },
    { id: 'V', n: 'stuff in one leaf', a: 5e-4, b: 1.25e-2, s: 2.5e-3, log: 1, l: 0, f: v => g3(v * 1e3) + ' litres of leaf' },
    size('R', 'half its width', 0.41, 0, v => len(2 * v) + ' across', 4),
    size('H', 'depth of its ribs', 0.05, 1, v => 'ribs ' + len(v) + ' deep', 10),
    { id: 'W', n: 'weight on it', a: 0.01, b: 20, s: WADER.M, log: 1, l: 3, u: 'kg', f: v => kg(v) + ' on it' },
  ],
  d: [
    ['pulp', 'its flesh is soft, like rubber', v => g3(v / 1e6) + ' MPa', () => 2e-4, 'E'],
    ['flat', 'pressed flat, it would be', v => len(v) + ' thick', (v, p) => p.R * 2.2],
    ['ribs', 'with ribs, it resists bending with', v => g3(v) + ' N·m ≈', (v, p) => p.R * 2.2],
    ['pad', 'for each centimetre it pushes back', v => kg(v / 100 / G0) + ' ≈', (v, p) => p.R * 3.1],
    ['bird', 'so this weight sinks it', v => len(v) + ' ≈', (v, p) => p.R * 3.1],
  ],
  l: [
    {
      eq: 't = V ÷ (π R²)',
      w: 'little stuff, spread wide',
      lean: 'pressed_flat',
      proves: 'A flat leaf this thick holds all of the stuff, no more and no less.',
      assume: 'That stalk and spines are left out.',
      src: [BOX],
      take: 'any leaf',
      now: (v, p) => `${g3(p.V * 1e3)} litres ÷ (π × ${len(p.R)}²) = ${len(v[1])}`,
    },
    {
      eq: 'B = E t H² ÷ 9',
      w: 'the same stuff, on its edge',
      lean: 'on_edge',
      proves:
        'The same stuff on its edge, k times as deep, is exactly k² times as stiff. Here k is the depth of the ribs over the flat thickness.',
      assume:
        'That all of the stuff stands in ribs, as deep everywhere as at the stalk. Real ribs grow shallower outwards, and there is a thin skin. The two slips partly cancel ≈.',
      src: [BOX],
      take: 'ribs deeper than the flat leaf',
      now: (v, p) => `${g3(p.E / 1e6)} MPa × ${len(v[1])} × ${len(p.H)}² ÷ 9 = ${g3(v[2])} N·m`,
    },
    {
      eq: 'K = 8 √(B ρ g)',
      w: 'the water helps',
      lean: 'floats_back',
      proves: 'A leaf four times as stiff pushes back exactly twice as hard.',
      assume: 'The law of a thin sheet that floats, pushed at its middle. The paper uses it for a flat sheet.',
      src: [BOX],
      take: 'a leaf much wider than the dent',
      now: v => `8 × √(${g3(v[2])} × 9,810) = ${g3(v[3])} N/m`,
    },
    {
      eq: 's = W g ÷ K',
      w: 'twice the weight, twice as deep',
      lean: 'sinks_even',
      proves: 'Twice the weight sinks it exactly twice as far.',
      assume: 'That the weight stands at the stalk. The test found a straight line there.',
      src: [BOX],
      take: 'unknown: how far down the line stays straight',
      now: (v, p) => `${kg(p.W)} × 9.81 ÷ ${g3(v[3])} N/m = ${len(v[4])}`,
    },
  ],
  real: [[3, 'measured: 704 g', 690.8]],
  f(p) {
    const t = p.V / (Math.PI * p.R ** 2),
      B = (p.E * t * Math.max(t, p.H) ** 2) / 9,
      K = 8 * Math.sqrt(B * WATER);
    return [p.E, t, B, K, (p.W * G0) / K];
  },
  frame(n, p, v) {
    const h = Math.min(0.6, p.H / p.R),
      s = (P, Q, o = {}) => ({ k: 'lily', s: { P, Q: [Q, 0, 0, 0], ...o } });
    if (n === 'pulp') return { k: 'movers', s: { P: [0, 0.03, 0.1, 0], Q: [0, 0, 0, 0] } };
    const under = { cam: [0.4, 0.85, 8.6], cut: 0.17 };
    if (n === 'flat') return s([0.02, 1, 0, 0], 0, { ...under, cut: 0.3 });
    if (n === 'ribs') return s([h, 1, 0, 0], 0, under);
    return s(
      [h, 0, n === 'bird' ? Math.min(1.2, (v[4] / p.R) * 2.7) : 0, n === 'bird' ? 1 : 0],
      n === 'pad' ? 1 : 0,
      n === 'bird' ? { cam: [0.35, 0.2, 9.4] } : {},
    );
  },
};
const fig = {
  id: 'fig',
  c: 'Port Jackson fig',
  n: 'Ficus rubiginosa',
  t: 'A tree that builds a post under its own branch.',
  trick:
    'A long branch can fall. This fig, like the banyan, lets roots grow down from its branches. A root that reaches the ground thickens into a post.',
  seen: 'Of ten roots left alone in the city, none reached the ground. Of thirty led down through damp pipes, 26 did within a year. A year later six were more than 2 cm thick, and seemed to hold their branches up.',
  facts: [
    ['Home', 'eastern Australia; these grow in Sydney'],
    ['Height', '16 to 30 m'],
    ['Crown', '18 to 35 m wide, often wider than it is tall'],
    ['Falls', 'long branches, and that is the trouble'],
  ],
  map: { at: [[-33.9, 151.2]], say: 'Where these were watched' },
  how: 'A class of students followed the roots of four trees on their campus for two years. What a root can hold is worked out here ≈; nobody loaded one.',
  src: MOL,
  kd: 'fig',
  sel: 'n',
  k: [
    { id: 'E', n: 'how stiff the root is', a: 1e9, b: 2e10, s: 6e9, log: 1, l: null, f: v => g3(v / 1e9) + ' GPa ≈' },
    size('D', 'root thickness', 0.02, 0, v => 'a root ' + len(v) + ' thick', 12),
    size('L', 'height of the branch', 2.5, 1, v => 'a branch ' + len(v) + ' up ≈', 5),
    {
      id: 'n',
      n: 'how many roots',
      a: 1,
      b: 12,
      s: 6,
      int: 1,
      l: 2,
      f: v => Math.round(v) + (Math.round(v) === 1 ? ' root' : ' roots') + ' under it ≈',
    },
  ],
  d: [
    ['wood', 'its wood is this stiff', v => g3(v / 1e9) + ' GPa ≈', (v, p) => p.D * 1.6, 'E'],
    ['root', 'one root resists bending with', v => g3(v) + ' N·m² ≈', (v, p) => p.L * 1.35],
    ['hold', 'one root can hold', v => kg(v) + ' ≈', (v, p) => p.L * 1.35],
    ['tree', 'all of them can hold', v => kg(v) + ' ≈', () => 34],
    ['span', 'the branch sags less, by', v => g3(v) + ' times ≈', () => 34],
  ],
  l: [
    {
      eq: 'B = E π D⁴ ÷ 64',
      w: 'every bit thicker counts',
      lean: 'leg_stiffer',
      proves: 'A root twice as thick is exactly 16 times as stiff.',
      assume: 'The stiffness is a guess for living wood ≈. Nobody has measured it for these roots.',
      src: [],
      take: 'a round root',
      now: (v, p) => `${g3(p.E / 1e9)} GPa × π × ${len(p.D)}⁴ ÷ 64 = ${g3(v[1])} N·m²`,
    },
    {
      eq: 'P = π² B ÷ (L ÷ 2)²',
      w: 'the law of a table leg',
      lean: 'leg_longer',
      proves: 'A root twice as long folds under exactly a quarter of the load.',
      assume: 'Held firm by the ground and by the branch, so it counts as half its length. A straight root.',
      src: [],
      take: 'a slender root',
      now: (v, p) => `π² × ${g3(v[1])} N·m² ÷ (${len(p.L)} ÷ 2)² = ${kg(v[2])}`,
    },
    {
      eq: 'n P',
      w: 'they share the branch',
      lean: 'shares_add_up',
      proves: 'However many roots, their shares add up to the whole weight.',
      assume: 'That every root carries the same.',
      src: [],
      take: 'any number of roots',
      now: (v, p) => `${Math.round(p.n)} × ${kg(v[2])} = ${kg(v[3])}`,
    },
    {
      eq: '(n + 1)³',
      w: 'the law of posts',
      lean: 'posts_pay',
      proves: 'Cut into m equal parts by posts, a beam sags m³ times less for the length of a part.',
      assume: 'Roots at equal distances under an even branch, that do not give way themselves.',
      src: [],
      take: 'any number of posts',
      now: (v, p) => `(${Math.round(p.n)} + 1)³ = ${g3(v[4])}`,
    },
  ],
  real: [],
  f(p) {
    const n = Math.round(p.n),
      B = (p.E * Math.PI * p.D ** 4) / 64,
      P = (Math.PI ** 2 * B) / (p.L / 2) ** 2 / G0;
    return [p.E, B, P, n * P, (n + 1) ** 3];
  },
  frame(n, p) {
    if (n === 'wood') return { k: 'tube', s: { P: [0, 0, 0, 0], Q: [0, 0, 0, 0] } };
    if (n === 'root' || n === 'hold') return { k: 'prop', s: { P: [p.D / p.L, 0, 0, 0], Q: [n === 'hold' ? 0.8 : 0, 0, 0, 0] } };
    return { k: 'fig', s: { P: [n === 'span' ? 0 : p.n, Math.min(0.16, 0.02 + p.D * 0.5), 0, 0], Q: [0, 0, 0, 0] } };
  },
};
export const REACH = [lily, fig];
export const byReach = Object.fromEntries(REACH.map(r => [r.id, r]));
export function reachChain(r) {
  return {
    kd: r.kd,
    sel: r.sel,
    k: r.k,
    d: r.d,
    l: r.l,
    lim: [],
    real: r.real.map(([i, t]) => [i, t]),
    f: p => r.f(p),
    id: 'reach/' + r.id,
    reach: r,
    soft: 1,
    stopAt: null,
    frame: (i, p, v) => r.frame(r.d[i][0], p, v),
  };
}
