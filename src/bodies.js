// A whole body from sizes that somebody measured. One plan for each kind of body; a life brings its own numbers and says who
// measured them. What nobody measured is in `no`, and is marked ≈ wherever it is shown. One picture in ink and one working
// drawing are made from the same numbers, and every size can be pulled.
import './draw/bodies.js';
import { byFish, swimmer } from './laws/fish.js';
import { byBird, wings } from './laws/birds.js';
import { forewing, hindwing } from './shape.js';
const cl = (x, a, b) => Math.min(b, Math.max(a, x)),
  // how many units of the drawing the picture is wide
  SEEN = 8.46 / 1.12,
  P = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC';
export const len = x => {
  const [k, u] = x >= 0.995 ? [1, 'm'] : x >= 0.0095 ? [100, 'cm'] : [1000, 'mm'];
  return +(x * k).toPrecision(x * k < 9.95 && k > 1 ? 2 : 3) + ' ' + u;
};
// a size told as a length, and kept as a share of the whole body
const of = (id, n, a, b, o = {}) => ({ id, n, a, b, f: (v, q) => len(v * q.L), ...o }),
  own = (id, n, a, b, o = {}) => ({ id, n, a, b, log: 1, f: len, ...o });
const KINDS = {
  shark: {
    k: [
      own('L', 'whole length, tail laid straight', 0.3, 25),
      of('dp', 'depth of the body', 0.06, 0.28),
      of('d1', 'nose to first fin', 0.2, 0.5),
      of('h1', 'height of the first fin', 0.02, 0.18),
      of('b1', 'width of the first fin', 0.04, 0.2),
      of('d2', 'nose to second fin', 0.5, 0.76),
      of('h2', 'height of the second fin', 0.005, 0.12),
      of('pp', 'nose to side fin', 0.14, 0.34),
      of('pc', 'front edge of the side fin', 0.06, 0.3),
      of('pv', 'nose to belly fin', 0.36, 0.64),
      of('up', 'upper half of the tail', 0.1, 0.32),
      of('lo', 'lower half of the tail', 0.02, 0.26),
    ],
    main: 'h1',
    room: 2,
    frame: (q, o) => ({
      k: 'shark',
      s: { P: [q.sort + q.dp, q.d1, q.h1, q.b1], Q: [q.d2, q.h2, q.pp, q.pv], X: [q.pc, 1 - q.up, q.up, q.lo], zoom: 1.12, seed: 4, ...o },
    }),
    // it is drawn 6 units long, tail laid straight
    wide: q => (q.L / 6) * SEEN,
  },
  fish: {
    k: [
      own('L', 'body length, without the tail fin', 0.01, 3),
      { id: 'E', n: 'how long for its depth', a: 1.5, b: 20, log: 1, f: (v, q) => len(q.L / v) },
      { id: 'head', n: 'depth of the head', a: 0.15, b: 1, f: (v, q) => len((v * q.L) / q.E) },
      { id: 'eyeR', n: 'width of the eye', a: 0.03, b: 0.8, f: (v, q) => len((v * q.head * q.L) / q.E) },
      { id: 'pecL', n: 'length of the side fin', a: 0.02, b: 0.5, f: (v, q) => len(v * q.L) },
      { id: 'tail', n: 'height of the tail, in stalks', a: 1, b: 7, f: v => +v.toPrecision(2) + '× its stalk' },
    ],
    main: 'E',
    room: 1.8,
    frame: (q, o) => {
      const f = swimmer(q);
      return { k: q.stripe && o?.tint ? 'tetra' : q.fins || 'fish', s: { ...f.s, zoom: 1.12, ...o } };
    },
    wide: q => (q.L / swimmer(q).s.P[0] / 2) * SEEN,
  },
  winged: {
    k: [
      own('L', 'body length', 0.005, 0.12),
      own('F', 'length of the front wing', 0.005, 0.15),
      own('f', 'width of the front wing', 0.002, 0.08),
      own('H', 'length of the hind wing', 0.004, 0.12),
      own('h', 'width of the hind wing', 0.002, 0.08),
      own('W', 'width of the body', 0.001, 0.04),
    ],
    main: 'F',
    room: 1.55,
    frame: (q, o) => {
      const s = 1 / winged(q).q;
      return {
        k: 'winged',
        s: { P: [q.sort, q.L * s, q.W * s, 0], Q: [q.F * s, q.f * s, q.H * s, q.h * s], zoom: 1.12, seed: 4, ...o },
      };
    },
    wide: q => winged(q).q * SEEN,
  },
  flying: {
    k: [
      own('WS', 'span', 0.04, 3),
      own('WL', 'wing when folded', 0.02, 1),
      own('S1', 'width of the arm', 0.005, 0.5),
      own('BL', 'beak', 0.004, 0.3),
      own('T', 'tail', 0.01, 1),
      { id: 'M', n: 'weight', a: 0.0015, b: 12, log: 1, f: v => (v < 1 ? +(v * 1000).toPrecision(2) + ' g' : +v.toPrecision(2) + ' kg') },
    ],
    main: 'WL',
    room: 1.3,
    frame: (q, o) => {
      const f = wings(q);
      return { k: f.k, s: { ...f.s, cam: [-0.5, 0.9, 11], ...o } };
    },
    wide: q => 8.46 / 1.1 / wings(q).q,
  },
};
// how much room the open wings take, in metres to one unit of the drawing
export function winged(q) {
  const half = q.W * 0.4 + Math.max(...forewing(q).map(a => a[0]), ...hindwing(q).map(a => a[0])),
    ys = [...forewing(q), ...hindwing(q)].map(a => a[1]),
    tall = Math.max(q.L * 0.45, ...ys) - Math.min(-q.L * 0.62, ...ys);
  return { half, tall, q: Math.max((2 * half) / 6.5, tall / 5.4) };
}
const fish = (id, L, o = {}) => {
    const s = byFish[id];
    return {
      kind: 'fish',
      q: { ...s, L, ...o },
      no: ['L'],
      who: 'Measured on pictures of the fish itself. How long it grows is a common size ≈, and so are the fins above and below.',
      src: [['Brosse 2021', 'https://doi.org/10.1111/geb.13395']],
    };
  },
  shark = (sort, L, q, no, who, src) => ({ kind: 'shark', q: { sort, L, ...q }, no, who, src });
export const BODY = {
  'bumps/shark': shark(
    0,
    1.35,
    { dp: 0.18, d1: 0.373, h1: 0.082, b1: 0.091, d2: 0.664, h2: 0.011, pp: 0.276, pc: 0.206, pv: 0.56, up: 0.223, lo: 0.164 },
    ['L', 'dp', 'h2'],
    'Its proportions are the middle of two newborns, 1.26 and 1.45 m long. How deep the body is comes from its close kin ≈.',
    [
      ['Kabasakal 2009', 'https://hrcak.srce.hr/file/50549'],
      ['Cooper 2020', P + '7471939'],
    ],
  ),
  'bumps/mako': shark(
    2,
    1.236,
    { dp: 0.137, d1: 0.38, h1: 0.102, b1: 0.086, d2: 0.706, h2: 0.02, pp: 0.272, pc: 0.159, pv: 0.575, up: 0.198, lo: 0.149 },
    ['dp'],
    'Its proportions were measured on one young male, 1.24 m long and 14 kg. How deep the body is was worked out from that weight ≈.',
    [['Kabasakal 2013', 'https://dlib.si/stream/URN:NBN:SI:DOC-JSREEEAD/1237eb21-427e-4ca9-b1a1-725cc9f7a9f0/PDF']],
  ),
  'bumps/dogfish': shark(
    1,
    1,
    { dp: 0.114, d1: 0.275, h1: 0.091, b1: 0.119, d2: 0.59, h2: 0.065, pp: 0.19, pc: 0.135, pv: 0.435, up: 0.195, lo: 0.086 },
    ['L', 'h2'],
    'Its proportions are the middle of 61 dogfish. Their second back fin was not in the table, so its height is a guess ≈.',
    [
      [
        'Heemstra 1997',
        'https://sedarweb.org/documents/sedar-39-rd03-a-review-of-the-smooth-hound-sharks-genus-mustelus-family-triakidae-of-the-western-atlantic-ocean-with-descriptions-of-two-new-species-and-a-new-subspecies',
      ],
    ],
  ),
  'bumps/megalodon': {
    ...shark(
      0,
      16,
      { dp: 0.18, d1: 0.37, h1: 0.1, b1: 0.12, d2: 0.72, h2: 0.02, pp: 0.26, pc: 0.19, pv: 0.55, up: 0.18, lo: 0.14 },
      ['L', 'dp', 'd1', 'h1', 'b1', 'd2', 'h2', 'pp', 'pc', 'pv', 'up', 'lo'],
      'Nobody has seen one. Every size is a guess from five living kin, and two teams do not agree ≈.',
      [
        ['Cooper 2020', P + '7471939'],
        ['Shimada 2025', P + '7617484'],
      ],
    ),
    // the same shark, as another team sees it
    also: {
      n: 'the slender one',
      say: 'Another team looked at how giants swim: a slender shark, up to 24 m long, would tire less. Dashed: the stout one ≈.',
      q: { L: 24.3, dp: 0.15 },
    },
  },
  'layers/tetra': fish('paracheirodon-innesi', 0.025, { stripe: 1 }),
  'twist/arapaima': fish('arapaima-gigas', 1.8, { fins: 'fishBack' }),
  'cells/elephant': fish('gnathonemus-petersii', 0.2, { fins: 'fishNose' }),
  'cells/eel': {
    ...fish('electrophorus-electricus', 1.2, { fins: 'fishKnife' }),
    no: ['L', 'E', 'head', 'eyeR', 'pecL', 'tail'],
    who: 'Measured on its closest kin, Electrophorus electricus ≈. This one was split from it in 2019.',
  },
  'cells/catfish': fish('malapterurus-electricus', 0.5, { fins: 'fishVolt' }),
  'bumps/cicada': {
    kind: 'winged',
    q: { sort: 2, L: 0.0302, F: 0.035, f: 0.0117, H: 0.0199, h: 0.0104, W: 0.0125 },
    no: ['W'],
    who: 'One cicada, Tibicen linnei, stands here for all 32 kinds. How wide its body is, is a guess ≈.',
    src: [['Wan 2015', 'https://academics.uccs.edu/~hwan/pdf/Wan_RSIF_2015.pdf']],
  },
  'wings/moth': {
    kind: 'winged',
    q: { sort: 1, L: 0.0425, F: 0.0485, f: 0.0205, H: 0.026, h: 0.0165, W: 0.0118 },
    no: ['f', 'H', 'h', 'W'],
    who: 'The body and the front wing of one male were measured. The hind wing and the widths are guesses ≈.',
    src: [['Wan 2015', 'https://academics.uccs.edu/~hwan/pdf/Wan_RSIF_2015.pdf']],
  },
  'wings/monarch': {
    kind: 'winged',
    q: { sort: 0, L: 0.031, F: 0.05, f: 0.0301, H: 0.036, h: 0.031, W: 0.0062 },
    no: ['L', 'H', 'h', 'W'],
    who: 'The front wing is the middle of many: 43 to 57 mm long, 6.4 to 10.3 cm² each. The hind wing and the body are guesses ≈.',
    src: [['Flockhart 2017', P + '5381079']],
  },
  'wings/humming': {
    kind: 'flying',
    q: byBird['calypte-anna'],
    no: [],
    who: 'Weight, wing, beak and tail were measured on birds in museums. Neck and feathers are guesses ≈.',
    src: [
      ['AVONET 2022', 'https://doi.org/10.1111/ele.13898'],
      ['Fox 2026', 'https://doi.org/10.6084/m9.figshare.32089083'],
    ],
  },
};
// the sizes of a life, as handles: each knows where it stood, and whether anybody measured it
export function bodyOf(id) {
  const b = BODY[id];
  if (!b) return null;
  if (b.k) return b;
  const K = KINDS[b.kind];
  b.id = id;
  b.k = K.k
    .filter(k => b.q[k.id] != null)
    .map(k => {
      const s = b.q[k.id],
        no = b.no.includes(k.id);
      // a length can be pulled to a quarter and to four times itself, a share of the body as far as such bodies go
      const [a, z] = k.log && k.id !== 'E' ? [s / 4, s * 4] : [Math.min(k.a, s), Math.max(k.b, s)];
      return { ...k, a, b: z, s, no };
    });
  b.main = K.main;
  // how much more of the sheet it may take than a round picture
  b.room = K.room;
  b.told = b.k.filter(k => !k.no).length;
  b.frame = (q = b.q, o) => K.frame({ ...b.q, ...q }, o);
  b.wide = q => K.wide({ ...b.q, ...q });
  // the same body, z times as long: every length grows alike, and weight with all three
  b.times = (q, z) => {
    if (z === 1) return q;
    const r = { ...q };
    for (const k of b.k)
      if (k.id === 'M') r.M *= z ** 3;
      else if (k.log && k.id !== 'E') r[k.id] *= z;
    return r;
  };
  // others with the same plan, to change into; each keeps the length that is on the page
  b.kin = Object.keys(BODY).filter(i => i !== id && BODY[i].kind === b.kind && BODY[i].q.sort !== undefined && b.q.sort !== undefined);
  return b;
}
export const like = (b, id, q) => {
  const o = bodyOf(id),
    z = q.L / o.q.L,
    r = { ...o.q, L: q.L };
  // a wing is a length of its own, so it is made as much larger or smaller as the body
  if (b.kind === 'winged') for (const k of ['F', 'f', 'H', 'h', 'W']) r[k] = o.q[k] * z;
  return r;
};
