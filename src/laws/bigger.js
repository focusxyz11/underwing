// One question for every law with thousands of lives: what happens when it gets bigger, and how does it escape?
// X: how long it is, in metres. U: the share of its limit that it uses. A plain copy, z times bigger, uses z times more.
// A change of shape that makes it c times stronger divides that by c.
import { SP, PT, LIM, len } from './trees.js';
import { AN, kg } from './bones.js';
import { BD, VFLY, wings } from './birds.js';
import { BU, FITS, SKIN, AIR8, HOT } from './burn.js';
import { look } from '../looks.js';
import KIN from '../data/kin.json';
const lg = Math.log10,
  heavy = M =>
    M >= 1e9 ? +(M / 1e9).toPrecision(2) + ' million t' : M >= 1e6 ? (+(M / 1e3).toPrecision(3)).toLocaleString('en-US') + ' t' : kg(M),
  block = M => Math.cbrt(M / 1000); // a length for a weight: the side of a cube of water that weighs as much
const set = (n, f) => {
  const X = new Float64Array(n),
    U = new Float64Array(n);
  for (let i = 0; i < n; i++) [X[i], U[i]] = f(i);
  return { X, U };
};
const middleOf = v => Float64Array.from(v).sort()[v.length >> 1],
  // the size of a drawing against its limit
  part = u => Math.cbrt(Math.min(u, 1)),
  more = c => (c < 9.95 ? c.toFixed(1) : Math.round(c)) + ' times';
// How much a leg helps its muscles: the pull of the ground ÷ the pull of the muscles. It grows as weight^0.26 up to 300 kg,
// where legs are nearly straight (Biewener 1989; Dick & Clemente 2017), by straighter legs and longer levers (Hutchinson 2021).
// A running horse is near 1 (Biewener 2000).
export const LEG = 0.26,
  FULL = 300,
  straight = M => Math.min(1, (M / FULL) ** LEG);
const T = [...Array(PT.length / 3).keys()].filter(i => !SP[PT[i * 3 + 2]].cl),
  A = AN.filter(s => !s.dn && s.g !== 'r' && !s.swim && !s.hang && !/^Bradypus/.test(s.n)),
  B = BD.filter(s => !s.no),
  mid300 = A.filter(s => s.M >= 0.1 && s.M <= FULL),
  // running hard uses a quarter to a half of a leg bone's strength (Biewener 1990): one number, set so that the middle one uses a third
  HARD = 1 / 3 / middleOf(mid300.map(s => s.f / straight(s.M)));
// at rest, in still air at 20 °C ≈
const R = BU.filter(s => s.g === 'mammal'),
  ROOM = HOT - 20;
export const WALKERS = BD.filter(s => s.no).map(s => ({ s, x: block(s.M), u: (s.v / VFLY) ** 2 }));
export const GROUPS = [
  {
    id: 'tree',
    n: 'trunks',
    count: `${T.length.toLocaleString('en-US')} trees, by height`,
    ticks: [
      [0.01, '1 cm'],
      [0.1, '10 cm'],
      [1, '1 m'],
      [10, '10 m'],
    ],
    ...set(T.length, i => [PT[T[i] * 3 + 1], (PT[T[i] * 3 + 1] / LIM(PT[T[i] * 3])) ** 3]),
    s: i => SP[PT[T[i] * 3 + 2]],
    is: (i, z) => len(PT[T[i] * 3 + 1] * z) + ' tall',
    ends: 'falls',
    over: 'it falls',
    pay: c => `trunk ${more(Math.sqrt(c))} thicker`,
    most: () => 1e4,
    known: i => PT[T[i] * 3 + 1] > 5, // a grown one
    // what real ones do: how width grows with height, over 5 m
    back: [['thicker trunk']],
    points: () => T.map(i => [PT[i * 3 + 1], PT[i * 3], SP[PT[i * 3 + 2]].n]).filter(a => a[0] > 5),
    draw(i, u, over, c) {
      const s = SP[PT[T[i] * 3 + 2]],
        D = PT[T[i] * 3],
        H = PT[T[i] * 3 + 1];
      return {
        k: 'stand',
        s: {
          P: [H < 1.5 && s.F < 2 ? 3 : s.F, (D / H) * Math.sqrt(c), (s.cw || 0.4 * s.H) / s.H, s.hc ? s.hc / s.H : 0.4],
          Q: [over ? 0.62 : 0, 5.6 * part(u), 0, 5.6],
          zoom: 1.14,
          seed: s.seed,
        },
      };
    },
  },
  {
    id: 'animal',
    n: 'legs',
    count: `${A.length} mammals running hard ≈, by weight`,
    ticks: [
      [block(0.1), '100 g'],
      [block(10), '10 kg'],
      [block(1000), '1 t'],
    ],
    ...set(A.length, i => [block(A[i].M), (HARD * A[i].f) / straight(A[i].M)]),
    s: i => A[i],
    is: (i, z) => heavy(A[i].M * z ** 3),
    ends: 'breaks a leg',
    over: 'its leg breaks when it runs',
    pay: (c, i) => (c > 0.98 * GROUPS[1].most(i) ? 'legs as straight as they go' : `straighter: muscles pull ${more(c)} less`),
    most: i => 1 / straight(A[i].M),
    back: [['straight legs, long levers', 3 * LEG, 'legs and levers'], ['']],
    rule: 'legs',
    points: () => mid300.map(s => [block(s.M), s.D, s.n]),
    draw(i, u, over, c) {
      const s = A[i];
      return {
        k: 'limb',
        s: {
          P: [Math.min(1, -lg(Math.min(1, straight(s.M) * c)) / 0.9), (s.D * 1000) / s.Lf, s.F, 0],
          Q: [0, 0, over ? 1 : 0, 0],
          zoom: 0.62 + 0.42 * part(u),
        },
      };
    },
  },
  {
    id: 'bird',
    n: 'wings',
    count: `${B.length.toLocaleString('en-US')} birds that fly, by weight`,
    ticks: [
      [block(0.01), '10 g'],
      [block(1), '1 kg'],
      [block(100), '100 kg'],
    ],
    ...set(B.length, i => [block(B[i].M), (B[i].v / VFLY) ** 2]),
    s: i => B[i],
    is: (i, z) => heavy(B[i].M * z ** 3),
    ends: 'drops',
    over: 'it cannot stay up',
    pay: c => `wings ${more(Math.sqrt(c))} wider`,
    most: () => 1e4,
    known: i => B[i].src === 0, // its span was measured
    // only those whose span was measured, with nothing filled in
    back: [['wider wings']],
    points: () => B.filter(s => s.src === 0 && !s.inf).map(s => [block(s.M), Math.sqrt(s.S), s.n]),
    draw(i, u, over, c) {
      const s = B[i],
        k = Math.sqrt(c),
        o = { pitch: over ? 0.75 : 0, lift: over ? 0.55 : 0.14, cam: [-0.95, 0.5, 11] },
        w = wings({ ...s, WS: s.WS * k, WL: s.WL * k, S1: s.S1 * k }, o);
      // never wider than its picture
      w.s.zoom = Math.min(1.1, (1.1 * part(u) * wings(s, o).q) / w.q);
      return { k: w.k, s: w.s };
    },
  },
  {
    // the load is the heat, and what carries it is the skin: how much warmer than the air it gets, of the 20 degrees it has
    id: 'burn',
    n: 'heat',
    count: `${R.length} mammals at rest ≈`,
    ticks: [
      [block(0.01), '10 g'],
      [block(1), '1 kg'],
    ],
    ...set(R.length, i => [block(R[i].M), R[i].B / (SKIN * AIR8 * R[i].M ** (2 / 3)) / ROOM]),
    s: i => R[i],
    is: (i, z) => heavy(R[i].M * z ** 3),
    ends: 'is too hot',
    over: 'it is too hot to live',
    pay: c => `fire ${more(c)} slower`,
    most: () => 1e4,
    known: i => R[i].id === 'mus-musculus', // the best known
    // fire grows as weight^b, skin as weight^⅔: a real one z times longer burns z^(3 − 3 b) times less in each gram than a copy
    back: [['a slower fire', 3 - 1.5 * (FITS.mammals.kin[0] + FITS.mammals.kin[1])]],
    sure: FITS.mammals.kin.map(b => 3 - 3 * b).reverse(),
    draw(i, u, over) {
      const o = look(R[i], R[i].M, { seed: 7 });
      // too hot, it lies down flat with its legs out
      if (over && o.k === 'walk') o.s.P = [o.s.P[0], o.s.P[1], 0.55 * o.s.P[2], 4 + (o.s.P[3] % 1)];
      o.s.zoom *= 0.8 + 0.35 * part(u);
      return { k: o.k, s: o.s };
    },
  },
];
for (const g of GROUPS) {
  // the part of the climb that real ones take back: strength grows as width², and a copy's width grows as its size
  // KIN: how width grows with size, by the two usual ways to fit a line, with relatives counted as relatives (data/make/kin.py)
  const fit = KIN[g.id]?.fit;
  if (fit) {
    g.back = g.back.map(([n, v, short = n]) => ({ n, short, v: v ?? fit[0] + fit[1] - 2 }));
    // how sure we are: where each way lands on its own or, for the legs, where the 12 animals behind their rule allow it to be
    const own = fit[0] + fit[1] - 2;
    g.span = g.rule ? KIN[g.rule]?.sure.map(b => 3 * b + own) : fit.map(b => 2 * b - 2);
  } else {
    g.back = g.back.map(([n, v]) => ({ n, short: n, v }));
    g.span = g.sure;
  }
  // the middle one among real lives of about this size; past the biggest, there is none
  const I = [...g.X.keys()].sort((a, b) => g.X[a] - g.X[b]),
    X = I.map(i => g.X[i]);
  g.max = X.at(-1);
  g.real = x => {
    x = Math.min(x, g.max);
    let a = 0,
      b = X.length;
    while (a < b) {
      const m = (a + b) >> 1;
      if (X[m] < x) a = m + 1;
      else b = m;
    }
    let p = a,
      q = a;
    while (p > 0 && (X[p - 1] > x / 1.2 || a - p < 4)) p--;
    while (q < X.length && (X[q] < x * 1.2 || q - a < 4)) q++;
    return middleOf(I.slice(p, q).map(i => g.U[i]));
  };
}
// the one to start with, by rule: nearest to the middle of those known best, with a common name
export const middle = g => {
  const I = [...g.X.keys()].filter(i => !g.known || g.known(i)),
    a = lg(middleOf(I.map(i => g.X[i]))),
    b = lg(middleOf(I.map(i => g.U[i])));
  let k = 0,
    m = 1e9;
  for (const i of I) {
    const s = g.s(i),
      d = Math.hypot(lg(g.X[i]) - a, lg(g.U[i]) - b);
    if (d < m && s.c !== s.n) {
      m = d;
      k = i;
    }
  }
  return k;
};
