// Smelling, as working drawings: what the nose needs, what the wind takes along, how far it spreads. Every width is worked out, none is painted.
import { page, Sheet, say, hv, cl, NARROW } from './kit.js';
import { NO, WIDE, TALL, byNose, count, far, soon, reach, thin } from '../laws/smell.js';
import { BALLS, low } from './pulse.js';
const YOU = byNose['homo-sapiens'],
  // points spread evenly but not in rows (the golden angle), always the same ones
  seeds = n => Array.from({ length: n }, (_, i) => [Math.sqrt((i + 0.5) / n), i * 2.399963]),
  // a half egg on the ground: half as wide, how tall
  egg = (x, y, a, b, n = 60) =>
    Array.from({ length: n + 1 }, (_, i) => [x + a * Math.cos((Math.PI * i) / n), y + b * Math.sin((Math.PI * i) / n)]),
  // the smallest round number of metres that gives a scale of a good length
  round = m => [1, 2, 5, 10].map(q => q * 10 ** Math.floor(Math.log10(m))).findLast(q => q <= m);
// a drop on the ground at x, y, as tall as h (all in the drawing's own units)
function drop(g, x, y, h, c = 'ob') {
  g.path(
    Array.from({ length: 25 }, (_, i) => [x - h * 1.1 * Math.cos((Math.PI * i) / 24), y + h * Math.sin((Math.PI * i) / 24)]),
    c,
    true,
  );
}
export const smell = {
  // one cubic centimetre of air, and all ten noses on one ruler
  needs(C, i, v, p, w, h) {
    const g = page(w, h),
      s = C.nose,
      thinPage = w < NARROW,
      a = w * (thinPage ? 0.08 : 0.1),
      b = w * 0.93,
      y = h * 0.27,
      [lo, hi] = [6, 13],
      X = k => a + ((b - a) * (cl(Math.log10(k), lo, hi) - lo)) / (hi - lo),
      // the cube
      e = Math.min(h * 0.3, w * 0.2),
      cx = w * (thinPage ? 0.12 : 0.24),
      cy = h * 0.5,
      q = e * 0.34,
      P = [
        [cx, cy],
        [cx + e, cy],
        [cx + e, cy + e],
        [cx, cy + e],
      ];
    g.path(P, 'ob', true);
    g.path([P[3], [cx + q, cy + e + q], [cx + e + q, cy + e + q], P[2]], 'ob').path(
      [[cx + e + q, cy + e + q], [cx + e + q, cy + q], P[1]],
      'ob',
    );
    // one dot for each tenfold more than ten thousand would be too few to see: the more it needs, the more dots
    const n = Math.round(cl((Math.log10(p.K) - 5) * 9, 1, 90));
    for (const [r, t] of seeds(n)) g.circ(cx + e / 2 + r * e * 0.46 * Math.cos(t), cy + e / 2 + r * e * 0.46 * Math.sin(t), 1.4, 'se');
    g.dim([cx, cy], [cx + e, cy], 20, '1 cm', '', { flat: 1 });
    const tx = cx + e + q + w * 0.045;
    g.label(cl(tx + w * 0.17, 100, w - 100), g.Y(cy + e * 0.95), say(C, i, v, p) + ' molecules', 'hot', 'K');
    g.note(
      tx,
      g.Y(cy + e * 0.45),
      thinPage ? `1 in ${count(thin(p.K))} of the air` : `1 molecule in ${count(thin(p.K))} of the air`,
      'start',
    );
    // the ruler: every nose here
    g.path(
      [
        [a, y],
        [b, y],
      ],
      'ob',
    );
    for (let k = lo; k <= hi; k++) {
      g.path(
        [
          [X(10 ** k), y],
          [X(10 ** k), y - 9],
        ],
        'ob',
      );
      if (!((k - lo) % (thinPage ? 3 : 1)))
        g.note(X(10 ** k), g.Y(y) + 26, 10 ** (k % 3) + (k % 3 ? '' : [' million', ' billion', ' trillion'][k / 3 - 2]));
    }
    for (const o of NO)
      g.path(
        [
          [X(o.K), y],
          [X(o.K), y + (o === s ? 20 : 12)],
        ],
        o === s ? 'ob' : o === YOU ? 'gh' : 'th',
      );
    g.circ(X(p.K), y, 5.5, 'se');
    g.path(
      [
        [X(p.K), y + 6],
        [X(p.K), y + 30],
      ],
      'di hot',
    );
    g.note(w - 8, h - 9, s === YOU ? 'marks: ten noses' : 'marks: ten noses; dashed: ours', 'end');
    g.note(a, g.Y(y) - 38, 'finer', 'start');
    g.note(b, g.Y(y) - 38, 'duller', 'end');
    return g;
  },
  // the wind that passes over the drop in one second, cut into metres
  lay(C, i, v, p, w, h) {
    const u = p.u,
      n = Math.max(1, Math.ceil(u)),
      g = new Sheet(
        w,
        h,
        [
          [-0.12 * n, -0.05 * n],
          [n * 1.08, n * 0.42],
        ],
        [30, 62, 30, 66],
      ),
      t = 0.26 * n;
    g.ground(-0.12 * n, n * 1.08);
    drop(g, 0, 0, 0.022 * n);
    // each metre holds the same share: as many dots in each, more for a stronger drop or a weaker wind
    const m = Math.round(cl(16 + 7 * Math.log10(v[1] / 2.3e15), 1, 44));
    for (let k = 0; k < u; k++) {
      const z = Math.min(1, u - k),
        P = [
          [k, 0],
          [k + z, 0],
          [k + z, t],
          [k, t],
        ];
      if (!k) g.hatch(P, 45, 9);
      g.path(P, k ? 'th' : 'ob', true);
      if (n > 9 && k % 2) continue;
      seeds(m).forEach(([r, a], j) => {
        const x = k + (((j * 0.618034 + k * 0.31) % 1) * 0.86 + 0.07) * z,
          y = t * (0.1 + 0.72 * r * Math.abs(Math.sin(a)));
        if (x < k + z) g.circ(x, y, 1.5 / g.s, 'se');
      });
    }
    g.dim([0, t], [u, t], -26, `${far(p.u)} in a second`, 'hot', { flat: 1, k: 'u' });
    g.dim([0, 0], [Math.min(1, u), 0], 30, u < 1 ? far(u) : '1 m', '', { flat: 1 });
    g.label(cl(g.X(0) + 30, 60, w - 60), g.Y(0.022 * n) - 20, hv(C, 'q', p), 'hot', 'q');
    g.label(cl(g.X(0.5) + w * 0.34, 172, w - 172), h - 16, say(C, i, v, p) + ' molecules in each', 'out');
    return g;
  },
  // straight against the wind: over how much of the air the scent may be spread, with somebody beside it
  spread(C, i, v, p, w, h) {
    const x = v[3],
      a = WIDE * x,
      b = TALL * x,
      man = a > 0.35 ? 1.7 : 0,
      ball = man ? 0 : BALLS.reduce((m, q) => (Math.abs(Math.log(q[0] / a)) < Math.abs(Math.log(m[0] / a)) ? q : m)),
      side = man ? Math.max(1.7 * 0.34, a * 0.16) : ball[0] * 0.62,
      g = new Sheet(
        w,
        h,
        [
          [-a, 0],
          [a + side * 2, Math.max(b, man, ball ? ball[0] : 0)],
        ],
        [46, 40, 40, 62],
      ),
      P = egg(0, 0, a, b);
    g.hatch(P, 45, 9);
    for (const [r, t] of seeds(130)) {
      const y = Math.abs(Math.sin(t)) * r * b;
      g.circ(Math.cos(t) * r * a, y, 1.5 / g.s, 'se');
    }
    g.path(P, 'ob');
    // as it was before anybody pulled
    const x0 = C.nose.r;
    if (Math.abs(x0 / x - 1) > 0.05 && x0 < x) g.path(egg(0, 0, WIDE * x0, TALL * x0), 'gh');
    g.ground(-a * 1.04, a + side * 2);
    if (man) g.person(a + side, 0);
    else {
      g.circ(a + side, ball[0] / 2, ball[0] / 2, 'ob');
      g.note(cl(g.X(a + side), 0, w - 60), low(g, h), ball[1]);
    }
    g.dim([-a, 0], [a, 0], 30, far(2 * a), 'out', { flat: 1 });
    g.dim([-a, 0], [-a, b], -20, far(b), 'out', { flat: 1 });
    g.label(g.X(0), g.Y(b * 0.45), say(C, i, v, p), 'out');
    g.label(cl(g.X(0), 120, w - 120), 20, `${count(p.K)} in each cm³`, 'hot', 'K');
    return g;
  },
  // from above and from the side, both to one scale: how far until the scent is spread that thin
  reach(C, i, v, p, w, h) {
    const x = v[3],
      a = WIDE * x,
      b = TALL * x,
      gap = x * 0.075,
      top = 2 * a + gap + b,
      g = new Sheet(
        w,
        h,
        [
          [0, -gap * 0.2],
          [x * 1.06, top],
        ],
        [44, 46, 34, 58],
      ),
      y = b + gap + a, // the middle line of the view from above
      N = 260;
    // the scent: as many dots in every metre, for the wind takes them all along; so they stand thinner the farther they are
    for (let j = 0; j < N; j++) {
      const X = ((j + 0.5) / N) * x,
        [r, t] = [Math.sqrt((j * 0.754877) % 1), j * 2.399963];
      g.circ(X, y + WIDE * X * r * Math.cos(t), 1.3 / g.s, 'se');
      g.circ(X, TALL * X * r * Math.abs(Math.sin(t)), 1.3 / g.s, 'se');
    }
    g.path(
      [
        [x, y + a],
        [0, y],
        [x, y - a],
      ],
      'ob',
    ).path(
      [
        [0, y],
        [x * 1.05, y],
      ],
      'ax',
    );
    g.path(
      [
        [0, 0],
        [x, b],
        [x, 0],
      ],
      'ob',
    ).ground(0, x * 1.05);
    drop(g, 0, 0, 5 / g.s);
    g.circ(0, y, 4 / g.s, 'ob');
    g.dot(x, y).dot(x, 0);
    // where we smell the same drop in the same wind, and the scale
    const o = C.nose === YOU ? 0 : reach(YOU.K, undefined, p.q, p.u);
    if (o && o < x * 0.97 && o > x * 0.03) {
      g.path(
        [
          [o, 0],
          [o, y + a * 0.98],
        ],
        'gh',
      );
      g.note(cl(g.X(o) + 8, 0, w - 120), g.Y(y - a) + 4, `we smell it up to ${far(o)}`, 'start');
    }
    g.dim([0, 0], [x, 0], 32, say(C, i, v, p), 'out', { flat: 1 });
    g.label(cl(g.X(0) + 34, 50, w), g.Y(y) - 34, hv(C, 'q', p), 'hot', 'q');
    g.label(cl(g.X(x * 0.36), 60, w - 60), 22, `wind ${hv(C, 'u', p)}`, 'hot', 'u');
    g.arrow([x * 0.16, y + a * 0.86], [x * 0.34, y + a * 0.86], 'th');
    g.note(w - 8, h - 9, o && (o >= x * 0.97 || o <= x * 0.03) ? `we smell it up to ${far(o)}` : '', 'end');
    g.note(8, h - 9, w < NARROW ? '' : 'above: from above; below: from the side', 'start');
    return g;
  },
  // what comes past its nose, from the moment when the drop falls
  when(C, i, v, p, w, h) {
    const g = page(w, h),
      a = w * 0.07,
      b = w * 0.95,
      t = v[4],
      // the paper holds a third more time than the way takes, and always a few bursts
      T = Math.max(t * 1.45, t + 1.8),
      X = s => a + ((b - a) * s) / T,
      y = h * 0.34,
      A = h * 0.3,
      // bursts of a tenth of a second, half a second apart; for a long way only as many as can be told apart
      step = Math.max(0.5, T / 70),
      L = [];
    let k = 0;
    for (let s = t; s < T; s += step, k++) {
      const z = A * (0.35 + 0.65 * ((k * 0.618034) % 1)),
        d = step / 5;
      L.push([X(s), y], [X(s + d * 0.25), y + z], [X(Math.min(T, s + d)), y + z * 0.25], [X(Math.min(T, s + d * 1.6)), y]);
    }
    g.path([[a, y], ...L, [b, y]], 'ob');
    g.path(
      [
        [X(t), y - 4],
        [X(t), y + A * 1.3],
      ],
      'gh',
    );
    const u = round(T / 3);
    for (let s = 0; s <= T * 1.0001; s += u) {
      g.path(
        [
          [X(s), y],
          [X(s), y - 8],
        ],
        'ob',
      );
      g.note(X(s), g.Y(y) + 25, s ? soon(s) : '0');
    }
    drop(g, X(0), y, 7);
    g.note(X(0) - 8, g.Y(y) + 48, 'the drop falls', 'start');
    g.dim(
      [X(0), y + A * 1.15],
      [X(t), y + A * 1.15],
      0,
      say(C, i, v, p),
      'out',
      X(t) - X(0) > 90 ? { flat: 1 } : { flat: 1, dx: 24 + say(C, i, v, p).length * 5 },
    );
    g.label(cl(X(t / 2), 70, w - 70), g.Y(y + A * 1.15) - 30, `${hv(C, 'u', p)}`, 'hot', 'u');
    g.note((X(t) + b) / 2, h - 12, step > 0.5 ? 'bursts, more than drawn ≈' : 'bursts, not a steady scent ≈');
    if (X(t) - X(0) > 120) g.note(X(t / 2), g.Y(y) - 40, 'clean air');
    return g;
  },
};
