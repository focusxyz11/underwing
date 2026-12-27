// Working drawings of what bears a load, flies or leaps: bones, bamboo, shell, wings, springs.
import { Sheet, page, rad, say, hv, at0, cl, rect, oval, strip, turned } from './kit.js';
import { metres } from '../chains/deep.js';
const G0 = 9.81;
// something pulled from both ends, and how hard
const pulled = (g, x, y, a, b, t, c, k) => {
  const l = 46 / g.s;
  g.arrow([x + a, y + b / 2], [x + a + l, y + b / 2], c).arrow([x, y + b / 2], [x - l, y + b / 2], c);
  if (t) g.label(g.X(x + a + l) + t.length * 4.3 + 12, g.Y(y + b / 2), t, c, k);
};
// a ring with its hole; q is the hole’s share of the width
const ring = (g, x, y, R, q, c = 'ob', gap = 6) => {
  const id = g.id + 'r' + g.n++,
    X = g.X(x),
    Y = g.Y(y),
    r = R * g.s;
  let d = '';
  for (let t = -2 * r; t <= 2 * r; t += gap * 1.41)
    d += `M${(X + t - r).toFixed(1)} ${(Y + r).toFixed(1)}l${(2 * r).toFixed(1)} ${(-2 * r).toFixed(1)}`;
  const o = (z, s) =>
    `M${(X - z).toFixed(1)} ${Y.toFixed(1)}a${z.toFixed(1)} ${z.toFixed(1)} 0 1 ${s} ${(2 * z).toFixed(1)} 0a${z.toFixed(1)} ${z.toFixed(1)} 0 1 ${s} ${(-2 * z).toFixed(1)} 0Z`;
  g.o += `<clipPath id="${id}"><path clip-rule="evenodd" d="${o(r, 1)}${q > 0.001 ? o(r * q, 0) : ''}"/></clipPath><path class="ha" clip-path="url(#${id})" d="${d}"/>`;
  g.circ(x, y, R, c);
  if (q > 0.001) g.circ(x, y, R * q, c);
  return g;
};
export { ring };
export const tubes = {
  mineral(C, i, v, p, w, h) {
    const g = page(w, h),
      kg = v[i] / G0,
      r = cl(34 * Math.cbrt(p.sg / at0(C, 'sg')), 18, h * 0.2),
      x = w * 0.42,
      y = h - 20;
    g.ground(x - 90, x + 90, y, true);
    g.hatch(rect(x - 5, h * 0.48, 10, y - h * 0.48), 45, 5).box(x - 5, h * 0.48, 10, y - h * 0.48);
    g.line([x, h * 0.48], [x, h * 0.48 - 22], 'th');
    const c = h * 0.48 - 22 - r;
    g.hatch(oval(x, c, r, r), 45, 7).circ(x, c, r);
    g.text(x + 5, h * 0.72, '1 mm² of it', 'la', 'start', 16, 5);
    g.label(x, h - c, kg.toFixed(kg < 10 ? 1 : 0) + ' kg', '');
    g.label(x + r + 76, h - c, hv(C, 'sg', p), 'hot', 'sg');
    g.text(x - r, c, 'the most it can carry', 'la', 'end', -14, 5);
    return g;
  },
  self(C, i, v, p, w, h) {
    const q = 1 - 1 / p.x,
      g = new Sheet(
        w,
        h,
        [
          [-1, -1],
          [1, 1],
        ],
        [60, 26, 60, 26],
      );
    ring(g, 0, 0, 1, q);
    g.line([-1.14, 0], [1.14, 0], 'ce').line([0, -1.14], [0, 1.14], 'ce');
    g.dim([0, 0], [Math.cos(0.6), Math.sin(0.6)], 0, 'radius', '', { at: 0.45, flat: 1 });
    g.dim([-1, 0], [-q, 0], 0, 'wall', '', { flat: 1, dx: -(1 / p.x) * g.s * 0.5 - 44, dy: -20 });
    g.label(g.X(1) + 84, g.Y(-0.7), hv(C, 'x', p) + ' the wall', 'hot', 'x');
    return g;
  },
  // two rods that break under the same load: solid, and this one
  pole(C, i, v, p, w, h) {
    const q = 1 - 1 / p.x,
      D = v[2],
      S = D * Math.cbrt(1 - q ** 4),
      m = Math.max(D, S),
      g = new Sheet(
        w,
        h,
        [
          [-S / 2, -m / 2],
          [S / 2 + m * 0.9 + D, m / 2],
        ],
        [90, 30, 90, 62],
      ),
      x = S / 2 + m * 0.9 + D / 2;
    ring(g, 0, 0, S / 2, 0, 'gh', 9);
    ring(g, x, 0, D / 2, q);
    g.dim([x - D / 2, -D / 2], [x + D / 2, -D / 2], 20, say(C, i, v, p).replace(' wide', ''), 'out', { flat: 1 });
    g.dim([-S / 2, -S / 2], [S / 2, -S / 2], 20, S.toFixed(S < 10 ? 1 : 0) + ' mm', '', { flat: 1 });
    g.text(0, S / 2, 'solid, as strong', 'la', 'middle', 0, -10);
    g.label(cl(g.X((S / 2 + x - D / 2) / 2), 90, w - 90), h - 13, 'bent by ' + hv(C, 'M', p), 'hot', 'M');
    return g;
  },
  weigh(C, i, v, p, w, h) {
    const q = 1 - 1 / p.x,
      D = v[2],
      S = D * Math.cbrt(1 - q ** 4),
      g = page(w, h),
      k = (h - 84) / Math.max(130, v[i] * 1.08),
      a = w * 0.42,
      b = w * 0.7,
      z = w * 0.13;
    const wall = (100 * D * D * (1 - q * q)) / (S * S),
      fill = (100 * D * D * p.k * q * q) / (S * S);
    g.line([w * 0.3, 40], [w * 0.92, 40], 'di');
    g.box(a, 40, z, 100 * k, 'ob', 45, 8)
      .box(b, 40, z, wall * k, 'ob', 45, 8)
      .box(b, 40 + wall * k, z, fill * k, 'ob', 0, 7);
    g.dim([b + z, 40], [b + z, 40 + v[i] * k], 18, v[i].toFixed(0) + '%', 'out', { flat: 1, dx: 34 });
    g.note(a + z / 2, h - 18, 'solid').note(b + z / 2, h - 18, 'this one');
    if (wall * k > 22) g.note(b - 10, h - 40 - (wall * k) / 2 + 5, 'wall', 'end');
    if (fill * k > 14) g.note(b - 10, h - 40 - wall * k - (fill * k) / 2 + 5, 'filling', 'end');
    g.label(w * 0.15, h * 0.5, (p.k < 0.05 ? '' : 'inside ') + hv(C, 'k', p), 'hot', 'k').note(
      w * 0.15,
      h * 0.5 + 30,
      'as heavy as the wall',
    );
    return g;
  },
  // the whole length, with a piece cut away
  bonew(C, i, v, p, w, h) {
    const L = p.L * 1000,
      D = v[2],
      q = 1 - 1 / p.x,
      g = new Sheet(
        w,
        h,
        [
          [0, -Math.max(D, L * 0.09)],
          [L, Math.max(D, L * 0.09)],
        ],
        [50, 40, 50, 70],
      ),
      R = D / 2,
      // a bone has ends; a tower of glass threads is the same all the way
      e = C.net ? R : R * 1.55,
      P = [];
    for (let j = 0; j <= 60; j++) {
      const x = (j / 60) * L,
        u = Math.min(x, L - x) / (R * 3);
      P.push([
        x,
        u < 1 && !C.net
          ? u < 0.12
            ? e * Math.sqrt(u / 0.12)
            : R + (e - R) * (0.5 + 0.5 * Math.cos(Math.PI * cl((u - 0.12) / 0.88, 0, 1)))
          : R,
      ]);
    }
    const all = [
        ...P,
        ...P.slice()
          .reverse()
          .map(a => [a[0], -a[1]]),
      ],
      a = L * 0.36,
      b = L * 0.64;
    g.path(all, 'ob', true);
    if (C.net)
      for (let j = 0, m = C.net; j * m < L + 2 * R; j++) {
        // squares, and every other one crossed
        if (j * m < L) g.line([j * m, -R], [j * m, R], 'th');
        for (const s of [1, -1]) {
          const x0 = j * 2 * m - 2 * R;
          if (x0 > L) continue;
          const t0 = Math.max(0, -x0),
            t1 = Math.min(2 * R, L - x0);
          if (t1 > t0) g.line([x0 + t0, s * (t0 - R)], [x0 + t1, s * (t1 - R)], 'th');
        }
        if (j * m < R) for (const s of j ? [1, -1] : [1]) g.line([0, s * j * m], [L, s * j * m], 'th');
      }
    g.box(a, -R, b - a, 2 * R, 'fi')
      .box(a, R * q, b - a, R * (1 - q), 'ob', 45, 5)
      .box(a, -R, b - a, R * (1 - q), 'ob', 45, 5);
    g.line([-L * 0.03, 0], [L * 1.03, 0], 'ce');
    g.dim([0, -e], [L, -e], 22, hv(C, 'L', p), 'hot', { k: 'L' });
    g.label(w / 2, cl(g.Y(e) - 26, 16, h), say(C, i, v, p), 'out');
    g.note(w / 2, h - 12, 'cut open in the middle');
    return g;
  },
};
export const bamboo = {
  // one chain of sugar rings, pulled
  strand(C, i, v, p, w, h) {
    const n = 7,
      g = new Sheet(
        w,
        h,
        [
          [0, -1.4],
          [n * 2.2, 1.4],
        ],
        [70, 20, 150, 20],
      );
    for (let j = 0; j < n; j++) {
      const x = (j + 0.5) * 2.2,
        y = j % 2 ? 0.16 : -0.16,
        P = Array.from({ length: 6 }, (_, q) => [
          x + 0.78 * Math.cos((q * 60 * Math.PI) / 180),
          y + 0.62 * Math.sin((q * 60 * Math.PI) / 180),
        ]);
      g.hatch(P, 45, 7).path(P, 'ob', true);
      if (j) g.line([x - 2.2 + 0.78, -y], [x - 0.78, y]);
    }
    pulled(g, 0.3, -0.16, n * 2.2 - 0.6, 0.3, hv(C, 'E0', p), 'hot', 'E0');
    g.note(w / 2 - 40, h - 14, 'to stretch it 1%, pull with ' + (p.E0 * 10).toFixed(0) + ' N on each mm²');
    return g;
  },
  // chains wound round one fibre
  wet(C, i, v, p, w, h) {
    const g = page(w, h),
      a = w * 0.16,
      W = w * 0.5,
      y = h * 0.34,
      H = h * 0.36;
    g.hatch(rect(a, y, W, H), p.mf, cl(3.4 / p.cr, 4.5, 60), 'ob ha').box(a, y, W, H);
    g.line([a, y + H / 2], [a + W, y + H / 2], 'ce');
    g.ang([a + W * 0.3, y + H / 2], W * 0.42, 0, Math.max(0.01, p.mf), hv(C, 'mf', p), 'hot', 'mf', 0);
    pulled(g, a, y, W, H, say(C, i, v, p), 'out');
    g.label(a + W * 0.3, h - y + 28, hv(C, 'cr', p) + ' good chains', 'hot', 'cr');
    g.note(a, h - y - H - 14, 'the chains in the wall of one fibre', 'start');
    return g;
  },
  // from inside to outside: each ring is a bundle of fibres
  fibres(C, i, v, p, w, h) {
    const g = page(w, h),
      a = w * 0.12,
      W = w * 0.62,
      y = 46,
      H = h - 90,
      n = 11,
      In = Math.max(2, 2 * p.V - p.x);
    for (let c = 0; c < n; c++) {
      const s = In + ((p.x - In) * (c + 0.5)) / n,
        d = W / n,
        rows = Math.floor(H / d);
      for (let r = 0; r < rows; r++) {
        const R = Math.min(0.62 * d, d * Math.sqrt(s / 100 / Math.PI)),
          x = a + (c + 0.5) * d,
          Y = y + (r + 0.5) * (H / rows);
        g.hatch(oval(x, Y, R, R, 20), 45, 5).circ(x, Y, R);
      }
    }
    g.box(a, y, W, H, 'th');
    g.note(a, h - 22, 'inside', 'start').note(a + W, h - 22, 'outside', 'end');
    g.label(a + W + 66, h * 0.4, say(C, i, v, p), 'out');
    g.label(a + W + 66, h * 0.68, hv(C, 'x', p) + ' fibre', 'hot', 'x');
    return g;
  },
  wall(C, i, v, p, w, h) {
    const D = p.D,
      t = Math.min(p.w, D / 2 - 0.5),
      g = new Sheet(
        w,
        h,
        [
          [-D / 2, -D / 2],
          [D / 2, D / 2],
        ],
        [60, 14, 60, 48],
      );
    ring(g, 0, 0, D / 2, 1 - (2 * t) / D, 'ob', 5);
    g.dim([-D / 2, -D / 2], [D / 2, -D / 2], 20, hv(C, 'D', p), 'hot', { k: 'D' });
    g.dim([D / 2 - t, 0], [D / 2, 0], 0, hv(C, 'w', p), 'hot', { k: 'w', flat: 1, dx: t * g.s * 0.5 + 58 });
    g.label(g.X(0), g.Y(0), say(C, i, v, p), 'out');
    return g;
  },
  // held at one end, pushed at the other
  pole(C, i, v, p, w, h) {
    const L = p.L * 1000,
      s = v[i],
      k = cl(Math.round((L * 0.14) / Math.max(0.01, s)), 1, 50),
      D = p.D,
      P = [],
      Q = [];
    for (let q = 0; q <= 40; q++) {
      const x = q / 40,
        y = -Math.min(L * 0.7, s * k) * ((3 * x * x - x ** 3) / 2);
      P.push([x * L, y + D / 2]);
      Q.push([x * L, y - D / 2]);
    }
    const S = [...P, ...Q.slice().reverse()],
      e = P[40],
      g = new Sheet(w, h, [...S, [0, L * 0.05], [L, L * 0.04]], [70, 40, 130, 40]);
    g.hatch(rect(-14 / g.s, -D * 1.6 - 20 / g.s, 14 / g.s, D * 3.2 + 40 / g.s), 45, 6).line(
      [0, -D * 1.6 - 20 / g.s],
      [0, D * 1.6 + 20 / g.s],
    );
    g.box(0, -D / 2, L, D, 'gh')
      .hatch(S, 45, 9)
      .path(S, 'ob', true);
    g.dim([0, D / 2], [L, D / 2], -20, hv(C, 'L', p), 'hot', { k: 'L' });
    g.arrow([L, e[1] + 44 / g.s], [L, e[1] + 3 / g.s], 'hot').label(g.X(L) - 46, g.Y(e[1]) - 34, hv(C, 'F', p), 'hot', 'F');
    g.dim([L, -D / 2], [L, Q[40][1]], -24, say(C, i, v, p), 'out', { flat: 1, dx: 46 });
    if (k > 1) g.note(w * 0.36, h - 12, 'the sag is drawn ' + k + ' times larger');
    return g;
  },
  grove(C, i, v, p, w, h) {
    const H = v[i],
      D = p.D / 1000,
      g = new Sheet(
        w,
        h,
        [
          [-H * 0.5, 0],
          [H * 0.8, H],
        ],
        [90, 14, 60, 26],
      ),
      r = Math.max(D / 2, 1.6 / g.s);
    g.ground(-H * 0.5, H * 0.8).box(-r, 0, 2 * r, H, 'ob', 45, 4);
    for (let q = 1; q < 24; q++) g.line([-r * 1.5, (q / 24) * H], [r * 1.5, (q / 24) * H], 'ob');
    g.dim([-r, 0], [-r, H], -30, say(C, i, v, p).replace(' tall', ''), 'out', { flat: 1, dx: -34 });
    g.person(H * 0.22, 0).text(H * 0.22, 0, 'a person', 'la', 'start', 14, -6);
    g.label(g.X(H * 0.45), g.Y(H * 0.7), hv(C, 'ro', p), 'hot', 'ro').note(
      g.X(H * 0.45),
      g.Y(H * 0.7) + 28,
      'any taller, and it bows over',
    );
    return g;
  },
};
// plates like bricks: n rows, how long and thick, by how much they overlap
const wallOf = (g, L, t, o, rows, x0, x1, shift = 0) => {
  const m = t * 0.16;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2 ? o * L : 0) + (r % 2 ? shift : 0);
    for (let x = off - 3 * L; x < x1; x += L * 1.03) {
      const a = Math.max(x, x0),
        b = Math.min(x + L, x1);
      if (b - a > L * 0.02) g.box(a, r * (t + m), b - a, t, 'ob', r % 2 ? 135 : 45, 8);
    }
  }
  return rows * (t + m);
};
export const bricks = {
  strand(C, i, v, p, w, h) {
    const g = page(w, h),
      W = w * 0.4,
      a = w * 0.2,
      t = h * 0.2,
      y = h * 0.28,
      m = h * 0.09,
      s = cl(26 * Math.sqrt(p.ta / at0(C, 'ta')), 4, 60);
    g.box(a, y, W, t, 'ob', 45, 9).box(a + s, y + t + m, W, t, 'ob', 135, 9);
    for (let q = 0; q <= 14; q++) g.line([a + s + (q / 14) * (W - s), y + t], [a + s * 2 + (q / 14) * (W - s) * 0.97, y + t + m], 'th');
    g.arrow([a + W + s, y + 1.5 * t + m], [a + W + s + 70, y + 1.5 * t + m], 'hot').arrow([a, y + t / 2], [a - 60, y + t / 2]);
    g.label(a + W + s + 126, h - y - 1.5 * t - m, hv(C, 'ta', p), 'hot', 'ta');
    g.note(a + W + s + 14, h - y - t - m / 2 + 5, 'the glue', 'start').note(a + W * 0.5, h - 14, 'two plates, sliding');
    return g;
  },
  self(C, i, v, p, w, h) {
    const L = p.Lt,
      t = p.h,
      n = Math.max(3, Math.min(9, Math.floor((L * 0.5) / t))),
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [L * 1.7, n * t * 1.16],
        ],
        [30, 40, 110, 44],
      );
    const H = wallOf(g, L, t, p.o, n, 0, L * 1.7);
    g.dim([(3 * 1.03 - 3) * L, 0], [(3 * 1.03 - 3) * L + L, 0], 20, hv(C, 'Lt', p), 'hot', { k: 'Lt' });
    g.dim([L * 1.7, H - t * 1.16], [L * 1.7, H - t * 0.16], 16, hv(C, 'h', p), 'hot', { k: 'h', flat: 1, dx: 50 });
    g.label(w * 0.45, 18, say(C, i, v, p) + ' times as long as thick', 'out');
    return g;
  },
  pullout(C, i, v, p, w, h) {
    const L = p.Lt,
      t = p.h * 1.6,
      sl = L * 0.05,
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [L * 1.8, Math.max(5 * t * 1.16, L * 0.3)],
        ],
        [70, 34, 150, 44],
      );
    const H = wallOf(g, L, t, p.o, 5, 0, L * 1.8, sl),
      a = (3 * 1.03 - 3) * L;
    g.arrow([L * 1.8, H / 2], [L * 1.8 + 50 / g.s, H / 2], 'out').arrow([0, H / 2], [-50 / g.s, H / 2], 'out');
    g.label(g.X(L * 1.8) + 102, g.Y(H / 2), say(C, i, v, p), 'out');
    g.dim([a, 0], [a + p.o * L, 0], 20, 'overlap ' + hv(C, 'o', p), 'hot', { k: 'o', flat: 1, dx: p.o * L * g.s < 150 ? 70 : 0 });
    g.note(w * 0.42, 20, 'rows slide, and the glue between them holds');
    return g;
  },
  // a crack coming in from the left; every row it wakes must slide before it can pass
  crackb(C, i, v, p, w, h) {
    const n = Math.max(1, Math.round(p.Nz)),
      g = page(w, h),
      m = Math.min(24, n + 6),
      t = (h - 40) / m,
      L = w * 0.2,
      x0 = w * 0.08,
      x1 = w * 0.7,
      tipX = w * 0.42,
      mid = 20 + (h - 40) / 2,
      half = (Math.min(n, 24) * t) / 2;
    for (let r = 0; r < m; r++) {
      const y = 20 + r * t,
        on = Math.abs(y + t / 2 - mid) < half + 0.01,
        off = (r % 2) * p.o * L,
        op = Math.max(0, 1 - Math.abs(y + t / 2 - mid) / (h * 0.5));
      for (let x = x0 + off - L; x < x1; x += L * 1.04) {
        const a = Math.max(x, x0),
          b = Math.min(x + L, x1);
        if (b - a > 3) g.box(a, y + 1, b - a, Math.max(0.8, t - 2.4), on ? 'ob' : 'th', on && t > 8 ? 45 : null, 6);
      }
      if (op < 0) break;
    }
    const K = [
      [x0 - 8, mid + 11],
      [tipX, mid],
      [x0 - 8, mid - 11],
    ];
    g.path(K, 'fi', true).path(K, 'ob');
    g.dim([x1, mid - half], [x1, mid + half], 20, hv(C, 'Nz', p).replace(' rows', '') + ' rows slide', 'hot', {
      k: 'Nz',
      flat: 1,
      dx: 70,
    });
    g.label(w * 0.84, 26, say(C, i, v, p), 'out').note(w * 0.84, 54, 'to open it by a m²');
    if (n > 24) g.note(w * 0.84, h - 20, '24 of them are drawn');
    return g;
  },
  notch(C, i, v, p, w, h) {
    const a = v[i],
      g = new Sheet(
        w,
        h,
        [
          [-3 * a, -2.1 * a],
          [3 * a, 0.5 * a],
        ],
        [30, 30, 30, 14],
      ),
      P = [
        [-3 * a, 0],
        [-0.22 * a, 0],
        [0, -a],
        [0.22 * a, 0],
        [3 * a, 0],
      ];
    g.hatch([...P, [3 * a, -2.1 * a], [-3 * a, -2.1 * a]], 45, 11).path(P);
    g.dim([0, 0], [0, -a], -0.7 * a * g.s, say(C, i, v, p), 'out', { flat: 1, dx: 48 });
    for (const s of [-1, 1]) g.arrow([s * 1.6 * a, -1.6 * a], [s * 2.5 * a, -1.6 * a], '');
    g.label(g.X(0), g.Y(-1.6 * a), v[2].toFixed(0) + ' MPa', '');
    g.label(g.X(-2 * a), g.Y(-0.55 * a), hv(C, 'E', p) + ' stiff', 'hot', 'E');
    g.note(20, 20, 'the face of the shell, scratched', 'start');
    return g;
  },
  shell(C, i, v, p, w, h) {
    const H = v[i],
      D = 0.1 * Math.cbrt(p.Ms / 300) * 1.15,
      g = new Sheet(
        w,
        h,
        [
          [-0.2, 0],
          [0.2, Math.max(H + D * 0.5, 0.25)],
        ],
        [100, 14, 100, 26],
      ),
      sh = (y, c, ha) => {
        const P = [];
        for (let q = 0; q <= 30; q++) P.push([(-Math.cos((q / 30) * Math.PI) * D) / 2, y + Math.sin((q / 30) * Math.PI) * D * 0.36]);
        if (ha)
          g.hatch([...P, ...P.map(a => [a[0] * 0.84, y + (a[1] - y) * 0.76]).reverse()], 45, 4).path(
            P.map(a => [a[0] * 0.84, y + (a[1] - y) * 0.76]),
          );
        g.path(P, c, true);
      };
    const W = 130 / g.s;
    g.ground(-W, W);
    sh(H, 'ob', true);
    sh(0, 'gh', false);
    for (const q of [0.25, 0.5, 0.75]) sh(H * (1 - q * q), 'th', false);
    g.dim([D * 0.5, 0], [D * 0.5, H], 30, say(C, i, v, p), 'out', { flat: 1, dx: 38 });
    g.label(g.X(-D / 2) - 56, g.Y(H + D * 0.15), hv(C, 'Ms', p), 'hot', 'Ms');
    g.label(g.X(-W) - 20 < 60 ? 70 : g.X(-W) - 20, h - 40, hv(C, 'Ar', p) + ' must break', 'hot', 'Ar');
    return g;
  },
};
// one wing with its seed, from above: R long
const wing = (g, x, y, R, a, c = 'ob', ha = 45) => {
  const P = turned(
    [
      [0, 0.05],
      [0.12, 0.1],
      [0.3, 0.06],
      [0.95, 0.09],
      [1, 0.02],
      [0.9, -0.15],
      [0.62, -0.23],
      [0.36, -0.15],
      [0.2, -0.03],
      [0.08, -0.08],
      [0, -0.05],
    ].map(q => [q[0] * R, q[1] * R]),
    a,
    x,
    y,
  );
  if (ha !== null) g.hatch(P, ha + a, 7);
  return g.path(P, c, true);
};
export const wings = {
  // a column of air: the higher, the farther apart
  gas(C, i, v, p, w, h) {
    const g = page(w, h),
      a = w * 0.2,
      W = w * 0.34,
      top = 6000,
      Y = z => 26 + (z / top) * (h - 44);
    let s = 7;
    const r = () => ((s = (s * 16807) % 2147483647), s / 2147483647);
    for (let q = 0; q < 420; q++) {
      const z = r() * top,
        x = a + r() * W;
      if (r() < Math.exp(-z / 4200)) g.circ(x, Y(z), 1.9, 'th');
    }
    g.line([a, Y(0)], [a, h - 18], 'th')
      .line([a + W, Y(0)], [a + W, h - 18], 'th')
      .line([a - 30, Y(0)], [a + W + 30, Y(0)]);
    const y = Y(p.z);
    g.line([a - 14, y], [a + W + 14, y], 'gh')
      .box(a + W / 2 - 14, y, 28, 28, 'fi')
      .box(a + W / 2 - 14, y, 28, 28, 'ob out');
    g.label(a - 60, h - y - 14, hv(C, 'z', p), 'hot', 'z');
    g.label(a + W + 82, h - y - 14, say(C, i, v, p), 'out').note(a + W + 136, h - y - 9, 'for each litre', 'start');
    g.note(a + W / 2, h - 6, 'the sea');
    return g;
  },
  // the weight that rests on one square metre, as water
  self(C, i, v, p, w, h) {
    const kg = p.q / G0,
      a = Math.cbrt(kg / 1000),
      g = new Sheet(
        w,
        h,
        [
          [0, -0.05],
          [1.35, 0.42],
        ],
        [70, 24, 130, 40],
      ),
      T = (x, y, z = 0) => [x + y * 0.4, y * 0.36 + z],
      Q = [T(0, 0), T(1, 0), T(1, 1), T(0, 1)];
    g.hatch(Q, 20, 12).path(Q, 'ob', true);
    const c = 0.5 - a / 2,
      F = [T(c, c), T(c + a, c), T(c + a, c, a), T(c, c, a)],
      U = [T(c, c, a), T(c + a, c, a), T(c + a, c + a, a), T(c, c + a, a)],
      S = [T(c + a, c), T(c + a, c + a), T(c + a, c + a, a), T(c + a, c, a)];
    for (const f of [F, U, S]) g.path(f, 'fi', true).hatch(f, 45, 5).path(f, 'ob', true);
    g.dim(Q[0], Q[1], 20, '1 m', '');
    g.label(g.X(T(0.5, 0.5)[0]) + 20, cl(g.Y(T(0.5, 0.5, a)[1]) - 34, 14, h), hv(C, 'q', p), 'hot', 'q');
    g.note(g.X(1.2), g.Y(0.08), kg < 0.1 ? (kg * 1000).toFixed(1) + ' g of water' : (kg * 1000).toFixed(0) + ' g of water', 'start').note(
      g.X(1.2),
      g.Y(0.08) + 20,
      'weighs as much',
      'start',
    );
    return g;
  },
  // where it is, one second after another
  fall(C, i, v, p, w, h) {
    const n = 4,
      s = v[i],
      g = new Sheet(
        w,
        h,
        [
          [-s * 1.2, -n * s],
          [s * 1.2, 0],
        ],
        [90, 26, 90, 20],
      );
    for (let q = 0; q <= n; q++) {
      const y = -q * s;
      g.line([-20 / g.s - 60 / g.s, y], [120 / g.s, y], 'ex');
      const R = 40 / g.s,
        P = strip(-R * 0.15, y, 18 - q * 2, 0.25 / R, R * 1.5, 5 / g.s, 12);
      g.path(P.all, 'fi', true)
        .path(P.all, q ? 'ob' : 'gh', true)
        .circ(-R * 0.15, y, 6 / g.s, q ? 'ob' : 'gh');
      g.text(-80 / g.s, y, q + ' s', 'la', 'end', -8, 5);
    }
    g.dim([120 / g.s, -2 * s], [120 / g.s, -3 * s], -8, say(C, i, v, p), 'out', { flat: 1, dx: 54 });
    g.label(w * 0.16, h * 0.5, C.k.find(k => k.id === 'C').f(p.C), 'hot', 'C');
    return g;
  },
  fall2(C, i, v, p, w, h) {
    const R = p.R,
      g = new Sheet(
        w,
        h,
        [
          [-R, -R],
          [R, R],
        ],
        [110, 14, 150, 14],
      );
    g.circ(0, 0, R, 'gh');
    for (let q = 1; q < 6; q++) wing(g, 0, 0, R, -q * 34, 'th', null);
    wing(g, 0, 0, R, 0, 'fi', null);
    wing(g, 0, 0, R, 0);
    g.circ(0, 0, R * 0.05, 'ob');
    g.dim([0, 0], [R, 0], -16, hv(C, 'R', p), 'hot', { k: 'R', dy: 0 });
    g.ang([0, 0], R * g.s + 6, 200, 128, '', 'out');
    g.o = g.o.replace(/<g class=""><rect class="bk"[^>]*\/><text class="nu out"[^>]*><\/text><\/g>/, '');
    g.label(w - 84, h * 0.3, say(C, i, v, p).replace(' turns a second', '×') + ' a second', 'out');
    g.note(w - 84, h * 0.3 + 28, 'round in ' + (1000 / Math.max(1e-6, v[i])).toFixed(0) + ' ms');
    g.label(
      74,
      h * 0.3,
      C.k
        .find(k => k.id === 'J')
        .f(p.J)
        .replace(' as fast', ''),
      'hot',
      'J',
    ).note(74, h * 0.3 + 28, 'as fast as it falls');
    return g;
  },
  land(C, i, v, p, w, h) {
    const D = Math.max(v[i], 0.001),
      H = p.H,
      m = Math.max(D, H * 1.2),
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [m, H],
        ],
        [100, 34, 70, 50],
      );
    g.ground(0, m);
    const T = [
      [-H * 0.02, 0],
      [-H * 0.008, H],
      [H * 0.008, H],
      [H * 0.02, 0],
    ];
    g.hatch(T, 45, 4).path(T, 'ob', true).line([0, H], [D, 0], 'gh');
    for (const q of [0.12, 0.3, 0.48, 0.66, 0.84]) wing(g, D * q, H * (1 - q), 26 / g.s, 20, 'ob', null);
    g.dot(D, 0);
    g.dim([0, 0], [D, 0], 26, say(C, i, v, p).replace(' away', ''), 'out', { flat: 1 });
    g.dim([0, 0], [0, H], -24, hv(C, 'H', p), 'hot', { k: 'H', flat: 1, dx: -22 });
    g.arrow([m * 0.55, H * 0.92], [m * 0.55 + 70 / g.s, H * 0.92], 'hot').label(
      g.X(m * 0.55) + 126,
      g.Y(H * 0.92),
      hv(C, 'W', p),
      'hot',
      'W',
    );
    g.person(m * 0.93, 0);
    return g;
  },
  // the edge of a forest, a seeding at a time
  forest(C, i, v, p, w, h) {
    const D = Math.max(0.001, v[4]),
      n = 4,
      H = Math.max(p.H, D * 0.2),
      g = new Sheet(
        w,
        h,
        [
          [-D * 0.5, 0],
          [n * D, H],
        ],
        [30, 60, 60, 56],
      );
    g.ground(-D * 0.5, n * D);
    for (let q = 0; q <= n; q++) {
      const x = q * D,
        c = q ? (q === 1 ? 'ob' : 'gh') : 'ob',
        s = p.H * (q ? 1 - 0.16 * q : 1);
      g.path(
        [
          [x, 0],
          [x, s * 0.4],
        ],
        c,
      ).path(oval(x, s * 0.66, Math.min(s * 0.26, D * 0.4), s * 0.34, 30), c, true);
      if (q < 2) g.hatch(oval(x, s * 0.66, Math.min(s * 0.26, D * 0.4), s * 0.34, 30), 45, 7);
      g.text(x, 0, q ? 'year ' + Math.round(q * p.Y) : 'now', 'la', 'middle', 0, 28);
    }
    g.dim([0, p.H], [D, p.H], -16, Math.round(D) + ' m', '', { flat: 1 });
    g.label(w * 0.5, 20, say(C, i, v, p), 'out');
    g.label(w * 0.84, 20, hv(C, 'Y', p) + ' to seed', 'hot', 'Y');
    return g;
  },
};
// an insect from the side, its head to the right
const BUG = [
  [0, 0.12],
  [0.14, 0.34],
  [0.4, 0.42],
  [0.78, 0.3],
  [1, 0.16],
  [0.95, 0.08],
  [0.5, 0.04],
  [0.1, 0.03],
];
export const jumpers = {
  // the bow beneath its wings: straight when at rest, bent when wound up
  arch(C, i, v, p, w, h) {
    const L = 10,
      k = cl(0.1 * Math.sqrt(p.e / at0(C, 'e')), 0.01, 0.27),
      A = strip(0, 0, (k * L) / 2 / rad, k, L, 0.55, 40),
      Z = strip(0, 0, 0, 1e-6, L, 0.55, 40),
      g = new Sheet(w, h, [...A.all, ...Z.all.map(a => [a[0], a[1]]), [0, -0.6], [L, 3.6]], [80, 34, 80, 34]);
    g.path(Z.all, 'gh', true).hatch(A.outer, 45, 6).hatch(A.inner, -45, 6).path(A.all, 'ob', true).path(A.M, 'th');
    for (const e of [0, 1]) {
      const q = e ? A.end : [0, 0];
      g.arrow([q[0] + (e ? 1.3 : -1.3), q[1]], [q[0] + (e ? 0.25 : -0.25), q[1]]);
    }
    const m = A.M[20];
    g.label(g.X(m[0]), g.Y(m[1]) - 30, 'holds ' + hv(C, 'e', p) + '/kg', 'hot', 'e');
    g.text(L, 0, 'at rest', 'la', 'start', 8, 18);
    g.note(
      w / 2,
      h - 10,
      'enough to lift its whole body ' + (p.e / G0 < 1 ? ((100 * p.e) / G0).toFixed(0) + ' cm' : (p.e / G0).toFixed(1) + ' m'),
    );
    return g;
  },
  // all of it, as one gram lifted
  spring(C, i, v, p, w, h) {
    const H = (v[i] / (0.001 * G0)) * 1000,
      q = 10,
      g = new Sheet(
        w,
        h,
        [
          [-30, 0],
          [30, Math.max(H + q, 24)],
        ],
        [110, 18, 110, 26],
      ),
      W = 120 / g.s;
    g.ground(-W, W)
      .box(-q / 2, 0, q, q, 'gh')
      .box(-q / 2, H, q, q, 'fi')
      .box(-q / 2, H, q, q, 'ob', 45, 7);
    g.dim([q / 2, 0], [q / 2, H], 30, metres(H / 1000), '', { flat: 1, dx: 40 });
    g.label(g.X(-q / 2) - 76, g.Y(H + q / 2), say(C, i, v, p), 'out');
    g.note(g.X(-q / 2) - 76, g.Y(H + q / 2) + 28, 'lifts 1 g of water');
    g.label(g.X(W) + 40, h * 0.3, 'body ' + hv(C, 'm', p), 'hot', 'm');
    return g;
  },
  // one push of the legs: how far it moves while it still touches the ground
  self(C, i, v, p, w, h, body = BUG) {
    const L = p.Ln,
      s = (v[2] * p.t) / 2,
      g = new Sheet(
        w,
        h,
        [
          [-L * 0.4, 0],
          [L * 1.3 + s, L * 0.55 + s],
        ],
        [70, 24, 120, 24],
      ),
      bug = (x, y, c, ha) => {
        const P = turned(
          body.map(a => [(1 - a[0]) * L, a[1] * L]),
          28,
          x,
          y,
        );
        if (ha) g.hatch(P, 45, 7);
        g.path(P, c, true);
      };
    g.ground(-L * 0.5, L * 1.3 + s + L * 0.2);
    bug(0, L * 0.05, 'gh');
    const d = s * Math.SQRT1_2,
      x = d,
      y = d + L * 0.05;
    bug(x, y, 'ob', true);
    g.line([x + L * 0.3, y + L * 0.22], [L * 0.1, L * 0.06]).line([L * 0.1, L * 0.06], [L * 0.28, 0]);
    const a = [x + L * 0.95, y + L * 0.7],
      l = 70 / g.s;
    g.arrow(a, [a[0] + l * 0.7, a[1] + l * 0.7 * 0.5], 'out').label(
      cl(g.X(a[0]) + 96, 0, w - 50),
      cl(g.Y(a[1]) - 36, 14, h),
      say(C, i, v, p),
      'out',
    );
    g.label(w * 0.8, h * 0.62, 'energy ' + hv(C, 'e', p) + '/kg', 'hot', 'e');
    g.note(w * 0.8, h * 0.62 + 28, 'its legs push for ' + (s < 1 ? s.toFixed(2) : s.toFixed(1)) + ' mm');
    return g;
  },
  // speed against time; the dashed line is a free fall
  whipg(C, i, v, p, w, h) {
    const g = page(w, h),
      a = 74,
      b = w - 60,
      B = 46,
      T = h - 34,
      t0 = at0(C, 't'),
      M = Math.max(p.t, t0) * 1.35,
      X = q => a + (q / M) * (b - a),
      Vm = Math.max(v[2], 0.1) * 1.05,
      Y = q => B + (q / Vm) * (T - B);
    g.line([a, B], [b, B], 'di').line([a, B], [a, T], 'di');
    g.hatch(
      [
        [a, B],
        [X(p.t), Y(v[2])],
        [X(p.t), B],
      ],
      45,
      8,
    );
    g.line([a, B], [X(p.t), Y(v[2])], 'ob out')
      .line([X(p.t), B], [X(p.t), Y(v[2])], 'th')
      .line([a, Y(v[2])], [X(p.t), Y(v[2])], 'gh');
    g.line([a, B], [b, Math.min(T, Y((M / 1000) * G0))], 'gh');
    g.note(b, h - B - Math.min(T - B, ((M / 1000) * G0 * (T - B)) / Vm) - 8, 'falling: 1× gravity', 'end');
    g.dim([a, B], [X(p.t), B], 20, hv(C, 't', p), 'hot', { k: 't', flat: 1 });
    g.label(a - 34, h - Y(v[2]), v[2].toFixed(1) + ' m/s', '');
    g.label((a + X(p.t)) / 2 + 20, h - (B + Y(v[2])) / 2, say(C, i, v, p), 'out');
    return g;
  },
  // straight up, seen at even moments; dashed is how high with no air
  leap(C, i, v, p, w, h) {
    const H = v[i],
      H0 = p.e / G0,
      g = new Sheet(
        w,
        h,
        [
          [-0.3 * H0, 0],
          [0.3 * H0, H0],
        ],
        [100, 24, 100, 26],
      ),
      W = 130 / g.s;
    g.ground(-W, W)
      .line([-60 / g.s, H0], [60 / g.s, H0], 'gh')
      .text(60 / g.s, H0, 'with no air: ' + (H0 < 1 ? (H0 * 100).toFixed(0) + ' cm' : H0.toFixed(2) + ' m'), 'la', 'start', 8, 5);
    const n = 8;
    for (let q = 0; q <= n; q++) {
      const y = H * (1 - (1 - q / n) ** 2);
      g.circ(0, y, 5 / g.s, q === n ? 'ob' : 'gh');
    }
    g.line([0, 0], [0, H], 'th');
    g.dim([0, 0], [0, H], -46, say(C, i, v, p), 'out', { flat: 1, dx: -30 });
    g.label(g.X(0) + 120, g.Y(H * 0.4), hv(C, 'Ar', p) + ' of it', 'hot', 'Ar').note(g.X(0) + 120, g.Y(H * 0.4) + 28, 'meets the air');
    return g;
  },
  bodies(C, i, v, p, w, h) {
    const H = v[4],
      n = v[i],
      L = p.Ln / 1000,
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [0, H],
        ],
        [0, 22, 0, 26],
      ),
      X = q => (q - g.ox) / g.s,
      x = w * 0.36,
      st = Math.max(1, Math.ceil(n / 130));
    g.ground(X(w * 0.14), X(w * 0.9));
    for (let q = 0; q * st < n; q++) {
      const y = q * st * L,
        b = Math.min(st * L, H - y);
      g.box(X(x - 8), y, 16 / g.s, b, b * g.s > 3 ? 'ob' : 'th', q % 2 ? 45 : null, 4);
    }
    g.dim([X(x - 8), 0], [X(x - 8), H], -24, C.d[4][2](H, p), '', { flat: 1, dx: -34 });
    g.label(x + 92, 24, say(C, i, v, p) + ' its body', 'out');
    g.label(x + 92, h * 0.76, hv(C, 'Ln', p) + ' long', 'hot', 'Ln');
    g.note(w * 0.76, h * 0.42, 'for a person, that would be').note(
      w * 0.76,
      h * 0.42 + 22,
      'over a tower of ' + Math.round(n * 1.7) + ' m',
    );
    return g;
  },
};
