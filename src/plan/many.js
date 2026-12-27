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

/* a fish, as the law counts it: a smooth body, so many times as long as it is thick */
const body = (E, x0 = 0, y0 = 0, k = 1) => {
  const up = [],
    n = 40;
  for (let i = 0; i <= n; i++) {
    const s = i / n,
      h = 0.5 * Math.min(1, 1.9 * Math.sqrt(s) * (1 - s) ** 0.75 * 1.12);
    up.push([x0 + E * k * s, y0 + h * k]);
  }
  return [...up, ...up.map(([x, y]) => [x, 2 * y0 - y]).reverse()];
};
// the same amount of body in every shape: this thick, and f times as long
const thick = f => Math.cbrt(1 / f);
export const fish = {
  self(C, i, v, p, w, h) {
    const E = p.E,
      r = p.r,
      gapx = Math.max(E * 0.12, 0.5),
      g = new Sheet(
        w,
        h,
        [
          [0, -0.5],
          [E + gapx + r, 0.5],
        ],
        [64, 40, 40, 58],
      ),
      B = body(E);
    g.hatch(B, 45, 8)
      .path(B, 'ob', true)
      .line([-0.04 * E, 0], [E * 1.04, 0], 'ce');
    g.dim([0, -0.5], [E, -0.5], 24, hv(C, 'E', p), 'hot', { k: 'E' });
    g.dim([0, -0.5], [0, 0.5], -20, '1×', '', { flat: 1, dx: -12 });
    const x = E + gapx + r / 2,
      O = Array.from({ length: 40 }, (_, q) => [x + (r / 2) * Math.cos((q / 20) * Math.PI), 0.5 * Math.sin((q / 20) * Math.PI)]);
    g.hatch(O, 45, 8).path(O, 'ob', true);
    g.label(cl(g.X(x), 40, w - 46), h - 14, hv(C, 'r', p) + ' wide', 'hot', 'r');
    g.note(cl(g.X(x), 40, w - 46), 16, 'cut across');
    g.label(g.X(E / 2), 18, say(C, i, v, p), 'out');
    return g;
  },
  // the skin of this shape and of the best, rolled out: the same body in both
  skin(C, i, v, p, w, h) {
    const f = v[0],
      F = 4.812,
      a = thick(f),
      b = thick(F),
      m = Math.max(a * f, b * F),
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [m, m * 0.37 + a],
        ],
        [96, 22, 96, 20],
      ),
      top = m * 0.37 + a / 2,
      low = m * 0.16;
    g.hatch(body(f, 0, top, a), 45, 8).path(body(f, 0, top, a), 'ob', true);
    g.path(body(F, 0, low, b), 'gh', true);
    const bar = (y, s, c, t, d) => {
      g.box(0, y, (m * s) / 1.6 / Math.max(1, v[1] / 160), m * 0.045, c, c === 'ob' ? 45 : null, 6);
      g.label(w - 52, g.Y(y + m * 0.022), t, d);
    };
    bar(m * 0.29, v[1] / 100, 'ob', Math.round(v[1]) + '%', 'out');
    bar(0, 1, 'gh', '100%', '');
    g.note(w - 52, g.Y(m * 0.29) + 26, 'its skin').note(w - 52, g.Y(0) - 26, 'the best');
    g.label(g.X(0) + 70, g.Y(top + a / 2) - 12 < 14 ? 14 : g.Y(top + a / 2) - 12, hv(C, 'E', p) + ' long', 'hot', 'E');
    return g;
  },
  wake(C, i, v, p, w, h) {
    const f = v[0],
      k = Math.min(2.2, 0.25 + v[2] / 40),
      g = new Sheet(
        w,
        h,
        [
          [-0.35 * f, -0.75],
          [f * 1.1 + 2.6, 0.75],
        ],
        [20, 34, 20, 40],
      ),
      B = body(f);
    for (const y of [-0.66, -0.42, 0.42, 0.66])
      g.path(
        Array.from({ length: 40 }, (_, q) => {
          const x = -0.35 * f + (q / 39) * (f * 1.1 + 0.35 * f),
            s = cl(x / f, 0, 1);
          return [x, y + Math.sign(y) * 0.28 * Math.sin(Math.PI * s) * (0.7 - Math.abs(y) * 0.6)];
        }),
        'th',
      );
    g.hatch(B, 45, 8).path(B, 'ob', true);
    // eddies, as large as what they cost
    for (let q = 0; q < 3; q++) {
      const R = 0.085 * (1 + q * 0.55) * Math.sqrt(k),
        x = f * 1.04 + 0.22 + q * 0.62,
        y = (q % 2 ? -1 : 1) * 0.13;
      g.path(
        Array.from({ length: 46 }, (_, n) => {
          const a = (n / 45) * Math.PI * 4.2 * (q % 2 ? -1 : 1),
            r = R * (1 - n / 52);
          return [x + r * Math.cos(a), y + r * Math.sin(a)];
        }),
        'th out',
      );
    }
    g.label(cl(g.X(f * 1.1 + 1.3), 60, w - 74), 18, say(C, i, v, p) + ' more', 'out');
    g.note(cl(g.X(f * 1.1 + 1.3), 60, w - 74), h - 10, 'the wake pulls');
    g.label(g.X(f / 2), h - 14, hv(C, 'E', p), 'hot', 'E');
    return g;
  },
  // the valley: what every shape costs, and where all the others stand in it
  extra(C, i, v, p, w, h) {
    const g = page(w, h),
      a = 54,
      b = w - 30,
      X = f => a + cl(Math.log(f) / Math.log(26), 0, 1.03) * (b - a),
      Y = c => 58 + (Math.min(c - 100, 100) / 100) * (h - 100),
      at = f => (100 * Math.cbrt(f) * (1 + 1.5 / f ** 1.5 + 7 / f ** 3)) / 2.03424,
      P = [];
    for (let q = 0; q <= 90; q++) {
      const f = 26 ** (q / 90),
        c = at(f);
      if (c <= 200) P.push([X(f), Y(c)]);
    }
    const L = C.among || [],
      st = Math.max(1, Math.ceil(L.length / 1200));
    let d = '';
    for (let q = 0; q < L.length; q += st) d += `M${X(L[q]).toFixed(1)} ${(h - Y(at(L[q])) - 4 - ((q * 0.618) % 1) * 26).toFixed(1)}v1.8`;
    g.o += `<path class="ob" style="stroke-width:1.6" d="${d}"/>`;
    g.path(P, 'ob').line([a, 58], [b, 58], 'di');
    for (const f of [1, 2, 5, 10, 20]) g.line([X(f), 58], [X(f), 51], 'di').note(X(f), h - 36, f + '×');
    for (const c of [50, 100]) g.note(a - 8, h - Y(100 + c) + 5, '+' + c + '%', 'end').line([a, Y(100 + c)], [a + 8, Y(100 + c)], 'di');
    const x = X(v[0]),
      y = Y(Math.min(v[3], 200));
    g.line([x, 58], [x, y], 'ob out').dot(x, y);
    g.label(cl(x, 90, w - 100), cl(h - y - 26, 14, h - 90), say(C, i, v, p), 'out');
    if (L.length) g.note(b, 16, 'each mark: another kind of fish', 'end');
    g.label(cl(x, 60, w - 70), h - 13, hv(C, 'E', p), 'hot', 'E');
    return g;
  },
};
/* a rod with round ends, and the way to its middle */
const pill = (w, l, x = 0, y = 0) => {
    const r = w / 2,
      e = Math.max(0, l / 2 - r),
      P = [];
    for (let q = 0; q <= 24; q++) P.push([x + e + r * Math.sin((q / 24) * Math.PI), y + r * Math.cos((q / 24) * Math.PI)]);
    for (let q = 0; q <= 24; q++) P.push([x - e - r * Math.sin((q / 24) * Math.PI), y - r * Math.cos((q / 24) * Math.PI)]);
    return P;
  },
  disc = (R, x = 0, y = 0) => pill(2 * R, 2 * R, x, y),
  tiny = m =>
    m >= 0.0995
      ? long(m)
      : m >= 0.995e-2
        ? +(m * 100).toPrecision(2) + ' cm'
        : m >= 0.995e-3
          ? +(m * 1e3).toPrecision(3) + ' mm'
          : m >= 0.995e-6
            ? +(m * 1e6).toPrecision(3) + ' µm'
            : Math.round(m * 1e9) + ' nm',
  KNOWN = [
    [1e-7, 'a virus'],
    [1e-6, '1 µm'],
    [7e-5, 'a hair'],
    [1e-3, '1 mm'],
    [1e-2, '1 cm'],
    [0.1, '10 cm'],
  ];
export const small = {
  self(C, i, v, p, w, h) {
    const s = C.small,
      l = Math.max(p.w, (s.l * p.w) / s.w),
      [R, t] = KNOWN.reduce((a, b) => (Math.abs(Math.log(b[0] / l / 0.45)) < Math.abs(Math.log(a[0] / l / 0.45)) ? b : a)),
      q = Math.min(R, l * 1.6),
      g = new Sheet(
        w,
        h,
        [
          [-l / 2, -p.w / 2],
          [l / 2 + l * 0.18 + q, Math.max(p.w / 2, -p.w / 2 + q)],
        ],
        [84, 30, 40, 52],
      ),
      P = pill(p.w, l);
    g.hatch(P, 45, 8)
      .path(P, 'ob', true)
      .line([-l * 0.55, 0], [l * 0.55, 0], 'ce');
    g.dim([-l / 2, -p.w / 2], [l / 2, -p.w / 2], 24, tiny(l), '');
    g.dim([-l / 2, -p.w / 2], [-l / 2, p.w / 2], -22, hv(C, 'w', p), 'hot', { k: 'w', flat: 1, dx: -14 });
    const x = l / 2 + l * 0.18;
    g.dim([x, -p.w / 2], [x + q, -p.w / 2], 0, t, '', {});
    return g;
  },
  soak(C, i, v, p, w, h) {
    const R = p.w / 2,
      g = new Sheet(
        w,
        h,
        [
          [-R, -R],
          [R, R],
        ],
        [110, 16, 170, 34],
      ),
      P = disc(R);
    g.hatch(P, 45, 11)
      .path(P, 'ob', true)
      .line([-R * 1.12, 0], [R * 1.12, 0], 'ce')
      .line([0, -R * 1.12], [0, R * 1.12], 'ce');
    // one way in, taken at random and always the same: small steps, that end in the middle
    let a = 7,
      x = 0,
      y = 0;
    const rnd = () => ((a = (a * 16807) % 2147483647) / 2147483647) * 2 - 1,
      W = [[0, 0]];
    while (Math.hypot(x, y) < R && W.length < 900) {
      x += rnd() * R * 0.13;
      y += rnd() * R * 0.13;
      W.push([x, y]);
    }
    g.path(W, 'th out');
    g.dim([-R, 0], [0, 0], 0, tiny(R), 'hot', { k: 'w' });
    g.label(g.X(R) + 84, h * 0.32, say(C, i, v, p).replace(' ≈', '') + ' ≈', 'out');
    g.note(g.X(R) + 84, h * 0.32 + 28, 'at random');
    g.label(g.X(R) + 84, h * 0.7, size1(p.D), 'hot', 'D');
    g.note(g.X(R) + 84, h * 0.7 + 28, 'as fast as in water');
    return g;
  },
  // how much air is left, from the skin to the middle and out again
  used(C, i, v, p, w, h) {
    const g = page(w, h),
      R = Math.min(h * 0.36, w * 0.17),
      cx = w * 0.2,
      cy = h * 0.52,
      u = v[2] / 100,
      a = w * 0.44,
      b = w - 96,
      Y = q => 46 + q * (h - 96);
    for (let q = 6; q >= 1; q--) {
      const r = (R * q) / 6,
        left = Math.max(0, 1 - u * (1 - (q / 6) ** 2));
      if (left > 0.02) g.hatch(disc(r, cx, cy), 45, cl(3.4 / Math.max(0.12, left), 3.6, 26));
    }
    g.path(disc(R, cx, cy), 'ob', true).note(cx, h - 10, 'closer lines: more air');
    const L = [];
    for (let q = 0; q <= 60; q++) {
      const s = q / 30 - 1;
      L.push([a + ((s + 1) / 2) * (b - a), Y(Math.max(0, 1 - u * (1 - s * s)))]);
    }
    g.line([a, Y(0)], [b, Y(0)], 'di')
      .line([a, Y(1)], [b, Y(1)], 'gh')
      .path(L, 'ob');
    const m = (a + b) / 2,
      mid = Y(Math.max(0, 1 - u));
    g.line([m, Y(1)], [m, mid], 'ob out').dot(m, mid);
    g.label(cl(m, a + 60, b - 40), cl(h - (Y(1) + mid) / 2, 40, h - 70), say(C, i, v, p) + '', 'out');
    g.note(a, h - Y(0) + 20, 'skin', 'start')
      .note(m, h - Y(0) + 20, 'middle')
      .note(b, h - Y(0) + 20, 'skin', 'end');
    g.label(b + 48, h - Y(1), size1(p.C), 'hot', 'C').note(b + 48, h - Y(1) + 26, 'air outside');
    g.label(b + 48, h * 0.62, hv(C, 'm', p), 'hot', 'm').note(b + 48, h * 0.62 + 26, 'empties it');
    return g;
  },
  grown: (C, i, v, p, w, h) =>
    copies(C, i, v, p, w, h, {
      h: p.w,
      w: p.w,
      k: 'w',
      draw: (g, x, n, c) => {
        const R = Math.max((p.w * n) / 2, 1.2 / g.s),
          P = disc(R, x, (p.w * n) / 2);
        if (c === 'ob' && R * g.s > 6) g.hatch(P, 45, 6);
        g.path(P, c, true);
      },
      size: n => tiny(p.w * n),
      then: 'no air in its middle',
    }),
};
const size1 = x => (x < 0.0995 ? +(x * 100).toPrecision(2) : Math.round(x * 100)) + '%';
