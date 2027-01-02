// The left sheet: what somebody would note down who went out and looked. Every line comes from the measurements.
import LAND from './data/land.json';
import { forms } from './lives.js';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// things of a known size, to stand beside: metres ≈
const BESIDE = [
  [1.5e-10, 'an atom'],
  [2.5e-9, 'DNA, across'],
  [1e-7, 'a virus'],
  [2e-6, 'a germ'],
  [7e-5, 'a hair’s width'],
  [4e-3, 'an ant'],
  [0.18, 'a hand'],
  [1.7, 'you'],
  [12, 'a house'],
  [330, 'the Eiffel Tower'],
];
const nice = x => (x < 9.95 ? +x.toPrecision(2) : +x.toPrecision(2)).toLocaleString('en-US'),
  word = x => (x >= 0.95e9 ? nice(x / 1e9) + ' billion' : x >= 0.95e6 ? nice(x / 1e6) + ' million' : nice(x));
// how many times larger than life a drawing is, on a screen of 96 dots an inch
export const drawn = (px, w) => {
  if (!(w > 0) || !isFinite(w)) return '';
  const m = ((px / 96) * 0.0254) / w;
  return m > 1.06
    ? `drawn ${word(m)} times larger than life`
    : m < 0.94
      ? `drawn ${word(1 / m)} times smaller than life`
      : 'drawn at life size';
};
// every step of a chain at its own size, on one line from the smallest to the largest
export function ladder(ws, W, c) {
  const ok = ws.map((w, i) => [w, i]).filter(a => a[0] > 0 && isFinite(a[0]));
  if (!ok.length) return null;
  ok.sort((a, b) => a[0] - b[0]);
  let lo = Math.log10(ok[0][0]) - 0.5,
    hi = Math.log10(ok[ok.length - 1][0]) + 0.5;
  // at least three steps of ten, and something known at each end
  if (hi - lo < 3) [lo, hi] = [(lo + hi) / 2 - 1.5, (lo + hi) / 2 + 1.5];
  const X = w => ((Math.log10(w) - lo) / (hi - lo)) * (W - 16) + 8,
    x = ok.map(a => X(a[0])),
    g = Math.min(c + 6, (W - c) / Math.max(1, ok.length - 1)),
    q = x.map(v => Math.max(c / 2, Math.min(W - c / 2, v)));
  for (let r = 0; r < 60; r++)
    for (let i = 1; i < q.length; i++) {
      const o = g - (q[i] - q[i - 1]);
      if (o > 0.1) {
        q[i] = Math.min(W - c / 2, q[i] + o / 2);
        q[i - 1] = Math.max(c / 2, q[i - 1] - o / 2);
      }
    }
  let t = '',
    end = -9;
  for (let d = Math.ceil(lo); d <= hi; d++) t += `<path class="mi" d="M${X(10 ** d).toFixed(1)} 14v5"/>`;
  for (const [w, n] of BESIDE) {
    const u = X(w),
      half = n.length * 3.3;
    if (u < 4 || u > W - 4) continue;
    const at = Math.max(half, Math.min(W - half, u));
    if (at - half < end + 8) continue;
    end = at + half;
    t += `<path d="M${u.toFixed(1)} 14v9"/><text x="${at.toFixed(1)}" y="38" text-anchor="middle">${n}</text>`;
  }
  t += `<path d="M2 14H${W - 2}"/>` + q.map((v, i) => `<path class="to" d="M${v.toFixed(1)} 0L${x[i].toFixed(1)} 14"/>`).join('');
  return { at: ok.map((a, i) => ({ i: a[1], x: q[i] })), svg: t, far: ok[ok.length - 1][0] / ok[0][0] > 30 };
}
/* where it lives: the coast as the old maps drew it, with the water in lines */
const mx = o => (o + 180) * 2,
  my = a => (90 - a) * 2;
export function map(m) {
  let s = m.p ? `<path class="ho" d="${m.p}"/>` : '';
  if (m.lat) {
    const [a, b] = m.lat;
    s += `<path class="ba" d="M0 ${my(b).toFixed(0)}H720M0 ${my(a).toFixed(0)}H720"/>`;
  }
  for (const [a, o, r] of m.at || [])
    s += r
      ? `<ellipse class="ra" cx="${mx(o).toFixed(0)}" cy="${my(a).toFixed(0)}" rx="${(r * 2).toFixed(1)}" ry="${(r * 2).toFixed(1)}"/><circle cx="${mx(o).toFixed(0)}" cy="${my(a).toFixed(0)}" r="5"/>`
      : `<circle cx="${mx(o).toFixed(0)}" cy="${my(a).toFixed(0)}" r="7"/>`;
  return `<svg class="map" viewBox="0 10 720 292" role="img" aria-label="${esc(m.say || 'Where it lives')}"><path class="w1" d="${LAND}"/><path class="w2" d="${LAND}"/><path class="w3" d="${LAND}"/><path class="la" d="${LAND}"/>${s}</svg>`;
}
export const facts = L =>
  `<dl class="fct">${L.filter(a => a[1])
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join('')}</dl>`;
export const place = (m, L) =>
  `<div class="pla${m ? '' : ' one'}">${m ? `<figure>${map(m)}<figcaption>${esc(m.say || '')}</figcaption></figure>` : ''}${facts(L)}</div>`;
export const story = (a, b) =>
  `<div class="sto"><div><h3>The trick</h3><p>${esc(a)}</p></div><div><h3>In this one</h3><p>${esc(b)}</p></div></div>`;
export const trickOf = id => {
  const [k, l] = id.split('/'),
    f = forms[k];
  return f.ps?.[f.l[l]?.as] || f.p;
};
/* birds */
const HOME = [
    ,
    'forest',
    'shrubland',
    'open woodland',
    'grassland',
    'wetland',
    'the sea',
    'rocks and cliffs',
    'towns and fields',
    'the coast',
    'rivers',
    'desert',
  ],
  FOOD = [
    ,
    'insects and other small animals',
    'a bit of everything',
    'fruit',
    'fish and other water animals',
    'seeds',
    'nectar',
    'mammals, birds and reptiles',
    'plants on land',
    'water plants',
    'dead animals',
  ],
  WAYS = [, 'perched in the open or in trees', 'mostly on the ground', 'now here, now there', 'mostly in the air', 'mostly on the water'],
  GO = [, 'stays all year', 'some of them travel', 'travels far, every year'];
export function birdField(s, all) {
  const l = s.life,
    at = l[2] && l[3] ? [l[2] - 91, (l[3] - 1) * 2 - 180] : null,
    km2 = l[6] ? 10 ** (((l[6] - 1) / 254) * 8.2) : 0,
    lighter = all.filter(b => b.M < s.M).length;
  return place(
    at && {
      at: [[...at, km2 ? Math.sqrt(km2 / Math.PI) / 111 : 0]],
      lat: l[4] && l[5] ? [l[4] - 91, l[5] - 91] : null,
      say: 'Its range is as large as the circle, and lies between the dashed lines ≈',
    },
    [
      ['Home', HOME[l[0] >> 4]],
      ['Eats', FOOD[l[0] & 15]],
      ['By day', WAYS[l[1] >> 4]],
      ['Seasons', GO[l[1] & 15]],
      [
        'Weight',
        `${lighter.toLocaleString('en-US')} kinds of bird are lighter, ${(all.length - lighter - 1).toLocaleString('en-US')} heavier`,
      ],
    ],
  );
}
/* trees */
const WOOD = {
    TempF: 'temperate forest',
    TropRF: 'tropical rainforest',
    TempRF: 'temperate rainforest',
    TropSF: 'tropical forest with a dry season',
    BorF: 'northern forest',
    Wo: 'open woodland',
    Sav: 'savannah',
    Gr: 'grassland',
    Sh: 'shrubland',
    De: 'desert',
  },
  LEAF = {
    EA: 'broad, green all year',
    EG: 'needles or scales, green all year',
    DA: 'broad, falls every year',
    DG: 'needles, falls every year',
  };
export function treeField(s, len) {
  const at = s.at;
  return place(
    at[0].length && { at: at[0], say: at[0].length === 1 ? 'Where it was measured' : `The ${at[0].length} places where it was measured` },
    [
      [
        'Home',
        at[1]
          .map(v => WOOD[v])
          .filter(Boolean)
          .join(', ') || 'planted, or not noted',
      ],
      ['Leaves', LEAF[s.pft]],
      ['Measured', `${s.k.toLocaleString('en-US')} ${s.k === 1 ? 'plant' : 'plants'}, by ${s.st} ${s.st === 1 ? 'team' : 'teams'}`],
      ['From', s.mn < s.H ? `${len(s.mn)} to ${len(s.H)} tall` : `${len(s.H)} tall`],
    ],
  );
}
/* animals */
const KIN = {
  g: 'rodents and rabbits',
  c: 'flesh-eaters',
  r: 'reptiles',
  u: 'hoofed animals',
  p: 'monkeys, apes and their kin',
  m: 'pouched animals',
  a: 'elephants and their kin',
  x: 'sloths, anteaters and armadillos',
  i: 'moles, shrews and hedgehogs',
  d: 'dinosaurs, on four legs',
  b: 'dinosaurs, on two legs',
};
export function animalField(s, all, kg, wid) {
  const L = all.filter(b => !b.dn === !s.dn),
    lighter = L.filter(b => b.M < s.M).length;
  return place(null, [
    ['Kin', KIN[s.g] + (s.cla ? ` (${s.cla})` : '')],
    ['Weight', `${kg(s.M)}${s.dn ? ' ≈' : ''}: heavier than ${lighter} of the ${L.length} ${s.dn ? 'dinosaurs' : 'living animals'} here`],
    ['Thigh bone', `${wid(s.D)} thick, ${wid(s.Lf / 1000)} long${s.FL ? '' : ' ≈'}`],
    ['This very one', s.sp ? `${s.sp}, a skeleton kept in a museum` : ''],
  ]);
}

/* the first lives: a row in data/homes.json, and what the open lists add to it */
const GROWS = {
    'rhizomatous hydrogeophyte': 'in water, from a root in the mud',
    'rhizomatous geophyte': 'from a root below the ground',
    'tuberous geophyte': 'from a tuber below the ground',
    'annual or subshrub': 'for a year, or as a small bush',
    'annual or biennial': 'for a year or two',
    annual: 'for one year',
    perennial: 'year after year',
    subshrub: 'as a small bush',
    'subshrub or shrub': 'as a bush',
    'shrub or tree': 'as a bush or a tree',
    tree: 'as a tree',
    bamboo: 'as a bamboo',
    hydroperennial: 'in water, year after year',
  },
  AIR = {
    'wet tropical': 'hot and wet all year',
    'seasonally dry tropical': 'hot, with a dry season',
    subtropical: 'warm',
    temperate: 'cool winters, warm summers',
  };
export function homeField(r, w, href, birds) {
  if (!r) return '';
  const b = r.bird && birds && birds.find(b => b.n === r.bird);
  if (b) return birdField(b, birds).replace('<dl class="fct">', `<dl class="fct"><div><dt>Kind</dt><dd>${esc(r.kind)}</dd></div>`);
  const plant = r.plant && w.n,
    m =
      w.p || r.at || w.lat
        ? {
            p: w.p,
            at: r.at || (w.at ? [w.at] : []),
            lat: w.lat,
            say:
              r.say ||
              (plant
                ? 'Hatched: where it grows wild'
                : r.sea
                  ? 'Hatched: its coasts ≈'
                  : w.lat
                    ? 'It lives between the dashed lines ≈'
                    : 'Hatched: its range ≈'),
          }
        : null;
  const L = [
    ['Kind', r.kind],
    ...(r.facts || []),
    ['Home', r.home],
    [
      'Eats',
      r.eats ||
        (w.food
          ? w.food
              .slice(0, 2)
              .map(a => a[1])
              .join(', then ')
          : ''),
    ],
    ['Awake', w.when],
    ['Grows', GROWS[w.grows]],
    ['Weather', AIR[w.climate]],
    [
      'Wild in',
      plant ? `${w.n} of the 369 plant regions of the world${w.kinds > 1 ? `, as ${w.kinds.toLocaleString('en-US')} kinds` : ''}` : '',
    ],
  ];
  const src = [
    ...(r.src || []),
    ...(plant ? [['Kew', 'https://powo.science.kew.org']] : []),
    ...(w.food ? [['EltonTraits', 'https://doi.org/10.1890/13-1917.1']] : []),
  ];
  return place(m, L).replace('</dl>', `${src.length ? `<div><dt>From</dt><dd>${src.map(href).join(', ')}</dd></div>` : ''}</dl>`);
}
/* fish: nobody keeps an open list of where each one lives, so the sheet says how it is built */
const third = (x, a) => (x == null ? '' : a[x < 0.33 ? 0 : x < 0.67 ? 1 : 2]);
export function fishField(s, all) {
  const n2 = x => +x.toPrecision(2),
    cheaper = all.filter(b => b.x < s.x).length;
  return place(null, [
    ['Kin', `${s.kin ? s.kin + ', ' : ''}${s.fam}`],
    [
      'Shape',
      `${cheaper.toLocaleString('en-US')} kinds have a cheaper shape, ${(all.length - cheaper - 1).toLocaleString('en-US')} a dearer one`,
    ],
    [
      'Eyes',
      s.eye == null
        ? ''
        : `${third(s.eye, ['low', 'halfway up', 'high'])} on the head${s.eyeR == null ? '' : `, ${n2(s.eyeR * 100)}% as wide as the head is deep`}`,
    ],
    ['Mouth', third(s.mouth, ['low, as in fish that feed from the ground', 'in the middle', 'high, as in fish that feed at the surface'])],
    ['Side fins', s.pecL == null ? '' : `${n2(s.pecL * 100)}% as long as the body`],
    ['Tail', s.tail ? `${n2(s.tail)} times as deep as its stalk` : ''],
    ['Width', 'a guess ≈: round in the sum, drawn narrower here'],
    ['Skin', ['scales ≈', 'bare or armoured, as in all catfish', 'smooth, with a fin all along ≈'][s.sort]],
  ]);
}
/* the smallest lives */
export function smallField(s, all, wide) {
  const L = all.filter(b => b.g === s.g),
    thinner = L.filter(b => b.w < s.w).length;
  return place(null, [
    ['Kind', s.g === 'germ' ? s.kind : s.g === 'egg' ? `the egg of ${s.kind}` : `the spore of ${s.kind}`],
    ['Size', `${wide(s.w)} wide, ${s.l > s.w * 1.02 ? wide(s.l) + ' long' : 'and round'}`],
    ['Home', s.home],
    ['Air', s.air],
    ['Moves', s.go],
    ['Warmth', s.temp == null ? '' : `it grows best at ${Math.round(s.temp)} °C`],
    ['Bend', s.bend > 8 ? `the egg is curved by ${Math.round(s.bend)}°` : ''],
    [
      'Among its own',
      `${thinner.toLocaleString('en-US')} ${{ germ: 'germs', egg: 'eggs', spore: 'spores' }[s.g]} here are thinner, ${(L.length - thinner - 1).toLocaleString('en-US')} wider`,
    ],
  ]);
}
/* the fires */
const KG = [
  [1e-6, 'a grain of sand'],
  [1e-5, 'a grain of rice'],
  [1e-3, 'a paper clip'],
  [0.05, 'an egg'],
  [1, 'a litre of milk'],
  [70, 'a person'],
];
// what a drawing goes by: the parts that somebody measured
const bodyRows = (measured, name) =>
  measured.map(([part, x, near, who, , heavy]) => {
    const cm = x >= 0.1 ? Math.round(x * 100) + ' cm' : x >= 0.01 ? +(x * 100).toPrecision(2) + ' cm' : +(x * 1e3).toPrecision(2) + ' mm',
      kin = typeof who === 'number' ? `${who} ${near > 2 ? 'of its order' : near > 1 ? 'of its family' : 'close relatives'}` : name(who);
    return [
      part,
      near
        ? `${cm}, going by ${kin} ≈`
        : part === 'Legs'
          ? `${cm} of arm and hand, by its bones ≈`
          : typeof who === 'number'
            ? `${cm}, by ${who.toLocaleString('en-US')} that were measured ≈`
            : `${cm}, measured${heavy ? ` on one of ${heavy < 1e-3 ? +(heavy * 1e6).toPrecision(2) + ' mg' : +(heavy * 1e3).toPrecision(2) + ' g'}` : ''}`,
    ];
  });
export function beatField(s, { wt, bpm, years, how }, measured = [], name = n => n) {
  const [k, t] = KG.reduce((a, b) => (Math.abs(Math.log(b[0] / s.M)) < Math.abs(Math.log(a[0] / s.M)) ? b : a)),
    r = s.M / k,
    n = x => (+x.toPrecision(2)).toLocaleString('en-US');
  return place(null, [
    ['Kind', s.what],
    ['Family', s.fam],
    [
      'Weight',
      `${wt(s.M)}, ${r > 0.8 && r < 1.25 ? 'about' : r > 0.1 ? `${+r.toPrecision(2)} times` : `1/${+(1 / r).toPrecision(2)} of`} ${t} ≈`,
    ],
    ['Grown', s.young ? `its kind weighs about ${wt(s.own)}, so it may have been young ≈` : ''],
    ['Pulse', bpm(s.f)],
    ['Weighed', s.of.some(o => o[5]) ? 'no: this is the usual weight of its kind ≈' : ''],
    ['State', s.bird ? how : ['awake, at rest, grown', 'awake', 'under drugs'][s.s]],
    [
      'Measured',
      s.of.length > 1 ? `${s.of.length} times, ${s.bird ? 'on different birds' : 'by different people or in different states'}` : 'once',
    ],
    ['Each hour', `${n(s.f * 60)} beats`],
    ['Longest life', s.y ? years(s.y) + ', the longest on record' : 'not known here'],
    ...bodyRows(measured, name),
  ]);
}
export function breathField(s, { wt, rate }, measured = [], name = n => n) {
  const [k, t] = KG.reduce((a, b) => (Math.abs(Math.log(b[0] / s.M)) < Math.abs(Math.log(a[0] / s.M)) ? b : a)),
    r = s.M / k,
    n = x => (+x.toPrecision(2)).toLocaleString('en-US'),
    used = s.of.filter(o => o[2] === s.s),
    // how many animals, only where every source says so
    N = used.every(o => o[5]) ? used.reduce((a, o) => a + o[5], 0) : 0;
  return place(null, [
    ['Kind', s.what],
    ['Family', s.fam],
    [
      'Weight',
      `${wt(s.M)}, ${r > 0.8 && r < 1.25 ? 'about' : r > 0.1 ? `${+r.toPrecision(2)} times` : `1/${+(1 / r).toPrecision(2)} of`} ${t} ≈`,
    ],
    ['Weighed', s.w ? 'no: this is the usual weight of its kind ≈' : ''],
    ['Lives', s.bird ? '' : s.sea ? 'in the sea' : 'on land, or in and out of the water'],
    ['Breath', rate(s.f)],
    [
      'State',
      used.some(o => o[6])
        ? 'grown and calm; some were asleep'
        : s.bird
          ? ['at rest', 'awake, with a mask or a wire on'][s.s]
          : ['awake, calm, grown', 'awake'][s.s],
    ],
    ['Animals', N ? `${N.toLocaleString('en-US')} counted` : ''],
    ['Each day', `${n(s.f * 1440)} breaths`],
    ...bodyRows(measured, name),
  ]);
}
export function sleepField(s, { wt, slept, brainwt, years }, measured = [], name = n => n) {
  const [k, t] = KG.reduce((a, b) => (Math.abs(Math.log(b[0] / s.M)) < Math.abs(Math.log(a[0] / s.M)) ? b : a)),
    r = s.M / k,
    [, , how, n] = s.of[0],
    kept = s.s === 0 ? s.of.filter(o => o[1] > 0) : [];
  return place(null, [
    ['Kind', s.what],
    ['Family', s.fam],
    [
      'Weight',
      `${wt(s.M)}, ${r > 0.8 && r < 1.25 ? 'about' : r > 0.1 ? `${+r.toPrecision(2)} times` : `1/${+(1 / r).toPrecision(2)} of`} ${t} ≈`,
    ],
    ['Weighed', s.w ? 'no: this is the usual weight of its kind ≈' : ''],
    ['Asleep', `${slept(s.h)} a day`],
    ['Where', s.s === 0 ? (s.n === 'Homo sapiens' ? 'at home, without electric light' : 'in the wild') : 'kept by people'],
    ['Kept', kept.length ? slept(kept[0][0]) : ''],
    [
      'How',
      { brain: 'by the waves of its brain', moves: 'by a sensor that feels it move', watched: 'by watching it' }[how] ||
        'not said in the table we use',
    ],
    ['Animals', n ? String(n) : ''],
    ['Brain', s.brain ? brainwt(s.brain) : ''],
    ['Longest life', s.y ? years(s.y) + ', the longest on record' : 'not known here'],
    ...bodyRows(measured, name),
  ]);
}
export function eyeField(s, { wt, long, ball, um, stripes }, measured = [], name = n => n) {
  return place(null, [
    ['Kind', s.what],
    ['Family', s.fam],
    ['Eye', s.many ? `many lenses, on a ball of radius ${ball(s.A)}` : `one lens, ${long(s.A)} long`],
    ['Lens', s.many ? `${um(s.D)} wide, in ${s.where}` : ''],
    ['Sees', `${stripes(s.v)} of stripes in one degree`],
    [
      'How',
      {
        seen: s.n === 'Homo sapiens' ? 'people were asked' : 'the animal was asked',
        counted: 'worked out from its eye and the cells counted in it',
      }[s.how] || 'worked out from its lenses',
    ],
    ['Grain', s.many ? '' : `${um(s.grain)} ≈, worked back from how sharply it sees`],
    ['Awake', `${{ day: 'by day', night: 'at night', both: 'by day and by night' }[s.light]}${s.lit === 0 ? ' ≈' : ''}`],
    ['Weight', s.M ? `${wt(s.M)}, the usual one of its kind` : measured.length ? '' : 'not given'],
    ...bodyRows(measured, name),
  ]);
}
export function earField(s, { wt, way, tone, late, waves }, measured = [], name = n => n) {
  return place(null, [
    ['Kind', s.what],
    ['Family', s.fam],
    ['Weight', `${wt(s.M)}, the usual one of its kind`],
    ['Its ears', `${way(s.d)} apart, ${s.sea ? 'straight through' : 'round'} the head`],
    ['For sound', late(s.t)],
    ['Hears', s.lo ? `${tone(s.lo)} to ${tone(s.f)}, as loud as talk` : `up to ${tone(s.f)}; how low, our sources do not say`],
    ['Waves', `${waves(s.w)} ${s.sea ? 'through' : 'round'} the head`],
    ['How', s.n === 'Homo sapiens' ? 'people were asked' : 'the animal was asked'],
    ...bodyRows(measured, name),
  ]);
}
export function walkField(s, { wt, legs, time, pace, down }, measured = [], name = n => n) {
  const me = s.n === 'Homo sapiens';
  return place(null, [
    ['Kind', s.what],
    ['Family', s.fam],
    ['Weight', `${wt(s.M)}${me ? '' : ', the usual one of its kind'}`],
    [s.bird ? 'Its leg, straight' : 'Hind leg', legs(s.L) + (s.lv ? ' ≈' : ', measured')],
    [
      'One stride',
      `${time(s.T)}${s.to[1] / s.to[0] > 1.04 ? `; from film to film ${time(s.to[0]).replace(' s', '')} to ${time(s.to[1])}` : ''}`,
    ],
    ['A foot is down', `${down(s.d)} of the time`],
    ['Its steps', `${Math.round((60 / s.T) * (me || s.bird ? 2 : 4))} footfalls a minute`],
    ['On stiff legs', `up to ${pace(s.top)} ≈`],
    ['Filmed', me ? 'ten men, in a laboratory' : s.k > 1 ? `${s.k} times` : 'once'],
    ...bodyRows(
      measured.filter(m => m[0] !== 'Legs'),
      name,
    ),
  ]);
}
export function noseField(s, { wt, count, far, reach, SCENTS, OURS }, measured = [], name = n => n) {
  const by = k =>
    s.all
      .filter(q => q[0] !== OURS && SCENTS[q[0]][2] === k)
      .map(([i, K]) => [SCENTS[i][1], reach(K, i)])
      .sort((a, b) => b[1] - a[1])
      .map(([n, r]) => `${n} ${far(r)}`)
      .join(', ');
  return place(null, [
    ['Kind', s.what],
    ['Family', s.fam],
    ['Weight', `${wt(s.M)}, the usual one of its kind`],
    ['It needs', `${count(s.K)} molecules in a cubic centimetre`],
    ['Rancid butter', `${far(s.r)} ≈`],
    ['Other scents', by('acid') && by('acid') + ' ≈'],
    ['Its hunters', by('hunter') && by('hunter') + ' ≈'],
    ['How', s.n === 'Homo sapiens' ? 'people were asked' : 'the animal was asked'],
    ...bodyRows(measured, name),
  ]);
}
export function diveField(s, { wt, timed }, measured = [], name = n => n) {
  const [k, t] = KG.reduce((a, b) => (Math.abs(Math.log(b[0] / s.M)) < Math.abs(Math.log(a[0] / s.M)) ? b : a)),
    r = s.M / k,
    has = x => (s.no.includes(x) ? ' ≈' : '');
  return place(null, [
    ['Kind', s.what],
    ['Family', s.fam],
    [
      'Weight',
      `${wt(s.M)}, ${r > 0.8 && r < 1.25 ? 'about' : r > 0.1 ? `${+r.toPrecision(2)} times` : `1/${+(1 / r).toPrecision(2)} of`} ${t} ≈`,
    ],
    ['Weighed', s.w ? 'no: this is the usual weight of its kind ≈' : ''],
    ['Longest dive', s.long ? `${s.more ? 'over ' : ''}${timed(s.long)}` : 'not in our sources'],
    ['Blood', `${+s.b.toPrecision(3)} mL for each kg${has('b')}`],
    ['Muscle', `${Math.round(s.ms * 100)}% of its body${has('m')}`],
    ['Dives with', `${Math.round(s.air)} mL of air for each kg${has('a')}`],
    ...bodyRows(measured, name),
  ]);
}
export function burnField(s, wt, watt, measured = [], name = n => n) {
  const [k, t] = KG.reduce((a, b) => (Math.abs(Math.log(b[0] / s.M)) < Math.abs(Math.log(a[0] / s.M)) ? b : a)),
    r = s.M / k,
    // sugar: 16 million J in each kilogram
    food = (s.B * 86400) / 16e6 / s.M;
  return place(null, [
    ['Kind', s.what],
    ['Family', s.fam],
    [
      'Weight',
      `${wt(s.M)}, ${r > 0.8 && r < 1.25 ? 'about' : r > 0.1 ? `${+r.toPrecision(2)} times` : `1/${+(1 / r).toPrecision(2)} of`} ${t} ≈`,
    ],
    ['Burns', `${watt(s.B)} at rest`],
    [
      'Eats',
      `for that, ${food >= 0.0095 ? +(food * 100).toPrecision(2) + '%' : +(food * 1000).toPrecision(2) + ' thousandths'} of its weight in sugar a day ≈`,
    ],
    ['Length', s.L ? `${s.L >= 1 ? +s.L.toPrecision(3) + ' m' : +(s.L * 100).toPrecision(2) + ' cm'}, without the tail` : ''],
    ...bodyRows(measured, name),
    ['Blood', s.warm ? 'warm: it heats itself' : 'as warm as the air'],
  ]);
}
