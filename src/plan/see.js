// Working drawings of an eye, of one lens or of many: how large it is, how deep, the angle of one grain, how many stripes go into a degree,
// and a moth with the net of its grains laid over it. Angles far too narrow to draw are drawn wider, and the drawing says how many times.
import { page, Sheet, say, hv, cl, rect, rad, NARROW } from './kit.js';
import { insectAt, span, lay, sizes, apart } from './insects.js';
import { long as size } from './many.js';
import { BALLS, low } from './pulse.js';
import { halved } from '../draw/dots.js';
import { forewing, hindwing, ROOT } from '../shape.js';
import { byEye, ball, long, um, angle, stripes, fine, far, MOTH, WAVE } from '../laws/see.js';
const arc = (x, y, r, a, b, n = 40) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const t = (a + ((b - a) * i) / n) * rad;
      return [x + r * Math.cos(t), y + r * Math.sin(t)];
    }),
  times = N => (N >= 1.5 ? `angles drawn ${(+N.toPrecision(2)).toLocaleString('en-US')} times wider` : ''),
  // an eye with one lens, cut through: L long, its middle at x, y, looking to the left. k: how deep it is, for its length
  cut = (g, x, y, L, k, c = 'ob') => {
    const r = L * 0.47,
      cx = x + L * 0.03,
      lens = x + L / 2 - k * L;
    g.path(arc(cx, y, r, -146, 146, 70), c);
    // the window in front stands out a little
    const [px, py] = arc(cx, y, r, 146, 146, 1)[0],
      R = py - y,
      f = x - L / 2;
    g.path(
      Array.from({ length: 21 }, (_, i) => {
        const t = (i / 10 - 1) * (Math.PI / 2);
        return [px - (px - f) * Math.cos(t), y + R * Math.sin(t)];
      }),
      c,
    );
    if (c !== 'ob') return lens;
    // the wall that sees
    g.path(arc(cx, y, r * 0.93, -100, 100, 50), 'ob out');
    const a = L * 0.11,
      b = L * 0.21,
      P = Array.from({ length: 40 }, (_, i) => [lens + a * Math.cos((i / 20) * Math.PI), y + b * Math.sin((i / 20) * Math.PI)]);
    g.hatch(P, 45, 7).path(P, 'ob', true);
    return lens;
  },
  // a piece of an eye with many lenses: a ball of radius R round x, y, looking to the left, n lenses each s degrees wide
  facets = (g, x, y, R, s, n) => {
    for (let i = 0; i < n; i++) {
      const m = 180 + (i - (n - 1) / 2) * s,
        a = arc(x, y, R, m - s / 2, m + s / 2, 1),
        o = [x + R * 1.0 * Math.cos(m * rad), y + R * Math.sin(m * rad)],
        out = [Math.cos(m * rad), Math.sin(m * rad)],
        half = Math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]) / 2,
        dome = Array.from({ length: 13 }, (_, q) => {
          const t = ((q / 12) * 2 - 1) * (Math.PI / 2);
          return [
            o[0] + out[0] * half * 0.45 * Math.cos(t) + out[1] * half * Math.sin(t),
            o[1] + out[1] * half * 0.45 * Math.cos(t) - out[0] * half * Math.sin(t),
          ];
        });
      g.path(dome, 'ob');
      // the wall between two, down to where the light is caught
      const c = [0, 1].map(j => [x + (a[j][0] - x) * 0.62, y + (a[j][1] - y) * 0.62]);
      g.path([a[0], c[0]], 'th').path([a[1], c[1]], 'th');
    }
  };
// the moth from above, as wide as it is, its middle at 0, 0
const mothLines = (() => {
  const L = 1,
    q = { sort: 0, L, F: 1.14 * 1.12 * L, f: 0.62 * L, H: 0.85 * L, h: 0.6 * L, W: 0.278 * L },
    [a, b] = ROOT[0],
    B = q.W / 2,
    A = forewing(q).map(p => [p[0] + B * 0.8, p[1] + a * L]),
    H = hindwing(q).map(p => [p[0] + B * 0.75, p[1] + b * L]),
    k = MOTH / 2 / Math.max(...A.map(p => p[0]), ...H.map(p => p[0])),
    flip = P => P.map(p => [-p[0], p[1]]),
    T = Array.from({ length: 40 }, (_, i) => [B * 0.8 * Math.cos((i / 20) * Math.PI), 0.46 * L * Math.sin((i / 20) * Math.PI)]);
  return [H, flip(H), A, flip(A), T].map(P => P.map(p => [p[0] * k, p[1] * k]));
})();
// the eye beside the animal that wears it, seen from above: the eye as many times larger as it says
function worn(C, I, v, p, w, h) {
  const [x0, x1, y] = span(I.A),
    r = p.A / 1e3,
    z = ((k, e) => Math.max(1, Math.round(k / e) * e))((0.36 * Math.min(2 * y, x1 - x0)) / (C.eye.A / 1e3), 5),
    R = r * z,
    thin = w < h * 1.15,
    m = w < NARROW ? [26, 50, 26, 58] : [30, 52, I.A.wings.some(z => z.root) ? 30 : 104, 54],
    gap = thin
      ? apart(w, h, m, Math.max(x1 - x0, 2 * R), 2 * y + 2 * R, 66, true)
      : apart(w, h, m, x1 - x0 + 2 * R, Math.max(2 * y, 2 * R), 56),
    at = thin ? [-(x0 + x1) / 2, 0] : [-x0, 0],
    e = thin ? [0, y + R + gap] : [-R - gap, 0],
    g = new Sheet(
      w,
      h,
      [
        [Math.min(e[0] - R, x0 + at[0]), Math.max(y, e[1] + R)],
        [Math.max(x1 + at[0], e[0] + R), Math.min(-y, e[1] - R)],
      ],
      m,
    ),
    S = I.A.side[0],
    o = [0, 1].map(k => S.reduce((t, q) => t + q[k], 0) / S.length),
    s = Math.max(p.D / 1e3 / p.A / rad, 3.4 / (R * g.s) / rad),
    put = f => [f[0] + at[0], f[1] + at[1]];
  lay(g, I.A, ...at);
  g.circ(...put(o), r, 'out');
  g.circ(...e, R, 'gh');
  facets(g, ...e, R, s, Math.max(3, Math.min(61, Math.round(110 / s))));
  g.label(g.X(e[0]), Math.max(20, g.Y(e[1] + R) - 18), `radius ${ball(v[0])}`, 'hot', 'A');
  g.note(g.X(e[0]), g.Y(e[1] - R) + 20, z > 1 ? `drawn ${z} times larger` : '');
  sizes(g, I, at, y, size);
  g.note(w - 8, h - 9, 'dashed: the ball that this part is a piece of', 'end');
  return g;
}
export const see = {
  // the eye as large as it is, beside something that anybody has held; dashed, ours
  eye(C, i, v, p, w, h) {
    const I = C.facet && insectAt(C.eye, C.eye.M);
    if (I) return worn(C, I, v, p, w, h);
    const m = C.facet,
      d = (m ? 2 * p.A : p.A) / 1e3,
      us = byEye['homo-sapiens'].A / 1e3,
      [b, n] = BALLS.reduce((x, y) => (Math.abs(Math.log(y[0] / d)) < Math.abs(Math.log(x[0] / d)) ? y : x)),
      o = !m && us < d * 6 ? us : 0,
      H = Math.max(d, b, o),
      x = Math.max(d, o) / 2 + H * 0.3 + b / 2,
      g = new Sheet(
        w,
        h,
        [
          [-Math.max(d, o) / 2, 0],
          [x + b / 2, H],
        ],
        [70, 48, 60, 74],
      );
    g.ground(-Math.max(d, o) * 0.6, x + b * 0.7);
    if (o && Math.abs(o / d - 1) > 0.03) g.circ(0, o / 2, o / 2, 'gh');
    if (m) {
      g.circ(0, d / 2, d / 2, 'gh');
      // the lenses, as wide as they are, unless they are too fine to draw
      const s = Math.max(p.D / 1e3 / p.A / rad, 3.4 / ((d / 2) * g.s) / rad);
      facets(g, 0, d / 2, d / 2, s, Math.max(3, Math.min(61, Math.round(110 / s))));
    } else cut(g, 0, d / 2, d, p.q);
    g.circ(x, b / 2, b / 2, 'ob');
    g.note(cl(g.X(x), 0, w - 60), low(g, h), n);
    g.label(cl(g.X(0), 90, w - 80), 20, m ? `radius ${ball(v[0])}` : `${long(v[0])} long`, 'hot', 'A');
    g.note(
      w - 8,
      h - 9,
      m ? 'dashed: the ball that this part is a piece of' : o && Math.abs(o / d - 1) > 0.03 ? 'dashed: ours' : '',
      'end',
    );
    return g;
  },
  // how deep: from the middle of the lens to the back wall, where the picture falls upside down. Many lenses: how one lens spreads the light
  deep(C, i, v, p, w, h) {
    const thin = w < NARROW;
    if (C.facet) {
      const g = page(w, h),
        x = w * 0.62,
        y = h * 0.5,
        a = Math.min(h * 0.27, 90), // half a lens
        blur = WAVE / v[1] / rad, // the spread of the light through the least lens, in degrees
        N = 32 / blur,
        D = Math.min(w * 0.5, 330);
      g.path(
        Array.from({ length: 25 }, (_, q) => {
          const t = ((q / 24) * 2 - 1) * (Math.PI / 2);
          return [x - a * 0.5 * Math.cos(t), y + a * Math.sin(t)];
        }),
        'ob',
      ).path(
        [
          [x, y - a],
          [x, y + a],
        ],
        'ob',
      );
      for (const q of [-1, 1])
        g.path(
          [
            [x, y + q * a],
            [x + w * 0.16, y + q * a * 0.8],
          ],
          'th',
        );
      const T = Math.tan(16 * rad) * D;
      g.hatch(
        [
          [x - a * 0.5, y],
          [x - D, y + T],
          [x - D, y - T],
        ],
        45,
        8,
        'ha out',
      ).path(
        [
          [x - D, y + T],
          [x - a * 0.5, y],
          [x - D, y - T],
        ],
        'ob out',
      );
      for (const q of [0.45, 0.65, 0.85]) g.path(arc(x - a * 0.5, y, D * q, 164, 196, 14), 'th');
      g.dim([x + w * 0.05, y - a], [x + w * 0.05, y + a], 0, say(C, i, v, p).replace(' wide ≈', ' ≈'), 'out', {
        flat: 1,
        dx: thin ? 22 : 44,
      });
      g.label(cl(x - D * 0.62, 70, w), 22, `its light spreads ${angle(blur)}`, 'out');
      g.label(cl(w * 0.2, 80, w), h - 14, `radius ${ball(p.A)}`, 'hot', 'A');
      g.note(w - 8, h - 9, times(N), 'end');
      return g;
    }
    const L = 1,
      g = new Sheet(
        w,
        h,
        [
          [-1.35, -0.5],
          [0.5, 0.5],
        ],
        [30, 52, 40, 62],
      ),
      l = cut(g, 0, 0, L, p.q),
      f = 0.5 - l,
      up = 0.16;
    // a moth outside, and its picture on the wall: all lines cross in the lens
    const X = -1.25,
      z = (up / f) * (l - X);
    for (const q of [-1, 1])
      g.path(
        [
          [X, q * z],
          [0.5 - 0.012, -q * up],
        ],
        'th',
      );
    // seen from the side: k is half its width, and below 0 it stands on its head
    const small = (cx, k, c) =>
      mothLines.forEach(P =>
        g.path(
          P.map(a => [cx + (a[1] / (MOTH / 2)) * 0.3 * Math.abs(k), (a[0] / (MOTH / 2)) * k]),
          c,
          true,
        ),
      );
    small(X, z, 'ob');
    small(0.5 - 0.05, -up, 'ob out');
    g.dim([l, 0], [0.5, 0], (0.62 * h) / 2 > 90 ? 0.3 * g.s : 0.26 * g.s, say(C, i, v, p), 'out', { flat: 1 });
    g.dim([-0.5, 0], [0.5, 0], -0.56 * g.s, long(p.A), 'hot', { k: 'A', flat: 1 });
    g.label(cl(w * 0.2, 80, w), h - 14, `depth ${hv(C, 'q', p)}`, 'hot', 'q');
    g.note(w - 8, h - 9, 'the picture stands on its head', 'end');
    return g;
  },
  // one grain, and the angle that it covers: seen through the middle of the lens, or from the middle of the ball
  grain(C, i, v, p, w, h) {
    const g = page(w, h),
      m = C.facet,
      s = 15, // degrees drawn for one grain
      N = s / v[2],
      thin = w < NARROW,
      R = Math.min(w * 0.32, h * 0.56, 230),
      y = h * 0.5,
      x = m ? w * 0.88 : w * 0.58, // the point where the lines meet
      X0 = 14;
    if (m) facets(g, x, y, R, s, 5);
    else {
      // the back wall with its grains, the lens where the lines cross
      for (let q = -2; q <= 2; q++) {
        const a = [...arc(x, y, R, (q - 0.5) * s, (q + 0.5) * s, 6), ...arc(x, y, R + 26, (q + 0.5) * s, (q - 0.5) * s, 6)];
        if (!q) g.hatch(a, 45, 5, 'ha out');
        g.path(a, q ? 'ob' : 'ob out', true);
      }
      const a = 11,
        b = Math.min(56, h * 0.17);
      g.path(
        Array.from({ length: 40 }, (_, q) => [x + a * Math.cos((q / 20) * Math.PI), y + b * Math.sin((q / 20) * Math.PI)]),
        'ob',
        true,
      );
    }
    const e = q => [X0, y + q * Math.tan(((m ? 1 : 0.5) * s * rad) / (m ? 2 : 1)) * (x - X0)],
      W = [[x, y], e(1), e(-1)];
    g.hatch(W, 45, 11, 'ha');
    for (const q of [-1, 1]) g.path([m ? [x, y] : [x + R * Math.cos((s / 2) * rad), y - q * R * Math.sin((s / 2) * rad)], e(q)], 'ob out');
    if (m)
      for (const q of [-1, 1])
        g.path(
          [
            [x, y],
            [X0, y + q * Math.tan((s / 2) * rad) * (x - X0)],
          ],
          'ce',
        );
    g.label(cl(X0 + (x - X0) * 0.36, 70, w), y < 0 ? 20 : h * 0.5, say(C, i, v, p), 'out');
    if (m) {
      g.path(
        [
          [x, y],
          [x + R * Math.cos((180 + 2.5 * s) * rad), y + R * Math.sin((180 + 2.5 * s) * rad)],
        ],
        'di',
      );
      g.label(cl(x - R * 0.42, 0, w - 70), y - R * 0.62 > 24 ? h - (y - R * 0.62) : h - 40, `radius ${ball(p.A)}`, 'hot', 'A');
      g.label(cl(w * 0.2, 80, w), h - 14, `lens ${um(p.D)}`, 'hot', 'D');
    } else {
      g.dim([x, y], [x + R, y], -R * 0.62, `depth ${long(v[1])}`, '', { flat: 1 });
      g.label(cl(w * 0.2, 80, w), h - 14, `grain ${um(p.g)}`, 'hot', 'g');
    }
    g.note(w - 8, h - 9, times(N), 'end');
    return g;
  },
  // as many pairs of stripes as it can tell apart in one degree, or in more where that is too little; dashed, the full moon
  sharp(C, i, v, p, w, h) {
    const g = page(w, h),
      S = [1, 2, 5, 10, 20, 50, 100, 180].find(s => s * v[3] >= 2.5) || 360,
      x0 = 26,
      W = w - 52,
      top = h - 66,
      H = h - 150,
      y0 = top - H,
      a = W / (S * v[3]) / 2; // one stripe
    let d = '';
    for (let x = 0, q = 0; x < W - 0.01; x += a, q++)
      if (q % 2 === 0)
        d += `M${(x0 + x).toFixed(2)} ${(h - top).toFixed(1)}h${Math.min(a, W - x).toFixed(2)}v${H.toFixed(1)}h${(-Math.min(a, W - x)).toFixed(2)}Z`;
    g.o += `<path class="ob" style="fill:#f2f8ff;stroke:none" d="${d}"/>`;
    g.path(rect(x0, y0, W, H), 'ob', true);
    // the grains that catch them, one for each stripe
    if (a >= 7) {
      const r = Math.min(a / 2, 13);
      for (let x = a / 2; x < W - a / 4; x += a) g.circ(x0 + x, y0 - r - 5, r, 'ob out');
    }
    const moon = (0.52 / S) * W;
    if (moon > 6) g.circ(x0 + W / 2, y0 + H / 2, moon / 2, 'gh dk');
    g.dim([x0, top], [x0 + W, top], -22, S === 1 ? 'one degree' : `${S} degrees`, '', { flat: 1 });
    g.label(cl(w * 0.24, 90, w), h - 14, C.facet ? `lens ${um(p.D)}` : `grain ${um(p.g)}`, 'hot', C.facet ? 'D' : 'g');
    g.label(cl(w * 0.56, 90, w - 90), h - 14, `${stripes(v[3])} in each`, 'out');
    g.note(w - 8, h - 9, 'dashed: the moon', 'end');
    return g;
  },
  // the moth, and the net of its grains as they fall on it from so far away
  scene(C, i, v, p, w, h) {
    const d = v[4] / 1e3, // one stripe, in m
      half = halved((d / MOTH) * 0.8),
      T = Math.max(MOTH * 0.34, d * (half ? 1.02 : 0.62)),
      B = Math.min(Math.max(MOTH, d * (half ? 2 : 1.6)), MOTH * 3.4),
      g = new Sheet(
        w,
        h,
        [
          [-B / 2, -T],
          [B / 2, T],
        ],
        [40, 44, 40, 62],
      );
    for (const P of mothLines) g.path(P, 'ob', true);
    const e = d * g.s,
      over = d > B;
    if (e >= 4 && !over) {
      let L = '';
      const cx = g.X(0),
        cy = g.Y(0),
        // the net lies as the dots on paper do
        o = half ? 0 : e / 2,
        X = Math.min(w / 2 - 12, Math.max(1, Math.ceil((MOTH * 0.56 * g.s) / e)) * e),
        Y = Math.min(h / 2 - 44, Math.max(1, Math.ceil((MOTH * 0.36 * g.s) / e)) * e);
      for (let x = o; x <= X; x += e)
        for (const q of [-1, 1]) L += `M${(cx + q * x).toFixed(1)} ${(cy - Y).toFixed(1)}V${(cy + Y).toFixed(1)}`;
      for (let y = o; y <= Y; y += e)
        for (const q of [-1, 1]) L += `M${(cx - X).toFixed(1)} ${(cy + q * y).toFixed(1)}H${(cx + X).toFixed(1)}`;
      g.o += `<path class="th${e < 9 ? ' faint' : ''}" d="${L}"/>`;
      const c = o ? rect(-d / 2, -d / 2, d, d) : rect(0, 0, d, d);
      g.hatch(c, 45, 5, 'ha out').path(c, 'ob out', true);
    }
    g.label(cl(w * 0.5, 120, w - 100), 20, `one ${C.facet ? 'lens' : 'grain'}${over ? ' takes in' : ':'} ${fine(v[4])}`, 'out');
    g.label(cl(w * 0.2, 80, w), h - 14, far(p.x) + ' away', 'hot', 'x');
    g.note(w - 8, h - 9, e < 4 ? 'its grains are finer than this drawing' : `a moth ${MOTH * 100} cm wide`, 'end');
    return g;
  },
};
