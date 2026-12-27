// which picture shows a step, worked out from that step's own number
import { shape } from '../chains/spec.js';
import { light } from './light.js';
import { forms } from '../lives.js';
import { bodyOf } from '../bodies.js';
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  lg = (v, a, b) => cl(Math.log(v / a) / Math.log(b / a)),
  R = Math.PI / 180,
  ink = l => (l < 390 || l > 710 ? [0.25, 0.25, 0.25, 1] : [...light(l).map(v => 0.1 + 0.9 * v), 0.95]),
  Q4 = [0, 0, 0, 0];
const surf = (k, x, kk, l) => {
  const s = shape[k](x, kk, l);
  if (!s.cam) delete s.cam;
  return { k, s };
};
const PLAIN = ['wings', 1, 1.35, [0.12, 0.95, 7.4]];
// c = the chain, i = which step, v = its numbers, p = its handles
export function frame(c, i, v, p) {
  const n = c.d[i][0],
    k = c.k0,
    l = c.l0,
    x = v[i],
    S = (s, o = {}) => ({ k: s, s: { P: Q4, Q: Q4, seed: 4, ...o } });
  switch (n) {
    case 'self': {
      if (k === 'layers') {
        const f = forms.layers.l[l].k ?? 1.5;
        const q = surf('layers', 150, l === 'morpho' ? 1.5 : cl(p.n ?? f, 1.1, 1.8), l);
        const rl = c.real && c.real[2] !== undefined ? c.real[1] : null;
        if (rl && !c.at0) {
          const p0 = Object.fromEntries(c.k.map(q => [q.id, q.s]));
          c.at0 = c.f(c.x[2], p0)[2];
        }
        q.s.tint = ink(v[2] * (rl ? rl / c.at0 : 1));
        if (l === 'morpho') q.s.P = [cl(((0.5 * p.skin) / 65) * (203 / (p.skin + v[0])) * 1.25, 0.2, 1.6), 0.5, 0, 0];
        return q;
      }
      if (k === 'twist') {
        const q = surf('twist', v[0], 1.55);
        return q;
      }
      if (k === 'bumps') {
        const q = surf('bumps', v[0], 0, l);
        if (l === 'shark') return q;
        if (!p.d) q.s.zoom = (q.s.zoom || 1) * cl(v[0] / c.x[2], 0.5, 2.4);
        if (p.d) {
          const r = cl(p.d / v[0] / 0.29, 0.4, 1.55);
          q.s = { ...q.s, P: [q.s.P[0], Math.min(0.5, q.s.P[1] * (0.6 + 0.4 * r)), Math.min(0.46, q.s.P[2] * r), q.s.P[3]] };
        }
        return q;
      }
      if (k === 'hairs') return surf('hairs', l === 'gecko' ? 0.05 * cl(p.den / 14400, 0.02, 2) : v[0], 0, l);
      if (k === 'movers') return surf('movers', p.ph || 0, cl(((95 - v[0]) / 75) * cl(2 / p.t, 0.4, 2)), l);
      if (k === 'cells') return surf('cells', v[0], 0, l);
      if (k === 'wings') return surf('wings', v[0], 0, l);
      if (k === 'branches') return l === 'oak' ? surf('branches', 2.25, 0, l) : surf('branches', v[0], 0, l);
      return l === 'bamboo' ? S('tubes', { P: [cl((2 * p.w) / p.D, 0.08, 0.9), 0, 0, 0], Q: [2, 0, 0, 0] }) : surf('tubes', v[0], 0, l);
    }
    case 'wave':
      return S('wave', {
        P: [cl((x < 20 ? x * 1000 : x) / 2600, 0.06, 0.6), cl((x < 20 ? x * 1000 : x) / 2 / 1500, 0.05, 0.5), 0, 0],
        tint: ink(x < 20 ? x * 1000 : x),
      });
    case 'shine': {
      const L = x < 20 ? x * 1000 : x,
        q = forms[k]?.l[l]?.skin || (c.j && c.j.includes('twist') ? ['bumps', 3, 0.8] : PLAIN);
      return S(q[0], {
        ...(q[0] === 'bumps' ? shape.bumps(q[1] === 0 ? 22 : 0.4) : { Q: [q[1], 0, 0, 0] }),
        zoom: q[2],
        cam: q[3],
        tint: ink(L),
      });
    }
    case 'dark': {
      const g = 0.9 - (0.62 * x) / 100;
      return S('bumps', { P: [0.62, 0.46, 0.2, 0.03], cam: [0.3, 0.3, 9], zoom: 0.62, tint: [g, g, g * 0.98, 1] });
    }
    case 'touch':
      return S('foot', { P: [9, 0.17, Math.sqrt((x / 100 / Math.PI) * 0.866), 0] });
    case 'foot':
      return S('foot', { P: [cl(x / 4.4, 0.04, 0.97), 0.085, 0.17, 0] });
    case 'drop':
      return S('drop', { P: [cl(x, 10, 179) * R, 0.36, 0, 0] });
    case 'slow':
      return S('flow', { P: [cl(0.08 + 0.62 * lg(x, 1, 90), 0.05, 0.8), 0.55, 0, 0] });
    case 'ribs':
      return S('bumps', { P: [1, 1, 1, 0], Q: [4, 0, 0, 0], zoom: cl(1.5 * Math.pow(x / 16, 0.4), 0.7, 2.4), cam: [0.15, 0.5, 8] });
    case 'calm':
      return S('flow', { P: [0.3, cl(1.2 - (1.1 * x) / 9.9, 0.05, 1.5), 1, 0] });
    case 'tips': {
      const N = c.l0 === 'gecko' ? p.den : v[1];
      const m = 10 ** ((Math.log10(Math.max(1, N) * 1e6) - 13.8) / 0.699);
      const q = surf('hairs', cl(m, 1e-6, 0.1), 0, l);
      q.s.cam = [0.3, 1.1, 9.4];
      return q;
    }
    case 'near': {
      const q = surf('hairs', v[0], 0, l);
      q.s.zoom *= 1.75;
      q.s.cam = [0.2, 0.8, 10];
      return q;
    }
    case 'pulled': {
      const q = surf('hairs', 0.03, 0, 'x');
      q.s = { ...q.s, P: [q.s.P[0], q.s.P[1], 0.25 + 1.15 * lg(Math.max(x, 0.1), 0.1, 60), q.s.P[3]], cam: [0.1, 0.22, 10.5] };
      return q;
    }
    case 'ball':
      return S('ball', { P: [cl(0.62 * Math.cbrt(x / 1), 0.14, 2.3), 0, 0, 0] });
    case 'dew':
      return S('dew', { P: [cl(x / 100), 0, 0, 0] });
    case 'section':
      return S('section', { P: [cl(c.j ? x / 15 : 1 - (x / 10.5) * 0.85), 0, 0, 0] });
    case 'curl': {
      const r = c.j === 'movers+wings' ? (x * R) / 15 : x;
      return S('movers', { P: [(p.ph || 0) * R, cl(r * 4.6, 0.015, 0.5), 0.055, 0], zoom: 0.86 });
    }
    case 'open':
      return S('scales', { P: [cl(x, 0, 130) * R, 0, 0, 0], zoom: 1.35, cam: [0.5, 0.62, 9.6] });
    case 'ribbon':
      return S('ribbon', { P: [x * R, 0, 0, 0] });
    case 'charged':
      return S('cells', {
        ...shape.cells(cl(c.j || i === 0 ? v[0] : v[0], 4, 12000)),
        Q: [cl(0.25 + 0.75 * lg(Math.max(1, i ? x : p.v * x), 1, 900)), 0, 0, 0],
        cam: [-0.75, 0.5, 12.4],
      });
    case 'field':
      return S('field', {
        P: [Math.round(6 + 34 * lg(Math.max(0.001, x), 0.001, 60)), 0.6 + 0.8 * lg(Math.max(0.001, x), 0.001, 60), 0, 0],
      });
    case 'lamps': {
      const m = [4, 9, 16, 36, 100, 225, 400, 900].find(q => q >= x) || 900;
      return S('lamps', { P: [Math.min(x, m), m, 0, 0], tint: [1, 0.82, 0.5, 0.85] });
    }
    case 'blade':
      return S('fold', {
        P: [0.08, cl(Math.sqrt((p.S || 5.3) / 5.3), 0.5, 1.45), cl(c.j ? Math.sqrt(x / 2.09) : Math.cbrt(v[0] / 130), 0.4, 1.9), 0],
        cam: [0, 0.95, 9.2],
        zoom: 1.35,
      });
    case 'fold':
      return S('fold', { P: [cl(v[1], 0, 89) * R, cl(Math.sqrt(p.S / 5.3), 0.5, 1.4), 0, 0], zoom: 1.3 });
    case 'fall':
      return S('fall', { P: [cl(0.5 + 0.85 * x, 0.45, 4), 0, 0, 0] });
    case 'land':
      return S('land', { P: [cl(x / 110, 0.02, 1.05), 0, 0, 0] });
    case 'thin':
    case 'thick': {
      const a = v[1] / p.w,
        b = v[2] / p.w;
      return S('fork', {
        P: [0.95, cl(0.95 * (n === 'thin' ? a : b), 0.08, 0.95), cl(0.95 * (n === 'thin' ? b : a), 0.08, 0.95), 0],
        cam: [n === 'thin' ? 0.2 : -0.2, 0.12, 8.4],
      });
    }
    case 'even':
      return S('fork', { P: [0.95, 0.95 * 0.7937, 0.95 * 0.7937, 0] });
    case 'fork':
      return S('fork', { P: [0.95, (0.95 * x) / 100, (0.95 * x) / 100, 0] });
    case 'twig':
      return S('branches', { P: [2 ** (-1 / v[0]), 0.5, 0, 0], zoom: 0.95 });
    case 'speed':
      return S('flow', { P: [cl(0.62 - 0.55 * cl(x / 100, 0, 1.6), 0.06, 0.7), 0.02, 0, 0] });
    case 'wide':
      return S('tubes', {
        P: [1 / v[0], 0, 0, 0],
        Q: [v[0] > 4 ? 1 : 0, 0, 0, 0],
        cam: [0.4, 1.42, cl(12.6 - 3.4 * Math.min(1, x / 60), 8.6, 13)],
      });
    case 'weigh':
      return S('ball', { P: [cl(1.7 * Math.cbrt(x / 100), 0.3, 2.2), 0, 0, 0] });
    case 'fibres':
      return S('twist', { P: [0, cl(0.44 - (0.2 * v[0]) / 95, 0.2, 0.44), 1, 0], cam: [0.5, 0.5, 8] });
    case 'wall':
      return S('tubes', {
        P: [cl((2 * p.w) / p.D, 0.06, 0.95), 0, 0, 0],
        Q: [2, 0, 0, 0],
        cam: [0.4, 1.2, cl(((9.8 * 80) / p.D) * 0.35 + 6.3, 7.4, 13)],
      });
    case 'pole': {
      if (c.j) return S('pole', { P: [cl(x * 0.55, 0.02, 1), 0.4, 0.4, 0] });
      return S('pole', {
        P: [cl(lg(Math.max(0.2, x), 0.2, 3000) * 0.95, 0.02, 1), cl((0.62 * p.D) / 80, 0.3, 1.1), cl((2 * p.w) / p.D, 0.08, 0.95), 0],
      });
    }
    case 'stackg':
      return S('layers', { P: [0.5, 0.5, 0, cl(x / 172, 0.6, 1.5)], tint: ink(v[3]) });
    case 'turns': {
      const q = surf('twist', x / 1000, 1.55);
      q.s.P = [q.s.P[0], q.s.P[1] * cl(x / 155, 0.7, 1.4), q.s.P[2], 0];
      return q;
    }
    case 'film':
      return S('plates', { P: [Math.round(5 + 30 * lg(Math.max(1, x), 1, 1000)), cl(0.15 + 0.85 * lg(Math.max(1, x), 1, 1000)), 0, 0] });
    case 'squash': {
      const s = cl(1 - (isNaN(x) ? 60 : x) / 100, 0.35, 1);
      return S('layers', { P: [0.62, 0.5, 0, s], cam: [0.62, 0.3, 8.4] });
    }
    case 'spread': {
      const q = surf('bumps', 22, 0, 'lotus'),
        r = 22.6 / x;
      q.s.P = [0.95 * r, 0.4 * r, cl(((0.17 * (p.d || 6.55)) / 6.55) * r, 0.05, 0.45), 0.2];
      return q;
    }
    case 'narrow': {
      const w = c.j === 'movers+branches' ? cl(x / 100, 0.05, 1) : cl((p.r / 0.1) * 0.5, 0.12, 1.2);
      return S('fork', { P: [0.95 * w, 0.75 * w, 0.75 * w, 0] });
    }
    case 'spark':
      return S('field', { P: [Math.round(5 + 30 * lg(Math.max(0.01, x), 0.01, 60)), 0.6 + 0.8 * lg(Math.max(0.01, x), 0.01, 60), 0, 0] });
    case 'peel':
      return S('foot', { P: [x >= 99.9 ? 9 : cl(x / 100, 0.02, 1), 0.1, 0.3, 1] });
    case 'flowing':
      return c.j === 'cells+branches'
        ? S('flow', { P: [0.05, 0.02, 0, cl(16 * Math.pow(Math.max(x, 0.01) / 0.3, -0.6), 0.6, 30)] })
        : S('layers', { P: [0.5, 0.4, 0, 0], Q: [2, cl(x / 100, 0.001, 1), 0, 0], zoom: 0.95, cam: [0.35, 0.3, 9] });
    case 'soak':
      return S('layers', { P: [0.5, 0.4, 0, 0], Q: [2, cl(v[0] / 100, 0.001, 1), 0, 0], zoom: 1.35, cam: [0.75, 0.42, 8.2] });
    case 'hollow': {
      const q = c.j === 'hairs+tubes' ? p.x : x;
      return S('tubes', { P: [1 / q, 0, 0, 0], Q: [q > 4 ? 1 : 0, 0, 0, 0] });
    }
  }
  throw new Error('no picture for ' + n);
}
/* pictures for the dives through sizes */
export const FLAT = new Set([
  'wave',
  'touch',
  'foot',
  'slow',
  'calm',
  'field',
  'spark',
  'lamps',
  'land',
  'speed',
  'film',
  'peel',
  'lobe',
  'reach',
  'clock',
  'stream',
]);
const WIN = { peacock: 3, tetra: 2, begonia: 1, morpho: 0, glasswing: 0, cicada: 0, longhorn: 2 };
// where a life has a measured body, every step that shows it whole shows that one
const WHOLE = { layers: ['wing'], bumps: ['wing', 'glint', 'body'] };
export function dive(c, i, v, p) {
  const f = step(c, i, v, p),
    b = WHOLE[c.k0]?.includes(c.d[i][0]) && bodyOf(c.k0 + '/' + c.l0);
  return b ? b.frame(undefined, { tint: f.s.tint, zoom: (f.s.zoom || 1) * 1.1 }) : f;
}
function step(c, i, v, p) {
  const n = c.d[i][0],
    k = c.k0,
    l = c.l0,
    x = v[i],
    S = (s, o = {}) => ({ k: s, s: { P: Q4, Q: Q4, seed: 4, ...o } }),
    lam = k === 'layers' || (k === 'twist' && !('c' in p)) ? v[2] : 0;
  // the creature's own colour: what the rule says, moved to what was measured at the start
  const real = k === 'layers' && c.real.find(r => r[0] === 2 && r[2]),
    anch = k === 'layers' && l ? (typeof real?.[2] === 'number' ? real[2] : forms.layers.l[l].y) : 0;
  if (anch && !c.at0) c.at0 = c.f(Object.fromEntries(c.k.map(q => [q.id, q.s])))[2];
  const own = lam ? ink(lam * (anch ? anch / c.at0 : 1)) : Q4;
  // the steps that show the whole living thing, where it has a drawing of its own
  const its = forms[k]?.l[l],
    all = {
      layers: ['wing'],
      bumps: ['wing', 'glint', 'body'],
      suckers: its?.arm ? [] : ['arm'],
      tubes: its?.fill ? ['bonew'] : [],
      branches: ['pump'],
      floats: ['afloat'],
      jumpers: ['self', ...(its?.as === 'frog' ? ['whipg'] : [])],
    }[k];
  if (its?.body && all?.includes(n)) {
    const [q, ...P] = its.body,
      z = {
        wing: [p.sp, 'sp'],
        glint: [100 / p.far],
        body: [p.L, 'L'],
        arm: [p.M, 'M', 0.12],
        bonew: [v[2], 0, 0.5],
        pump: [1],
        afloat: [1],
        self: [p.m, 'm', 0.12],
        whipg: [1],
      }[n],
      z0 = z[1] ? c.k.find(a => a.id === z[1])?.s : n === 'bonew' ? 47 : 1,
      g = n === 'glint' ? cl(0.12 + 1.1 * Math.sqrt(cl((v[2] / 100) * 400, 0, 1)), 0.12, 1.2) : 0;
    return S(q, {
      P: [...P, 0, 0, 0, 0].slice(0, 4),
      cam: n === 'whipg' ? [-1.25, 0.16, 9.8] : undefined,
      zoom: (n === 'body' ? 0.96 : 1.12) * (z[0] && z0 ? cl(Math.pow(z[0] / z0, z[2] || 0.35), 0.4, 1.5) : 1),
      tint: k === 'layers' ? own : k === 'bumps' && n !== 'body' ? (n === 'glint' ? [g, g, g * 0.97, 1] : [0.8, 0.86, 0.9, 0.9]) : Q4,
    });
  }
  switch (n) {
    case 'self': {
      let q;
      if (k === 'layers') {
        const w = c.soaked ? c.soaked(p) : p;
        q = surf('layers', 150, 1 + 0.8 * w.f, l);
        q.s.tint = c.stopAt != null ? Q4 : own;
        q.s.P = [cl(w.f * (l === 'morpho' ? 1.4 : 1), 0.12, 0.9), q.s.P[1], 0, cl(w.d / c.k.find(a => a.id === 'd').s, 0.5, 1.8)];
      } else if (k === 'twist') q = surf('twist', v[1] / 1000, 1.55);
      else if (k === 'bumps') {
        q = surf('bumps', p.s, 0, l);
        if (p.d) {
          const r = cl(p.d / p.s / 0.29, 0.4, 1.55);
          q.s.P = [q.s.P[0], Math.min(0.5, q.s.P[1] * (0.6 + 0.4 * r)), Math.min(0.46, q.s.P[2] * r), q.s.P[3]];
        } else {
          const h0 = c.k.find(a => a.id === 'h').s;
          q.s.P = [q.s.P[0] * cl(p.h / h0, 0.08, 2.2), ...q.s.P.slice(1)];
          q.s.zoom = (q.s.zoom || 1) * cl(p.s / c.k.find(a => a.id === 's').s, 0.5, 2.4);
        }
      } else if (k === 'hairs') q = surf('hairs', cl(10 ** ((Math.log10(p.N * 1e6) - 13.8) / 0.699), 1e-6, 0.1), 0, l);
      else if (k === 'shakers') {
        q = surf('shakers', p.f, 0, l);
        q.s.P = [
          cl((0.3 * Math.pow(x / 1.5, 0.8) * 1.7) / p.R0, 0.03, 0.75),
          cl(0.18 + 0.2 * Math.log10(Math.max(1, v[2])), 0.05, 1.1),
          0,
          0,
        ];
        q.s.zoom = cl(Math.pow(1.7 / p.R0, 0.3), 0.6, 1.7);
      } else if (k === 'wings') {
        q = surf('wings', p.q, 0, l);
        q.s.zoom = (q.s.zoom || 1) * cl(Math.pow(p.q / c.k.find(a => a.id === 'q').s, -0.18), 0.6, 1.5);
      } else if (k === 'branches') {
        q = surf('branches', p.n, 0, l);
        if (l === 'oak') q.s.zoom = (q.s.zoom || 1) * cl(1.3 - 0.05 * p.N, 0.7, 1.3);
      } else if (k === 'floats') {
        q = surf('floats', v[0], 0, l);
        q.s.P = [cl(2 / v[0], 0.01, 0.6), 0, q.s.P[2], 0];
        q.s.zoom = cl(Math.pow(p.d / c.k.find(a => a.id === 'd').s, 0.2), 0.75, 1.3);
      } else if (k === 'jumpers')
        return S('jumpers', {
          P: [
            { leaproach: 1, stickhopper: 2 }[l] || 0,
            cl(0.15 + 0.75 * lg(x, 0.6, 8)),
            cl(0.15 + 0.55 * lg(x, 0.6, 8)),
            { lantern: 1, planthopper: 2 }[l] || 0,
          ],
        });
      else if (its?.as === 'glue')
        return S('glued', {
          P: [p.sh, its.one ? 1 : 0, 0, 0],
          cam: [0.5, 0.62, 9.8],
          zoom: cl(Math.pow(p.A / c.k.find(a => a.id === 'A').s, 0.22), 0.6, 1.4),
        });
      else if (k === 'suckers') {
        q = surf('suckers', 0, 0, l);
        q.s.P = [q.s.P[0], cl(0.2 + 0.6 * lg(p.P, 2e3, 3e5)), 0, 0];
        q.s.zoom = (q.s.zoom || 1) * cl(Math.pow(p.A / c.k.find(a => a.id === 'A').s, 0.22), 0.6, 1.5);
      } else if (k === 'bricks') {
        q = surf('bricks', 0, 0, l);
        q.s.P = [cl(0.34 * Math.pow(((p.h / 0.5) * 7) / p.Lt, 0.7), 0.09, 1.1), 0.06, 0, q.s.P[3]];
      } else q = surf('tubes', p.x, 0, l);
      return q;
    }
    case 'giveway':
      return S('floats', {
        P: [cl(2 / v[0], 0.01, 0.6), cl(1.15 - 0.16 * Math.log10(Math.max(1, x / 1e3)), 0.25, 1), its.as === 'dome' ? 1 : 0, 0],
      });
    case 'airy':
      return S('ball', { P: [cl(2.1 * Math.cbrt(x / 1000), 0.3, 2.3), 0, 0, 0] });
    case 'gap':
      return S('needle', { P: [0.3, cl(p.Ln / 60), 0, 0] });
    case 'prick':
      return S('needle', { P: [1, cl(p.Ln / 60), 0, 0] });
    case 'arch':
      if (its?.as === 'shot')
        return l === 'jellyear'
          ? S('dropspore', { P: [cl(0.55 * Math.pow(x / 0.78, 0.4), 0.05, 1), 0, 0, 0] })
          : S('sac', { P: [cl(0.5 * Math.pow(x / c.k[0].s, 0.4), 0, 1.2), 0, 0, 0], seed: l === 'hatthrower' ? 4 : 9 });
      if (its?.as) return S('strand', { zoom: cl(1 + 0.1 * Math.log10(x / c.k[0].s), 0.8, 1.3) });
      return S('arch', { P: [cl(0.5 * Math.pow(x / 11, 0.4), 0.04, 0.98), 0, 0, 0] });
    case 'spring': {
      const now = cl(0.5 * Math.pow(p.e / c.k[0].s, 0.4), 0, 1.2);
      if (its?.as === 'shot')
        return S('spore', {
          P: [{ hatthrower: 0, dungcannon: 1, jellyear: 2 }[l], 0, 0, 0],
          zoom: cl(Math.pow(p.m / c.k[1].s, 0.12), 0.7, 1.4),
        });
      if (its?.as === 'sting') return S('sac', { P: [now, 1, 0, 0] });
      if (its?.as === 'frog') return S('tendon', { P: [l === 'canetoad' ? now * 0.3 : now * 1.5, 0, 0, 0] });
      const w = its.bow,
        s0 = i => c.k.find(a => a.id === i).s;
      return S('spring', {
        P: [cl(w[0] * Math.pow(p.e / s0('e'), 0.4), 0.05, 1.25), cl(w[1] * Math.pow(p.m / s0('m'), 0.18), 0.2, 1.3), 0, 0],
        Q: [w[2], 0, 0, 0],
      });
    }
    case 'whipg':
      if (its?.as === 'shot')
        return S('spore', {
          P: [{ hatthrower: 0, dungcannon: 1, jellyear: 2 }[l], cl(0.25 + 0.7 * lg(x, 100, 1e6)), 0, 0],
          cam: [0.2, 0.32, 10.6],
        });
      if (its?.as === 'sting') return S('needle', { P: [0, cl(p.Ln / 60), 0, 0], cam: [0.9, 0.3, 10.2] });
      return S('jumpers', {
        P: [{ leaproach: 1, stickhopper: 2 }[l] || 0, cl(0.75 - 0.75 * lg(x, 3, 3000)), 0, { lantern: 1, planthopper: 2 }[l] || 0],
        cam: [-0.95, 0.16, 9.6],
      });
    case 'deep':
      return S('sinking', { P: [l === 'nautilus' || l === 'ramshorn' ? 1 : 0, 0, 0, 0] });
    case 'leap':
      return S('leap', { P: [cl(lg(x, 0.01, 3)), 0, 0, 0] });
    case 'bodies':
      return S('leap', {
        P: [0, Math.max(1, Math.min(26, Math.round(3 + 22 * lg(Math.max(1, x), 1, 400)))), 0, 0],
        Q: [1, 0, 0, 0],
        cam: [0.4, 0.16, 13.2],
      });
    case 'seal':
      if (its?.as === 'glue') return S('glued', { P: [p.sh, its.one ? 1 : 0, 0, 0] });
      return S('seal', { P: [cl(1 - x / 1.02e5, 0, 1.4), cl(-x / 1e5), 0, 0] });
    case 'arm':
      return S('arm', {
        P: [{ clingfish: 1, remora: 2, midge: 3 }[l] || 0, cl(0.55 - 0.1 * lg(x, 0.001, 3000)), 0, 0],
        zoom: its.arm ? 1 : 1.02,
      });
    case 'stream':
      return S('flow', { P: [0.5, 0.02, 0, cl(14 * Math.pow(Math.max(x, 0.05) / 3, -0.7), 0.5, 30)] });
    case 'pullout':
      return S('bricks', {
        P: [cl(0.4 * Math.pow(((p.h / 0.5) * 7) / p.Lt, 0.7), 0.1, 1.2), cl(0.75 - 0.4 * p.o, 0.2, 0.75), 0, 0.3],
        zoom: 1.25,
      });
    case 'crackb':
      return S('bricks', {
        P: [cl(0.17 * Math.pow(p.h / 0.5, 0.3), 0.1, 0.4), 0.05, cl(1.05 - 0.24 * lg(Math.max(1, x), 20, 2e4) * 1.6, 0.35, 1), 0.4],
        zoom: 0.95,
      });
    case 'notch':
      return S('bricks', { P: [0.1, 0.02, cl(0.08 + 0.8 * lg(x, 0.05, 60)), 0.2], zoom: 0.9 });
    case 'shell':
      return S('shell', {
        P: [{ abalone: 0, oyster: 1, topshell: 2 }[l], 0, 0, 0],
        zoom: cl(Math.pow(p.Ms / c.k.find(a => a.id === 'Ms').s, 0.12), 0.7, 1.3),
      });
    case 'gap':
      return S('gap', { P: [cl(p.D / 0.4, 0.05, 3.2), 0, 0, 0] });
    case 'strand':
      return S('strand', {
        P: [0, 0, 0, 0],
        zoom:
          k === 'suckers'
            ? cl(1.25 - 0.12 * Math.log10(p.P / 2e4), 0.8, 1.4)
            : k === 'bricks'
              ? cl(0.8 + p.ta / 140, 0.8, 1.5)
              : k === 'twist'
                ? cl(1.15 * Math.pow(p.t / c.k[0].s, 0.3), 0.7, 1.7)
                : k === 'tubes'
                  ? cl(1.25 - (0.25 * p.E0) / 250, 0.8, 1.3)
                  : k === 'bumps' && p.wax
                    ? cl(1 + (105 - p.wax) / 200, 0.8, 1.3)
                    : cl(1 + (p.n || p.nH || 1.5) - 1.5, 0.7, 1.7),
      });
    case 'clump':
      return S('clump', { P: [cl(0.8 * Math.cbrt(p.gam / 72), 0.35, 1.1), cl(Math.pow(p.R0 / 1.7, 0.6), 0.45, 1.7), 0, 0] });
    case 'beast':
      return S('beast', {
        P: [{ mouse: 0, rat: 0.3, dog: 0.62, bear: 1 }[l], cl(0.35 * Math.pow(Math.max(0.01, x) / 16, 0.4), 0.02, 1.35), x > 5 ? 1 : 0, 0],
        zoom: cl(Math.pow(p.R / c.k.find(a => a.id === 'R').s, 0.35), 0.6, 1.5),
      });
    case 'fur':
      return S('fur', { P: [cl(x / 100, 0.05, 1), cl(0.75 * Math.pow(p.dh / 0.28, 0.45), 0.42, 1.5), 0, 0] });
    case 'wet':
      return k === 'shakers'
        ? S('strand', { P: [cl(1.35 - x / 110, 0.5, 1.3), 0, 0, 0], zoom: cl(0.75 + x / 300, 0.7, 1) })
        : k === 'tubes'
          ? S('strand', { P: [0, p.mf * R, 0, 0], zoom: 0.8 })
          : S('strand', { P: [cl(x / 100), 0, 0, 0] });
    case 'tip':
      return S('tip', { P: [cl((p.D / 3) * 0.55, 0.015, 0.6), 0.5 * Math.PI * cl(p.th / 90, 0.25, 1.5), 0, 0] });
    case 'tuft':
      return S('tuft', { P: [cl(9 * Math.pow(c.k.find(a => a.id === 'b').s / p.b, 0.6), 2.6, 13), 0, 0, 0] });
    case 'toe':
      return S('toe', { zoom: cl(Math.pow(p.A / c.k.find(a => a.id === 'A').s, 0.25), 0.6, 1.6) });
    case 'ball':
      return S('ball', { P: [cl(0.62 * Math.cbrt(v[4] / 9.81 / (p.M / 0.05)), 0.12, 2.3), 0, 0, 0] });
    case 'lobe':
      return S('lobe', { P: [x, cl(0.25 + (0.75 * v[3]) / 100), 0, 0], tint: own });
    case 'wing':
      return S(l === 'longhorn' ? 'berry' : 'wing', {
        P: [WIN[l] ?? 0, 0, 0, 0],
        tint: k === 'bumps' ? (g => [g, g, g * 0.98, 1])(cl(0.16 + ((100 - x) / 9) * 0.75, 0.16, 0.95)) : own,
        zoom: cl(Math.pow((p.sp || 5) / (c.k.find(a => a.id === 'sp') || { s: 5 }).s, 0.35), 0.4, 1.7) * (l === 'tetra' ? 1.05 : 1),
      });
    case 'glint': {
      const g = cl(0.12 + 1.1 * Math.sqrt(cl((v[2] / 100) * 20, 0, 1)), 0.12, 1.2);
      return S(l === 'moth' ? 'eye' : 'wing', {
        P: [l === 'moth' ? 1 : 0, 0, 0, 0],
        tint: [g, g, g * 0.97, 1],
        zoom: cl(0.95 * Math.pow(100 / p.far, 0.4), 0.35, 1.6),
      });
    }
    case 'eye':
      return S('eye', { P: [cl(p.h / 200, 0, 2), 0, 0, 0] });
    case 'crack':
      return S('crack', { P: [cl(1.5 * Math.pow(75000 / v[1], 0.35), 0.1, 2.6), cl(0.05 + 0.06 * Math.log10(p.c), 0.05, 0.2), 0, 0] });
    case 'dome':
      return S('dome', { P: [cl(1.35 - 0.32 * Math.log10(Math.max(0.01, x * 1000)), 0.05, 1.6), 0, 0, 0] });
    case 'berry':
      return S('berry', {
        P: [l === 'jewel' ? 1 : 0, 0, 0, 0],
        tint: own,
        zoom: cl(Math.pow(p.sp / c.k.find(a => a.id === 'sp').s, 0.35), 0.4, 1.7),
      });
    case 'tubes':
      return S('tubes2', { P: [cl(0.42 * Math.pow(p.g / 100, 0.22), 0.36, 1.5), cl(0.13 * Math.pow(p.g / 100, 0.1), 0.12, 0.3), 0, 0] });
    case 'touch':
      return S('foot', { P: [9, 0.17, Math.sqrt((x / 100 / Math.PI) * 0.866), 0] });
    case 'drop':
      return S('drop', { P: [cl(x, 10, 179) * R, cl(0.36 * Math.cbrt(10 / p.vol), 0.2, 0.7), 0, 0] });
    case 'tilt':
      return S('tilt', { P: [cl(x >= 90 ? 75 : x, 0, 75) * R, cl(v[3], 20, 178) * R, 0, 0] });
    case 'rain':
      return S('rain', { P: [cl(p.rn / 11, 0.05, 1), cl((x - 0.25) / 0.8), 0, 0] });
    case 'dark': {
      const g = 0.16 + 0.74 * cl(Math.sqrt(x / 4.8));
      return S('bumps', { P: [0.62 * cl(p.h / 200, 0.05, 2), 0.46, 0.2, 0.03], cam: [0.3, 0.3, 9], zoom: 0.62, tint: [g, g, g * 0.98, 1] });
    }
    case 'gas':
      return k === 'wings'
        ? S('gas', { P: [cl(1.55 * Math.cbrt(1.225 / v[0]), 1.4, 2.4), 0, 0, 0] })
        : S('gas', { P: [cl(1.16 - 0.12 * (v[0] - 1), 1.02, 1.3), 1, 0, 0] });
    case 'slow':
      return S('flow', { P: [cl(0.08 + 0.62 * lg(x, 1, 90), 0.05, 0.8), 0.55, 0, 0] });
    case 'body':
      return bodyOf('bumps/shark').frame(undefined, { zoom: cl(Math.pow(p.L / 3, 0.35), 0.45, 1.4) });
    case 'heap':
      return S('heap', { P: [cl(x, 0.02, 200), 0, 0, 0] });
    case 'section':
      return S('section', { P: [cl(1 - (Math.abs(x) / 10.5) * 0.85), 0, 0, 0] });
    case 'curl':
      return S('movers', { P: [(p.ph || 0) * R, cl(Math.abs(x) * 4.6 * (p.t / 2), 0.015, 0.5), 0.055, 0], zoom: 0.86 });
    case 'open':
      return S('scales', { P: [cl(x, 0, 130) * R, 0, 0, 0], zoom: 1.35, cam: [0.5, 0.62, 9.6] });
    case 'ribbon':
      return S('ribbon', { P: [cl(x, -1500, 1500) * R, 0, 0, 0] });
    case 'cone':
      return l === 'cone'
        ? S('cone2', { P: [cl(v[3] / 60, 0, 1), 0, 0, 0], zoom: 1.2 })
        : S('pole', { P: [cl(v[3] / 110, 0.02, 1.1), 0.26, 0.9, 0] });
    case 'clock':
      return S('clock', { P: [cl(lg(Math.max(0.05, x), 0.05, 720)), 0, 0, 0] });
    case 'ions':
      return S('ions', { P: [cl(0.12 + 0.8 * lg(p.Ka, 1, 80)), cl(0.55 - 0.45 * lg(p.Ka, 1, 80) + 0.02 * p.Na, 0.05, 0.95), 0, 0] });
    case 'cell':
      return S('cell', { zoom: cl(0.8 + x / 500, 0.7, 1.3) });
    case 'charged':
      return S('cells', {
        ...shape.cells(cl(p.n, 4, 12000)),
        Q: [cl(0.25 + 0.75 * lg(Math.max(0.5, x), 0.5, 1000)), 0, 0, 0],
        cam: [-0.75, 0.5, 12.4],
      });
    case 'reach': {
      const half = Math.max(0.5, x * 2),
        L = cl(0.75 / half, 0.03, 0.75);
      return S('reach', { P: [cl(x / half, 0.02, 1.2), 0, L, 0] });
    }
    case 'fall2':
      return S('fall', {
        P: [cl(0.5 + 0.85 * v[2], 0.45, 4), 0, 0, 0],
        cam: [0.5, 1.25, 11.2],
        zoom: cl(Math.pow(p.R / 4, 0.3), 0.6, 1.5),
      });
    case 'forest':
      return k === 'branches'
        ? S('forest', { P: [cl(x / 160, 0.05, 1.25), 1, 0, 0] })
        : S('forest', { P: [0.62, 0, 0, 0], cam: [0.35 + cl(x / 8, 0, 1) * 1.1, 0.24, 13.5] });
    case 'grove':
      return S('forest', { P: [cl(x / 30, 0.08, 1.25), 2, 0, 0] });
    case 'pores':
      return S('pores', { P: [cl(0.1 + 0.17 * Math.log10(p.g), 0.08, 0.62), 0, 0, 0] });
    case 'menis':
      return S('pores', { P: [cl(0.1 + 0.17 * Math.log10(p.g), 0.08, 0.62), 1, 0, 0], zoom: 1.7, cam: [0.4, 0.5, 8.2] });
    case 'capil':
      return S('capil', { P: [l === 'person' || l === 'pig' ? 1 : 0, 0, 0, 0], zoom: cl(Math.pow(p.r / c.k[0].s, 0.3), 0.6, 1.5) });
    case 'fork':
      return S('fork', { P: [0.95, (0.95 * x) / 100, (0.95 * x) / 100, 0] });
    case 'pump':
      return l === 'person' || l === 'pig'
        ? S('pump', { P: [cl(0.78 + 0.16 * Math.log10(1 + (x * 1000) / 26), 0.7, 1.12), 0, 0, 0] })
        : S('branches', { P: [2 ** (-1 / p.n), 0.5, 0, 0], Q: [1, 0, 0, 0], zoom: 1.1 });
    case 'speed':
      return S('flow', {
        P: [
          0.5,
          0.02,
          0,
          cl(
            l === 'oak'
              ? 9 * Math.pow(Math.max(p.u, 0.01), -0.6)
              : 12 * Math.pow(Math.max(p.Q / c.k.find(a => a.id === 'Q').s, 0.01), -0.6),
            0.5,
            30,
          ),
        ],
      });
    case 'mineral':
      return S('mineral', { P: [cl(x / 300), 0, 0, 0] });
    case 'weigh':
      return S('ball', { P: [cl(1.7 * Math.cbrt(x / 100), 0.3, 2.2), 0, 0, 0] });
    case 'pole': {
      if (l === 'bamboo')
        return S('pole', {
          P: [cl(lg(Math.max(0.2, x), 0.2, 3000) * 0.95, 0.02, 1), cl((0.62 * p.D) / 80, 0.3, 1.1), cl((2 * p.w) / p.D, 0.08, 0.95), 0],
        });
      return S('pole', { P: [cl(0.12 + 0.3 * lg(p.M, 5, 500)), cl(0.4 * Math.sqrt(x / 20), 0.15, 1.1), cl(1 / p.x, 0.04, 0.95), 0] });
    }
    case 'bonew':
      return S('bonew', {
        P: [cl(1 / p.x, 0.04, 0.96), cl(0.62 * Math.sqrt(v[2] / 20) * Math.sqrt(0.4 / p.L), 0.18, 1.1), 0, 0],
        Q: [l === 'ptero' || l === 'vulture' ? 1 : 0, 0, 0, 0],
      });
    case 'fibres':
      return S('twist', { P: [0, cl(0.44 - (0.2 * p.x) / 95, 0.2, 0.44), 1, 0], cam: [0.5, 0.5, 8] });
    case 'wall':
      return S('tubes', {
        P: [cl((2 * p.w) / p.D, 0.06, 0.95), 0, 0, 0],
        Q: [2, 0, 0, 0],
        cam: [0.4, 1.2, cl(((9.8 * 80) / p.D) * 0.35 + 6.3, 7.4, 13)],
      });
    case 'shine': {
      const q = forms[k].l[l].skin || PLAIN;
      const t = [...own];
      const f = cl(Math.pow(v[3] / (k === 'twist' ? 50 : 100), 0.6), 0.12, 1);
      return S(q[0], {
        ...(q[0] === 'bumps' ? shape.bumps(q[1] === 0 ? 22 : 0.4) : { Q: [q[1], 0, 0, 0] }),
        zoom: q[2],
        cam: q[3],
        tint: t[3] ? [t[0] * f, t[1] * f, t[2] * f, t[3]] : Q4,
      });
    }
    default: {
      const vv = [...v],
        cc = { d: c.d, k0: k, l0: l };
      if (n === 'wave')
        return S('wave', { P: [cl(v[2] / 2600, 0.06, 0.6), cl(p.d ? p.d / 1500 : v[1] / 1500, 0.05, 0.5), 0, 0], tint: ink(v[2]) });
      if (n === 'ribs') return frame({ ...cc, x: [0, 1, 1] }, i, vv, p);
      if (n === 'calm') return S('flow', { P: [0.3, cl(1.2 - (1.1 * x) / 9.9, 0.05, 1.5), 1, 0] });
      if (n === 'field')
        return S('field', {
          P: [Math.round(6 + 34 * lg(Math.max(0.001, x), 0.001, 60)), 0.6 + 0.8 * lg(Math.max(0.001, x), 0.001, 60), 0, 0],
        });
      if (n === 'fall') return S('fall', { P: [cl(0.5 + 0.85 * x, 0.45, 4), 0, 0, 0] });
      if (n === 'land') return S('land', { P: [cl(x / 110, 0.02, 1.05), 0, 0, 0] });
      return frame(cc, i, vv, p);
    }
  }
}
