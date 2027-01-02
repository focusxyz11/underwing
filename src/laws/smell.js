// How far away an animal smells the same scent: ten mammals that were asked. One number is its own: the faintest scent that it still tells from clean air.
// A scent spreads to the side and up while the wind carries it. At twice the distance it fills four times the area, so a much finer nose reaches only a little farther.
import D from '../data/nose.json';
import { scent } from '../data/sums.js';
import { slug, spreadOut } from './pack.js';
import { byBurn, wt } from './burn.js';
import { byBeat, seen, WHAT } from './beat.js';
import { byBreath } from './breath.js';
import { byDive } from './dive.js';
import { bySleep } from './sleep.js';
import { byEye } from './see.js';
import { byEar } from './hear.js';
export const FA = D.fit,
  SCENTS = D.scents, // grams in a mole, what it smells of, and which sort
  OURS = 2, // the scent that all of them were asked for
  MOL = 6.02214e23,
  DROP = 0.048, // grams in one drop, a twentieth of a millilitre
  // how a scent spreads in open country, when the air is neither warmed nor cooled by the ground: Briggs 1973, near the source
  SIDE = 0.08,
  UP = 0.06,
  // the half egg that it would fill evenly: as many times the distance to each side and up. Its area is π × 0.08 × 0.06 × distance²
  WIDE = SIDE * Math.SQRT2,
  TALL = UP * Math.SQRT2,
  FILL = Math.PI * SIDE * UP,
  // ours, not measured
  Q0 = 1, // µg in a second
  U0 = 3; // m/s
const MICE = ['Can Güven & Laska 2012', 'https://doi.org/10.1371/journal.pone.0034301'],
  FOX = ['Sarrafchi and others 2013', 'https://doi.org/10.1371/journal.pone.0080621'],
  OTTER = ['Hammock 2005', 'https://csi.whoi.edu/sites/default/files/literature/hammock_thesis/index.pdf'],
  BRIGGS = ['Briggs 1973', 'https://doi.org/10.2172/5118833'],
  GUST = ['Murlis & Jones 1981', 'https://doi.org/10.1111/j.1365-3032.1981.tb00262.x'];
export const NOSES = s => [
  ...(s.src === 'Hammock 2005' ? [OTTER] : [MICE]),
  ...(s.all.some(q => SCENTS[q[0]][2] === 'hunter') ? [FOX] : []),
];
// what the sum in proofs/Sums.lean needs besides the handles: which scent it is, and how a scent spreads
const spreads = i => ({ gram: SCENTS[i][0], mole: MOL, side: SIDE, up: UP }),
  // molecules in a second, from millionths of a gram in a second
  many = (q, i = OURS) => scent({ K: 1, q, u: 1, ...spreads(i) })[1];
// one molecule of the scent in so many of the air: 25 °C, 24,465 cm³ in a mole
export const thin = K => MOL / 24465 / K;
export const reach = (K, i = OURS, q = Q0, u = U0) => scent({ K, q, u, ...spreads(i) })[3];
export const NO = D.a.map((a, i) => {
  const id = slug(a.n),
    s = { ...a, i, id, g: 'mammal', warm: true };
  s.kin = byBurn[id] || byBeat[id]?.kin || byBreath[id]?.kin || byDive[id]?.kin || bySleep[id]?.kin || byEye[id]?.kin || byEar[id]?.kin;
  s.L = s.kin?.L || 0;
  s.what = (WHAT[a.ord] || (() => 'an animal'))(s);
  s.r = reach(a.K);
  return s;
});
export const byNose = Object.fromEntries(NO.map(s => [s.id, s]));
export const NOPT = (() => {
  const o = new Float32Array(NO.length * 3);
  NO.forEach((s, i) => o.set([thin(s.K), s.r, i], i * 3));
  return o;
})();
const n2 = x => +x.toPrecision(2),
  WORD = [
    [1e18, 'billion billion'],
    [1e15, 'million billion'],
    [1e12, 'trillion'],
    [1e9, 'billion'],
    [1e6, 'million'],
    [1e3, 'thousand'],
  ];
export const count = x => {
    const [z, w] = WORD.find(q => n2(x) >= q[0]) || [1, ''];
    return n2(x / z).toLocaleString('en-US') + (w && ' ' + w);
  },
  far = m => (m >= 995 ? n2(m / 1e3) + ' km' : m >= 0.995 ? n2(m) + ' m' : m >= 0.00995 ? n2(m * 100) + ' cm' : n2(m * 1e3) + ' mm'),
  room = a => (a >= 995e3 ? n2(a / 1e6) + ' km²' : a >= 0.0995 ? n2(a).toLocaleString('en-US') + ' m²' : n2(a * 1e4) + ' cm²'),
  soon = t => (t >= 5970 ? n2(t / 3600) + ' hours' : t >= 119.5 ? n2(t / 60) + ' minutes' : n2(t) + ' s'),
  given = q => (q >= 995 ? n2(q / 1e3) + ' mg/s' : q >= 0.995 ? n2(q) + ' µg/s' : n2(q * 1e3) + ' ng/s');
export function smellChain(s) {
  const src = NOSES(s),
    wide = () => {
      const f = seen(s, s.M);
      return 8.46 / f.s.zoom / f.q;
    };
  return {
    kd: 'smell',
    id: 'smell/' + s.id,
    nose: s,
    sel: 'K',
    soft: 1,
    stopAt: null,
    k: [
      {
        id: 'K',
        n: 'faintest scent it smells',
        a: s.K / 1e4,
        b: s.K * 1e4,
        s: s.K,
        log: 1,
        l: 1,
        f: v => `it needs ${count(v)} in each cm³`,
      },
      { id: 'q', n: 'what the source gives off', a: Q0 / 1e3, b: Q0 * 1e3, s: Q0, log: 1, l: 0, f: v => `the drop gives off ${given(v)}` },
      { id: 'u', n: 'wind', a: 0.5, b: 15, s: U0, log: 1, l: 0, f: v => `the wind blows at ${n2(v)} m/s` },
    ],
    d: [
      ['needs', 'molecules it needs in a cubic centimetre:', v => count(v), wide, 'K'],
      ['lay', 'molecules in each metre of the wind:', v => count(v), () => NaN, 'u'],
      ['spread', 'that is enough for it, if it is spread over', v => room(v), () => NaN, 'K'],
      ['reach', 'so it smells the drop from', v => far(v), () => NaN, 'q'],
      ['when', 'and the wind brings it there in', v => soon(v), () => NaN, 'u'],
    ],
    l: [
      {
        eq: 'each metre = source ÷ wind',
        w: 'a stronger wind takes the same scent along in more air',
        lean: 'twice_the_wind_half_the_scent',
        proves: 'Twice the wind carries exactly half as much of the scent in each metre.',
        assume: `The source and the wind are our choice ≈, the same for every animal: one drop of the acid that smells of rancid butter, drying up in about ${Math.round(DROP / (Q0 * 1e-6) / 3600)} hours, in a light wind. No animal was tested in the wind.`,
        src,
        take: 'a drop that dries at the same rate all the time ≈',
        now: (v, p) => `${given(p.q)} = ${count(many(p.q))} molecules a second; ÷ ${n2(p.u)} m/s = ${count(v[1])}`,
      },
      {
        eq: 'area = each ÷ needed',
        w: 'the less it needs, the wider the scent may be spread',
        lean: 'half_as_much_over_twice_the_area',
        proves: 'A nose that needs half as much still smells it over exactly twice the area.',
        assume: `What it needs was measured. It was trained to choose the bottle with the scent, and the scent was made fainter until it could only guess. This is the ${s.n === 'Homo sapiens' ? 'lowest average of a group of people' : 'keenest single animal'}${s.src.includes('figure 7') ? ', read off a drawing to about 7%' : ''}. Measure it another way and the number changes: 17 studies of people gave numbers up to 25,000 times apart, and that would move the distance up to 160 times. So trust the order of the animals more than the metres.`,
        src: [...src, ...(src.includes(OTTER) ? [] : [OTTER])],
        take: 'clean air that smells of nothing else',
        now: v => `${count(v[1])} ÷ (${count(v[0])} × a million cm³) = ${room(v[2])}`,
      },
      {
        eq: 'way = √(area ÷ 0.0151)',
        w: 'at twice the distance the scent has spread twice as wide and twice as high',
        lean: 'a_hundred_times_finer_ten_times_as_far',
        proves: 'A nose a hundred times finer smells the same drop at exactly ten times the distance.',
        assume: `That the scent spreads as smoke was seen to spread over open country on a cloudy day: for each 100 metres about ${Math.round(WIDE * 100)} to each side and ${(TALL * 100).toFixed(1)} up ≈. The rule was made for 100 metres and more; nearer than that we draw it straight back to the drop. Beyond about 200 metres a scent spreads more slowly than here, and in a wood or in the sun quite differently.`,
        src: [BRIGGS],
        take: 'open country, and air that the ground neither warms nor cools ≈',
        now: v => `√(${room(v[2])} ÷ ${FILL.toFixed(4)}) = ${far(v[3])}`,
      },
      {
        eq: 'time = way ÷ wind',
        w: 'a scent travels no faster than the air that it is in',
        lean: 'four_times_the_wind',
        proves: 'In four times the wind it smells the drop only half as far away, but an eighth of the time after it fell.',
        assume:
          'That the scent goes straight with the wind. It does not come evenly: up to 15 metres from a source, bursts of about a tenth of a second were measured, half a second apart, with clean air between them. We work with the average. A burst is stronger, so a real animal may catch one from farther away. Upwind of the drop it smells nothing.',
        src: [GUST],
        take: null,
        now: (v, p) => `${far(v[3])} ÷ ${n2(p.u)} m/s = ${soon(v[4])}`,
      },
    ],
    lim: [],
    f: p => scent({ ...p, ...spreads(OURS) }), // written once, in proofs/Sums.lean
    frame: () => seen(s, s.M),
  };
}
export const noseSeen = s => seen(s, s.M);
const lg = Math.log10,
  LEAD = ['mus-musculus', 'homo-sapiens', 'saimiri-sciureus', 'canis-familiaris', 'macaca-nemestrina', 'erinaceus-europaeus'].map(
    i => byNose[i],
  );
export const NOPICK = spreadOut(
  [...LEAD, ...NO],
  s => [lg(s.K), lg(s.r)],
  [[LEAD[0], 'finest nose'], [LEAD[1], 'you'], [LEAD[2], 'needs the most'], ...LEAD.slice(3).map(s => [s, ''])],
  NO.length,
);
// the next ones in line: a little nearer, a little farther
export const smellLike = (s, n) =>
  NO.filter(a => a !== s)
    .sort((a, b) => Math.abs(lg(a.r / s.r)) - Math.abs(lg(b.r / s.r)))
    .slice(0, n);
export { wt };
