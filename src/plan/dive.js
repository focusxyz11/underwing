// Working drawings of a body that holds its breath: its weight and the oxygen it takes along, a litre of its blood, all of its blood, the
// three stores as tanks beside those of a human, and how they run dry at rest and in the longest dive that was measured.
import { page, Sheet, say, hv, cl, rect, NARROW } from './kit.js';
import { cube } from './heat.js';
import { low } from './pulse.js';
import { gas, min, timed, byDive, CARRY, GRAM } from '../laws/dive.js';
const weighs = (C, p) => hv(C, 'M', p).replace('weighs ', ''),
  round = (g, x, D, gap, c = 'ob out') =>
    g
      .hatch(
        Array.from({ length: 48 }, (_, q) => [x + (D / 2) * Math.cos((q / 24) * Math.PI), (D / 2) * (1 + Math.sin((q / 24) * Math.PI))]),
        45,
        gap,
        'ha out',
      )
      .circ(x, D / 2, D / 2, c),
  ball = v => Math.cbrt((6 * v * 1e-6) / Math.PI);
export const dive = {
  // its weight as a cube of water, and all the oxygen on board as one ball beside it, to the same scale
  self(C, i, v, p, w, h) {
    const a = Math.cbrt(p.M / 1000),
      D = ball(v[3]),
      x = a * 1.3 + D * 0.62 + a * 0.12,
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [x + D / 2, Math.max(a * 1.3, D)],
        ],
        [96, 42, 60, 50],
      );
    g.ground(-a * 0.2, x + D * 0.6);
    cube(g, 0, 0, a);
    round(g, x, D, 7);
    g.label(Math.max(58, g.X(0) - 50), g.Y(a / 2), weighs(C, p), 'hot', 'M');
    g.note(g.X(a * 0.5), low(g, h), 'as much water');
    g.note(cl(g.X(x), 80, w - 80), low(g, h), 'the oxygen on board');
    g.label(cl(g.X(x), 80, w - 80), 20, gas(v[3]) + ' ≈', 'out');
    return g;
  },
  // one litre of blood as a cube of 10 cm, and the oxygen in it as a cube of gas; dashed, what a litre of ours holds
  hold(C, i, v, p, w, h) {
    const q = Math.cbrt(v[1]) / 100,
      o = Math.cbrt(CARRY) / 100,
      m = Math.max(q, o),
      x = 0.17,
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [x + m * 1.3, 0.13],
        ],
        [70, 44, 70, 76],
      );
    g.ground(-0.02, x + m * 1.4);
    cube(g, 0, 0, 0.1);
    cube(g, x, 0, q, 'ob out', 45, 7);
    if (Math.abs(q / o - 1) > 0.01) g.path(rect(x, 0, o, o), 'gh', true);
    g.dim([0, 0], [0, 0.1], -18, '10 cm', '', { flat: 1, dx: -26 });
    g.note(g.X(0.05), low(g, h), 'a litre of blood').note(cl(g.X(x + m / 2), 70, w - 70), low(g, h), 'its oxygen, as gas');
    g.label(cl(g.X(x + m / 2), 70, w - 70), 20, say(C, i, v, p), 'out');
    g.label(cl(w * 0.27, 80, w), h - 14, `${hv(C, 'hb', p)} of red stuff`, 'hot', 'hb');
    g.note(w - 8, h - 9, `dashed: in ours, ${CARRY} mL`, 'end');
    return g;
  },
  // all of its blood as a cube inside the cube of its weight; dashed, as much as a human of this weight would have
  blood(C, i, v, p, w, h) {
    const a = Math.cbrt(p.M / 1000),
      b = Math.cbrt((p.b * p.M) / 1e6),
      u = byDive['homo-sapiens'],
      o = Math.cbrt((u.b * p.M) / 1e6),
      D = ball(v[2]),
      x = a * 1.45 + D * 0.5,
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [x + D / 2, Math.max(a * 1.3, D)],
        ],
        [70, 44, 60, 76],
      );
    g.ground(-a * 0.15, x + D * 0.6);
    cube(g, 0, 0, a, 'ob', null);
    g.hatch(rect(0, 0, b, b), 45, 7).path(rect(0, 0, b, b), 'ob', true);
    if (Math.abs(b / o - 1) > 0.02) g.path(rect(0, 0, o, o), 'gh', true);
    round(g, x, D, 7);
    g.note(g.X(a * 0.5), low(g, h), 'its blood').note(cl(g.X(x), 70, w - 70), low(g, h), 'its oxygen');
    g.label(cl(g.X(x), 80, w - 80), 20, say(C, i, v, p), 'out');
    g.label(cl(w * 0.27, 90, w), h - 14, `${hv(C, 'b', p)} for each kg`, 'hot', 'b');
    g.note(w - 8, h - 9, 'dashed: ours', 'end');
    return g;
  },
  // what one kilogram takes along, in blood and in muscle and lungs, beside a kilogram of a human
  all(C, i, v, p, w, h) {
    const g = page(w, h),
      u = byDive['homo-sapiens'],
      A = [(p.hb * GRAM * p.b) / 1e3, p.r],
      B = [(u.hb * GRAM * u.b) / 1e3, u.rest],
      sum = L => L[0] + L[1],
      x0 = 78,
      k = (w - x0 - 24) / Math.max(sum(A), sum(B)),
      H = Math.min(66, (h - 132) / 2),
      y1 = h - 52 - H,
      y0 = y1 - H - 34,
      row = (L, y, c) => {
        g.hatch(rect(x0, y, L[0] * k, H), 45, 6, c ? 'ha out' : 'ha').path(rect(x0, y, L[0] * k, H), c || 'ob', true);
        g.hatch(rect(x0 + L[0] * k, y, L[1] * k, H), -45, 11, c ? 'ha out' : 'ha').path(
          rect(x0 + L[0] * k, y, L[1] * k, H),
          c || 'ob',
          true,
        );
      };
    row(A, y1, 'ob out');
    row(B, y0, '');
    g.note(x0 - 8, h - y1 - H / 2 + 5, 'its kg', 'end').note(x0 - 8, h - y0 - H / 2 + 5, 'ours', 'end');
    const at = (x, a, t) => a * k > t.length * 6.8 && g.note(x + (a * k) / 2, h - y1 + 18, t);
    at(x0, A[0], 'in blood');
    at(x0 + A[0] * k, A[1], w < NARROW ? 'elsewhere' : 'in muscle and lungs');
    g.label(cl(w * 0.6, 0, w - 120), 18, `${gas(sum(A))} for each kg, ${say(C, i, v, p)}`, 'out');
    g.label(cl(w * 0.2, 60, w), h - 14, `blood ${hv(C, 'b', p)}`, 'hot', 'b');
    g.label(cl(w * 0.68, 0, w - 90), h - 14, `the rest ${hv(C, 'r', p)}`, 'hot', 'r');
    return g;
  },
  // the store running dry: a straight line for the calm fire; dashed, how slowly it must have run in the longest dive that was measured
  last(C, i, v, p, w, h) {
    const g = page(w, h),
      T = v[4],
      R = C.diver.long,
      L = 44,
      b = 58,
      kx = (w - L - 40) / (Math.max(T, R) * 1.04),
      top = h - 52,
      H = top - b,
      X = t => L + t * kx,
      quick = Math.max(T, R) < 3, // counted in seconds
      step = [1 / 60, 1 / 30, 1 / 12, 1 / 6, 0.5, 1, 2, 5, 10, 20, 30, 60, 120, 300, 600].find(q => q * kx > 46) || 1200;
    for (let t = step; X(t) < w - 20; t += step)
      g.line([X(t), b], [X(t), top - 40], 'th').note(X(t), h - b + 16, String(Math.round(quick ? t * 60 : t)));
    g.line([L, b], [w - 16, b], 'di').line([L, b], [L, top + 8], 'di');
    const area = [
      [L, b],
      [L, top],
      [X(T), b],
    ];
    g.hatch(area, 45, 8, 'ha out').path(
      [
        [L, top],
        [X(T), b],
      ],
      'ob out',
    );
    g.note(L - 6, h - top + 5, 'full', 'end').note(L - 6, h - b + 5, 'dry', 'end');
    g.label(cl(X(T), 100, w - 90), 16, `at rest ${say(C, i, v, p)}`, 'out');
    // the corner above both lines is free, so what was measured is said there
    const say2 = (a, b) => g.note(w - 16, h - top + 12, a, 'end').note(w - 16, h - top + 29, b, 'end');
    if (R > T)
      g.path(
        [
          [L, top],
          [X(R), b],
        ],
        'gh',
      ).dot(X(R), b);
    else if (R) g.line([X(R), b], [X(R), b + H * (1 - R / T)], 'gh').dot(X(R), b + H * (1 - R / T));
    if (R)
      say2(
        `its longest dive: ${C.diver.more ? 'over ' : ''}${timed(R)}`,
        R > T ? `its fire fell to ${Math.round((100 * T) / R)}% or less ≈` : `${Math.round(100 * (1 - R / T))}% was still left ≈`,
      );
    else say2('its longest dive:', 'not in our sources');
    g.label(cl(w * 0.2, 60, w), h - 12, weighs(C, p), 'hot', 'M');
    g.label(cl(w * 0.5, 0, w), h - 12, `fire ${hv(C, 'w', p)}`, 'hot', 'w');
    g.note(w - 8, h - 7, quick ? 'seconds' : 'minutes', 'end');
    return g;
  },
};
