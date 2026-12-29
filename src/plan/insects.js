// An insect from above, as a working drawing: the same sizes and the same wings as in the ink (src/draw/insects.js). The head is to the left.
import { insectWing, forewing, hindwing, ROOT } from '../shape.js';
import { NARROW } from './kit.js';
import { insect } from '../insects.js';
import { cicada } from '../looks.js';
const N = 32,
  // a body part from x0 to x1, half(t) wide on either side
  part = (x0, x1, half) => {
    const T = Array.from({ length: N + 1 }, (_, i) => (1 - Math.cos((i / N) * Math.PI)) / 2),
      R = T.map(t => [x0 + (x1 - x0) * t, half(t)]);
    return [...R, ...R.map(p => [p[0], -p[1]]).reverse()];
  },
  egg = (x, a, b) => part(x - a, x + a, t => b * Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2))),
  // a round thing on one side; the other side is its mirror
  round = (x, y, a, b) =>
    Array.from({ length: 24 }, (_, i) => [x + a * Math.cos((i / 12) * Math.PI), y + b * Math.sin((i / 12) * Math.PI)]),
  tail = t => Math.max(0, Math.sin(Math.PI * (t * 0.97 + 0.012) ** 0.72)) ** 0.62,
  unit = (x, y) => [x / Math.hypot(x, y), y / Math.hypot(x, y)],
  // seen from above a leg goes out along u: thigh, shin, foot, and bends a little at each joint
  leg = (x, y, u, L) => {
    const [a, b] = unit(...u),
      s = a < 0 ? -1 : 1;
    return [
      [0, 0],
      [0.34, 0.05],
      [0.72, -0.01],
      [0.97, -0.09],
    ].map(([k, o]) => [x + (a * k - b * o * s) * L, y + (b * k + a * o * s) * L]);
  },
  // a wing on the upper side: its root, and how far its line is turned back from straight out
  wing = (i, x, y, turn, L, W) => {
    const s = Math.sin(turn),
      c = Math.cos(turn),
      go = ([o, b]) => [x + o * s + b * c, y + o * c - b * s],
      q = insectWing(i, L, W);
    return { out: q.out.map(go), veins: q.veins.map(v => v.map(go)), root: [x, y], tip: go([L, W * 0.2]) };
  };
/* everything for half a length of 1: body parts (whole), parts of one side, wings, legs and feelers of one side.
   Each number has its twin in the ink */
const MAKE = {
  bee: z => ({
    body: [egg(-0.3, 0.3, z.W), part(0.02, 0.98, t => 0.96 * z.W * tail(t)), egg(-0.74, 0.15, z.hw * 0.9)],
    side: [round(-0.755, 0.8 * z.hw, 0.12, 0.26 * z.hw)],
    rings: [2, 3, 4, 5].map(i => 0.02 + (0.96 * i) / 6),
    wings: [wing(1, -0.2, 0.5 * z.W, 0.98, z.H * 2, z.h * 2), wing(0, -0.36, 0.52 * z.W, 0.62, z.F * 2, z.f * 2)],
    legs: L => [
      leg(-0.52, 0.35 * z.W, [-1.7, 1], L * 0.78),
      leg(-0.32, 0.45 * z.W, [0.3, 1], L * 0.8),
      leg(-0.12, 0.45 * z.W, [0.85, 1], L),
    ],
    feel: F => [
      [-0.88, 0.2 * z.hw],
      [-0.88 - 0.16 * F, 0.2 * z.hw + 0.22 * F],
      [-0.88 - 0.68 * F, 0.2 * z.hw + 0.4 * F],
    ],
  }),
  fly: z => {
    const s = z.k,
      cx = -(0.3 + 0.12 * s),
      cl = 0.36 - 0.06 * s,
      x0 = cx + cl * 0.75,
      hx = cx - cl - 0.16 * (1 - 0.2 * s),
      ey = 0.62 - 0.12 * z.eye;
    return {
      body: [
        part(x0, 1, t => z.W * (1.02 - 0.3 * s) * (tail(t) * (1 - s) + (1 - 0.72 * t) * Math.min(1, 25 * (1 - t)) * s)),
        egg(cx, cl, z.W),
        egg(hx, 0.15, z.hw * 0.55),
      ],
      side: [round(hx - 0.01, z.hw * ey, 0.17, z.hw * (0.4 + 0.12 * z.eye))],
      rings: [1, 2, 3, 4].map(i => x0 + ((1 - x0) * i) / (4.4 + 2.6 * s)),
      wings: [wing(2, cx - 0.05 * cl, 0.62 * z.W, 0.98 + 0.24 * s, z.F * 2, z.f * 2)],
      legs: L => [
        leg(cx - 0.55 * cl, 0.4 * z.W, [-1.7, 1], L * 0.84),
        leg(cx, 0.5 * z.W, [0.3, 1], L * 0.92),
        leg(cx + 0.55 * cl, 0.45 * z.W, [0.95, 1], L * 1.04),
      ],
      feel: () => null,
    };
  },
  dragon: z => ({
    body: [
      part(
        -0.42,
        0.98,
        t =>
          z.W *
          z.k *
          (1 - 0.34 * Math.sin(Math.PI * Math.min(1, t / 0.6)) ** 2 - 0.28 * Math.max(0, (t - 0.8) / 0.2)) *
          Math.min(1, 40 * (1 - t)),
      ),
      egg(-0.56, 0.23, z.W),
    ],
    side: [round(-0.86, 0.47 * z.hw, 0.52 * z.hw, 0.5 * z.hw)],
    rings: [1, 2, 3, 4, 5, 6, 7, 8].map(i => -0.42 + (1.4 * i) / 9),
    wings: [wing(3, -0.64, 0.3 * z.W, -0.2, z.F * 2, z.f * 2), wing(4, -0.44, 0.3 * z.W, 0.16, z.H * 2, z.h * 2)],
    legs: L => [leg(-0.7, 0.35 * z.W, [-1.1, 0.8], L * 0.75), leg(-0.64, 0.4 * z.W, [-0.5, 1], L * 0.9)],
    feel: () => null,
  }),
  // stretched out flat, as in a collection; alive it holds its long neck shield up
  mantis: z => {
    const pl = z.pl * 2,
      x0 = -0.9 + pl,
      a = z.l1 * 2;
    return {
      body: [
        part(x0 - 0.04, 0.97, t => z.W * tail(t)),
        part(-0.9, x0, t => z.pw * (0.62 + 0.38 * Math.max(0, 1 - ((t - 0.27) / 0.2) ** 2)) * Math.min(1, Math.sqrt(12 * t) + 0.3)),
        egg(-0.93, 0.07, z.hw * 0.8),
      ],
      side: [round(-0.93, 0.8 * z.hw, 0.055, 0.3 * z.hw)],
      rings: [],
      wings: [
        {
          out: part(x0 - 0.02, x0 - 0.02 + z.F * 2, t => z.f * Math.max(0, Math.sin(Math.PI * (t * 0.94 + 0.04) ** 0.62)) ** 0.55),
          veins: [
            [
              [x0 - 0.02, 0.4 * z.f],
              [x0 - 0.02 + z.F * 1.7, -0.5 * z.f],
            ],
            [
              [x0 + 0.02, 0.75 * z.f],
              [x0 - 0.02 + z.F * 1.2, 0.8 * z.f],
            ],
            [
              [x0 + 0.02, -0.75 * z.f],
              [x0 - 0.02 + z.F * 1.2, -0.8 * z.f],
            ],
          ],
          whole: true,
        },
      ],
      legs: L => [
        // the arm: folded like a pocket knife
        [
          [0, 0],
          [-0.13, 0.1],
          [0.12, 0.17],
          [-0.06, 0.1],
        ].map(q => [-0.76 + q[0] * a, 0.6 * z.pw + q[1] * a]),
        leg(x0 + 0.04, 0.35 * z.W, [-1.2, 1], L * 0.84),
        leg(x0 + 0.16, 0.4 * z.W, [0.75, 1], L),
      ],
      feel: () =>
        [
          [0, 0],
          [-0.4, 0.2],
          [-0.8, 0.5],
        ].map(q => [-0.98 + q[0] * z.an * 2, 0.2 * z.hw + q[1] * z.an * 2]),
    };
  },
  beetle: z => {
    const hl = z.k === 4 ? 0.13 : z.k === 1 ? 0.24 : 0.17,
      pl = z.pl * 2,
      x0 = -1 + hl + pl,
      half = (1 - x0) / 2,
      n = [2.35, 2.35, 4.5, 2.7, 2.6][z.k],
      neck = b =>
        [
          1 + 0.06 * b - 0.16 * b * b,
          1 - 0.2 * b - 0.22 * b * b,
          1 + 0.06 * b - 0.16 * b * b,
          1 + 0.1 * b - (b < 0 ? 0.28 : 0) * b * b - 0.06 * b * b,
          1 + 0.22 * b - 0.12 * b * b,
        ][z.k],
      F = z.an * 2,
      hw = z.hw,
      A = [-1 + hl * 0.52 - (z.k === 3 ? 0.25 : 0.42) * hl, (z.k === 3 ? 0.9 : 0.55) * hw];
    return {
      body: [
        part(x0, 1, t => z.W * Math.max(0, 1 - Math.abs((2 * t - 1) / 1.02) ** n) ** (1 / 2.2)),
        part(-1 + hl, x0, t => z.pw * neck(2 * t - 1)),
        egg(-1 + hl * 0.52, hl * 0.8, hw),
        ...(z.k === 4 ? [part(-1 + hl * 0.3 - z.sn * 2 * 0.62, -1 + hl * 0.3, () => 0.26 * hw)] : []),
      ],
      side: [round(-1 + hl * 0.5, (z.k === 1 ? 0.92 : 0.84) * hw, (z.k === 1 ? 0.3 : 0.21) * hw, (z.k === 1 ? 0.3 : 0.21) * hw)],
      seam: [x0, 0.98],
      rows: z.k === 2 ? [] : [0.29, 0.48, 0.67],
      x0,
      half,
      n,
      wings: [],
      legs: L => [
        leg(-1 + hl + 0.55 * pl, 0.58 * z.pw, [-1.7, 1], (L * z.l1) / z.l3),
        leg(x0 + 0.1, 0.62 * z.W, [0.34, 1], L * (0.58 * (z.l1 / z.l3) + 0.42)),
        leg(x0 + 0.52, 0.62 * z.W, [1, 1], L),
      ],
      feel: () =>
        (z.k === 2
          ? [
              [0, 0],
              [-0.13, 0.12],
              [-0.15, 0.29],
              [0.02, 0.48],
              [0.32, 0.56],
            ]
          : z.k === 3
            ? [
                [0, 0],
                [-0.3, 0.42],
                [-0.52, 0.52],
              ]
            : [
                [0, 0],
                [-0.34, 0.26],
                [-0.52, 0.68],
              ]
        ).map(q => [A[0] + q[0] * F, A[1] + q[1] * F]),
    };
  },
  ant: z => ({
    body: z.k
      ? [part(-0.18, 0.98, t => z.W * Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2))), egg(-0.28, 0.22, 0.62 * z.W), egg(-0.69, 0.25, z.hw)]
      : [
          egg(0.6, 0.4, z.W),
          egg(0.11, 0.055, 0.3 * z.W),
          part(-0.51, 0.06, t => z.W * (0.5 - 0.14 * t) * Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 6))),
          egg(-0.67, 0.24, z.hw),
        ],
    side: z.k ? [] : [round(-0.72, 0.86 * z.hw, 0.05, 0.16 * z.hw)],
    rings: z.k ? [1, 2, 3, 4, 5, 6].map(i => -0.12 + (1.1 * i) / 8 + 0.1) : [0.4, 0.58, 0.77],
    wings: [],
    legs: L => {
      const x0 = z.k ? -0.28 : -0.24,
        s = z.k ? 0.16 : 0.13,
        l = (L * z.l1) / z.l3;
      return [leg(x0 - s, 0.32 * z.W, [-1.6, 1], l), leg(x0, 0.34 * z.W, [0.28, 1], l * 1.02), leg(x0 + s, 0.32 * z.W, [1.05, 1], L)];
    },
    feel: () => {
      const F = z.an * 2,
        A = [-0.86, 0.3 * z.hw];
      return (
        z.k
          ? [
              [0, 0],
              [-0.62, 0.4],
            ]
          : [
              [0, 0],
              [-0.1, 0.34],
              [-0.56, 0.5],
            ]
      ).map(q => [A[0] + q[0] * F, A[1] + q[1] * F]);
    },
  }),
  roach: z => {
    const pl = z.pl * 2;
    return {
      body: [part(-0.8, 1, t => z.W * Math.max(0, 1 - Math.abs(2 * t - 1) ** 2.5) ** 0.4), egg(-0.98 + pl * 0.5, pl * 0.56, z.pw)],
      side: [],
      rings: z.k ? [] : [1, 2, 3, 4, 5, 6].map(i => -0.3 + i * 0.18),
      wings: z.k
        ? [
            {
              out: part(
                -0.98 + pl * 0.8,
                -0.98 + pl * 0.8 + z.F * 2,
                t => z.W * 0.97 * Math.sqrt(Math.max(0, 1 - t ** 4.5)) * (0.8 + 0.24 * Math.sin(Math.PI * Math.min(1, t * 1.1 + 0.12))),
              ),
              veins: [
                [
                  [-0.98 + pl * 0.8, 0.3 * z.W],
                  [-0.98 + pl * 0.8 + z.F * 2, -0.25 * z.W],
                ],
              ],
              whole: true,
            },
          ]
        : [],
      legs: L => {
        const l = (L * z.l1) / z.l3;
        return [
          leg(-0.68, 0.42 * z.W, [-1.7, 1], l),
          leg(-0.43, 0.55 * z.W, [0.34, 1], 0.6 * l + 0.4 * L),
          leg(-0.16, 0.58 * z.W, [1.15, 1], L),
        ];
      },
      feel: () =>
        [
          [0, 0],
          [-0.3, 0.17],
          [-0.56, 0.37],
          [-0.72, 0.61],
        ].map(q => [-1.04 + q[0] * z.an * 2, 0.15 * z.pw + q[1] * z.an * 2]),
    };
  },
  beak: z => {
    const hl = z.k === 2 ? 0.3 : 0.16,
      pl = z.pl * 2,
      x0 = -1 + hl + pl,
      n = z.k === 1 ? 2 : 2.4;
    return {
      body: [
        part(x0, 1, t => z.W * Math.max(0, 1 - Math.abs((2 * t - 1) / 1.08) ** n) ** 0.45 * Math.min(1, Math.sqrt(9 * (1 - t)))),
        part(-1 + hl, x0, t => z.pw * (0.58 + 0.42 * Math.min(1, t / 0.78))),
        z.k === 2 ? part(-1, -1 + hl, () => 0.5 * z.hw) : egg(-1 + hl * 0.55, hl * 0.8, z.hw),
        part(x0, x0 + (z.k === 1 ? 0.43 : 0.25) * (1 - x0), t => (z.k === 1 ? 0.6 : 0.34) * z.W * (1 - t)),
      ],
      side: [round(-1 + hl * (z.k === 2 ? 0.75 : 0.67), (z.k === 2 ? 0.72 : 0.88) * z.hw, 0.3 * z.hw, 0.3 * z.hw)],
      wings: [],
      legs: L => {
        const l = (L * z.l1) / z.l3;
        return [
          leg(-1 + hl + 0.45 * pl, 0.45 * z.pw, [-1.7, 1], l),
          leg(x0 + 0.05, 0.48 * z.W, [0.3, 1], 0.65 * l + 0.35 * L),
          leg(x0 + 0.28, 0.5 * z.W, [1.1, 1], L),
        ];
      },
      feel: () =>
        [
          [0, 0],
          [-0.3, 0.2],
          [-0.4, 0.68],
        ].map(q => [-1 + hl * 0.1 + q[0] * z.an * 2, 0.5 * z.hw + q[1] * z.an * 2]),
    };
  },
  hopper: z => {
    const pl = z.pl * 2,
      x0 = -0.8 + pl * 0.7,
      F = z.an * 2,
      L3 = z.l3 * 2;
    return {
      body: [
        part(x0, 1, t => 0.94 * z.W * (1 - 0.38 * t * t) * Math.min(1, Math.sqrt(14 * (1 - t)))),
        part(-0.83, -0.83 + pl, () => (z.k ? 0.98 : 1.08) * z.W),
        egg(-0.87, z.k ? 0.15 : 0.2, z.hw),
      ],
      side: [round(-0.92, 0.8 * z.hw, 0.075, 0.3 * z.hw)],
      rings: z.F ? [] : [1, 2, 3, 4, 5].map(i => x0 + ((1 - x0) * i) / 6),
      wings: z.F
        ? [
            {
              out: part(-0.83 + pl * 0.86, -0.83 + pl * 0.86 + z.F * 2, t => z.W * (1.03 - 0.3 * t) * Math.sqrt(Math.max(0, 1 - t ** 7))),
              veins: [],
              whole: true,
            },
          ]
        : [],
      legs: () => {
        const l = z.l1 * (2 / 1.4);
        return [
          leg(-0.83 + pl * 0.4, 0.5 * z.W, [-1.7, 1], l),
          leg(x0 - 0.02, 0.55 * z.W, [0.3, 1], l * 1.08),
          [
            [0, 0],
            [0.31, 0.09],
            [0.41, 0.14],
            [0.57, 0.16],
          ].map(q => [x0 + 0.1 + q[0] * L3, 0.86 * z.W + q[1] * L3]),
        ];
      },
      feel: () =>
        (z.k === 1
          ? [
              [0, 0],
              [-0.34, 0.14],
              [-0.74, 0.3],
            ]
          : [
              [0, 0],
              [-0.24, 0.12],
              [-0.34, 0.56],
            ]
        ).map(q => [-1.02 + q[0] * F, 0.22 * z.hw + q[1] * F]),
    };
  },
};
const BENT = 2 / 1.4;
// the outlines of an insect L metres long; x from the tip of its head, y up
export function above(I, L) {
  const z = I.z,
    m = MAKE[z.plan]?.(z);
  if (!m) return null;
  const s = L / 2,
    to = P => P.map(q => [(q[0] + 1) * s, q[1] * s]);
  return {
    body: m.body.map(to),
    side: m.side.map(to),
    seam: m.seam && to(m.seam.map(x => [x, 0])),
    rings: (m.rings || []).map(x => (x + 1) * s),
    wings: m.wings.map(w => ({
      out: to(w.out),
      veins: w.veins.map(to),
      whole: w.whole,
      root: w.root && to([w.root])[0],
      tip: w.tip && to([w.tip])[0],
    })),
    legs: m.legs(z.l3 * BENT).map(to),
    feel: (f => f && to(f))(m.feel(z.an * 2)),
  };
}
// the cicada is one of the bodies that were measured whole (src/bodies.js); there the head is up
function cicadaAbove(M) {
  const q = cicada(M),
    B = q.W / 2,
    L = q.L,
    to = P => P.map(a => [L / 2 - a[1], a[0]]),
    [rf, rh] = ROOT[q.sort];
  return {
    L,
    W: q.W,
    F: q.F,
    A: {
      body: [
        part(0.36 * L, L, t => 0.92 * B * (1 - 0.9 * t ** 1.7) * Math.min(1, Math.sqrt(16 * (1 - t)))),
        egg(0.26 * L, 0.165 * L, B),
        egg(0.065 * L, 0.073 * L, 0.86 * B),
      ],
      side: [round(0.05 * L, 0.78 * B, 0.035 * L, 0.16 * B)],
      rings: [1, 2, 3, 4, 5].map(i => (0.42 + 0.1 * i) * L),
      wings: [
        { out: to(hindwing(q).map(a => [a[0] + B * 0.75, a[1] + rh * L])), veins: [] },
        { out: to(forewing(q).map(a => [a[0] + B * 0.8, a[1] + rf * L])), veins: [] },
      ],
      legs: [],
      feel: null,
    },
  };
}
// what is drawn of a kind that weighs M kg, with its length, width and front wing in metres; ok: was that size measured on its own kind?
export function insectAt(s, M) {
  if (s.fam === 'Cicadidae') return { ...cicadaAbove(M), ok: {} };
  const I = insect(s),
    L = I && I.long(M),
    A = L && above(I, L);
  return A && { A, L, W: I.z.W * L, F: I.z.F * L, ok: Object.fromEntries(Object.entries(I.from).map(([k, f]) => [k, !f.lv])) };
}
const flip = P => P.map(q => [q[0], -q[1]]);
// how much room it takes: [left, right, half its height]
export const span = A => {
  const P = [...A.body, ...A.wings.map(w => w.out), ...A.legs, ...(A.feel ? [A.feel] : [])].flat();
  return [Math.min(...P.map(q => q[0])), Math.max(...P.map(q => q[0])), Math.max(...P.map(q => Math.abs(q[1])))];
};
// put it on a sheet with the tip of its head at x, y; small: only the outline
export function lay(g, A, x = 0, y = 0, small = false) {
  const at = P => P.map(q => [q[0] + x, q[1] + y]),
    both = (P, f) => (f(at(P)), f(at(flip(P))));
  for (const l of A.legs) both(l, P => g.path(P, 'ob'));
  if (A.feel) both(A.feel, P => g.path(P, 'ob'));
  const wings = (w, over) => {
      const one = P => (over ? g : g.path(P, 'fi', true)).path(P, 'ob', true);
      if (w.whole) one(at(w.out));
      else both(w.out, one);
      if (!small) for (const v of w.veins) w.whole ? g.path(at(v), 'th') : both(v, P => g.path(P, 'th'));
    },
    trunk = () => {
      A.body.forEach((b, i) => {
        const P = at(b);
        g.path(P, 'fi', true);
        if (!small && !(i === 0 && A.wings.some(w => w.whole))) g.hatch(P, 45, 7);
        g.path(P, 'ob', true);
      });
      for (const e of A.side) both(e, P => g.path(P, 'fi', true).path(P, 'ob', true));
      if (A.seam) g.path(at(A.seam), 'th');
      if (!small)
        for (const r of A.rings) {
          // a ring goes from one side of the part it lies on to the other
          const b = A.body.find(b => b[0][0] < r && b[N][0] > r),
            i = b && b.findIndex(q => q[0] >= r);
          if (b && i > 0)
            g.path(
              at([
                [r, b[i][1]],
                [r, -b[i][1]],
              ]),
              'th',
            );
        }
    };
  for (const w of A.wings) if (!w.whole) wings(w);
  trunk();
  for (const w of A.wings) if (w.whole) wings(w, false);
  return g;
}
// two things on one sheet, U wide and V high together, with px dots between them for words: how much that is in their own units
export const apart = (w, h, m, U, V, px, tall) => {
  const s = tall
    ? Math.min((w - m[0] - m[2]) / U, (h - m[1] - m[3] - px) / V)
    : Math.min((w - m[0] - m[2] - px) / U, (h - m[1] - m[3]) / V);
  return px / s;
};
// its sizes: how long, how wide, and its front wing. y: how far it reaches to the side
export function sizes(g, I, at, y, long) {
  const q = (k, x) => long(x) + (I.ok[k] ? '' : ' ≈'),
    put = z => [z[0] + at[0], z[1] + at[1]],
    out = g.s * (y - I.W / 2) + 13,
    open = I.A.wings.filter(z => z.root).reduce((m, z) => (m && m.tip[1] > z.tip[1] ? m : z), null),
    shut = I.A.wings.find(z => z.whole);
  g.dim(put([0, -I.W / 2]), put([I.L, -I.W / 2]), out, q('L', I.L), '', { flat: 1 });
  if (open) g.dim(put(open.root), put(open.tip), -16, q('F', I.F), '', { at: 0.62 });
  else if (shut) {
    const X = shut.out.map(q => q[0]);
    g.dim(put([Math.min(...X), I.W / 2]), put([Math.max(...X), I.W / 2]), -out, 'wing ' + q('F', I.F), '', { flat: 1 });
  }
  const X = Math.max(I.L, ...(shut ? shut.out.map(q => q[0]) : []));
  if (!open && g.w >= NARROW)
    g.dim(put([X, -I.W / 2]), put([X, I.W / 2]), 14, q('W', I.W), '', { flat: 1, dx: 14 + 4.25 * q('W', I.W).length });
}
