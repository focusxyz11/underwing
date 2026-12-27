// Lives without lungs or blood: 5,211 bacteria and archaea, 762 spores, 4,706 eggs of insects. One law: how long does a breath
// take to soak in, and how much of it is used up on the way?
import D from '../data/small.json';
import '../draw/small.js';
import { unpack, slug, spreadOut } from './pack.js';
export const WAY = 2e-9, // how fast oxygen wanders in water, m²/s (St-Denis & Fell 1971; tissue is a little slower)
  AIR = 0.258, // oxygen in water that touches air, mol/m³, at 25 °C
  // oxygen used by each m³ of a living thing in a second: a growing E. coli (15 mmol for each g of dry weight an hour, with
  // 0.3 g of dry weight in each cm³ ≈), and a warm egg of a hawkmoth (29 µmol for each g an hour)
  GERM = (15 * 0.3) / 3.6,
  EGG = 29 / 3600;
const num = unpack(D.b, 2),
  bits = atob(D.s),
  G = ['germ', 'spore', 'egg'];
export const SM = D.n.split('\n').map((t, i) => {
  const [n, c] = t.split('\t'),
    b = j => bits.charCodeAt(i * 8 + j),
    um = j => 10 ** ((num(i, j) / 65535) * 5.6 - 1.2) * 1e-6,
    s = { i, n, c: c || n, id: slug(n), g: G[b(0)], w: um(0), l: Math.max(um(0), um(1)) };
  [s.kind, s.home, s.air, s.go] = [1, 2, 3, 4].map((j, q) => D.w[q][b(j)]);
  s.temp = b(5) ? ((b(5) - 1) / 254) * 120 : null;
  s.taper = b(6) ? ((b(6) - 1) / 254) * 1.5 : null;
  s.bend = b(7) ? ((b(7) - 1) / 254) * 180 : null;
  s.m = s.g === 'germ' ? GERM : EGG;
  s.t = s.w ** 2 / 24 / WAY;
  s.u = (100 * s.t * s.m) / AIR;
  return s;
});
export const bySmall = Object.fromEntries(SM.map(s => [s.id, s]));
export const SPT = (() => {
  const o = new Float32Array(SM.length * 3);
  SM.forEach((s, i) => o.set([s.l, s.w, i], i * 3));
  return o;
})();
const n2 = x => +x.toPrecision(2),
  n3 = x => +x.toPrecision(3);
export const wide = x =>
    x >= 9.95e-3
      ? n3(x * 100) + ' cm'
      : x >= 0.995e-3
        ? n3(x * 1000) + ' mm'
        : x >= 0.995e-6
          ? n3(x * 1e6) + ' µm'
          : Math.round(x * 1e9) + ' nm',
  time = t =>
    t >= 5400
      ? n2(t / 3600) + ' hours'
      : t >= 90
        ? n2(t / 60) + ' minutes'
        : t >= 0.995
          ? n2(t) + ' s'
          : t >= 0.995e-3
            ? n2(t * 1e3) + ' ms'
            : n2(t * 1e6) + ' µs',
  used = u => (u >= 99.5 ? 'all of it' : (u >= 9.95 ? Math.round(u) : n2(u)) + '%'),
  times = z => (z >= 99.5 ? (+z.toPrecision(2)).toLocaleString('en-US') : n2(z)) + ' times its size';
// a rod thinner than LEAST is drawn at LEAST, and the ink pen puts a rim round everything: how many times too thick it ends up
const LEAST = 0.05,
  RIM = 0.0145;
export const fat = s => {
  const r = (s.w * Math.min(5.9 / s.l, 3.9 / s.w)) / 2;
  return (Math.max(r, LEAST) + RIM) / r;
};
// q: how many units of the frame one metre of it fills
export function rod(s, o = {}) {
  const w = o.w || s.w,
    l = Math.max(w, (s.l * w) / s.w),
    q = Math.min(5.9 / l, 3.9 / w),
    r = Math.max((w * q) / 2, LEAST),
    tail = s.g === 'germ' && /tails|swims/.test(s.go) ? 1 : 0,
    fit = tail ? 0.86 : 1;
  return {
    k: 'rod',
    q: q * fit,
    s: {
      P: [r, Math.max(0, (l * q) / 2 - r), Math.min(0.42, s.taper || 0), ((s.bend || 0) * Math.PI) / 180],
      Q: [{ germ: 0, spore: 1, egg: 2 }[s.g], tail, o.cut ? 1 : 0, o.rings || 0],
      X: [0, 0, 0, 0],
      zoom: (o.zoom || 1) * fit,
      seed: (s.i % 97) + 1,
      ...(o.cam ? { cam: o.cam } : {}),
    },
  };
}
const MA = ['Madin 2020', 'https://doi.org/10.1038/s41597-020-0497-4'],
  CH = ['Church 2019', 'https://doi.org/10.1038/s41597-019-0049-y'],
  FU = ['fungaltraits', 'https://github.com/traitecoevo/fungaltraits'],
  KI = ['Kihara 2014', 'https://doi.org/10.1016/j.bpj.2014.03.031'],
  VA = ['Varma & Palsson 1994', 'https://doi.org/10.1128/aem.60.10.3724-3731.1994'],
  WO = ['Woods & Hill 2004', 'https://doi.org/10.1242/jeb.00991'];
export const FROM = { germ: MA, spore: FU, egg: CH };
export function smallChain(s) {
  const c = {
    kd: 'small',
    id: 'small/' + s.id,
    small: s,
    sel: 'w',
    soft: 1,
    stopAt: null,
    k: [
      { id: 'w', n: 'width', a: s.w / 30, b: s.w * 300, s: s.w, log: 1, l: null, f: v => wide(v) + ' wide' },
      {
        id: 'D',
        n: 'soaking',
        a: 0.02,
        b: 1.5,
        s: 1,
        log: 1,
        l: 0,
        f: v => (Math.abs(v - 1) < 0.005 ? 'soaks as in water ≈' : `soaks ${n2(v)}× as fast as in water`),
      },
      { id: 'm', n: 'breath', a: s.m / 300, b: s.m * 30, s: s.m, log: 1, l: 1, f: v => `empties its own air in ${time(AIR / v)} ≈` },
      {
        id: 'C',
        n: 'air around it',
        a: 0.01,
        b: 5,
        s: 1,
        log: 1,
        l: 1,
        f: v => (v < 0.095 ? n2(v * 100) : Math.round(v * 100)) + '% of the air in open water',
      },
    ],
    d: [
      ['self', 'it is this wide', wide, (v, p) => 8.46 / 1.06 / rod(s, { w: p.w }).q, 'w'],
      ['soak', 'a breath takes', v => time(v) + ' ≈', (v, p) => 8.46 / 1.06 / rod(s, { w: p.w }).q],
      ['used', 'by then, it has used', v => used(v) + ' ≈', () => NaN],
      [
        'grown',
        'its middle gets no air at',
        v => times(v) + ' ≈',
        (v, p) => (v[2] >= 100 ? NaN : (8.46 / 1.06 / rod(s, { w: p.w }).q) * v[3]),
      ],
    ],
    l: [
      {
        eq: 'r² ÷ 6 D',
        w: 'nothing carries the air in, so it wanders to the middle',
        lean: 'soak_time',
        proves: 'Twice as wide, and it takes exactly 4 times as long. Ten times as wide, 100 times.',
        assume: 'That oxygen wanders in it as fast as in water ≈. In living stuff it is somewhat slower.',
        src: [FROM[s.g], KI],
        take: 'a body with no pipes in it',
        now: (v, p) => `(${wide(p.w / 2)})² ÷ (6 × ${n2(p.D * WAY * 1e12).toLocaleString('en-US')} µm² a second) = ${time(v[1])}`,
      },
      {
        eq: 'time × use ÷ air',
        w: 'all of it breathes, so the air is used up on the way in',
        lean: 'used_on_the_way',
        proves:
          'In a ball that breathes evenly, the middle is left with the air outside less this share, and no other place in it has less.',
        assume:
          s.g === 'germ'
            ? `That it breathes like E. coli growing fast${/without air|kills/.test(s.air) ? ', though this one lives without air' : ''} ≈. A long rod is a little worse off than a ball.`
            : s.g === 'spore'
              ? 'That it breathes like a warm egg of a hawkmoth ≈. That is our choice: a sleeping spore needs far less.'
              : 'That it breathes like a warm egg of a hawkmoth ≈. A long egg is a little worse off than a ball.',
        src: s.g === 'germ' ? [VA] : [WO],
        take: 'a ball that breathes evenly',
        now: (v, p) => `${time(v[1])} × (1 ÷ ${time(AIR / p.m)}) ÷ ${n2(p.C)} = ${used(v[2])}`,
      },
      {
        eq: '√(100% ÷ used)',
        w: 'the way in grows, and the share used grows as its square',
        lean: 'starves_at',
        proves: 'A copy z times wider uses z × z times the share. So its middle still gets air up to this size, and not past it.',
        assume: 'That a bigger copy would breathe as hard as this one. Real big ones breathe more slowly, or pipe the air in.',
        src: s.g === 'germ' ? [VA] : [WO],
        take: 'any share above zero',
        now: v => `√(100% ÷ ${n2(v[2])}%) = ${times(v[3])}`,
      },
    ],
    lim: [
      [
        1,
        v => v[2] > 100,
        s.n === 'Thiomargarita namibiensis'
          ? 'too wide for this, but 98% of it is a bubble: only a thin skin is alive'
          : s.g === 'egg'
            ? 'at a moth’s rate its middle would get no air: it must breathe more slowly, or pipe the air in'
            : 'at this rate its middle would get no air',
      ],
    ],
    f: p => {
      const t = p.w ** 2 / 24 / (p.D * WAY),
        u = (100 * t * p.m) / (p.C * AIR);
      return [p.w, t, u, Math.sqrt(100 / u)];
    },
    thick: () => (fat(s) > 1.15 ? ` It is drawn ${n2(fat(s))} times thicker.` : ''),
    frame(i, p) {
      const n = c.d[i][0];
      return n === 'self'
        ? rod(s, { w: p.w })
        : n === 'grown'
          ? rod(s, { w: p.w, cam: [-0.9, 0.5, 11] })
          : rod(s, { w: p.w, cut: 1, rings: n === 'used' ? 1 : 0, cam: [-0.42, 0.55, 11] });
    },
  };
  return c;
}
const lg = Math.log10,
  best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x)),
  known = SM.filter(s => s.c !== s.n);
export const SPICK = spreadOut(
  known,
  s => [lg(s.w), lg(s.l)],
  [
    [bySmall['escherichia-coli'], 'the best known'],
    [best(SM, s => -s.w * s.l), 'the smallest'],
    [
      best(
        SM.filter(s => s.g === 'germ'),
        s => s.w,
      ),
      'a giant among bacteria',
    ],
    [best(SM, s => s.w), 'the widest egg'],
  ],
  10,
);
export const smallLike = (s, n) =>
  SM.filter(a => a.kind !== s.kind)
    .map(a => [(lg(a.w) - lg(s.w)) ** 2 + (lg(a.l) - lg(s.l)) ** 2, a])
    .sort((a, b) => a[0] - b[0])
    .slice(0, n)
    .map(a => a[1]);
