// The outlines of whole bodies, from their own sizes. The working drawing uses these; the picture in ink is made by the same rules.
// lengths of a shark are shares of its whole length: 0 the nose, 1 the end of the tail laid straight
export const SORT = [
  // how far the two halves of the tail stand off, how blunt the nose, how the side fin leans, the stalk, width of the second fin
  { up: 42, lo: 44, nose: 0.6, lean: 36, ped: 0.02, b2: 0.7 },
  { up: 15, lo: 50, nose: 0.64, lean: 40, ped: 0.03, b2: 1.5 },
  { up: 42, lo: 43, nose: 0.86, lean: 38, ped: 0.019, b2: 0.65 },
];
const D = Math.PI / 180,
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  MID = 0.35;
export function shark(q) {
  const S = SORT[q.sort],
    cd = 1 - q.up,
    H = q.dp / 2,
    half = s =>
      s < MID ? H * Math.sin((Math.PI / 2) * cl(s / MID)) ** S.nose : S.ped + (H - S.ped) * (1 - cl((s - MID) / (cd - MID)) ** 1.55) ** 1.0,
    fin = (x, b, h, y, k = 1) => [
      [x, y],
      [x + b * (q.sort === 1 ? 0.98 : 1.02), y + k * h],
      [x + b * 0.86, y + k * h * 0.3],
      [x + b * 1.22, y + k * h * 0.06],
      [x + b, y],
    ],
    N = 40,
    top = Array.from({ length: N + 1 }, (_, i) => {
      const s = (i / N) * cd;
      return [s, half(s)];
    });
  const b2 = q.h2 * S.b2 + 0.004,
    y1 = half(q.d1 + q.b1 / 2),
    y2 = half(q.d2 + b2 / 2),
    U = [cd + q.up * Math.cos(S.up * D), S.ped + q.up * Math.sin(S.up * D)],
    Lo = [cd + q.lo * Math.cos(S.lo * D), -S.ped - q.lo * Math.sin(S.lo * D)],
    u = [Math.cos(S.up * D), Math.sin(S.up * D)],
    // across the upper lobe, down and back
    n = [u[1], -u[0]],
    at = (t, w) => [cd + q.up * t * u[0] + n[0] * w, S.ped + q.up * t * u[1] + n[1] * w],
    w = q.up * (q.sort === 1 ? 0.2 : 0.17);
  const pb = q.sort === 1 ? 0.075 : 0.07,
    py = -half(q.pp + pb / 2) * 0.62,
    lean = (90 - S.lean) * D;
  return {
    S,
    cd,
    half,
    body: [...top, ...top.map(a => [a[0], -a[1]]).reverse()],
    first: fin(q.d1, q.b1, q.h1, y1 * 0.96),
    second: fin(q.d2, b2, q.h2, y2 * 0.96),
    anal: fin(cl(q.d2 + 0.03, 0, cd - 0.05), Math.max(b2 * 0.7, 0.012), Math.max(q.h2 * 0.75, 0.012), -half(q.d2 + 0.04) * 0.95, -1),
    pelvic: fin(q.pv, 0.05, 0.042, -half(q.pv + 0.025) * 0.95, -1),
    side: [
      [q.pp, py],
      [q.pp + q.pc * Math.cos(lean), py - q.pc * Math.sin(lean)],
      [q.pp + pb * 0.95 + q.pc * 0.2, py - q.pc * 0.24],
      [q.pp + pb, py],
    ],
    tail: [
      [cd - 0.01, S.ped],
      U,
      at(0.9, w * 0.45),
      at(0.8, w * 0.42),
      at(0.72, w * 0.66),
      [cd + q.up * 0.3 * u[0] + w * 0.62, S.ped * 0.2 + q.up * 0.1 * u[1]],
      Lo,
      [cd - 0.01, -S.ped],
    ],
    U,
    Lo,
  };
}
// where a fish has its fins above and below, as shares of its length, and how tall for its depth ≈
export const FINS = {
  fish: [
    [0.4, 0.76, 0.55],
    [0.62, 0.9, 0.44],
  ],
  fishBack: [
    [0.7, 0.97, 0.5],
    [0.72, 0.97, 0.5],
  ],
  fishNose: [
    [0.58, 0.92, 0.42],
    [0.56, 0.92, 0.46],
  ],
  fishKnife: [null, [0.16, 1.02, 0.34]],
  fishVolt: [
    [0.74, 0.92, 0.26],
    [0.7, 0.92, 0.42],
  ],
};
/* a fish from the side: half its length is 1 */
export function fish(q) {
  const b = 1 / q.E,
    ped = Math.min(0.42 * b, 0.13),
    eel = q.sort === 2,
    e = cl(0.5 * b * q.head, 0.035, 0.16),
    m = Math.max(0.36, e + 0.17),
    pd = eel ? ped * 0.35 : ped,
    st = t => t * t * (3 - 2 * t),
    half = s =>
      s < e
        ? b * q.head * cl(s / e) ** 0.52
        : s < m
          ? b * q.head + (b - b * q.head) * st((s - e) / (m - e))
          : b + (pd - b) * st(cl((s - m) / (0.97 - m))) ** (eel ? 1.9 : 1.05),
    mouth = (2 * (q.mouth ?? 0.4) - 1) * b,
    mid = s => mouth * 0.82 * (1 - st(cl(s / m))),
    N = 48,
    T = eel && !q.tail ? 0 : Math.min(q.tail ?? 2.4, 7) * ped,
    up = Array.from({ length: N + 1 }, (_, i) => [(2 * i) / N - 1, mid(i / N) + half(i / N)]),
    dn = up.map((a, i) => [a[0], mid(i / N) - half(i / N)]);
  const eyeR = Math.min(q.eyeR ?? 0.39, 0.8) * q.head * b,
    ex = 2 * Math.max(e, 0.04) * 1.02 - 1 + eyeR * 0.35,
    hx = half((ex + 1) / 2),
    cx = mid((ex + 1) / 2);
  const ps = cl(e * 2.5 + 0.03, 0, 0.6),
    tl = Math.min(0.42, Math.max(1.5 * T, 0.16));
  return {
    b,
    half,
    mid,
    body: [...up, ...dn.reverse()],
    eye: [ex, cl((2 * (q.eye ?? 0.55) - 1) * b, cx - hx * 0.62, cx + hx * 0.66), eyeR],
    head: [2 * e - 1, half(e), mid(e)],
    side: [2 * ps - 1, cl((2 * (q.pec ?? 0.27) - 1) * b, mid(ps) - half(ps) * 0.8, mid(ps) + half(ps) * 0.6), (q.pecL ?? 0.18) * 2],
    tail: T
      ? [
          [0.93, pd],
          [0.93 + tl * 0.62, T * 0.86],
          [0.93 + tl, T],
          [0.93 + tl * 0.64, 0],
          [0.93 + tl, -T],
          [0.93 + tl * 0.62, -T * 0.86],
          [0.93, -pd],
        ]
      : [],
    T,
    fins: FINS[q.fins || 'fish'].map((f, k) => {
      if (!f) return null;
      const n = 24,
        at = i => f[0] + (f[1] - f[0]) * (i / n),
        z = k ? -1 : 1,
        // the edge of the body, then the edge of the fin above it
        A = Array.from({ length: n + 1 }, (_, i) => [2 * at(i) - 1, mid(cl(at(i))) + z * half(cl(at(i)))]);
      return [
        ...A,
        ...A.map((a, i) => [a[0], a[1] + z * f[2] * b * st(cl((at(i) - f[0]) / 0.05)) * st(cl((f[1] - at(i)) / 0.12))]).reverse(),
      ];
    }),
  };
}
/* open wings from above: x out from the root, y forward. Each kind: how the wing points, and how wide it is along its length */
const FORE = [
    { a: 26, w: t => t ** 0.46 * (1 - t ** 4.2) ** 0.62, e: t => 0.13 * Math.sin(Math.PI * t) - 0.24 * t ** 6 },
    { a: 13, w: t => 1.06 * t ** 0.5 * (1 - t ** 2.6) ** 0.85, e: t => 0.12 * Math.sin(Math.PI * t) },
    { a: 7, w: t => (4 * t ** 0.8 * (1 - t ** 0.8)) ** 0.5, e: t => 0.32 * Math.sin(Math.PI * t) ** 0.8 },
  ],
  HIND = [
    { a: -34, w: t => (4 * t ** 0.85 * (1 - t ** 0.85)) ** 0.46, e: t => 0.46 * Math.sin(Math.PI * t) ** 0.7 },
    { a: -27, w: t => (4 * t ** 0.8 * (1 - t ** 0.8)) ** 0.55, e: t => 0.36 * Math.sin(Math.PI * t) ** 0.8 },
    { a: -24, w: t => (4 * t ** 0.8 * (1 - t ** 0.8)) ** 0.5, e: t => 0.4 * Math.sin(Math.PI * t) ** 0.8 },
  ];
const wing = (Z, L, W, n = 36) => {
  const c = Math.cos(Z.a * D),
    s = Math.sin(Z.a * D),
    A = [],
    B = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      y = W * Z.e(t);
    A.push([t * L, y]);
    B.push([t * L, y - W * Z.w(t)]);
  }
  return [...A, ...B.reverse()].map(p => [p[0] * c - p[1] * s, p[0] * s + p[1] * c]);
};
export const forewing = q => wing(FORE[q.sort], q.F, q.f),
  hindwing = q => wing(HIND[q.sort], q.H, q.h),
  // where along the body the two wings are rooted, as a share of its length, forward of the middle
  ROOT = [
    [0.2, 0.08],
    [0.22, 0.12],
    [0.2, 0.08],
  ],
  ANGLE = [FORE.map(a => a.a), HIND.map(a => a.a)];
/* insects: a wing from its root to its tip, t from 0 to 1. w: how wide it is there, for its greatest width; e: how far its front edge lies
   behind the straight line from root to tip. In order: a bee's front and hind wing, a fly's, a dragonfly's front and hind wing.
   The ink reads the same rows (src/draw/insects.js). veins: from [t, c] to [t, c], c from the front edge to the hind one */
export const WINGS = [
  { m: 1.47, p: 0.7, q: 4, r: 0.5, c: [1, 0], b: 0.06, tip: 0.4, n: 5 },
  { m: 1.51, p: 0.45, q: 2.6, r: 0.6, c: [1, 0], b: 0.05, tip: 0.4, n: 5 },
  { m: 1.35, p: 0.38, q: 3.2, r: 0.55, c: [1, 0], b: 0.17, tip: 0.4, n: 5 },
  { m: 1.23, p: 0.3, q: 7, r: 0.5, c: [0.8, 0.2], b: 0.05, tip: 0.55, n: 9 },
  { m: 1.46, p: 0.22, q: 4.5, r: 0.5, c: [1, -0.38], b: 0.04, tip: 0.55, n: 9 },
];
const net = '0,.05,.5,.03 0,.12,.93,.1 0,.24,.96,.26 .5,0,.5,.24 .04,.36,.9,.58 .1,.2,.2,.62 .06,.5,.62,.96';
export const VEINS = [
  '0,.1,.6,.05 0,.18,.42,.16 .42,.16,.52,.1 .42,.16,.5,.5 0,.42,.5,.5 .5,.5,.84,.52 .57,.08,.7,.26 .7,.26,.95,.1 .61,.18,.63,.5 .72,.27,.76,.51 .86,.18,.84,.52 0,.5,.34,.84 .4,.48,.44,.8 .44,.8,.7,.72 .7,.72,.68,.51 .34,.84,.44,.8',
  '0,.12,.55,.05 0,.3,.4,.32 .4,.32,.9,.35 .36,.1,.4,.32 0,.45,.45,.75 .4,.32,.45,.75',
  '0,.12,.4,.02 .08,.14,.6,.03 .16,.17,.82,.04 .18,.22,.97,.34 .1,.36,.74,.52 .74,.52,.86,.3 .1,.4,.62,.96 .44,.27,.45,.45 .63,.49,.57,.88 0,.6,.34,.95 .2,.08,.2,.4',
  net,
  net,
].map(s => s.split(' ').map(q => q.split(',').map(Number)));
const wide = (k, t) => k.m * t ** k.p * Math.max(0, 1 - t ** k.q) ** k.r * (k.c[0] + k.c[1] * t),
  edge = (k, t) => k.tip * (1 - Math.max(0, 1 - t ** k.n) ** 0.5) - k.b * Math.sin(Math.PI * t);
// one wing, L long and W wide: [out from the root, back from the line to its tip]
export const insectWing = (i, L, W, n = 40) => {
  const k = WINGS[i],
    at = (t, c) => [t * L, W * (edge(k, t) + c * wide(k, t))],
    T = Array.from({ length: n + 1 }, (_, j) => (1 - Math.cos((j / n) * Math.PI)) / 2);
  return { out: [...T.map(t => at(t, 0)), ...T.map(t => at(t, 1)).reverse()], veins: VEINS[i].map(v => [at(v[0], v[1]), at(v[2], v[3])]) };
};
