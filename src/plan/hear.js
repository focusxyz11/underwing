// Hearing, as working drawings. A head is a ball here; the sound comes from the left. How the waves go round it is worked out, not painted.
import { Sheet, page, say, hv, cl, rad, NARROW } from './kit.js';
import { BALLS, low } from './pulse.js';
import { byEar, way, tone } from '../laws/hear.js';
import { round, faint } from '../laws/round.js';
// the tops of the waves round a ball, in lines, each with how loud it is there (1: as loud as with no ball). k as above
const kept = new Map();
export function crests(k, X0, X1, Y1, turn = 0) {
  const id = [k.toFixed(2), X0, X1, Y1, turn].join();
  if (kept.has(id)) return kept.get(id);
  const far = Math.hypot(Math.max(-X0, X1), Y1),
    nr = Math.ceil(Math.max(26, (((far - 1) * k) / (2 * Math.PI)) * 9)),
    nt = Math.ceil(Math.max(60, ((far * Math.PI * k) / (2 * Math.PI)) * 5)),
    R = Array.from({ length: nr + 1 }, (_, i) => 1 + ((far - 1) * i) / nr),
    T = Array.from({ length: nt + 1 }, (_, i) => (Math.PI * i) / nt),
    // turn: how far behind the top of the wave, in whole waves
    u = Math.cos(turn * 2 * Math.PI),
    z = Math.sin(turn * 2 * Math.PI),
    F = round(k, R, T).map(q => q.map(([a, b]) => [a * u + b * z, b * u - a * z])),
    O = [];
  for (let i = 0; i < nr; i++)
    for (let j = 0; j < nt; j++) {
      const c = [
          [R[i], T[j], F[i][j]],
          [R[i + 1], T[j], F[i + 1][j]],
          [R[i + 1], T[j + 1], F[i + 1][j + 1]],
          [R[i], T[j + 1], F[i][j + 1]],
        ],
        cut = [];
      for (let e = 0; e < 4; e++) {
        const a = c[e],
          b = c[(e + 1) % 4];
        if (a[2][1] > 0 === b[2][1] > 0) continue;
        const s = a[2][1] / (a[2][1] - b[2][1]),
          re = a[2][0] + (b[2][0] - a[2][0]) * s;
        if (re <= 0) continue;
        const r = a[0] + (b[0] - a[0]) * s,
          t = a[1] + (b[1] - a[1]) * s;
        cut.push([r * Math.cos(t), r * Math.sin(t), re]);
      }
      if (cut.length !== 2) continue;
      const [a, b] = cut;
      if ([a, b].every(q => q[0] > X0 && q[0] < X1 && q[1] < Y1)) O.push([a, b, (a[2] + b[2]) / 2]);
    }
  if (kept.size > 40) kept.clear();
  kept.set(id, O);
  return O;
}
// a head from above with its two ears, the face up; r: half as wide
function head(g, x, y, r, sea = false, c = 'ob') {
  g.circ(x, y, r, c);
  if (c !== 'ob') return;
  const n = r * 0.16;
  // a dolphin has a beak, and no flaps
  if (sea)
    return g.path(
      [
        [x - n * 1.3, y + r * 0.98],
        [x - n * 0.6, y + r * 1.32],
        [x, y + r * 1.38],
        [x + n * 0.6, y + r * 1.32],
        [x + n * 1.3, y + r * 0.98],
      ],
      c,
    );
  g.path(
    [
      [x - n, y + r * 0.985],
      [x, y + r * 1.17],
      [x + n, y + r * 0.985],
    ],
    c,
  );
  for (const s of [-1, 1])
    g.path(
      [
        [x + s * r, y + n],
        [x + s * r * 1.16, y + n * 0.5],
        [x + s * r * 1.13, y - n * 1.1],
        [x + s * r, y - n],
      ],
      c,
    );
}
// half the way round, in front, from the left ear to the right one; out: how far outside the head
const arc = (x, y, r, a = 0, b = 1, n = 60) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = Math.PI * (1 - (a + ((b - a) * i) / n));
    return [x + r * Math.cos(t), y + r * Math.sin(t)];
  });
const half = (C, d) => (C.ear.sea ? d / 2 : d / Math.PI); // from the way to half the width of the ball
// the field beside a head of half-width r at x, y: only so many waves as the eye can part
function field(g, x, y, r, n, W, H, sea) {
  // n waves fit from ear to ear, which is half the girth of the ball
  // under water the head is no hard ball: sound goes through it, so there the waves are drawn as if nothing stood in their way
  if (sea) {
    for (let q = Math.ceil((W[0] * n) / 2); q <= (W[1] * n) / 2; q++)
      g.path(
        [
          [(q * 2) / n, -H],
          [(q * 2) / n, H],
        ],
        'th faint',
      );
    return;
  }
  const k = 2 * n;
  // a few long waves: every quarter of one, fainter than its top
  for (const turn of n < 2.5 ? [0, 0.25, 0.5, 0.75] : [0])
    for (const [a, b, l] of crests(k, W[0], W[1], H, turn))
      for (const s of [-1, 1]) {
        const q = (l > 0.7 ? 0 : l > 0.4 ? 1 : l > 0.2 ? 2 : 3) + (turn ? 1 : 0),
          c = ['th', 'th faint', 'th weak'][q];
        if (c) g.seg(c, [x + a[0] * r, y + s * a[1] * r], [x + b[0] * r, y + s * b[1] * r]);
      }
  g.flush();
}
// many short lines of one sort in one path
class Many extends Sheet {
  seg(c, a, b) {
    (this.S ||= {})[c] ||= '';
    this.S[c] += `M${this.X(a[0]).toFixed(1)} ${this.Y(a[1]).toFixed(1)}L${this.X(b[0]).toFixed(1)} ${this.Y(b[1]).toFixed(1)}`;
  }
  flush() {
    for (const [c, d] of Object.entries(this.S || {})) this.o += `<path class="${c}" d="${d}"/>`;
    this.S = {};
  }
}
export const LINES = 16; // no more waves than this are drawn round one head
export const hear = {
  // the head as wide as it is, beside something that anybody has held, and the way of the sound from ear to ear
  head(C, i, v, p, w, h) {
    const r = half(C, p.d),
      me = byEar['homo-sapiens'].d / Math.PI,
      own = C.ear.id !== 'homo-sapiens' && me < r * 5 && Math.abs(me / r - 1) > 0.06 ? me : 0,
      R = Math.max(r * 1.18, own),
      [b, n] = BALLS.reduce((x, y) => (Math.abs(Math.log(y[0] / r / 2)) < Math.abs(Math.log(x[0] / r / 2)) ? y : x)),
      x = R + Math.max(r, b) * 0.55 + b / 2,
      top = Math.max(2.25 * r, own * 2, b),
      g = new Sheet(
        w,
        h,
        [
          [-R, 0],
          [x + b / 2, top],
        ],
        [70, 52, 60, 66],
      );
    head(g, 0, r, r, C.ear.sea);
    if (own) g.circ(0, own, own, 'gh');
    if (C.ear.sea)
      g.path(
        [
          [-r, r],
          [r, r],
        ],
        'di hot',
      );
    else g.path(arc(0, r, r * 1.06), 'di hot');
    for (const s of [-1, 1]) g.circ(s * r, r, 3.4 / g.s, 'se');
    g.circ(x, b / 2, b / 2, 'ob');
    g.ground(-R * 1.05, x + b * 0.65);
    g.note(cl(g.X(x), 0, w - 60), low(g, h), n);
    g.label(cl(g.X(0), 60, w - 60), C.ear.sea ? g.Y(r) - 20 : Math.max(20, g.Y(2.2 * r) - 18), way(v[0]), 'hot', 'd');
    g.note(w - 8, h - 9, own ? 'dashed: ours' : '', 'end');
    return g;
  },
  // one click from the side, as each ear hears it: the same, but later
  late(C, i, v, p, w, h) {
    const g = page(w, h),
      thin = w < NARROW,
      r = Math.min(h * 0.2, w * (thin ? 0.11 : 0.1)),
      x = w * (thin ? 0.2 : 0.22),
      y = h * 0.52,
      a = w * (thin ? 0.42 : 0.44),
      z = w * 0.95,
      s = cl((C.k[0].s / C.k[1].s) * 1e6, 1, 1e9),
      // the paper is as long in time as three delays of the living animal
      X = t => a + ((z - a) * (t / s + 0.35)) / 3.1,
      click = (t0, y0) => {
        const T = Array.from({ length: 161 }, (_, i) => a + ((z - a) * i) / 160);
        return T.map(q => {
          const u = (q - X(t0)) / ((z - a) * 0.022);
          return [q, y0 + (u > 0 ? Math.sin(u) * Math.exp(-u * 0.28) * h * 0.1 : 0)];
        });
      },
      t = v[1],
      off = X(t) > z - 10,
      y1 = h * 0.7,
      y2 = h * 0.34;
    head(g, x, y, r, C.ear.sea);
    for (let q = 0; q < 4; q++)
      g.path(
        [
          [x - r * (1.5 + q * 0.3), y - r * 0.9],
          [x - r * (1.5 + q * 0.3), y + r * 0.9],
        ],
        q ? 'th' : 'ob',
      );
    if (C.ear.sea)
      g.path(
        [
          [x - r, y],
          [x + r, y],
        ],
        'gh',
      );
    else g.path(arc(x, y, r * 1.1), 'gh');
    for (const e of [-1, 1]) g.circ(x + e * r, y, 4, 'se');
    g.path(
      [
        [a, y1],
        [z, y1],
      ],
      'th faint',
    ).path(
      [
        [a, y2],
        [z, y2],
      ],
      'th faint',
    );
    g.path(click(0, y1), 'ob');
    if (!off) g.path(click(t, y2), 'ob');
    g.note(a, g.Y(y1) - h * 0.13, 'the near ear', 'start');
    g.note(a, g.Y(y2) + h * 0.13 + 8, 'the far ear', 'start');
    if (off) g.arrow([X(0), h * 0.52], [z, h * 0.52], 'out').label((X(0) + z) / 2, g.Y(h * 0.52), say(C, i, v, p) + ' later', 'out');
    else {
      g.path(
        [
          [X(0), y1],
          [X(0), h * 0.52 - 8],
        ],
        'ex',
      ).path(
        [
          [X(t), y2 + 4],
          [X(t), h * 0.52 + 8],
        ],
        'ex',
      );
      g.dim([X(0), h * 0.52], [X(t), h * 0.52], 0, say(C, i, v, p) + ' later', 'out', {
        flat: 1,
        dx: (X(t) - X(0)) / 2 + (say(C, i, v, p).length + 6) * 4.25 + 16,
      });
    }
    g.label(x, g.Y(y - r) + 26, `${Math.round(p.c)} m/s`, 'hot', 'c');
    return g;
  },
  // the wave that just fits, laid along the way of the sound; and how it goes round the head
  fits(C, i, v, p, w, h) {
    const g = new Many(
        w,
        h,
        [
          [-3.1, -1.75],
          [3.5, 1.75],
        ],
        [16, 40, 16, 46],
      ),
      n = C.ear.sea;
    field(g, 0, 0, 1, 1, [-3.1, 3.5], 1.75, n);
    g.path(arc(0, 0, 1, 0, 2, 90), 'fi', true);
    head(g, 0, 0, 1, C.ear.sea);
    if (n) g.wave(-1, 0, 2, 2, 0.26, 'di out');
    else
      g.path(
        Array.from({ length: 81 }, (_, q) => {
          const t = Math.PI * (1 - q / 80),
            R = 0.72 + 0.2 * Math.sin((q / 80) * 2 * Math.PI);
          return [R * Math.cos(t), R * Math.sin(t)];
        }),
        'di out',
      );
    for (const s of [-1, 1]) g.circ(s, 0, 4 / g.s, 'se');
    g.label(g.X(0), g.Y(-0.35), say(C, i, v, p), 'out');
    g.note(w / 2, h - 14, n ? 'in water it goes straight through' : `the far side gets it ${Math.round(faint(1) * 100)}% as strong ≈`);
    return g;
  },
  // all tones on one line, from the lowest that anybody here hears to the highest; and its shortest wave
  top(C, i, v, p, w, h) {
    const g = page(w, h),
      a = w * 0.07,
      b = w * 0.95,
      X = k => a + ((b - a) * Math.log10(k / 0.01)) / Math.log10(400 / 0.01),
      y = h * 0.62,
      s = C.ear,
      me = byEar['homo-sapiens'],
      f = cl(p.f, 0.011, 399),
      bar = (lo, hi, y0, t, c) => {
        const P = [
          [X(lo), y0],
          [X(hi), y0],
          [X(hi), y0 + t],
          [X(lo), y0 + t],
        ];
        g.hatch(P, 60, 7).path(P, c, true);
      };
    g.path(
      [
        [a, y],
        [b, y],
      ],
      'ob',
    );
    for (const [k, n] of [
      [0.01, '10 Hz'],
      [0.1, '100'],
      [1, '1 kHz'],
      [10, '10'],
      [100, '100'],
    ]) {
      g.path(
        [
          [X(k), y],
          [X(k), y - 9],
        ],
        'ob',
      );
      for (let q = 2; q < 10 && k * q < 400; q++)
        g.path(
          [
            [X(k * q), y],
            [X(k * q), y - 5],
          ],
          'th',
        );
      g.note(X(k), g.Y(y) + 26, n);
    }
    if (s !== me) {
      const P = [
        [X(me.lo), y + 6],
        [X(me.f), y + 6],
        [X(me.f), y + 20],
        [X(me.lo), y + 20],
      ];
      g.path(P, 'gh', true);
    }
    const lo = Math.min(s.lo || s.f / 60, f);
    bar(lo, f, y + 26, 22, 'ob');
    // nobody asked how low it hears
    if (!s.lo) g.gap(X(lo), y + 37);
    g.label(cl(X(f), 60, w - 60), g.Y(y + 48) - 20, tone(p.f), 'hot', 'f');
    // the wave itself, as long as it is, or as many times larger as it says
    const real = v[3] * 1e3 * 3.78, // a dot of a screen is about a quarter of a millimetre
      room = w * 0.5,
      z = 10 ** Math.floor(Math.log10(room / real)),
      m = room / real / z > 5 ? 5 * z : room / real / z > 2 ? 2 * z : z,
      L = real * m,
      y0 = h * 0.22;
    g.wave(w / 2 - L / 2, y0, L, L, Math.min(h * 0.07, 26), 'ob');
    g.dim([w / 2 - L / 2, y0], [w / 2 + L / 2, y0], Math.min(h * 0.07, 26) + 16, say(C, i, v, p), 'out', { flat: 1 });
    g.note(w - 8, h - 9, s === me ? '' : 'dashed: what we hear', 'end');
    return g;
  },
  // how many of its shortest waves fit round the head, and the shadow behind it
  count(C, i, v, p, w, h) {
    const n = v[4],
      N = Math.min(LINES, n),
      sea = C.ear.sea,
      g = new Many(
        w,
        h,
        [
          [-2.6, -1.75],
          [4, 1.75],
        ],
        [16, 40, 16, 46],
      );
    field(g, 0, 0, 1, Math.max(0.15, N), [-2.6, 4], 1.75, sea);
    g.path(arc(0, 0, 1, 0, 2, 90), 'fi', true);
    head(g, 0, 0, 1, C.ear.sea);
    const A = Math.min(0.11, 0.9 / Math.max(1, N)),
      q = Math.ceil(N * 16) + 20;
    if (sea) g.wave(-1, 0, 2, 2 / N, A, 'di out');
    else
      g.path(
        Array.from({ length: q + 1 }, (_, j) => {
          const t = Math.PI * (1 - j / q),
            R = 0.84 + A * Math.sin((j / q) * 2 * Math.PI * N);
          return [R * Math.cos(t), R * Math.sin(t)];
        }),
        'di out',
      );
    for (const s of [-1, 1]) g.circ(s, 0, 4 / g.s, 'se');
    g.label(g.X(0), g.Y(-0.4), say(C, i, v, p), 'out');
    g.label(cl(g.X(-1.9), 60, w - 60), 22, tone(p.f), 'hot', 'f');
    const m = n > LINES ? `${LINES} drawn. ` : '';
    g.note(
      w / 2,
      h - 14,
      sea ? m + 'In water they go straight through' : `${m}The far side gets them ${Math.round(faint(cl(n, 0.05, 60)) * 100)}% as strong ≈`,
    );
    return g;
  },
};
