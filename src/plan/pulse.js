// Working drawings of a heart that never stops: a weight and what is pumped for it, the pulse on moving paper, a weight on a string that
// swings in time with it, the blood of one beat as a ball, how high one beat could lift the whole animal, and a life laid out in years.
import { Sheet, page, say, hv, cl, rect, oval, NARROW } from './kit.js';
import { cube } from './heat.js';
import { long } from './many.js';
import { YEAR, bn, bpm, years } from '../laws/beat.js';
const G = 9.81;
// things that anybody has held, and how wide they are
export const BALLS = [
  [0.0013, 'a pinhead'],
  [0.006, 'a peppercorn'],
  [0.016, 'a marble'],
  [0.0427, 'a golf ball'],
  [0.067, 'a tennis ball'],
  [0.22, 'a football'],
  [0.65, 'a gym ball'],
];
export const low = (g, h) => Math.min(h - 14, g.Y(0) + 32),
  // something that moves in time: for a dozen seconds, then it rests
  often = t => Math.ceil(12 / t),
  litres = V =>
    V >= 995 ? +(V / 1e3).toPrecision(2) + ' m³' : V >= 0.995 ? +V.toPrecision(2) + ' litres' : +(V * 1e3).toPrecision(2) + ' mL';
export const beat = {
  // its weight as a cube of water, and beside it all that its heart moves in one minute
  self(C, i, v, p, w, h) {
    const a = Math.cbrt(p.M / 1000),
      V = (v[3] / 1e3) * v[1], // litres in a minute
      b = Math.cbrt(V / 1000),
      x = a * 1.3 + Math.max(a, b) * 0.75,
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [x + b * 1.3, Math.max(a, b) * 1.18],
        ],
        [96, 26, 60, 46],
      );
    g.ground(-a * 0.3, x + b * 1.4);
    cube(g, 0, 0, a);
    cube(g, x, 0, b, 'ob out', 90, 9);
    g.label(Math.max(58, g.X(0) - 50), g.Y(a / 2), hv(C, 'M', p).replace('weighs ', ''), 'hot', 'M');
    g.note(g.X(a * 0.6), low(g, h), 'as much water');
    g.note(cl(g.X(x + b * 0.6), 100, w - 104), low(g, h), 'blood its heart moves in a minute');
    g.label(cl(g.X(x + b * 0.6), 60, w - 60), g.Y(b * 1.18) - 16, litres(V) + ' ≈', 'out');
    return g;
  },
  // the pulse on paper that runs at one speed for all: so many seconds from side to side
  rate(C, i, v, p, w, h) {
    const g = page(w, h),
      T = v[2],
      S = w < NARROW ? 2 : 4, // seconds across
      k = w / S,
      y = h * 0.46,
      H = Math.min(h * 0.3, 90),
      n = Math.ceil(S / T) + 1,
      // a beat narrower than the drawing of one is squeezed
      u = Math.min(T * k, 74),
      one = [
        [0.0, 0],
        [0.12, 0],
        [0.18, 0.09],
        [0.25, 0.02],
        [0.33, 0],
        [0.37, -0.1],
        [0.43, 1],
        [0.49, -0.24],
        [0.53, 0],
        [0.66, 0.02],
        [0.76, 0.17],
        [0.86, 0.01],
        [1, 0],
      ],
      P = [];
    // the paper: a line for each second, a thin one for each fifth
    for (let q = 0; q <= S * 5; q++) g.line([(q * k) / 5, 34], [(q * k) / 5, h - 30], q % 5 ? 'th' : 'di');
    for (let q = 0; q <= n; q++) for (const [a, b] of one) P.push([q * T * k + a * u, y + b * H]);
    g.o += `<g class="run" style="--t:${T.toFixed(4)}s;--n:${often(T)};--x:${(-T * k).toFixed(2)}px">`;
    g.path(P, 'ob');
    g.o += '</g>';
    // the middle one of its group and weight
    const f0 = C.beat.its.pace / p.M ** 0.25,
      r = v[1] / f0;
    g.label(w / 2, 22, say(C, i, v, p), 'out');
    g.label(cl(w * 0.24, 70, w), h - 14, hv(C, 'M', p).replace('weighs ', ''), 'hot', 'M');
    g.label(
      cl(w * 0.72, 0, w - 96),
      h - 14,
      Math.abs(r - 1) < 0.03 ? 'as fast as its weight asks' : `${+r.toPrecision(2)}× what its weight asks`,
      'hot',
      'c',
    );
    g.note(w - 8, h - 40, `${S} seconds from side to side`, 'end');
    return g;
  },
  // a weight on a string: one swing, there and back, takes as long as one beat when the string is g (T ÷ 2π)² long
  gap(C, i, v, p, w, h) {
    const T = v[2],
      L = G * (T / (2 * Math.PI)) ** 2,
      A = 13,
      s = Math.sin((A * Math.PI) / 180),
      c = Math.cos((A * Math.PI) / 180),
      g = new Sheet(
        w,
        h,
        [
          [-L * 0.62, 0],
          [L * 0.62, -L * 1.16],
        ],
        [30, 46, 30, 20],
      ),
      R = 0.075 * L,
      X = g.X(0),
      Y = g.Y(0);
    g.ground(-L * 0.4, L * 0.4, 0, true);
    for (const q of [-1, 1]) g.line([0, 0], [q * s * L, -c * L], 'gh').circ(q * s * L, -c * L, R, 'gh');
    const arc = Array.from({ length: 21 }, (_, q) => {
      const a = ((q / 10 - 1) * A * Math.PI) / 180;
      return [L * Math.sin(a), -L * Math.cos(a)];
    });
    g.path(arc, 'di');
    g.o += `<g class="swing" style="--t:${T.toFixed(4)}s;--n:${often(T)};--a:${A}deg;transform-origin:${X.toFixed(1)}px ${Y.toFixed(1)}px">`;
    g.line([0, 0], [0, -L + R], 'ob')
      .hatch(oval(0, -L, R, R), 45, 5)
      .circ(0, -L, R);
    g.o += '</g>';
    g.dim([-L * 0.3, 0], [-L * 0.3, -L], 0, long(L), '', { flat: 1, dx: -26 });
    g.label(X, 14, 'there and back: ' + say(C, i, v, p), 'out');
    g.label(cl(X + Math.max(70, L * 0.42 * g.s), 0, w - 50), g.Y(-L * 0.42), hv(C, 'M', p).replace('weighs ', ''), 'hot', 'M');
    g.note(X, h - 6, 'a weight on a string, swinging in time with its heart');
    return g;
  },
  // the blood of one beat, as a ball, beside something as wide that anybody knows
  blood(C, i, v, p, w, h) {
    const d = Math.cbrt((6 * v[3] * 1e-6) / Math.PI),
      [b, n] = BALLS.reduce((x, y) => (Math.abs(Math.log(y[0] / d)) < Math.abs(Math.log(x[0] / d)) ? y : x)),
      m = Math.max(b, d),
      x = d / 2 + m * 0.55 + b / 2,
      g = new Sheet(
        w,
        h,
        [
          [-d / 2, 0],
          [x + b / 2, m],
        ],
        [84, 54, 96, 44],
      );
    g.ground(-d / 2 - m * 0.2, x + b / 2 + m * 0.2);
    g.hatch(oval(0, d / 2, d / 2, d / 2), 45, 8).circ(0, d / 2, d / 2, 'ob out');
    g.circ(x, b / 2, b / 2, 'gh');
    g.dim([-d / 2, d], [d / 2, d], -14, long(d), 'out');
    g.label(Math.min(g.X(0), w * 0.42), 16, say(C, i, v, p), 'out');
    g.note(cl(g.X(x), 60, w - 60), low(g, h), n + ' ≈');
    g.label(cl(g.X(0), 110, w - 130), low(g, h) - 2, hv(C, 'sv', p) + ' for each kg', 'hot', 'sv');
    return g;
  },
  // the energy of one beat, as a lift: 1 J raises a kilogram by a tenth of a metre
  joule(C, i, v, p, w, h) {
    const H = v[4] / G,
      M = Math.max(H * 1.6, 0.16),
      a = M * 0.42,
      g = new Sheet(
        w,
        h,
        [
          [-a * 1.5, 0],
          [a * 2.1, H + a * 1.3],
        ],
        [40, 24, 60, 40],
      );
    g.ground(-a * 1.4, a * 2);
    // one kilogram of it, whatever the whole weighs: it stands where it was, and where one beat could lift it
    g.box(-a, 0, a, a, 'gh').box(-a, H, a, a, 'ob', 45, 8);
    g.arrow([-a / 2, a * 0.28 < H ? a * 0.1 : 0], [-a / 2, H + a * 0.1], 'out');
    g.note(g.X(-a / 2), g.Y(H + a / 2) + 5, 'all of it');
    g.dim([a * 0.35, 0], [a * 0.35, H], 0, long(H), 'out', { flat: 1, dx: 46 });
    g.label(cl(g.X(a * 1.25), 0, w - 96), g.Y(H + a * 0.95), say(C, i, v, p) + ' a beat', 'out');
    g.label(cl(g.X(a * 1.25), 0, w - 96), g.Y(H + a * 0.95) + 32, `fire ${hv(C, 'w', p)}`, 'hot', 'w');
    g.label(cl(g.X(a * 1.25), 0, w - 96), g.Y(H + a * 0.95) + 64, hv(C, 'M', p).replace('weighs ', ''), 'hot', 'M');
    g.note(w / 2, h - 8, 'one beat could lift all of it this high');
    return g;
  },
  // its long life in years, and beside it that of the middle mammal or bird of its weight
  life(C, i, v, p, w, h) {
    const g = page(w, h),
      { life: N, pace: P, n: kind } = C.beat.its,
      y0 = N / (P / p.M ** 0.25) / YEAR,
      top = Math.max(v[5], y0) * 1.12,
      step = [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find(q => top / q <= 9) || 2000,
      L = 26,
      R = w - 30,
      X = y => L + ((R - L) * y) / top,
      H = Math.min(46, h * 0.15),
      a = h * 0.52,
      b = h * 0.24;
    for (let q = 0; q <= top; q += step) g.line([X(q), b - 14], [X(q), a + H + 12], 'th').note(X(q), h - (b - 32), +q.toPrecision(3) + '');
    g.note(R, h - (b - 50), 'years', 'end');
    g.box(L, a, X(v[5]) - L, H, 'ob out', 45, 7).box(L, b, X(y0) - L, H * 0.7, 'gh');
    g.label(cl(X(v[5]) - 60, 80, w - 80), h - a - H / 2, say(C, i, v, p), 'out');
    g.note(L + 8, h - b - H * 0.35 + 5, `the middle ${kind} of its weight: ` + years(y0) + ' ≈', 'start');
    g.label(cl(w * 0.3, 90, w), h - a - H - 30, bn(p.N) + ' beats', 'hot', 'N');
    g.label(cl(w * 0.74, 0, w - 110), h - a - H - 30, bpm(v[1]), '');
    return g;
  },
};
