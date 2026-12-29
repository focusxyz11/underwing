// Working drawings of a fire that never goes out: a weight and its skin, the air it takes, the fat it lives on, the way the heat leaves.
import { Sheet, page, say, hv, cl, rect, NARROW } from './kit.js';
import { read } from './same.js';
import { copies, long } from './many.js';
import { insectAt, span, lay, sizes, apart } from './insects.js';
import { SKIN, HOT, watt } from '../laws/burn.js';
// a cube, a on a side, with its lower left corner at x, y
export const cube = (g, x, y, a, c = 'ob', ha = 45, gap = 7) => {
    const e = a * 0.3;
    return g
      .box(x, y, a, a, c, ha, gap)
      .path(
        [
          [x, y + a],
          [x + e, y + a + e * 0.6],
          [x + a + e, y + a + e * 0.6],
          [x + a, y + a],
        ],
        c,
      )
      .path(
        [
          [x + a + e, y + a + e * 0.6],
          [x + a + e, y + e * 0.6],
          [x + a, y],
        ],
        c,
      );
  },
  area = m => (m >= 0.1 ? +m.toPrecision(2) + ' m²' : m >= 1e-4 ? +(m * 1e4).toPrecision(2) + ' cm²' : +(m * 1e6).toPrecision(2) + ' mm²'),
  room = L =>
    L >= 999.5
      ? +(L / 1e3).toPrecision(2) + ' m³'
      : L >= 0.995
        ? +L.toPrecision(2) + ' litres'
        : L >= 0.995e-3
          ? +(L * 1e3).toPrecision(2) + ' mL'
          : +(L * 1e6).toPrecision(2) + ' µL';
// where a name stands: close under the ground
const low = (g, h) => Math.min(h - 14, g.Y(0) + 32);
// an insect from above, and beside it as much water and its skin laid flat, all at one scale
function six(C, I, p, w, h) {
  const a = Math.cbrt(p.M / 1000),
    b = Math.sqrt(SKIN * p.M ** (2 / 3)),
    [x0, x1, y] = span(I.A),
    m = w < NARROW ? [26, 34, 26, 44] : [34, 38, 48, 48],
    c = a * 1.75 + b, // the cube, a gap, the skin
    thin = w < h * 1.15,
    // side by side, or the insect over the two
    e = thin
      ? apart(w, h, m, Math.max(c, x1 - x0), 2 * y + Math.max(a * 1.3, b), 78, true)
      : apart(w, h, m, c + x1 - x0, Math.max(2 * y, b), w < NARROW ? 64 : 132),
    at = thin ? [-(x0 + x1) / 2, Math.max(a * 1.3, b) + y + e] : [-x1 - e, Math.max(y, b / 2)],
    X = thin ? -c / 2 : 0,
    S = X + c - b,
    g = new Sheet(
      w,
      h,
      [
        [Math.min(X, x0 + at[0]), 0],
        [Math.max(X + c, x1 + at[0]), Math.max(b, at[1] + y)],
      ],
      m,
    ),
    t = hv(C, 'M', p).replace('weighs ', ''),
    half = t.length * 4.25 + 5;
  lay(g, I.A, ...at);
  sizes(g, I, at, y, long);
  g.ground(X - a * 0.2, X + c);
  cube(g, X, 0, a);
  g.path(rect(S, 0, b, b), 'fi', true)
    .hatch(rect(S, 0, b, b), 90, 9)
    .path(rect(S, 0, b, b), 'ob', true);
  g.label(Math.min(g.X(X + a / 2), g.X(S) - half - 5), g.Y(a * 1.2) - 16, t, 'hot', 'M');
  g.note(g.X(S) - 9, low(g, h), 'as much water', 'end');
  g.note(g.X(S) + 2, low(g, h), 'its skin, flat ≈', 'start');
  const n = area(b * b) + ' ≈';
  g.label(g.X(S + b / 2), b * g.s > n.length * 8.5 + 14 ? g.Y(b / 2) : g.Y(b) - 16, n, '');
  return g;
}
export const burn = {
  // its weight as a cube of water, and its skin laid flat beside it, at one scale
  self(C, i, v, p, w, h) {
    const I = C.burn && insectAt(C.burn, p.M);
    if (I) return six(C, I, p, w, h);
    const a = Math.cbrt(p.M / 1000),
      S = SKIN * p.M ** (2 / 3),
      b = Math.sqrt(S),
      x = a * 2.3,
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [x + b, b],
        ],
        [112, 22, 40, 44],
      );
    g.ground(-a * 0.3, x + b);
    cube(g, 0, 0, a);
    g.path(rect(x, 0, b, b), 'fi', true)
      .hatch(rect(x, 0, b, b), 90, 9)
      .path(rect(x, 0, b, b), 'ob', true);
    g.label(Math.max(58, g.X(0) - 56), g.Y(a / 2), hv(C, 'M', p).replace('weighs ', ''), 'hot', 'M');
    g.note(g.X(a * 0.6), low(g, h), 'as much water');
    g.dim([x, b], [x + b, b], 12, long(b), '');
    g.note(g.X(x + b / 2), low(g, h), 'its skin, laid flat ≈');
    g.label(g.X(x + b / 2), g.Y(b / 2), area(S) + ' ≈', '');
    return g;
  },
  // how a fire like this is measured: in a closed box, by the oxygen that goes missing
  fire(C, i, v, p, w, h) {
    const a = Math.cbrt(p.M / 1000),
      L = (v[1] * 3600) / 20083, // litres of oxygen in an hour
      o = Math.cbrt(L / 1000),
      B = a * 2.1,
      x = B + a * 1.5,
      T = Math.max(B, o * 1.2),
      g = new Sheet(
        w,
        h,
        [
          [-a * 0.7, 0],
          [x + o * 1.35, T],
        ],
        [96, 26, 104, 46],
      );
    g.box(0, 0, B, B * 0.92, 'ob')
      .box(a * 0.06, a * 0.06, B - a * 0.12, B * 0.92 - a * 0.12, 'th')
      .ground(-a * 0.3, x + o * 1.3);
    cube(g, a * 0.42, a * 0.07, a * 0.94, 'ob', 45, 7);
    g.band([-a * 0.75, B * 0.72], [-a * 0.02, B * 0.72], 13).band([B + a * 0.02, B * 0.72], [B + a * 0.72, B * 0.72], 9);
    g.note(g.X(-a * 0.4), g.Y(B * 0.72) - 16, 'in').note(g.X(B + a * 0.4), g.Y(B * 0.72) - 16, 'out');
    cube(g, x, 0, o, 'ob out', 90, 9);
    g.note(cl(g.X(x + o * 0.6), 70, w - 84), low(g, h), 'oxygen it takes in an hour: ' + room(L));
    g.label(Math.max(56, g.X(-a * 0.7) - 30), h * 0.22, hv(C, 'M', p).replace('weighs ', ''), 'hot', 'M');
    const X = Math.min(w - 74, g.X(x + o * 1.3) + 58);
    g.label(X, h * 0.3, say(C, i, v, p), 'out');
    if (p.T != null) g.label(Math.max(66, g.X(0) - 40), h * 0.56, `${+p.T.toPrecision(3)} °C`, 'hot', 'T');
    return g;
  },
  each: (C, i, v, p, w, h) => read(C, i, v, p, w, h, 'M', { log: 1, x: 'heavier →', y: 'each kilogram burns ↑' }),
  // the fat it carries, cut into the time that each slice lasts
  lasts(C, i, v, p, w, h) {
    const g = page(w, h),
      d = v[3],
      units = [
        [1 / 24, 'an hour'],
        [1, 'a day'],
        [7, 'a week'],
        [30.4, 'a month'],
        [365, 'a year'],
      ],
      [u, t] = units.find(q => d / q[0] <= 48) || units[4],
      n = d / u,
      x0 = 44,
      x1 = w - 44,
      y = h * 0.62,
      H = Math.min(58, h * 0.2),
      f = x0 + (x1 - x0) * p.fat;
    // all of it, with the part that is fat
    g.box(x0, y, x1 - x0, H, 'ob')
      .box(x0, y, f - x0, H, 'ob', 45, 6)
      .note((f + x1) / 2, h - y - H / 2 + 5, 'the rest of it');
    g.label(cl((x0 + f) / 2, 86, w - 90), h - y - H - 20, hv(C, 'fat', p), 'hot', 'fat');
    // the fat alone, drawn as long as the page, and sliced
    const Y = h * 0.2;
    g.line([x0, y], [x0, Y + H], 'gh').line([f, y], [x1, Y + H], 'gh');
    g.box(x0, Y, x1 - x0, H, 'ob', 45, 9);
    const k = Math.min(n, 400);
    for (let q = 1; q < k; q++) {
      const x = x0 + ((x1 - x0) * q) / n;
      g.line([x, Y], [x, Y + H], n > 48 ? 'th' : 'ob');
    }
    g.label(w / 2, h - Y - H / 2, say(C, i, v, p), 'out');
    if (n > 1.6) g.note(x0, h - Y + 26, 'each slice: ' + t, 'start');
    g.note(x1, h - Y + 26, `each kilogram of it burns ${watt(v[2])}`, 'end');
    return g;
  },
  // from its inside to the air: how warm it is, across the skin
  warmer(C, i, v, p, w, h) {
    const g = page(w, h),
      Ta = C.air(p),
      dT = v[4],
      lo = Math.min(Ta, 0) - 4,
      hi = Math.max(HOT + 6, Math.min(Ta + dT, 90)),
      B = 40,
      Y = t => B + ((cl(t, lo, hi) - lo) / (hi - lo)) * (h - B - 26),
      s = w * 0.36,
      e = w - 70,
      top = h - 16;
    g.hatch(rect(0, B - 14, s, top - B + 14), 45, 9).line([s, B - 14], [s, top]);
    g.note(s * 0.5, h - 6, 'inside')
      .note(s, h - 6, 'skin')
      .note((s + e) / 2 + 30, h - 6, 'air');
    const ts = Ta + dT,
      P = [];
    for (let q = 0; q <= 40; q++) {
      const u = q / 40;
      P.push([s + u * (e - s), Y(Ta + dT * Math.exp(-u * 9))]);
    }
    g.line([0, Y(ts)], [s, Y(ts)], 'ob').path(P, 'ob');
    g.line([s, Y(HOT)], [e, Y(HOT)], 'gh').note(e, h - Y(HOT) - 8, `${HOT} °C: too hot to live ≈`, 'end');
    g.line([s, Y(Ta)], [e, Y(Ta)], 'di');
    // heat, as arrows that are longer the more leaves each piece of skin
    const each = dT * p.h,
      len = cl(18 + 26 * Math.log10(1 + each), 16, w * 0.24);
    for (let q = 0; q < 4; q++) g.arrow([s + 8, B - 2 + q * ((top - B) / 4.4)], [s + 8 + len, B - 2 + q * ((top - B) / 4.4)], 'out');
    g.dim([w * 0.62, Y(Ta)], [w * 0.62, Y(ts)], 0, say(C, i, v, p), 'out', { flat: 1, dx: 74, dy: Y(ts) - Y(Ta) < 40 ? -20 : 0 });
    const cold = p.Ta == null;
    g.label(e - 40, h - Y(Ta) + 20, cold ? `${+p.T.toPrecision(3)} °C` : hv(C, 'Ta', p).replace(' outside', ''), 'hot', cold ? 'T' : 'Ta');
    g.label((s + e) / 2 + 30, h - 38, hv(C, 'h', p), 'hot', 'h');
    return g;
  },
  grown: (C, i, v, p, w, h) => {
    const a = Math.cbrt(p.M / 1000);
    return copies(C, i, v, p, w, h, {
      h: a,
      w: a * 1.1,
      k: 'M',
      ground: 1,
      draw: (g, x, n, c) => {
        const q = Math.max(a * n, 3 / g.s);
        if (c === 'ob' && q * g.s > 8) g.hatch(rect(x - q / 2, 0, q, q), 45, 6);
        g.path(rect(x - q / 2, 0, q, q), c, true);
      },
      size: n => {
        const M = p.M * n ** 3;
        return M >= 1e6 ? (+(M / 1e3).toPrecision(2)).toLocaleString('en-US') + ' t' : C.k[0].f(M).replace('weighs ', '');
      },
      then: `skin at ${HOT} °C`,
    });
  },
};
