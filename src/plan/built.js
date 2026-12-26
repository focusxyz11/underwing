// Working drawings of the things people build: a mast, a table, what reaches across, a drone.
// Dashed is how it was: before a trick was given to it, or before anything was changed.
import { NARROW, Sheet, page, say, hv, cl, rect, oval } from './kit.js';
import { ring } from './frame.js';
import { long, copies, among, squeeze } from './many.js';
import { STUFF, LEAF } from '../laws/made.js';
const G0 = 9.81,
  // what a dashed line means, said once on each drawing that has one
  before = (g, y = g.h - 7) => g.note(g.w - 12, y, 'dashed: as it was', 'end'),
  was = (C, p) => {
    const o = C.was || C.made.from;
    return Object.keys(o).some(k => Math.abs((p[k] ?? o[k]) - o[k]) > 1e-6 * Math.abs(o[k] || 1)) ? o : null;
  },
  // how many times larger to draw what is too small to see: 1, 2, 5, 10, 20 …
  nice = x => {
    if (!(x > 1)) return 1;
    const e = 10 ** Math.floor(Math.log10(x));
    return e * (x / e >= 5 ? 5 : x / e >= 2 ? 2 : 1);
  },
  times = f => f.toLocaleString('en-US'),
  // all the stuffs in a row, by how stiff they are for their weight; the one in use can be pulled along
  stuffs = (g, C, p) => {
    const y = g.h - 34,
      n = Math.round(p.st),
      X = i => 40 + ((g.w - 80) * i) / (STUFF.length - 1);
    g.o += `<path class="di" d="M12 ${y}H${g.w - 12}"/>`;
    STUFF.forEach((s, i) => {
      g.o += `<path class="di" d="M${X(i).toFixed(1)} ${y}v5"/>`;
      if (i !== n && (g.w >= NARROW || !(i % 7))) g.note(X(i), y + 22, s.w);
    });
    g.o += `<circle class="pt" cx="${X(n).toFixed(1)}" cy="${y}" r="5"/>`;
    g.label(cl(X(n), 50, g.w - 50), y + 19, STUFF[n].w, 'hot', 'st');
    g.note(g.w - 12, y - 9, 'stiffer for its weight →', 'end');
  },
  hole = (C, p) => (p.hl < 0.02 ? 'solid' : hv(C, 'hl', p) + ' hollow');
// a round leg or mast, cut across
const round = (C, i, v, p, w, h) => {
  const o = was(C, p),
    D = p.Dw,
    m = Math.max(D, o ? o.Dw : 0),
    g = new Sheet(
      w,
      h,
      [
        [-m / 2, -m / 2],
        [m / 2, m / 2],
      ],
      [150, 14, 150, 104],
    );
  ring(g, 0, 0, D / 2, p.hl < 0.02 ? 0 : p.hl, 'ob', 7);
  if (o && Math.abs(o.Dw / D - 1) > 1e-6) g.circ(0, 0, o.Dw / 2, 'gh') && before(g, 20);
  g.dim([-D / 2, 0], [D / 2, 0], (m / 2) * g.s + 18, hv(C, 'Dw', p), 'hot', { k: 'Dw' });
  g.label(g.X(m / 2) + 84, g.Y(0) - 8, hole(C, p), 'hot', 'hl');
  stuffs(g, C, p);
  return g;
};
// a thin upright, with its hole; where it is thick enough to hatch, it is cut open
const post = (D, H, hl) => (g, x, n, c) => {
  const r = Math.max((D * n) / 2, 0.9 / g.s),
    T = H * n;
  if (c === 'ob' && r * g.s > 3 && hl < 0.02) g.hatch(rect(x - r, 0, 2 * r, T), 45, 6);
  g.path(rect(x - r, 0, 2 * r, T), c, true);
  if (c === 'ob' && hl > 0.02 && r * g.s > 4) g.line([x - r * hl, 0], [x - r * hl, T], 'th').line([x + r * hl, 0], [x + r * hl, T], 'th');
};
// held at one end, with one kilo hung on the other: how far it gives
const give = (C, i, v, p, w, h, t, k, kt) => {
  const L = p.Lg,
    d = (G0 * L ** 3) / (3 * v[i]),
    f = nice((0.2 * L) / d),
    S = Math.min(d * f, 0.42 * L),
    T = Math.max(t, 2.4 / 400),
    g = new Sheet(
      w,
      h,
      [
        [-L * 0.06, -L * 0.42],
        [L * 1.02, L * 0.08],
      ],
      [30, 18, 120, 18],
    ),
    z = Math.max(T, 2.6 / g.s) / 2,
    Y = x => -S * 0.5 * (3 * x * x - x ** 3),
    q = Array.from({ length: 41 }, (_, j) => j / 40),
    P = [...q.map(x => [x * L, Y(x) + z]), ...[...q].reverse().map(x => [x * L, Y(x) - z])];
  g.hatch(rect(-14 / g.s, -L * 0.2, 14 / g.s, L * 0.3), 45, 6).line([0, -L * 0.2], [0, L * 0.1]);
  g.path(rect(0, -z, L, 2 * z), 'gh', true);
  if (z * g.s > 3) g.hatch(P, 45, 6);
  g.path(P, 'ob', true);
  const b = 26 / g.s;
  g.line([L, -S - z], [L, -S - z - b * 0.5], 'th').box(L - b / 2, -S - z - b * 1.5, b, b, 'ob', 0, 6);
  g.note(g.X(L) - 20, g.Y(-S - z - b) + 5, 'one kilo', 'end');
  g.label(g.X(L) + 62, g.Y(-S / 2) + 4, d < 0.01 ? +(d * 1000).toPrecision(2) + ' mm' : long(d), '');
  g.arrow([L + 16 / g.s, 0], [L + 16 / g.s, -S]);
  g.label(g.X(L * 0.3), g.Y(-L * 0.3), say(C, i, v, p), 'out');
  g.label(g.X(L * 0.3), g.Y(0) - z * g.s - 24, hv(C, k, p) + ' ' + kt, 'hot', k);
  g.label(g.X(L * 0.68), g.Y(0) - z * g.s - 24, hv(C, 'Lg', p) + ' long', 'hot', 'Lg');
  if (f > 1) g.note(14, h - 8, 'the bend is drawn ' + times(f) + ' times larger', 'start');
  return g;
};
export const mast = {
  cut: round,
  foot: (C, i, v, p, w, h) => squeeze(C, i, v, p, w, h, 'st'),
  could(C, i, v, p, w, h) {
    const o = was(C, p),
      H = v[i],
      B = o ? C.f(o)[i] : 0,
      m = Math.max(H, p.Ht, B),
      g = new Sheet(
        w,
        h,
        [
          [-m * 0.62, 0],
          [m * 0.72, m],
        ],
        [90, 22, 70, 44],
      );
    g.ground(-m * 0.62, m * 0.72);
    post(p.Dw, H, p.hl)(g, 0, 1, 'gh');
    post(p.Dw, p.Ht, p.hl)(g, 0, 1, 'ob');
    if (o && Math.abs(B / H - 1) > 0.02)
      g.line([-m * 0.5, B], [-m * 0.02, B], 'gh').note(g.X(-m * 0.5) - 6, g.Y(B) + 5, long(B) + ' before', 'end');
    g.dim([-m * 0.2, 0], [-m * 0.2, H], 0, say(C, i, v, p), 'out', {
      flat: 1,
      dx: -20,
      at: o && Math.abs(B - H / 2) * g.s < 30 ? 0.78 : 0.5,
    });
    g.dim([m * 0.2, 0], [m * 0.2, p.Ht], 0, long(p.Ht) + ' now', '', { flat: 1, dx: 24 });
    g.label(g.X(0), h - 14, hv(C, 'Dw', p) + ' wide', 'hot', 'Dw');
    if (m > 2.2) g.person(m * 0.55, 0);
    return g;
  },
  share: (C, i, v, p, w, h) =>
    among(C, i, v, p, w, h, {
      k: 'Ht',
      pre: 'stands ',
      at: q => q / 100,
      marks: [
        [0, '0%'],
        [50, '50%'],
      ],
      end: 'here it falls',
      who: 'each mark: a living tree or plant that was measured',
    }),
  grown: (C, i, v, p, w, h) =>
    copies(C, i, v, p, w, h, {
      h: p.Ht,
      w: p.Ht * 0.3,
      k: 'Ht',
      ground: 1,
      draw: post(p.Dw, p.Ht, p.hl),
      size: n => long(p.Ht * n),
      then: 'and it falls',
    }),
};
// the table from the side: its legs, its top, and all that it carries as a cube of water
const board =
  (p, W) =>
  (g, x, n, c, load = 1) => {
    const N = Math.max(2, Math.round(p.nl)),
      L = p.Lg * n,
      b = W * n,
      t = Math.max(0.03 * L, 2 / g.s),
      a = Math.cbrt(p.Ms / 1000) * n;
    for (let q = 0; q < N; q++) post(p.Dw, p.Lg, p.hl)(g, x - b / 2 + b * 0.04 + (b * 0.92 * q) / (N - 1), n, c);
    g.box(x - b / 2, L, b, t, c);
    if (load) g.box(x - a / 2, L + t, a, a, c, c === 'ob' ? 0 : null, 9);
    return L + t + a;
  };
const wide = p => p.Lg * 1.9;
export const table = {
  cut: round,
  strut: (C, i, v, p, w, h) => give(C, i, v, p, w, h, p.Dw, 'Dw', 'wide'),
  // the foot can turn and the whole table sways: the dashed line
  fold(C, i, v, p, w, h) {
    const L = p.Lg,
      g = new Sheet(
        w,
        h,
        [
          [-L * 0.55, 0],
          [L * 0.55, L * 1.1],
        ],
        [90, 50, 90, 24],
      ),
      r = Math.max(p.Dw / 2, 1.6 / g.s),
      A = L * 0.22,
      F = Array.from({ length: 31 }, (_, q) => [A * Math.sin((q / 30) * 0.5 * Math.PI), (q / 30) * L * 0.97]);
    g.ground(-L * 0.55, L * 0.55);
    post(p.Dw, L, p.hl)(g, 0, 1, 'ob');
    g.box(-L * 0.36, L, L * 0.72, L * 0.06, 'ob', 45, 6);
    g.path(F, 'gh').path(rect(A - L * 0.36, L * 0.97, L * 0.72, L * 0.06), 'gh', true);
    g.arrow([0, L * 1.06 + 36 / g.s], [0, L * 1.07], 'out').label(g.X(0) + 84, g.Y(L * 1.06) - 26, say(C, i, v, p), 'out');
    g.dim([-L * 0.24, 0], [-L * 0.24, L], 0, hv(C, 'Lg', p), 'hot', { k: 'Lg', flat: 1, dx: -24 });
    g.label(g.X(r) + 70, g.Y(L * 0.2), hv(C, 'Dw', p) + ' wide', 'hot', 'Dw');
    g.text(A, L * 0.6, 'it would sway like this', 'la', 'start', 14, 5);
    return g;
  },
  table(C, i, v, p, w, h) {
    const L = p.Lg,
      W = wide(p),
      a = Math.cbrt(p.Ms / 1000),
      s = v[i] / 100,
      g = new Sheet(
        w,
        h,
        [
          [-W / 2, 0],
          [W / 2, L * 1.05 + a],
        ],
        [90, 14, 130, 42],
      );
    g.ground(-W * 0.56, W * 0.56);
    board(p, W)(g, 0, 1, 'ob');
    // how much of what each leg can bear is in use
    const N = Math.max(2, Math.round(p.nl)),
      u = Math.min(s, 1) * L,
      r = Math.max(p.Dw / 2, 2 / g.s);
    for (let q = 0; q < N; q++) {
      const x = -W / 2 + W * 0.04 + (W * 0.92 * q) / (N - 1);
      g.hatch(rect(x - r, 0, 2 * r, u), 90, 2.4, 'ha out').line([x - r, u], [x + r, u], 'ob out');
    }
    g.dim([W * 0.5 + r, 0], [W * 0.5 + r, u], 16, say(C, i, v, p), 'out', { flat: 1, dx: 54 });
    g.note(Math.max(g.X(W / 2 + r) + 26, g.X(a / 2) + 10), g.Y(L) - 4, s > 1 ? 'they fold' : 'full: they fold', 'start');
    g.label(g.X(0), cl(g.Y(L * 1.03 + a / 2), 14, h), hv(C, 'Ms', p), 'hot', 'Ms');
    g.note(Math.max(g.X(a / 2) + 10, g.X(0) + 50), cl(g.Y(L * 1.03 + a / 2), 14, h) + 5, 'as much water', 'start');
    g.label(g.X(0), h - 14, Math.round(p.nl) + ' legs', 'hot', 'nl');
    return g;
  },
  grown: (C, i, v, p, w, h) =>
    copies(C, i, v, p, w, h, {
      h: p.Lg * 1.05 + Math.cbrt(p.Ms / 1000),
      w: wide(p),
      k: 'Lg',
      ground: 1,
      draw: board(p, wide(p)),
      size: n => (n === 1 ? long(p.Lg) + ' legs' : 'legs ' + long(p.Lg * n)),
      then: 'and they fold',
    }),
};
/* what reaches across */
const parts = p => Math.max(1, Math.round(p.np) - 1),
  one = p => p.np < 1.5,
  holds = p => (one(p) ? 'one end' : p.np < 2.5 ? 'both ends' : Math.round(p.np) - 2 + (p.np < 3.5 ? ' post' : ' posts')),
  // how far down it is at x, sagging S in each part
  dip = (p, S) => x => {
    const X = cl(x / p.Lg, 0, 1);
    if (one(p)) return -S * 0.5 * (3 * X * X - X ** 3);
    const m = parts(p),
      s = (Math.min(X, 0.99999) * m) % 1;
    return -S * 3.2 * (s - 2 * s ** 3 + s ** 4);
  },
  // the bar, drawn sagging, on what holds it. z: how many times larger; x0: where it starts
  bar = (g, p, S, c, x0 = 0, z = 1, feet = 1) => {
    const Y = dip(p, S),
      t = Math.max((p.tk * (p.rb || 1) * z) / 2, 1.3 / g.s),
      q = Array.from({ length: 121 }, (_, j) => (j / 120) * p.Lg),
      P = [...q.map(x => [x0 + x * z, (Y(x) + 0) * z + t]), ...[...q].reverse().map(x => [x0 + x * z, Y(x) * z - t])];
    if (c === 'ob' && t * g.s > 3) g.hatch(P, 45, 6);
    g.path(P, c, true);
    if (!feet) return t;
    if (one(p)) {
      const b = 12 / g.s;
      g.hatch(rect(x0 - b, -p.Lg * z * 0.14, b, p.Lg * z * 0.28), 45, 6).line([x0, -p.Lg * z * 0.14], [x0, p.Lg * z * 0.14], c);
    } else
      for (let j = 0; j <= parts(p); j++) {
        const x = x0 + (p.Lg * z * j) / parts(p),
          k = Math.min(9 / g.s, p.Lg * z * 0.05);
        g.path(
          [
            [x, -t],
            [x - k, -t - 1.7 * k],
            [x + k, -t - 1.7 * k],
          ],
          c,
          true,
        );
      }
    return t;
  };
export const reach = {
  cut(C, i, v, p, w, h) {
    const o = was(C, p),
      k = p.rb > 1.03 ? p.rb : 1,
      n = k > 1 ? LEAF : 1,
      T = p.tk * k,
      b = p.bw / LEAF / k,
      sq = (o && o.bw) || p.bw,
      B = Math.max(p.bw, sq),
      g = new Sheet(
        w,
        h,
        [
          [-B / 2, -Math.max(T, p.tk)],
          [B / 2, 0],
        ],
        [70, 34, 150, 96],
      );
    if (o && (o.bw !== p.bw || o.tk * (o.rb || 1) !== T))
      before(g.path(rect(-o.bw / 2, -o.tk * (o.rb || 1), o.bw, o.tk * (o.rb || 1)), 'gh', true), 20);
    const cell = (x, y, a, c) => {
      const s = p.hl < 0.02 ? 0 : p.hl;
      if (!s) return g.box(x, y, a, c, 'ob', 45, 6);
      const e = (a * (1 - s)) / 2,
        f = (c * (1 - s)) / 2;
      g.hatch(rect(x, y, a, f), 45, 5)
        .hatch(rect(x, y + c - f, a, f), 45, 5)
        .hatch(rect(x, y + f, e, c - 2 * f), 45, 5)
        .hatch(rect(x + a - e, y + f, e, c - 2 * f), 45, 5);
      return g.box(x, y, a, c, 'ob').box(x + e, y + f, a - 2 * e, c - 2 * f, 'ob');
    };
    if (n === 1) cell(-p.bw / 2, -p.tk, p.bw, p.tk);
    else {
      for (let q = 0; q < n; q++) cell(-p.bw / 2 + ((q + 0.5) * p.bw) / n - b / 2, -T, b, T);
      g.line([-p.bw / 2, 0], [p.bw / 2, 0], 'ob');
    }
    g.dim([-p.bw / 2, 0], [p.bw / 2, 0], -18, hv(C, 'bw', p), 'hot', { k: 'bw' });
    if (n === 1) g.dim([p.bw / 2, -p.tk], [p.bw / 2, 0], 16, hv(C, 'tk', p), 'hot', { k: 'tk', flat: 1, dx: 58 });
    else {
      g.dim([p.bw / 2, -T], [p.bw / 2, 0], 16, long(T), '', { flat: 1, dx: 58 });
      g.label(g.X(p.bw / 2) + 82, g.Y(-T / 2) + 26, 'ribs ' + hv(C, 'rb', p).split(' ')[0], 'hot', 'rb');
    }
    if (n === 1) g.label(g.X(0), g.Y(-T) + 18, hole(C, p), 'hot', 'hl');
    stuffs(g, C, p);
    return g;
  },
  bar: (C, i, v, p, w, h) => give(C, i, v, p, w, h, p.tk * (p.rb || 1), p.rb > 1.03 ? 'rb' : 'tk', p.rb > 1.03 ? 'deep ribs' : 'thick'),
  sag(C, i, v, p, w, h) {
    const o = was(C, p),
      L = p.Lg,
      a = L / parts(p),
      s = v[i],
      so = o ? C.f(o)[i] : 0,
      room = 0.16 * L,
      // where the old one sagged far more, the new sag is drawn beside it at the same scale
      f = nice(room / Math.max(s, Math.min(so, s * 6))),
      S = Math.min(s * f, 0.24 * L),
      O = Math.min(so * f, 0.24 * L),
      g = new Sheet(
        w,
        h,
        [
          [0, -0.24 * L],
          [L, 0.1 * L],
        ],
        [60, 46, 110, 48],
      );
    if (o && so > 0 && Math.abs(so / s - 1) > 0.02) bar(g, { ...o, Lg: L }, O, 'gh', 0, 1, 0) && before(g);
    const t = bar(g, p, S, 'ob'),
      Y = dip(p, S);
    if (one(p)) {
      const b = 24 / g.s;
      g.line([L, -S - t], [L, -S - t - b * 0.4], 'th').box(L - b / 2, -S - t - b * 1.4, b, b, 'ob', 0, 6);
      g.label(g.X(L) - 20 - 30, g.Y(-S - t - b * 0.9), hv(C, 'Ms', p), 'hot', 'Ms');
      g.dim([L, 0], [L, -S], 26, say(C, i, v, p), 'out', { flat: 1, dx: 46, dy: -14 });
      g.line([L * 0.5, 0], [L + 30 / g.s, 0], 'gh');
    } else {
      for (let q = 0; q < 9; q++) {
        const x = (L * (q + 0.5)) / 9;
        g.arrow([x, Y(x) + t + 26 / g.s], [x, Y(x) + t + 4 / g.s]);
      }
      const x = a * (Math.floor(parts(p) / 2) + 0.5);
      g.label(g.X(L * 0.25), 14, hv(C, 'Ms', p) + ' spread over it', 'hot', 'Ms');
      g.line([0, 0], [L, 0], 'ce');
      g.label(cl(g.X(x), 70, w - 70), g.Y(-S - t) + 18, say(C, i, v, p), 'out');
    }
    g.label(g.X(one(p) ? L * 0.3 : L * 0.78), 14, (p.np < 2.5 ? 'held at ' : '') + holds(p), 'hot', 'np');
    g.dim([0, -0.24 * L], [L, -0.24 * L], 10, hv(C, 'Lg', p), 'hot', { k: 'Lg' });
    g.note(14, h - 6, f > 1 ? 'the sag is drawn ' + times(f) + ' times deeper' : 'the sag at its true size', 'start');
    return g;
  },
  // one part of it, between two holds: how far it may sag, and how far it does
  share(C, i, v, p, w, h) {
    const g = page(w, h),
      u = v[i] / 100,
      a = 60,
      b = w - 150,
      y = h * 0.72,
      room = h * 0.5,
      A = room / Math.max(1, Math.min(u, 1.35) * 1.05),
      U = Math.min(u, 1.35) * A,
      o = was(C, p),
      uo = o ? C.f(o)[i] / 100 : u,
      f = x => (one(p) ? 0.5 * (3 * x * x - x ** 3) : 3.2 * (x - 2 * x ** 3 + x ** 4)),
      cv = S => Array.from({ length: 61 }, (_, q) => [a + ((b - a) * q) / 60, y - S * f(q / 60)]),
      xm = one(p) ? b : (a + b) / 2;
    g.line([a - 20, y], [b + 20, y], 'ce');
    // past this line it sags too far
    g.hatch([...cv(A), [b, y - A - 34], [a, y - A - 34]], 45, 9);
    g.path(cv(A), 'ob');
    if (Math.abs(uo / u - 1) > 0.02) before(g.path(cv(Math.min(uo, 1.4) * A), 'gh'));
    g.path(cv(U), 'ob out');
    for (const x of one(p) ? [a] : [a, b]) g.box(x - 7, y - 18, 14, 36, 'ob', 45, 5);
    g.arrow([xm, y], [xm, y - U], 'out');
    g.label(cl(xm - 70, 60, w), y - U / 2 > y - 16 ? h - y - 16 : h - (y - U / 2), say(C, i, v, p), 'out');
    g.arrow([b + 44, y], [b + 44, y - A]);
    g.label(b + 86, h - (y - A / 2), '1 in ' + Math.round(p.sg), 'hot', 'sg');
    g.note(b + 86, h - (y - A / 2) + 28, 'it may sag');
    g.note(
      a,
      20,
      (one(p) ? 'the whole arm, ' : parts(p) > 1 ? 'between two holds, ' : 'from end to end, ') + long(p.Lg / parts(p)),
      'start',
    );
    const deep = (A * p.sg) / (b - a);
    if (deep > 1.1) g.note(w - 14, 20, 'depth drawn ' + times(+deep.toPrecision(2)) + ' times larger', 'end');
    return g;
  },
  grown: (C, i, v, p, w, h) =>
    copies(C, i, v, p, w, h, {
      h: p.Lg * 0.3,
      w: p.Lg,
      k: 'Lg',
      // the copy sags as far as it may, drawn deep enough to see
      draw: (g, x, n, c) => bar(g, p, c === 'ob' ? 0 : 0.12 * p.Lg, c, x - (p.Lg * n) / 2, n),
      size: n => long(p.Lg * n),
      then: 'and it sags too far',
    }),
};
/* a drone, from above and from the side. The body is a guess from its weight ≈ */
const body = p => {
    const n = Math.round(p.nr),
      R = p.Rd / 2,
      b = 0.5 * Math.cbrt(p.Ms / 500);
    return { n, R, b, A: Math.max((R * 1.08) / Math.sin(Math.PI / n), b * 1.2 + R * 0.35) };
  },
  above = p => {
    const { n, R, b, A } = body(p);
    return (g, x, z, c, y = 0) => {
      for (let q = 0; q < n; q++) {
        const a = Math.PI / 4 + (q * 2 * Math.PI) / n,
          X = x + A * z * Math.cos(a),
          Y = y + A * z * Math.sin(a);
        if (c === 'ob' && R * z * g.s > 9) g.hatch(oval(X, Y, R * z, R * z), 45, 9);
        g.circ(X, Y, R * z, c).line([x + b * 0.4 * z * Math.cos(a), y + b * 0.4 * z * Math.sin(a)], [X, Y], c);
      }
      g.path(rect(x - b * 0.45 * z, y - b * 0.3 * z, b * 0.9 * z, b * 0.6 * z), 'fi', true);
      return g.path(rect(x - b * 0.45 * z, y - b * 0.3 * z, b * 0.9 * z, b * 0.6 * z), c, true);
    };
  };
export const drone = {
  top(C, i, v, p, w, h) {
    const o = was(C, p),
      m = q => {
        const { A, R } = body(q);
        return A + R;
      },
      M = Math.max(m(p), o ? m(o) : 0),
      { A, R, n } = body(p),
      g = new Sheet(
        w,
        h,
        [
          [-M, -M],
          [M, M],
        ],
        [150, 12, 170, 40],
      );
    if (o && (o.Rd !== p.Rd || o.nr !== p.nr)) before(above(o)(g, 0, 1, 'gh'));
    above(p)(g, 0, 1, 'ob');
    const a = Math.PI / 4,
      x = A * Math.cos(a),
      y = A * Math.sin(a);
    g.dim([x - R, y], [x + R, y], 0, hv(C, 'Rd', p), 'hot', { k: 'Rd', at: 1, dx: 56 });
    g.label(g.X(0), h - 14, n + ' rotors', 'hot', 'nr');
    g.label(76, h * 0.5, hv(C, 'Ms', p) + ' in all', 'hot', 'Ms');
    g.label(w - 84, h * 0.66, say(C, i, v, p), 'out').note(w - 84, h * 0.66 + 28, 'on each m²');
    return g;
  },
  // from the side: the air goes in slowly above, and leaves narrower and faster below
  air(C, i, v, p, w, h) {
    const { R, b } = body(p),
      A = Math.max(R * 1.25, b),
      g = new Sheet(
        w,
        h,
        [
          [-A - R * 1.25, -R * 1.5],
          [A + R * 1.25, R * 0.9],
        ],
        [40, 20, 150, 20],
      ),
      wide = y => R * (y > 0 ? 1 + 0.32 * (y / R) : 0.707 + 0.293 * Math.exp((2.2 * y) / R)),
      l = cl(v[i] * 7, 16, 110) / g.s;
    for (const s of [-1, 1]) {
      const c = s * A,
        ys = Array.from({ length: 31 }, (_, q) => R * 0.85 - (q / 30) * R * 2.3);
      for (const e of [-1, 1])
        g.path(
          ys.map(y => [c + e * wide(y), y]),
          'th',
        );
      g.box(c - R, -R * 0.03, 2 * R, R * 0.06, 'ob').box(c - R * 0.12, -R * 0.2, R * 0.24, R * 0.17, 'ob');
      for (const e of [-0.62, 0.62]) g.arrow([c + e * R * 0.92, -R * 0.12], [c + e * R * 0.92, -R * 0.12 - l], 'out');
    }
    g.path(rect(-A, -R * 0.16, 2 * A, R * 0.05), 'ob', true);
    g.path(rect(-b * 0.45, -b * 0.32 - R * 0.1, b * 0.9, b * 0.5), 'fi', true).path(
      rect(-b * 0.45, -b * 0.32 - R * 0.1, b * 0.9, b * 0.5),
      'ob',
      true,
    );
    g.label(w - 74, g.Y(-R * 0.5), say(C, i, v, p), 'out').note(w - 74, g.Y(-R * 0.5) + 28, 'downwards');
    g.dim([-A - R, R * 0.12], [-A + R, R * 0.12], -10, hv(C, 'Rd', p), 'hot', { k: 'Rd' });
    g.label(g.X(0), h - 14, hv(C, 'Ms', p) + ' held up', 'hot', 'Ms');
    return g;
  },
  // where the battery’s power goes: each stream as wide as its share
  watt(C, i, v, p, w, h) {
    const g = page(w, h),
      Z = h * 0.34,
      e = p.ef,
      y = h * 0.62,
      u = Math.min(1, w / 560),
      x = w * 0.24,
      m = w * 0.52,
      end = w - 150 * u;
    g.box(x - 92 * u, y - Z / 2, 80 * u, Z, 'ob', 45, 8).box(x - 62 * u, y + Z / 2, 20 * u, 7, 'ob');
    g.band([x - 6 * u, y], [m - 14, y], Z);
    g.box(m - 10, y - Z / 2 - 6, 20, Z + 12, 'ob', 45, 5);
    g.band([m + 14, y + (Z * (1 - e)) / 2], [end, y + (Z * (1 - e)) / 2], Z * e, 'out');
    g.band([m + 14, y - (Z * e) / 2], [m + 90 * u, y - (Z * e) / 2 - h * 0.24], Z * (1 - e) * 0.8 * u, 'gho');
    g.label(x + (m - x) / 2 - 8, h - y, say(C, i, v, p), 'out').note(x + (m - x) / 2 - 8, h - y + 28, 'for each kilo');
    g.note(x - 52 * u, h - y + Z / 2 + 24, 'battery').note(m, h - y - Z / 2 - 16, 'motors and rotors');
    const X = end + 64 * u + 8;
    g.label(X, h - y - (Z * (1 - e)) / 2, hv(C, 'ef', p), 'hot', 'ef').note(X, h - y - (Z * (1 - e)) / 2 + 28, 'into the air');
    g.note(m + 106 * u, h - y + (Z * e) / 2 + h * 0.24, 'the rest is lost', 'start');
    return g;
  },
  // how long it holds, against how long it should
  time(C, i, v, p, w, h) {
    const g = page(w, h),
      t = v[i] / 60,
      o = was(C, p),
      to = o ? C.f(o)[i] / 60 : t,
      L = C.among || [],
      m = Math.max(t, p.Tm, to, ...L) * 1.08,
      a = 50,
      b = w - 60,
      X = q => a + (q / m) * (b - a),
      y = h * 0.52,
      z = h * 0.15,
      st = [1, 2, 5, 10, 20, 50, 100, 200].find(s => m / s <= 7) || 500;
    g.line([a, y], [b, y], 'di');
    for (let q = 0; q <= m; q += st) g.line([X(q), y], [X(q), y - 6], 'di').note(X(q), h - y + 24, q ? String(q) : '0 min');
    if (Math.abs(to / t - 1) > 0.02) before(g.path(rect(a, y, X(to) - a, z), 'gh', true));
    g.hatch(rect(a, y, X(t) - a, z), 45, 7, 'ha out').path(rect(a, y, X(t) - a, z), 'ob out', true);
    for (const q of L) g.line([X(q), y + z + 8], [X(q), y + z + 22], 'ob');
    if (L.length) g.note(a, 18, 'each mark: another drone on the market', 'start');
    g.line([X(p.Tm), y - 34], [X(p.Tm), y + z + 6], 'ob');
    const low = h - y + 60;
    g.label(cl(X(p.Tm), 124, w - 124), low, 'it should hover ' + hv(C, 'Tm', p), 'hot', 'Tm');
    g.label(cl(X(t / 2), 50, w), h - y - z / 2, say(C, i, v, p), 'out');
    g.label(w * 0.5, h - 14, hv(C, 'eb', p) + ' of battery a kilo', 'hot', 'eb');
    return g;
  },
  grown: (C, i, v, p, w, h) => {
    const { A, R } = body(p),
      M = 2 * (A + R);
    return copies(C, i, v, p, w, h, {
      h: M,
      w: M,
      k: 'Rd',
      draw: (g, x, n, c) => above(p)(g, x, n, c, (M * n) / 2),
      size: n => (n === 1 ? long(p.Rd) + ' rotors' : 'rotors ' + long(p.Rd * n)),
      then: 'too heavy',
    });
  },
};
