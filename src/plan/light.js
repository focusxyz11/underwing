// Working drawings of light: layers, turning sheets, and bumps too small for it.
import { Sheet, page, rad, say, hv, at0, cl } from './kit.js';
import { sight, streams, glint, bends } from './same.js';
// a stack of thin layers, drawn in nanometres
const stack = (g, x, a, d, f, n, y = 0, gap = 6) => {
  for (let j = 0; j < n; j++) g.box(x, y - (j + f) * d, a, f * d, 'ob', 45, gap);
};
export const layers = {
  strand: (C, i, v, p, w, h) => bends(C, i, v, p, w, h, 'nH'),
  // left as it is, right as light feels it: each part as many times longer as it slows the light
  self(C, i, v, p, w, h) {
    const n = 3,
      d = p.d,
      a = p.f * d,
      A = a * p.nH,
      B = (d - a) * p.nL,
      o = A + B,
      W = o * 1.1,
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [W * 2.5, -n * o],
        ],
        [100, 14, 110, 12],
      ),
      x2 = W * 1.5,
      t = ((n * o - n * d) / 2) * -1;
    for (let j = 0; j < n; j++) {
      const y1 = t - j * d,
        y2 = -j * o;
      g.box(0, y1 - a, W, a, 'ob', 45, 7).box(x2, y2 - A, W, A, 'ob', 45, 7);
      g.line([W, y1], [x2, y2], 'gh').line([W, y1 - a], [x2, y2 - A], 'gh');
    }
    g.dim([0, t - d], [0, t - 2 * d], 26, hv(C, 'd', p), 'hot', { k: 'd', flat: 1, dx: -30 });
    g.dim([x2 + W, -o], [x2 + W, -2 * o], -26, say(C, i, v, p), 'out', { flat: 1, dx: 32 });
    g.label(g.X(W / 2), g.Y(t - a / 2), hv(C, 'f', p) + ' filled', 'hot', 'f');
    g.text(W / 2, -n * o, 'as it is', 'la', 'middle', 0, -4);
    g.text(x2 + W / 2, -n * o, 'as light feels it', 'la', 'middle', 0, -6);
    return g;
  },
  // one wave comes back from each layer; above the stack they are all in step
  wave(C, i, v, p, w, h) {
    const n = 4,
      la = v[2],
      up = la * 1.6,
      d = p.d,
      D = n * d,
      W = (D + up) * 1.45,
      g = new Sheet(
        w,
        h,
        [
          [0, -D],
          [W, up],
        ],
        [70, 12, 120, 10],
      ),
      A = W * 0.045;
    stack(g, 0, W, d, p.f, n, 0, 7);
    for (let j = 0; j < n; j++) {
      const x = W * (0.16 + j * 0.2),
        P = [];
      for (let q = 0; q <= 160; q++) {
        const y = -j * d + (q / 160) * (up + j * d),
          ph = y < 0 ? ((y + j * d) / d) * Math.PI - j * Math.PI : (y / la) * 2 * Math.PI;
        P.push([x + A * Math.sin(ph), y]);
      }
      g.path(P, 'ob').dot(x, -j * d);
    }
    g.line([0, la], [W, la], 'th').line([0, 0], [W, 0], 'th');
    g.dim([W, 0], [W, la], 20, say(C, i, v, p), 'out', { flat: 1, dx: 46 });
    if (p.tl > 0.5) {
      const x = W * 0.02;
      g.line([x, 0], [x, up], 'ce').line([x, 0], [x + Math.tan(Math.min(60, p.tl) * rad) * up * 0.6, up * 0.6], 'th');
    }
    g.label(g.X(0) - 24, g.Y(up * 0.75), p.tl.toFixed(0) + '°', 'hot', 'tl');
    g.text(0, up * 0.75, 'seen from', 'la', 'middle', -24, -18);
    return g;
  },
  shine(C, i, v, p, w, h) {
    const n = Math.round(p.N),
      T = h * 0.34,
      z = Math.min(12, T / n),
      top = h * 0.5,
      [g] = streams(w, h, v[i], 100 - v[i], {
        out: 'back',
        what(g) {
          for (let j = 0; j < n; j++)
            g.box(w * 0.14, top - (j + 0.56) * z, w * 0.62, Math.max(0.8, 0.56 * z), z > 5 ? 'ob' : 'fi', z > 5 ? 45 : null, 7).line(
              [w * 0.14, top - j * z],
              [w * 0.76, top - j * z],
              z > 5 ? 'th' : 'ob',
            );
          return [top, top - n * z];
        },
      });
    g.dim([w * 0.76, top], [w * 0.76, top - n * z], -20, hv(C, 'N', p), 'hot', { k: 'N', flat: 1, dx: 56 });
    g.label(w * 0.76, h * 0.12, say(C, i, v, p) + ' back', 'out');
    return g;
  },
  // how a narrow mirror spreads what it sends back: each length is the light in that direction
  lobe(C, i, v, p, w, h) {
    const g = page(w, h),
      x = w / 2,
      y = 44,
      R = h - 74,
      P = [];
    for (let a = 1; a < 180; a += 1) {
      const u = ((Math.PI * p.w) / v[2]) * Math.cos(a * rad),
        I = Math.abs(u) < 1e-6 ? 1 : (Math.sin(u) / u) ** 2;
      P.push([x + R * I * Math.cos(a * rad), y + R * I * Math.sin(a * rad)]);
    }
    const L = cl(110 * Math.sqrt(p.w / at0(C, 'w')), 30, w * 0.4),
      b = v[i] / 2;
    g.box(x - L / 2, y - 12, L, 12, 'ob', 45, 6)
      .hatch(P, 90, 9)
      .path(P, 'ob', true);
    for (const s of [1, -1]) g.line([x, y], [x + R * 1.04 * Math.sin(s * b * rad), y + R * 1.04 * Math.cos(b * rad)], 'ex');
    g.ang([x, y], R * 0.82, 90 - b, 90 + b, say(C, i, v, p), 'out', '', b < 14 ? 26 : 0);
    g.dim([x - L / 2, y - 12], [x + L / 2, y - 12], 16, hv(C, 'w', p), 'hot', { k: 'w', dx: L / 2 + 54, flat: 1 });
    return g;
  },
  wing: (C, i, v, p, w, h) => sight(C, i, v, p, w, h, 'sp'),
};
// one sheet of fibres after another, each turned a little: n sheets, z dots each
const turning = (g, x, y, W, z, a, n) => {
  for (let j = 0; j < n; j++) {
    const t = (j * a) % 180,
      s = Math.abs(Math.cos(t * rad)),
      yy = y - (j + 0.5) * z,
      l = Math.max(1.6, 26 * s),
      st = 30;
    let d = '';
    for (let q = x + 6; q < x + W - 4; q += st) d += `M${g.X(q).toFixed(1)} ${g.Y(yy).toFixed(1)}h${Math.min(l, x + W - q).toFixed(1)}`;
    g.o += `<path class="ob" style="stroke-width:${Math.min(3, z * 0.55).toFixed(1)};stroke-linecap:round" d="${d}"/>`;
  }
};
export const twist = {
  strand(C, i, v, p, w, h) {
    const g = page(w, h),
      r = cl(p.t / at0(C, 't'), 0.25, 4),
      z = 44 * Math.sqrt(r),
      n = Math.min(5, Math.floor((h - 30) / z)),
      W = Math.min(360, w * 0.56),
      x = (w - W) / 2,
      y0 = (h + n * z) / 2;
    for (let j = 0; j < n; j++) {
      const y = y0 - (j + 1) * z,
        s = Math.cos(j * Math.min(28, p.a * 3) * rad);
      g.box(x, y, W, z, 'th');
      for (let q = x + 5 + (z * 0.36) / Math.max(0.6, s); q < x + W - (z * 0.36) / Math.max(0.6, s); q += (z * 0.86) / Math.max(0.6, s)) {
        const P = Array.from({ length: 24 }, (_, e) => [
          q + (z * 0.36 * Math.cos((e / 24) * 6.2832)) / Math.max(0.6, s),
          y + z / 2 + z * 0.36 * Math.sin((e / 24) * 6.2832),
        ]);
        g.hatch(P, 45, 5).path(P, 'ob', true);
      }
    }
    g.dim([x, y0 - z], [x, y0 - 2 * z], 26, hv(C, 't', p), 'hot', { k: 't', flat: 1, dx: -36 });
    g.text(x + W, y0 - z / 2, 'fibres, end on', 'la', 'start', 10, 5);
    return g;
  },
  // from the side: a fibre lying across is long, one pointing at you is a dot
  self(C, i, v, p, w, h) {
    const g = page(w, h),
      m = 180 / p.a,
      n = Math.ceil(m * 1.5),
      T = h - 24,
      z = T / n,
      W = Math.min(300, w * 0.46),
      x = w * 0.2,
      y = h - 12;
    turning(g, x, y, W, z, p.a, n);
    g.line([x, y], [x + W, y], 'th').line([x, y - m * z], [x + W, y - m * z], 'th');
    g.dim([x, y], [x, y - m * z], 24, say(C, i, v, p), 'out', { flat: 1, dx: -40 });
    // from above: two sheets, one on the other
    const cx = x + W + (w - x - W) * 0.5,
      cy = h * 0.52,
      R = Math.min(70, h * 0.26);
    for (const [t, c] of [
      [0, 'ob'],
      [p.a, 'th'],
    ])
      for (let q = -3; q <= 3; q++) {
        const o = q * R * 0.2,
          L = Math.sqrt(R * R - o * o),
          Co = Math.cos(t * rad),
          S = Math.sin(t * rad);
        g.line([cx - L * Co - o * S, cy - L * S + o * Co], [cx + L * Co - o * S, cy + L * S + o * Co], c);
      }
    g.label(cx, h - cy - R - 20, hv(C, 'a', p), 'hot', 'a');
    g.text(cx, cy - R, 'the next sheet,', 'la', 'middle', 0, 22).text(cx, cy - R, 'from above', 'la', 'middle', 0, 40);
    return g;
  },
  // the wave that fits: one half turn is half of it, as the wave runs inside
  wave(C, i, v, p, w, h) {
    const la = v[i],
      D = v[1],
      W = la * 2.3,
      g = new Sheet(
        w,
        h,
        [
          [0, -2 * D],
          [W, la * 1.12],
        ],
        [70, 14, 110, 12],
      ),
      z = (2 * D * g.s) / 26;
    g.o += '<g>';
    for (let j = 0; j < 26; j++) {
      const s = Math.abs(Math.cos((j / 13) * Math.PI)),
        y = g.Y(-(j + 0.5) * (D / 13));
      let d = '';
      for (let q = g.X(0) + 4; q < g.X(W) - 26; q += 30) d += `M${q.toFixed(1)} ${y.toFixed(1)}h${Math.max(1.4, 26 * s).toFixed(1)}`;
      g.o += `<path class="th" style="stroke-width:${Math.min(2.4, z * 0.6).toFixed(1)}" d="${d}"/>`;
    }
    g.o += '</g>';
    const A = W * 0.04,
      x = W * 0.5,
      P = [];
    for (let q = 0; q <= 200; q++) {
      const y = -2 * D + (q / 200) * (2 * D + la * 1.1);
      P.push([x + A * Math.sin(y < 0 ? (y / D) * Math.PI : (y / la) * 2 * Math.PI), y]);
    }
    g.path(P, 'ob');
    g.line([0, 0], [W, 0], 'th').line([0, la], [W, la], 'th');
    g.dim([W, 0], [W, la], 20, say(C, i, v, p), 'out', { flat: 1, dx: 46 });
    g.dim([0, 0], [0, -D], 20, Math.round(D) + ' nm', '', { flat: 1, dx: -34 });
    g.label(g.X(W * 0.8), g.Y(-D), 'slowed ' + hv(C, 'n', p) + '×', 'hot', 'n');
    return g;
  },
  shine(C, i, v, p, w, h) {
    const n = Math.round(p.N),
      top = h * 0.5,
      T = h * 0.3,
      [g] = streams(w, h, v[i], 100 - v[i], {
        out: 'back',
        what(g) {
          const m = Math.min(n, 16);
          turning(g, w * 0.14, top, w * 0.62, T / Math.max(8, m * 4), 45, Math.max(8, m * 4) * Math.min(1, n / 2));
          g.line([w * 0.14, top], [w * 0.76, top]);
          return [top, top - T];
        },
      });
    g.dim([w * 0.76, top], [w * 0.76, top - T], -20, hv(C, 'N', p).replace(' half', '') + ' half turns', 'hot', {
      k: 'N',
      flat: 1,
      dx: 40,
      dy: 0,
    });
    g.label(w * 0.76, h * 0.12, say(C, i, v, p) + ' back', 'out');
    g.note(w * 0.7, h - 12, 'half of it has the other hand, and goes through');
    return g;
  },
  berry: (C, i, v, p, w, h) => sight(C, i, v, p, w, h, 'sp'),
  // a crack must follow the fibres, so its face twists like a propeller
  crack(C, i, v, p, w, h) {
    const D = v[1] / 1000,
      c = p.c,
      L = Math.max(D * 2, c * 1.4),
      g = new Sheet(
        w,
        h,
        [
          [0, -c / 2],
          [L, c / 2],
        ],
        [90, 40, 80, 56],
      ),
      n = Math.min(2400, Math.ceil((L / D) * 60)),
      E = s => Array.from({ length: n + 1 }, (_, q) => [(q / n) * L, ((s * c) / 2) * Math.cos((((q / n) * L) / D) * Math.PI)]);
    for (let q = 0; q <= Math.min(260, (L / D) * 24); q++) {
      const x = (q / Math.min(260, (L / D) * 24)) * L,
        y = (c / 2) * Math.cos((x / D) * Math.PI);
      g.line([x, -y], [x, y], 'ha');
    }
    g.path(E(1), 'ob').path(E(-1), 'th').line([0, 0], [L, 0], 'gh');
    g.dim([0, -c / 2], [0, c / 2], -24, hv(C, 'c', p), 'hot', { k: 'c', flat: 1, dx: -28 });
    g.dim([0, -c / 2], [Math.min(D, L), -c / 2], 26, 'half a turn', '', { flat: 1, dx: D * g.s < 100 ? 66 : 0 });
    g.label(g.X(L / 2), 18, say(C, i, v, p), 'out');
    g.text(L, 0, 'straight', 'la', 'start', 8, 5);
    return g;
  },
  // what it takes to break through, as a small weight let fall
  dome(C, i, v, p, w, h) {
    const m = 0.1,
      H = v[i] / (m * 9.81),
      H0 = H / v[2],
      top = Math.max(H, 0.012),
      a = Math.sqrt(p.ar) / 1000,
      g = new Sheet(
        w,
        h,
        [
          [-0.03, -0.004],
          [0.03, top + 0.03],
        ],
        [150, 14, 150, 22],
      );
    g.box(-0.02, -0.004, 0.04, 0.004, 'ob', 45, 6);
    g.dim([-a / 2, -0.004], [a / 2, -0.004], 14, p.ar.toFixed(p.ar < 10 ? 1 : 0) + ' mm² to break', 'hot', {
      k: 'ar',
      flat: 1,
      dx: 110,
      dy: 0,
    });
    const q = 0.0232;
    g.box(-q / 2, H, q, q, 'fi')
      .box(-q / 2, H, q, q, 'ob', 45, 7)
      .box(-q / 2, H0, q, q, 'gh');
    g.label(g.X(0), g.Y(H + q / 2), '100 g', '');
    g.dim([-0.02, 0], [-0.02, H], -20, (H * 1000).toFixed(H < 0.01 ? 1 : 0) + ' mm', 'out', { flat: 1, dx: -40 });
    g.note(g.X(q / 2) + 12, Math.min(g.Y(H0) + 4, g.Y(0.002) - 22), 'if straight', 'start');
    g.label(g.X(0.03) + 66, g.Y(0.002), hv(C, 'G0', p), 'hot', 'G0');
    return g;
  },
};
// a row of bumps, in nanometres: tapering, so that air turns to wing little by little
const row = (g, s, hh, n, f = 1) => {
  const P = [[-n * s, -f]];
  for (let j = -n; j < n; j++)
    for (let q = 0; q <= 14; q++) {
      const t = q / 14;
      P.push([(j + t) * s, hh * Math.sin(Math.PI * t) ** 2]);
    }
  P.push([n * s, -f]);
  return P;
};
const smooth = {
  strand: (C, i, v, p, w, h) => bends(C, i, v, p, w, h, 'n'),
  self(C, i, v, p, w, h) {
    const n = 3,
      s = p.s,
      H = Math.max(40, s),
      la = v[i],
      g = new Sheet(
        w,
        h,
        [
          [-n * s, -s * 0.5],
          [n * s, H + la * 0.7],
        ],
        [50, 34, 50, 44],
      ),
      P = row(g, s, H, n, s * 0.5);
    g.hatch(P, 45, 8).path(P, 'ob');
    g.wave(-n * s, H + la * 0.4, 2 * n * s, la, la * 0.13, 'ob');
    g.dim([-la, H + la * 0.4], [0, H + la * 0.4], -la * 0.22 * g.s, say(C, i, v, p), 'out');
    g.dim([-0.5 * s, 0], [0.5 * s, 0], s * 0.5 * g.s + 14, hv(C, 's', p), 'hot', { k: 's', dy: 0, dx: s * g.s < 110 ? 80 : 0, flat: 1 });
    g.note(w - 14, 18, 'a wave this long cannot tell them apart', 'end');
    return g;
  },
  dark(C, i, v, p, w, h) {
    const a0 = Math.max(90, w * 0.16),
      top = h * 0.44,
      s = 26,
      R0 = 100 * ((p.n - 1) / (p.n + 1)) ** 2,
      hh = (p.h / p.s) * s,
      z = Math.min(hh, h * 0.3),
      [g] = streams(w, h, v[i], 100 - v[i], {
        out: 'back',
        bare: R0,
        what(g) {
          const P = [[a0, 14]];
          for (let q = a0; q <= w * 0.74; q += 1.5) P.push([q, top - z + z * Math.sin((Math.PI * (q - a0)) / s) ** 2]);
          P.push([w * 0.74, 14]);
          g.hatch(P, 45, 10).path(P, 'ob');
          return [top, top - z];
        },
      });
    g.dim([a0, top - z], [a0, top], -20, hv(C, 'h', p), 'hot', { k: 'h', flat: 1, dx: -42 });
    g.label(w * 0.8, h * 0.14, say(C, i, v, p), 'out');
    g.text(w * 0.8, h * 0.86, 'a bare one: ' + R0.toFixed(1) + '%', 'la', 'middle', 0, 28);
    return g;
  },
  pass(C, i, v, p, w, h) {
    const a0 = Math.max(90, w * 0.16),
      two = C.d[i][0] === 'wing',
      top = h * 0.6,
      foot = h * 0.4,
      s = 26,
      z = cl((p.h / p.s) * s, 1, two ? h * 0.085 : h * 0.13),
      [g] = streams(w, h, 100 - Math.sqrt(v[i] / 100) * 100, v[i], {
        out: 'thru',
        what(g) {
          const P = [],
            Q = [];
          for (let q = a0; q <= w * 0.74; q += 1.5) {
            const b = z * Math.sin((Math.PI * (q - a0)) / s) ** 2;
            P.push([q, top - z + b]);
            Q.push([q, foot + (two ? z - b : 0)]);
          }
          g.hatch([...P, ...Q.reverse()], 45, 10).path([...P, ...Q], 'ob', true);
          return [top, foot];
        },
      });
    g.label(w * 0.86, h * 0.9, say(C, i, v, p), 'out');
    g.dim([a0, top - z], [a0, top], -20, hv(C, 'h', p), 'hot', { k: 'h', flat: 1, dx: -42 });
    if (!two) g.text(w * 0.18, foot, 'the clear skin over its eye', 'la', 'start', 0, 24);
    else g.text(w * 0.18, foot, 'bumps on both faces', 'la', 'start', 0, 24);
    return g;
  },
  glint: (C, i, v, p, w, h) => glint(C, i, v, p, w, h, 'far'),
};
smooth.eye = smooth.wing = smooth.pass;
export const glare = smooth;
