// Walking, as working drawings: a leg that hangs, how it swings by itself, how muscles hurry it, when each foot is down, and the arc over a stiff leg.
import { page, Sheet, say, hv, cl, rect, NARROW } from './kit.js';
import { legs, pace, time, down } from '../laws/walk.js';
import { often, BALLS, low } from './pulse.js';
const rad = Math.PI / 180;
// a leg of length L that hangs from x, y, bent a little at knee and heel, as an outline
function limb(g, L, c = 'ob', x = 0, y = 0) {
  const A = [
    [-0.115, 0],
    [-0.1, -0.24],
    [-0.055, -0.46],
    [-0.05, -0.72],
    [-0.03, -0.92],
    [-0.13, -0.975],
    [-0.13, -1],
    [0.045, -1],
    [0.045, -0.93],
    [0.03, -0.72],
    [0.06, -0.46],
    [0.12, -0.24],
    [0.13, 0],
  ].map(q => [x + q[0] * L, y + q[1] * L]);
  if (c === 'ob') g.hatch(A, 45, 9);
  return g.path(A, c, true).circ(x, y, 0.05 * L, c);
}
// a bird's leg laid in one line: a thick thigh and shin, the heel high up, a thin bone down to the toes
function shank(g, L, c = 'ob', x = 0, y = 0) {
  const A = [
    [-0.12, 0],
    [-0.13, -0.16],
    [-0.085, -0.29],
    [-0.1, -0.4],
    [-0.035, -0.62],
    [-0.035, -0.69],
    [-0.018, -0.74],
    [-0.018, -0.955],
    [-0.17, -0.985],
    [-0.17, -1],
    [0.07, -1],
    [0.07, -0.985],
    [0.018, -0.955],
    [0.018, -0.74],
    [0.035, -0.69],
    [0.035, -0.62],
    [0.075, -0.4],
    [0.065, -0.29],
    [0.11, -0.16],
    [0.12, 0],
  ].map(q => [x + q[0] * L, y + q[1] * L]);
  if (c === 'ob') g.hatch(A, 45, 9);
  return g.path(A, c, true).circ(x, y, 0.05 * L, c);
}
const legOf = C => (C.walker.bird ? shank : limb);
const swing = (g, T, a, x, y, draw) => {
  g.o += `<g class="swing" style="--t:${T.toFixed(4)}s;--n:${often(T)};--a:${a}deg;transform-origin:${g.X(x).toFixed(1)}px ${g.Y(y).toFixed(1)}px">`;
  draw();
  g.o += '</g>';
};
export const walk = {
  // the leg, somebody beside it, and the legs of all the others
  leg(C, i, v, p, w, h) {
    const L = p.L,
      SHARE = C.walker.its.share,
      man = L > 0.3,
      ball = man ? null : BALLS.reduce((m, q) => (Math.abs(Math.log(q[0] / (L * 0.5))) < Math.abs(Math.log(m[0] / (L * 0.5))) ? q : m)),
      side = man ? 1.7 : L * 0.9,
      H = Math.max(L * 1.06, man ? 1.7 : ball[0]),
      g = new Sheet(
        w,
        h,
        [
          [-L * 0.45 - side * 0.8, 0],
          [L * 0.8, H],
        ],
        [30, 26, 210, 44],
      ),
      x = -L * 0.4 - side * 0.5;
    g.ground(-L * 0.45 - side * 0.8, L * 0.8);
    legOf(C)(g, L, 'ob', 0, L);
    if (man) g.person(x, 0);
    else {
      g.circ(x, ball[0] / 2, ball[0] / 2, 'gh');
      g.note(g.X(x), low(g, h), ball[1]);
    }
    g.dim([-L * 0.13, 0], [-L * 0.13, L], -20, legs(L), 'hot', { flat: 1, k: 'L', dx: -24 });
    // it swings as if all of it hung here
    g.circ(0, L * (1 - SHARE), 0.022 * L, 'se');
    g.note(g.X(0.13 * L) + 14, g.Y(L * (1 - SHARE)) + 5, w < NARROW ? 'like a weight here' : `it swings like a weight hung here`, 'start');
    return g;
  },
  // it hangs and swings by itself: from behind to in front takes half of a whole swing
  free(C, i, v, p, w, h) {
    const L = p.L,
      SHARE = C.walker.its.share,
      limb = legOf(C),
      a = 24,
      g = new Sheet(
        w,
        h,
        [
          [-L * 0.62, -L * 1.02],
          [L * 0.62, 0.1 * L],
        ],
        [40, 20, 40, 52],
      ),
      T = 2 * v[2],
      R = L * 1.0,
      arc = Array.from({ length: 31 }, (_, k) => [
        R * Math.sin((-a + (2 * a * k) / 30) * rad),
        -R * Math.cos((-a + (2 * a * k) / 30) * rad),
      ]);
    g.line([-L * 0.4, 0.06 * L], [L * 0.4, 0.06 * L]).hatch(rect(-L * 0.4, 0.06 * L, L * 0.8, 0.05 * L), 45, 6);
    g.path(arc, 'di out');
    g.tip(g.X(arc[0][0]), g.Y(arc[0][1]), Math.PI - a * rad * 0.4, 'out');
    g.o += `<g transform="rotate(${a} ${g.X(0).toFixed(1)} ${g.Y(0).toFixed(1)})">`;
    limb(g, L, 'gh');
    g.o += '</g>';
    swing(g, T, a, 0, 0, () => {
      limb(g, L);
      g.circ(0, -SHARE * L, 0.022 * L, 'se');
    });
    g.label(w / 2, h - 16, `from behind to in front: ${say(C, i, v, p)}`, 'out');
    g.label(
      cl(g.X(L * 0.5) + 60, 0, w - 92),
      g.Y(-L * 0.3),
      hv(C, 'g', p).replace('it walks on ', w < NARROW ? 'on ' : 'pulled as on '),
      'hot',
      'g',
    );
    g.label(cl(g.X(-L * 0.5) - 50, 60, w), g.Y(-L * 0.3), legs(L), 'hot', 'L');
    return g;
  },
  // left the leg that only hangs, right the one that walks, each in its own time
  air(C, i, v, p, w, h) {
    const L = 1,
      limb = legOf(C),
      a = 24,
      g = new Sheet(
        w,
        h,
        [
          [-0.62, -1.02],
          [2.02, 0.1],
        ],
        [30, 20, 30, 100],
      ),
      one = (x, T, c) => {
        g.line([x - 0.4, 0.06], [x + 0.4, 0.06]).hatch(rect(x - 0.4, 0.06, 0.8, 0.05), 45, 6);
        swing(g, 2 * T, a, x, 0, () => limb(g, L, c, x, 0));
      };
    one(0, v[2], 'gh');
    one(1.4, v[3], 'ob');
    // both times on one line
    const X0 = w * 0.08,
      W = w * 0.84,
      most = Math.max(v[2], v[3]),
      bar = (y, t, c, s, k) => {
        const z = (t / most) * W;
        g.o += `<rect class="${c}" x="${X0.toFixed(1)}" y="${(y - 7).toFixed(1)}" width="${z.toFixed(1)}" height="14"/>`;
        g.label(cl(X0 + z / 2, 90, w - 90), y, s, k ? 'hot' : 'out', k);
      };
    bar(h - 62, v[2], 'gh', w < NARROW ? `only hangs: ${time(v[2])}` : `if it only hung: ${time(v[2])} ≈`);
    bar(h - 28, v[3], 'ob', w < NARROW ? `walks: ${time(v[3])}` : `when it walks: ${time(v[3])}`, 'q');
    return g;
  },
  // which foot is down, and when: two strides, one line for each foot
  stride(C, i, v, p, w, h) {
    const g = page(w, h),
      s = C.walker,
      two = s.bird || s.n === 'Homo sapiens',
      lag = s.ord === 'Primates' ? 0.75 : 0.25,
      F = two
        ? [
            ['left foot', 0],
            ['right foot', 0.5],
          ]
        : [
            ['left hind', 0],
            ['left fore', lag],
            ['right hind', 0.5],
            ['right fore', lag + 0.5],
          ],
      a = w < NARROW ? 92 : 128,
      b = w - 22,
      y0 = 46,
      dy = (h - y0 - 66) / F.length,
      X = t => a + ((b - a) * t) / 2;
    F.forEach(([n, at], j) => {
      const y = h - (y0 + dy * (j + 0.5)),
        z = Math.min(26, dy * 0.56);
      g.note(a - 10, h - y + 5, n, 'end');
      g.path(
        [
          [a, y],
          [b, y],
        ],
        'ax',
      );
      for (let k = -2; k < 3; k++) {
        const t0 = Math.max(0, k + at),
          t1 = Math.min(2, k + at + p.d);
        if (t1 - t0 < 1e-3) continue;
        g.box(X(t0), y - z / 2, X(t1) - X(t0), z, 'ob', 45, 7);
      }
    });
    const yb = h - 42;
    g.dim([X(0), h - yb], [X(1), h - yb], 0, say(C, i, v, p), 'out', { flat: 1 });
    // one stretch in the air, and one on the ground
    const top = h - y0 + 8;
    g.dim([X(1), top], [X(1 + p.d), top], 0, `down ${down(p.d)}`, 'hot', { flat: 1, k: 'd' });
    if (X(0.4) - X(0) > 60) g.note((X(p.d) + X(1)) / 2 - 12, h - top + 5, w < NARROW ? '' : `in the air ${time(v[3])}`);
    g.note(
      b,
      h - 10,
      two
        ? `on average ${(2 * p.d).toFixed(1)} feet are down`
        : `on average ${(4 * p.d).toFixed(1)} of its feet are down${w < NARROW ? '' : '; their order ≈'}`,
      'end',
    );
    return g;
  },
  // over a stiff leg its hip goes round in an arc; at this speed its weight only just keeps it on it
  top(C, i, v, p, w, h) {
    const L = p.L,
      a = 27,
      g = new Sheet(
        w,
        h,
        [
          [-L * 0.95, 0],
          [L * 0.95, L * 1.34],
        ],
        [40, 24, 40, 44],
      ),
      at = (t, r = L) => [-r * Math.sin(t * rad), r * Math.cos(t * rad)],
      arc = Array.from({ length: 41 }, (_, k) => at(-a + (2 * a * k) / 40));
    g.ground(-L * 0.95, L * 0.95);
    for (const t of [-a, a]) g.line([0, 0], at(t), 'gh').circ(...at(t), 0.045 * L, 'gh');
    g.path(arc, 'di out');
    // where it would fly to without its weight
    g.line([0, L], [-L * 0.86, L], 'gh')
      .line([0, 0], [0, L], 'ob')
      .circ(0, L, 0.06 * L, 'ob');
    g.arrow([0, L], [-L * 0.55, L], 'out');
    g.arrow([0, L], [0, L * 0.58], '');
    g.label(cl(g.X(-L * 0.3), 90, w - 90), g.Y(L) - 24, say(C, i, v, p), 'out');
    g.note(cl(g.X(0) + 12, 0, w - 130), g.Y(L * 0.66), 'its weight', 'start');
    g.dim([0, 0], [0, L], 0, legs(L), 'hot', { flat: 1, k: 'L', dx: 8, dy: g.s * L * 0.3 });
    g.note(
      w - 8,
      h - 9,
      w < NARROW ? `people run from ${pace(0.7 * v[1])} ≈` : `people start to run at 0.7 of it: ${pace(0.7 * v[1])} ≈`,
      'end',
    );
    g.label(cl(g.X(L * 0.72), 0, w - 96), g.Y(L * 1.2), hv(C, 'g', p).replace('it walks on ', 'on '), 'hot', 'g');
    return g;
  },
};
