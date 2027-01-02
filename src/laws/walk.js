// How long one stride lasts: 77 kinds of mammal and 31 of bird on film, and people. One length decides it: the leg. It hangs from the hip like a weight on a string,
// and the time of its swing grows with the square root of its length. On stiff legs the same root says how fast it can walk at most.
import D from '../data/walk.json';
import { stride } from '../data/sums.js';
import { slug, spreadOut } from './pack.js';
import { byBurn, wt } from './burn.js';
import { byBeat, seen, WHAT } from './beat.js';
import { byBreath } from './breath.js';
import { byDive } from './dive.js';
import { bySleep } from './sleep.js';
import { byEye } from './see.js';
import { byEar } from './hear.js';
import { byBird } from './birds.js';
import { G } from '../gait.js';
export const FK = D.fit,
  FB = D.fit.bird,
  SHARE = D.fit.share;
const LEES = ['Lees and others 2016', 'https://doi.org/10.1038/srep28825'],
  KILB = ['Kilbourne & Hoffman 2015', 'https://doi.org/10.5281/zenodo.4965150'],
  CATA = ['Catavitello and others 2018', 'https://doi.org/10.7554/eLife.38190'],
  SUN = ['Sun and others 2018', 'https://doi.org/10.7717/peerj.5517'],
  KRAM = ['Kram and others 1997', 'https://doi.org/10.1242/jeb.200.4.821'],
  BISH = ['Bishop and others 2018', 'https://doi.org/10.1371/journal.pone.0192172'],
  SCHA = ['Schaller 2008', 'https://archiv.ub.uni-heidelberg.de/volltextserver/8852/'],
  BOEH = ['Böhmer and others 2019', 'https://doi.org/10.1098/rsos.181588'],
  KSEP = ['Ksepka and others 2015', 'https://doi.org/10.1111/joa.12367'],
  JADW = ['Jadwiszczak 2001', 'https://journals.pan.pl/Content/110730/PDF/2001-2_147-158.pdf'],
  GOET = ['Goetz and others 2008', 'https://doi.org/10.1016/j.jbiomech.2007.11.022'],
  RUBE = ['Rubenson & Marsh 2009', 'https://doi.org/10.1152/japplphysiol.91115.2008'],
  USHER = ['Usherwood 2005', 'https://doi.org/10.1098/rsbl.2005.0312'];
export const FILMS = s => [s.n === 'Homo sapiens' ? SUN : LEES];
// half a swing of a leg that only hangs, from behind to in front, in seconds; share: it swings like a weight on a string this much of its length
export const loose = (L, g = G, share = SHARE) => stride({ L, g, share, q: 1, d: 0 })[2];
export const WA = D.a.map((a, i) => {
  const id = slug(a.n),
    s = { g: 'mammal', ...a, i, id, warm: true };
  s.bird = s.g === 'bird' ? byBird[id] : null;
  // how the group swings: the mammals, or the birds
  s.its = s.bird ? FB : FK;
  s.kin = s.bird
    ? null
    : byBurn[id] || byBeat[id]?.kin || byBreath[id]?.kin || byDive[id]?.kin || bySleep[id]?.kin || byEye[id]?.kin || byEar[id]?.kin;
  s.what = s.bird ? 'a bird' : (WHAT[a.ord] || (() => 'an animal'))(s);
  // what the leg needs in the air, against what it would need if it only hung
  s.q = (a.T * (1 - a.d)) / loose(a.L, G, s.its.share);
  s.top = stride({ L: a.L, g: G, share: s.its.share, q: s.q, d: a.d })[1];
  return s;
});
export const byWalk = Object.fromEntries(WA.map(s => [s.id, s]));
export const WAPT = (() => {
  const o = new Float32Array(WA.length * 3);
  WA.forEach((s, i) => o.set([s.L, s.T, i], i * 3));
  return o;
})();
const n2 = x => +x.toPrecision(2),
  n3 = x => +x.toPrecision(3);
export const legs = m => (m >= 0.995 ? n2(m) + ' m' : m >= 0.00995 ? n2(m * 100) + ' cm' : n2(m * 1e3) + ' mm'),
  time = t => (t >= 0.995 ? n2(t) + ' s' : n2(t).toFixed(t < 0.0995 ? 3 : 2) + ' s'),
  pace = v => `${v >= 0.995 ? n2(v) : n2(v).toFixed(2)} m/s`,
  down = d => Math.round(d * 100) + '%',
  // the stride of the middle walker with a leg of this length: of a mammal, or of a bird
  usual = (L, F = FK) => stride({ L, g: G, share: F.share, q: F.q[0], d: F.d[0] })[4];
const WORLDS = [
  [1.62, 'on the Moon'],
  [3.71, 'on Mars'],
  [G, 'on Earth'],
  [24.8, 'on Jupiter'],
];
export const world = g => WORLDS.find(w => Math.abs(g / w[0] - 1) < 0.03)?.[1];
// where the length of its leg comes from
const FROM = [
  'That leg was measured on its own kind',
  'That length comes from its own arm bones: a hind leg is about 1.8 times as long as upper arm and radius ≈',
  'That is the height of its hip on film, worked out from its speed ≈',
  'That leg is lent by its nearest measured relatives, for its weight ≈',
  'That leg is lent by its family, for its weight ≈',
  'No relative was measured, so that leg is only what its weight says ≈',
  'Of that leg only the lowest bone was measured on its own kind: the rest is as long as in its nearest measured relatives ≈',
];
// who measured the leg of a bird: its own, or the relatives that lend it
const LEGS = s =>
  s.fam === 'Spheniscidae'
    ? [s.lv ? JADW : KSEP]
    : /^(Cygnus|Anas)/.test(s.n)
      ? [BOEH]
      : /^(Branta|Anser|Casuarius|Apteryx|Rhea)/.test(s.n)
        ? [SCHA]
        : s.lv || !/^(Struthio|Dromaius)/.test(s.n)
          ? [BISH]
          : [BISH, SCHA];
export function walkChain(s) {
  const src = FILMS(s),
    F = s.its,
    b = s.bird,
    me = s.n === 'Homo sapiens',
    pm = f => f.power.toFixed(2) + ' ± ' + f.sure.toFixed(2);
  return {
    kd: 'walk',
    id: 'walk/' + s.id,
    walker: s,
    sel: 'L',
    soft: 1,
    stopAt: null,
    k: [
      { id: 'L', n: 'leg', a: s.L / 30, b: s.L * 30, s: s.L, log: 1, l: 0, f: v => `its leg is ${legs(v)} long${s.lv ? ' ≈' : ''}` },
      {
        id: 'g',
        n: 'how hard the ground pulls',
        a: 1,
        b: 30,
        s: G,
        log: 1,
        l: 1,
        f: v => (world(v) ? `it walks ${world(v)}` : `things fall ${+(v / G).toPrecision(2)}× as hard as on Earth`),
      },
      { id: 'q', n: 'how much its muscles hurry', a: 0.25, b: 1.5, s: s.q, log: 1, l: 2, f: v => `in the air for ${n2(v)} of that time` },
      { id: 'd', n: 'share on the ground', a: 0.5, b: 0.9, s: s.d, l: 3, f: v => `each foot is on the ground ${down(v)} of the time` },
    ],
    d: [
      [
        'leg',
        me ? 'our leg is' : b ? 'its leg is' : 'its hind leg is',
        v => legs(v) + (s.lv ? ' ≈' : ''),
        (v, p) => {
          const f = seen(s, s.M * (p.L / s.L) ** 3);
          return 8.46 / f.s.zoom / f.q;
        },
        'L',
      ],
      ['top', 'on stiff legs it can walk no faster than', v => pace(v) + ' ≈', () => NaN, 'L'],
      ['free', 'and if it only hung, it would swing forward in', v => time(v) + ' ≈', () => NaN, 'g'],
      ['air', 'but its muscles help, and it takes', v => time(v), () => NaN, 'q'],
      ['stride', 'so one whole stride lasts', v => time(v), () => NaN, 'd'],
    ],
    l: [
      {
        eq: 'limit = √(pull × leg)',
        w: 'its body goes over each standing leg in an arc; any faster, and its weight could not hold it down',
        lean: 'four_times_the_leg_twice_as_fast',
        proves: 'With legs four times as long it can walk exactly twice as fast, and not faster.',
        assume: `That the standing leg is as stiff as a stick. A bent leg can do a little more. ${me ? 'We start to run' : 'People start to run'} long before, at about 0.7 of this speed, and so they do when a harness makes them lighter. Nobody measured this limit on ${me ? 'the ten men whose stride we use' : 'this animal'}.`,
        src: [KRAM, USHER],
        take: 'stiff legs, and always one foot on the ground ≈',
        now: (v, p) => `√(${n3(p.g)} m/s² × ${legs(p.L)}) = ${pace(v[1])}, ${n2(v[1] * 3.6)} km an hour`,
      },
      {
        eq: `swing = π √(${F.share} leg ÷ pull)`,
        w: 'a longer leg swings more slowly, like a longer string with a weight on it',
        lean: 'four_times_the_leg_twice_the_swing',
        proves: 'A leg four times as long takes exactly twice as long for its swing.',
        assume: b
          ? `That its leg swings like a weight on a string ${F.share} times as long as thigh, shin and foot bone in one line ≈. Nobody hung up a whole one. We worked it out from two birds that were cut up and weighed: ${F.cut[0]} for an emu and ${F.cut[1]} for a guineafowl. ${FROM[s.lv]}. And a bird holds its thigh nearly still and walks with bent knees, so this is rough.`
          : `That a leg swings like a weight on a string ${SHARE} times as long. The hind legs of ${FK.legs} kinds, from a chipmunk to a horse, were hung up and swung: ${SHARE} is their mean, and the kinds lie between ${FK.span[0].toFixed(2)} and ${FK.span[1].toFixed(2)}. ${FROM[s.lv]}.`,
        src: b ? [GOET, RUBE, ...LEGS(s)] : [KILB, ...(s.lv === 2 ? [CATA] : [])],
        take: 'a stiff leg and a small swing ≈',
        now: (v, p) => `π √(${F.share} × ${legs(p.L)} ÷ ${n3(p.g)} m/s²) = ${time(v[2])}`,
      },
      {
        eq: 'air time = swing × hurry',
        w: 'muscles pull the leg forward sooner than it would fall',
        lean: 'four_times_the_pull_half_the_time',
        proves: 'To bring the same leg forward in half the time, it must be pulled four times as hard.',
        assume: `The time in the air was measured on film. ${b ? 'A bird is no mere pendulum either' : 'Nobody is a mere pendulum'}: the middle ${b ? 'bird' : 'walker'} needs ${F.q[0].toFixed(2)} of the free swing, and eight in ten need ${F.q[1].toFixed(2)} to ${F.q[2].toFixed(2)}. Single kinds lie between ${F.ends[0].toFixed(2)} and ${F.ends[1].toFixed(2)}${b ? '; the slowest, a hen and a chukar, stroll and do not hurry at all' : ', with no clear trend by size'}. For that, muscles and weight together must pull about ${n2(1 / F.q[0] ** 2)} times as hard as the weight alone ≈.`,
        src,
        take: 'muscles that pull like a spring ≈',
        now: (v, p) => `${time(v[2])} × ${n2(p.q)} = ${time(v[3])}; pulled ${n2(1 / p.q ** 2)} times as hard as by its weight alone`,
      },
      {
        eq: 'stride = air time ÷ its share',
        w: 'the rest of the time the foot stands and carries',
        lean: 'half_the_share_in_the_air_twice_the_stride',
        proves: 'The same swing at half the share in the air makes a stride exactly twice as long.',
        assume: `How long a foot stands was measured on the same films${s.k > 1 ? `, ${s.k} of them for this kind` : ''}, of animals that chose their own pace. ${b ? `Over all ${F.n} kinds of bird the stride grows as leg^${F.byleg[0].toFixed(2)}, somewhere between ${F.byleg[1].toFixed(2)} and ${F.byleg[2].toFixed(2)}; a pure swing says 0.5. The ${F.own[0]} whose own leg was measured give ${F.own[1].toFixed(2)}, between ${F.own[2].toFixed(2)} and ${F.own[3].toFixed(2)}. In birds weight and leg do not go together as in mammals: the leg tells ${down(F.tells[0])} of the differences between their strides, the weight ${down(F.tells[1])}.` : `Over all ${FK.stride.n} kinds the stride grows as leg^${FK.byleg[0].toFixed(2)}, somewhere between ${FK.byleg[1].toFixed(2)} and ${FK.byleg[2].toFixed(2)}; a pure swing says 0.5. The ${FK.own[0]} whose own leg was measured give only ${FK.own[1].toFixed(2)}, between ${FK.own[2].toFixed(2)} and ${FK.own[3].toFixed(2)}. By weight it grows as weight^${pm(FK.stride)}, and with relatives counted as relatives ${FK.stride.kin.map(x => x.toFixed(2)).join(' to ')}.`}`,
        src,
        take: null,
        now: (v, p) => `${time(v[3])} ÷ (1 − ${n2(p.d).toFixed(2)}) = ${time(v[4])}`,
      },
    ],
    lim: [],
    f: p => stride({ ...p, share: F.share }), // written once, in proofs/Sums.lean
    // it walks by the sums on the page: as slowly as its leg, the ground and its muscles say
    frame: (i, p, v) => {
      const f = seen(s, s.M * (p.L / s.L) ** 3);
      return f.gait ? { ...f, gait: { ...f.gait, T: v[4], d: p.d } } : f;
    },
  };
}
export const walkSeen = s => seen(s, s.M);
const lg = Math.log10,
  LEAD = [
    'suricata-suricatta',
    'loxodonta-africana',
    'homo-sapiens',
    'giraffa-camelopardalis',
    'felis-catus',
    'hydrochoerus-hydrochaeris',
    'aptenodytes-forsteri',
    'dromaius-novaehollandiae',
  ].map(i => byWalk[i]);
export const WAPICK = spreadOut(
  WA,
  s => [lg(s.L) * 1.4, lg(s.T) * 1.6],
  [[LEAD[0], 'shortest leg'], [LEAD[1], 'slowest stride'], [LEAD[2], 'you'], ...LEAD.slice(3).map(s => [s, ''])],
  12,
);
// other bodies that step at about the same pace
export const walkLike = (s, n) => {
  const o = [];
  for (const a of WA.filter(a => a !== s).sort((a, b) => Math.abs(lg(a.T / s.T)) - Math.abs(lg(b.T / s.T)))) {
    if (o.length === n) break;
    if (a.fam !== s.fam && !o.some(b => b.fam === a.fam)) o.push(a);
  }
  return o;
};
export { wt };
