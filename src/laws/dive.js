// How long one breath lasts: the oxygen that a body takes along, in blood, muscle and lungs, against the fire that uses it.
// 23 mammals that dive, from a mole of 51 g to a sperm whale, and beside most of them the longest dive that anybody measured.
import D from '../data/dive.json';
import { slug, spreadOut } from './pack.js';
import { MAMMAL, wt, byBurn } from './burn.js';
import { byBeat, seen, WHAT, FROM_LIFE } from './beat.js';
import { byBreath, AIR1 } from './breath.js';
export const FD = D.fit,
  GRAM = 1.34, // mL of oxygen that a gram of the red stuff holds, in blood and in muscle
  AIR = 0.15, // of the air it dives with, so much is used as oxygen
  CARRY = 201; // mL of oxygen that a litre of human blood holds: 1.34 for each g, 150 g in a litre
export const LINK = {
  'McIntyre 2002': '10.1242/jeb.205.1.45',
  'McKean 1977': '10.1152/jappl.1977.42.4.545',
  'Willie 2015': '10.1038/jcbfm.2014.170',
  'Weise 2007': '10.1242/jeb.02643',
  'Gerlinsky 2013': '10.1007/s00360-013-0742-7',
  'Fowler 2007': '10.1111/j.1365-2435.2007.01295.x',
  'Hückstädt 2016': '10.1242/jeb.138677',
  'Eguchi 2005': '10.1111/j.1748-7692.2005.tb01228.x',
  'Burns 2007': '10.1007/s00360-007-0167-2',
  'Ponganis 1993': '10.1086/physzool.66.5.30163821',
  'Kooyman 1998': '10.1146/annurev.physiol.60.1.19',
  'Hassrick 2010': '10.1242/jeb.037168',
  'Fahlman 2023': '10.1111/mms.13045',
  'Noren 2016': '10.1242/jeb.143644',
  'Martin 1999': '10.1139/z99-129',
  'Velten 2013': '10.1242/jeb.081323',
  // a book and two free texts
  'Ponganis 2015': 'https://assets.cambridge.org/97805217/65558/excerpt/9780521765558_excerpt.pdf',
  'Tift 2016': 'https://escholarship.org/content/qt4bh062mq/qt4bh062mq.pdf',
  'Pittman 2011': 'https://www.ncbi.nlm.nih.gov/books/NBK54103/',
};
export const linkOf = k => [k, LINK[k].startsWith('http') ? LINK[k] : 'https://doi.org/' + LINK[k]];
export const DV = D.a.map((a, i) => {
  const id = slug(a.n),
    b = byBurn[id] || byBeat[id]?.kin || byBreath[id]?.kin,
    s = { ...a, i, id, g: 'mammal', warm: true, L: b?.L || 0, kin: b };
  s.what = WHAT[a.ord](s);
  s.fire = a.B ? a.B / a.M ** 0.75 : a.lent ? a.lent[0] : MAMMAL; // W, for one kilogram
  s.rest = a.mb * a.ms * GRAM + a.air * AIR; // mL of oxygen in muscle and lungs, for each kg
  s.store = a.b * a.hb * GRAM * 1e-3 + s.rest;
  s.last = lasts(s.store, s.fire, a.M);
  // the longest dive against what the calm fire allows
  s.times = a.long ? a.long / s.last : 0;
  return s;
});
export const byDive = Object.fromEntries(DV.map(s => [s.id, s]));
// minutes that a store lasts: mL for each kg, W of one kilogram, kg
export function lasts(store, w, M) {
  return (store * M) / ((60 * w * M ** 0.75) / AIR1);
}
export const DVPT = (() => {
  // only what was measured is a dot
  const L = DV.filter(s => s.long),
    o = new Float32Array(L.length * 3);
  L.forEach((s, i) => o.set([s.M, s.long, s.i], i * 3));
  return o;
})();
const n2 = x => +x.toPrecision(2),
  n3 = x => +x.toPrecision(3);
export const min = t =>
    t < 0.995 ? n2(t * 60) + ' s' : t >= 99.5 ? n2(t).toLocaleString('en-US') + ' minutes' : n2(t) + (n2(t) === 1 ? ' minute' : ' minutes'),
  // what was measured is said as it was
  timed = t => (t < 0.995 ? n2(t * 60) + ' s' : n3(t) + ' minutes'),
  gas = v =>
    v >= 995
      ? n2(v / 1e3).toLocaleString('en-US') + (n2(v / 1e3) === 1 ? ' litre' : ' litres')
      : v >= 0.995
        ? n2(v) + ' mL'
        : n2(v * 1e3) + ' µL';
const neg = x => x.toFixed(2).replace('-', '−');
export function diveChain(s) {
  const own = s.B > 0,
    wide = (v, p) => {
      const f = seen(s, p.M);
      return 8.46 / f.s.zoom / f.q;
    },
    by = s.by.map(linkOf),
    lent = [
      s.no.includes('b') && 'how much blood it has',
      s.no.includes('m') && 'how much of it is muscle',
      s.no.includes('a') && 'the air it takes along',
      !own && 'its fire',
    ].filter(Boolean),
    not = lent.length
      ? ` Not measured in this kind, and lent by its kin or by a rule ≈: ${lent.join(', ').replace(/, (?=[^,]*$)/, ' and ')}.`
      : '';
  const c = {
    kd: 'dive',
    id: 'dive/' + s.id,
    diver: s,
    sel: 'M',
    soft: 1,
    stopAt: null,
    k: [
      { id: 'M', n: 'weight', a: s.M / 1e4, b: s.M * 1e4, s: s.M, log: 1, l: null, f: v => 'weighs ' + wt(v) },
      { id: 'hb', n: 'red stuff in the blood', a: 40, b: 400, s: s.hb, log: 1, l: 0, f: v => `${Math.round(v)} g of red stuff in a litre` },
      {
        id: 'b',
        n: 'blood',
        a: 20,
        b: 500,
        s: s.b,
        log: 1,
        l: 1,
        f: v => `${n3(v)} mL of blood for each kg${s.no.includes('b') || Math.abs(v - s.b) > 1e-9 ? ' ≈' : ''}`,
      },
      { id: 'r', n: 'oxygen in muscle and lungs', a: 1, b: 200, s: s.rest, log: 1, l: 2, f: v => `${n2(v)} mL more in muscle and lungs ≈` },
      { id: 'w', n: 'fire', a: 0.3, b: 30, s: s.fire, log: 1, l: 3, f: v => `fire ${n2(v / MAMMAL)}× the middle one${own ? '' : ' ≈'}` },
    ],
    d: [
      ['self', 'it weighs', wt, wide, 'M'],
      ['hold', 'a litre of its blood holds', v => gas(v), () => NaN],
      ['blood', 'so its blood takes along', v => gas(v) + ' ≈', () => NaN],
      ['all', 'and with muscle and lungs', v => gas(v) + ' ≈', () => NaN],
      ['last', 'so at rest one breath lasts', v => min(v) + ' ≈', () => NaN],
    ],
    l: [
      {
        eq: 'red stuff × 1.34',
        w: 'each gram of its red stuff holds 1.34 mL ≈, so richer blood holds more',
        lean: 'twice_as_rich',
        proves: 'Twice the red stuff holds exactly twice the oxygen.',
        assume: `That each gram holds ${GRAM} mL, as measured in humans, and that all of it is filled at the start. A litre of human blood has 150 g, and holds ${CARRY} mL.`,
        src: [linkOf('Pittman 2011'), ...by],
        take: 'blood that is full of oxygen',
        now: (v, p) => `${Math.round(p.hb)} g × ${GRAM} mL = ${gas(v[1])}`,
      },
      {
        eq: 'blood × weight',
        w: 'a good diver has much more blood for its weight than we do',
        lean: 'sixteen_times_aboard',
        proves: 'Sixteen times the weight takes along exactly sixteen times the oxygen, if it is built the same.',
        assume: `That each kilogram has the same share of blood in a small one and in a big one of its kind.${not}`,
        src: by,
        take: 'the blood of a grown one',
        now: (v, p) => `${gas(v[1])} × ${n3(p.b)} mL × ${wt(p.M)} ÷ 1,000 = ${gas(v[2])}`,
      },
      {
        eq: 'blood + muscle + lungs',
        w: 'muscle has a red stuff of its own, and lungs bring air',
        lean: 'three_tanks',
        proves: 'The three stores add up, and what they make together grows exactly as the weight, like each of them.',
        assume: `That muscle holds ${GRAM} mL for each gram of its red stuff, and that 15% of the air is used. Muscle was measured where it swims, so for the whole body it may be too much ≈. No body can use the last of it, so this is the most it can be.${not}`,
        src: by,
        take: 'all tanks full',
        now: (v, p) => `${gas(v[2])} + ${n2(p.r)} mL × ${n3(p.M)} = ${gas(v[3])}`,
      },
      {
        eq: 'on board ÷ fire',
        w: 'the fire uses it up, more slowly in a bigger body',
        lean: 'stays_twice',
        proves:
          'Sixteen times the weight, with as much oxygen in each kilogram: it can stay under for exactly twice as long. Twice the oxygen, or half the fire, does the same.',
        assume: `That it burns as at rest, and that the power is ¾. Swimming costs more; a diver that shuts off its blood and slows its heart burns less. The longest dives of ${FD.long.n} kinds grow as weight^${neg(FD.long.power)} ± ${neg(FD.long.sure)}, faster than the ¼ that follows here: the big ones also carry more for each kilogram, and some turn their fire far down.${not}`,
        src: [FROM_LIFE, ...by],
        take: 'a calm fire',
        now: (v, p) => `${gas(v[3])} ÷ ${gas((60 * p.w * p.M ** 0.75) / AIR1)} a minute = ${min(v[4])}`,
      },
    ],
    lim: [],
    f: p => {
      const hold = p.hb * GRAM,
        blood = (hold * p.b * p.M) / 1e3,
        all = blood + p.r * p.M;
      return [p.M, hold, blood, all, all / ((60 * p.w * p.M ** 0.75) / AIR1)];
    },
    frame(i, p) {
      const n = c.d[i][0];
      return seen(s, p.M, n === 'hold' || n === 'all' ? { cam: [-0.75, 0.2, 11] } : {});
    },
  };
  return c;
}
const lg = Math.log10,
  best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x)),
  LONG = DV.filter(s => s.long),
  FIRST = ['homo-sapiens', best(LONG, s => s.long).id, best(LONG, s => -s.M).id, 'castor-canadensis', 'mirounga-angustirostris'].map(
    i => byDive[i],
  );
export const DVPICK = spreadOut(
  [...FIRST, ...LONG],
  s => [lg(s.M), 2 * lg(s.long)],
  [
    [FIRST[0], 'you'],
    [FIRST[1], 'the longest here'],
    [FIRST[2], 'the smallest'],
    [FIRST[3], ''],
    [FIRST[4], ''],
  ],
  6,
);
// about as long under, at quite another weight
export const diveLike = (s, n) =>
  DV.filter(a => a !== s && Math.abs(lg(a.M / s.M)) > 0.3)
    .sort((a, b) => Math.abs(lg(a.store / s.store)) - Math.abs(lg(b.store / s.store)))
    .slice(0, n);
