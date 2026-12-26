// Drawings that many steps share: a curve with its reading, how far off a flash is seen, a body and what it can hold.
import { Sheet, page, rad, say, hv, at0, cl, oval, rect } from './kit.js';
const tOf = (q, x) => (q.log ? Math.log(x / q.a) / Math.log(q.b / q.a) : (x - q.a) / (q.b - q.a)),
  xOf = (q, t) => (q.log ? q.a * (q.b / q.a) ** t : q.a + (q.b - q.a) * t);
// the law itself, as one handle is pulled from end to end
export function read(C, i, v, p, w, h, k, o = {}) {
  const q = C.k.find(a => a.id === k),
    N = 120,
    Y = Array.from({ length: N + 1 }, (_, j) => {
      const y = C.f({ ...p, [k]: xOf(q, j / N) })[i];
      return isFinite(y) && (!o.log || y > 0) ? y : null;
    }),
    ok = Y.filter(y => y != null),
    lo = o.log ? Math.min(...ok) : Math.min(o.lo ?? 0, ...ok),
    hi = Math.max(...ok, 1e-30),
    g = page(w, h),
    L = 60,
    R = w - 60,
    B = 52,
    T = h - 34,
    ty = y => (o.log ? Math.log(y / lo) / Math.log(hi / lo || 2) : (y - lo) / (hi - lo || 1)),
    X = t => L + t * (R - L),
    Z = y => B + ty(y) * (T - B);
  g.line([L, B], [R, B], 'di').line([L, B], [L, T + 10], 'di');
  let P = [];
  const put = () => (P.length > 1 && g.path(P), (P = []));
  Y.forEach((y, j) => (y == null ? put() : P.push([X(j / N), Z(y)])));
  put();
  const x = X(cl(tOf(q, p[k]), 0, 1)),
    y = isFinite(v[i]) && (!o.log || v[i] > 0) ? Z(cl(v[i], lo, hi)) : B;
  if (o.under) g.hatch([[L, B], ...Y.map((y, j) => [X(j / N), Z(y ?? lo)]).filter(a => a[0] < x), [x, y], [x, B]], 45, 7);
  g.line([L, y], [x, y], 'gh').line([x, B], [x, y], 'th').dot(x, y);
  g.label(x, h - (B - 18), hv(C, k, p), 'hot', k);
  const low = y > T - 26;
  g.label(cl(x + (x > w * 0.6 ? -1 : 1) * 64, 70, w - 80), h - y + (low ? 26 : -18), say(C, i, v, p), 'out');
  g.text(R, B, o.x || q.n, 'la', 'end', 0, 40).text(L, T, o.y || '', 'la', 'start', 8, -8);
  return g;
}
// how far off something is still seen: the farther, the smaller it looks
export function sight(C, i, v, p, w, h, k) {
  const g = page(w, h),
    H = cl(70 * Math.sqrt(p[k] / at0(C, k)), 14, h * 0.62),
    y = h * 0.56,
    a = 70,
    b = w - 130;
  g.eye(a, y);
  g.line([a + 12, y], [b, y + H / 2], 'th').line([a + 12, y], [b, y - H / 2], 'th');
  const P = oval(b, y, 13, H / 2);
  g.hatch(P, 45, 6).path(P, 'ob', true);
  g.dim([b + 13, y - H / 2], [b + 13, y + H / 2], 22, hv(C, k, p), 'hot', { k, flat: 1, dx: 42 });
  g.dim([a, h * 0.16], [b, h * 0.16], 0, say(C, i, v, p), 'out').gap(a + (b - a) * 0.25, h * 0.16);
  g.text(a - 14, y, 'an eye', 'la', 'start', 0, 34);
  return g;
}
// light at a surface, as streams as wide as their share: in, back, through. what: draws the thing, and says where its top and foot are
export function streams(w, h, back, thru, o) {
  const g = page(w, h),
    [top, foot] = o.what(g),
    z = Math.min(54, h * 0.2),
    x = w * 0.46,
    y = top,
    r = Math.min(h - top - 6 - z * 0.36, 130);
  if (o.bare) g.band([x, y], [x + r * 0.9, y + r], (z * o.bare) / 100, 'gho');
  g.band([x - r * 0.9, y + r], [x, y], z);
  g.band([x, y], [x + r * 0.9, y + r], (z * back) / 100, o.out === 'back' ? 'out' : '');
  if (thru > 0.05) g.band([x + 8, foot], [x + 8 + (foot - 8) * 0.8, 6], (z * thru) / 100, o.out === 'thru' ? 'out' : '');
  g.text(x - r * 0.9, y + r, 'all of it', 'la', 'end', -z * 0.45 - 6, 16);
  return [g, x, y, r];
}
// two balls of water, hung side by side: what it weighs, and what it can hold
export function balls(C, i, v, p, w, h, k, m, n) {
  const R = m => Math.cbrt((3 * m) / (4 * Math.PI * 1000)),
    a = R(m),
    b = R(m * Math.max(1e-6, n)),
    d = Math.max(a, b),
    x2 = a + b + d * 1.1,
    g = new Sheet(
      w,
      h,
      [
        [-a - d * 0.5, 0],
        [x2 + b, -2 * d - d * 0.5],
      ],
      [110, 22, 130, 14],
    ),
    y = -d * 0.5;
  g.ground(-a - d * 0.4, x2 + b, 0, true);
  g.line([0, 0], [0, y], 'th').line([x2, 0], [x2, y], 'th');
  g.hatch(oval(0, y - a, a, a), 45, 6).circ(0, y - a, a);
  g.hatch(oval(x2, y - b, b, b), 45, 10).circ(x2, y - b, b, 'ob out');
  g.label(g.X(-a) - 54, g.Y(y - a), hv(C, k, p), 'hot', k);
  g.text(-a, y - a, 'its weight', 'la', 'end', -14, 30);
  g.label(g.X(x2 + b) + 56, g.Y(y - b), say(C, i, v, p), 'out');
  g.text(x2 + b, y - b, 'what it can hold', 'la', 'start', 10, 30);
  return g;
}
// the same thing seen from where it glints, and from where it would without its bumps
export function glint(C, i, v, p, w, h, k) {
  const g = new Sheet(
      w,
      h,
      [
        [0, -1],
        [p[k], 1],
      ],
      [60, 40, 60, 60],
    ),
    y = 0,
    Z = h * 0.14;
  const wing = rect(0, 0, 0, 0).map((_, j) => [[0, 0, 0, 0][j], [-1, 1, 1, -1][j] * (Z / g.s)]);
  g.path(wing);
  g.line([0, Z / g.s], [p[k], 0], 'gh').line([0, -Z / g.s], [p[k], 0], 'gh');
  g.eye(p[k], y, 'gh');
  g.line([0, Z / g.s], [v[i], 0], 'th').line([0, -Z / g.s], [v[i], 0], 'th');
  g.o += `<g transform="translate(${2 * g.X(v[i])} 0) scale(-1 1)">`;
  g.eye(v[i], y);
  g.o += '</g>';
  g.dim([0, 0], [v[i], 0], Z + 22, say(C, i, v, p), 'out', { dy: 24, flat: 1 });
  g.dim([0, 0], [p[k], 0], -Z - 26, hv(C, k, p) + ', bare', 'hot', { k });
  return g;
}
// light slows down in it, so it turns: the lines across the ray are its waves
export function bends(C, i, v, p, w, h, k) {
  const n = p[k],
    a = 50,
    b = Math.asin(Math.sin(a * rad) / n) / rad,
    g = new Sheet(
      w,
      h,
      [
        [-1.9, -1.02],
        [1.9, 1],
      ],
      [16, 12, 16, 8],
    ),
    ray = (x, y, t, L, l) => {
      const C = Math.cos(t * rad),
        S = Math.sin(t * rad);
      for (let d = l / 2; d < L; d += l)
        g.line([x + d * C - 0.17 * S, y + d * S + 0.17 * C], [x + d * C + 0.17 * S, y + d * S - 0.17 * C], 'th');
      g.arrow([x, y], [x + L * C, y + L * S]);
    };
  g.hatch(rect(-1.9, -1.02, 3.8, 1.02), 45, 16)
    .line([-1.9, 0], [1.9, 0])
    .line([0, -1], [0, 0.95], 'ce');
  g.line([0, 0], [0.95 * Math.sin(a * rad), -0.95 * Math.cos(a * rad)], 'gh');
  ray(-1.2 * Math.sin(a * rad), 1.2 * Math.cos(a * rad), a - 90, 1.2, 0.2);
  ray(0, 0, b - 90, 0.98, 0.2 / n);
  g.ang([0, 0], 74, 90, 90 + a, a + '°');
  g.ang([0, 0], 58, -90, -90 + b, b.toFixed(0) + '°', '', '', 26);
  g.label(g.X(-1.1), g.Y(-0.4), hv(C, k, p) + '×', 'hot', k);
  g.text(-1.1, -0.4, 'shorter waves inside', 'la', 'middle', 0, 30);
  g.text(1.85, 0.12, 'air', 'la', 'end');
  return g;
}
