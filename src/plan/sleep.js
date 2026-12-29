// Working drawings of a night: a body and its brain, the brain as a ball beside something one has held, what an hour awake costs,
// the day as a dial of 24 hours, and a life with its sleep cut out of it.
import { page, Sheet, say, hv, cl, rect, NARROW } from './kit.js';
import { cube } from './heat.js';
import { low, BALLS } from './pulse.js';
import { bySleep, asleep, brainwt, hours, slept, FS } from '../laws/sleep.js';
import { years } from '../laws/beat.js';
const ball = g => Math.cbrt((6 * g * 1e-6) / (1.04 * Math.PI)), // m across, for a brain a little heavier than water
  weighs = (C, p) => hv(C, 'M', p).replace('weighs ', ''),
  round = (g, x, D, gap, c = 'ob out') =>
    g
      .hatch(
        Array.from({ length: 48 }, (_, q) => [x + (D / 2) * Math.cos((q / 24) * Math.PI), (D / 2) * (1 + Math.sin((q / 24) * Math.PI))]),
        45,
        gap,
        'ha out',
      )
      .circ(x, D / 2, D / 2, c),
  cm = d => (d >= 0.995 ? +d.toPrecision(2) + ' m' : d >= 0.00995 ? +(d * 100).toPrecision(2) + ' cm' : +(d * 1000).toPrecision(2) + ' mm');
export const sleep = {
  // its weight as a cube of water, and its brain as a ball beside it, to the same scale
  self(C, i, v, p, w, h) {
    const a = Math.cbrt(p.M / 1000),
      D = ball(v[1]),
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
    g.note(cl(g.X(x), 60, w - 60), low(g, h), 'its brain');
    g.label(cl(g.X(x), 80, w - 80), 20, C.d[1][2](v[1], p), 'out');
    return g;
  },
  // the brain as a ball, beside something of nearly that size; dashed, that of the middle mammal of this weight
  brain(C, i, v, p, w, h) {
    const d = ball(v[1]),
      o = ball(FS.size.at * p.M ** 0.75),
      [b, n] = BALLS.reduce((x, y) => (Math.abs(Math.log(y[0] / d)) < Math.abs(Math.log(x[0] / d)) ? y : x)),
      m = Math.max(d, o),
      x = m / 2 + Math.max(b, d) * 0.55 + b / 2,
      g = new Sheet(
        w,
        h,
        [
          [-m / 2, 0],
          [x + b / 2, Math.max(m, b)],
        ],
        [70, 46, 60, 76],
      );
    g.ground(-m * 0.7, x + b * 0.7);
    round(g, 0, d, 7);
    if (Math.abs(o / d - 1) > 0.03) g.circ(0, o / 2, o / 2, 'gh');
    g.circ(x, b / 2, b / 2, 'ob');
    g.note(cl(g.X(0), 60, w), low(g, h), `${cm(d)} across`).note(cl(g.X(x), 0, w - 50), low(g, h), n);
    g.label(cl(g.X(0), 80, w - 80), 20, say(C, i, v, p), 'out');
    g.label(cl(w * 0.2, 60, w), h - 14, weighs(C, p), 'hot', 'M');
    g.label(cl(w * 0.45, 0, w), h - 14, `brain ${hv(C, 'q', p)}`, 'hot', 'q');
    g.note(w - 8, h - 9, w < NARROW ? 'dashed: middle' : 'dashed: the middle one', 'end');
    return g;
  },
  // an hour awake as a bar, and under it what it costs; dashed, what it costs us
  cost(C, i, v, p, w, h) {
    const g = page(w, h),
      u = 60 * bySleep['homo-sapiens'].cost,
      x0 = 78,
      top = Math.max(60, v[2], u),
      k = (w - x0 - 26) / top,
      H = Math.min(60, (h - 150) / 2),
      y1 = h - 56 - H,
      y0 = y1 - H - 34,
      step = [5, 10, 20, 30, 60, 120, 300, 600, 1200].find(q => q * k > 42) || 3000;
    for (let t = 0; t <= top; t += step)
      g.line([x0 + t * k, y0 - 12], [x0 + t * k, y1 + H + 8], 'th').note(x0 + t * k, h - y0 + 28, String(t));
    g.path(rect(x0, y1, 60 * k, H), 'ob', true);
    g.hatch(rect(x0, y0, v[2] * k, H), 45, 6, 'ha out').path(rect(x0, y0, v[2] * k, H), 'ob out', true);
    if (Math.abs(v[2] / u - 1) > 0.02) g.path(rect(x0, y0, u * k, H), 'gh', true);
    g.note(x0 - 8, h - y1 - H / 2 + 5, 'awake', 'end').note(x0 - 8, h - y0 - H / 2 + 5, 'asleep', 'end');
    g.label(cl(x0 + (v[2] * k) / 2, 110, w - 90), 18, say(C, i, v, p), 'out');
    g.label(cl(w * 0.24, 70, w), h - 14, `brain ${brainwt(v[1])}`, '');
    g.label(cl(w * 0.6, 0, w - 90), h - 14, `need ${hv(C, 'k', p)}`, 'hot', 'k');
    g.note(w - 8, h - 9, 'minutes', 'end').note(w - 8, h - y1 + 18, 'dashed: ours', 'end');
    return g;
  },
  // the day as a dial: what is hatched is slept; the dashed hand is where the night of the middle one of its weight would end
  day(C, i, v, p, w, h) {
    const g = page(w, h),
      R = Math.min((h - 96) / 2, w * 0.3),
      cx = w * 0.5,
      cy = h / 2 + 4,
      at = (t, r) => [cx + r * Math.sin((t / 24) * 2 * Math.PI), cy + r * Math.cos((t / 24) * 2 * Math.PI)],
      a = v[3] / 2,
      arc = Array.from({ length: 61 }, (_, q) => at(-a + (2 * a * q) / 60, R)),
      m = asleep(FS.all.at / p.M ** 0.1875) / 2;
    g.circ(cx, cy, R, 'ob');
    for (let t = 0; t < 24; t++) g.line(at(t, R), at(t, R + (t % 6 ? 5 : 10)), t % 6 ? 'th' : 'di');
    g.hatch([[cx, cy], ...arc], 45, 8, 'ha out').path([[cx, cy], ...arc], 'ob out', true);
    for (const s of [-1, 1]) g.line([cx, cy], at(s * m, R + 14), 'gh');
    const t6 = at(6, R + 22),
      t18 = at(18, R + 22);
    g.note(t6[0], h - t6[1] + 5, '6', 'start')
      .note(t18[0], h - t18[1] + 5, '18', 'end')
      .note(cx, h - (cy - R - 24) + 2, 'noon');
    g.label(cl(w * 0.24, 80, w), 18, `asleep ${say(C, i, v, p)}`, 'out');
    g.label(cl(w * 0.8, 0, w - 80), 18, `awake ${slept(24 - v[3])}`, '');
    g.label(cl(w * 0.16, 60, w), h - 14, `need ${hv(C, 'k', p)}`, 'hot', 'k');
    g.note(w - 8, h - 24, 'dashed: the middle one', 'end').note(w - 8, h - 8, `of its weight, ${hours(2 * m)} ≈`, 'end');
    return g;
  },
  // its longest life in years, the part that it sleeps cut out; under it, ours
  life(C, i, v, p, w, h) {
    const g = page(w, h),
      Y = (v[4] * 24) / v[3],
      u = bySleep['homo-sapiens'],
      top = Math.max(Y, u.y) * 1.08,
      step = [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find(q => top / q <= 9) || 2000,
      L = 62,
      X = y => L + ((w - 24 - L) * y) / top,
      H = Math.min(52, (h - 150) / 2),
      a = h - 58 - H,
      b = a - H - 30;
    for (let q = 0; q <= top; q += step) g.line([X(q), b - 12], [X(q), a + H + 8], 'th').note(X(q), h - b + 28, +q.toPrecision(3) + '');
    const row = (y, z, S, c) => {
      g.hatch(rect(L, z, X(S) - L, H), 45, 6, c ? 'ha out' : 'ha').path(rect(L, z, X(S) - L, H), c || 'ob', true);
      g.path(rect(L, z, X(y) - L, H), 'ob', true);
    };
    row(Y, a, v[4], 'ob out');
    row(u.y, b, (u.y * u.h) / 24);
    g.note(L - 8, h - a - H / 2 + 5, 'its', 'end').note(L - 8, h - b - H / 2 + 5, 'ours', 'end');
    g.label(cl(X(v[4] / 2), 110, w - 90), 18, `asleep ${say(C, i, v, p)}`, 'out');
    g.label(cl(w * 0.3, 80, w), h - 14, `life ${hv(C, 'y', p)}`, 'hot', 'y');
    g.label(cl(w * 0.64, 0, w - 80), h - 14, years(Y), '');
    g.note(w - 8, h - 9, 'years', 'end');
    return g;
  },
};
