// Working drawings of touching: drops on bumps, a shark in water, hairs that hold, cups that suck.
import { Sheet, page, rad, say, hv, at0, cl, rect, oval, drop, turned } from './kit.js';
import { read, balls } from './same.js';
export const dry = {
  strand(C, i, v, p, w, h) {
    const t = v[i],
      P = drop(0, 0, 1, t),
      e = Math.sin(t * rad),
      g = new Sheet(w, h, [...P, [-2.2, -0.2], [2.2, 0.6]], [20, 16, 20, 14]);
    g.ground(-2.2, 2.2).hatch(P, 90, 9).path(P);
    const q = [e, 0],
      L = 1.05;
    g.line(q, [e + L * Math.cos((180 - t) * rad), L * Math.sin((180 - t) * rad)], 'ex');
    g.ang(q, 44, 180, 180 - t, say(C, i, v, p), 'hot', 'wax', 34);
    g.text(-2.1, 0, 'flat wax', 'la', 'start', 0, -10);
    return g;
  },
  // rain pushes in, the skin of the water pushes back; the arrows are as long as the speeds
  tubes(C, i, v, p, w, h) {
    const g = page(w, h),
      x = w * 0.34,
      G = cl(90 * Math.sqrt(p.g / at0(C, 'g')), 16, w * 0.4),
      T = h * 0.5,
      W = w * 0.16,
      t = cl(p.wax, 91, 150),
      R = G / 2 / Math.max(0.05, -Math.cos(t * rad)),
      sag = R - Math.sqrt(Math.max(0, R * R - (G * G) / 4)),
      M = [];
    for (let q = 0; q <= 30; q++) {
      const a = -G / 2 + (q / 30) * G;
      M.push([x + a, T - 0 - (Math.sqrt(Math.max(0, R * R - a * a)) - (R - sag))]);
    }
    g.hatch([[x - G / 2 - W, h - 14], [x + G / 2 + W, h - 14], [x + G / 2 + W, T], ...M.slice().reverse(), [x - G / 2 - W, T]], 90, 11);
    for (const s of [-1, 1]) g.box(s < 0 ? x - G / 2 - W : x + G / 2, 16, W, T - 16, 'ob', 45, 8);
    g.path(M, 'ob out');
    g.dim([x - G / 2, T * 0.45], [x + G / 2, T * 0.45], 0, hv(C, 'g', p), 'hot', { k: 'g', dy: G < 90 ? 26 : 20, flat: 1 });
    const m = Math.max(v[i], p.rn, 1),
      L = h - 70,
      x1 = w * 0.76,
      x2 = w * 0.92;
    g.arrow([x1, h - 28], [x1, h - 28 - (L * p.rn) / m], 'hot').arrow([x2, h - 28], [x2, h - 28 - (L * v[i]) / m], 'out');
    g.label(x1, 14 + 4, hv(C, 'rn', p), 'hot', 'rn');
    g.label(x2, 14 + 4, say(C, i, v, p), 'out');
    g.text(x1, 0, 'the rain', 'la', 'middle', 0, -12).text(x2, 0, 'kept out', 'la', 'middle', 0, -12);
    return g;
  },
  // from above: only the tops touch the water
  self(C, i, v, p, w, h) {
    const s = p.s,
      d = p.d,
      g = new Sheet(
        w,
        h,
        [
          [-2.5 * s, -1.4 * s],
          [2.5 * s, 1.4 * s],
        ],
        [20, 18, 20, 18],
      );
    for (let a = -2; a <= 2; a++)
      for (let b = -1; b <= 1; b++) {
        g.hatch(oval(a * s, b * s, d / 2, d / 2, 28), 45, 5).circ(a * s, b * s, d / 2);
      }
    g.box(-0.5 * s, -0.5 * s, s, s, 'gh');
    g.dim([0, 0], [s, 0], 0, hv(C, 's', p), 'hot', { k: 's', flat: 1, dy: -20 });
    g.dim([-s - d / 2, -s], [-s + d / 2, -s], 0, hv(C, 'd', p), 'hot', { k: 'd', flat: 1, dy: d * g.s < 90 ? 24 : 18 });
    g.label(g.X(-0.5 * s), g.Y(0.5 * s), say(C, i, v, p), 'out');
    return g;
  },
  drop(C, i, v, p, w, h) {
    const t = v[i],
      e = Math.sin(t * rad),
      P = drop(0, 0, 1, t),
      s = 0.13,
      d = (s * p.d) / p.s,
      g = new Sheet(w, h, [...P, [-2.2, -0.34], [2.2, 0]], [20, 16, 20, 14]);
    for (let x = -2.2 + s / 2; x < 2.2; x += s) g.box(x - d / 2, -0.16, d, 0.16, 'th');
    g.box(-2.2, -0.34, 4.4, 0.18, 'ob', 45, 7).hatch(P, 90, 9).path(P);
    const L = 1.05;
    g.line([e, 0], [e + L * Math.cos((180 - t) * rad), L * Math.sin((180 - t) * rad)], 'ex').line([e, 0], [e + 1, 0], 'gh');
    g.ang([e, 0], 52, 180, 180 - t, say(C, i, v, p), 'out', '', 40);
    const f = (180 - p.wax) * rad;
    g.line([-e, 0], [-e - Math.cos(f) * 0.9, Math.sin(f) * 0.9], 'gh');
    g.label(g.X(-e) - 78, g.Y(1.05), hv(C, 'wax', p) + ' if flat', 'hot', 'wax');
    g.note(w - 12, 20, 'bumps drawn larger ≈', 'end');
    return g;
  },
  tilt(C, i, v, p, w, h) {
    const a = cl(v[i], 0, 88),
      L = 4,
      R = 0.5,
      t = v[3],
      P = turned(drop(0, 0, R, t), a, 2.3 * Math.cos(a * rad), 2.3 * Math.sin(a * rad)),
      E = [L * Math.cos(a * rad), L * Math.sin(a * rad)],
      c = [2.3 * Math.cos(a * rad) - R * Math.sin(a * rad), 2.3 * Math.sin(a * rad) + R * Math.cos(a * rad)],
      g = new Sheet(w, h, [[0, -0.1], E, [L * 0.9, 0], ...P], [70, 22, 90, 26]);
    g.hatch(turned(rect(0, -9 / g.s, L, 9 / g.s), a), 45 + a, 6)
      .line([0, 0], E)
      .line([0, 0], [L * 0.9, 0], 'ce');
    g.hatch(P, 90, 7).path(P);
    g.arrow(c, [c[0], c[1] - 0.8], '');
    g.arrow(c, [c[0] - 0.9 * Math.cos(a * rad), c[1] - 0.9 * Math.sin(a * rad)], 'out');
    g.ang([0, 0], Math.min(190, 1.6 * g.s), 0, a, say(C, i, v, p), 'out', '', 40);
    g.label(g.X(c[0]) + 86, g.Y(c[1]) - 26, hv(C, 'vol', p) + ' drop', 'hot', 'vol');
    g.text(L * 0.9, 0, 'level', 'la', 'end', 0, 18);
    return g;
  },
  // the drop at even moments: each step longer than the last
  rain(C, i, v, p, w, h) {
    const a = p.sl,
      L = 0.1,
      R = 0.0034,
      at = q => [q * Math.cos(a * rad), -q * Math.sin(a * rad)],
      g = new Sheet(w, h, [at(-0.012), at(L + 0.014), [0, 0.012]], [80, 24, 110, 24]),
      A = at(-0.012),
      n = 6;
    g.hatch(turned(rect(-0.012, -9 / g.s, L + 0.026, 9 / g.s), -a), 45, 6).line(A, at(L + 0.014));
    for (let q = 0; q <= n; q++) {
      const o = at(L * (q / n) ** 2),
        P = turned(drop(0, 0, R, v[3]), -a, o[0], o[1]);
      g.path(P, q === n ? 'ob' : 'gh', true);
      if (q === n) g.hatch(P, 90, 5);
    }
    g.dim(at(0), at(L), 30, '10 cm', '');
    g.line(A, [A[0] + 0.07, A[1]], 'ce').ang(A, 150, 0, -a, hv(C, 'sl', p), 'hot', 'sl', 30);
    const e = at(L);
    g.label(g.X(e[0]) + 54, g.Y(e[1]) - (a > 40 ? 6 : 34), say(C, i, v, p), 'out');
    return g;
  },
};
// a shark from the side, one body long
const SHARK = [
    [0, 0.0],
    [0.05, 0.035],
    [0.14, 0.062],
    [0.26, 0.082],
    [0.36, 0.09],
    [0.4, 0.155],
    [0.44, 0.17],
    [0.455, 0.088],
    [0.6, 0.066],
    [0.72, 0.045],
    [0.75, 0.062],
    [0.775, 0.036],
    [0.86, 0.022],
    [0.96, 0.135],
    [1.0, 0.15],
    [0.945, 0.02],
    [0.975, -0.07],
    [0.95, -0.075],
    [0.87, -0.006],
    [0.76, -0.028],
    [0.7, -0.055],
    [0.6, -0.05],
    [0.5, -0.06],
    [0.36, -0.065],
    [0.35, -0.135],
    [0.33, -0.15],
    [0.26, -0.066],
    [0.14, -0.05],
    [0.05, -0.03],
  ],
  shark = (g, L, x = 0, y = 0) => {
    const P = SHARK.map(a => [x + a[0] * L, y + a[1] * L]);
    g.hatch(P, 45, 9).path(P, 'ob', true);
    for (const q of [0.2, 0.215, 0.23]) g.line([x + q * L, y + 0.03 * L], [x + (q - 0.006) * L, y - 0.02 * L], 'th');
  };
export const swim = {
  gas: (C, i, v, p, w, h) => read(C, i, v, p, w, h, 'T', { x: 'warmer sea →', y: 'thicker water ↑' }),
  // how fast the water passes, near the skin; the dashed lines are slow layers
  slow(C, i, v, p, w, h) {
    const N = 10,
      g = new Sheet(
        w,
        h,
        [
          [0, -0.6],
          [16, N],
        ],
        [170, 14, 60, 10],
      ),
      sx = (w - 230) / g.s / 15,
      u = y => (Math.log(1 + 0.4 * y) / 0.4 + 7.8 * (1 - Math.exp(-y / 11) - (y / 11) * Math.exp(-0.33 * y))) * sx,
      x0 = (170 - g.ox) / g.s,
      P = [];
    for (let q = 0; q <= 60; q++) P.push([x0 + u((q / 60) * N), (q / 60) * N]);
    g.ground(x0 - 1, x0 + 15 * sx, 0);
    for (let q = 1; q <= N; q++) g.line([x0, q], [x0 + 15 * sx, q], 'gh');
    for (let q = 0.5; q < N; q += 1) g.arrow([x0, q], [x0 + u(q), q]);
    g.path(P).line([x0, 0], [x0, N], 'th');
    g.dim([x0, 0], [x0, 1], -24, say(C, i, v, p), 'out', { flat: 1, dx: -62 });
    g.label(g.X(x0 + 12 * sx), g.Y(N - 1), hv(C, 'U', p), 'hot', 'U');
    g.text(x0 + 12 * sx, N - 1, 'the shark’s speed', 'la', 'middle', 0, 28);
    g.text(x0 + 15 * sx, 0, 'its skin', 'la', 'end', 0, -8);
    return g;
  },
  ribs(C, i, v, p, w, h) {
    const d = v[1],
      r = p.r,
      n = 3,
      H = r * 0.5,
      top = Math.max(H * 1.7, 3 * d),
      g = new Sheet(
        w,
        h,
        [
          [0, -r * 0.18],
          [n * r, Math.min(top, r * 1.1)],
        ],
        [60, 16, 130, 48],
      ),
      m = Math.min(top, r * 1.1),
      P = [[0, -r * 0.18]];
    for (let j = 0; j < n; j++)
      P.push([j * r, H], [(j + 0.07) * r, H * 0.25], [(j + 0.2) * r, 0], [(j + 0.8) * r, 0], [(j + 0.93) * r, H * 0.25]);
    P.push([n * r, H], [n * r, -r * 0.18]);
    const st = Math.max(d, m / 60);
    for (let y = st; y < m; y += st) g.line([0, y], [n * r, y], 'gh');
    g.path(P, 'fi', true).hatch(P, 45, 8).path(P, 'ob', true);
    g.dim([r, -r * 0.18], [2 * r, -r * 0.18], 22, hv(C, 'r', p), 'hot', { k: 'r', flat: 1 });
    for (let q = 0; q * d <= r && q < 80; q++) g.line([r + q * d, H * 1.12], [r + q * d, H * 1.24], 'ex');
    g.dim([r, H * 1.18], [2 * r, H * 1.18], -16, say(C, i, v, p) + ' slow layers', 'out', { flat: 1 });
    g.note(14, h - 10, 'one line, one slow layer', 'start');
    return g;
  },
  calm: (C, i, v, p, w, h) => read(C, i, v, p, w, h, 'r', { x: 'wider ribs →', y: 'rubbing saved ↑' }),
  body(C, i, v, p, w, h) {
    const L = p.L,
      g = new Sheet(
        w,
        h,
        [
          [-0.05 * L, -0.17 * L],
          [1.02 * L, 0.18 * L],
        ],
        [110, 26, 130, 52],
      ),
      F = cl(16 * Math.sqrt(v[i] / 38), 2, 60);
    shark(g, L);
    g.band([1.03 * L, 0.03 * L], [1.03 * L + 90 / g.s, 0.03 * L], F, 'out');
    g.label(g.X(1.03 * L) + 60, g.Y(0.03 * L) + F / 2 + 26, say(C, i, v, p), 'out');
    g.arrow([-0.02 * L, 0], [-0.02 * L - 80 / g.s, 0], 'hot');
    g.label(g.X(-0.02 * L) - 52, g.Y(0) - 22, hv(C, 'U', p), 'hot', 'U');
    g.dim([0, -0.17 * L], [L, -0.17 * L], 20, hv(C, 'L', p), 'hot', { k: 'L' });
    return g;
  },
  // the fat it burns, as a cube beside it, at the same scale
  heap(C, i, v, p, w, h) {
    const L = p.L,
      a = Math.cbrt(Math.max(1e-6, v[i]) / 900),
      W = L * 1.18 + a,
      g = new Sheet(
        w,
        h,
        [
          [0, -0.17 * L],
          [W, Math.max(0.18 * L, a - 0.15 * L)],
        ],
        [40, 24, 90, 60],
      ),
      y = -0.15 * L,
      x = 1.12 * L,
      e = a * 0.35;
    shark(g, L);
    g.box(x, y, a, a, 'ob', 45, 6)
      .path([
        [x, y + a],
        [x + e, y + a + e * 0.7],
        [x + a + e, y + a + e * 0.7],
        [x + a, y + a],
      ])
      .path([
        [x + a + e, y + a + e * 0.7],
        [x + a + e, y + e * 0.7],
        [x + a, y],
      ]);
    g.label(g.X(x + a / 2), g.Y(y) + 24, say(C, i, v, p) + ' of fat', 'out');
    g.dim([0, -0.17 * L], [L, -0.17 * L], 20, hv(C, 'L', p), 'hot', { k: 'L' });
    g.label(g.X(0.5 * L), 18, 'its body at rest burns ' + hv(C, 'P0', p), 'hot', 'P0');
    return g;
  },
};
export const hairs = {
  gap(C, i, v, p, w, h) {
    const r = 0.15,
      n = 5,
      D = p.D,
      g = new Sheet(
        w,
        h,
        [
          [-n * 2 * r, -4.2 * r],
          [n * 2 * r, D + 4.2 * r],
        ],
        [40, 12, 120, 12],
      );
    for (const [s, y0, c] of [
      [1, D, 'the hair'],
      [-1, 0, 'the wall'],
    ]) {
      for (let j = 0; j < 2; j++)
        for (let q = -n; q < n; q++) {
          const x = (q + 0.5 + (j ? 0.5 : 0)) * 2 * r,
            y = y0 + s * (r + j * r * 1.73);
          if (x > n * 2 * r - r * 0.5) continue;
          g.hatch(oval(x, y, r, r, 24), s * 45, 6).circ(x, y, r);
        }
      g.text(n * 2 * r, y0 + s * r * 2, c, 'la', 'start', 12, 5);
    }
    g.line([-n * 2 * r, D], [n * 2 * r, D], 'ex').line([-n * 2 * r, 0], [n * 2 * r, 0], 'ex');
    g.dim([n * 2 * r, 0], [n * 2 * r, D], 14, hv(C, 'D', p), 'hot', { k: 'D', flat: 1, dx: 54 });
    return g;
  },
  tip: (C, i, v, p, w, h) => read(C, i, v, p, w, h, 'D', { log: 1, x: 'farther apart →', y: 'stickier ↑' }),
  // one flat tip, peeled the way tape is
  tuft(C, i, v, p, w, h) {
    const t = p.th * rad,
      b = cl(0.5 * Math.sqrt(p.b / at0(C, 'b')), 0.2, 1),
      R = 0.32,
      P = [
        [-1.7, 0],
        [0, 0],
      ];
    for (let q = 1; q <= 24; q++) {
      const a = (q / 24) * t;
      P.push([R * Math.sin(a), R * (1 - Math.cos(a))]);
    }
    const e = P[P.length - 1],
      E = [e[0] + 1.05 * Math.cos(t), e[1] + 1.05 * Math.sin(t)];
    P.push(E);
    const o = [b * 0.75, b * 0.45],
      Q = P.map(a => [a[0] + o[0], a[1] + o[1]]),
      F = [E[0] + o[0] / 2, E[1] + o[1] / 2],
      l = 0.6,
      T = [F[0] + l * Math.cos(t), F[1] + l * Math.sin(t)],
      g = new Sheet(w, h, [...P, ...Q, T, [1.6, 0], [-1.7, -0.1]], [60, 20, 90, 22]);
    g.path(
      [
        [-1.9, 0],
        [1.3, 0],
        [1.3 + o[0], o[1]],
        [-1.9 + o[0], o[1]],
      ],
      'th',
      true,
    ).ground(-1.9, 1.3, 0);
    g.path([...P, ...Q.slice().reverse()], 'fi', true).hatch([...P.slice(0, 2), ...Q.slice(0, 2).reverse()], 45, 6);
    g.path([...P, ...Q.slice().reverse()], 'ob', true);
    g.arrow(F, T, 'out');
    g.label(g.X(T[0]) + (T[0] > 1 ? -30 : 54), cl(g.Y(T[1]) - 4, 16, h - 16), say(C, i, v, p), 'out');
    g.ang([0, 0], Math.min(80, 0.75 * g.s), 0, p.th, hv(C, 'th', p), 'hot', 'th', 24);
    g.dim(P[0], Q[0], 12, hv(C, 'b', p), 'hot', { k: 'b', flat: 1, dx: -6, dy: -26 });
    return g;
  },
  // a patch of the pad, from above, every tip at its true width
  self(C, i, v, p, w, h) {
    const n = 8,
      s = 1000 / Math.sqrt(p.N),
      m = 13,
      d = Math.min(p.b / 1000, s * 0.96),
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [m * s, n * s],
        ],
        [20, 14, 190, 46],
      );
    for (let a = 0; a < m; a++)
      for (let b = 0; b < n; b++) {
        g.box((a + 0.5) * s - d / 2, (b + 0.5) * s - d * 0.3, d, d * 0.6, d * g.s > 6 ? 'ob' : 'th', d * g.s > 14 ? 45 : null, 5);
      }
    g.box(0, 0, m * s, n * s, 'th');
    g.dim([0, 0], [m * s, 0], 22, (m * s).toFixed(m * s < 10 ? 1 : 0) + ' µm', '');
    g.label(g.X(m * s) + 98, h * 0.36, say(C, i, v, p), 'out');
    const T = g.X(m * s) + 98;
    g.note(T, h * 0.36 + 28, 'on each mm²');
    g.label(T, h * 0.7, hv(C, 'N', p).replace(' tips', ''), 'hot', 'N').note(T, h * 0.7 + 30, 'tips on each mm²');
    return g;
  },
  // all of its pads, as one square, and the pull on it
  toe(C, i, v, p, w, h) {
    const a = Math.sqrt(p.A),
      a0 = Math.sqrt(at0(C, 'A')),
      m = Math.max(a, a0),
      g = new Sheet(
        w,
        h,
        [
          [-m * 0.9, -m * 0.12],
          [m * 0.9, m * 1.35],
        ],
        [120, 14, 130, 40],
      ),
      k = 0.34,
      T = (x, y) => [x + y * 0.6, y * k],
      Q = s => [T(-s / 2, -s / 2), T(s / 2, -s / 2), T(s / 2, s / 2), T(-s / 2, s / 2)].map(q => [q[0], q[1] + m * 0.2]);
    if (Math.abs(a / a0 - 1) > 0.02) g.path(Q(a0), 'gh', true);
    g.hatch(Q(a), 45, 6).path(Q(a), 'ob', true);
    g.dim(Q(a)[0], Q(a)[1], 20, a.toFixed(a < 10 ? 1 : 0) + ' mm', '', { flat: 1 });
    g.band(
      [0, m * 0.2],
      [0, m * 1.3],
      cl(26 * Math.sqrt(v[i] / Math.max(1e-9, C.f(Object.fromEntries(C.k.map(q => [q.id, q.s])))[i])), 2, 90),
      'out',
    );
    g.label(w / 2 + 92, g.Y(m * 1.1), say(C, i, v, p), 'out');
    g.label(g.X(Q(a)[2][0]) + 60, g.Y(m * 0.2) + 4, hv(C, 'A', p), 'hot', 'A');
    return g;
  },
  ball: (C, i, v, p, w, h) => balls(C, i, v, p, w, h, 'M', p.M, v[i]),
};
// how hard water and air press, as a ladder: nothing at all is the line at 0
const press = (C, i, v, p, w, h, full) => {
  const out = v[1] + v[0],
    g = new Sheet(
      w,
      h,
      [
        [0, Math.min(0, v[1])],
        [1, Math.max(out, 101325) * 1.02],
      ],
      [30, 24, 30, 26],
    ),
    U = x => (x - g.ox) / g.s,
    x1 = U(w * 0.2),
    x2 = U(w * 0.36),
    x3 = U(w * 0.56),
    x4 = U(w * 0.72);
  g.line([U(w * 0.1), 0], [U(w * 0.82), 0], 'di').text(U(w * 0.1), 0, 'nothing', 'la', 'end', -8, 5);
  g.box(x1, 0, x2 - x1, out, 'ob', 45, 9);
  g.text((x1 + x2) / 2, out, 'outside', 'la', 'middle', 0, -8);
  if (full) {
    g.box(x3, Math.min(0, v[1]), x4 - x3, Math.abs(v[1]), 'ob out', v[1] < 0 ? 135 : 45, 9);
    g.line([x2, out], [x4, out], 'gh').line([x3 - 30 / g.s, v[1]], [x3, v[1]], 'ex');
    const glue = C.k.some(q => q.n === 'share that sticks');
    g.text((x3 + x4) / 2, glue ? out : 0, glue ? 'by suction' : 'in the cup', 'la', 'middle', 0, glue || v[1] < 0 ? -8 : 20);
    g.label(g.X(x4) + 58, g.Y(v[1]) + (v[1] < 0 ? -4 : 0), say(C, 1, v, p), 'out');
    g.dim([x3 - 22 / g.s, out], [x3 - 22 / g.s, v[1]], 0, hv(C, 'P', p), 'hot', { k: 'P', flat: 1 });
    g.label(g.X(x1) - 50, g.Y(out / 2), hv(C, 'z', p) + ' deep', 'hot', 'z');
  } else {
    // the same pressure, as the water it could lift
    g.box(x3, out - v[0], x4 - x3, v[0], 'gh');
    g.dim([(x3 + x4) / 2, out], [(x3 + x4) / 2, out - v[0]], 0, hv(C, 'P', p), 'hot', { k: 'P', flat: 1 });
    g.line([x2, out], [x4, out], 'gh');
    g.text(x4, out - v[0] / 2, 'as much as', 'la', 'start', 14, -8).text(
      x4,
      out - v[0] / 2,
      (v[0] / 9810).toFixed(1) + ' m of water',
      'la',
      'start',
      14,
      12,
    );
  }
  return g;
};
export const suckers = {
  strand: (C, i, v, p, w, h) => press(C, i, v, p, w, h, false),
  seal: (C, i, v, p, w, h) => press(C, i, v, p, w, h, true),
  self(C, i, v, p, w, h) {
    const d = 2 * Math.sqrt(p.A / Math.PI),
      R = d / 2,
      t = R * 0.22,
      g = new Sheet(
        w,
        h,
        [
          [-R * 1.6, -R * 0.12],
          [R * 1.6, R * 2.3],
        ],
        [70, 14, 110, 50],
      ),
      A = [],
      B = [];
    for (let q = 0; q <= 40; q++) {
      const a = (q / 40) * Math.PI;
      A.push([-Math.cos(a) * (R + t * 0.4), Math.sin(a) * (R * 0.85 + t)]);
      B.push([-Math.cos(a) * R, Math.sin(a) * R * 0.85 * (0.35 + 0.65 * p.sh)]);
    }
    const S = [...A, ...B.reverse()];
    g.ground(-R * 1.6, R * 1.6)
      .hatch(S, 45, 7)
      .path(S, 'ob', true);
    for (const q of [-0.62, 0.62]) {
      const x = q * R;
      g.arrow([x, R * 1.75], [x, Math.sqrt(1 - q * q) * (R * 0.85 + t) + 2 / g.s]);
    }
    g.band([0, R * 0.85 + t], [0, R * 2.25], 16, 'out');
    g.label(g.X(0) + 62, g.Y(R * 2.05), say(C, i, v, p), 'out');
    g.dim([-R, 0], [R, 0], 24, d.toFixed(d < 10 ? 1 : 0) + ' mm', '');
    g.label(g.X(R * 1.3) + 40, g.Y(R * 0.5), hv(C, 'A', p), 'hot', 'A');
    g.label(g.X(0), g.Y(R * 0.26), hv(C, 'sh', p) + ' sealed', 'hot', 'sh');
    g.text(-0.62 * R, R * 1.75, 'the sea and the air press', 'la', 'end', 10, -8);
    return g;
  },
  // every sucker it uses, from below, in two rows
  arm(C, i, v, p, w, h) {
    const n = Math.max(1, Math.round(p.n)),
      m = Math.ceil(n / 2),
      two = n > 1,
      d = 2 * Math.sqrt(p.A / Math.PI),
      // as many double rows as let them be drawn largest
      F = Array.from({ length: 14 }, (_, q) => q + 1).reduce(
        (a, q) => {
          const z = Math.min((w - 52) / (Math.max(4, Math.ceil(m / q)) * 1.12), (h - 92) / (q * (two ? 2.5 : 1.3)));
          return z > a[1] ? [q, z] : a;
        },
        [1, 0],
      )[0],
      per = Math.ceil(m / F),
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [Math.max(4, per) * d * 1.12, -F * d * (two ? 2.5 : 1.3)],
        ],
        [26, 44, 26, 44],
      );
    let k = 0;
    const x0 = per < 4 ? ((4 - per) / 2) * d * 1.12 : 0;
    for (let r = 0; r < F; r++)
      for (let c = 0; c < per; c++)
        for (let q = 0; q < (two ? 2 : 1); q++) {
          if (k >= n) break;
          k++;
          const x = x0 + (c + 0.5) * d * 1.12,
            y = -r * d * 2.5 - (q + 0.58) * d * 1.12;
          g.circ(x, y, d / 2);
          if (d * g.s > 14) g.circ(x, y, d * 0.24, 'th');
        }
    g.label(w * 0.3, 18, hv(C, 'n', p) + (n === 1 ? '' : ''), 'hot', 'n');
    g.label(w * 0.7, 18, say(C, i, v, p), 'out');
    g.dim(
      [x0 + 0.06 * d, -F * d * (two ? 2.5 : 1.3) + d * 0.14],
      [x0 + 1.06 * d, -F * d * (two ? 2.5 : 1.3) + d * 0.14],
      14,
      d.toFixed(d < 10 ? 1 : 0) + ' mm',
      '',
      { flat: 1, dx: d * g.s < 80 ? 60 : 0, dy: d * g.s < 80 ? 0 : 0 },
    );
    return g;
  },
  ball: (C, i, v, p, w, h) => balls(C, i, v, p, w, h, 'M', p.M, v[i]),
  // the water parts round it, and pushes; the hold pushes back
  stream(C, i, v, p, w, h) {
    const R = 1,
      g = new Sheet(
        w,
        h,
        [
          [-4.4, 0],
          [4.4, 2.5],
        ],
        [16, 34, 16, 14],
      );
    g.ground(-4.4, 4.4);
    const E = Array.from({ length: 41 }, (_, q) => [-Math.cos((q / 40) * Math.PI) * R, Math.sin((q / 40) * Math.PI) * R]);
    for (const y0 of [0.12, 0.35, 0.65, 1, 1.4, 1.85]) {
      const P = [];
      for (let q = 0; q <= 90; q++) {
        const x = -4.4 + (q / 90) * 8.8;
        let a = Math.sqrt(Math.max(0, 1 - x * x)),
          b = 8;
        // smooth flow over half a ball: find the height that carries this much water
        for (let k = 0; k < 40; k++) {
          const y = (a + b) / 2;
          if (y * (1 - 1 / Math.max(1, x * x + y * y)) < y0) a = y;
          else b = y;
        }
        if (a < 2.55) P.push([x, a]);
      }
      if (P.length > 2) g.path(P, 'th');
    }
    g.path(E, 'fi', true).hatch(E, 45, 7).path(E);
    g.arrow([-4.2, 2.35], [-2.6, 2.35], 'out');
    g.label(g.X(-2.6) + 62, g.Y(2.35), say(C, i, v, p), 'out');
    g.arrow([0, 0.45], [-1.7, 0.45]);
    g.text(-1.7, 0.45, 'its hold', 'la', 'end', -6, 5);
    g.arrow([1, 0.45], [2.7, 0.45]).text(2.7, 0.45, 'the push', 'la', 'start', 8, 5);
    g.label(g.X(3.2), g.Y(2.35), 'shape ' + hv(C, 'Cd', p), 'hot', 'Cd');
    return g;
  },
};
