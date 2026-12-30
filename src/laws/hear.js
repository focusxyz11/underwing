// How high an animal hears: 70 mammals that were asked. One number decides it: how many waves of the highest tone that it hears fit round its head.
// A wave longer than the head bends round it, and then both ears hear nearly the same. So a small head must hear high tones to tell the side.
import D from '../data/ear.json';
import { slug, spreadOut } from './pack.js';
import { byBurn, wt } from './burn.js';
import { byBeat, seen, WHAT } from './beat.js';
import { byBreath } from './breath.js';
import { byDive } from './dive.js';
import { bySleep } from './sleep.js';
import { byEye } from './see.js';
import { faint } from './round.js';
export const FA = D.fit,
  AIR = 343, // m/s, in air of 20 °C
  SEA = 1500; // m/s, in the sea
const FIRST = ['Heffner and others 2022', 'https://doi.org/10.21203/rs.3.rs-1466661/v1'],
  MON = ['Heffner 2004', 'https://doi.org/10.1002/ar.a.20117'],
  CHA = ['Charlton and others 2019', 'https://doi.org/10.1038/s41467-019-10768-y'],
  DOL = ['Heffner & Heffner 2010', 'https://doi.org/10.1002/ar.21292'],
  WHY = [
    'Heffner & Heffner 2016',
    'https://acousticstoday.org/wp-content/uploads/2016/01/The-Evolution-of-Mammalian-Sound-Localization.pdf',
  ];
export const EARS = s => (s.src.includes('Charlton') ? [MON, CHA] : s.sea ? [DOL] : [FIRST]);
export const EA = D.a.map((a, i) => {
  const id = slug(a.n),
    s = { ...a, i, id, g: 'mammal', warm: true };
  s.kin = byBurn[id] || byBeat[id]?.kin || byBreath[id]?.kin || byDive[id]?.kin || bySleep[id]?.kin || byEye[id]?.kin;
  s.L = s.kin?.L || 0;
  s.what = (WHAT[a.ord] || (() => 'an animal'))(s);
  s.c0 = a.sea ? SEA : AIR;
  // from ear to ear, in metres: the way that sound goes in the time that was given for it
  s.d = a.t * 1e-6 * s.c0;
  s.w = (a.f * a.t) / 1e3;
  return s;
});
export const byEar = Object.fromEntries(EA.map(s => [s.id, s]));
export const EAPT = (() => {
  const o = new Float32Array(EA.length * 3);
  EA.forEach((s, i) => o.set([s.t, s.f, i], i * 3));
  return o;
})();
const n2 = x => +x.toPrecision(2),
  n3 = x => +x.toPrecision(3);
export const way = m => (m >= 0.995 ? n2(m) + ' m' : m >= 0.00995 ? n2(m * 100) + ' cm' : n2(m * 1e3) + ' mm'),
  tone = k => (k >= 0.9995 ? n3(k) + ' kHz' : Math.round(n3(k * 1e3)) + ' Hz'),
  late = u => (u >= 9995 ? n2(u / 1e3) + ' ms' : (+u.toPrecision(3)).toLocaleString('en-US') + ' µs'),
  waves = w => {
    const x = w >= 9.95 ? Math.round(w) : n2(w);
    return x.toLocaleString('en-US') + (x === 1 ? ' wave' : ' waves');
  },
  // the highest tone that is usual for a head of this size (µs from ear to ear), by the line through those that live above ground
  usualTone = (() => {
    const U = EA.filter(s => !s.dig),
      m = f => U.reduce((t, s) => t + Math.log10(f(s)), 0) / U.length,
      b = FA.up.power,
      a = m(s => s.f) - b * m(s => s.t);
    return t => 10 ** (a + b * Math.log10(t));
  })();
const pc = n => Math.round(faint(n) * 100) + '%',
  pm = f => f.power.toFixed(2) + ' ± ' + f.sure.toFixed(2);
export function earChain(s) {
  const src = EARS(s),
    through = s.sea,
    wide = () => {
      const f = seen(s, s.M);
      return 8.46 / f.s.zoom / f.q;
    };
  return {
    kd: 'hear',
    id: 'hear/' + s.id,
    ear: s,
    sel: 'd',
    soft: 1,
    stopAt: null,
    k: [
      {
        id: 'd',
        n: 'from ear to ear',
        a: s.d / 30,
        b: s.d * 30,
        s: s.d,
        log: 1,
        l: 0,
        f: v => `from ear to ear, ${through ? 'through' : 'round'} its head: ${way(v)}`,
      },
      { id: 'c', n: 'speed of sound', a: 250, b: 1600, s: s.c0, log: 1, l: 0, f: v => `sound goes ${Math.round(v)} metres in a second` },
      { id: 'f', n: 'its highest tone', a: s.f / 30, b: s.f * 30, s: s.f, log: 1, l: 2, f: v => `the highest tone it hears: ${tone(v)}` },
    ],
    d: [
      ['head', `from ear to ear, ${through ? 'through' : 'round'} its head, it is`, v => way(v), wide, 'd'],
      ['late', 'so a sound from the side reaches the far ear later, by', v => late(v), () => NaN, 'c'],
      ['fits', 'the tone whose wave just fits that way is', v => tone(v), () => NaN, 'c'],
      ['top', 'the shortest wave that it hears is', v => way(v), () => NaN, 'f'],
      ['count', `so ${through ? 'through' : 'round'} its head fit`, v => waves(v), () => NaN, 'f'],
    ],
    l: [
      {
        eq: 'delay = way ÷ speed',
        w: 'the far ear hears it later, for sound needs time to get there',
        lean: 'twice_the_way_twice_as_late',
        proves: 'A head twice as wide makes the sound exactly twice as late at the far ear.',
        assume: `${through ? `Under water sound goes straight through the head, at ${SEA} metres in a second ≈, more than four times as fast as in air.` : `That sound goes round the head at ${AIR} metres in a second, as in air of 20 °C.`} The delay is what was given. We worked the way out from it.`,
        src,
        take: through ? 'sea water' : 'air of 20 °C',
        now: (v, p) => `${way(p.d)} ÷ ${Math.round(p.c)} m/s = ${late(v[1])}`,
      },
      {
        eq: 'tone = 1 ÷ delay',
        w: through
          ? 'a longer wave hardly differs from one ear to the other'
          : 'a longer wave bends round the head, and both ears hear it nearly alike',
        lean: 'the_wave_that_fits',
        proves: 'At this tone one wave is exactly as long as the way from ear to ear. For half the head it is exactly twice the tone.',
        assume: through
          ? 'That one wave from ear to ear is a fair measure. How a head in the sea shades one ear is not worked out here.'
          : `That one wave is a fair measure. There is no sharp edge: the shadow of the head grows with every wave. We worked it out for a hard ball: when half a wave fits, the side turned away still gets ${pc(0.5)} of what the near ear gets, with one wave ${pc(1)}, with ten ${pc(10)}. A real head has fur, a nose and ear flaps, which help more.`,
        src: [WHY],
        take: through ? null : 'a head like a ball ≈',
        now: v => `1 ÷ ${late(v[1])} = ${tone(v[2])}`,
      },
      {
        eq: 'wave = speed ÷ tone',
        w: 'the higher the tone, the shorter its wave',
        lean: 'twice_the_tone_half_the_wave',
        proves: 'Twice as high a tone has a wave exactly half as long.',
        assume: `The tone was measured: it is the highest that the animal still hears at 60 decibels, about as loud as talk. It was trained to answer when it heard one. Louder tones can be heard a little higher.`,
        src,
        take: 'a sound as loud as talk',
        now: (v, p) => `${Math.round(p.c)} m/s ÷ ${tone(p.f)} = ${way(v[3])}`,
      },
      {
        eq: 'waves = way ÷ wave',
        w: through
          ? 'short waves differ from one ear to the other, and that tells the side'
          : 'the shorter the waves, the deeper the shadow behind the head, and that tells the side',
        lean: 'half_the_head_twice_the_tone',
        proves: 'For as many waves round half the head, an animal must hear tones exactly twice as high.',
        assume: `Nothing says how many waves are enough; we only count. All ${FA.up.n} here that live above ground, or in the sea, hear waves that fit ${FA.up.least.toFixed(0)} times or more. The three that live in tunnels fit less than one, and they cannot tell where a short sound comes from. If every head held as many waves, the highest tone would fall as way^−1. It falls more slowly, as way^${pm(FA.up).replace('-', '−')}; with relatives counted as relatives ${FA.up.kin.map(x => x.toFixed(1).replace('-', '−')).join(' to ')}. So big heads have waves to spare. Why they still hear so high is not settled: ear flaps are smaller than the head, and they need short waves too ≈.`,
        src: [...src, WHY],
        take: null,
        now: v => `${way(v[0])} ÷ ${way(v[3])} = ${waves(v[4])}`,
      },
    ],
    lim: [],
    f: p => {
      const t = p.d / p.c;
      return [p.d, t * 1e6, 1e-3 / t, p.c / (p.f * 1e3), (p.d * p.f * 1e3) / p.c];
    },
    frame: () => seen(s, s.M),
  };
}
export const earSeen = s => seen(s, s.M);
const lg = Math.log10,
  best = f => EA.reduce((x, y) => (f(y) > f(x) ? y : x)),
  LEAD = [
    byEar['homo-sapiens'],
    best(s => s.t),
    byEar['mus-musculus'],
    byEar['nannospalax-ehrenbergi'],
    best(s => s.f),
    byEar['felis-catus'],
    byEar['odocoileus-virginianus'],
    byEar['tursiops-truncatus'],
  ];
export const EAPICK = spreadOut(
  [...LEAD, ...EA],
  s => [lg(s.t), lg(s.f)],
  [
    [LEAD[0], 'you'],
    [LEAD[1], 'largest head'],
    [LEAD[2], 'smallest head'],
    [LEAD[3], 'in tunnels'],
    [LEAD[4], 'highest tone'],
    ...LEAD.slice(5).map(s => [s, '']),
  ],
  9,
);
// hears about as high, with another head
export const earLike = (s, n) =>
  EA.filter(a => a !== s && Math.abs(lg(a.t / s.t)) > 0.12)
    .sort((a, b) => Math.abs(lg(a.f / s.f)) - Math.abs(lg(b.f / s.f)))
    .slice(0, n);
export { wt };
