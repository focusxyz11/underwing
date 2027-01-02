// How fast a heart beats at rest: 94 mammals, from a mouse to a blue whale, and 32 birds, from a hummingbird to an ostrich. One law: sixteen
// times the weight, half as many beats. Birds keep it too, on a slower beat of a larger heart.
import D from '../data/beat.json';
import { slug, spreadOut } from './pack.js';
import { byBurn, MAMMAL, wt, watt } from './burn.js';
import { byBird } from './birds.js';
import { look } from '../looks.js';
export const FB = D.fit,
  // beats a minute of the middle mammal that weighs 1 kg; mL of blood that each beat moves for each kg; beats in the longest known life
  PACE = FB.rate.at,
  BLOOD = FB.blood.at,
  LIFE = FB.life.at,
  YEAR = 525960, // minutes in a year
  AIR1 = 20.1, // J from each mL of oxygen
  // the same three numbers for the mammals and for the birds
  MIDDLE = {
    mammal: { n: 'mammal', F: FB, pace: PACE, blood: BLOOD, life: LIFE },
    bird: { n: 'bird', F: FB.bird, pace: FB.bird.rate.at, blood: FB.bird.blood.at, life: FB.bird.life.at },
  };
export const WHAT = {
  Cetacea: s =>
    /Balaen|Eschri/.test(s.fam)
      ? 'a whale that filters its food'
      : /Delphinus|Tursiops|Phocoena|Steno|delphis/.test(s.n)
        ? 'a small whale with teeth'
        : 'a whale with teeth',
  Sirenia: () => 'a sea cow',
  Carnivora: s => (/Phoc|Otar|Odob/.test(s.fam) ? 'a seal or its kin' : 'a hunter'),
  Artiodactyla: () => 'a hoofed animal',
  Perissodactyla: () => 'a hoofed animal',
  Proboscidea: () => 'an elephant',
  Primates: s => (s.n === 'Homo sapiens' ? 'a primate, and you' : 'a primate'),
  Rodentia: () => 'a rodent',
  Pilosa: () => 'a sloth',
  Soricomorpha: s => (s.fam === 'Soricidae' ? 'a shrew' : 'a mole'),
  Monotremata: () => 'a mammal that lays eggs',
  Diprotodontia: () => 'a marsupial',
  Didelphimorphia: () => 'a marsupial',
  Dasyuromorphia: () => 'a marsupial',
  Hyracoidea: () => 'a hyrax',
  Lagomorpha: () => 'a rabbit or its kin',
  Erinaceomorpha: () => 'a hedgehog',
  Cingulata: () => 'an armadillo',
  Scandentia: () => 'a tree shrew',
  Afrosoricida: () => 'a tenrec',
  Chiroptera: () => 'a bat',
};
export const HB = D.a.map((a, i) => {
  // one whose fire was measured too is drawn as it is there
  const b = byBurn[slug(a.n)],
    s = { ...a, i, id: slug(a.n), warm: true, L: b?.L || 0 };
  s.bird = s.g === 'bird' ? byBird[s.id] : null;
  s.kin = s.bird ? null : b;
  // the middle of its own group
  s.its = MIDDLE[s.g];
  s.what = s.bird ? 'a bird' : WHAT[a.ord](s);
  s.pace = a.f * a.M ** 0.25;
  s.beats = a.y && !a.young ? a.f * a.y * YEAR : 0;
  return s;
});
export const byBeat = Object.fromEntries(HB.map(s => [s.id, s]));
export const seen = (s, M, o) => (s.kin ? look(s.kin, M, o) : look(s, M, o));
export const HBPT = (() => {
  const o = new Float32Array(HB.length * 3);
  HB.forEach((s, i) => o.set([s.M, 60 / s.f, i], i * 3));
  return o;
})();
const n2 = x => +x.toPrecision(2),
  n3 = x => +x.toPrecision(3),
  big = x => (+x.toPrecision(2)).toLocaleString('en-US');
export const bpm = f => (f >= 99.5 ? Math.round(f).toLocaleString('en-US') : n2(f)) + ' a minute',
  secs = t => (t >= 0.995 ? n2(t) + ' s' : Math.round(t * 1e3) + ' ms'),
  mls = v => (v >= 995 ? n2(v / 1e3) + ' litres' : v >= 0.995 ? n2(v) + ' mL' : n2(v * 1e3) + ' µL'),
  joules = e => (e >= 0.0995 ? n2(e) + ' J' : n2(e * 1e3) + ' mJ'),
  years = y => (y >= 1.95 ? n2(y) + ' years' : n2(y * 12) + ' months'),
  bn = N => (N >= 0.995e9 ? n2(N / 1e9) + ' billion' : big(N / 1e6) + ' million');
const ST = ['Storlund 2021', 'https://doi.org/10.3389/fphys.2021.690029'],
  HE = ['He 2023', 'https://doi.org/10.14814/phy2.15698'],
  JO = ['Jones 2009', 'https://doi.org/10.1890/08-1494.1'],
  TR = ['Travasso 2025', 'https://doi.org/10.1038/s41598-025-90928-x'],
  LE = ['Levine 1997', 'https://doi.org/10.1016/S0735-1097(97)00246-5'],
  SB = ['Seymour & Blaylock 2000', 'https://doi.org/10.1086/317741'],
  GR = ['Grubb 1983', 'https://doi.org/10.1152/ajpheart.1983.245.4.H567'],
  AG = ['AnAge', 'https://doi.org/10.1093/nar/gkad927'],
  // who timed each bird
  BY = {
    'Arnold and others 2011': '10.1111/j.1557-9263.2011.00332.x',
    'Bevan and others 1997': '10.1242/jeb.200.4.661',
    'Bevan and others 2002': '10.1046/j.1365-2435.2002.00622.x',
    'Bonadonna and others 2024': '10.1186/s40317-024-00374-1',
    'Borneman and others 2014': '10.1650/condor-14-48.1',
    'Brown and others 2022': '10.1111/1365-2435.14055',
    'Busch and others 1984': 'https://digitalcommons.usf.edu/jrr/vol18/iss2/7',
    'Butler & Woakes 1980': '10.1242/jeb.85.1.213',
    'Diamond & Studer-Thiersch 2024': '10.5038/2074-1235.52.2.1597',
    'Duriez and others 2014': '10.1371/journal.pone.0084887',
    'Gessaman 1978': '10.2307/1367929',
    'Green 2001': 'https://etheses.bham.ac.uk/id/eprint/4758',
    'Groscolas and others 2010': '10.1242/jeb.033720',
    'Grubb and others 1983': '10.1242/jeb.104.1.193',
    'Hawkes and others 2014': '10.1371/journal.pone.0094015',
    'Kanwisher and others 1978': '10.1093/auk/95.2.288',
    'Lasiewski 1964': '10.1086/physzool.37.2.30152332',
    'Lasiewski and others 1964': '10.2307/1365646',
    'Linek and others 2021': '10.1098/rstb.2020.0213',
    'Louw and others 1969': 'https://the-eis.com/elibrary/sites/default/files/downloads/literature/Louw_1969_sci_pap_NDRS_ostrich.pdf',
    'Meir and others 2008': '10.1242/jeb.013235',
    'Pelletier and others 2008': '10.1098/rspb.2008.0422',
    'Peters and others 2005': '10.1242/jeb.01751',
    'Sakamoto and others 2013': '10.1242/jeb.079905',
    'Sapir and others 2010': '10.1371/journal.pone.0013956',
    'Schaub & Prinzinger 1999': '10.1016/S1095-6433(99)00136-1',
    'Steen and others 1988': '10.1111/j.1748-1716.1988.tb08493.x',
    'Steiger and others 2009': '10.1086/605336',
    'Stephenson and others 1986': '10.1242/jeb.126.1.341',
  },
  // what each bird was doing
  HOW = {
    night: 'at night, asleep or in the dark',
    nest: 'on its nest',
    quiet: 'long undisturbed',
    lowest: 'the lowest of its day',
    sea: 'awake, sitting on the sea',
  };
export const COLLECTED = { S: ST, H: HE },
  FROM_LIFE = JO,
  lifeOf = s => (s.bird ? AG : JO),
  doing = s => [...new Set(s.of.map(o => HOW[o[6]]))].filter(Boolean).join(', '),
  // who collected the numbers behind its pulse
  srcOf = s =>
    s.bird
      ? [...new Set(s.of.map(o => o[3]))].map(w => [w, BY[w].startsWith('http') ? BY[w] : 'https://doi.org/' + BY[w]])
      : [...new Set(s.of.filter(o => o[2] === s.s).map(o => o[4]))].map(k => COLLECTED[k]);
const pm = f => f.power.toFixed(2).replace('-', '−') + ' ± ' + f.sure.toFixed(2);
export function beatChain(s) {
  const own = s.B > 0,
    { F, n: kind, pace: PC, blood: BL, life: LF } = s.its,
    // its own beats, or without them the middle number
    N0 = s.beats || LF,
    wide = (v, p) => {
      const f = seen(s, p.M);
      return 8.46 / f.s.zoom / f.q;
    };
  const c = {
    kd: 'beat',
    id: 'beat/' + s.id,
    beat: s,
    sel: 'M',
    soft: 1,
    stopAt: null,
    k: [
      { id: 'M', n: 'weight', a: s.M / 1e4, b: s.M * 1e4, s: s.M, log: 1, l: null, f: v => 'weighs ' + wt(v) },
      {
        id: 'c',
        n: 'pace',
        a: s.pace / 6,
        b: s.pace * 6,
        s: s.pace,
        log: 1,
        l: 0,
        f: v => `pace ${n2(v / PC)}× the middle ${kind}’s`,
      },
      {
        id: 'sv',
        n: 'blood',
        a: 0.2,
        b: 8,
        s: s.v ? s.v[0] : BL,
        log: 1,
        l: 2,
        f: v => `${n2(v)} mL of blood a beat for each kg${s.v && Math.abs(v - s.v[0]) < 1e-9 ? '' : ' ≈'}`,
      },
      {
        id: 'w',
        n: 'fire',
        a: 0.3,
        b: 30,
        // a bird whose fire nobody measured has that of the middle bird of its weight
        s: own ? s.B / s.M ** 0.75 : s.bird ? F.fire[0] * s.M ** (F.fire[1] - 0.75) : MAMMAL,
        log: 1,
        l: 3,
        f: v => `a fire ${n2(v / MAMMAL)}× the middle mammal’s${own ? '' : ' ≈'}`,
      },
      {
        id: 'N',
        n: 'beats in a life',
        a: 1e8,
        b: 1e10,
        s: N0,
        log: 1,
        l: 4,
        f: v => `${bn(v)} beats in a long life${s.beats && Math.abs(v - s.beats) < 1 ? '' : ' ≈'}`,
      },
    ],
    d: [
      ['self', 'it weighs', wt, wide, 'M'],
      ['rate', 'at rest its heart beats', bpm, wide],
      ['gap', 'from one beat to the next', secs, () => NaN],
      ['blood', 'blood in each beat', v => mls(v) + (s.v ? '' : ' ≈'), () => NaN],
      ['joule', 'one beat brings each kilogram', v => joules(v) + (own ? '' : ' ≈'), () => NaN],
      ['life', s.beats ? 'its longest known life' : 'so a long life is', v => years(v) + (s.beats ? '' : ' ≈'), () => NaN],
    ],
    l: [
      {
        eq: 'pace ÷ weight^¼',
        w: 'a bigger body has a slower heart',
        lean: 'half_as_often',
        proves: 'Sixteen times the weight beats exactly half as often, if the power is −¼.',
        assume: `That the power is −¼. We find ${pm(FB.rate)} for ${F.rate.n} ${s.bird ? 'birds at rest' : 'grown mammals that were awake'}, and ${F.rate.kin.map(x => x.toFixed(2).replace('-', '−')).join(' to ')} with relatives counted as relatives.${s.bird ? ` A bird’s heart beats ${n2(PC / PACE)} times as often as that of a mammal of its weight. That number is rough, because the calmer an animal is, the slower its heart ≈. Grubb’s nine birds give three quarters, at one kilogram.` : ' Another set of 95, which its owners do not let us copy, gives −0.16, so the true one may be weaker.'}`,
        src: [...srcOf(s), s.bird ? GR : TR],
        take: s.bird ? 'a bird at rest' : 'an animal that is awake and at rest',
        now: (v, p) => `${n3(p.c)} ÷ (${wt(p.M)} ÷ 1 kg)^¼ = ${bpm(v[1])}`,
      },
      {
        eq: '1 ÷ pulse',
        w: 'so each beat of a big one takes longer',
        lean: 'twice_the_wait',
        proves: 'Half as many beats a minute leaves exactly twice as long between two of them.',
        assume: 'Nothing new. It follows from the step before.',
        src: srcOf(s),
        take: 'an even pulse',
        now: (v, p) => `60 s ÷ ${v[1] >= 99.5 ? Math.round(v[1]) : n2(v[1])} = ${secs(v[2])}`,
      },
      {
        eq: 'blood × weight',
        w: 'a big heart moves more with each beat, as much more as the body weighs',
        lean: 'blood_keeps_up',
        proves:
          'Sixteen times the blood, half as often, is eight times as much each minute: just as much more as the fire of a body sixteen times heavier needs.',
        assume: `That each beat moves the same share of the body: ${n2(BL)} mL for each kg ≈. It was measured on ${F.blood.n} kinds${s.bird ? ` of bird, and the power there is ${F.blood.power}. In mammals it is ${n2(BLOOD)} mL: a bird has the larger heart` : `, and the power there is ${pm(F.blood)}`}.${s.v ? ` This one was measured itself, by ${s.v[1]}.` : ''}`,
        src: s.bird ? [GR] : [HE, SB],
        take: 'an animal at rest',
        now: (v, p) => `${n2(p.sv)} mL × ${wt(p.M).replace(/ (k?g|mg|t)$/, ' $1')} = ${mls(v[3])}`,
      },
      {
        eq: 'each ÷ pulse',
        w: 'one beat brings each kilogram the same, in a small body and in a big one',
        lean: 'same_each_beat',
        proves:
          'Eight times the fire, in sixteen times the weight, with half as many beats: each kilogram gets exactly the same from each beat.',
        assume: `That the fire grows as weight^¾ and the pulse as weight^−¼. Where both were measured on one kind${s.bird ? ' of bird' : ''} (${s.bird ? `only ${F.joule.n}` : F.joule.n} of them), one beat brings a kilogram ${F.joule.span.map(n2).join(' to ')} J, most often about ${n2(F.joule.at)} J${s.bird ? `; in mammals it is about ${n2(FB.joule.at)} J` : ', at every weight'}.${own ? '' : ` The fire of this one was not measured, so it is given that of the middle ${kind} ≈.`}`,
        src: [...(s.bird ? [] : [JO]), ...srcOf(s)],
        take: 'an animal at rest, with an empty stomach',
        now: (v, p) => `${watt(p.w * p.M ** 0.75)} ÷ ${wt(p.M)} × ${secs(v[2])} = ${joules(v[4])}`,
      },
      {
        eq: 'beats ÷ pulse',
        w: 'the same number of beats lasts a slow heart longer',
        lean: 'lives_twice',
        proves: 'With the same number of beats, a heart that beats half as often lasts exactly twice as long.',
        assume: s.bird
          ? `That the number stays the same. In birds it does so only roughly: for ${F.life.n} kinds the middle is ${bn(LF)}, about twice that of mammals, ${Math.round(F.life.near * 100)}% have between half and twice as many, and big ones have fewer (weight^${pm(F.life)}). Lives are the longest on record, many of them of wild birds that wore a ring.`
          : `That the number stays the same. For ${FB.life.n} kinds it is close to that: the middle is ${bn(LIFE)}, ${Math.round(FB.life.near * 100)}% have between half and twice as many, and big ones have hardly fewer (weight^${FB.life.power.toFixed(2).replace('-', '−')}). It does not say that beats run out: people, monkeys and cats have far more. Lives are the longest on record, most of them in zoos.`,
        src: s.bird ? [AG] : [JO, LE],
        take: 'the pulse at rest, all through its life',
        now: (v, p) => `${bn(p.N)} ÷ ${bpm(v[1])} = ${years(v[5])}`,
      },
    ],
    lim: [],
    f: p => {
      const f = p.c / p.M ** 0.25,
        t = 60 / f;
      return [p.M, f, t, p.sv * p.M, ((p.w * p.M ** 0.75) / p.M) * t, p.N / f / YEAR];
    },
    frame(i, p) {
      const n = c.d[i][0];
      return seen(s, p.M, n === 'rate' || n === 'joule' ? { cam: [-0.75, 0.2, 11] } : {});
    },
  };
  return c;
}
const lg = Math.log10,
  grown = HB.filter(s => s.s < 2 && !s.young),
  best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x)),
  FIRST = [
    byBeat['mus-musculus'],
    byBeat['homo-sapiens'],
    best(HB, s => s.M),
    byBeat['elephas-maximus'],
    byBeat['calypte-costae'],
    byBeat['struthio-camelus'],
  ];
export const HBPICK = spreadOut(
  [...FIRST, ...grown],
  s => [lg(s.M), 2 * lg(s.f)],
  [
    [FIRST[0], 'the fastest'],
    [FIRST[1], 'you'],
    [FIRST[2], 'the heaviest'],
    [FIRST[3], 'the heaviest on land'],
    [FIRST[4], 'the smallest'],
    [FIRST[5], 'the heaviest bird'],
  ],
  10,
);
// others with nearly the same number of beats in their longest life, of very different weight
export const beatLike = (s, n) => {
  const N = s.beats || s.its.life,
    o = [];
  for (const [, a] of HB.filter(a => a.beats && a !== s && Math.abs(lg(a.M / s.M)) > 0.5)
    .map(a => [Math.abs(lg(a.beats / N)), a])
    .sort((a, b) => a[0] - b[0]))
    if (!o.some(b => b.what === a.what) && o.push(a) === n) break;
  return o;
};
