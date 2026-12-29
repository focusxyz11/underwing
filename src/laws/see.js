// How sharply an eye sees: 91 mammals, 94 birds and 10 insects. One angle decides it: how wide a grain is, against how deep the eye is.
// We have one lens and a deep eye. An insect has thousands of lenses on a ball, and light itself will not let them be small.
import D from '../data/eye.json';
import { slug, spreadOut } from './pack.js';
import { byBird } from './birds.js';
import { byBurn, wt } from './burn.js';
import { byBeat, seen, WHAT } from './beat.js';
import { byBreath } from './breath.js';
import { byDive } from './dive.js';
import { bySleep } from './sleep.js';
import { look } from '../looks.js';
export const FE = D.fit,
  WAVE = 0.5, // µm: one wave of green light
  DEG = Math.PI / 180,
  MOTH = 0.09, // m: how wide the moth is that they all look at. Our choice
  AWAY = 2, // m: how far away it sits at first. Our choice too
  DEEP = { day: 0.643, both: 0.623, night: 0.547 }; // how deep an eye is for its length, by when its owner is awake
const VK = ['Veilleux & Kirk 2014', 'https://doi.org/10.1159/000357830'],
  VT = ['their table', 'https://doi.org/10.6084/m9.figshare.5126077'],
  CA = ['Caves 2024', 'https://doi.org/10.1242/jeb.246063'],
  CT = ['their table', 'https://doi.org/10.5061/dryad.bzkh189g3'],
  HL = ['Heras & Laughlin 2026', 'https://doi.org/10.7554/eLife.96517'],
  LA = ['Land 1997', 'https://doi.org/10.1146/annurev.ento.42.1.147'];
export const TABLE = s => (s.g === 'mammal' ? [VK, VT] : s.g === 'bird' ? [CA, CT] : [HL]);
const BUGS = { Apidae: 'a bee', Libellulidae: 'a dragonfly', Asilidae: 'a fly that hunts', Bibionidae: 'a fly', Mantidae: 'a mantis' };
export const EY = D.a.map((a, i) => {
  const id = slug(a.n),
    s = { ...a, i, id, warm: a.g !== 'insect', L: 0 };
  if (a.g === 'bird') s.bird = byBird[slug(a.like || a.n)];
  if (a.g === 'mammal') s.kin = byBurn[id] || byBeat[id]?.kin || byBreath[id]?.kin || byDive[id]?.kin || bySleep[id]?.kin;
  s.L = s.kin?.L || 0;
  s.what = a.g === 'bird' ? 'a bird' : a.g === 'insect' ? BUGS[a.fam] || 'a fly' : (WHAT[a.ord] || (() => 'an animal'))(s);
  s.many = a.g === 'insect';
  // the angle that one grain covers, in degrees; and how wide that grain must be, in µm, at the back of an eye so deep
  s.turn = 1 / (2 * a.v);
  if (!s.many) s.grain = a.f * 1e3 * s.turn * DEG;
  return s;
});
export const byEye = Object.fromEntries(EY.map(s => [s.id, s]));
export const EYPT = (() => {
  const o = new Float32Array(EY.length * 3);
  EY.forEach((s, i) => o.set([s.A, s.v, i], i * 3));
  return o;
})();
const n2 = x => +x.toPrecision(2),
  n3 = x => +x.toPrecision(3);
export const long = mm =>
    mm >= 995 ? n2(mm / 1e3) + ' m' : mm >= 99.5 ? n2(mm / 10) + ' cm' : mm >= 0.0995 ? n3(mm) + ' mm' : n2(mm * 1e3) + ' µm',
  // the radius is worked out from two short numbers, so it is said in two
  ball = mm => long(n2(mm)),
  um = x => (x >= 995 ? n2(x / 1e3) + ' mm' : n2(x) + ' µm'),
  angle = a => (a >= 0.0995 ? n2(a) + '°' : `1/${n2(1 / a).toLocaleString('en-US')}°`),
  stripes = v => (v >= 99.5 ? Math.round(v).toLocaleString('en-US') : n2(v)) + (n2(v) === 1 ? ' pair' : ' pairs'),
  fine = mm => (mm >= 995 ? n2(mm / 1e3) + ' m' : mm >= 9.95 ? n2(mm / 10) + ' cm' : n2(mm) + ' mm'),
  far = x => (x >= 995 ? n2(x / 1e3) + ' km' : x >= 0.995 ? n2(x) + ' m' : n2(x * 100) + ' cm');
// an eye made of many: the smallest angle that light allows on a ball of this radius (mm), whatever the lens (µm)
export const least = (R, l) => Math.max(l / 1e3 / R, WAVE / 2 / l) / DEG,
  // the radius, in m, of an eye like that of an insect which would see as sharply
  likeFly = v => 2 * WAVE * 1e-6 * (v / DEG) ** 2;
const pm = f => f.power.toFixed(2) + ' ± ' + f.sure.toFixed(2),
  both = f => f.kin.map(x => x.toFixed(1)).join(' to ');
// the moth on paper, in as many dots as the eye has grains for it
export const mothSeen = (mm, cam = [-0.12, 0.95, 11]) => {
  const f = look({ n: 'the moth', fam: 'Erebidae', ord: 'Lepidoptera', M: 1e-3 }, 1e-3, { cam });
  // it spans about four fifths of the picture
  return { ...f, dots: (mm / 1e3 / MOTH) * 0.8 };
};
export function eyeChain(s) {
  const wide = (v, p) => {
      if (s.many) return NaN;
      const f = seen(s, s.M);
      return 8.46 / f.s.zoom / f.q;
    },
    counted = s.how === 'counted',
    src = TABLE(s),
    x = { id: 'x', n: 'distance', a: 0.02, b: 2000, s: AWAY, log: 1, l: 3, f: v => far(v) + ' away' },
    A = { id: 'A', a: s.A / 30, b: s.A * 30, s: s.A, log: 1, l: null },
    last = [
      ['sharp', 'so in each degree it tells apart', v => stripes(v), () => NaN, s.many ? 'D' : 'g'],
      ['scene', 'and the finest stripe it can see is', v => fine(v) + ' wide', () => MOTH / 0.86, 'x'],
    ],
    laws = [
      {
        eq: 'pairs = 1 ÷ (2 × angle)',
        w: 'to see one stripe black and the next one white, an eye needs a grain for each',
        lean: 'half_the_angle_twice_as_sharp',
        proves: 'Half the angle is exactly twice as many pairs of stripes in each degree.',
        assume: s.many
          ? 'That it sees as well as its lenses are spaced. Flying fast blurs the picture, and so does dim light, so in life it sees a little less.'
          : counted
            ? 'That it sees as well as its eye is built. This one was not asked: its sharpness was worked out from the length of its eye and the cells counted at the back of it. Asked, animals often do a little worse.'
            : 'That it tried its best. This one was asked: it was trained to choose stripes over plain grey, or it turned its head after stripes that moved.',
        src: [...src, LA],
        take: s.many ? 'bright light and a still head' : 'bright light',
        now: v => `1 ÷ (2 × ${angle(v[2])}) = ${stripes(v[3])}`,
      },
      {
        eq: 'stripe = angle × distance',
        w: 'what it can still make out grows coarser with every step away',
        lean: 'twice_as_far',
        proves: 'Twice as far away, the finest stripe that it can see is exactly twice as wide.',
        assume: `That the air is clear. The picture on paper shows a moth ${MOTH * 100} cm wide with one dot for each grain. We chose the moth and the distance ≈. No animal sees dots: its brain makes a whole picture of them, and we do not know how that looks.`,
        src: [LA],
        take: 'clear air',
        now: (v, p) => `${angle(v[2])} × ${far(p.x)} = ${fine(v[4])}`,
      },
    ];
  const one = s.many
    ? {
        k: [
          { ...A, n: 'radius of its eye', f: v => `bent like a ball of radius ${ball(v)}` },
          { id: 'D', n: 'width of each lens', a: s.D / 20, b: s.D * 20, s: s.D, log: 1, l: 1, f: v => `each lens ${um(v)} wide` },
          x,
        ],
        d: [
          ['eye', 'its eye is bent like a ball of radius', v => ball(v), wide, 'A'],
          ['deep', 'so its lenses must be at least', v => um(v) + ' wide ≈', () => NaN, 'A'],
          ['grain', 'and from one lens to the next it is', v => angle(v), () => NaN, 'D'],
          ...last,
        ],
        l: [
          {
            eq: 'lens² = ½ wave × radius',
            w: 'light bends round the edge of a small lens and blurs, so lenses cannot be made as small as one likes',
            lean: 'four_times_the_eye',
            proves:
              'A lens twice as wide goes with exactly four times the radius. So to see twice as sharply, such an eye must be four times as big.',
            assume: `That a lens spreads the light by one wave over its width, and that two lenses are enough for each such spread. The wave is that of green light, ${WAVE} µm. Over ${FE.bugs.n} insects here, sharpness grows as radius^${pm(FE.bugs)}; at the very limit it would be ½. The small ones take wider lenses than they must, to catch more light.`,
            src: [LA, HL],
            take: 'green light',
            now: (v, p) => `√(${WAVE / 2} µm × ${ball(p.A)}) = ${um(v[1])}`,
          },
          {
            eq: 'angle = lens ÷ radius',
            w: 'neighbours on a ball look out at slightly different angles',
            lean: 'light_sets_a_floor',
            proves:
              'For an eye of one size there is an angle that no lens can beat. Smaller ones blur, and wider ones stand too far apart.',
            assume: `That this part of the eye is a piece of a ball. The radius is worked out from the lens and the angle, which were measured in ${s.where}. Elsewhere the same eye sees less sharply.`,
            src: [HL, LA],
            take: s.where,
            now: (v, p) =>
              p.D / 1e3 / p.A >= WAVE / 2 / p.D
                ? `${um(p.D)} ÷ ${ball(p.A)} = ${angle(v[2])}`
                : `the blur is wider: ½ × ${WAVE} µm ÷ ${um(p.D)} = ${angle(v[2])}`,
          },
          ...laws,
        ],
        f: p => {
          const t = least(p.A, p.D);
          return [p.A, Math.sqrt((WAVE / 2) * p.A * 1e3), t, 1 / (2 * t), p.x * 1e3 * t * DEG];
        },
      }
    : {
        k: [
          { ...A, n: 'length of its eye', f: v => `an eye ${long(v)} long` },
          { id: 'q', n: 'depth for its length', a: 0.4, b: 0.9, s: s.f / s.A, l: 0, f: v => `${Math.round(v * 100)}% of it is depth ≈` },
          { id: 'g', n: 'width of a grain', a: s.grain / 30, b: s.grain * 30, s: s.grain, log: 1, l: 1, f: v => `a grain ${um(v)} wide ≈` },
          x,
        ],
        d: [
          ['eye', 'its eye is', v => long(v) + ' long', wide, 'A'],
          ['deep', 'from its lens to the back it is', v => long(v) + ' ≈', () => NaN, 'q'],
          ['grain', 'and there one grain covers', v => angle(v), () => NaN, 'g'],
          ...last,
        ],
        l: [
          {
            eq: 'depth = share × length',
            w: 'a longer eye throws a larger picture on its back wall',
            lean: 'twice_as_deep',
            proves: 'An eye twice as long, and built alike, is exactly twice as deep, so its picture is twice as large.',
            assume: `The share: ${DEEP.day} in animals of the day, ${DEEP.both} in those of day and night, ${DEEP.night} in those of the night, from 23 kinds ≈.${s.lit ? '' : ' When this one is awake is not in the table, so we took it from another list ≈.'}`,
            src: [VK],
            take: 'an eye built like others of its hours ≈',
            now: (v, p) => `${p.q.toFixed(2)} × ${long(p.A)} = ${long(v[1])}`,
          },
          {
            eq: 'angle = grain ÷ depth',
            w: 'the larger the picture, the smaller the part of the world that falls on one grain',
            lean: 'twice_as_deep_half_the_angle',
            proves: 'In an eye twice as deep, a grain of the same width covers exactly half the angle.',
            assume: `That grains are alike in all eyes, and they are not. The grain here is worked back from its sharpness: ${um(s.grain)}, where the middle mammal has ${um(FE.mammals.grain)}, the middle bird ${um(FE.birds.grain)} and we have ${um(2.1)} ≈. A grain is one cell that sees, or many wired together to see in the dark. If all were alike, sharpness would grow as length^1. We find ${pm(FE.mammals)} for ${FE.mammals.n} mammals and ${pm(FE.birds)} for ${FE.birds.n} birds; with relatives counted as relatives ${both(FE.mammals)} and ${both(FE.birds)}. Where the sharpness was worked out from the eye, its length is already in the sum. So the fair test is the ${FE.mammals_seen.n} mammals and ${FE.birds_seen.n} birds that were asked: ${pm(FE.mammals_seen)} and ${pm(FE.birds_seen)}. Among mammals a longer eye often has finer grains as well; for birds this is not settled.`,
            src: src,
            take: 'the grain that fits its sharpness ≈',
            now: (v, p) => `${um(p.g)} ÷ ${long(v[1])} = ${angle(v[2])}`,
          },
          ...laws,
        ],
        f: p => {
          const f = p.q * p.A,
            t = p.g / 1e3 / f / DEG;
          return [p.A, f, t, 1 / (2 * t), p.x * 1e3 * t * DEG];
        },
      };
  const c = {
    kd: 'see',
    id: 'see/' + s.id,
    eye: s,
    facet: s.many,
    sel: 'A',
    soft: 1,
    stopAt: null,
    ...one,
    lim: [],
    frame: (i, p, v = c.f(p)) => (c.d[i][0] === 'scene' ? mothSeen(v[4]) : eyeSeen(s)),
  };
  return c;
}
// the whole animal; of an insect nobody gave the weight, so it only fills the picture
export const eyeSeen = s => (s.many ? look(s, 1e-4) : seen(s, s.M));
const lg = Math.log10,
  best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x)),
  FIRST = [
    byEye['homo-sapiens'],
    best(EY, s => s.v),
    byEye['holcocephala-fusca'],
    byEye['equus-caballus'],
    byEye['felis-catus'],
    byEye['apis-mellifera'],
    byEye['athene-cunicularia'],
    byEye['mus-musculus'],
  ];
export const EYPICK = spreadOut(
  [...FIRST, ...EY],
  s => [lg(s.A), lg(s.v)],
  [[FIRST[0], 'you'], [FIRST[1], 'the sharpest'], [FIRST[2], 'many lenses'], ...FIRST.slice(3).map(s => [s, ''])],
  9,
);
// sees about as sharply, with another eye
export const eyeLike = (s, n) =>
  EY.filter(a => a !== s && (a.g !== s.g || Math.abs(lg(a.A / s.A)) > 0.15))
    .sort((a, b) => Math.abs(lg(a.v / s.v)) - Math.abs(lg(b.v / s.v)))
    .slice(0, n);
export { wt };
