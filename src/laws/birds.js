// 11,009 kinds of bird, each drawn and calculated from its own measurements. One law: how fast must it go to stay up?
import D from '../data/birds.json';
import { standsAt } from '../draw/birds.js';
import { gaitOf, goes } from '../gait.js';
import { times } from './trees.js';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const RHO = 1.225,
  CL = 1.6,
  G1 = 9.81,
  VFLY = 15;
export const slow = (M, S) => Math.sqrt((2 * M * G1) / (S * RHO * CL)),
  cruise = (M, S) => 4.3 * ((M * G1) / S) ** 0.31,
  need = (M, v = VFLY) => (2 * M * G1) / (RHO * CL * v * v);
export const area = (WS, WL, S1) => (Math.PI / 2) * WL * S1 + (WS - 2 * WL) * S1;
// what sets a family apart beyond its measured sizes: a neck for its genus ≈, a flat beak, flippers; those that run have no tail to speak of
const NECK = { Cygnus: 2.9, Coscoroba: 2.4, Anser: 1.8, Branta: 1.8, Cereopsis: 1.6 },
  FLAT = s => s.fam === 'Anatidae' && !/^(Mergus|Mergellus|Lophodytes)/.test(s.n),
  RUNS = new Set(['Struthionidae', 'Rheidae', 'Casuariidae']);
export const IND = D.ind,
  BD = (() => {
    const b = atob(D.b),
      lf = atob(D.life),
      N = 9,
      n = b.length / 2 / N,
      o = new Array(n),
      nm = D.n.split('\n'),
      seen = {};
    const g = (i, j) => {
        const k = (i * N + j) * 2;
        return b.charCodeAt(k) | (b.charCodeAt(k + 1) << 8);
      },
      v = (i, j) => 10 ** (D.r[j][0] + (g(i, j) / 65535) * (D.r[j][1] - D.r[j][0]));
    for (let i = 0; i < n; i++) {
      const [s, e] = nm[i].split('\t'),
        f = g(i, 8),
        F = D.f[f & 511],
        M = v(i, 0),
        WS = v(i, 1),
        WL = v(i, 2),
        S1 = v(i, 3);
      const S = area(WS, WL, S1);
      o[i] = {
        i,
        n: s,
        c: e || s,
        fam: F[0],
        nk: NECK[s.split(' ')[0]] || (F[0] === 'Anatidae' ? 1.45 : F[1]),
        an: F[2],
        fm: F[3] + (FLAT({ n: s, fam: F[0] }) ? 4 : 0) + (F[0] === 'Spheniscidae' ? 8 : 0),
        src: (f >> 9) & 3,
        no: !!((f >> 11) & 1),
        inf: !!((f >> 12) & 1),
        odd: !!((f >> 13) & 1),
        M,
        WS,
        WL,
        S1,
        T: v(i, 4),
        BL: v(i, 5),
        BD: v(i, 6),
        TA: v(i, 7),
        S,
        stub: F[0] === 'Apterygidae',
        k: 1,
        // home and food, way of life and travels, middle of its range, how far south and north, how big
        life: [0, 1, 2, 3, 4, 5, 6].map(j => lf.charCodeAt(i * 7 + j)),
        id: s
          .toLowerCase()
          .replace(/[^a-z]+/g, '-')
          .replace(/-$/, ''),
      };
      o[i].v = slow(M, S);
    }
    return o;
  })();
export const byBird = Object.fromEntries(BD.map(s => [s.id, s]));
export const BPT = (() => {
  const o = new Float32Array(BD.length * 3);
  BD.forEach((s, i) => {
    o[i * 3] = s.M;
    o[i * 3 + 1] = s.S;
    o[i * 3 + 2] = i;
  });
  return o;
})();
export const kg = x =>
    x >= 1e3 ? +(x / 1e3).toPrecision(3) + ' t' : x >= 1 ? +x.toPrecision(3) + ' kg' : +(x * 1e3).toPrecision(3) + ' g',
  m2 = x => (x >= 0.1 ? +x.toPrecision(3) + ' m²' : x >= 1e-5 ? +(x * 1e4).toPrecision(3) + ' cm²' : 'almost nothing'),
  len = x => (x >= 1 ? +x.toPrecision(3) + ' m' : x >= 0.01 ? +(x * 100).toPrecision(3) + ' cm' : +(x * 1000).toPrecision(2) + ' mm'),
  ms = v => (v > 343 ? 'faster than sound' : v < 9.95 ? +v.toPrecision(2) + ' m/s' : Math.round(v) + ' m/s');
// body from weight (feathers and all, about 0.6 g per cubic centimetre), head from body
const body = M => Math.cbrt((M * 1e3) / 0.6 / ((4 / 3) * Math.PI * 2)) / 100,
  headR = M => cl(0.62 * ((M * 1e3) / 27) ** -0.065, 0.3, 0.8);
export function stand(s, o = {}) {
  const M = o.M || s.M,
    b = body(M),
    k = o.M ? Math.cbrt(M / s.M) : 1,
    hr = headR(M),
    ph = (s.an * Math.PI) / 180,
    a = 2 * b,
    rh = hr * b,
    ta = s.TA * k,
    // a flipper is as long as half its span
    WL = s.stub ? b * 0.05 : (s.fm > 7 ? Math.max(s.WL, 0.52 * s.WS) : s.WL) * k,
    T = s.stub || RUNS.has(s.fam) ? 0 : s.T * k,
    BL = s.BL * k,
    u = [-Math.cos(ph), Math.sin(ph)],
    v = [Math.sin(ph), Math.cos(ph)],
    mixn = (p, q, t) => {
      const r = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t],
        l = Math.hypot(...r);
      return [r[0] / l, r[1] / l];
    };
  const nb = [u[0] * 0.72 * a + v[0] * 0.12 * b, u[1] * 0.72 * a + v[1] * 0.12 * b],
    nd = mixn(u, [-0.18, 1], cl(s.nk * 0.55, 0.25, 0.95)),
    hc = [nb[0] + nd[0] * (s.nk * b + rh * 0.75), nb[1] + nd[1] * (s.nk * b + rh * 0.75)],
    td = mixn([-u[0], -u[1]], [1, -0.12], 0.45),
    wd = mixn([-u[0], -u[1]], [1, -0.1], 0.3),
    sh = [u[0] * 0.58 * a + v[0] * 0.16 * b, u[1] * 0.58 * a + v[1] * 0.16 * b],
    gy = standsAt(b, ph, ta);
  const X = [hc[0] - rh - BL, -a, -u[0] * 0.72 * a + td[0] * T, sh[0] + wd[0] * WL, a * 0.9 * Math.cos(ph)],
    Y = [hc[1] + rh, gy, -u[1] * 0.72 * a + td[1] * T, sh[1] + wd[1] * WL, b],
    x0 = Math.min(...X),
    x1 = Math.max(...X),
    y0 = Math.min(...Y),
    y1 = Math.max(...Y),
    q = Math.min(5.75 / (x1 - x0), 5.35 / (y1 - y0));
  return {
    k: o.air ? 'birdAir' : 'bird',
    q,
    // from the knee to the ground, in the drawing's own size
    ...(o.air && goes(s) ? { gait: { ...gaitOf(s, M), leg: (-gy - 0.52 * b) * q } } : {}),
    s: {
      P: [b * q, ph, BL * q, s.BD * k * q],
      Q: [ta * q, WL * q, (s.stub ? b * 0.05 : s.S1 * k) * q, Math.max(0.02, T * q)],
      X: [s.nk, s.fm + hr, ((x0 + x1) / 2) * q - 0.1, ((y0 + y1) / 2) * q],
      zoom: o.zoom || 1.12,
      ...(o.cam ? { cam: o.cam } : {}),
    },
  };
}
export function wings(s, o = {}) {
  const k = o.k || 1,
    b = body(s.M),
    hr = headR(s.M),
    n = (s.nk * 0.92 + hr) * b,
    Ln = 2 * b * 1.5 + n + hr * b * 2 + s.BL + s.T,
    q = Math.min(6.9 / s.WS, 5.4 / Ln);
  return {
    k: 'glide',
    q,
    s: {
      P: [b * q, (s.WS / 2) * q, Math.min(s.WL, s.WS / 2) * q, s.S1 * q],
      Q: [Math.max(0.02, s.T * q), s.BL * q, o.pitch || 0, o.lift == null ? 0.1 : o.lift],
      X: [s.nk, s.fm + hr, s.BD * q, s.TA > b * 1.1 ? s.TA * 1.3 * q : 0],
      zoom: o.zoom || 1.1,
      ...(o.cam ? { cam: o.cam } : {}),
    },
  };
}
const AV = ['AVONET 2022', 'https://doi.org/10.1111/ele.13898'],
  FX = ['Fox 2026', 'https://doi.org/10.6084/m9.figshare.32089083'],
  TH = ['Tucker & Heine 1990', 'https://doi.org/10.1242/jeb.149.1.469'],
  AL = ['Alerstam 2007', 'https://doi.org/10.1371/journal.pbio.0050197'],
  kq = v => (v >= 9.95 ? (v > 1e4 ? (+v.toPrecision(2)).toLocaleString('en-US') : +v.toPrecision(3)) : +v.toPrecision(2)) + ' kg';
export function birdChain(s) {
  // z: how many times larger the whole bird was made. Its beak and legs grow with that, and not with its weight alone
  const like = p => ({ ...s, M: p.Ms, WS: p.b, WL: p.L, S1: p.c, T: (s.T * p.L) / s.WL, BL: s.BL * p.z, BD: s.BD * p.z, TA: s.TA * p.z }),
    still = p => 8.46 / 1.12 / stand(like(p)).q,
    ar = p => area(p.b, Math.min(p.L, p.b / 2), p.c);
  const c = {
    kd: 'bird',
    id: 'bird/' + s.id,
    bird: s,
    sel: 'Ms',
    soft: 1,
    stopAt: null,
    area: ar,
    also: { z: 1 },
    k: [
      { id: 'Ms', n: 'weight', a: s.M / 12, b: s.M * 30, s: s.M, log: 1, l: null, f: kg },
      { id: 'b', n: 'span', a: s.WS / 4, b: s.WS * 4, s: s.WS, log: 1, l: 0, f: v => 'span ' + len(v) + (s.src ? ' ≈' : '') },
      { id: 'L', n: 'wing when folded', a: s.WL / 3, b: s.WL * 3, s: s.WL, log: 1, l: 0, f: v => 'folded ' + len(v) },
      { id: 'c', n: 'width of the wing', a: s.S1 / 5, b: s.S1 * 5, s: s.S1, log: 1, l: 0, f: v => 'wing ' + len(v) + ' wide' },
      {
        id: 'ra',
        n: 'the air',
        a: 0.3,
        b: 1000,
        s: RHO,
        log: 1,
        l: 1,
        f: v =>
          v > 700
            ? 'as thick as water'
            : v < 1.12
              ? 'thin air, ' + v.toFixed(2) + ' kg/m³'
              : v < 1.5
                ? 'air of ' + v.toFixed(2) + ' kg/m³'
                : 'air of ' + +v.toPrecision(2) + ' kg/m³',
      },
      { id: 'cl', n: 'lift of the wing', a: 0.4, b: 3, s: CL, log: 1, l: 1, f: v => 'lift ' + v.toFixed(2) + ' ≈' },
    ],
    d: [
      ['self', 'it weighs', kg, (v, p) => still(p), 'Ms'],
      ['wing', 'each m² of wing holds up', v => kq(v) + ' ≈', (v, p) => (s.stub ? still(p) : 8.46 / 1.1 / wings(like(p)).q)],
      ['slow', 'the slowest it can fly', v => ms(v) + ' ≈', () => NaN],
      ['grown', 'too heavy to fly at', v => times(v) + ' ≈', (v, p) => (s.stub ? still(p) : 8.46 / 1.1 / wings(like(p)).q) * v[3]],
    ],
    l: [
      {
        eq: 'M ÷ (½ π L c + (b − 2 L) c)',
        w: s.stub ? 'its wing is a stub under the feathers' : 'the wing’s area, from its outline',
        lean: 'wing_grows',
        proves: 'Wings z times bigger have z × z times the area, whatever their shape.',
        assume: `${s.src === 0 ? 'The span was measured' : 'Nobody measured this span: it is worked out from the wing'}. The outline is taken as a straight part and a rounded tip. That was tested on 60 kinds, not on this one.`,
        src: [AV, ...(s.src === 0 ? [FX] : [])],
        take: 'an open wing, no longer than half the span',
        now: (v, p) => `${kg(p.Ms)} ÷ ${m2(ar(p))} = ${kq(v[1])} on each m²`,
      },
      {
        eq: 'v = √(2 g x ÷ (ρ C))',
        w: 'slower than this, and it drops',
        lean: 'slowest',
        proves: 'At this speed the lift is exactly the weight. At any slower speed it is less.',
        assume:
          'A lift of 1.6, the most that a gliding hawk reached in a wind tunnel. Hovering and hard flapping are left out, so a hummingbird can do better.',
        src: [TH],
        take: 'steady flight, not hovering',
        now: (v, p) => `√(2 × 9.81 × ${kq(v[1])} ÷ (${+p.ra.toPrecision(3)} × ${p.cl.toFixed(2)})) = ${ms(v[2])}`,
      },
      {
        eq: '(15 m/s ÷ v)²',
        w: 'weight grows faster than wings',
        lean: 'too_big_at',
        with: 'bird_grows',
        proves:
          'The speed a copy needs, squared, grows with its size. So it needs more than 15 m/s once it is past (15 ÷ v)² times its size, and never before.',
        assume:
          'That 15 m/s is as fast as a bird can manage to need. No law says so. It is what these 11,009 kinds show: all 32 that would need more cannot fly.',
        src: [AV],
        take: 'any speed above zero',
        now: v => `(15 ÷ ${+v[2].toPrecision(3)})² = ${times(v[3])}`,
      },
    ],
    lim: [[1, v => v[2] > VFLY, s.no ? 'no wings could be beaten that fast: it cannot fly' : 'no bird that flies needs more than 15 m/s']],
    f: p => {
      const S = ar(p),
        v = Math.sqrt((2 * p.Ms * G1) / (S * p.ra * p.cl));
      return [p.Ms, p.Ms / S, v, (VFLY / v) ** 2];
    },
    frame(i, p, v) {
      const n = c.d[i][0];
      if (n === 'self') return stand(like(p), { air: goes(s) });
      if (s.stub) return stand(like(p), { cam: [-0.8, 0.3, 11] });
      const w = like(p);
      if (n === 'wing') return wings(w, { cam: [-1.571, 1.45, 11], lift: 0.03 });
      if (n === 'slow') return wings(w, { pitch: v[2] > VFLY ? 0.75 : -0.38, lift: v[2] > VFLY ? 0.55 : 0.3, cam: [-0.62, 0.42, 11] });
      return wings(w, { cam: [-1.25, 0.3, 11], lift: 0.16 });
    },
  };
  return c;
}
export const going = s => (s.v > VFLY || s.no ? NaN : cruise(s.M, s.S));
export const DPICK = (() => {
  const lg = Math.log10,
    L = s => [lg(s.M) / 4.8, lg(s.S) / 3.4],
    o = [],
    S = BD.filter(s => s.src === 0 && s.c !== s.n && !s.odd),
    add = (s, w) => {
      if (s && !o.some(q => q.s === s)) o.push({ s, w });
    },
    best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x));
  const Y = BD.filter(s => !s.no && !s.odd && !s.inf),
    N = BD.filter(s => s.no && !s.stub);
  add(
    best(
      S.filter(s => !s.no),
      s => s.WS,
    ),
    'the widest wings',
  );
  add(
    best(N, s => s.M),
    'the heaviest, past the line',
  );
  add(
    best(
      N.filter(s => s.fam === 'Spheniscidae'),
      s => s.M,
    ),
    'past the line, so it swims',
  );
  add(
    best(Y, s => -s.M),
    'the lightest',
  );
  add(
    best(Y, s => s.v),
    'nearest to the line',
  );
  add(
    best(
      Y.filter(s => s.src === 0),
      s => -s.v,
    ),
    'floats most easily',
  );
  add(
    best(Y, s => s.M),
    'the heaviest that flies',
  );
  while (o.length < 10)
    add(
      best(
        S.filter(s => !s.no && !o.some(q => q.s === s)),
        s => Math.min(...o.map(q => Math.hypot(L(s)[0] - L(q.s)[0], L(s)[1] - L(q.s)[1]))),
      ),
      '',
    );
  return o;
})();
export const near = (s, n) => {
  const l = Math.log,
    f = a => [l(a.M) * 0.5, l(a.WL), l(a.TA), l(a.BL), l(a.T + 0.004), l(a.S1)],
    q = f(s);
  return BD.filter(a => a.fam !== s.fam && !a.stub && !a.odd)
    .map(a => {
      const p = f(a);
      let d = 0;
      for (let i = 0; i < 6; i++) if (!s.stub || i === 0 || i === 2 || i === 3) d += (p[i] - q[i]) ** 2;
      return [d, a];
    })
    .sort((a, b) => a[0] - b[0])
    .slice(0, n)
    .map(a => a[1]);
};
