// Working drawings of the two that reach wide: a leaf on ribs, and a branch on posts.
import { Sheet, page, rad, say, hv, at0, cl, rect, oval } from './kit.js';
import { ring } from './frame.js';
const G0 = 9.81;
// how stiff a stuff is: a rod 1 cm across and 10 cm long, with a litre of water hung on it
export const rod = (C, i, v, p, w, h, k) => {
  const d = (G0 / (v[i] * Math.PI * 0.005 ** 2)) * 100, // mm it stretches
    f = cl(Math.round(14 / Math.max(1e-9, d)), 1, 1e6),
    m = f > 1 ? 10 ** Math.floor(Math.log10(f)) * Math.round(f / 10 ** Math.floor(Math.log10(f))) : 1,
    s = Math.min(90, d * m),
    g = new Sheet(
      w,
      h,
      [
        [-30, -260],
        [30, 0],
      ],
      [110, 22, 160, 12],
    ),
    q = 5 / Math.sqrt(1 + s / 100);
  g.ground(-34, 34, 0, true);
  g.box(-5, -100, 10, 100, 'gh').box(-q, -100 - s, 2 * q, 100 + s, 'ob', 45, 6);
  g.line([0, -100 - s], [0, -118 - s], 'th').box(-26, -170 - s * 0.9, 52, 52, 'ob', 0, 7);
  g.note(g.X(26) + 12, g.Y(-140 - s * 0.9), 'a litre of water', 'start');
  g.dim(
    [q, -100],
    [q, -100 - s],
    -34,
    d < 0.01 ? (d * 1000).toFixed(1) + ' µm' : d < 10 ? d.toPrecision(2) + ' mm' : d.toFixed(0) + ' mm',
    '',
    { flat: 1, dx: 52 },
  );
  g.label(g.X(-34) - 40, g.Y(-60), hv(C, k, p), 'hot', k);
  g.note(g.X(-34) - 40, g.Y(-60) + 28, 'a rod 1 cm thick');
  if (m > 1) g.note(w - 14, 24, 'stretch drawn ' + m.toLocaleString('en-US') + ' times larger', 'end');
  return g;
};
const cm = x => (x < 0.01 ? (x * 1000).toPrecision(2) + ' mm' : (x * 100).toPrecision(2) + ' cm'),
  // the leaf from the side, one half cut: skin on top, ribs below, deepest at the stalk
  leaf = (g, R, H, dip = 0, sp = 1) => {
    const T = x => -dip * Math.exp(-((x / (R * 0.45)) ** 2)),
      top = [],
      low = [];
    for (let q = 0; q <= 60; q++) {
      const x = -R + (q / 60) * 2 * R;
      top.push([x, T(x)]);
      low.push([x, T(x) - H * Math.max(0.12, 1 - Math.abs(x / R)) * sp]);
    }
    const P = [...top, ...low.reverse()];
    g.path(P, 'fi', true).hatch(P, 60, 9).path(P, 'ob', true);
    g.path([
      [-R, T(R)],
      [-R * 1.03, T(R) + R * 0.09],
    ]).path([
      [R, T(R)],
      [R * 1.03, T(R) + R * 0.09],
    ]);
    return T;
  };
export const lily = {
  pulp: (C, i, v, p, w, h) => rod(C, i, v, p, w, h, 'E'),
  // all of its stuff as one even sheet; the ribs it really has are dashed
  flat(C, i, v, p, w, h) {
    const R = p.R,
      t = v[i],
      g = new Sheet(
        w,
        h,
        [
          [-R, -R * 0.42],
          [R, R * 0.3],
        ],
        [50, 16, 110, 16],
      ),
      k = 0.32,
      E = (y, r = R) => oval(0, y, r, r * k, 72),
      up = E(0),
      z = Math.max(t, 1.4 / g.s);
    g.path(
      [
        ...Array.from({ length: 37 }, (_, q) => [-R * Math.cos((q / 36) * Math.PI), -R * k * Math.sin((q / 36) * Math.PI)]),
        [R, -z],
        ...Array.from({ length: 37 }, (_, q) => [R * Math.cos((q / 36) * Math.PI), -z - R * k * Math.sin((q / 36) * Math.PI)]),
      ],
      'ob',
      true,
    );
    g.hatch(up, 20, 11).path(up, 'ob', true);
    g.dim([0, 0], [R, 0], 0, hv(C, 'R', p) + ' across', 'hot', { k: 'R', flat: 1 });
    g.dim([R, 0], [R, -z], 14, say(C, i, v, p).replace(' thick', ''), 'out', { flat: 1, dx: 50 });
    g.label(g.X(-R * 0.45), g.Y(R * 0.13), hv(C, 'V', p) + ' of leaf', 'hot', 'V');
    return g;
  },
  ribs(C, i, v, p, w, h) {
    const R = p.R,
      H = Math.max(v[1], p.H),
      g = new Sheet(
        w,
        h,
        [
          [-R * 1.05, -Math.max(H, R * 0.2)],
          [R * 1.05, R * 0.2],
        ],
        [30, 40, 30, 40],
      );
    leaf(g, R, H);
    g.dim([0, 0], [0, -H], 0, hv(C, 'H', p), 'hot', { k: 'H', flat: 1, dx: 56 });
    g.box(-R, R * 0.13, 2 * R, Math.max(v[1], 1.2 / g.s), 'gh').text(
      -R,
      R * 0.13,
      'pressed flat, ' + cm(v[1]),
      'la',
      'start',
      0,
      -8 - v[1] * g.s,
    );
    g.label(g.X(R * 0.6), g.Y(-H) + 6, say(C, i, v, p), 'out');
    g.note(
      g.X(-R * 0.62),
      g.Y(-H) + 10,
      (H / v[1]) ** 2 >= 1.5 ? Math.round((H / v[1]) ** 2 * (12 / 9)) + ' times as stiff as flat ≈' : 'no ribs to speak of',
    );
    return g;
  },
  // pressed one centimetre down, the water pushes back
  pad(C, i, v, p, w, h) {
    const R = p.R,
      H = Math.max(v[1], p.H),
      g = new Sheet(
        w,
        h,
        [
          [-R * 1.05, -H * 1.1 - 0.02],
          [R * 1.05, R * 0.34],
        ],
        [30, 26, 30, 20],
      ),
      dip = 0.01;
    g.hatch(rect(-R * 1.1, -H * 1.1 - 0.05, R * 2.2, H * 1.1 + 0.05), 0, 14).line([-R * 1.1, 0], [R * 1.1, 0], 'ce');
    leaf(g, R, H, dip);
    g.arrow([0, R * 0.26], [0, 0.01], 'out').label(g.X(0) + 74, g.Y(R * 0.2), say(C, i, v, p), 'out');
    g.label(g.X(-R * 0.4), g.Y(R * 0.1), '1 cm down', '');
    for (const q of [-0.3, 0, 0.3]) g.arrow([q * R, -H * 1.1 - 0.02], [q * R, -H * (1 - Math.abs(q)) - 0.012]);
    g.label(g.X(R * 0.7), g.Y(R * 0.1), hv(C, 'H', p) + ' deep', 'hot', 'H');
    return g;
  },
  bird(C, i, v, p, w, h) {
    const R = p.R,
      H = Math.max(v[1], p.H),
      s = v[i],
      f = cl(Math.round((R * 0.08) / Math.max(1e-9, s)), 1, 200),
      a = Math.cbrt((3 * p.W) / (4 * Math.PI * 1000)),
      d = Math.min(R * 0.5, s * f),
      g = new Sheet(
        w,
        h,
        [
          [-R * 1.05, -H - d],
          [R * 1.05, Math.max(R * 0.34, 2 * a)],
        ],
        [30, 26, 60, 30],
      );
    g.line([-R * 1.05, 0], [R * 1.05, 0], 'gh');
    leaf(g, R, H, d);
    g.hatch(oval(0, a - d, a, a), 45, 5).circ(0, a - d, a);
    g.label(g.X(a) + 58, g.Y(a - d + a * 0.6) - 8, hv(C, 'W', p), 'hot', 'W');
    g.dim([-R * 0.5, 0], [-R * 0.5, -d], 0, say(C, i, v, p), 'out', { flat: 1, dy: -d * g.s * 0.5 - 26 });
    if (f > 1) g.note(w / 2, h - 8, 'the dent is drawn ' + f + ' times deeper');
    return g;
  },
};
// a branch with roots under it; the trunk at the left
const under = (g, L, S, n, D, sag) => {
  const Y = x => {
    const u = ((x / S) * (n + 1)) % 1;
    return L - sag * Math.sin(Math.PI * u) ** 2;
  };
  g.ground(-S * 0.1, S * 1.04);
  g.box(-S * 0.07, 0, S * 0.07, L * 1.25, 'ob', 45, 6);
  const t = Math.max(S * 0.012, 3 / g.s),
    A = [],
    B = [];
  for (let q = 0; q <= 200; q++) {
    A.push([(q / 200) * S, Y((q / 200) * S) + t]);
    B.push([(q / 200) * S, Y((q / 200) * S)]);
  }
  const P = [...A, ...B.reverse()];
  g.hatch(P, 45, 5).path(P, 'ob', true);
  const r = Math.max(D / 2, 1.1 / g.s);
  for (let q = 1; q <= n; q++) g.box((q / (n + 1)) * S - r, 0, 2 * r, L, 'ob');
};
export const fig = {
  wood: (C, i, v, p, w, h) => rod(C, i, v, p, w, h, 'E'),
  root(C, i, v, p, w, h) {
    const D = p.D * 1000,
      g = new Sheet(
        w,
        h,
        [
          [-D / 2, -D / 2],
          [D / 2, D / 2],
        ],
        [90, 22, 110, 50],
      );
    ring(g, 0, 0, D / 2, 0, 'ob', 8);
    for (const q of [0.35, 0.6, 0.82]) g.circ(0, 0, (D / 2) * q, 'th');
    g.dim([-D / 2, -D / 2], [D / 2, -D / 2], 20, hv(C, 'D', p), 'hot', { k: 'D' });
    g.label(g.X(D / 2) + 90, h * 0.42, say(C, i, v, p), 'out');
    g.note(g.X(-D / 2) - 14, h * 0.42, 'one root, cut across', 'end');
    return g;
  },
  // too much weight and it bows out: the dashed line
  hold(C, i, v, p, w, h) {
    const L = p.L,
      g = new Sheet(
        w,
        h,
        [
          [-L * 0.4, 0],
          [L * 0.4, L * 1.12],
        ],
        [90, 46, 90, 24],
      ),
      r = Math.max(p.D / 2, 1.6 / g.s),
      B = Array.from({ length: 41 }, (_, q) => [L * 0.09 * (1 - Math.cos((q / 40) * 2 * Math.PI)) * 0.5, (q / 40) * L]);
    g.ground(-L * 0.4, L * 0.4)
      .box(-r, 0, 2 * r, L, 'ob', 45, 4)
      .path(B, 'gh');
    g.box(-L * 0.32, L, L * 0.64, L * 0.07, 'ob', 45, 6);
    g.arrow([0, L * 1.07 + 34 / g.s], [0, L * 1.08], 'out').label(g.X(0) + 70, g.Y(L * 1.07) - 26, say(C, i, v, p), 'out');
    g.dim([-L * 0.2, 0], [-L * 0.2, L], -12, hv(C, 'L', p), 'hot', { k: 'L', flat: 1, dx: -24 });
    g.text(L * 0.1, L * 0.5, 'it would bow like this', 'la', 'start', 10, 5);
    return g;
  },
  tree(C, i, v, p, w, h) {
    const n = Math.round(p.n),
      L = p.L,
      S = 10,
      g = new Sheet(
        w,
        h,
        [
          [-1, 0],
          [S * 1.04, Math.max(L * 1.25, 3)],
        ],
        [30, 54, 30, 26],
      );
    under(g, L, S, n, p.D, 0);
    for (let q = 1; q <= n; q++) g.arrow([(q / (n + 1)) * S, L + 40 / g.s], [(q / (n + 1)) * S, L + 9 / g.s], 'out');
    g.label(w * 0.62, 18, say(C, i, v, p), 'out').label(w * 0.34, 18, n + (n === 1 ? ' root' : ' roots'), 'hot', 'n');
    return g;
  },
  // the same branch with no root, and with all of them; both sags drawn at one scale
  span(C, i, v, p, w, h) {
    const n = Math.round(p.n),
      S = 10,
      L = 3,
      s = 1.7,
      g = new Sheet(
        w,
        h,
        [
          [-1, 0],
          [S * 1.04, L * 1.3],
        ],
        [30, 44, 30, 26],
      ),
      D = Array.from({ length: 61 }, (_, q) => [(q / 60) * S, L - s * Math.sin((q / 60) * Math.PI) ** 2]);
    under(g, L, S, n, 0.05, s / v[i]);
    g.path(D, 'gh');
    g.note(g.X(S * 0.5), g.Y(L - s) + 20, 'with no root');
    g.label(w * 0.62, 18, say(C, i, v, p).replace(' times ≈', '× less ≈'), 'out').label(
      w * 0.34,
      18,
      n + (n === 1 ? ' root' : ' roots'),
      'hot',
      'n',
    );
    return g;
  },
};
