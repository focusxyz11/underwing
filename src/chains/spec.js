import { forms, life } from '../lives.js';
import { light } from '../draw/light.js';
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  ink = (l, a = 0.9) => (l < 390 || l > 710 ? [0, 0, 0, 0] : [...light(l).map(v => 0.12 + 0.88 * v), a]);
// from a value on a structure's axis (and what fills it) to the shape: this is all that draws a picture
export const shape = {
  layers: (x, k, l) => ({
    P: [cl(0.62 - (1.6 - k) * 0.5, 0.24, 0.7), { begonia: 1.3, tetra: 0.3 }[l] || 0.5, 0, 0],
    Q: [{ peacock: 1, morpho: 2, tetra: 3 }[l] || 0, 0, 0, 0],
    tint: ink(l ? forms.layers.l[l].y : 2 * k * x),
  }),
  twist: (x, k, l) => {
    const u = cl(Math.log(x / 0.1) / Math.log(2000));
    return { P: [0.42 - 0.29 * u, 0.34 - 0.15 * u, 1, 0], tint: x < 0.26 ? ink(3.1 * x * 1000) : [0, 0, 0, 0] };
  },
  bumps: (x, k, l) => {
    const S = {
      moth: [
        [0.62, 0.46, 0.2, 0.03],
        [0, 0, 0, 0.05],
      ],
      glasswing: [
        [1.25, 0.16, 0.1, 0.55],
        [1, 0, 0, 0.55],
      ],
      cicada: [
        [1.3, 0.27, 0.23, 0.06],
        [2, 0, 0, 0.08],
      ],
      springtail: [
        [0.4, 0.36, 0.2, 0.05],
        [3, 0, 0, 0],
      ],
      lotus: [
        [0.95, 0.4, 0.17, 0.3],
        [0, 1.25, 0, 0.18],
      ],
      pansy: [
        [1.65, 0.48, 0.07, 0.2],
        [0, 0, 1.2, 0.28],
      ],
      rose: [
        [0.55, 0.47, 0.24, 0.22],
        [0, 0, 1.5, 0.16],
      ],
      taro: [
        [0.8, 0.43, 0.2, 0.12],
        [0, 0.7, 0, 0.1],
      ],
      earleaf: [
        [0.6, 0.5, 0.3, 0.2],
        [0, 0.15, 1.0, 0.2],
      ],
      shark: [
        [1, 1, 1, 0],
        [4, 0, 0, 0],
      ],
    };
    if (S[l]) return { P: S[l][0], Q: S[l][1] };
    const as = forms.bumps.l[l]?.as;
    if (as === 'glare') return { P: S.moth[0], Q: S.moth[1] };
    if (x > 60 || as === 'shark') return { P: S.shark[0], Q: S.shark[1] };
    if (x < 0.27) return { P: S.moth[0], Q: S.moth[1] };
    if (x < 1.2) return { P: S.springtail[0], Q: S.springtail[1] };
    return { P: [0.95, 0.4, 0.17, 0.25], Q: [0, 1, 0, 0.18] };
  },
  hairs: (x, k, l) => {
    const u = cl((Math.log10(x) + 6) / 5);
    return { P: [1.35 - 0.8 * u, 0.17 - 0.105 * u, 0.5, 0.42 - 0.29 * u], Q: [u > 0.72 ? 1 : 0, 0, 0, 0], zoom: 1.25 + 0.75 * u };
  },
  movers: (x, k, l) => ({ P: [(x * Math.PI) / 180, 0.02 + 0.2 * k * (1 - x / 90), 0.055, 0] }),
  cells: (x, k, l) => {
    const u = cl(Math.log(x / 4) / Math.log(3000));
    return { P: [0.62, 1 - 0.4 * u, 1.5 - 1.02 * u, 0] };
  },
  wings: (x, k, l) => {
    const q =
      { maple: 0, mahogany: 0, buddha: 0, monarch: 1, moth: 1, humming: 2, skimmer: 3, hoverfly: 4 }[l] ??
      (x > 1.6 ? 0 : x > 0.7 ? 2 : x > 0.3 ? 1 : 3);
    return { P: [0, 0, 0, 0], Q: [q, 0, 0, 0], zoom: q === 1 ? 1.35 : q === 2 ? 1.35 : 1, cam: q === 1 ? [0.12, 0.95, 7.4] : null };
  },
  branches: (x, k, l) => ({
    P: [2 ** (-1 / x), 0.5, 0, 0],
    Q: [forms.branches.l[l]?.full === 'water' ? 3 : { hopper: 1, oak: 2 }[l] || 0, 0, 0, 0],
    zoom: forms.branches.l[l]?.full === 'water' ? 1.1 : l === 'hopper' ? 1.7 : 1,
    cam: l === 'oak' ? [0.4, 1.0, 7.6] : forms.branches.l[l]?.full === 'water' ? [0.3, 0.1, 7.6] : null,
  }),
  shakers: (x, k, l) => ({
    P: [{ mouse: 0.2, rat: 0.23, dog: 0.34, bear: 0.3 }[l] || 0.3, { mouse: 0.95, rat: 0.8, dog: 0.45, bear: 0.6 }[l] || 0.5, 0, 0],
    Q: [{ mouse: 0, rat: 0.3, dog: 0.6, bear: 1 }[l] || 0, 0, 0, 0],
  }),
  jumpers: (x, k, l) => ({ P: [{ leaproach: 1, stickhopper: 2 }[l] || 0, 0.55, 0.42, { lantern: 1, planthopper: 2 }[l] || 0] }),
  suckers: (x, k, l) => ({
    P: [{ octopus: 0, clingfish: 1, remora: 2, midge: 3, platelimpet: 1 }[l] || 0, 0.5, 0, 0],
    zoom: l === 'midge' ? 1.05 : 1,
  }),
  // P: wall as a share of half the width, how far it is crushed, kind: 0 tubes, 1 a domed wall
  floats: (x, k, l) => ({ P: [2 / x, 0, forms.floats.l[l]?.as === 'dome' ? 1 : 0, 0], zoom: 1 }),
  bricks: (x, k, l) => ({
    P: [0.34, 0.1, 0, { abalone: 0, oyster: 0.45, topshell: 0.8 }[l] || 0],
    zoom: { abalone: 1, oyster: 1.12, topshell: 0.92 }[l] || 1,
  }),
  tubes: (x, k, l) => ({
    P: [1 / x, 0, 0, 0],
    Q: [l === 'bamboo' ? 2 : x > 4 && !['bluecrab', 'locust', 'basket'].includes(l) ? 1 : 0, 0, 0, 0],
  }),
};
export const specimens = Object.entries(forms).flatMap(([k, f]) =>
  Object.entries(f.l).map(([l, a], i) => {
    const s = shape[k](a.x, a.k ?? (f.free ? 0.85 : f.k ? f.k[2] : 0), l);
    if (!s.cam) delete s.cam;
    return { k, l, a, s: { ...s, seed: 3 + i * 7 + k.length } };
  }),
);
