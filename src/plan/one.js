// Working drawings of one body as one machine: air comes in, blood carries its oxygen round, the fire uses it. Every pipe is as wide as the
// oxygen in it, on one scale, so the yellow stream is the same three times. Each breath and each beat pushes its pipe on by one step.
import { page, Sheet, say, hv, cl, rect, at0, NARROW } from './kit.js';
import { cube } from './heat.js';
import { low, often } from './pulse.js';
import { breath, chest } from './lungs.js';
import { gas } from '../laws/one.js';
import { wait } from '../laws/breath.js';
const weighs = (C, p) => hv(C, 'M', p).replace('weighs ', ''),
  // a pulse on paper: the corners of one beat, across from −1 to 1 and up from 0 to 1
  BEAT = [
    [-1, 0],
    [-0.3, 0],
    [0, 1],
    [0.35, -0.25],
    [0.6, 0],
    [1, 0],
  ],
  // what is pushed on by one step each time, and then rests
  go = (g, d, T, c = '') => (g.o += `<path class="step ${c}" d="${d}" style="--t:${T.toFixed(4)}s;--n:${often(T)}"/>`),
  // a round thing that swells from empty to full
  swell = (g, x, y, r, T, c = 'ob') =>
    (g.o += `<circle class="gh" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/><circle class="${c} swell" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" style="--t:${T.toFixed(4)}s;--n:${often(T)}"/>`);
export const one = {
  self(C, i, v, p, w, h) {
    const g = page(w, h),
      n = x => x.toFixed(1),
      up = 44, // the top of the pipes
      down = h - 62,
      xl = w * 0.42, // where air and blood touch
      xf = w * 0.86, // where the fire begins
      a = Math.max(0, 100 / v[2] - 1), // what goes out again, and what comes back, for each part that is used
      b = Math.max(0, C.hold / v[3] - 1),
      gap = cl(h * 0.26, 40, 76), // room for the pumps
      z = cl((down - up - gap) / (1 + 2 * Math.max(a, b, 0.4)), 0.6, 40),
      T = v[4],
      t = p.M ** 0.25 / (p.h / 60),
      A = a * z,
      B = b * z,
      y = up + z,
      // the middle line, under the stream that is used
      ym = y + Math.max(A, B) + gap / 2,
      f = (d, c = 'ob') => (g.o += `<path class="${c}" d="${d}"/>`),
      // a pipe that goes there, turns and comes back: its two edges, and what is pushed on in it
      turn = (B, x0, x1, side, T, shut) => {
        if (B < 0.5) return;
        const lo = ym + (ym - y - B),
          s = side,
          c = Math.min(12, B),
          e = x1 - s * (B + 3),
          m = x1 - s * (B / 2 + 1.5),
          k = Math.min(16, gap / 3),
          o = shut ? x0 + s * (B + 3) : x0,
          q = shut ? x0 + s * (B / 2 + 1.5) : x0;
        f(`M${n(x0)} ${n(y)}H${n(x1)}V${n(lo + B)}H${n(x0)}${shut ? 'Z' : ''}`);
        if (s * (e - o) > 8)
          f(`M${n(o)} ${n(y + B)}H${n(e - s * c)}L${n(e)} ${n(y + B + c)}V${n(lo - c)}L${n(e - s * c)} ${n(lo)}H${n(o)}${shut ? 'Z' : ''}`);
        go(
          g,
          `M${n(q)} ${n(y + B / 2)}H${n(m - s * k)}Q${n(m)} ${n(y + B / 2)} ${n(m)} ${n(y + B / 2 + k)}V${n(lo + B / 2 - k)}Q${n(m)} ${n(lo + B / 2)} ${n(m - s * k)} ${n(lo + B / 2)}H${n(q)}${shut ? 'Z' : ''}`,
          T,
        );
      };
    turn(A, 0, xl, 1, T);
    turn(B, xl, xf, 1, t, 1);
    // the stream that is used: out of the air, through the blood, into the fire
    const Y = h - up - z,
      end = Math.max(y + 2 * Math.max(A, B) + gap + 10, y + 20);
    g.hatch(rect(-4, Y, w * 0.95 + 4, z), 45, 5, 'ha out').path(rect(-4, Y, w * 0.95 + 4, z), 'ob out', true);
    for (const x of [xl, xf]) g.line([x, h - up + 8], [x, h - end], 'ob');
    // the two pumps, drawn on one scale: a breath and a beat
    const V = p.v * p.M,
      s = p.sv * p.M,
      k = Math.cbrt(V / s),
      R = Math.min(gap * 0.42, w * 0.055) / Math.max(1, k),
      xa = Math.max(R * k + 10, Math.min(xl - A - R * k - 60, (xl - A) * 0.4)),
      xb = (xl + xf) / 2 - 16;
    swell(g, xa, ym, R * k, T);
    swell(g, xb, ym, R, t);
    g.note(xa + R * k + 7, ym + 5, 'chest', 'start').note(xb + R + 7, ym + 5, 'heart', 'start');
    g.note(4, 24, 'air', 'start')
      .note(xl + 6, 24, 'blood', 'start')
      .note(w - 4, 24, 'fire', 'end');
    g.label(cl(xl * 0.58, 90, xl - 60), 20, `a breath ${wait(T)}`, 'hot', 'c');
    g.label(cl(xl + (xf - xl) * 0.62, 0, xf - 40), 20, `a beat ${wait(t)}`, 'hot', 'h');
    g.label(cl(w * 0.1, 48, w), h - 15, weighs(C, p), 'hot', 'M');
    g.label(cl(w * 0.9, 0, w - 50), h - 15, `fire ${hv(C, 'w', p)}`, 'hot', 'w');
    g.note(w * 0.49, h - 10, `yellow is used: ${gas(v[1])} of oxygen a minute`);
    if (A > 0.5) g.note(cl(xl * 0.5, 50, w), end + 6, 'the rest goes out again');
    if (B > 0.5) g.note((xl + xf) / 2, end + 6, 'the rest comes back');
    return g;
  },
  // its weight as a cube of water, and beside it, on the same scale, the oxygen of one minute and of one hour
  ask(C, i, v, p, w, h) {
    const a = Math.cbrt(p.M / 1000),
      D = Math.cbrt((6 * v[1] * 1e-6) / Math.PI),
      E = D * Math.cbrt(60),
      x = a * 1.3 + E * 0.18 + D / 2 + a * 0.12,
      X = x + D / 2 + E * 0.62,
      g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [X + E / 2, Math.max(a * 1.3, E)],
        ],
        [70, 48, 50, 62],
      ),
      ball = (x, D, c) =>
        g
          .hatch(
            Array.from({ length: 48 }, (_, q) => [
              x + (D / 2) * Math.cos((q / 24) * Math.PI),
              (D / 2) * (1 + Math.sin((q / 24) * Math.PI)),
            ]),
            45,
            c,
            'ha out',
          )
          .circ(x, D / 2, D / 2, 'ob out');
    g.ground(-a * 0.2, X + E * 0.55);
    cube(g, 0, 0, a);
    ball(x, D, 5);
    ball(X, E, 14);
    g.label(Math.max(50, g.X(0) - 44), g.Y(a / 2), weighs(C, p), 'hot', 'M');
    const xm = Math.min(g.X(x), g.X(X) - 60);
    g.note(Math.min(g.X(a * 0.5), xm - 78), low(g, h), 'as much water');
    g.note(xm, low(g, h), 'a minute').note(g.X(X), low(g, h), 'an hour');
    g.label(cl(w * 0.3, 110, w), 18, `a minute: ${say(C, i, v, p)}`, 'out');
    g.label(cl(w * 0.78, 0, w - 90), 18, `an hour: ${gas(v[1] * 60)}`, 'out');
    g.label(cl(w * 0.12, 54, w), h - 14, `fire ${hv(C, 'w', p)}`, 'hot', 'w');
    return g;
  },
  // of a hundred parts of air, 21 are oxygen: the drawing of the breath page
  kept(C, i, v, p, w, h) {
    const q = [...v];
    q[5] = v[2];
    return breath.kept(C, i, q, p, w, h);
  },
  // the same for blood: all the oxygen that a litre can hold, in a hundred parts, and what it gives up
  deep(C, i, v, p, w, h) {
    const g = page(w, h),
      m = Math.min((h - 90) / 5, (w - 40) / 20),
      x0 = (w - 20 * m) / 2,
      y0 = (h - 5 * m) / 2 + 2,
      give = Math.min(100, (v[3] / C.hold) * 100);
    for (let q = 0; q < 100; q++) {
      const x = x0 + Math.floor(q / 5) * m,
        y = y0 + (4 - (q % 5)) * m,
        k = Math.min(1, give - q);
      g.box(x + 1.5, y + 1.5, m - 3, m - 3, 'ob');
      if (k > 0) g.box(x + 1.5, y + 1.5, (m - 3) * k, m - 3, 'ob out', 45, 4);
    }
    const top = h - y0 - 5 * m;
    g.label(cl(x0 + 3 * m, 120, w - 120), top - 18, `it gives ${say(C, i, v, p)}`, 'out');
    g.note(x0 + 20 * m, top - 12, 'the rest comes back', 'end');
    g.note(w / 2, h - y0 + 18, `a litre of ${C.mine ? 'its' : 'our'} blood can hold ${Math.round(C.hold)} mL${C.mine ? '' : ' ≈'}`);
    g.label(cl(w * 0.27, 100, w), h - 14, `${hv(C, 'sv', p)} a beat for each kg`, 'hot', 'sv');
    g.label(cl(w * 0.76, 0, w - 80), h - 14, `heart ${hv(C, 'h', p)}`, 'hot', 'h');
    return g;
  },
  // breath and heart on paper of one speed: this animal above, and one sixteen times heavier below. The same tune, exactly twice as slow
  time(C, i, v, p, w, h) {
    const g = page(w, h),
      T = v[4],
      n = p.h / p.c,
      // the paper keeps its speed while the animal is pulled, so that slow looks slow; far away it is another paper
      T0 = 60 * (at0(C, 'M') ** 0.25 / at0(C, 'c')),
      // wide enough for some breaths, and for every beat in them to be seen
      S = cl(w / 5 / n, 1.15, 4.4) * T0 * 4 ** Math.round(Math.log(T / T0) / Math.log(4) / 1.6),
      up = chest(C.air.sea),
      row = (T, y0, H, c) => {
        const k = w / S,
          P = [],
          N = Math.max(16, Math.min(160, Math.round((T * k) / 3))),
          t = T / n;
        for (let q = 0; q * T < S; q++)
          for (let j = 0; j < N; j++) if ((q + j / N) * T <= S) P.push([(q + j / N) * T * k, y0 + H * 0.42 + up(j / N) * H * 0.58]);
        g.line([0, y0 + H * 0.42], [w, y0 + H * 0.42], 'th').path(P, c);
        const e = Math.min(9, t * k * 0.36),
          m = Math.min(600, Math.floor(S / t)),
          thin = t * k < 9 ? c.replace('ob', 'th') : c;
        for (let q = 0; q < m; q++)
          g.path(
            BEAT.map(([x, y]) => [(q + 0.5) * t * k + x * e, y0 + H * 0.08 + y * H * 0.22]),
            thin,
          );
      },
      H = (h - 96) / 2 - 8;
    row(T, 44 + H + 26, H, 'ob');
    row(2 * T, 40, H, 'ob out');
    const y = h - (40 + H) - 8;
    g.label(cl(w * 0.13, 56, w), 16, weighs(C, p), 'hot', 'M');
    g.label(cl(w * 0.62, 0, w - 130), 16, `a breath ${say(C, i, v, p)}, ${+n.toPrecision(2)} beats`, 'out');
    g.note(w - 6, y, `16 times as heavy: a breath ${wait(2 * T)}, ${+n.toPrecision(2)} beats`, 'end');
    g.label(cl(w * 0.14, 60, w), h - 14, `heart ${hv(C, 'h', p)}`, 'hot', 'h');
    g.label(cl(w * 0.42, 60, w), h - 14, `breaths ${hv(C, 'c', p)}`, 'hot', 'c');
    g.note(w - 6, h - 9, `the paper: ${wait(S)} wide`, 'end');
    return g;
  },
  // what is used, as one block, and how many times it would fit into all that the lungs and the blood could bring at this pace
  spare(C, i, v, p, w, h) {
    const g = page(w, h),
      L = [
        ['its lungs', 100 / v[2]],
        ['its blood', C.hold / v[3]],
      ],
      x0 = w < NARROW ? 112 : 128,
      most = Math.max(...L.map(l => l[1])),
      least = v[5],
      u = Math.min((w - x0 - 22) / Math.max(most, 1.05), 110),
      H = Math.min(74, (h - 136) / 2),
      at = [h - 40 - H, h - 40 - 2 * H - 34];
    L.forEach(([t, n], q) => {
      const y = at[q],
        c = n === least ? 'ob out' : 'ob';
      g.box(x0, y, u * Math.min(1, n), H, 'ob out', 45, 5);
      for (let k = 1; k < Math.min(200, n - 1e-9); k++) g.box(x0 + k * u, y, u * Math.min(1, n - k), H, 'th');
      g.box(x0, y, u * n, H, c);
      g.note(x0 - 8, h - y - H / 2 - 2, t, 'end').note(x0 - 8, h - y - H / 2 + 14, `could bring ${+n.toPrecision(2)}×`, 'end');
    });
    const X = x0 + least * u;
    g.line([X, at[1] - 12], [X, at[0] + H + 12], 'di out');
    g.label(cl(X, 130, w - 130), h - at[0] - H - 26, `it could burn ${say(C, i, v, p)} as much`, 'out');
    g.note(x0 + 2, h - at[1] + 18, 'hatched: used now', 'start');
    g.label(cl(w * 0.14, 56, w), h - 14, `fire ${hv(C, 'w', p)}`, 'hot', 'w');
    g.label(cl(w * 0.45, 0, w), h - 14, `air ${hv(C, 'v', p)}${w < NARROW ? '' : ' for a kg'}`, 'hot', 'v');
    g.label(cl(w * 0.8, 0, w - 90), h - 14, `blood ${hv(C, 'sv', p)}${w < NARROW ? '' : ' for a kg'}`, 'hot', 'sv');
    return g;
  },
};
