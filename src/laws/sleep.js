// How long a mammal sleeps: 89 kinds, from an elephant to a bat. The brain wears while it is awake and mends asleep, so the two must be even.
// A bigger brain burns more slowly in every gram, so an hour awake costs a big animal less sleep.
import D from '../data/sleep.json';
import { slug, spreadOut } from './pack.js';
import { wt, byBurn } from './burn.js';
import { byBeat, seen, WHAT, FROM_LIFE, years } from './beat.js';
import { byBreath } from './breath.js';
import { byDive } from './dive.js';
export const FS = D.fit,
  NEED = FS.brain.at, // hours asleep for each hour awake, of the middle one, with a brain of one gram
  SIZE = FS.size.at, // g of brain of the middle one, at 1 kg
  OLD = FS.life.at, // years of the longest life of the middle one, at 1 kg
  DAY = 24;
export const PAPER = {
  'Zaid 2022': '10.1093/sleep/zsac114',
  'Lyamin & Chetyrbok 1992': '10.1016/0304-3940(92)90279-g',
  'Rattenborg 2008': '10.1098/rsbl.2008.0203',
  'Malungo 2021': '10.1016/j.ibneur.2021.02.005',
  'Zhao 2010': '10.1016/j.bbr.2009.12.027',
  'Dijk & Daan 1989': '10.1007/BF00619195',
  'Kruger 2016': '10.1159/000444742',
  'Tobler & Schwierin 1996': '10.1046/j.1365-2869.1996.00010.x',
  'Yetish 2015': '10.1016/j.cub.2015.09.046',
  'Gravett 2017': '10.1371/journal.pone.0171903',
  'Hsieh 2008': 'https://pubmed.ncbi.nlm.nih.gov/18788649/',
  'Kendall-Bar 2023': '10.1126/science.adf0566',
  'Davimes 2018': '10.1093/sleep/zsy038',
  'Tobler & Deboer 2001': 'https://pubmed.ncbi.nlm.nih.gov/11247050/',
  'Kruger 2024': '10.1002/jez.2839',
  'Lyamin 2022': '10.1093/sleep/zsab199',
  'Mukhametov 1992': '10.1007/BF01923447',
  // the table, its idea, and what is said beside a number
  'Savage & West 2007': '10.1073/pnas.0610080104',
  'Harding 2022': '10.1093/sleep/zsac064',
  'Lyamin 2002': '10.1016/s0166-4328(01)00346-1',
  'the seals’ own data': '10.7291/D1ZT2B',
};
export const paperOf = k => [k, (PAPER[k].startsWith('http') ? '' : 'https://doi.org/') + PAPER[k]],
  TRAITS = ['Herberstein 2022', 'https://doi.org/10.1038/s41597-022-01364-9'],
  short = who => who.replace(' and others', '');
const TABLE = paperOf('Savage & West 2007');
export const SL = D.a.map((a, i) => {
  const id = slug(a.n),
    b = byBurn[id] || byBeat[id]?.kin || byBreath[id]?.kin || byDive[id]?.kin,
    s = { ...a, i, id, g: 'mammal', warm: true, L: b?.L || 0, kin: b, brain: a.g };
  s.what = WHAT[a.ord](s);
  s.mind = a.g || (a.lent ? a.lent[0] : SIZE) * a.M ** 0.75; // g of brain
  s.cost = a.h / (DAY - a.h); // hours asleep for each hour awake
  s.need = s.cost * s.mind ** 0.25;
  // what the middle one of its weight would sleep
  s.usual = asleep(FS.all.at / a.M ** 0.1875);
  return s;
});
export const bySleep = Object.fromEntries(SL.map(s => [s.id, s]));
// hours of a day, if each hour awake costs so many hours asleep
export function asleep(r) {
  return (DAY * r) / (1 + r);
}
export const SLPT = (() => {
  const o = new Float32Array(SL.length * 3);
  SL.forEach((s, i) => o.set([s.M, 1 / s.cost, i], i * 3));
  return o;
})();
const n2 = x => +x.toPrecision(2),
  n3 = x => +x.toPrecision(3);
export const hours = h => n2(h) + (n2(h) === 1 ? ' hour' : ' hours'),
  // what was measured is said as it was
  slept = h => n3(h) + ' hours',
  mins = m => (m >= 99.5 ? n2(m / 60) + ' hours' : n2(m) + ' minutes'),
  brainwt = g => (g >= 995 ? n2(g / 1e3) + ' kg' : g >= 0.995 ? n2(g) + ' g' : n2(g * 1e3) + ' mg');
const neg = x => x.toFixed(2).replace('-', '−'),
  pm = f => neg(f.power) + ' ± ' + f.sure.toFixed(2),
  both = f => f.kin.map(neg).join(' to ');
// where its hours come from
export const wokeBy = s => {
  const o = s.of[0];
  return o[4] ? [paperOf(short(o[4]))] : [TABLE];
};
export function sleepChain(s) {
  const own = s.brain > 0,
    long = s.y > 0,
    wide = (v, p) => {
      const f = seen(s, p.M);
      return 8.46 / f.s.zoom / f.q;
    },
    from = wokeBy(s),
    grams = s.b === 1 ? TRAITS : TABLE;
  const c = {
    kd: 'sleep',
    id: 'sleep/' + s.id,
    sleeper: s,
    sel: 'M',
    soft: 1,
    stopAt: null,
    k: [
      { id: 'M', n: 'weight', a: s.M / 1e4, b: s.M * 1e4, s: s.M, log: 1, l: null, f: v => 'weighs ' + wt(v) },
      {
        id: 'q',
        n: 'size of its brain',
        a: 0.4,
        b: 400,
        s: s.mind / s.M ** 0.75,
        log: 1,
        l: 0,
        f: v => `a brain ${n2(v / SIZE)}× that of the middle one${own ? '' : ' ≈'}`,
      },
      {
        id: 'k',
        n: 'need for sleep',
        a: s.need / 30,
        b: s.need * 30,
        s: s.need,
        log: 1,
        l: 1,
        f: v => `needs ${n2(v / NEED)}× the sleep of the middle one ≈`,
      },
      ...(long
        ? [
            {
              id: 'y',
              n: 'length of life',
              a: s.y / s.M ** 0.25 / 10,
              b: (s.y / s.M ** 0.25) * 10,
              s: s.y / s.M ** 0.25,
              log: 1,
              l: 3,
              f: v => `lives ${n2(v / OLD)}× as long as the middle one`,
            },
          ]
        : []),
    ],
    d: [
      ['self', 'it weighs', wt, wide, 'M'],
      ['brain', 'its brain weighs', v => brainwt(v) + (own ? '' : ' ≈'), () => NaN],
      ['cost', 'an hour awake costs it', v => mins(v) + ' ≈', () => NaN],
      ['day', 'so each day it sleeps', v => slept(v), () => NaN],
      ...(long ? [['life', 'and in its longest life', v => years(v) + ' ≈', () => NaN]] : []),
    ],
    l: [
      {
        eq: 'brain ∝ weight^¾',
        w: 'a bigger body has a bigger brain, but not by as much',
        lean: 'eight_for_sixteen',
        proves:
          'Sixteen times the weight has exactly eight times the brain, if the power is ¾. It is the same sum as for the fire of a body.',
        assume: `That the power is ¾. We find ${pm(FS.size)} for ${FS.size.n} kinds here whose brain was weighed. Most stand within ${FS.size.off} times of it.${own ? '' : ` The brain of this one was not, so it is lent by ${s.lent ? `${s.lent[1] > 1 ? `${s.lent[1]} kinds` : 'one kind'} of its ${s.lent[2] ? 'wider kin' : 'family'}` : 'the middle mammal'} ≈.`}`,
        src: own ? [grams] : [TRAITS],
        take: 'a grown one of this kind',
        now: (v, p) => `${n2(p.q)} g × (${wt(p.M)} ÷ 1 kg)^¾ = ${brainwt(v[1])}`,
      },
      {
        eq: 'need ÷ brain^¼',
        w: 'in a bigger brain, an hour awake wears each gram less',
        lean: 'half_as_often',
        proves: 'A brain sixteen times as heavy needs exactly half as much sleep for each hour awake, if the power is −¼.',
        assume: `The idea of Savage & West: the brain wears as fast as it burns, sleep mends it at one and the same pace in all, and a gram of a big brain burns more slowly. We find ${pm(FS.brain)} against the brain for ${FS.brain.n} kinds, and the −0.25 of the idea lies within that. Against the weight it is ${pm(FS.all)} for ${FS.all.n} kinds, where brain and body together say −0.19. Counted as relatives it is ${both(FS.all)}, so it is not settled. Most kinds stand within ${FS.all.off} times of the line: what an animal eats, and where it hides, says about as much as its weight.`,
        src: [TABLE, ...from.filter(f => f !== TABLE)],
        take: 'the sleep of its kind as it was measured',
        now: (v, p) => `${n2(p.k)} hours ÷ (${brainwt(v[1])} ÷ 1 g)^¼ = ${mins(v[2])}`,
      },
      {
        eq: 'awake × cost = asleep',
        w: 'what is worn by day must be mended by night',
        lean: 'the_day_closes',
        proves: 'Whatever an hour awake costs, there is one night that pays for the day exactly, and it is always shorter than 24 hours.',
        assume: `That each day pays for itself. Animals can borrow for a while: wild elephants stayed awake for up to 46 hours, and a seal that sleeps two hours a day at sea sleeps long on land.${NOTES[s.id] ? ' ' + NOTES[s.id][0] : ''}`,
        src: [...from, ...(NOTES[s.id]?.[1] || []), paperOf('Gravett 2017'), paperOf('the seals’ own data')].filter(
          (f, i, L) => L.findIndex(q => q[0] === f[0]) === i,
        ),
        take: 'an ordinary day',
        now: v => `${DAY} × ${n3(v[2])} ÷ (60 + ${n3(v[2])}) = ${slept(v[3])}`,
      },
      ...(long
        ? [
            {
              eq: 'life × share asleep',
              w: 'a big animal sleeps less each day, but it has more days',
              lean: 'twice_the_life',
              proves: 'Twice the life, with the same nights, is exactly twice the time asleep.',
              assume: `That it sleeps alike when young and old, in summer and in winter, which is not so: the young sleep more. ${years(s.y)} is the longest life on record for its kind, not the usual one. Over ${FS.life.n} kinds, the years asleep grow as weight^${pm(FS.life)}: a mouse sleeps half its life, but all the sleep of an elephant’s life is longer ≈.`,
              src: [FROM_LIFE, ...from],
              take: 'the oldest one known',
              now: (v, p) => `${years(p.y * p.M ** 0.25)} × ${n3(v[3])} ÷ ${DAY} = ${years(v[4])}`,
            },
          ]
        : []),
    ],
    lim: [],
    f: p => {
      const g = p.q * p.M ** 0.75,
        r = p.k / g ** 0.25,
        h = asleep(r);
      return long ? [p.M, g, 60 * r, h, (p.y * p.M ** 0.25 * h) / DAY] : [p.M, g, 60 * r, h];
    },
    frame(i, p) {
      const n = c.d[i][0];
      return seen(s, p.M, n === 'day' || n === 'life' ? { cam: [-0.75, 0.2, 11] } : {});
    },
  };
  return c;
}
// what must be said beside a number, and who says it
const half = kin => [
  `${kin} can sleep with one half of the brain while the other half wakes, so what counts as an hour asleep is less clear than in us.`,
  [paperOf('Lyamin 2002')],
];
export const NOTES = {
  'myotis-lucifugus': [
    'The number for this bat is old, comes from the summary of a talk, and was taken at 33 °C; where it is cooler it may sleep in another way.',
    [paperOf('Harding 2022')],
  ],
  'mirounga-angustirostris': [
    'Two hours is the middle of seven months at sea. On land the same seals sleep about 10 hours.',
    [paperOf('the seals’ own data')],
  ],
  'homo-sapiens': [
    'This is people in three places without electric light, by a watch that feels every move: between 5.7 and 7.1 hours, more in winter than in summer.',
    [],
  ],
  'oryx-leucoryx': ['It slept 6.7 hours in winter and 3.8 in the hot summer; this is the middle.', []],
  'loxodonta-africana': ['These were two wild mothers that lead their herds, by an implant in the trunk.', []],
  'tursiops-truncatus': half('Dolphins'),
  'phocoena-phocoena': half('Porpoises'),
  'globicephala-macrorhynchus': half('Whales'),
};
const lg = Math.log10,
  best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x)),
  FIRST = [
    bySleep['homo-sapiens'],
    best(SL, s => s.h),
    best(SL, s => s.M),
    bySleep['panthera-leo'],
    bySleep['bradypus-variegatus'],
    bySleep['equus-caballus'],
  ];
export const SLPICK = spreadOut(
  [...FIRST, ...SL],
  s => [lg(s.M), 2 * lg(s.cost)],
  [
    [FIRST[0], 'you'],
    [FIRST[1], 'sleeps longest'],
    [FIRST[2], 'the heaviest'],
    [FIRST[3], ''],
    [FIRST[4], ''],
    [FIRST[5], ''],
  ],
  9,
);
// sleeps about as long, at quite another weight
export const sleepLike = (s, n) =>
  SL.filter(a => a !== s && Math.abs(lg(a.M / s.M)) > 0.5)
    .sort((a, b) => Math.abs(a.h - s.h) - Math.abs(b.h - s.h))
    .slice(0, n);
