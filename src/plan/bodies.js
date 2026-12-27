// The working drawing of a whole body: its outline from its own sizes, with those sizes on it. White is the outline; a thin
// line is a part that is set by eye. A size that nobody measured carries ≈. Dashed is the body as it was.
import { Sheet, hv, oval, NARROW } from './kit.js';
import * as S from '../shape.js';
const T = (C, id, p) => {
  const k = C.k.find(k => k.id === id);
  return k.f(p[id], p).replace('× its stalk', '×') + (k.no ? ' ≈' : '');
};

function shark(C, p, w, h) {
  const q = S.shark(p),
    o = S.shark(C.b.q),
    L = p.L,
    x1 = Math.max(q.U[0], q.Lo[0]),
    y1 = Math.max(q.U[1], q.first[1][1]),
    y0 = Math.min(q.Lo[1], q.side[1][1]),
    // a low sheet has room for the sizes that matter most, and no more
    thin = w < NARROW || h < 262,
    g = new Sheet(
      w,
      h,
      [
        [0, y0],
        [x1, y1],
      ],
      thin ? [30, 40, 60, 62] : [60, 62, 92, 74],
    ),
    was = C.k.some(k => k.id !== 'L' && Math.abs(p[k.id] / k.s - 1) > 0.004) || p.sort !== C.b.q.sort;
  if (was) for (const k of ['body', 'first', 'second', 'side', 'tail']) g.path(o[k], 'gh', k === 'body' || k === 'tail');
  for (const k of ['tail', 'first', 'second']) g.hatch(q[k], 45, 5).path(q[k], 'ob');
  g.path(q.anal, 'th').path(q.pelvic, p.pv ? 'ob' : 'th');
  g.path(q.body, 'fi', true).hatch(q.body, 45, 9).path(q.body, 'ob', true);
  g.path(q.side, 'fi', true).hatch(q.side, -45, 5).path(q.side, 'ob', true);
  for (let i = 0; i < 5; i++) {
    const x = p.pp - 0.012 - i * 0.012,
      y = q.half(x) * (p.sort === 1 ? 0.34 : 0.66);
    g.line([x, y * 0.9], [x, -y], 'th');
  }
  g.circ(p.sort === 1 ? 0.072 : 0.062, q.half(0.066) * 0.26, 0.009, 'th');
  const d = (a, b, off, id, o = {}) => g.dim(a, b, off, T(C, id, p), 'hot', { k: id, flat: 1, ...o }),
    foot = g.Y(y0),
    at = (x, y) => [x, (g.oy - y) / g.s];
  // along the back
  const up = q.first[0][1];
  if (!thin) d(at(0, g.Y(y1) - 14), at(p.d1, g.Y(y1) - 14), 0, 'd1');
  if (!thin) d(at(0, g.Y(y1) - 42), at(p.d2, g.Y(y1) - 42), 0, 'd2', { at: 0.72 });
  if (!thin)
    g.line([p.d1, up], at(p.d1, g.Y(y1) - 18), 'ex')
      .line([p.d2, q.second[0][1]], at(p.d2, g.Y(y1) - 46), 'ex')
      .line([0, 0], at(0, g.Y(y1) - 46), 'ex');
  // the first fin: how tall, how wide
  const fx = p.d1 + p.b1 * 1.32;
  d([fx, up], [fx, up + p.h1], 0, 'h1', { dx: 40 });
  if (!thin) d([p.d1, up + 0.004], [p.d1 + p.b1, up + 0.004], 0, 'b1', { dy: 16, dx: 40 });
  if (!thin && p.h2 * g.s > 14)
    d([p.d2 + 0.13, q.second[0][1]], [p.d2 + 0.13, q.second[0][1] + p.h2], 0, 'h2', { dx: -10, dy: -(p.h2 / 2) * g.s - 14 });
  // through the body where it is deepest
  const mx = Math.min(0.35, p.d1 - 0.02);
  d([mx, -q.half(mx)], [mx, q.half(mx)], 0, 'dp', { dx: thin ? 0 : -44 });
  // the side fin, and both halves of the tail, along their front edges
  d(q.side[0], q.side[1], thin ? 10 : 12, 'pc', { flat: 1, dx: thin ? 26 : 44, dy: 4 });
  d([q.cd, q.S.ped], q.U, -14, 'up', p.sort === 1 ? { dx: 6, dy: -20 } : { dx: -34, dy: -12 });
  d([q.cd, -q.S.ped], q.Lo, 14, 'lo', { dx: -34, dy: 12 });
  // beneath
  if (!thin) d(at(0, foot + 18), at(p.pp, foot + 18), 0, 'pp');
  if (!thin) d(at(0, foot + 42), at(p.pv, foot + 42), 0, 'pv', { at: 0.76 });
  if (!thin)
    g.line([p.pp, q.side[0][1]], at(p.pp, foot + 22), 'ex')
      .line([p.pv, q.pelvic[0][1]], at(p.pv, foot + 46), 'ex')
      .line([0, 0], at(0, foot + 66), 'ex');
  // the whole length has the tail laid straight, so its end is a little past the drawing
  d(at(0, foot + (thin ? 34 : 64)), at(1, foot + (thin ? 34 : 64)), 0, 'L', { at: 0.5 });
  g.line([q.cd, 0], [1, 0], 'gh').line([1, 0.006], at(1, foot + (thin ? 38 : 68)), 'ex');
  return g;
}
function fish(C, p, w, h) {
  const q = S.fish(p),
    o = S.fish(C.b.q),
    end = Math.max(1, ...q.tail.map(a => a[0])),
    H = Math.max(q.b * 1.25, q.T, ...q.fins.filter(Boolean).map(f => Math.max(...f.map(a => Math.abs(a[1]))))),
    thin = w < NARROW,
    g = new Sheet(
      w,
      h,
      [
        [-1, -H],
        [end, H],
      ],
      thin ? [44, 30, 60, 46] : [84, 40, 96, 58],
    ),
    was = C.k.some(k => k.id !== 'L' && Math.abs(p[k.id] / k.s - 1) > 0.004);
  if (was) g.path(o.body, 'gh', true).path(o.tail, 'gh');
  for (const f of q.fins) if (f) g.hatch(f, 90, 6, 'ha').path(f, 'th', true);
  if (q.tail.length) g.hatch(q.tail, 0, 6).path(q.tail, 'ob');
  g.path(q.body, 'fi', true).hatch(q.body, 45, 9).path(q.body, 'ob', true);
  // a chin, or whiskers, where this sort has them
  if (p.fins === 'fishNose') {
    const y = q.mid(0) - 0.1 * q.b,
      c = [
        [-1 + 0.0 * q.b, y + 0.1 * q.b],
        [-1 - 0.24 * q.b, y - 0.34 * q.b],
        [-1 - 0.2 * q.b, y - 0.5 * q.b],
        [-1 - 0.12 * q.b, y - 0.46 * q.b],
        [-1 + 0.16 * q.b, y - 0.1 * q.b],
      ];
    g.path(c, 'th');
  }
  const E = q.eye;
  g.circ(E[0], E[1], E[2], 'ob').circ(E[0], E[1], E[2] * 0.45, 'th');
  const s = q.side,
    c = Math.cos(-0.36),
    n = Math.sin(-0.36),
    P = oval(s[2] * 0.48, 0, s[2] * 0.5, s[2] * 0.2).map(a => [s[0] + a[0] * c - a[1] * n, s[1] + a[0] * n + a[1] * c]);
  g.path(P, 'fi', true).hatch(P, -45, 5).path(P, 'ob', true);
  const d = (a, b, off, id, o = {}) => g.dim(a, b, off, T(C, id, p), 'hot', { k: id, flat: 1, ...o }),
    // where the body is deepest
    m = 2 * Math.max(0.36, (q.head[0] + 1) / 2 + 0.17) - 1,
    at = (x, y) => [x, (g.oy - y) / g.s],
    low = g.Y(-H);
  d([m, q.mid((m + 1) / 2) - q.b], [m, q.mid((m + 1) / 2) + q.b], 0, 'E', { dx: thin ? 0 : 40, dy: -q.b * g.s * 0.42 });
  d([q.head[0], q.head[2] - q.head[1]], [q.head[0], q.head[2] + q.head[1]], 0, 'head', { dy: -q.head[1] * g.s - (thin ? 16 : 22) });
  if (!thin) {
    g.line([E[0] - E[2], E[1]], at(E[0] - E[2], low + 16), 'ex').line([E[0] + E[2], E[1]], at(E[0] + E[2], low + 16), 'ex');
    d(at(E[0] - E[2], low + 10), at(E[0] + E[2], low + 10), 0, 'eyeR', { dx: -54 });
  }
  d([s[0], s[1]], [s[0] + s[2] * c, s[1] + s[2] * n], 0, 'pecL', { dx: s[2] * g.s * 0.5 + (thin ? 20 : 40), dy: thin ? 10 : 8 });
  if (q.T) d([end + 14 / g.s, -q.T], [end + 14 / g.s, q.T], 0, 'tail', { dx: thin ? 14 : 38 });
  d(at(-1, low + (thin ? 30 : 38)), at(1, low + (thin ? 30 : 38)), 0, 'L');
  g.line([-1, q.mid(0)], at(-1, low + 42), 'ex').line([1, 0], at(1, low + 42), 'ex');
  if (!thin) g.note(w - 8, h - 8, 'thin lines: set by eye ≈', 'end');
  return g;
}
function winged(C, p, w, h) {
  const all = q => {
      const [rf, rh] = S.ROOT[q.sort],
        B = q.W / 2,
        A = S.forewing(q).map(a => [a[0] + B * 0.8, a[1] + rf * q.L]),
        H = S.hindwing(q).map(a => [a[0] + B * 0.75, a[1] + rh * q.L]);
      return { A, H, B, L: q.L };
    },
    q = all(p),
    o = all(C.b.q),
    flip = P => P.map(a => [-a[0], a[1]]),
    xs = Math.max(...q.A.map(a => a[0]), ...q.H.map(a => a[0])),
    y1 = Math.max(p.L / 2, ...q.A.map(a => a[1])),
    y0 = Math.min(-p.L / 2, ...q.H.map(a => a[1])),
    thin = w < NARROW,
    g = new Sheet(
      w,
      h,
      [
        [-xs, y0],
        [xs, y1],
      ],
      thin ? [30, 26, 30, 30] : [110, 34, 110, 40],
    ),
    was = C.k.some(k => Math.abs(p[k.id] / k.s - 1) > 0.004),
    trunk = q => {
      const L = q.L,
        B = q.B,
        // half its width along its length: head, chest, belly, as the ink has them
        [hr, hl, br, bp, bk] =
          p.sort < 1 ? [0.62, 0.12, 0.62, 2, 0.45] : p.sort < 2 ? [0.62, 0.12, 0.92, 2.4, 0.86] : [0.86, 0.13, 0.92, 1.7, 0.9],
        R = [],
        bump = (y, m, h) => Math.sqrt(Math.max(0, 1 - ((y - m) / h) ** 2)),
        N = 60;
      for (let i = 0; i <= N; i++) {
        const y = 0.5 - i / N,
          t = Math.min(1, Math.max(0, (0.12 - y) / 0.62)),
          belly = y < 0.14 ? br * (1 - bk * t ** bp) * Math.min(1, Math.sqrt((y + 0.5) / 0.03)) : 0;
        R.push([B * Math.max(hr * bump(y, 0.5 - hl / 2, hl * 0.56), bump(y, 0.24, 0.165), belly), y * L]);
      }
      return [...R, ...flip(R).reverse()];
    };
  if (was)
    for (const s of [1, -1])
      g.path(
        o.H.map(a => [a[0] * s, a[1]]),
        'gh',
        true,
      ).path(
        o.A.map(a => [a[0] * s, a[1]]),
        'gh',
        true,
      );
  for (const f of [a => a, flip]) {
    g.path(f(q.H), 'fi', true).hatch(f(q.H), -45, 7).path(f(q.H), 'ob', true);
    g.path(f(q.A), 'fi', true).hatch(f(q.A), 45, 7).path(f(q.A), 'ob', true);
  }
  const t = trunk(q);
  g.path(t, 'fi', true).hatch(t, 0, 5).path(t, 'ob', true);
  if (was) g.path(trunk(o), 'gh', true);
  const d = (a, b, off, id, o = {}) => g.dim(a, b, off, T(C, id, p), 'hot', { k: id, flat: 1, ...o }),
    [rf, rh] = S.ROOT[p.sort],
    [af, ah] = S.ANGLE.map(a => a[p.sort]),
    dir = (a, l, x, y) => [x + l * Math.cos((a * Math.PI) / 180), y + l * Math.sin((a * Math.PI) / 180)],
    // where a wing is widest, across it
    wide = (P, L) => {
      const n = P.length / 2;
      let best = 0,
        k = 0;
      for (let i = 0; i < n; i++) {
        const a = P[i],
          b = P[P.length - 1 - i],
          l = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (l > best) [best, k] = [l, i];
      }
      return [P[k], P[P.length - 1 - k]];
    },
    r1 = [q.B * 0.8, rf * p.L],
    r2 = [q.B * 0.75, rh * p.L];
  d(
    r1,
    dir(af, p.F, ...r1),
    -(
      Math.max(...q.A.map(a => (a[1] - r1[1]) * Math.cos((af * Math.PI) / 180) - (a[0] - r1[0]) * Math.sin((af * Math.PI) / 180))) * g.s +
      14
    ),
    'F',
    { flat: 0 },
  );
  const [a, b] = wide(flip(q.A));
  d(a, b, 0, 'f', { dx: thin ? 0 : -4 });
  d(r2, dir(ah, p.H, ...r2), 0, 'H', { flat: 0 });
  const [c, e] = wide(flip(q.H));
  d(c, e, 0, 'h');
  d([-(xs + (thin ? 0 : 26 / g.s)), -p.L / 2], [-(xs + (thin ? 0 : 26 / g.s)), p.L / 2], 0, 'L', { dx: thin ? 20 : -30 });
  g.line([0, p.L / 2], [-(xs + 30 / g.s), p.L / 2], 'ex').line([0, -p.L / 2], [-(xs + 30 / g.s), -p.L / 2], 'ex');
  d([-q.B, -p.L * 0.5 - 14 / g.s], [q.B, -p.L * 0.5 - 14 / g.s], 0, 'W', { dx: 52 });
  return g;
}
function flying(C, p, w, h) {
  const out = q => {
      // the same rules as the picture on open wings
      const M = q.M,
        b = Math.cbrt((M * 1e3) / 0.6 / ((4 / 3) * Math.PI * 2)) / 100,
        hr = Math.min(0.8, Math.max(0.3, 0.62 * ((M * 1e3) / 27) ** -0.065)),
        a = 2 * b,
        rh = hr * b,
        H = q.WS / 2,
        arm = Math.max(H - Math.min(q.WL, H), 0.3 * b),
        hl = Math.max(0.05 * b, H - arm),
        N = 40,
        A = [],
        B = [];
      for (let i = 0; i <= N; i++) {
        const z = (i / N) * H,
          t = Math.min(1, Math.max(0, (z - arm) / hl)),
          c = q.S1 * Math.sqrt(Math.max(0, 1 - t * t)),
          s = Math.min(1, z / arm),
          le =
            -0.62 * b - 0.1 * q.S1 - (z <= arm ? 0.18 * q.S1 * s * s * (3 - 2 * s) : 0.18 * q.S1) + 0.3 * q.S1 * t * t + 0.1 * hl * t * t;
        A.push([z, -le]);
        B.push([z, -(le + c)]);
      }
      const hx = 0.8 * a + (q.nk * b * 0.92 + rh) * 0.9;
      return {
        b,
        a,
        rh,
        H,
        wing: [...A, ...B.reverse()],
        hx,
        beak: [hx + rh, hx + rh + q.BL],
        tail: [-0.7 * a, -0.7 * a - q.T],
        tw: 0.22 * b + 0.1 * q.T,
        arm,
      };
    },
    q = out(p),
    o = out(C.b.q),
    flip = P => P.map(a => [-a[0], a[1]]),
    thin = w < NARROW,
    g = new Sheet(
      w,
      h,
      [
        [-q.H, q.tail[1]],
        [q.H, q.beak[1]],
      ],
      thin ? [30, 20, 30, 40] : [80, 26, 80, 46],
    ),
    was = C.k.some(k => Math.abs(p[k.id] / k.s - 1) > 0.004);
  if (was) g.path(o.wing, 'gh', true).path(flip(o.wing), 'gh', true);
  const tail = [
    [q.tw * 0.8, q.tail[0]],
    [q.tw * 2.1, q.tail[1] + p.T * 0.12],
    [0, q.tail[1]],
    [-q.tw * 2.1, q.tail[1] + p.T * 0.12],
    [-q.tw * 0.8, q.tail[0]],
  ];
  g.hatch(tail, 90, 5).path(tail, 'ob', true);
  for (const f of [a => a, flip]) g.path(f(q.wing), 'fi', true).hatch(f(q.wing), 90, 7).path(f(q.wing), 'ob', true);
  const B = oval(0, 0, q.b * 0.92, q.a);
  g.path(B, 'fi', true).hatch(B, 45, 6).path(B, 'ob', true);
  const H = oval(0, q.hx, q.rh * 0.92, q.rh * 1.14);
  g.path(H, 'fi', true).hatch(H, 45, 6).path(H, 'ob', true);
  g.path(
    [
      [q.rh * 0.22, q.beak[0]],
      [0, q.beak[1]],
      [-q.rh * 0.22, q.beak[0]],
    ],
    'ob',
    true,
  );
  const d = (a, b, off, id, o = {}) => g.dim(a, b, off, T(C, id, p), 'hot', { k: id, flat: 1, ...o }),
    y = (g.oy - (h - (thin ? 14 : 16))) / g.s,
    m = Math.max(...q.wing.map(a => a[1]));
  d([-q.H, y], [q.H, y], 0, 'WS');
  d([q.arm, m + 16 / g.s], [q.H, m + 16 / g.s], 0, 'WL');
  d([-q.arm * 0.92, q.wing[5][1]], [-q.arm * 0.92, q.wing[5][1] - p.S1], 0, 'S1', { dx: thin ? -30 : -44 });
  d([0, q.beak[0]], [0, q.beak[1]], thin ? -14 : -18, 'BL', { dx: thin ? -30 : -42 });
  d([0, q.tail[0]], [0, q.tail[1]], thin ? -26 : -34, 'T', { dx: 40 });
  g.label(g.X(0), g.Y(-q.a * 0.45), hv({ k: C.k }, 'M', p), 'hot', 'M');
  return g;
}
const PLAN = { shark, fish, winged, flying };
export const bodyPlan = (C, p, w, h) => {
  const g = PLAN[C.b.kind](C, p, w, h);
  g.low = h < 262;
  return g;
};
