// The laws as places, for the page of each law: src/data/laws.json.
// the laws as places: each real life at its own spot on the plane of the law it obeys
import { lone, begin, hands, takes, every, IDS } from '../../src/chains/splice.js';
import { forms, life } from '../../src/lives.js';
import fs from 'fs';
const V = (i, ch) => {
    const c = lone(i),
      p = { ...begin(c), ...ch };
    return [c.f(p), p];
  },
  all = k => Object.keys(forms[k].l).map(l => k + '/' + l),
  span = (a, b, log, n = 64) => Array.from({ length: n + 1 }, (_, i) => (log ? a * (b / a) ** (i / n) : a + ((b - a) * i) / n));
const sweep = (id, h, xs, fx, fy) =>
  xs.map(x => {
    const [v, p] = V(id, { [h]: x });
    return [fx(v, p), fy(v, p)];
  });
const F = forms,
  L = [],
  bumps = as => all('bumps').filter(i => F.bumps.l[i.slice(6)].as === as);
const law = (o, ids, at) => {
  o.L = ids.map(i => {
    const [v, p] = V(i),
      [k, l] = i.split('/'),
      a = F[k].l[l],
      q = at(v, p, a, l);
    return {
      i,
      n: life[l][0].replace(', extinct', ''),
      x: q[0],
      y: q[1],
      m: q[2] || 0,
      law: q[3],
      t: a.t,
      s: a.s,
      u: [a.u, a.u2].filter(Boolean),
      gives: hands(i),
      takes: takes(i),
    };
  });
  L.push(o);
};
const colour = [...all('layers'), 'twist/pollia', 'twist/jewel'];
law(
  {
    id: 'colour',
    n: 'Make colour',
    eq: 'colour = 2 × one step, as light feels it',
    xn: 'one step, as light feels it',
    yn: 'colour sent back',
    xu: 'nm',
    yu: 'nm',
    xr: [185, 370],
    yr: [370, 740],
    c: span(185, 370).map(x => [x, 2 * x]),
  },
  colour,
  (v, p, a, l) => (a.y ? [v[1], a.y, 1, v[2]] : l === 'jewel' ? [v[1] * 1.55, 530, 1, v[2]] : [v[1] * 1.55, v[2], 0, v[2]]),
);
law(
  {
    id: 'crack',
    n: 'Stop a crack',
    eq: 'path = average of √(1 + (πx ÷ half turn)²)',
    xn: 'height of half a turn',
    yn: 'a crack must travel',
    xu: 'µm',
    yu: '× as far',
    xr: [1.5, 150],
    yr: [0.9, 9],
    xl: 1,
    yl: 1,
    c: sweep(
      'twist/scorpion',
      'a',
      span(12, 0.12, 1),
      v => v[1] / 1000,
      v => v[2],
    ),
  },
  all('twist').filter(i => F.twist.l[i.slice(6)].x > 1),
  v => [v[1] / 1000, v[2], 0, v[2]],
);
law(
  {
    id: 'dry',
    n: 'Stay dry',
    eq: 'cos θ = share (cos 105° + 1) − 1',
    xn: 'share of the drop that touches',
    yn: 'the drop’s edge',
    xu: '%',
    yu: '°',
    xr: [1, 60],
    yr: [115, 180],
    xl: 1,
    c: span(1, 60, 1).map(x => [x, (Math.acos((x / 100) * (Math.cos((105 * Math.PI) / 180) + 1) - 1) * 180) / Math.PI]),
  },
  bumps(),
  v => [v[2], v[3], 0, v[3]],
);
law(
  {
    id: 'glare',
    n: 'Stop glare',
    eq: 'taller cones, a gentler step into the glass',
    xn: 'bump height',
    yn: 'light thrown back',
    xu: 'nm',
    yu: '%',
    xr: [60, 600],
    yr: [0.005, 5],
    xl: 1,
    yl: 1,
    c: sweep(
      'bumps/moth',
      'h',
      span(60, 600, 1),
      (v, p) => p.h,
      v => Math.max(0.004, v[2]),
    ),
  },
  bumps('glare'),
  (v, p) => [p.h, v[2], 0, v[2]],
);
law(
  {
    id: 'slip',
    n: 'Slip through water',
    eq: 'our curve through a measured peak at 16',
    xn: 'ribs, in slow layers of water',
    yn: 'drag saved',
    xu: '',
    yu: '%',
    xr: [0, 34],
    yr: [0, 11.5],
    c: sweep(
      'bumps/shark',
      'r',
      span(4, 400),
      v => v[2],
      v => v[3],
    ),
  },
  bumps('shark'),
  v => [v[2], v[3], 0, v[3]],
);
law(
  {
    id: 'hairs',
    n: 'Hold on with hairs',
    eq: 'tips = 10^13.8 × weight^0.7',
    xn: 'body weight',
    yn: 'hair tips on each mm²',
    xu: 'kg',
    yu: '',
    xr: [1e-6, 0.2],
    yr: [2e3, 3e7],
    xl: 1,
    yl: 1,
    c: span(1e-6, 0.2, 1).map(x => [x, F.hairs.f(x)]),
  },
  all('hairs'),
  (v, p, a) => (a.q ? [a.x, a.q[0], 1, F.hairs.f(a.x)] : [a.x, F.hairs.f(a.x), 0, F.hairs.f(a.x)]),
);
law(
  {
    id: 'suck',
    n: 'Hold on with suckers',
    eq: 'pull = pressure × area, by suction or by glue',
    xn: 'area of all its suckers, or feet',
    yn: 'pull',
    xu: 'mm²',
    yu: 'N',
    xr: [0.05, 3e4],
    yr: [1e-3, 2e3],
    xl: 1,
    yl: 1,
    c: span(0.05, 3e4, 1).map(x => [x, 4e4 * x * 1e-6]),
  },
  all('suckers'),
  (v, p) => [p.A * Math.round(p.n) * p.sh, v[3], 0, v[3]],
);
law(
  {
    id: 'damp',
    n: 'Bend with damp',
    eq: 'curl radius = thickness ÷ difference in shrinking',
    xn: 'thickness',
    yn: 'radius of the curl',
    xu: 'mm',
    yu: 'mm',
    xr: [0.02, 6],
    yr: [0.1, 120],
    xl: 1,
    yl: 1,
    c: sweep(
      'movers/cone',
      't',
      span(0.02, 6, 1),
      (v, p) => p.t,
      v => 1000 / v[2] / 1000,
    ),
  },
  all('movers'),
  (v, p) => [p.t, 1 / v[2], 0, 1 / v[2]],
);
law(
  {
    id: 'jump',
    n: 'Jump',
    eq: 'take-off speed = √(2 × energy ÷ weight)',
    xn: 'energy wound up for each kg',
    yn: 'take-off speed',
    xu: 'J',
    yu: 'm/s',
    xr: [0.5, 1200],
    yr: [0.8, 60],
    xl: 1,
    yl: 1,
    c: span(0.5, 1200, 1).map(x => [x, Math.sqrt(2 * x)]),
  },
  all('jumpers'),
  v => [v[0], v[2], 0, v[2]],
);
const sh = all('shakers').map(i => {
    const [, p] = V(i);
    return [Math.log(p.M), Math.log(p.f)];
  }),
  mx = sh.reduce((s, a) => s + a[0], 0) / 4,
  my = sh.reduce((s, a) => s + a[1], 0) / 4,
  b1 = sh.reduce((s, a) => s + (a[0] - mx) * (a[1] - my), 0) / sh.reduce((s, a) => s + (a[0] - mx) ** 2, 0),
  sf = x => Math.exp(my + b1 * (Math.log(x) - mx));
law(
  {
    id: 'shake',
    n: 'Shake dry',
    eq: `our line through these four: shakes = ${sf(1).toFixed(1)} × weight^${b1.toFixed(2).replace('-', '−')}`,
    xn: 'body weight',
    yn: 'shakes a second',
    xu: 'kg',
    yu: '',
    xr: [0.01, 600],
    yr: [2, 50],
    xl: 1,
    yl: 1,
    c: span(0.01, 600, 1).map(x => [x, sf(x)]),
  },
  all('shakers'),
  (v, p) => [p.M, p.f, 1, sf(p.M)],
);
law(
  {
    id: 'volts',
    n: 'Make volts',
    eq: 'volts = cells × one cell',
    xn: 'cells in a row',
    yn: 'volts',
    xu: '',
    yu: 'V',
    xr: [4, 14000],
    yr: [0.4, 2200],
    xl: 1,
    yl: 1,
    c: span(4, 14000, 1).map(x => [x, 0.126 * x]),
  },
  all('cells'),
  (v, p, a) => [a.x, a.y, 1, 0.126 * a.x],
);
law(
  {
    id: 'fall',
    n: 'Fall slowly',
    eq: 'speed = 0.76 × √(weight on each m² of wing)',
    xn: 'weight on each m² of wing',
    yn: 'falling speed',
    xu: 'N',
    yu: 'm/s',
    xr: [0.08, 9],
    yr: [0.2, 3],
    xl: 1,
    yl: 1,
    c: span(0.08, 9, 1).map(x => [x, 0.761 * Math.sqrt(x)]),
  },
  all('wings'),
  (v, p, a) => (a.y ? [a.x, a.y, 1, 0.761 * Math.sqrt(a.x)] : [a.x, 0.761 * Math.sqrt(a.x), 0, 0.761 * Math.sqrt(a.x)]),
);
law(
  {
    id: 'flow',
    n: 'Share a flow',
    eq: 'widthⁿ is shared between branches',
    xn: 'branching number n',
    yn: 'width each branch keeps',
    xu: '',
    yu: '%',
    xr: [1.85, 3.15],
    yr: [67, 82],
    c: span(1.85, 3.15).map(x => [x, 100 * 2 ** (-1 / x)]),
  },
  all('branches'),
  (v, p, a) => [a.x, 100 * 2 ** (-1 / a.x), 0, 100 * 2 ** (-1 / a.x)],
);
law(
  {
    id: 'light',
    n: 'Stay light',
    eq: 'a hollow tube, against a solid rod as strong',
    xn: 'radius ÷ wall',
    yn: 'weight',
    xu: '',
    yu: '% of a rod',
    xr: [1.02, 16],
    yr: [25, 150],
    xl: 1,
    c: span(1.02, 16, 1).map(x => [x, 100 * F.tubes.f(x, 0.25)]),
  },
  all('tubes'),
  (v, p, a) => [a.x, 100 * F.tubes.f(a.x, a.k), 0, 100 * F.tubes.f(a.x, 0.25)],
);
law(
  {
    id: 'slide',
    n: 'Slide, not snap',
    eq: 'strength = glue × overlap ÷ thickness',
    xn: 'plate length ÷ thickness',
    yn: 'pull it can bear',
    xu: '',
    yu: 'MPa',
    xr: [2, 60],
    yr: [15, 600],
    xl: 1,
    yl: 1,
    c: span(2, 60, 1).map(x => [x, 0.95 * 45 * 0.25 * x]),
  },
  all('bricks'),
  v => [v[1], v[2], 0, v[2]],
);
law(
  {
    id: 'float',
    n: 'Float on air',
    eq: 'it gives way at ≈ (wall ÷ width) × stiffness or strength',
    xn: 'width ÷ wall',
    yn: 'pressure it bears',
    xu: '',
    yu: 'kPa',
    xr: [9, 90],
    yr: [30, 40000],
    xl: 1,
    yl: 1,
    c: sweep(
      'floats/anabaena',
      'd',
      span(36, 360, 1),
      v => v[0],
      v => v[1] / 1000,
    ),
    c2: sweep(
      'floats/nautilus',
      'd',
      span(7.2, 72, 1),
      v => v[0],
      v => v[1] / 1000,
    ),
    say: 'Lower line: tubes of protein. Upper line: domed walls of mother of pearl.',
  },
  all('floats'),
  v => [v[0], v[1] / 1000, 0, v[1] / 1000],
);
const tests = new Set(Object.values(forms).flatMap(f => Object.keys(f.l).filter(l => f.l[l].test)));
const back = 'measured. The other number was worked back from it, so it is no test ≈';
L.forEach(q =>
  q.L.forEach(a => {
    const l = a.i.split('/')[1];
    a.b =
      q.id === 'colour'
        ? l === 'pollia'
          ? 'calculated'
          : tests.has(l)
            ? 'measured, and so were its layers: a real test of the law'
            : ['peacock', 'begonia'].includes(l)
              ? 'placed by the colour the paper names ≈'
              : back
        : q.id === 'dry'
          ? l === 'springtail'
            ? 'calculated'
            : back
          : q.id === 'volts'
            ? back
            : q.id === 'shake'
              ? 'measured. The line is drawn through these four'
              : q.id === 'fall'
                ? l === 'maple'
                  ? 'measured. It set the rule'
                  : a.m
                    ? 'measured'
                    : 'calculated. Nobody we read has timed it'
                : q.id === 'jump'
                  ? 'calculated from the energy measured in the jump'
                  : 'calculated from the law';
    a.m = /^measured$/.test(a.b) || tests.has(l) ? 1 : 0;
  }),
);
const at = {};
L.forEach(q => q.L.forEach(a => (at[a.i] = q.id)));
if (Object.keys(at).length !== IDS.length) throw IDS.filter(i => !at[i]);
const Q = {
    sun: 'light',
    shrink: 'shrinking',
    thin: 'shrinking',
    fill: 'damp',
    mortar: 'damp',
    fold: 'a bend',
    tilt: 'a bend',
    peel: 'a bend',
    wind: 'a bend',
    squeeze: 'volts',
    wet: 'volts',
    grip: 'volts',
    pump: 'volts',
    zap: 'volts',
    press: 'pressure',
    suck: 'suction',
    draw: 'suction',
    load: 'a pull',
    push: 'a pull',
    hold: 'a load',
    carry: 'weight',
    slip: 'trapped air',
    tops: 'fewer places to touch',
    repel: 'a skin that repels water',
    stiff: 'stiffness',
    whip: 'a shake',
    ride: 'a shake',
    toss: 'a kick',
    cling: 'a kick',
    mould: 'strength',
    weave: 'toughness',
    crush: 'pressure',
    lighten: 'lightness',
    line: 'strength',
  },
  J = {};
for (const e of every()) {
  const k = at[e.a] + '>' + at[e.b];
  (J[k] = J[k] || { n: 0, q: new Set() }).n++;
  J[k].q.add(Q[e.br]);
}
const ids = L.map(q => q.id),
  out = { laws: L, joins: Object.entries(J).map(([k, v]) => [...k.split('>').map(x => ids.indexOf(x)), v.n, [...v.q]]) };
fs.writeFileSync(
  'src/data/laws.json',
  JSON.stringify(out, (k, v) => (typeof v === 'number' ? +v.toPrecision(5) : v)),
);
console.log('laws', L.length);
