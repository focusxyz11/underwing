// Working drawings for the laws with thousands of lives: a trunk that stands, a leg that carries, a wing that lifts.
import { Sheet, page, say, hv, cl, rect } from './kit.js';
import { ring } from './frame.js';
import { rod } from './wide.js';
const G0 = 9.81;
export const long = m =>
  m >= 1 ? +m.toPrecision(3) + ' m' : m >= 0.01 ? +(m * 100).toPrecision(2) + ' cm' : +(m * 1000).toPrecision(2) + ' mm';
// this one among all the others, on one line from nothing to the limit
export const among = (C, i, v, p, w, h, o) => {
  const g = page(w, h),
    a = 46,
    b = w - 60,
    y = h * 0.52,
    X = q => a + cl(o.at(q), 0, 1.06) * (b - a),
    L = C.among || [];
  const st = Math.max(1, Math.ceil(L.length / 1400));
  let d = '';
  for (let q = 0; q < L.length; q += st) d += `M${X(L[q]).toFixed(1)} ${(y - 26 - ((q * 0.618) % 1) * h * 0.3).toFixed(1)}h1.6`;
  g.o += `<path class="ob" style="stroke-width:1.8" d="${d}"/>`;
  g.hatch(rect(b, h - y, 46, h * 0.36), 45, 7).line([b, h - y - 10], [b, h - y + h * 0.36], 'ob out');
  g.line([a, h - y], [b, h - y], 'di');
  for (const [q, t] of o.marks) g.line([X(q), h - y], [X(q), h - y - 7], 'di').note(X(q), y + 24, t);
  const x = X(v[i]),
    low = y + Math.max(62, h * 0.22);
  g.line([x, h - y + h * 0.3], [x, h - low + 14], 'ob out').dot(x, h - y);
  g.label(cl(x, 60, w - 70), low + 6, say(C, i, v, p), 'out');
  g.note(b + 46, y + 46, o.end, 'end');
  if (L.length) g.note(a, 18, o.who, 'start');
  g.label(w * 0.5, h - 16, (o.pre || '') + hv(C, o.k, p), 'hot', o.k);
  return g;
};
// one and its copy, each part as many times larger, at one scale
export const copies = (C, i, v, p, w, h, o) => {
  const n = cl(isFinite(v[i]) ? v[i] : 1, 0.02, 1e4),
    H = o.h,
    W = o.w,
    m = Math.max(1, n),
    g = new Sheet(
      w,
      h,
      [
        [-W * 0.55, 0],
        [W * 0.9 + W * n * 1.15, H * m],
      ],
      [110, 24, 130, 34],
    );
  if (o.ground) g.ground(-W * 0.55, W * 0.9 + W * n * 1.15);
  o.draw(g, 0, 1, 'ob');
  o.draw(g, W * 0.9 + W * n * 0.6, n, 'gh');
  g.label(Math.max(50, g.X(-W / 2) - 52), h - 52, o.size(1), 'hot', o.k);
  g.note(Math.max(50, g.X(-W / 2) - 52), h - 26, 'now');
  g.label(w - 66, h * 0.4, say(C, i, v, p).replace(' its size', ''), 'out');
  // a line has a width of its own: what is thinner is drawn thicker, and says so
  const thin = (o.thin * Math.min(1, n) * g.s) / 1.6;
  if (thin < 0.9) g.note(Math.max(50, g.X(-W / 2) - 52), h - 74, 'drawn ' + +(1 / thin).toPrecision(2) + '× thicker');
  g.note(w - 66, h * 0.4 + 28, o.size(n)).note(w - 66, h * 0.4 + 48, o.then);
  return g;
};
const treeAt = (D, H) => (g, x, n, c) => {
  const r = Math.max((D * n) / 2, 0.8 / g.s),
    T = H * n,
    P = [
      [x - r, 0],
      [x - r * 0.3, T],
      [x + r * 0.3, T],
      [x + r, 0],
    ];
  if (c === 'ob' && r * g.s > 3) g.hatch(P, 45, 5);
  g.path(P, c, true);
  for (let q = 0; q < 9; q++) {
    const y = T * (0.42 + q * 0.06),
      l = T * 0.16 * (1 - q * 0.07),
      s = q % 2 ? 1 : -1;
    if (T * g.s > 14)
      g.path(
        [
          [x, y],
          [x + s * l * 0.6, y + l * 0.2],
          [x + s * l, y + l * 0.5],
        ],
        c,
      );
  }
};
// a post of this stuff, one kilometre tall: how much its own weight shortens it. k: the handle on it
export const squeeze = (C, i, v, p, w, h, k0) => {
  const H = 1000,
    s = H ** 2 / (2 * v[i]),
    k = 10 ** Math.max(0, Math.floor(Math.log10(260 / s))),
    d = Math.min(420, s * k),
    g = new Sheet(
      w,
      h,
      [
        [-260, 0],
        [260, H],
      ],
      [90, 22, 90, 26],
    );
  g.ground(-260, 260)
    .box(-34, 0, 68, H, 'gh')
    .box(-36, 0, 72, H - d, 'ob', 45, 7);
  g.dim([-34, 0], [-34, H], -34, '1 km', '', { flat: 1, dx: -28 });
  g.dim([36, H], [36, H - d], -26, long(s), 'out', { flat: 1, dx: 52 });
  g.label(g.X(150) + 60, h * 0.62, hv(C, k0, p), 'hot', k0);
  g.note(g.X(150) + 60, h * 0.62 + 28, 'its own weight squeezes it');
  if (k > 1) g.note(w - 10, h - 8, 'squeeze drawn ' + k + ' times larger', 'end');
  return g;
};
export const tree = {
  wood: (C, i, v, p, w, h) => rod(C, i, v, p, w, h, 'E'),
  foot: (C, i, v, p, w, h) => squeeze(C, i, v, p, w, h, 'ro'),
  could(C, i, v, p, w, h) {
    const H = v[i],
      m = Math.max(H, p.Ht),
      g = new Sheet(
        w,
        h,
        [
          [-m * 0.6, 0],
          [m * 0.7, m],
        ],
        [90, 22, 70, 44],
      );
    g.ground(-m * 0.6, m * 0.7);
    treeAt(p.Dw, H)(g, 0, 1, 'gh');
    treeAt(p.Dw, p.Ht)(g, 0, 1, 'ob');
    g.dim([-m * 0.24, 0], [-m * 0.24, H], 0, say(C, i, v, p), 'out', { flat: 1, dx: -20 });
    g.dim([m * 0.24, 0], [m * 0.24, p.Ht], 0, long(p.Ht) + ' now', '', { flat: 1, dx: 24 });
    g.label(g.X(0), h - 14, hv(C, 'Dw', p) + ' wide', 'hot', 'Dw');
    if (m > 2.2) g.person(m * 0.55, 0);
    return g;
  },
  share: (C, i, v, p, w, h) =>
    among(C, i, v, p, w, h, {
      k: 'Ht',
      pre: 'stands ',
      at: q => q / 100,
      marks: [
        [0, '0%'],
        [50, '50%'],
      ],
      end: 'here it bends over',
      who: 'each mark: one plant that was measured',
    }),
  grown: (C, i, v, p, w, h) =>
    copies(C, i, v, p, w, h, {
      h: p.Ht,
      w: p.Ht * 0.36,
      k: 'Ht',
      ground: 1,
      draw: treeAt(p.Dw, p.Ht),
      thin: p.Dw,
      size: n => long(p.Ht * n),
      then: 'and it falls',
    }),
};
// a weight, as a cube of water beside something known
const heavy = (C, i, v, p, w, h) => {
  const a = Math.cbrt(p.Ms / 1000),
    [R, t] = a > 0.14 ? [1.7, 'a person'] : a > 0.03 ? [0.1, '10 cm'] : [0.01, '1 cm'],
    m = Math.max(a, R),
    g = new Sheet(
      w,
      h,
      [
        [0, 0],
        [a * 1.4 + m * 0.7, m * 1.12],
      ],
      [90, 26, 110, 26],
    ),
    e = a * 0.3,
    W = a * 1.4 + m * 0.7;
  g.ground(-0.1 * W, W * 1.08);
  g.box(0, 0, a, a, 'ob', 45, 8)
    .path([
      [0, a],
      [e, a + e * 0.6],
      [a + e, a + e * 0.6],
      [a, a],
    ])
    .path([
      [a + e, a + e * 0.6],
      [a + e, e * 0.6],
      [a, 0],
    ]);
  if (R > 1) g.person(W - m * 0.12, 0).note(g.X(W - m * 0.12), h - 6, t);
  else g.dim([W - m * 0.12, 0], [W - m * 0.12, R], 0, t, '', { flat: 1 });
  g.label(g.X(a / 2), cl(g.Y(a / 2), 14, h - 34), hv(C, 'Ms', p), 'hot', 'Ms');
  g.note(g.X(a / 2), h - 6, 'as much water');
  return g;
};
export const animal = {
  self: heavy,
  limb(C, i, v, p, w, h) {
    const n = Math.max(1, Math.round(p.lg)),
      g = page(w, h),
      W = Math.min(w * 0.6, 60 + n * 74),
      x = (w - W) / 2 - w * 0.04,
      y = h * 0.52;
    g.ground(x - 30, x + W + 30, 40).box(x, y, W, h * 0.26, 'ob', 45, 9);
    for (let q = 0; q < n; q++) {
      const c = x + ((q + 0.5) * W) / n;
      g.box(c - 8, 40, 16, y - 40, 'ob', 45, 5).arrow([c + 20, 40], [c + 20, y - 6], 'out');
    }
    g.label(x + W / 2, h * 0.35, C.d[0][2](v[0], p), '');
    g.label(cl(x + W + 66, 0, w - 56), h - y * 0.62, say(C, i, v, p), 'out');
    g.note(cl(x + W + 66, 0, w - 56), h - y * 0.62 + 28, 'on each leg');
    g.label(x + W / 2, h - 14, n + (n === 1 ? ' leg' : ' legs'), 'hot', 'lg');
    return g;
  },
  // the thigh bone, cut across
  cut(C, i, v, p, w, h) {
    const D = p.Dw,
      g = new Sheet(
        w,
        h,
        [
          [-D / 2, -D / 2],
          [D / 2, D / 2],
        ],
        [90, 16, 150, 50],
      );
    ring(g, 0, 0, D / 2, p.kv, 'ob', 6);
    g.dim([-D / 2, -D / 2], [D / 2, -D / 2], 20, hv(C, 'Dw', p), 'hot', { k: 'Dw' });
    g.label(g.X(0), g.Y(0), hv(C, 'kv', p) + ' hollow', 'hot', 'kv');
    const kg = v[i] / 1e6 / G0;
    g.label(g.X(D / 2) + 90, h * 0.36, say(C, i, v, p), 'out');
    g.note(g.X(D / 2) + 90, h * 0.36 + 28, (kg < 1 ? +(kg * 1000).toPrecision(2) + ' g' : +kg.toPrecision(2) + ' kg') + ' on each mm²');
    return g;
  },
  share: (C, i, v, p, w, h) =>
    among(C, i, v, p, w, h, {
      k: 'st',
      pre: 'bone bears ',
      at: q => (Math.log10(Math.max(q, 1e-3) / 100) + 4) / 4,
      marks: [
        [0.01, '0.01%'],
        [0.1, '0.1%'],
        [1, '1%'],
        [10, '10%'],
      ],
      end: 'here it breaks',
      who: 'each mark: one kind of living animal, standing still',
    }),
  grown: (C, i, v, p, w, h) => {
    const D = p.Dw,
      H = D * 9;
    return copies(C, i, v, p, w, h, {
      h: H,
      w: D * 2,
      k: 'Dw',
      ground: 1,
      thin: D,
      draw: (g, x, n, c) => {
        const r = Math.max((D * n) / 2, 0.8 / g.s),
          T = H * n,
          P = [
            [x - r * 1.7, 0],
            [x - r, T * 0.12],
            [x - r, T * 0.86],
            [x - r * 1.8, T],
            [x + r * 1.8, T],
            [x + r, T * 0.86],
            [x + r, T * 0.12],
            [x + r * 1.7, 0],
          ];
        if (c === 'ob' && r * g.s > 3) g.hatch(P, 45, 5);
        g.path(P, c, true);
      },
      size: n => long(D * n) + (n === 1 ? '' : ' thick'),
      then: 'and it is crushed',
    });
  },
};
// the wing as the law counts it: two round tips, and what lies between them
const wingAt =
  p =>
  (g, x, n, c, y = 0) => {
    const L = Math.min(p.L, p.b / 2) * n,
      b = p.b * n,
      k = p.c * n,
      P = [];
    for (let q = 0; q <= 20; q++)
      P.push([x + b / 2 - L + L * Math.sin((q / 20) * Math.PI), y + k / 2 - (k / 2) * (1 - Math.cos((q / 20) * Math.PI))]);
    for (let q = 0; q <= 20; q++)
      P.push([x - b / 2 + L - L * Math.sin((q / 20) * Math.PI), y - k / 2 + (k / 2) * (1 - Math.cos((q / 20) * Math.PI))]);
    if (c === 'ob' && k * g.s > 5) g.hatch(P, 45, 7);
    return g.path(P, c, true);
  };
export const bird = {
  self: heavy,
  wing(C, i, v, p, w, h) {
    const b = p.b,
      c = p.c,
      g = new Sheet(
        w,
        h,
        [
          [-b / 2, -c],
          [b / 2, c],
        ],
        [30, 40, 30, 50],
      );
    wingAt(p)(g, 0, 1, 'ob').line([0, -c * 0.9], [0, c * 0.9], 'ce');
    g.dim([-b / 2, -c / 2], [b / 2, -c / 2], 30, hv(C, 'b', p), 'hot', { k: 'b' });
    const x = b / 2 - Math.min(p.L, b / 2);
    g.dim([x, -c / 2], [x, c / 2], 0, hv(C, 'c', p), 'hot', { k: 'c', flat: 1, dx: 46 });
    g.label(w / 2, 18, say(C, i, v, p) + ' on each m²', 'out');
    g.note(w / 2, h - 8, C.area ? '' : 'from above, wings spread');
    return g;
  },
  slow: (C, i, v, p, w, h) =>
    among(C, i, v, p, w, h, {
      k: 'cl',
      pre: 'lift ',
      at: q => q / 15,
      marks: [
        [0, '0'],
        [5, '5 m/s'],
        [10, '10 m/s'],
      ],
      end: '15 m/s: no bird that flies needs more',
      who: 'each mark: another kind of bird that flies',
    }),
  grown: (C, i, v, p, w, h) =>
    copies(C, i, v, p, w, h, {
      h: p.b * 0.5,
      w: p.b,
      k: 'b',
      draw: (g, x, n, c) => wingAt(p)(g, x, n, c, (p.c * n) / 2),
      size: n => long(p.b * n),
      then: 'and it cannot fly',
    }),
};
