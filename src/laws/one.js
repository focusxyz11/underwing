// One body: the lungs bring oxygen, the blood carries it round, the fire uses it. In rest the three are even, so one of them says what the
// others must do. 43 mammals and eight birds whose pulse and breaths were both counted.
import { MAMMAL, wt, watt } from './burn.js';
import { byBeat, seen, PACE, COLLECTED, FROM_LIFE, srcOf } from './beat.js';
import { LU, FA, OX, AIR1, wait, airOf } from './breath.js';
import { byDive, linkOf, CARRY, GRAM } from './dive.js';
import { spreadOut } from './pack.js';
// what a litre of its own blood holds, where that was measured, and else a litre of ours (≈)
export const holds = s => (byDive[s.id] ? byDive[s.id].hb * GRAM : CARRY);
export { CARRY };
export const OB = LU.filter(s => s.h).map((s, i) => ({ ...s, i, heart: byBeat[s.id], hb: s.h / s.f }));
export const byOne = Object.fromEntries(OB.map(s => [s.id, s]));
export const OBPT = (() => {
  const o = new Float32Array(OB.length * 3);
  OB.forEach((s, i) => o.set([60 / s.h, 60 / s.f, i], i * 3));
  return o;
})();
const n2 = x => +x.toPrecision(2),
  n3 = x => +x.toPrecision(3),
  whole = x => (x >= 9.95 ? Math.round(x) : n2(x));
export const gas = v =>
  v >= 995
    ? n2(v / 1e3).toLocaleString('en-US') + (n2(v / 1e3) === 1 ? ' litre' : ' litres')
    : v >= 0.995
      ? n2(v) + ' mL'
      : n2(v * 1e3) + ' µL';
const PI = ['Pittman 2011', 'https://www.ncbi.nlm.nih.gov/books/NBK54103/'];
export function oneChain(s) {
  const own = s.B > 0,
    b = s.heart,
    bird = !!s.bird,
    // the middle of its group: hearts, and breaths
    H = b.its,
    A = s.its,
    BF = H.F.fire,
    sv = b.v ? b.v[0] : H.blood,
    hold = holds(s),
    mine = !!byDive[s.id],
    air0 = s.v ? s.v[0] : A.deep,
    wide = (v, p) => {
      const f = seen(s, p.M);
      return 8.46 / f.s.zoom / f.q;
    },
    guess = [!own && 'fire', !s.v && 'air in a breath', !b.v && 'blood in a beat'].filter(Boolean),
    lent = guess.length
      ? ` For this one the ${guess.join(', ').replace(/, (?=[^,]*$)/, ' and the ')} ${guess.length > 1 ? 'were' : 'was'} not measured, so ${guess.length > 1 ? 'they are' : 'it is'} lent by its kin or by the middle animal ≈.`
      : ' For this one all of them were measured.';
  const c = {
    kd: 'one',
    id: 'one/' + s.id,
    air: s,
    hold,
    mine,
    sel: 'M',
    soft: 1,
    stopAt: null,
    k: [
      { id: 'M', n: 'weight', a: s.M / 1e4, b: s.M * 1e4, s: s.M, log: 1, l: null, f: v => 'weighs ' + wt(v) },
      {
        id: 'w',
        n: 'fire',
        a: 0.3,
        b: 30,
        s: own ? s.B / s.M ** 0.75 : bird ? BF[0] * s.M ** (BF[1] - 0.75) : s.lent ? s.lent[0] : MAMMAL,
        log: 1,
        l: 0,
        f: v => `fire ${n2(v / MAMMAL)}× the middle ${bird ? 'mammal’s' : 'one'}${own ? '' : ' ≈'}`,
      },
      {
        id: 'v',
        n: 'depth of a breath',
        a: 1.5,
        b: 150,
        s: air0,
        log: 1,
        l: 1,
        f: v => `${n2(v)} mL of air for each kg${s.v && Math.abs(v - s.v[0]) < 1e-9 ? '' : ' ≈'}`,
      },
      {
        id: 'sv',
        n: 'blood',
        a: 0.2,
        b: 8,
        s: sv,
        log: 1,
        l: 2,
        f: v => `${n2(v)} mL of blood for each kg${b.v && Math.abs(v - b.v[0]) < 1e-9 ? '' : ' ≈'}`,
      },
      {
        id: 'h',
        n: 'heart',
        a: PACE / 30,
        b: PACE * 10,
        s: s.h * s.M ** 0.25,
        log: 1,
        l: 3,
        f: v => `heart ${n2(v / H.pace)}× the middle ${bird ? 'bird’s' : 'one'}`,
      },
      {
        id: 'c',
        n: 'breaths',
        a: s.pace / 12,
        b: s.pace * 12,
        s: s.pace,
        log: 1,
        l: 4,
        f: v => `breathes ${n2(v / A.pace)}× as often`,
      },
    ],
    d: [
      ['self', 'it weighs', wt, wide, 'M'],
      ['ask', 'oxygen it needs a minute', v => gas(v) + (own ? '' : ' ≈'), wide],
      ['kept', 'so its lungs keep', v => whole(v) + '% ≈', () => NaN],
      ['deep', 'and each litre of blood gives', v => gas(v) + ' ≈', () => NaN],
      ['time', 'one breath takes', wait, () => NaN],
      ['spare', 'and at this pace it could burn', v => n2(v) + '× ≈', () => NaN],
    ],
    l: [
      {
        eq: 'fire × weight^¾',
        w: 'the fire says how much oxygen must come, and lungs and heart have to bring it',
        lean: 'eight_for_sixteen',
        proves:
          'Sixteen times the weight asks for exactly eight times the oxygen, so each kilogram asks for half as much, if the power is ¾.',
        assume: `That the power is ¾, and that each millilitre of oxygen gives ${AIR1} J. The power is not settled: ${bird ? `birds alone give ${H.F.fire[1].toFixed(2)}` : 'mammals alone give 0.72 to 0.78'}.${lent}`,
        src: [...(bird ? srcOf(b) : [FROM_LIFE])],
        take: 'an animal at rest, with an empty stomach',
        now: (v, p) => `${watt(p.w * p.M ** 0.75)} × 60 s ÷ ${AIR1} J = ${gas(v[1])}`,
      },
      {
        eq: 'fire ÷ air',
        w: 'the lungs take that much out of the air, the same share in a small body and in a big one',
        lean: 'same_share_kept',
        proves: 'Eight times the fire and eight times the air: the share of the oxygen that is kept is exactly the same at every weight.',
        assume: `That what the lungs take in is what the fire uses, as it is in rest, and that ${n3(OX * 100)}% of the air is oxygen.${lent}`,
        src: [...(bird ? [] : [COLLECTED.H]), ...airOf(s)],
        take: 'an animal at rest',
        now: (v, p) => `${gas(v[1])} ÷ (${n3(OX * 100)}% of ${gas(p.v * p.M * (p.c / p.M ** 0.25))} of air) = ${whole(v[2])}%`,
      },
      {
        eq: 'fire ÷ blood',
        w: 'the blood carries the same oxygen on to the fire, and comes back with the rest',
        lean: 'one_deal_for_all',
        proves:
          'If blood and fire are even at one weight, they are even at every weight, with nothing changed but the pace. A small body and a big one run on the same deal.',
        assume: `That what the blood gives up is what the fire uses, as it is in rest. ${mine ? (s.id === 'homo-sapiens' ? `A litre of human blood can hold ${CARRY} mL of oxygen.` : `A litre of its blood can hold ${Math.round(hold)} mL of oxygen, of ours ${CARRY}.`) : `A litre of human blood can hold ${CARRY} mL of oxygen; its own was not in our sources, so we take that ≈.`} The fire, the pulse and the blood of one beat were measured apart from each other. For a human they come to 48 mL, about what doctors find: a quarter of what the blood holds.${lent}`,
        src: [...(mine ? byDive[s.id].by.map(linkOf) : [PI]), ...(bird ? [] : [COLLECTED.H]), ...srcOf(b)],
        take: 'an animal at rest',
        now: (v, p) => `${gas(v[1])} ÷ ${gas(p.sv * p.M * (p.h / p.M ** 0.25))} of blood = ${gas(v[3])} from each litre`,
      },
      {
        eq: '1 ÷ breaths',
        w: bird
          ? `with ${n2(s.hb)} heartbeats in it: by this rule a big body plays the same tune, slower`
          : `with ${n2(s.hb)} heartbeats in it, at every weight: a big body plays the same tune, slower`,
        lean: 'all_twice_as_long',
        proves:
          'Sixteen times the weight: a heartbeat, a breath, and the time in which the fire uses up its own weight in fuel all last exactly twice as long.',
        assume: bird
          ? `The three powers, −¼, −¼ and ¾. In birds they are ${[H.F.rate, A.F].map(f => `${f.power.toFixed(2).replace('-', '−')} ± ${f.sure.toFixed(2)}`).join(' for the heart and ')} for the breaths. So real big birds breathe still less often than this, with more beats in each breath: in the middle ${n2(A.beats.at)}, and only ${A.beats.n} kinds were counted for both ≈.`
          : `The three powers, −¼, −¼ and ¾. Measured they are ${[H.F.rate, A.F].map(f => `${f.power.toFixed(2).replace('-', '−')} ± ${f.sure.toFixed(2)}`).join(' for the heart and ')} for breaths ${s.sea ? 'at sea' : 'on land'}. In the middle a breath holds ${n2(FA.beats.at)} beats on land (${FA.beats.n} kinds, eight in ten between ${FA.beats.span.map(n2).join(' and ')}) and ${n2(FA.dive.at)} at sea (${FA.dive.n} kinds, ${FA.dive.span.map(n2).join(' to ')}). So kinds differ much, but not by their weight.`,
        src: [...airOf(s), ...srcOf(b), ...(bird ? [] : [FROM_LIFE])],
        take: 'an animal at rest',
        now: (v, p) => `60 s ÷ ${n2(p.c / p.M ** 0.25)} = ${wait(v[4])}`,
      },
      {
        eq: 'all ÷ used',
        w: 'lungs or blood run out first: past that, the heart or the chest must hurry',
        lean: 'same_room_to_spare',
        proves:
          'What the lungs and the blood could bring, over what the fire uses, is exactly the same at every weight. So is the smaller of the two.',
        assume: `That every bit of the oxygen in the air and in the blood could be used. No body can do that, so this is the most it could be. A running animal burns far more: its heart beats faster, and it breathes deeper and more often.${lent}`,
        src: [...(mine ? byDive[s.id].by.map(linkOf) : [PI]), ...srcOf(b), ...airOf(s)],
        take: 'the pace of rest',
        now: v =>
          `the smaller of 100% ÷ ${whole(v[2])}% = ${n2(100 / v[2])} and ${Math.round(hold)} ÷ ${whole(v[3])} mL = ${n2(hold / v[3])}`,
      },
    ],
    lim: [
      [2, v => v[2] > 100, 'more oxygen than there is in that air: it must breathe deeper or more often'],
      [3, v => v[3] > hold, 'more than its blood can hold ≈: the heart must beat faster or move more'],
    ],
    f: p => {
      const q = p.M ** 0.25,
        O = (60 * p.w * p.M ** 0.75) / AIR1,
        kept = (100 * O) / (((p.v * p.M * p.c) / q) * OX),
        deep = (1000 * O) / ((p.sv * p.M * p.h) / q);
      return [p.M, O, kept, deep, (60 * q) / p.c, Math.min(100 / kept, hold / deep)];
    },
    frame(i, p) {
      const n = c.d[i][0];
      return seen(s, p.M, n === 'kept' || n === 'deep' ? { cam: [-0.75, 0.2, 11] } : {});
    },
  };
  return c;
}
const lg = Math.log10,
  best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x)),
  FIRST = [
    byOne['homo-sapiens'],
    best(OB, s => s.f),
    best(OB, s => s.M),
    byOne['elephas-maximus'],
    byOne['tursiops-truncatus'],
    byOne['struthio-camelus'],
    byOne['columba-livia'],
  ];
export const OBPICK = spreadOut(
  [...FIRST, ...OB],
  s => [2 * lg(s.h), lg(s.f)],
  [
    [FIRST[0], 'you'],
    [FIRST[1], 'the fastest'],
    [FIRST[2], 'the heaviest'],
    [FIRST[3], ''],
    [FIRST[4], ''],
    [FIRST[5], ''],
    [FIRST[6], ''],
  ],
  8,
);
// others that play nearly the same tune: as many beats to a breath, at another weight
export const oneLike = (s, n) =>
  OB.filter(a => a !== s && Math.abs(lg(a.M / s.M)) > 0.4)
    .sort((a, b) => Math.abs(lg(a.hb / s.hb)) - Math.abs(lg(b.hb / s.hb)))
    .slice(0, n);
