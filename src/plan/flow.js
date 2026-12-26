// Working drawings of what flows: charge, blood, sap, and water shaken out of fur.
import { Sheet, page, rad, say, hv, at0, cl, rect, oval } from './kit.js';
export const cells = {
  ions(C, i, v, p, w, h) {
    const n = Math.round(p.Ka),
      g = page(w, h),
      x = w * 0.62,
      c = 14,
      put = (x0, W, m, f) => {
        const cols = Math.max(1, Math.round(Math.sqrt((m * W) / (h - 60)))),
          rows = Math.ceil(m / cols);
        for (let q = 0; q < m; q++) f(x0 + ((q % cols) + 0.5) * (W / cols), 26 + (Math.floor(q / cols) + 0.5) * ((h - 60) / rows));
      };
    g.box(x - 6, 16, 12, h - 40, 'ob', 45, 6);
    put(w * 0.1, w * 0.48, n, (a, b) => g.circ(a, b, Math.min(c, 60 / Math.sqrt(n) + 3)));
    put(x + 20, w * 0.22, 1, (a, b) => g.circ(a, b, Math.min(c, 60 / Math.sqrt(n) + 3)));
    g.text(w * 0.1, h - 12, 'inside the cell', 'la', 'start', 0, 0).text(x + 20, h - 12, 'outside', 'la', 'start', 0, 0);
    g.label(w * 0.45, 16, hv(C, 'Ka', p) + ' potassium', 'hot', 'Ka');
    return g;
  },
  // the voltage on a walk straight through one cell
  cell(C, i, v, p, w, h) {
    const a = 25.69 * Math.log(p.Ka) * p.ef,
      b = 25.69 * Math.log(p.Na) * p.ef,
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [0, Math.max(a + b, 60)],
        ],
        [0, 40, 0, 40],
      ),
      X = q => (q * w - g.ox) / g.s,
      T = Math.max(a + b, 60);
    for (const [q, s] of [
      [0.36, 'potassium leaks out'],
      [0.62, 'sodium rushes in'],
    ]) {
      g.box(X(q) - 5 / g.s, -14 / g.s, 10 / g.s, T + 28 / g.s, 'th', 45, 5);
      g.text(X(q), T, s, 'la', 'middle', 0, -20);
    }
    g.line([X(0.12), 0], [X(0.9), 0], 'gh');
    g.path(
      [
        [X(0.12), 0],
        [X(0.352), 0],
        [X(0.368), a],
        [X(0.612), a],
        [X(0.628), a + b],
        [X(0.86), a + b],
      ],
      'ob',
    );
    g.dim([X(0.48), 0], [X(0.48), a], 0, a.toFixed(0) + ' mV', '', { flat: 1 });
    g.dim([X(0.7), a], [X(0.7), a + b], 0, b.toFixed(0) + ' mV', '', { flat: 1 });
    g.line([X(0.628), a], [X(0.74), a], 'ex');
    g.dim([X(0.84), 0], [X(0.84), a + b], 0, say(C, i, v, p), 'out', { flat: 1, dx: 0 });
    g.label(w * 0.16, g.Y(a / 2), hv(C, 'Na', p) + ' sodium', 'hot', 'Na');
    g.text(X(0.49), 0, 'inside the cell', 'la', 'middle', 0, 22).text(X(0.12), 0, 'outside', 'la', 'start', 0, 22);
    return g;
  },
  // cells in a row, each adding its bit
  charged(C, i, v, p, w, h) {
    const g = page(w, h),
      y = h * 0.26,
      n = 11,
      a = w * 0.1,
      b = w * 0.8,
      s = (b - a) / n;
    for (let q = 0; q < n; q++) {
      if (q === 6) {
        g.text(a + (q + 0.5) * s, y, '· · ·', 'la', 'middle', 0, 2);
        continue;
      }
      g.box(a + q * s + 3, y - 22, s - 10, 44, 'ob', 45, 7);
      g.line([a + q * s + 3, y + 22], [a + q * s + 3, y - 22], 'ob');
    }
    const T = h - 40,
      B = y + 46,
      k = cl(v[i] / Math.max(v[i], C.f({ ...p, n: C.k.find(q => q.id === 'n').b })[i]), 0.02, 1),
      Y = B + (T - B) * Math.max(0.25, k);
    g.line([a, B], [b, B], 'gh').line([a, B], [b, Y]);
    for (let q = 1; q <= n; q++) g.line([a + q * s, B], [a + q * s, B + ((Y - B) * q) / n], 'th');
    g.dim([b, B], [b, Y], 20, say(C, i, v, p), 'out', { flat: 1, dx: 44 });
    g.dim([a, y - 22], [b, y - 22], 18, hv(C, 'n', p) + ' in a row', 'hot', { k: 'n' });
    g.text(a, B, v[1].toFixed(0) + ' mV more with each', 'la', 'start', 8, -((T - B) * 0.6));
    return g;
  },
  // out of one end, through the water, back in at the other
  field(C, i, v, p, w, h) {
    const g = new Sheet(
        w,
        h,
        [
          [-2.2, -1.12],
          [2.2, 1.12],
        ],
        [12, 10, 12, 10],
      ),
      a = 1;
    for (const m of [12, 34, 58, 84, 112, 138])
      for (const s of [1, -1]) {
        let x = -a + 0.08 * Math.cos((180 - m) * rad),
          y = s * 0.08 * Math.sin((180 - m) * rad);
        const P = [[x, y]];
        for (let q = 0; q < 900; q++) {
          const r1 = Math.hypot(x + a, y),
            r2 = Math.hypot(x - a, y);
          if (r2 < 0.07 || Math.abs(x) > 2.6 || Math.abs(y) > 1.6) break;
          const ex = (x + a) / r1 ** 2 - (x - a) / r2 ** 2,
            ey = y / r1 ** 2 - y / r2 ** 2,
            l = Math.hypot(ex, ey);
          x += (ex / l) * 0.02;
          y += (ey / l) * 0.02;
          if (Math.abs(x) < 2.2 && Math.abs(y) < 1.12) P.push([x, y]);
          else if (P.length > 1) {
            g.path(P.splice(0), 'th');
          }
        }
        if (P.length > 1) g.path(P, 'th');
      }
    const B = oval(0, 0, 1.06, 0.09, 60);
    g.path(B, 'fi', true).hatch(B, 45, 7).path(B, 'ob', true);
    g.text(-a, 0, '+', 'la', 'middle', -22, 6).text(a, 0, '−', 'la', 'middle', 22, 6);
    g.label(g.X(0), g.Y(0.52), say(C, i, v, p), 'out');
    g.label(g.X(0), g.Y(-0.62), 'water of ' + hv(C, 'sg', p), 'hot', 'sg');
    g.label(g.X(0), g.Y(-0.18), v[2] < 10 ? v[2].toFixed(1) + ' V' : v[2].toFixed(0) + ' V', '');
    return g;
  },
  // the field thins out with distance; the ring is where it is just enough
  reach(C, i, v, p, w, h) {
    const r = v[i],
      g = new Sheet(
        w,
        h,
        [
          [-r * 1.2, -r * 1.02],
          [r * 1.9, r * 1.02],
        ],
        [16, 10, 90, 10],
      );
    for (const q of [2, 4, 8, 16]) g.circ(0, 0, r / Math.sqrt(q), 'th');
    g.circ(0, 0, r, 'ob out').dot(0, 0);
    g.dim([0, 0], [r * Math.cos(-20 * rad), r * Math.sin(-20 * rad)], 0, say(C, i, v, p), 'out', { flat: 1, at: 0.6 });
    g.line([r * Math.cos(40 * rad), r * Math.sin(40 * rad)], [r * 1.25, r * 0.78], 'ex');
    g.label(g.X(r * 1.25) + 60, g.Y(r * 0.78), hv(C, 'E', p).replace(/ V.*/, '') + ' V/cm', 'hot', 'E');
    g.text(r * 1.25, r * 0.78, 'just enough, here', 'la', 'start', 8, 28);
    g.text(r * 1.2, -r * 0.8, 'each ring inward: twice as strong', 'la', 'start', -20, 0);
    return g;
  },
};
// a forking pipe, every branch as wide as it is
const forks = (g, x, y, a, r, L, n, keep, m) => {
  const l = L * r,
    X = x + l * Math.cos(a * rad),
    Y = y + l * Math.sin(a * rad),
    nx = -Math.sin(a * rad) * r,
    ny = Math.cos(a * rad) * r;
  g.path(
    [
      [x + nx, y + ny],
      [X + nx * 0.98, Y + ny * 0.98],
      [X - nx * 0.98, Y - ny * 0.98],
      [x - nx, y - ny],
    ],
    'pi',
    true,
  );
  if (n > 0) for (const s of [1, -1]) forks(g, X, Y, a + s * m, r * keep, L, n - 1, keep, m);
};
// how far such a tree reaches, to the right and to each side
const reachOf = (L, n, keep, m, a = 0, r = 1, x = 0, y = 0) => {
  const X = x + L * r * Math.cos(a * rad),
    Y = y + L * r * Math.sin(a * rad),
    e = [X + r, Math.abs(Y) + r];
  if (n > 0)
    for (const s of [1, -1]) {
      const q = reachOf(L, n - 1, keep, m, a + s * m, r * keep, X, Y);
      e[0] = Math.max(e[0], q[0]);
      e[1] = Math.max(e[1], q[1]);
    }
  return e;
};
const pipe = (C, i, v, p, w, h, r, L, label, k, mid) => {
  const g = new Sheet(
      w,
      h,
      [
        [0, -r],
        [L, r],
      ],
      [90, 40, 90, 40],
    ),
    t = r * 0.16;
  g.box(0, r, L, t, 'ob', 45, 6)
    .box(0, -r - t, L, t, 'ob', 45, 6)
    .line([0, 0], [L, 0], 'ce');
  g.dim([L * 0.12, -r], [L * 0.12, 0], 0, label, 'hot', { k, flat: 1, dx: 0 });
  if (mid) mid(g);
  return g;
};
export const vessels = {
  capil: (C, i, v, p, w, h) => {
    const r = p.r;
    return pipe(C, i, v, p, w, h, r, r * 5, hv(C, 'r', p), 'r', g => {
      // a red blood cell, 8 µm across, for size
      const a = 4;
      if (a < r * 3 && a > r * 0.03) {
        const P = Array.from({ length: 48 }, (_, q) => {
          const t = (q / 48) * 2 * Math.PI,
            c = Math.cos(t);
          return [
            r * 3 + 1.1 * Math.sin(t) * (0.55 + 0.9 * c * c - 0.45 * c ** 8) * Math.min(1, r / 5 + 0.4),
            a * Math.min(1, (r * 0.96) / a) * c,
          ];
        });
        g.path(P, 'gh', true).text(r * 3, 0, 'a red blood cell, for size', 'la', 'middle', 0, r * g.s + r * 0.16 * g.s + 22);
      } else
        g.text(
          r * 3,
          0,
          a > r ? 'too fine for a blood cell' : 'a blood cell here would be a dot',
          'la',
          'middle',
          0,
          r * g.s + r * 0.16 * g.s + 22,
        );
    });
  },
  // one splits into two; what the two carry together, the one carried
  fork(C, i, v, p, w, h) {
    const k = v[i] / 100,
      g = new Sheet(
        w,
        h,
        [
          [-3.2, -1.9],
          [4.4, 1.9],
        ],
        [30, 10, 100, 10],
      ),
      m = 26,
      c = Math.cos(m * rad),
      s = Math.sin(m * rad),
      L = 4.2,
      T = [
        [-3.2, 0.5],
        [0, 0.5],
        [L * c - (k / 2) * s, L * s + (k / 2) * c],
      ],
      I = [
        [L * c + (k / 2) * s, L * s - (k / 2) * c],
        [(k / 2 / s) * 1.0, 0],
        [L * c + (k / 2) * s, -(L * s - (k / 2) * c)],
      ],
      B = T.map(a => [a[0], -a[1]]).reverse(),
      P = [...T, ...I, ...B];
    g.hatch(P, 0, 9).path(T).path(I).path(B).line([-3.4, 0], [4, 0], 'ce');
    g.dim([-2.4, -0.5], [-2.4, 0.5], 0, '100%', '', { flat: 1 });
    g.dim(
      [3.2 * c - (k / 2) * s, 3.2 * s + (k / 2) * c],
      [3.2 * c + (k / 2) * s, 3.2 * s - (k / 2) * c],
      0,
      say(C, i, v, p).replace(' width', ''),
      'out',
      { flat: 1, dx: 74, dy: 0 },
    );
    g.label(g.X(-1.4), g.Y(1.3), 'branching number ' + p.n.toFixed(2), 'hot', 'n');
    return g;
  },
  self(C, i, v, p, w, h) {
    const keep = 2 ** (-1 / p.n),
      N = Math.round(p.N),
      m = Math.min(9, N),
      L = 9,
      [far, side] = reachOf(L, m, keep, 30),
      g = new Sheet(
        w,
        h,
        [
          [-1, -side],
          [far, side],
        ],
        [120, 6, 70, 6],
      );
    forks(g, 0, 0, 0, 1, L, m, keep, 30);
    g.dim([0, -1], [0, 0], -16, say(C, i, v, p).replace(' in radius', ''), 'out', { flat: 1, dx: -58 });
    g.label(74, 20, hv(C, 'N', p), 'hot', 'N');
    g.note(20, h - 12, N > 9 ? 'the first 9 are drawn' : 'all of them are drawn', 'start');
    return g;
  },
  // what each split costs, from the trunk to the finest
  speed(C, i, v, p, w, h) {
    const N = Math.round(p.N),
      Q = (p.Q * 1e-6) / 60,
      g = page(w, h),
      A = [];
    for (let q = 0; q <= N; q++) {
      const r = p.r * 1e-6 * 2 ** ((N - q) / p.n);
      A.push((8 * p.mu * 1e-3 * (Q / 2 ** q) * p.Lr * r) / (Math.PI * r ** 4));
    }
    let s = v[i] - A.reduce((a, b) => a + b, 0);
    const a = w * 0.12,
      b = w * 0.78,
      B = 44,
      T = h - 24,
      z = (b - a) / (N + 1),
      y = x => B + (x / v[i]) * (T - B);
    if (s > v[i] * 1e-6) g.box(a, B, b - a, y(s) - B, 'th', 135, 9);
    A.forEach((x, q) => {
      g.box(a + q * z, y(s), z, Math.max(0.5, y(s + x) - y(s)), z > 5 ? 'ob' : 'th', 45, 6);
      s += x;
      if (q < N) g.line([a + (q + 1) * z, y(s)], [Math.min(b, a + (q + 2) * z), y(s)], 'gh');
    });
    g.line([a, B], [b, B], 'di').dim([b, B], [b, T], 20, say(C, i, v, p), 'out', { flat: 1, dx: 46 });
    g.text(a, B, 'the trunk', 'la', 'start', 0, 20).text(b, B, 'the finest', 'la', 'end', 0, 20);
    g.label(w * 0.33, 26, hv(C, 'mu', p) + ' as thick as water', 'hot', 'mu');
    return g;
  },
  pump(C, i, v, p, w, h) {
    const P = v[3],
      s = at0(C, 'Q'),
      g = page(w, h),
      W = cl(w * 0.34 * Math.sqrt(p.Q / s), 24, w * 0.6),
      p0 = C.f(Object.fromEntries(C.k.map(q => [q.id, q.s])))[3],
      H = cl(h * 0.46 * Math.sqrt(P / p0), 16, h - 80),
      x = w * 0.22,
      y = 46;
    g.box(x, y, W, H, 'ob out', 45, 9);
    g.dim([x, y], [x + W, y], 20, hv(C, 'Q', p) + ' a minute', 'hot', { k: 'Q', flat: 1 });
    g.dim([x, y], [x, y + H], 20, C.d[3][2](P, p), '', { flat: 1, dx: -46 });
    const small = W < 120 || H < 44;
    g.label(small ? x + W + 66 : x + W / 2, h - y - (small ? 12 : H / 2), say(C, i, v, p), 'out');
    if (small) g.note(x + W + 20, h - y - 34, 'its area is the work', 'start');
    else g.text(x + W, y + H, 'its area is the work', 'la', 'start', 16, 14);
    return g;
  },
};
export const sap = {
  pores(C, i, v, p, w, h) {
    const g = page(w, h),
      R = cl(34 * Math.sqrt(p.g / at0(C, 'g')), 5, h * 0.34),
      x = w * 0.42;
    g.hatch(rect(w * 0.12, 24, w * 0.6, h - 48), 45, 9);
    for (const [a, b] of [
      [0, 0],
      [-1, 0.6],
      [1, 0.62],
      [-1, -0.6],
      [1, -0.58],
      [-1.9, 0.05],
      [1.85, 0],
    ]) {
      const X = x + a * w * 0.145,
        Y = h / 2 + b * h * 0.5;
      if (Math.abs(b) > 0.1 && R > h * 0.16) continue;
      if (Math.abs(a) > 0.1 && R > w * 0.07) continue;
      g.circ(X, Y, R, 'fi').circ(X, Y, R);
    }
    g.box(w * 0.12, 24, w * 0.6, h - 48, 'ob');
    g.dim([x, h / 2], [x + R, h / 2], 0, hv(C, 'g', p), 'hot', { k: 'g', flat: 1, dy: R < 50 ? 28 : -18 });
    g.note(w * 0.74, h * 0.45, 'the wall of', 'start').note(w * 0.74, h * 0.45 + 20, 'a leaf cell', 'start');
    return g;
  },
  // in a pore the water’s skin is a hollow half ball, and it holds up all that hangs below
  menis(C, i, v, p, w, h) {
    const g = page(w, h),
      R = cl(52 * Math.sqrt(p.g / at0(C, 'g')), 12, h * 0.4),
      x = w * 0.4,
      top = h - 26,
      W = w * 0.13,
      M = Array.from({ length: 41 }, (_, q) => [x - R * Math.cos((q / 40) * Math.PI), top - R * Math.sin((q / 40) * Math.PI)]);
    g.hatch([[x - R, 16], ...M, [x + R, 16]], 90, 9);
    g.box(x - R - W, 16, W, top - 16, 'ob', 45, 8)
      .box(x + R, 16, W, top - 16, 'ob', 45, 8)
      .path(M, 'ob out');
    for (const a of [40, 90, 140])
      g.arrow(
        [x + R * 0.98 * Math.cos(a * rad), top - R * 0.98 * Math.sin(a * rad)],
        [x + R * 0.98 * Math.cos(a * rad) * 0.62, top - R * 0.98 * Math.sin(a * rad) + 30],
        'out',
      );
    g.dim([x, top], [x + R, top], -8, hv(C, 'g', p), 'hot', { k: 'g', flat: 1, dx: R + 40, dy: 4 });
    const m = v[i] / 9810;
    g.label(w * 0.82, h * 0.4, say(C, i, v, p), 'out');
    g.text(w * 0.82, h * 0.6, 'a rope of water', 'la', 'middle', 0, 30).text(
      w * 0.82,
      h * 0.6,
      (m >= 1 ? Math.round(m).toLocaleString('en-US') : m.toFixed(2)) + ' m long',
      'la',
      'middle',
      0,
      50,
    );
    return g;
  },
  self(C, i, v, p, w, h) {
    const keep = 2 ** (-1 / p.n),
      N = Math.round(p.N),
      m = Math.min(9, N),
      L = 9,
      [far, side] = reachOf(L, m, keep, 30),
      g = new Sheet(
        w,
        h,
        [
          [-1, -side],
          [far, side],
        ],
        [110, 6, 120, 6],
      );
    forks(g, 0, 0, 0, 1, L, m, keep, 30);
    g.dim([0, -1], [0, 0], -16, hv(C, 'rt', p), 'hot', { k: 'rt', flat: 1, dx: -46 });
    g.label(74, 20, hv(C, 'N', p), 'hot', 'N');
    g.label(w - 66, h * 0.5, say(C, i, v, p), 'out');
    g.note(w - 66, h * 0.5 + 30, 'at every tip');
    return g;
  },
  // water runs fastest in the middle; every metre up costs its weight, and the rubbing
  speed(C, i, v, p, w, h) {
    const g = page(w, h),
      R = cl(52 * Math.sqrt(p.rt / at0(C, 'rt')), 16, w * 0.16),
      x = w * 0.28,
      a = 40,
      b = h - 30;
    for (const s of [-1, 1]) g.box(s < 0 ? x - R - 12 : x + R, 16, 12, h - 32, 'ob', 45, 6);
    const P = [];
    for (let q = -10; q <= 10; q++) {
      const u = 1 - (q / 10) ** 2,
        L = (b - a) * 0.62 * u * cl(Math.sqrt(p.u), 0.25, 1.5);
      P.push([x + (q / 10) * R, a + L]);
      if (q % 3 === 0 && Math.abs(q) < 10) g.arrow([x + (q / 10) * R, a], [x + (q / 10) * R, a + L], 'hot');
    }
    g.path(P);
    g.dim([x, a - 10], [x + R, a - 10], 0, hv(C, 'rt', p), 'hot', { k: 'rt', flat: 1, dx: R + 40 });
    g.label(Math.max(44, x - R - 62), h * 0.4, hv(C, 'u', p), 'hot', 'u');
    const rub = v[i] - 9810,
      X = w * 0.66,
      W = w * 0.1,
      k = (h - 76) / v[i];
    g.box(X, a, W, 9810 * k, 'ob', 45, 9).box(X, a + 9810 * k, W, Math.max(0.5, rub * k), 'ob', 135, 6);
    g.text(X, a + 4900 * k, 'its weight', 'la', 'end', -10, 5).text(X, a + 9810 * k + (rub * k) / 2, 'rubbing', 'la', 'end', -10, 5);
    g.dim([X + W, a], [X + W, a + v[i] * k], 20, say(C, i, v, p), 'out', { flat: 1, dx: 46 });
    return g;
  },
  forest(C, i, v, p, w, h) {
    const H = Math.max(2, v[i]),
      g = new Sheet(
        w,
        h,
        [
          [-H * 0.5, 0],
          [H * 0.9, Math.max(H, 20)],
        ],
        [110, 14, 60, 26],
      ),
      r = H * 0.018,
      T = [
        [-r * 1.6, 0],
        [-r, H * 0.1],
        [-r * 0.25, H * 0.94],
        [r * 0.25, H * 0.94],
        [r, H * 0.1],
        [r * 1.6, 0],
      ];
    g.ground(-H * 0.5, H * 0.9)
      .hatch(T, 45, 5)
      .path(T, 'ob', true);
    for (let q = 0; q < 15; q++) {
      const y = H * (0.4 + q * 0.038),
        l = H * 0.17 * Math.sqrt(1 - ((y / H - 0.62) / 0.4) ** 2 * 0.8) * (0.8 + 0.2 * Math.sin(q * 2.4)),
        s = q % 2 ? 1 : -1;
      g.path(
        [
          [0, y],
          [s * l * 0.6, y + l * 0.12],
          [s * l, y + l * 0.32],
        ],
        'ob',
      ).path(
        [
          [s * l * 0.55, y + l * 0.1],
          [s * l * 0.8, y - l * 0.06],
        ],
        'th',
      );
    }
    g.path(oval(0, H * 0.7, H * 0.2, H * 0.31), 'gh', true);
    g.dim([-H * 0.24, 0], [-H * 0.24, H], -14, say(C, i, v, p), 'out', { flat: 1, dx: -34 });
    g.person(H * 0.36, 0).text(H * 0.36, 0, 'a person', 'la', 'start', 14, -8);
    g.label(g.X(H * 0.55) + 30, g.Y(H * 0.8), hv(C, 'Pc', p), 'hot', 'Pc');
    g.text(H * 0.55, H * 0.8, 'and air breaks in', 'la', 'middle', 30, 28);
    return g;
  },
};
const R0 = f => Math.cbrt((3 * (f / 9.81)) / (4 * Math.PI * 1000)) * 1000; // N to mm of water ball
const clump = (g, r, H, x = 0) => {
  for (let q = -4; q <= 4; q++) {
    const e = (q / 4) * r;
    g.path(
      [
        [x + e * 1.5, H],
        [x + e * 1.02, H * 0.5],
        [x + e * 0.72, r * 0.5],
        [x + e * 0.3, 0],
      ],
      'ob',
    );
  }
};
export const shakers = {
  // a film pulls on whatever stretches it
  wet(C, i, v, p, w, h) {
    const m = (2 * p.gam * 1e-3 * 0.05) / 9.81,
      g = page(w, h),
      x = w * 0.32,
      W = w * 0.3,
      y = h * 0.5,
      T = h - 26,
      L = cl((h * 0.3 * p.gam) / 72, 12, h * 0.36);
    g.hatch(rect(x, y, W, T - y), 90, 9).path([
      [x, y - 26],
      [x, T],
      [x + W, T],
      [x + W, y - 26],
    ]);
    g.line([x - 14, y], [x + W + 14, y], 'ob');
    for (const q of [0.2, 0.5, 0.8]) g.arrow([x + W * q, y], [x + W * q, y + L], 'hot');
    g.line([x + W / 2, y], [x + W / 2, y - 34], 'th').box(x + W / 2 - 13, y - 60, 26, 26, 'ob', 45, 6);
    g.dim([x, T], [x + W, T], -8, '5 cm', '', { dy: 0 });
    g.label(x + W + 82, h - y - L / 2, hv(C, 'gam', p), 'hot', 'gam');
    g.text(x + W / 2, y - 48, 'both faces together hold ' + (m * 1000).toFixed(2) + ' g', 'la', 'start', 24, 5);
    g.text(x, (y + T) / 2, 'a skin of water', 'la', 'end', -12, 0).text(x, (y + T) / 2, 'on a wire', 'la', 'end', -12, 20);
    return g;
  },
  clump(C, i, v, p, w, h) {
    const R = R0(v[i] / 1000),
      r = p.R0,
      H = Math.max(r * 3, R * 2),
      g = new Sheet(
        w,
        h,
        [
          [-Math.max(r, R) * 2, H],
          [Math.max(r, R) * 2, -2 * R],
        ],
        [110, 14, 110, 14],
      );
    clump(g, r, H);
    g.hatch(oval(0, -R, R, R), 90, 7).circ(0, -R, R);
    g.dim([-r, H * 0.52], [r, H * 0.52], 0, (2 * r).toFixed(1) + ' mm', 'hot', { k: 'R0', flat: 1, dx: r * g.s + 60 });
    g.arrow([R * 1.35, -R * 0.4], [R * 1.35, -R * 1.9], 'out');
    g.label(g.X(R * 1.35) + 56, g.Y(-R * 1.1), say(C, i, v, p), 'out');
    g.text(-R, -R, 'the biggest drop', 'la', 'end', -12, 0).text(-R, -R, 'it can hold', 'la', 'end', -12, 20);
    g.text(-r * 1.5, H, 'wet fur', 'la', 'end', -10, 16);
    return g;
  },
  // the body end on, swinging to and fro
  beast(C, i, v, p, w, h) {
    const R = p.R,
      g = new Sheet(
        w,
        h,
        [
          [-R * 1.35, -R * 1.2],
          [R * 1.35, R * 1.45],
        ],
        [110, 10, 130, 10],
      ),
      A = p.A;
    g.hatch(oval(0, 0, R, R), 45, 10)
      .circ(0, 0, R)
      .line([0, -R * 1.1], [0, R * 1.3], 'ce');
    for (const s of [-1, 1]) g.line([0, 0], [R * Math.sin(s * A * rad), R * Math.cos(s * A * rad)], 'gh');
    for (const [s, c] of [
      [-1, 'gh'],
      [1, 'ob'],
    ])
      for (let q = -2; q <= 2; q++) {
        const a = (s * A + q * 5) * rad;
        g.line([R * Math.sin(a), R * Math.cos(a)], [1.14 * R * Math.sin(a), 1.14 * R * Math.cos(a)], c);
      }
    g.ang([0, 0], R * g.s * 0.6, 90 + A, 90 - A, hv(C, 'A', p) + ' each way', 'hot', 'A', 0);
    const a = A * rad,
      q = [1.18 * R * Math.sin(a), 1.18 * R * Math.cos(a)],
      l = cl(0.4 * Math.sqrt(v[i] / 69), 0.08, 1.2) * R;
    g.arrow(q, [q[0] + l * Math.sin(a), q[1] + l * Math.cos(a)], 'out');
    g.label(cl(g.X(q[0] + l * Math.sin(a)) + 76, 0, w - 76), cl(g.Y(q[1]) - 20, 16, h - 16), say(C, i, v, p), 'out');
    g.dim([0, 0], [-R * 0.94 * Math.cos(0.5), -R * 0.94 * Math.sin(0.5)], 0, p.R.toFixed(p.R < 10 ? 1 : 0) + ' cm', 'hot', {
      k: 'R',
      flat: 1,
    });
    g.label(94, h - 20, hv(C, 'f', p) + ' a second', 'hot', 'f');
    return g;
  },
  // the same clump, standing still and whipped about
  self(C, i, v, p, w, h) {
    const R = R0(v[1] / 1000),
      s = v[i] / 2,
      r = p.R0,
      H = r * 3,
      m = Math.max(r * 1.5, R) * 1.6,
      g = new Sheet(
        w,
        h,
        [
          [-m * 2, H],
          [m * 2, -2 * Math.max(R, s)],
        ],
        [90, 14, 90, 36],
      );
    clump(g, r, H, -m);
    clump(g, r, H, m);
    g.circ(-m, -R, R, 'gh')
      .hatch(oval(m, -s, s, s), 90, 5)
      .circ(m, -s, s, 'ob out');
    g.dim([m - s, -2 * s], [m + s, -2 * s], 18, say(C, i, v, p), 'out', { flat: 1, dx: 64, dy: 0 });
    g.dim([-m - R, -2 * R], [-m + R, -2 * R], 16, (2 * R).toFixed(1) + ' mm', '', { flat: 1, dx: R * g.s < 45 ? -66 : 0 });
    g.label(w / 2, h - 18, hv(C, 'f', p) + ' a second', 'hot', 'f');
    g.text(-m - r * 1.5, H, 'hanging still', 'la', 'end', -8, 16).text(m + r * 1.5, H, 'in a shake', 'la', 'start', 8, 16);
    return g;
  },
  // hairs side by side, and the water that stays between them
  fur(C, i, v, p, w, h) {
    const g = page(w, h),
      s = cl(46 * Math.sqrt(p.dh / at0(C, 'dh')), 12, 120),
      t = 7,
      a = w * 0.1,
      n = Math.floor((w * 0.56) / (s + t)),
      B = 24,
      T = h - 38,
      L = B + ((T - B) * v[i]) / 100;
    for (let q = 0; q <= n; q++) {
      const x = a + q * (s + t);
      g.box(x, B, t, T - B, 'th', 45, 5);
      if (q < n) {
        const M = Array.from({ length: 13 }, (_, e) => {
          const u = (e / 12) * 2 - 1;
          return [x + t + ((u + 1) / 2) * s, L - Math.max(-0.5, Math.cos(p.th * rad)) * s * 0.35 * (1 - u * u)];
        });
        g.hatch([[x + t, B], ...M, [x + t + s, B]], 90, 7).path(M, 'ob out');
      }
    }
    const e = a + n * (s + t) + t;
    g.dim([e, B], [e, L], 22, say(C, i, v, p), 'out', { flat: 1, dx: 44 });
    g.dim([a + t, T], [a + t + s, T], -10, hv(C, 'dh', p), 'hot', { k: 'dh', flat: 1, dx: s < 90 ? 80 : 0 });
    g.line([e, T], [e + 60, T], 'gh').text(e, T, 'soaked', 'la', 'start', 66, 5);
    g.label(e + 90, h - B - (T - B) * 0.75, hv(C, 'th', p) + ' at the hair', 'hot', 'th');
    return g;
  },
  // a day’s food as a bar, and the part it need not eat
  heap(C, i, v, p, w, h) {
    const g = page(w, h),
      a = w * 0.12,
      W = w * 0.76,
      y = h * 0.36,
      H = h * 0.24,
      f = 293 * p.M ** 0.75,
      s = cl(v[i] / 100, 0, 1);
    g.box(a, y, W, H, 'ob')
      .hatch(rect(a, y, Math.max(1, W * s), H), 45, 6)
      .box(a, y, Math.max(1, W * s), H, 'ob out');
    g.dim([a, y + H], [a + W * s, y + H], -20, say(C, i, v, p), 'out', { flat: 1, dx: W * s < 90 ? 60 : 0 });
    g.dim([a, y], [a + W, y], 22, 'a day’s food, ' + (f < 1000 ? f.toFixed(0) + ' kJ' : (f / 1000).toFixed(1) + ' MJ'), '');
    g.label(w * 0.8, 26, 'weighs ' + hv(C, 'M', p), 'hot', 'M');
    g.text(a + W * s, y + H / 2, 'not needed to dry its fur', 'la', 'start', 14, 5);
    return g;
  },
};
