// How fast a body burns at rest: 1,086 animals, from a mite to a camel. One law: sixteen times the weight, eight times the fire.
import D from '../data/burn.json';
import { unpack, slug, spreadOut } from './pack.js';
import { byBird } from './birds.js';
import { kg } from './bones.js';
import { look } from '../looks.js';
export const FITS = D.fit,
  SKIN = 0.1, // m² of skin for 1 kg; it grows as weight^⅔ (8.4 to 11 in the old units for guinea pigs, pigs, rats, mice, rabbits)
  AIR8 = 8, // W that leave each m² for each degree, in still air: 4.5 as warm rays, 3.4 by the air (de Dear 1997)
  FAT = 39e6, // J in each kg of fat
  HOT = 40, // °C: hotter than this for long, and most animals die ≈
  WARM = 25; // °C: what a cold-blooded animal burns was brought to this warmth
const num = unpack(D.b, 6),
  G = ['mammal', 'bird', 'reptile', 'insect', 'spider', 'other'],
  ORD = {
    Afrosoricida: 'a tenrec or a golden mole',
    Artiodactyla: 'a hoofed animal',
    Perissodactyla: 'a hoofed animal',
    Carnivora: 'a hunter',
    Chiroptera: 'a bat',
    Cingulata: 'an armadillo',
    Erinaceomorpha: 'a hedgehog or its kin',
    Eulipotyphla: 'a hedgehog or its kin',
    Soricomorpha: 'a shrew or a mole',
    Hyracoidea: 'a hyrax',
    Lagomorpha: 'a rabbit, a hare or a pika',
    Macroscelidea: 'an elephant shrew',
    Monotremata: 'a mammal that lays eggs',
    Pholidota: 'a pangolin',
    Pilosa: 'a sloth or an anteater',
    Primates: 'a primate',
    Rodentia: 'a rodent',
    Scandentia: 'a tree shrew',
    Sirenia: 'a sea cow',
    Tubulidentata: 'the only one of its kind',
    Testudines: 'a turtle',
    Araneae: 'a spider',
    Ixodida: 'a tick',
    Mesostigmata: 'a mite',
    Sarcoptiformes: 'a mite',
    Trombidiformes: 'a mite',
    Amblypygi: 'a whip spider',
    Isopoda: 'a woodlouse',
    Scolopendromorpha: 'a centipede',
    Coleoptera: 'a beetle',
    Hymenoptera: 'an ant',
    Lepidoptera: 'a moth',
    Diptera: 'a fly',
    Odonata: 'a dragonfly',
    Hemiptera: 'a bug',
    Heteroptera: 'a bug',
    Orthoptera: 'a cricket or a grasshopper',
    Orthoperta: 'a cricket or a grasshopper',
    Blattodea: 'a cockroach',
  },
  SNAKE = /Colubridae|Elapidae|Pythonidae|Acrochordidae/,
  what = s =>
    s.g === 'bird'
      ? 'a bird'
      : s.ord === 'Squamata'
        ? SNAKE.test(s.fam)
          ? 'a snake'
          : 'a lizard'
        : s.fam === 'Rhinotermitidae'
          ? 'a termite'
          : /marsup|Dasyuro|Didelphi|Diproto|Peramel|Notorycte/.test(s.ord)
            ? 'a marsupial'
            : ORD[s.ord] || 'an animal';
export const BU = D.n.split('\n').map((t, i) => {
  const [n, c] = t.split('\t'),
    v = (j, a, b) => 10 ** (a + (num(i, j) / 65535) * (b - a)),
    x = num(i, 5),
    s = { i, n, c: c || n, id: slug(n), M: v(0, -9, 3), B: v(1, -9, 3), L: num(i, 2) ? v(2, -2, 1) : 0, g: G[x >> 8] };
  [s.fam, s.ord] = D.f[num(i, 3)];
  s.ref = D.r[num(i, 4)];
  s.t = x & 255 ? ((x & 255) - 1) / 4 : null;
  s.warm = s.g === 'mammal' || s.g === 'bird';
  // a name in -i and one in -ii are one name (rule 33.4 of zoology's code)
  s.bird = s.g === 'bird' ? byBird[s.id] || byBird[s.id.replace(/ii?$/, e => (e === 'i' ? 'ii' : 'i'))] : null;
  if (s.bird && s.c === s.n) s.c = s.bird.c;
  s.what = what(s);
  s.fire = s.B / s.M ** 0.75;
  return s;
});
export const byBurn = Object.fromEntries(BU.map(s => [s.id, s])),
  MAMMAL = D.fit.mammals.at, // the fire of the middle mammal: W for one of 1 kg
  // the middle cold-blooded one, at 25 degrees
  COLD = (L => L[L.length >> 1])(
    BU.filter(s => !s.warm)
      .map(s => s.fire)
      .sort((a, b) => a - b),
  );
export const BUPT = (() => {
  const o = new Float32Array(BU.length * 3);
  BU.forEach((s, i) => o.set([s.M, s.B, i], i * 3));
  return o;
})();
const n2 = x => +x.toPrecision(2),
  n3 = x => +x.toPrecision(3),
  big = x => (+x.toPrecision(2)).toLocaleString('en-US');
export const wt = M => (M >= 1e-3 ? kg(M) : M >= 0.995e-6 ? n3(M * 1e6) + ' mg' : n3(M * 1e9) + ' µg'),
  watt = B =>
    B >= 99.5
      ? big(B) + ' W'
      : B >= 0.995
        ? n2(B) + ' W'
        : B >= 0.995e-3
          ? n2(B * 1e3) + ' mW'
          : B >= 0.995e-6
            ? n2(B * 1e6) + ' µW'
            : n2(B * 1e9) + ' nW',
  days = d => (d >= 730 ? n2(d / 365) + ' years' : d >= 99.5 ? big(d) + ' days' : d >= 1.95 ? n2(d) + ' days' : n2(d * 24) + ' hours'),
  deg = x => (x < 0.095 ? 'under 0.1' : x < 9.95 ? n2(x) : Math.round(x)) + ' °C',
  size = z => (z >= 9.95 ? big(z) : n2(z)) + '× its size',
  // against the middle mammal of the same weight
  against = f => n2(f) + '×';
const HE = ['Herberstein 2022', 'https://doi.org/10.1038/s41597-022-01364-9'],
  JO = ['Jones 2009', 'https://doi.org/10.1890/08-1494.1'],
  W3 = ['White & Seymour 2003', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC153045'],
  W9 = ['White 2009', 'https://doi.org/10.1111/j.1558-5646.2009.00747.x'],
  LI = ['Lindstedt & Boyce 1985', 'https://doi.org/10.1086/284385'],
  CH = ['Cheung 2009', 'https://doi.org/10.1016/j.jss.2008.05.002'],
  IT = ['Itoh 2018', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6219877'],
  DE = ['de Dear 1997', 'https://doi.org/10.1007/s004840050035'],
  SP = ['Speakman & Król 2010', 'https://doi.org/10.1111/j.1365-2656.2010.01689.x'];
export const FROM = s => (s.ref === 'PanTHERIA' ? JO : HE),
  // how much hotter or colder the fire of a cold-blooded one burns as it warms: twice for 10 degrees, a little more in reptiles
  q10 = s => (s.g === 'reptile' ? 2.44 : 2);
export function burnChain(s) {
  const Q = q10(s),
    still = s.warm ? 20 : WARM,
    air = p => (s.warm ? p.Ta : p.T),
    f0 = p => look(s, p.M),
    wide = (v, p) => {
      const f = f0(p);
      return 8.46 / f.s.zoom / f.q;
    };
  const c = {
    kd: 'burn',
    id: 'burn/' + s.id,
    burn: s,
    sel: 'M',
    soft: 1,
    stopAt: null,
    k: [
      { id: 'M', n: 'weight', a: s.M / 1e3, b: s.M * 1e6, s: s.M, log: 1, l: null, f: v => 'weighs ' + wt(v) },
      { id: 'c', n: 'fire', a: s.fire / 30, b: s.fire * 30, s: s.fire, log: 1, l: 0, f: v => `a fire ${against(v / MAMMAL)} a mammal’s` },
      ...(s.warm ? [] : [{ id: 'T', n: 'warmth', a: 0, b: 39, s: WARM, l: 0, f: v => `it is ${n3(v)} °C warm` }]),
      {
        id: 'fat',
        n: 'fat',
        a: 0.01,
        b: 0.6,
        s: 0.1,
        log: 1,
        l: 2,
        f: v => `${n2(v * 100)}% of it is fat${Math.abs(v - 0.1) < 1e-9 ? ' ≈' : ''}`,
      },
      {
        id: 'h',
        n: 'air',
        a: 3,
        b: 600,
        s: AIR8,
        log: 1,
        l: 3,
        f: v =>
          Math.abs(v - AIR8) < 0.05
            ? 'still air ≈'
            : v < AIR8
              ? 'thicker fur'
              : v < 90
                ? `wind, cools ${n2(v / AIR8)}×`
                : `water, cools ${n2(v / AIR8)}×`,
      },
      ...(s.warm ? [{ id: 'Ta', n: 'warmth outside', a: -30, b: 39, s: 20, l: 4, f: v => `${n2(v)} °C outside` }] : []),
    ],
    d: [
      ['self', 'it weighs', wt, wide, 'M'],
      ['fire', 'at rest it burns', watt, wide],
      ['each', 'each kilogram burns', v => watt(v), () => NaN],
      ['lasts', 'its own fat lasts it', v => days(v) + ' ≈', () => NaN],
      ['warmer', 'its skin is warmer by', v => deg(v) + ' ≈', wide],
      ['grown', 'a copy is too hot at', v => size(v) + ' ≈', (v, p) => (v[5] > 1 ? wide(v, p) * v[5] : NaN)],
    ],
    l: [
      {
        eq: 'fire × weight^¾',
        w: 'a bigger body burns more, but not as much more as it weighs',
        lean: 'eight_for_sixteen',
        proves: 'Sixteen times the weight burns exactly 8 times as much, if the power is ¾.',
        assume: `That the power is ¾. With relatives counted as relatives, we find ${FITS.mammals.kin.map(x => x.toFixed(2)).join(' to ')} for mammals and ${FITS.birds.kin.map(x => x.toFixed(2)).join(' to ')} for birds. Others find ⅔, or a different one in each family. Why it is less than 1 is still argued.`,
        src: [FROM(s), W3, W9],
        take: 'an animal at rest, with an empty stomach',
        now: (v, p) => `${n2(p.c * (s.warm ? 1 : Q ** ((p.T - WARM) / 10)))} W × (${wt(p.M)} ÷ 1 kg)^¾ = ${watt(v[1])}`,
      },
      {
        eq: 'fire ÷ weight',
        w: 'so each part of a bigger body burns more slowly',
        lean: 'half_for_each',
        proves: 'Sixteen times the weight, and each kilogram burns exactly half as much.',
        assume: 'Nothing new. It follows from the step before.',
        src: [FROM(s)],
        take: 'any weight above zero',
        now: (v, p) => `${watt(v[1])} ÷ ${wt(p.M)} = ${watt(v[2])} for each kg`,
      },
      {
        eq: 'fat ÷ each',
        w: 'a slow fire makes the same share of fat last longer',
        lean: 'lasts_twice',
        proves: 'The same share of fat lasts exactly twice as long where each kilogram burns half as much.',
        assume:
          'That a tenth of it is fat ≈, and that it only rests. A kilogram of fat holds 39 MJ. Big mammals often carry a larger share.',
        src: [LI],
        take: 'an animal that lies still',
        now: (v, p) => `${n2(p.fat * 100)}% × 39 MJ ÷ ${watt(v[2])} = ${days(v[3])}`,
      },
      {
        eq: 'fire ÷ skin',
        w: 'all it burns turns to heat, which warms the skin above the air',
        lean: 'hardly_warmer',
        proves: '4,096 times the weight burns 512 times as much, through 256 times the skin. So it is only twice as much warmer.',
        assume:
          'That each has a tenth of a square metre of skin for 1 kg, growing as weight^⅔. That was measured on mice, rats, ferrets, pigs and rabbits, give or take a sixth; for others it is a guess ≈. Nothing is lost by sweat or breath here.',
        src: [CH, IT, DE],
        take: 'a dry skin in still air',
        now: (v, p) => `${watt(v[1])} ÷ (${n2(SKIN * p.M ** (2 / 3))} m² × ${n2(p.h)} W) = ${deg(v[4])}`,
      },
      {
        eq: 'room ÷ warmer',
        w: 'a copy burning as hard has too little skin for its heat',
        lean: 'too_hot_at',
        proves: 'A copy z times longer, burning as hard, is z times as much warmer. So it lives up to this size, and not past it.',
        assume: `That it dies when its skin must be hotter than ${HOT} °C ≈, and that it cannot sweat. Real big ones burn more slowly in every part, and so escape.`,
        src: [SP],
        take: 'the same shape, burning as hard in each part',
        now: (v, p) => `(${HOT} − ${n3(air(p))} °C) ÷ ${deg(v[4])} = ${size(v[5])}`,
      },
    ],
    lim: [[4, (v, p) => v[4] > HOT - air(p), 'dry, it would be too hot already: it must sweat, pant or cool off in water']],
    f: p => {
      const B = p.c * p.M ** 0.75 * (s.warm ? 1 : Q ** ((p.T - WARM) / 10)),
        e = B / p.M,
        dT = B / (SKIN * p.M ** (2 / 3) * p.h);
      return [p.M, B, e, (p.fat * FAT) / e / 86400, dT, (HOT - air(p)) / dT];
    },
    // the air around it now, for the drawings
    air,
    still,
    frame(i, p) {
      const n = c.d[i][0];
      return look(
        s,
        p.M,
        // what flies or lies flat is seen from above at every step
        /Chiroptera|Lepidoptera|Testudines/.test(s.ord) || s.what === 'a snake'
          ? {}
          : n === 'grown'
            ? { cam: [-0.75, s.g === 'insect' || s.g === 'spider' ? 0.5 : 0.05, 11] }
            : n === 'fire' || n === 'warmer'
              ? { cam: s.bird || s.warm ? [-0.75, 0.2, 11] : undefined }
              : {},
      );
    },
  };
  return c;
}
const lg = Math.log10,
  known = BU.filter(s => s.c !== s.n),
  best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x));
// of each sort of animal, the one in the middle by weight stands for all: no two of a sort are shown together
const FIRST = [byBurn['mus-musculus'], best(BU, s => -s.M), best(BU, s => s.M), byBurn['morelia-spilota']],
  sorts = [...new Set(known.map(s => s.what))]
    .filter(w => !FIRST.some(s => s.what === w))
    .map(w => known.filter(s => s.what === w).sort((a, b) => a.M - b.M))
    .map(L => L[L.length >> 1]);
export const BUPICK = spreadOut(
  [...FIRST, ...sorts],
  s => [lg(s.M), lg(s.B)],
  [
    [FIRST[0], 'the best known'],
    [FIRST[1], 'the lightest'],
    [FIRST[2], 'the heaviest'],
    [FIRST[3], 'cold-blooded'],
  ],
  10,
);
// others of the same weight that are built another way
export const burnLike = (s, n) => {
  const o = [];
  for (const [, a] of known
    .filter(a => a.what !== s.what)
    .map(a => [Math.abs(lg(a.M / s.M)), a])
    .sort((a, b) => a[0] - b[0]))
    if (!o.some(b => b.what === a.what) && o.push(a) === n) break;
  return o;
};
// how many of its own group burn less for their weight
export const among = s => {
  const L = BU.filter(b => b.g === s.g);
  return [L.filter(b => b.fire < s.fire).length, L.length - 1];
};
