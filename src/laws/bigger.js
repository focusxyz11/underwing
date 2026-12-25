// One question for every law with thousands of lives: what happens when it gets bigger?
// size: how long it is, in metres. use: the share of its limit that it needs. A plain copy, z times bigger, needs z times more of it.
import { SP, PT, LIM, len } from './trees.js';
import { AN, kg } from './bones.js';
import { BD, VFLY, wings } from './birds.js';
const lg = Math.log10,
  heavy = M =>
    M >= 1e9 ? +(M / 1e9).toPrecision(2) + ' million t' : M >= 1e6 ? (+(M / 1e3).toPrecision(3)).toLocaleString('en-US') + ' t' : kg(M),
  block = M => Math.cbrt(M / 1000); // the side of a cube of water that weighs as much
export const SAFE = 10 ** 1.5; // times wider, to be as safe at ten times the size
const set = (n, f) => {
  const X = new Float64Array(n),
    U = new Float64Array(n);
  for (let i = 0; i < n; i++) [X[i], U[i]] = f(i);
  return { X, U };
};
const T = [...Array(PT.length / 3).keys()].filter(i => !SP[PT[i * 3 + 2]].cl),
  A = AN.filter(s => !s.dn),
  B = BD.filter(s => !s.no);
// the size of a drawing against its limit: the tree's height, the stone's side, the bird's length
const part = u => Math.cbrt(Math.min(u, 1));
export const GROUPS = [
  {
    id: 'tree',
    n: 'trees',
    count: `${T.length.toLocaleString('en-US')} trees and seedlings`,
    ...set(T.length, i => [PT[T[i] * 3 + 1], (PT[T[i] * 3 + 1] / LIM(PT[T[i] * 3])) ** 3]),
    s: i => SP[PT[T[i] * 3 + 2]],
    is: (i, z) => len(PT[T[i] * 3 + 1] * z) + ' tall',
    ends: 'falls',
    known: i => PT[T[i] * 3 + 1] > 5, // a grown one
    // one plant for each kind, the tallest
    wide: SP.filter(s => !s.cl).map(s => [s.H, s.D]),
    draw(i, u, over) {
      const s = SP[PT[T[i] * 3 + 2]],
        D = PT[T[i] * 3],
        H = PT[T[i] * 3 + 1];
      return {
        k: 'stand',
        s: {
          P: [H < 1.5 && s.F < 2 ? 3 : s.F, D / H, (s.cw || 0.4 * s.H) / s.H, s.hc ? s.hc / s.H : 0.4],
          Q: [over ? 0.62 : 0, 5.6 * part(u), 0, 5.6],
          zoom: 1.14,
          seed: s.seed,
        },
      };
    },
  },
  {
    id: 'animal',
    n: 'animals',
    count: `${A.length} living animals`,
    ...set(A.length, i => [block(A[i].M), A[i].f]),
    s: i => A[i],
    is: (i, z) => heavy(A[i].M * z ** 3),
    ends: 'crushed',
    wide: A.map(s => [block(s.M), s.D]),
    draw: (i, u, over) => ({
      k: 'bone2',
      s: { P: [A[i].F, (A[i].D * 1000) / A[i].Lf, 0, 0], Q: [1, (1.6 * part(u) - 0.55) / 1.05, over ? 1 : 0, 0], zoom: 1.1 },
    }),
  },
  {
    id: 'bird',
    n: 'birds',
    count: `${B.length.toLocaleString('en-US')} birds that fly`,
    ...set(B.length, i => [block(B[i].M), (B[i].v / VFLY) ** 2]),
    s: i => B[i],
    is: (i, z) => heavy(B[i].M * z ** 3),
    ends: 'drops',
    // only those whose span was measured, with nothing filled in
    wide: B.filter(s => s.src === 0 && !s.inf).map(s => [block(s.M), Math.sqrt(s.S)]),
    draw: (i, u, over) => wings(B[i], { zoom: 1.1 * part(u), pitch: over ? 0.75 : 0, lift: over ? 0.55 : 0.14, cam: [-0.95, 0.5, 11] }),
    known: i => B[i].src === 0, // its span was measured
  },
];
// how many times wider it is, when it is ten times bigger: the middle of the two usual ways to fit a line
export const fits = L => {
  const n = L.length,
    x = L.map(a => lg(a[0])),
    y = L.map(a => lg(a[1])),
    m = v => v.reduce((a, b) => a + b, 0) / n,
    mx = m(x),
    my = m(y);
  let xx = 0,
    xy = 0,
    yy = 0;
  for (let i = 0; i < n; i++) {
    xx += (x[i] - mx) ** 2;
    yy += (y[i] - my) ** 2;
    xy += (x[i] - mx) * (y[i] - my);
  }
  return [xy / xx, Math.sqrt(yy / xx)];
};
for (const g of GROUPS) {
  g.fit = fits(g.wide);
  g.ten = 10 ** ((g.fit[0] + g.fit[1]) / 2);
}
// the one to start with, by rule: nearest to the middle of those known best, with a common name
const mid = v => Float64Array.from(v, lg).sort()[v.length >> 1];
export const middle = g => {
  const I = [...g.X.keys()].filter(i => !g.known || g.known(i)),
    a = mid(I.map(i => g.X[i])),
    b = mid(I.map(i => g.U[i]));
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
