// Where the eye, the ear, the heart and the legs of a drawn animal lie on the paper: from the same numbers as its drawing, for each sort of body.
// A body without a row here is drawn all the same; its parts just cannot be touched on paper.
import { K } from './sem.js';
import { standsAt } from './birds.js';
const frac = x => x - Math.floor(x);
// each gives points in the drawing's own space: x to the tail, y up, z to the side that we see
// the eye on each kind of head (face in src/draw/beasts.js): towards the nose, up, to the side, in shares of the head
export const EYE = [
    [0.4, 0.18, 0.76],
    [0.29, 0.24, 0.53],
    [0.76, 0.15, 0.53],
    [0.86, 0.05, 0.34],
    [0.62, 0.16, 0.72],
    [0.42, 0.22, 0.74],
    [0.42, 0.22, 0.64],
    [0.58, 0.16, 0.54],
    [0.36, 0.26, 0.65],
    [0.36, 0.58, 0.66],
  ],
  // the tip of its nose: towards the nose with no snout, how much of the snout is added to that, up
  NOSE = [
    [0.85, 1, -0.24],
    [1.06, 0.7, -0.1],
    [0.76, 1, -0.06],
    [0.97, 0.62, -0.22],
    [0.98, 1, -0.19],
    [0.9, 1, -0.13],
    [0.89, 1, -0.13],
    [1.02, 0.8, -0.14],
    [0.96, 0.38, -0.18],
    [1.16, 0.19, 0.12],
  ],
  // how far that head is bent down
  BENT = [0, 0.46, 0, 0, 0, 0.1, 0.1, 0.14, 0.3, 0.3];
const PARTS = {
  // the numbers mean the same as in K.walk (src/draw/beasts.js)
  walk({ P, Q, X, Y }) {
    const [a, b, g, w] = P,
      [n, na, r, s] = Q,
      e = Math.abs(X[0]),
      ape = w >= 6.5,
      hang = !ape && w >= 5.5,
      fm = w >= 5.5 ? 3 : Math.floor(w),
      pt = fm === 2 ? -0.92 : fm === 3 ? (ape ? -0.5 : -0.2) : fm === 1 ? -0.06 : 0,
      up = [-Math.sin(pt), Math.cos(pt)],
      fw = [-Math.cos(pt), -Math.sin(pt)],
      on = (f, u) => [fw[0] * f + up[0] * u, fw[1] * f + up[1] * u],
      nb = on(0.8 * a, 0.22 * b),
      hc = [nb[0] - Math.cos(na) * (n + r * 0.55), nb[1] + Math.sin(na) * (n + r * 0.55)],
      gy = fm === 5 ? -1.05 * b : fm === 4 ? -0.95 * b : -(0.5 * b + g) - (fm === 2 ? 0.62 * a : 0);
    const [marks, mx, my] = Y,
      put = (x, y, z) => [x - mx, hang ? my - y : y - my, z],
      hd = marks % 10,
      [c, k] = [Math.cos(BENT[hd]), Math.sin(BENT[hd])],
      face = ([f, u, z]) => put(hc[0] - (c * f + k * u) * r, hc[1] + (c * u - k * f) * r, z * r),
      z = b * 0.8,
      sh = on(0.6 * a, -0.3 * b),
      hp = on(-0.56 * a, -0.14 * b),
      up1 = fm === 3 && X[0] > 0;
    return {
      eye: face(EYE[hd]),
      nose: face([NOSE[hd][0] + (NOSE[hd][1] * s) / r, NOSE[hd][2], 0.05]),
      ear:
        e > 0.05 * r
          ? put(hc[0] + (up1 ? 0.22 : 0.34) * r, hc[1] + (up1 ? 0.1 * r + 0.3 * e : 0.62 * r + 0.42 * e), 0.6 * r)
          : put(hc[0] + 0.45 * r, hc[1] + 0.1 * r, 0.75 * r),
      brain: face([-0.05, 0.72, 0.35]),
      heart: put(...on(0.5 * a, -0.3 * b), z),
      lungs: put(...on(0.3 * a, 0.25 * b), z),
      fire: put(...on(-0.3 * a, -0.1 * b), z),
      blood: put(...on(-0.05 * a, 0.15 * b), z),
      leg:
        fm === 2
          ? put(hp[0] - 0.31 * b + 0.1 * g, (hp[1] + gy) / 2 - 0.05 * g, 0.9 * z)
          : fm === 5
            ? put(-0.42 * a, -0.9 * b, z)
            : put(sh[0] + 0.04 * g, sh[1] + (gy - sh[1]) * (fm === 1 ? 0.93 : 0.36), 0.52 * z),
      hip: put(hp[0] - 0.05 * a, hp[1] + 0.1 * b, z),
      ground: put(0, gy, 0),
    };
  },
  birdAir({ P, Q, X }) {
    const [b, ph] = P,
      a = 2 * b,
      rh = frac(X[1]) * b,
      u = [-Math.cos(ph), Math.sin(ph)],
      v = [Math.sin(ph), Math.cos(ph)],
      on = (f, w) => [u[0] * f + v[0] * w, u[1] * f + v[1] * w],
      unit = (x, y) => [x / Math.hypot(x, y), y / Math.hypot(x, y)],
      mix = (p, q, t) => p.map((c, i) => c + (q[i] - c) * t),
      nb = on(0.72 * a, 0.12 * b),
      nd = unit(...mix(u, [-0.18, 1], Math.min(0.95, Math.max(0.25, X[0] * 0.55)))),
      hc = [0, 1].map(i => nb[i] + nd[i] * (X[0] * b + rh * 0.75)),
      wd = unit(...mix([-u[0], -u[1]], [1, -0.1], 0.3)),
      sh = on(0.58 * a, 0.16 * b),
      gy = standsAt(b, ph, Q[0]),
      put = (x, y, z) => [x - X[2], y - X[3], z];
    return {
      eye: put(hc[0] - 0.42 * rh, hc[1] + 0.14 * rh, 0.88 * rh),
      ear: put(hc[0] + 0.3 * rh, hc[1], 0.85 * rh),
      brain: put(hc[0], hc[1] + 0.8 * rh, 0.4 * rh),
      heart: put(...on(0.55 * a, -0.4 * b), 0.8 * b),
      lungs: put(...on(0.4 * a, 0), 0.9 * b),
      fire: put(...on(-0.38 * a, -0.25 * b), 0.8 * b),
      wing: put(sh[0] + wd[0] * Q[1] * 0.42, sh[1] + wd[1] * Q[1] * 0.42, b),
      leg: put(-0.08 * b, (gy - 0.52 * b) / 2, 0.34 * b),
      hip: put(-0.05 * b, -0.4 * b, 0.8 * b),
      ground: put(0, gy, 0),
    };
  },
  whale({ P: [a, b, , f] }) {
    const put = (x, y, z) => [(x - 0.1) * a, y * b + 0.22 * b + 0.4 * Math.max(0, f - b), z * b];
    return {
      eye: put(-0.7, -0.02, 0.8),
      ear: put(-0.56, 0, 0.95),
      brain: put(-0.6, 0.6, 0.6),
      heart: put(-0.34, -0.45, 0.85),
      lungs: put(-0.2, 0.15, 0.95),
      fire: put(0.1, -0.05, 0.9),
      blood: put(0.35, 0.05, 0.75),
    };
  },
  person({ P: [H] }) {
    const put = (x, y, z) => [x * H, (y - 0.5) * H, z * H];
    return {
      eye: put(-0.055, 0.942, 0.03),
      nose: put(-0.082, 0.915, 0),
      ear: put(-0.004, 0.935, 0.055),
      brain: put(-0.012, 0.99, 0.02),
      heart: put(-0.06, 0.745, 0.03),
      lungs: put(-0.04, 0.775, 0.06),
      fire: put(-0.05, 0.62, 0.04),
      blood: put(-0.035, 0.4, 0.07),
      leg: put(-0.03, 0.3, 0.06),
      hip: put(0.006, 0.52, 0.1),
      ground: put(0, 0, 0),
    };
  },
  bat({ P: [a, b, H, C], Q }) {
    const r = 0.62 * b,
      h = [-1.12 * a - 0.45 * b, 0.22 * b];
    return {
      eye: [h[0] - 0.55 * r, h[1] + 0.32 * r, 0.55 * r],
      nose: [h[0] - 1.05 * r - Q[1], h[1] - 0.1 * r, 0],
      ear: [h[0] + 0.15 * r, h[1] + 0.9 * r, 0.75 * r],
      brain: [h[0] + 0.1 * r, h[1] + 0.95 * r, 0],
      heart: [-0.4 * a, b, 0.1 * b],
      lungs: [-0.2 * a, b, -0.4 * b],
      fire: [0.35 * a, 0.95 * b, 0],
      wing: [0.15 * C, 0.2 * b, 0.62 * H],
      leg: [1.05 * a, 0, 0.5 * b],
    };
  },
};
// where a point of the drawing's own space lies on a square picture: from 0 to 1, from its upper left corner. The same eye as in press.js
export function project(f) {
  const s = f.s,
    c = s.cam || K[f.k].cam,
    [sx, cx, sy, cy] = [Math.sin(c[0]), Math.cos(c[0]), Math.sin(c[1]), Math.cos(c[1])],
    F = [-cy * sx, -sy, -cy * cx],
    n = Math.hypot(F[2], F[0]),
    R = [-F[2] / n, 0, F[0] / n],
    U = [R[1] * F[2] - R[2] * F[1], R[2] * F[0] - R[0] * F[2], R[0] * F[1] - R[1] * F[0]],
    dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    k = 2.6 * (s.zoom || 1);
  return {
    ground: PARTS[f.k]?.(s).ground?.[1],
    of: p => {
      const d = dot(p, F) + c[2];
      return [0.5 + (dot(p, R) / d) * k * 0.5, 0.5 - (dot(p, U) / d) * k * 0.5];
    },
  };
}
export function where(f) {
  const at = f?.s && PARTS[f.k]?.(f.s);
  if (!at) return null;
  const { of } = project(f);
  return Object.fromEntries(Object.entries(at).map(([o, p]) => [o, of(p)]));
}
