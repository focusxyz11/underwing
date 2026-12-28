// How often a mammal breathes at rest: 97 kinds, from a shrew to a fin whale. One law on land and at sea, but at sea a seventh of the breaths.
import D from '../data/breath.json';
import { slug, spreadOut } from './pack.js';
import { MAMMAL, wt, watt, byBurn } from './burn.js';
import { byBeat, seen, WHAT, COLLECTED, PACE } from './beat.js';
export const FA = D.fit,
  LAND = FA.land.at, // breaths a minute of the middle land mammal, at 1 kg
  SEA = FA.sea.at, // and of the middle one at sea
  SHALLOW = FA.air.at, // mL of air in each breath for each kg, on land
  DEEP = FA.deep.at, // and at sea
  OX = 0.2095, // of all air, so much is oxygen
  AIR1 = 20.1; // J from each mL of oxygen
export const LU = D.a.map((a, i) => {
  const id = slug(a.n),
    b = byBurn[id] || byBeat[id]?.kin,
    s = { ...a, i, id, g: 'mammal', warm: true, L: b?.L || 0, kin: b };
  s.what = WHAT[a.ord](s);
  s.pace = a.f * a.M ** 0.25;
  // against the middle one of its own world
  s.r = s.pace / (a.sea ? SEA : LAND);
  return s;
});
export const byBreath = Object.fromEntries(LU.map(s => [s.id, s]));
export const LUPT = (() => {
  const o = new Float32Array(LU.length * 3);
  LU.forEach((s, i) => o.set([s.M, 60 / s.f, i], i * 3));
  return o;
})();
const n2 = x => +x.toPrecision(2),
  n3 = x => +x.toPrecision(3);
export const rate = f =>
    f >= 99.5 ? Math.round(f) + ' times a minute' : f >= 0.995 ? n2(f) + ' times a minute' : `once in ${n2(1 / f)} minutes`,
  wait = t => (t >= 99.5 ? n2(t / 60) + ' minutes' : n2(t) + ' s'),
  litre = x => x.toLocaleString('en-US') + (x === 1 ? ' litre' : ' litres'),
  room = v => (v >= 995 ? litre(n2(v / 1e3)) : v >= 0.995 ? n2(v) + ' mL' : n2(v * 1e3) + ' µL'),
  count = n => n2(n) + '',
  part = q => (q >= 9.95 ? Math.round(q) : n2(q)) + '%';
const FL = ['Fahlman 2025', 'https://doi.org/10.1113/EP091868'],
  // one kind at a time
  PAPER = {
    'Tu and others 2021': '10.3389/fphar.2021.746053',
    'de Jong and others 2024': '10.3390/v16071022',
    'Noble and others 2017': '10.3389/fphys.2017.00854',
    'Raza and others 2023': '10.33899/ijvs.2022.135861.2538',
    'Getsy and others 2025': '10.1016/j.biopha.2025.117847',
    'Bishop and others 2022': '10.7554/eLife.71647',
    'Zhang and others 2024': '10.1038/s41598-024-63994-w',
    'Murakami and others 2026': '10.1109/lsens.2026.3686808',
    'Chetboul and others 2025': '10.3389/fvets.2025.1667355',
    'Hollers and others 2026': '10.1093/conphys/coag041',
    'Karasek and others 2026': '10.1111/mms.70270',
  },
  JO = ['Jones 2009', 'https://doi.org/10.1890/08-1494.1'];
// who collected the numbers behind its breath, or measured it
export const airOf = s => {
  const u = s.of.filter(o => o[2] === s.s);
  return [...new Set(u.map(o => (o[4] === 'o' ? o[3] : o[4])))].map(k =>
    k === 'H' ? COLLECTED.H : k === 'F' ? FL : [k.replace(' and others', ''), 'https://doi.org/' + PAPER[k]],
  );
};
const neg = x => x.toFixed(2).replace('-', '−'),
  pm = f => neg(f.power) + ' ± ' + f.sure.toFixed(2),
  both = f => f.kin.map(neg).join(' to ');
export function breathChain(s) {
  const own = s.B > 0,
    air0 = s.v ? s.v[0] : s.sea ? DEEP : SHALLOW,
    W = s.sea ? 'at sea' : 'on land',
    F = s.sea ? FA.sea : FA.land,
    wide = (v, p) => {
      const f = seen(s, p.M);
      return 8.46 / f.s.zoom / f.q;
    };
  const c = {
    kd: 'breath',
    id: 'breath/' + s.id,
    air: s,
    sel: 'M',
    soft: 1,
    stopAt: null,
    k: [
      { id: 'M', n: 'weight', a: s.M / 1e4, b: s.M * 1e4, s: s.M, log: 1, l: null, f: v => 'weighs ' + wt(v) },
      {
        id: 'c',
        n: 'pace',
        a: s.pace / 12,
        b: s.pace * 12,
        s: s.pace,
        log: 1,
        l: 0,
        f: v => `${n2(v / LAND)}× as often as the middle one on land`,
      },
      {
        id: 'v',
        n: 'depth of a breath',
        a: 1.5,
        b: 150,
        s: air0,
        log: 1,
        l: 1,
        f: v => `${n2(v)} mL of air a breath for each kg${s.v && Math.abs(v - s.v[0]) < 1e-9 ? '' : ' ≈'}`,
      },
      {
        id: 'h',
        n: 'heart',
        a: PACE / 8,
        b: PACE * 8,
        s: s.h ? s.h * s.M ** 0.25 : PACE,
        log: 1,
        l: 3,
        f: v => `a heart ${n2(v / PACE)}× as fast as the middle one${s.h ? '' : ' ≈'}`,
      },
      {
        id: 'w',
        n: 'fire',
        a: 0.3,
        b: 30,
        s: own ? s.B / s.M ** 0.75 : s.lent ? s.lent[0] : MAMMAL,
        log: 1,
        l: 4,
        f: v => `a fire ${n2(v / MAMMAL)}× the middle mammal’s${own ? '' : ' ≈'}`,
      },
    ],
    d: [
      ['self', 'it weighs', wt, wide, 'M'],
      ['rate', 'breaths at rest', v => (v >= 99.5 ? Math.round(v) : n2(v)) + ' a minute', wide],
      ['air', 'air in each breath', v => room(v) + (s.v ? '' : ' ≈'), () => NaN],
      ['minute', 'so in a minute it moves', v => room(v) + (s.v ? '' : ' ≈'), () => NaN],
      ['hb', 'heartbeats in each breath', v => count(v) + (s.h ? '' : ' ≈'), () => NaN],
      ['kept', 'of the oxygen it breathes in, it keeps', v => part(v) + ' ≈', () => NaN],
    ],
    l: [
      {
        eq: 'pace ÷ weight^¼',
        w: s.sea ? 'a bigger body breathes less often, and at sea a seventh as often as on land' : 'a bigger body breathes less often',
        lean: 'half_as_often',
        proves: 'Sixteen times the weight breathes exactly half as often, if the power is −¼.',
        assume: `That the power is −¼. ${s.sea ? 'At sea' : 'On land'} we find ${pm(F)} for ${F.n} kinds, and ${both(F)} with relatives counted as relatives, so it is not settled. ${s.sea ? 'On land' : 'At sea'} it is ${pm(s.sea ? FA.land : FA.sea)}: the same rule, but at sea with a seventh of the breaths. Most kinds stand within ${F.off} times of it.${s.w ? ' The paper gives no weight for this one, so it has the usual one of its kind ≈.' : ''}`,
        src: airOf(s),
        take: 'an animal that is awake and calm',
        now: (v, p) => `${n3(p.c)} ÷ (${wt(p.M)} ÷ 1 kg)^¼ = ${n2(v[1])} a minute`,
      },
      {
        eq: 'air × weight',
        w: 'a big chest takes in more with each breath, as much more as the body weighs',
        lean: 'blood_keeps_up',
        proves:
          'Sixteen times the air, half as often, is eight times as much each minute: just as much more as the fire of a body sixteen times heavier needs. It is the same sum as for the blood of a heart.',
        assume: `That each breath is the same share of the body: ${n2(SHALLOW)} mL for each kg on land and ${n2(DEEP)} at sea ≈. It was measured on ${FA.air.n} kinds on land and ${FA.deep.n} at sea, and the powers there are ${pm(FA.air)} and ${pm(FA.deep)}.${s.v ? ` This one was measured itself, by ${s.v[1]}.` : ` This one was not, so it has the middle one ${W} ≈.`}`,
        src: [COLLECTED.H],
        take: 'an animal at rest',
        now: (v, p) => `${n2(p.v)} mL × ${wt(p.M).replace(/ (k?g|mg|t)$/, ' $1')} = ${room(v[2])}`,
      },
      {
        eq: 'breath × pace',
        w: s.sea ? 'few deep breaths can do the work of many shallow ones' : 'many shallow breaths can do the work of a few deep ones',
        lean: 'deep_and_slow',
        proves: 'A breath that is any number of times deeper, taken as many times less often, moves exactly the same air.',
        assume: `Nothing new for the sum. Measured, the sea does not quite make up for it: a seventh of the breaths, each ${n2(DEEP / SHALLOW)} times as deep, move ${part((100 * SEA * DEEP) / (LAND * SHALLOW))} of the air ≈.`,
        src: [COLLECTED.H, ...airOf(s)],
        take: 'even breaths',
        now: (v, p) => `${room(v[2])} × ${n2(v[1])} = ${room(v[3])}`,
      },
      {
        eq: 'heart ÷ breath',
        w: s.sea
          ? 'the weight falls out: at sea a heart beats some thirty times for each breath, in a seal and in a whale'
          : 'the weight falls out: on land a heart beats about four times for each breath, in a small body and in a big one',
        lean: 'same_beats_each_breath',
        proves: 'If both slow down as weight^¼, the number of heartbeats in one breath is exactly the same at every weight.',
        assume: `That both have the power −¼. Where both were measured on one kind, a breath holds ${n2(FA.beats.at)} beats in the middle on land (${FA.beats.n} kinds, eight in ten between ${FA.beats.span.map(n2).join(' and ')}) and ${n2(FA.dive.at)} at sea (${FA.dive.n} kinds, ${FA.dive.span.map(n2).join(' to ')}). It hardly changes with weight: ${pm(FA.beats)} and ${pm(FA.dive)}.${s.h ? '' : ' The pulse of this one was not measured, so it has the middle one ≈.'}`,
        src: [...(s.h ? [COLLECTED.H, COLLECTED.S] : [COLLECTED.H]), ...airOf(s)],
        take: 'an animal at rest',
        now: (v, p) => `${n2(p.h / p.M ** 0.25)} ÷ ${n2(v[1])} = ${count(v[4])}`,
      },
      {
        eq: 'fire ÷ air',
        w: 'so a small body and a big one keep the same share of the oxygen they breathe in',
        lean: 'same_share_kept',
        proves: 'Eight times the fire and eight times the air: the share of the oxygen that is kept is exactly the same at every weight.',
        assume: `The three powers above, and that ${n3(OX * 100)}% of the air is oxygen, each millilitre of it worth ${AIR1} J. Where a breath, a pulse and a fire come from different animals, this number can be off by half ≈.${own ? '' : s.lent ? ` The fire of this one was not measured, so it is lent that of ${s.lent[1] > 1 ? `the middle of ${s.lent[1]} kinds` : 'one kind'} of its ${s.lent[2] ? 'wider kin' : 'family'} ≈.` : ' The fire of this one was not measured, nor that of any kin, so it has the middle mammal’s ≈.'}`,
        src: [JO, COLLECTED.H],
        take: 'an animal at rest, with an empty stomach',
        now: (v, p) => `${watt(p.w * p.M ** 0.75)} ÷ (${room(v[3])} of air a minute) = ${part(v[5])}`,
      },
    ],
    lim: [[5, v => v[5] > 100, 'more oxygen than there is in that air: it must breathe deeper or more often']],
    f: p => {
      const f = p.c / p.M ** 0.25,
        V = p.v * p.M;
      return [p.M, f, V, V * f, p.h / p.M ** 0.25 / f, (100 * p.w * p.M ** 0.75) / (((V * f) / 60) * OX * AIR1)];
    },
    frame(i, p) {
      const n = c.d[i][0];
      return seen(s, p.M, n === 'rate' || n === 'kept' ? { cam: [-0.75, 0.2, 11] } : {});
    },
  };
  return c;
}
const lg = Math.log10,
  best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x)),
  FIRST = [
    best(LU, s => s.f),
    byBreath['homo-sapiens'],
    best(LU, s => 1 / s.f),
    byBreath['elephas-maximus'],
    byBreath['tursiops-truncatus'],
  ];
export const LUPICK = spreadOut(
  [...FIRST, ...LU],
  s => [lg(s.M), 1.4 * lg(s.f)],
  [
    [FIRST[0], 'the fastest'],
    [FIRST[1], 'you'],
    [FIRST[2], 'the slowest'],
    [FIRST[3], 'the heaviest on land'],
    [FIRST[4], ''],
  ],
  10,
);
// others of nearly its weight that live in the other world; where nobody there weighs that little, the nearest in its own
export const breathLike = (s, n) => {
  const near = L => L.sort((a, b) => Math.abs(lg(a.M / s.M)) - Math.abs(lg(b.M / s.M))).slice(0, n),
    o = near(LU.filter(a => a.sea !== s.sea && Math.abs(lg(a.M / s.M)) < 0.6));
  return o.length > 1 ? [1, o] : [0, near(LU.filter(a => a !== s))];
};
