// Working drawings of what is thrown, what stings, what is glued, and what floats on air.
import { Sheet, page, say, hv, at0, cl, rect, oval } from './kit.js';
import { balls } from './same.js';
import { jumpers } from './frame.js';
import { suckers } from './grip.js';
import { metres } from '../chains/deep.js';
const G0 = 9.81,
  mm = v => metres(v * 1e-3),
  isDome = C => C.k0 === 'floats' && !C.k.some(k => k.id === 'Lg');
// a row of heights beside each other, on a scale where each step up is ten times more
const tens = (w, h, lo, hi) => {
  const g = page(w, h),
    B = 40,
    T = h - 30;
  g.at = v => B + cl(Math.log10(v / lo) / Math.log10(hi / lo), 0, 1) * (T - B);
  return g;
};
const pushed = (g, x, y, a, len, c = '') => {
  const u = [Math.cos(a), Math.sin(a)];
  g.arrow([x + u[0] * len, y + u[1] * len], [x, y], c);
};
/* ---------- boxes of gas ---------- */
export const floats = {
  // the box cut across, and along: its width, its wall
  self(C, i, v, p, w, h) {
    const dome = isDome(C),
      d = p.d,
      R = d / 2,
      g = new Sheet(
        w,
        h,
        [
          [-R, -R],
          [R * 1.6, R],
        ],
        [90, 26, 120, 34],
      ),
      arc = dome ? [-60, 60] : [0, 360],
      P = r =>
        Array.from({ length: 61 }, (_, q) => {
          const a = ((arc[0] + ((arc[1] - arc[0]) * q) / 60) * Math.PI) / 180;
          return [r * Math.cos(a), r * Math.sin(a)];
        }),
      t = Math.max(p.t, 1.2 / g.s),
      out = P(R),
      inn = P(R - t);
    g.hatch([...out, ...inn.slice().reverse()], 45, 4)
      .path(out, 'ob', !dome)
      .path(inn, 'ob', !dome);
    if (dome) {
      g.circ(0, 0, R, 'gh');
      g.line([-R, 0], [R, 0], 'ax');
    }
    g.dim([-R, 0], [R, 0], 0, hv(C, 'd', p), 'hot', { k: 'd', flat: 1 });
    g.line([R, 0], [R * 1.35, R * 0.5], 'th');
    g.label(g.X(R * 1.35) + 30, g.Y(R * 0.5), 'wall ' + hv(C, 't', p), 'hot', 't');
    g.label(w * 0.86, h - 18, say(C, i, v, p), 'out');
    g.note(w * 0.16, h - 12, dome ? 'one domed wall' : 'cut across', 'middle');
    return g;
  },
  // the sea presses from all sides, against what the wall bears
  giveway(C, i, v, p, w, h) {
    const dome = isDome(C),
      R = 1,
      g = new Sheet(
        w,
        h,
        [
          [-1.9, -1.55],
          [4.4, 1.55],
        ],
        [20, 24, 20, 24],
      ),
      N = 72,
      a = q => (q / N) * 2 * Math.PI,
      // the first shape a thin ring falls into: two dents, or three when it is short
      n = dome ? 0 : 2,
      ring = k =>
        Array.from({ length: N }, (_, q) => [
          (1 + k * Math.cos(n * a(q))) * Math.cos(a(q)) * R,
          (1 + k * Math.cos(n * a(q))) * Math.sin(a(q)) * R,
        ]);
    if (dome) {
      const D = r =>
        Array.from({ length: 41 }, (_, q) => [r * Math.sin(((q - 20) / 20) * 1.05), r * Math.cos(((q - 20) / 20) * 1.05) - 0.9]);
      g.hatch([...D(1.5), ...D(1.34).reverse()], 45, 5).path([...D(1.5), ...D(1.34).reverse()], 'ob', true);
      g.line([-1.75, -0.2], [-1.3, -0.2], 'ob').line([1.3, -0.2], [1.75, -0.2], 'ob');
      for (const q of [-0.8, -0.4, 0, 0.4, 0.8]) pushed(g, 1.56 * Math.sin(q), 1.56 * Math.cos(q) - 0.9, Math.PI / 2 - q, 0.55, 'out');
      g.arrow([-0.2, 0.52], [-0.75, 0.38]).arrow([0.2, 0.52], [0.75, 0.38]);
      g.text(0, 0.02, 'the wall is pulled', 'la', 'middle', 0, 14);
    } else {
      g.path(ring(0), 'gh', true).path(ring(0.3), 'ob', true);
      for (let q = 0; q < 8; q++) {
        const b = (q / 8) * 2 * Math.PI + 0.39,
          r = Math.max(1, 1 + 0.3 * Math.cos(2 * b)) + 0.1;
        pushed(g, r * Math.cos(b), r * Math.sin(b), b, 0.42, 'out');
      }
    }
    g.label(g.X(3.2), g.Y(1.0), say(C, i, v, p), 'out');
    g.label(g.X(3.2), g.Y(0.2), 'wall ' + hv(C, 't', p), 'hot', 't');
    g.label(g.X(3.2), g.Y(-0.6), hv(C, dome ? 'E' : 'Lg', p) + (dome ? '' : ' long'), 'hot', dome ? 'E' : 'Lg');
    g.note(g.X(3.2), g.Y(-1.35), dome ? 'a curved wall breaks here' : 'dashed: as it was');
    return g;
  },
  // the water it hangs in, with the depth where it gives way
  deep(C, i, v, p, w, h) {
    const D = Math.max(v[i], 1),
      g = page(w, h),
      T = h - 26,
      B = 34,
      x = w * 0.42,
      y = m => T - ((T - B) * m) / D,
      tall = [
        [1.7, 'a person'],
        [30, 'a tall tree'],
        [93, 'the Statue of Liberty'],
        [330, 'the Eiffel Tower'],
      ],
      best = tall.filter(a => a[0] < D * 0.9 && a[0] > D * 0.05).pop() || tall[0];
    g.wave(w * 0.12, T, w * 0.76, 46, 3, 'ob');
    for (let q = 1; q < 9; q++) g.line([w * 0.16, y((D * q) / 9)], [w * 0.16 + 10 + (q % 3) * 6, y((D * q) / 9)], 'th');
    g.line([x, T], [x, B], 'ax');
    g.hatch(rect(w * 0.12, B - 16, w * 0.76, 16), 45, 8).line([w * 0.12, B], [w * 0.88, B], 'ob');
    g.note(w * 0.2, h - B - 8, 'below this it is crushed', 'start');
    g.circ(x, y(D * 0.45), 9).circ(x, y(D * 0.45), 4, 'th');
    g.dim([x + 60, T], [x + 60, B], 0, say(C, i, v, p), 'out', { flat: 1 });
    g.label(w * 0.24, h * 0.44, hv(C, 'Tu', p), 'hot', 'Tu').note(w * 0.24, h * 0.44 + 26, isDome(C) ? 'the air on top' : 'its own cell');
    // something known, hung down from the top
    if (best[0] < D) {
      const y1 = y(best[0]);
      g.line([w * 0.78, T], [w * 0.78, y1], 'gh').line([w * 0.78 - 8, y1], [w * 0.78 + 8, y1], 'gh');
      g.note(w * 0.78, cl(h - y1 + 18, 60, h - 44), best[1]);
    }
    return g;
  },
  // a litre of boxes beside a litre of water
  airy(C, i, v, p, w, h) {
    const f = cl(v[i] / 1000, 0, 3),
      rw = C.f({ ...p })[i] && 1,
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [3.4, Math.max(1.05, f)],
        ],
        [60, 30, 60, 34],
      );
    g.ground(-0.2, 3.6);
    g.box(0.25, 0, 1, f * rw, 'ob', 45, 7).box(2.15, 0, 1, 1, 'gh');
    g.text(0.75, 0, 'boxes of gas', 'la', 'middle', 0, 26).text(2.65, 0, 'water', 'la', 'middle', 0, 26);
    g.label(g.X(0.75), g.Y(Math.max(f, 0.02)) - 20, say(C, i, v, p), 'out');
    g.label(g.X(2.65), g.Y(0.5), '1 kg', '');
    g.label(g.X(1.7), g.Y(0.72), 'wall ' + hv(C, 't', p), 'hot', 't');
    return g;
  },
  // the whole body, with the share that must be gas
  afloat(C, i, v, p, w, h) {
    const s = cl(v[i] / 100, 0, 1),
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [2.6, 1],
        ],
        [90, 40, 90, 34],
      );
    g.box(0, 0, 2.6, 1)
      .hatch(rect(0, 1 - s, 2.6, s), 45, 6)
      .line([0, 1 - s], [2.6, 1 - s], 'ob out');
    g.wave(-0.35, 1.02 + 6 / g.s, 3.3, 0.3, 2 / g.s, 'th');
    g.dim([2.6, 1 - s], [2.6, 1], 26, say(C, i, v, p).replace(' of it', ''), 'out', { flat: 1, dx: 34 });
    g.label(g.X(1.3), g.Y(0.42), hv(C, 'rb', p), 'hot', 'rb').note(g.X(1.3), g.Y(0.42) + 27, 'each m³ of the rest weighs');
    g.note(g.X(1.3), h - 10, 'just as heavy as the water round it');
    return g;
  },
};
/* ---------- what is thrown ---------- */
const lump = (g, x, y, r, c = 'ob') => (g.hatch(oval(x, y, r, r), 45, 5), g.circ(x, y, r, c));
export const shots = {
  // sap pushes on the wall of its bag; or a drop pulls itself flat
  arch(C, i, v, p, w, h) {
    const drop = C.l0 === 'jellyear',
      g = new Sheet(
        w,
        h,
        [
          [-1.6, -1.3],
          [3.6, 1.3],
        ],
        [20, 24, 20, 24],
      );
    if (drop) {
      const r = cl(0.42 * Math.pow(p.e / at0(C, 'e'), 0.3), 0.15, 0.8);
      g.hatch(oval(0, 0.1, 0.55, 1.0), 45, 7).path(oval(0, 0.1, 0.55, 1.0), 'ob', true);
      g.path(oval(-0.55 - r * 0.7, -0.62, r, r), 'ob out', true);
      g.path(oval(-0.62, 0.15, 0.14, 0.6), 'gh', true);
      g.arrow([-0.6 - r * 0.3, -0.5 + r], [-0.6, 0.45], 'out');
      g.text(0, -0.9, 'spore', 'la', 'middle', 0, 22);
      g.note(g.X(2.2), g.Y(-0.75), 'the drop runs up its side');
    } else {
      const k = cl(0.5 + 0.12 * Math.log2(p.e / at0(C, 'e')), 0.2, 1);
      g.path(oval(0, 0, 0.72, 1.15), 'ob', true).path(oval(0, 0, 0.62, 1.05), 'th', true);
      lump(g, 0, 0.72, 0.24);
      for (let q = 0; q < 8; q++) {
        const a = (q / 8) * 2 * Math.PI + 0.39,
          u = [Math.cos(a), Math.sin(a)];
        g.arrow([u[0] * 0.55 * (1 - k * 0.7), u[1] * 0.95 * (1 - k * 0.7)], [u[0] * 0.55, u[1] * 0.95], 'out');
      }
      g.note(g.X(2.2), g.Y(-0.75), 'sap pushes on every wall');
    }
    g.label(g.X(2.2), g.Y(0.6), say(C, i, v, p), 'out');
    g.label(g.X(2.2), g.Y(-0.1), hv(C, 'e', p) + '/kg', 'hot', 'e');
    return g;
  },
  // how high this would lift the shot itself, with no air
  spring(C, i, v, p, w, h) {
    const H = p.e / G0,
      g = new Sheet(
        w,
        h,
        [
          [-0.5 * H, 0],
          [0.5 * H, H],
        ],
        [100, 30, 100, 30],
      ),
      W = 120 / g.s;
    g.ground(-W, W);
    lump(g, 0, 7 / g.s, 7 / g.s, 'gh');
    lump(g, 0, H, 7 / g.s);
    g.dim([0, 7 / g.s], [0, H], -40, metres(H), '', { flat: 1, dx: -20 });
    g.label(g.X(0) + 110, g.Y(H * 0.72), say(C, i, v, p), 'out');
    g.label(g.X(0) + 110, g.Y(H * 0.3), hv(C, 'm', p), 'hot', 'm');
    g.note(g.X(0) + 110, g.Y(H * 0.3) + 27, 'lifted this high, with no air');
    return g;
  },
  // one push: how far it moves while it is still pushed
  self(C, i, v, p, w, h) {
    const L = p.Ln,
      s = (v[2] * p.t) / 2,
      g = new Sheet(
        w,
        h,
        [
          [-L, -L],
          [s + L * 1.2, L],
        ],
        [70, 60, 110, 50],
      ),
      l = 60 / g.s;
    g.line([-L, 0], [s + L * 1.2, 0], 'ax');
    g.circ(0, 0, L / 2, 'gh');
    lump(g, s, 0, L / 2);
    g.arrow([s + L * 0.6, 0], [s + L * 0.6 + l, 0], 'out');
    g.label(cl(g.X(s + L * 0.6 + l / 2), 70, w - 70), g.Y(0) - 28, say(C, i, v, p), 'out');
    g.dim([0, -L / 2], [s, -L / 2], 24, mm(s), '', { flat: 1, dy: 22 });
    g.label(w * 0.24, 22, hv(C, 'e', p) + '/kg', 'hot', 'e');
    g.note(w * 0.62, 26, 'it is pushed for ' + hv(C, 't', p));
    return g;
  },
  whipg: (C, i, v, p, w, h) => jumpers.whipg(C, i, v, p, w, h),
  // seen at even moments, slower and slower; dashed is as far as it would go in the same time with no air
  leap(C, i, v, p, w, h) {
    const D = v[i],
      g = new Sheet(
        w,
        h,
        [
          [0, -0.1 * D],
          [D * 1.12, 0.1 * D],
        ],
        [70, 60, 70, 60],
      ),
      n = 9;
    g.line([0, 0], [D * 1.08, 0], 'ax');
    for (let q = 0; q <= n; q++) {
      const x = q === n ? D : D * (1 - Math.exp(-q * 0.42));
      if (q === n || x < D * 0.95) lump(g, x, 0, 6 / g.s, q === n ? 'ob' : 'gh');
    }
    g.dim([0, 0], [D, 0], 40, say(C, i, v, p), 'out', { flat: 1 });
    g.label(w * 0.3, 24, v[2].toFixed(1) + ' m/s at the start', '');
    g.label(w * 0.72, 24, hv(C, 'm', p), 'hot', 'm');
    g.note(w * 0.5, h * 0.36, 'seen at even moments');
    return g;
  },
  // its own width against the way it flies, each step ten times more
  bodies(C, i, v, p, w, h) {
    const g = tens(w, h, p.Ln * 1e-4, 10),
      L = p.Ln * 1e-3,
      a = g.at(L),
      b = g.at(Math.max(L, v[4])),
      x = w * 0.36;
    for (let q = Math.ceil(Math.log10(L / 10)); q <= 1; q++)
      g.line([x - 60, g.at(10 ** q)], [x - 50, g.at(10 ** q)], 'th').note(x - 66, h - g.at(10 ** q) + 5, metres(10 ** q), 'end');
    g.line([x - 50, 40], [x - 50, h - 30], 'di');
    g.line([x - 50, a], [x + 90, a], 'gh').line([x - 50, b], [x + 90, b], 'gh');
    g.dim([x + 40, a], [x + 40, b], 0, say(C, i, v, p), 'out', { flat: 1 });
    g.label(w * 0.72, cl(h - a, 20, h - 20), hv(C, 'Ln', p) + ' wide', 'hot', 'Ln');
    g.label(w * 0.72, cl(h - b, 20, h - 60), 'flies ' + metres(v[4]), '');
    return g;
  },
};
/* ---------- frogs: the spring is a tendon ---------- */
const FROG = [
  [0, 0.18],
  [0.03, 0.3],
  [0.12, 0.38],
  [0.2, 0.47],
  [0.29, 0.44],
  [0.36, 0.42],
  [0.62, 0.42],
  [0.85, 0.3],
  [1, 0.12],
  [0.94, 0.03],
  [0.6, 0.02],
  [0.2, 0.08],
];
export const frogs = {
  ...jumpers,
  // the muscle shortens first, and draws the tendon out; dashed is the tendon at rest
  arch(C, i, v, p, w, h) {
    const k = cl(0.55 * Math.sqrt(p.e / at0(C, 'e')), 0.1, 1.5),
      a = 3.2 - k,
      g = new Sheet(
        w,
        h,
        [
          [-0.4, -1.3],
          [9.4, 1.9],
        ],
        [40, 40, 40, 40],
      ),
      M = Array.from({ length: 49 }, (_, q) => {
        const t = (q / 48) * 2 * Math.PI;
        return [a / 2 + (a / 2) * Math.cos(t) + 0.3, Math.sin(t) * 0.62 * Math.sqrt(3.2 / a)];
      }),
      x = a + 0.2;
    g.box(-0.3, -0.75, 0.55, 1.5, 'ob', -45, 6).box(8.4, -0.75, 0.7, 1.5, 'ob', -45, 6);
    g.hatch(M, 90, 5).path(M, 'ob', true);
    const r = 0.17 * Math.sqrt(5 / (8.4 - x));
    g.box(3.4, -0.17 * 1.15, 5, 0.17 * 2.3, 'gh').box(x, -r, 8.4 - x, 2 * r, 'ob', 45, 5);
    g.text(a / 2 + 0.3, -0.75, 'muscle', 'la', 'middle', 0, 22).text(6, -0.2, 'tendon, drawn out ≈', 'la', 'middle', 0, 26);
    g.label(g.X(6), g.Y(0.2) - 34, 'gives ' + hv(C, 'e', p) + '/kg', 'hot', 'e');
    g.note(w / 2, h - 10, 'enough to lift its whole body ' + metres(p.e / G0));
    return g;
  },
  self: (C, i, v, p, w, h) => jumpers.self(C, i, v, p, w, h, FROG),
};
/* ---------- what stings ---------- */
const dart = (g, x, L, r, c, ha) => {
  const P = [
    [x, -r],
    [x, r],
    [x - L, r * 3.4],
    [x - L, -r * 3.4],
  ];
  if (ha) g.hatch(P, 45, 5);
  return g.path(P, c, true);
};
export const stings = {
  arch: (C, i, v, p, w, h) => shots.arch({ ...C, l0: '' }, i, v, p, w, h),
  spring: (C, i, v, p, w, h) => shots.spring(C, i, v, p, w, h),
  self(C, i, v, p, w, h) {
    const s = (v[2] * p.t * 1000) / 2,
      g = new Sheet(
        w,
        h,
        [
          [-9, -3],
          [Math.max(s, 6) + 3, 3],
        ],
        [30, 50, 60, 50],
      );
    dart(g, 0, 8, 0.12, 'gh');
    dart(g, s, 8, 0.12, 'ob', true);
    g.arrow([s, 0], [s + 60 / g.s, 0], 'out');
    g.label(cl(g.X(s) - 10, 70, w - 70), 28, say(C, i, v, p), 'out');
    g.label(w * 0.22, 28, hv(C, 'e', p) + '/kg', 'hot', 'e');
    g.dim([0, -1], [s, -1], 24, metres(s * 1e-6), '', { flat: 1, dy: 22 });
    return g;
  },
  whipg: (C, i, v, p, w, h) => jumpers.whipg(C, i, v, p, w, h),
  // the way it moves, beside a hair
  gap(C, i, v, p, w, h) {
    const s = v[i] * 1e6,
      R = 35,
      g = new Sheet(
        w,
        h,
        [
          [-R * 2.3, -R],
          [Math.max(s, 10) + 12, R],
        ],
        [30, 24, 90, 34],
      );
    g.hatch(oval(-R * 1.3, 0, R, R), 45, 9).circ(-R * 1.3, 0, R, 'gh');
    g.text(-R * 1.3, -R, 'a human hair', 'la', 'middle', 0, 22);
    dart(g, s, 6, 0.1, 'ob', true);
    g.line([0, -8], [0, 8], 'th').line([s, -8], [s, 8], 'th');
    g.dim([0, 8], [s, 8], -22, say(C, i, v, p), 'out', { flat: 1, dy: -22 });
    g.label(g.X(s) + 20, g.Y(-R * 0.6), 'in ' + hv(C, 't', p), 'hot', 't');
    return g;
  },
  // all the push on one point, against things that press hard
  prick(C, i, v, p, w, h) {
    const lo = 1e4,
      hi = 1e12,
      g = tens(w, h, lo, hi),
      x = w * 0.5;
    g.line([x - 90, 40], [x - 90, h - 30], 'di');
    for (const [q, t] of [
      [2.5e5, 'a car tyre'],
      [1e8, 'the bottom of the sea'],
      [2e9, 'what hard steel bears'],
    ])
      g.line([x - 90, g.at(q)], [x - 78, g.at(q)], 'th').note(x - 98, h - g.at(q) + 5, t, 'end');
    const y = g.at(cl(v[i], lo, hi));
    g.box(x - 40, 40, 60, y - 40, 'ob', 45, 8).line([x - 90, y], [x + 60, y], 'gh');
    g.label(x + 110, h - y, say(C, i, v, p), 'out');
    g.label(x + 110, h - 70, 'tip ' + hv(C, 'Ln', p), 'hot', 'Ln');
    g.note(x + 110, h - 40, 'its radius');
    return g;
  },
};
/* ---------- what is glued ---------- */
export const glued = {
  ...suckers,
  // a flat foot, pulled: threads of glue all over it
  self(C, i, v, p, w, h) {
    const d = 2 * Math.sqrt(p.A / Math.PI),
      R = d / 2,
      t = R * 0.2,
      n = 15,
      g = new Sheet(
        w,
        h,
        [
          [-R * 1.7, -R * 0.1],
          [R * 1.7, R * 1.9],
        ],
        [70, 16, 110, 50],
      ),
      z = R * 0.34,
      S = [
        [-R, z],
        [R, z],
        [R, z + t],
        [R * 0.42, z + t * 1.5],
        [R * 0.3, R * 1.35],
        [-R * 0.3, R * 1.35],
        [-R * 0.42, z + t * 1.5],
        [-R, z + t],
      ];
    g.ground(-R * 1.6, R * 1.6)
      .hatch(S, 45, 7)
      .path(S, 'ob', true);
    for (let q = 0; q < n; q++) {
      const x = -R * 0.95 + (q / (n - 1)) * R * 1.9;
      if (q / n < p.sh)
        g.path(
          [
            [x, 0],
            [x * 0.98, z * 0.35],
            [x * 0.98, z * 0.65],
            [x, z],
          ],
          'th',
        );
    }
    g.band([0, R * 1.35], [0, R * 1.85], 16, 'out');
    g.label(g.X(0) + 70, g.Y(R * 1.7), say(C, i, v, p), 'out');
    g.dim([-R, 0], [R, 0], 24, d.toFixed(d < 10 ? 1 : 0) + ' mm', '');
    g.label(g.X(R * 1.3) + 40, g.Y(R * 0.7), hv(C, 'A', p), 'hot', 'A');
    g.label(g.X(-R * 1.3) - 10, g.Y(R * 0.7), hv(C, 'sh', p) + ' stuck', 'hot', 'sh');
    return g;
  },
  ball: (C, i, v, p, w, h) => balls(C, i, v, p, w, h, 'M', p.M, v[i]),
};
