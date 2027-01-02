// Working drawings of a chest: a weight and the air it breathes in an hour, its breath on moving paper, one breath as the stroke of a pump,
// often and shallow beside seldom and deep, the heartbeats that fit in one breath, and what is kept of a hundred parts of air.
import { Sheet, page, say, hv, cl, rect, NARROW } from './kit.js';
import { cube } from './heat.js';
import { long } from './many.js';
import { low, often, BALLS, litres } from './pulse.js';
import { SHALLOW, LAND, WORLD, OX } from '../laws/breath.js';
// how full a chest is, through one breath, a guess ≈: at sea they blow and fill up at once, and then hold it
export const chest = sea =>
  sea
    ? t => (t < 0.09 ? 1 - Math.sin(((t / 0.09) * Math.PI) / 2) : t < 0.2 ? Math.sin((((t - 0.09) / 0.11) * Math.PI) / 2) : 1)
    : t => (t < 0.4 ? Math.sin((t / 0.4) * (Math.PI / 2)) ** 1.4 : Math.exp(-(t - 0.4) * 7) * (1 - (t - 0.4) / 0.6));
const weighs = (C, p) => hv(C, 'M', p).replace('weighs ', '');
export const breath = {
  // its weight as a cube of water, and beside it all the air that it breathes in one hour
  self(C, i, v, p, w, h) {
    const a = Math.cbrt(p.M / 1000),
      V = (v[3] / 1e3) * 60,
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
    cube(g, x, 0, b, 'ob out', 90, 14);
    g.label(Math.max(58, g.X(0) - 50), g.Y(a / 2), weighs(C, p), 'hot', 'M');
    g.note(g.X(a * 0.6), low(g, h), 'as much water');
    g.note(cl(g.X(x + b * 0.6), 90, w - 90), low(g, h), 'the air it breathes in an hour');
    g.label(cl(g.X(x + b * 0.6), 60, w - 60), g.Y(b * 1.18) - 16, litres(V) + ' ≈', 'out');
    return g;
  },
  // its breath on paper: up is in, down is out. At sea they blow and fill up at once, and then hold it
  rate(C, i, v, p, w, h) {
    const g = page(w, h),
      T = 60 / v[1],
      S = [0.5, 1, 2, 5, 10, 30, 60, 300, 600, 1800, 3600].find(q => q >= T * 2.6) || Math.ceil(T * 3),
      k = w / S,
      y = h * 0.36,
      H = h * 0.34,
      n = Math.ceil(S / T) + 2,
      u = T * k,
      one = chest(C.air.sea),
      P = [];
    const [m, s1] = S >= 60 ? [60, 'minute'] : S > 5 ? [5, '5 seconds'] : S > 1 ? [1, 'second'] : [0.1, 'tenth of a second'];
    for (let q = 0; q * m <= S + 1e-9; q++) g.line([q * m * k, 34], [q * m * k, h - 30], 'di');
    g.line([0, y], [w, y], 'th').line([0, y + H], [w, y + H], 'th');
    const N = Math.max(8, Math.min(90, Math.round(u / 2)));
    for (let q = 0; q < n; q++) for (let j = 0; j < N; j++) P.push([(q + j / N) * u, y + one(j / N) * H]);
    g.o += `<g class="run" style="--t:${T.toFixed(4)}s;--n:${often(T)};--x:${(-u).toFixed(2)}px">`;
    g.path(P, 'ob');
    g.o += '</g>';
    g.note(8, h - y - H - 8, 'full', 'start').note(8, h - y + 18, 'empty', 'start');
    g.label(w / 2, 20, say(C, i, v, p), 'out');
    const f0 = C.air.its.pace / p.M ** 0.25,
      r = v[1] / f0;
    g.label(cl(w * 0.22, 66, w), h - 14, weighs(C, p), 'hot', 'M');
    g.label(
      cl(w * 0.7, 0, w - 100),
      h - 14,
      Math.abs(r - 1) < 0.03 ? 'as often as its weight asks' : `${+r.toPrecision(2)}× what its weight asks`,
      'hot',
      'c',
    );
    g.note(w - 8, h - 42, `a line each ${s1}; its shape is a guess ≈`, 'end');
    return g;
  },
  // one breath as the stroke of a pump as wide as it is high, beside something as wide that anybody knows
  air(C, i, v, p, w, h) {
    const V = v[2] * 1e-6,
      D = Math.cbrt((4 * V) / Math.PI),
      [b, n] = BALLS.reduce((x, y) => (Math.abs(Math.log(y[0] / D)) < Math.abs(Math.log(x[0] / D)) ? y : x)),
      t = D * 0.07,
      x = D / 2 + t + Math.max(b, D) * 0.45 + b / 2,
      g = new Sheet(
        w,
        h,
        [
          [-D / 2 - t, -t],
          [x + b / 2, Math.max(D * 1.62, b)],
        ],
        [96, 34, 70, 44],
      ),
      T = 60 / v[1];
    // walls and floor, cut through
    for (const R of [rect(-D / 2 - t, -t, t, D * 1.25), rect(D / 2, -t, t, D * 1.25), rect(-D / 2, -t, D, t)])
      g.hatch(R, 45, 5).path(R, 'ob', true);
    // where the piston stands when it is empty, and full
    g.line([-D / 2, 0], [D / 2, 0], 'ob out').hatch(rect(-D / 2, 0, D, D), 90, 14);
    g.o += `<g class="pump" style="--t:${T.toFixed(4)}s;--n:${often(T)};--y:${(D * 0.92 * g.s).toFixed(1)}px">`;
    g.box(-D / 2, D, D, D * 0.1, 'ob', -45, 5).box(-D * 0.035, D * 1.1, D * 0.07, D * 0.42, 'ob');
    g.o += '</g>';
    g.dim([-D / 2 - t * 2, 0], [-D / 2 - t * 2, D], 0, long(D), 'out', { flat: 1, dx: -30 });
    g.circ(x, b / 2, b / 2, 'gh').ground(D / 2 + t * 1.5, x + b / 2 + D * 0.1);
    g.note(cl(g.X(x), 60, w - 60), low(g, h), n + ' ≈');
    g.label(cl(g.X(0), 80, w * 0.4), 16, say(C, i, v, p), 'out');
    g.label(w - 100, 16, hv(C, 'v', p) + ' for each kg', 'hot', 'v');
    return g;
  },
  // how often against how deep: the field between is the air of one minute. Dashed: the middle one on land, and at sea or among birds
  minute(C, i, v, p, w, h) {
    const g = page(w, h),
      far = C.air.bird ? WORLD.bird : WORLD.sea,
      [fx, fy] = [far.pace / LAND, far.deep / SHALLOW],
      x = p.c / LAND,
      y = p.v / SHALLOW,
      a = Math.min(84, w * 0.16),
      b = 46,
      kx = (w - a - 40) / Math.max(1.12, x * 1.04),
      ky = (h - b - 40) / Math.max(fy * 1.06, y * 1.04),
      R = (q, r) => [a, b, q * kx, r * ky];
    g.line([a, b], [w - 20, b], 'di').line([a, b], [a, h - 24], 'di');
    g.box(...R(1, 1), 'gh').box(...R(fx, fy), 'gh');
    g.box(...R(x, y), 'ob out', 45, 8);
    // the two names keep apart: in birds the land's is under its line, since the bird's box stands close beside
    g.note(a + kx - 6, h - (b + ky) + (C.air.bird ? 14 : -8), C.air.bird ? 'the middle land mammal' : 'the middle on land', 'end');
    g.note(a + fx * kx + 6, h - (b + fy * ky) + 14, C.air.bird ? 'the middle bird' : 'the middle at sea', 'start');
    g.label(w * 0.5, 16, say(C, i, v, p).replace(' ≈', '') + ' a minute ≈', 'out');
    g.label(cl(w * 0.22, 66, w), h - 14, litres(v[2] / 1e3) + ' deep', 'hot', 'v');
    g.label(cl(w * 0.7, 0, w - 100), h - 14, `${+v[1].toPrecision(2)} breaths a minute`, 'hot', 'c');
    g.note(w - 8, h - b + 16, 'how often', 'end').note(a - 8, 46, 'how deep', 'end');
    return g;
  },
  // one breath from side to side, and under it each beat of the heart
  hb(C, i, v, p, w, h) {
    const g = page(w, h),
      L = 24,
      W = w - 48,
      n = v[4],
      y = h * 0.52,
      H = h * 0.26,
      row = (n, y, H, c) => {
        const N = Math.min(400, Math.floor(n + 1e-9));
        for (let q = 0; q < N; q++) {
          const x = L + (W * (q + 0.5)) / n,
            e = Math.min(9, (W / n) * 0.32);
          if (x < L + W)
            g.path(
              [
                [x - e, y],
                [x - e * 0.3, y],
                [x, y + H],
                [x + e * 0.35, y - H * 0.25],
                [x + e * 0.6, y],
                [x + e, y],
              ],
              c,
            );
        }
      };
    const sea = C.air.sea,
      up = t =>
        sea
          ? t < 0.12
            ? Math.sin((t / 0.12) * (Math.PI / 2))
            : t < 0.9
              ? 1
              : 1 - Math.sin(((t - 0.9) / 0.1) * (Math.PI / 2))
          : Math.sin(t * Math.PI) ** 1.3;
    g.path(
      Array.from({ length: 121 }, (_, q) => [L + (W * q) / 120, y + 14 + up(q / 120) * H]),
      'ob',
    );
    g.line([L, 30], [L, h - 34], 'di').line([L + W, 30], [L + W, h - 34], 'di');
    row(n, y - h * 0.2, h * 0.13, 'ob out');
    g.note(L + 8, h - y - H - 24, 'one breath', 'start');
    g.label(w / 2, h - (y - h * 0.31), say(C, i, v, p) + (n < 1.05 ? ' heartbeat' : ' heartbeats'), 'out');
    g.label(cl(w * 0.24, 90, w), h - 16, `heart ${hv(C, 'h', p)}`, 'hot', 'h');
    g.label(cl(w * 0.74, 0, w - 90), h - 16, `breath ${hv(C, 'c', p)}`, 'hot', 'c');
    return g;
  },
  // a hundred parts of air: a fifth of them are oxygen, and of those it keeps some
  kept(C, i, v, p, w, h) {
    const g = page(w, h),
      m = Math.min((h - 76) / 5, (w - 60) / 20),
      x0 = (w - 20 * m) / 2,
      y0 = (h - 5 * m) / 2 + 2,
      ox = OX * 100,
      keep = Math.min(ox, (v[5] / 100) * ox);
    // column by column, so that 21 parts are a little over four columns
    const field = (n, f) => {
      for (let q = 0; q < Math.ceil(n - 1e-9); q++) {
        const c = Math.floor(q / 5),
          r = q % 5;
        f(x0 + c * m, y0 + (4 - r) * m, Math.min(1, n - q));
      }
    };
    field(100, (x, y) => g.box(x + 1.5, y + 1.5, m - 3, m - 3, 'th'));
    field(ox, (x, y, q) => g.box(x + 1.5, y + 1.5, (m - 3) * q, m - 3, 'ob'));
    field(keep, (x, y, q) => g.box(x + 1.5, y + 1.5, (m - 3) * q, m - 3, 'ob out', 45, 4));
    g.label(cl(x0 + 2 * m, 120, w - 120), h - y0 - 5 * m - 18, `it keeps ${say(C, i, v, p)}`, 'out');
    g.note(x0 + 4.4 * m, h - y0 + 18, 'oxygen: 21 of a hundred parts of air', w < NARROW ? 'middle' : 'middle');
    g.note(x0 + 20 * m, h - y0 - 5 * m - 12, 'the rest goes out as it came in', 'end');
    g.label(cl(w * 0.3, 90, w), h - 14, `fire ${hv(C, 'w', p)}`, 'hot', 'w');
    g.label(cl(w * 0.74, 0, w - 90), h - 14, `${hv(C, 'v', p)} for each kg`, 'hot', 'v');
    return g;
  },
};
