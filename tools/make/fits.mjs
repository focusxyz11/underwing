// Do the values fit? What each law can take and give (src/data/contracts.json), and the table that Lean checks (proofs/ValuesFit.lean).
import { JOIN, WR, sort, join } from './contracts.mjs';
import { BR, IDS, begin, every, kindOf, lone } from '../../src/chains/splice.js';
import { forms } from '../../src/lives.js';
import fs from 'node:fs';
const J = every()
  .map(e => ({ ...sort(e.id), page: e.kind }))
  .map(r => ({ ...r, te: r.edge.map(e => (e[4] ? +e[0].toPrecision(3) + ' ' + e[4] : r.fmt(e[0]))) }));
/* the laws inside each life: [takes, limit, basis, open question] */
const any = 'any value above zero',
  I = {
    layers: [
      ['two materials and a share from 0 to 1', 'a share cannot pass 1', 'C'],
      ['a step that sends back 400 to 700 nm', '400 to 700 nm: what our eyes see', 'M'],
      ['any number of layers', 'never more than all the light', 'C', 'light soaked up on the way is left out'],
      [any, 'the ridge is wider than the wave', 'C'],
      [any, 'none known', 'U', 'haze, and how bright a flash must be'],
    ],
    stair: [
      [any, 'none needed', 'C'],
      ['a half turn that sends back 400 to 700 nm', '400 to 700 nm: what our eyes see', 'M'],
      [any, 'never more than half the light', 'C', 'light soaked up on the way is left out'],
      [any, 'none known', 'U', 'haze, and how bright a flash must be'],
    ],
    plywood: [
      [any, 'none needed', 'C'],
      ['any crack that follows the fibres', 'the crack never cuts across', 'U', 'how tight a twist a crack still follows'],
      [any, 'none known', 'U', 'plain toughness and area are guesses'],
    ],
    glare: [
      ['a spacing under the wave of light', 'spacing × n under 400 nm', 'C'],
      [any, 'none needed', 'C', 'tips are taken as straight cones'],
      ['0 to 100% of light', 'a share cannot pass 100%', 'C'],
      [any, 'none known', 'U', 'the bare distance is our pick'],
    ],
    dry: [
      ['wax above 90°', 'below 90° it soaks in', 'C'],
      ['rain up to the pore’s own speed', '9 m/s, big raindrops', 'M', 'the first tap of a drop hits harder'],
      ['bumps narrower than their spacing', 'the bumps touch', 'C'],
      ['a drop much wider than the bumps', 'none known', 'U', 'how small a drop may be before it sinks between'],
      ['a lean above the roll-off angle', 'below it the drop stays', 'C'],
    ],
    shark: [
      ['smooth, steady water', 'none known', 'U', 'the speed where the flow changes'],
      [any, 'none needed', 'C'],
      ['ribs under 34 slow layers', '34: our curve through a measured peak at 16', 'G'],
      [any, 'none needed', 'C'],
      [any, 'none known', 'U', 'how much burn becomes push'],
    ],
    hairs: [
      ['a gap of at least one molecule, 0.165 nm', 'closer is not possible ≈', 'G'],
      ['a peeling angle above 0°', 'at 0° the law runs off to infinity', 'C'],
      ['tips that all touch', 'never more than every tip', 'C'],
      [any, 'never more than the whole pad', 'C'],
      ['a pull above the weight', 'under 1 × it falls', 'C', ''],
    ],
    opener: [
      ['damp from 0 to 95%', '95%: where the two shrinking rates start', 'M'],
      ['two strips glued fast', 'bends at most 1.5 × the difference ÷ thickness', 'C', 'when the glue line tears'],
      [any, 'none needed', 'C'],
      ['a bend up to half a turn', '180°', 'C'],
      ['enough bend to do the job', 'it never gets that far', 'C'],
    ],
    cells: [
      ['more salt on one side', 'equal on both sides gives nothing', 'C'],
      ['any number of cells', 'none known', 'U', 'leaks in a very long row'],
      ['water the current can cross', 'none known', 'U', 'heat'],
      [any, 'none known', 'U', 'the volts a victim feels are a guess'],
    ],
    wings: [
      [any, 'none needed', 'C'],
      ['a load of ' + WR[0] + ' to ' + WR[1] + ' N on each m²', 'outside it nobody dropped a wing for us', 'M'],
      [any, 'none known', 'U', 'where the wing stops spinning'],
      ['a steady wind', 'none known', 'U', 'gusts'],
      [any, 'none known', 'U', 'storms and birds'],
    ],
    vessels: [
      [
        'a branching number above 0',
        '2.0 to ' + Math.max(...Object.values(forms.branches.l).map(a => a.x)).toFixed(2) + ' in the lives measured here',
        'M',
      ],
      [any, 'none needed', 'C'],
      ['slow, smooth flow', 'none known', 'U', 'where the flow turns rough, and when a pipe bursts'],
      [any, 'none needed', 'C'],
    ],
    tree: [
      ['pores that water wets', 'none known', 'U', 'how clean the pores are'],
      [any, 'none needed', 'C'],
      ['slow, smooth flow', 'none known', 'U', 'where the flow turns rough'],
      ['a pull under the breaking point', '1.9 MPa: air breaks in', 'M'],
    ],
    bone: [
      ['a radius bigger than the wall', '1: a solid rod', 'C'],
      ['any load: the bone is made to suit', 'none needed', 'C'],
      ['a filling from 0 to 100%', 'none needed', 'C', 'when a thin wall buckles'],
      [any, 'none needed', 'C'],
    ],
    bamboo: [
      ['fibre angle under 90°', 'none needed', 'C'],
      ['a share from 0 to 100%', 'a share cannot pass 100%', 'C'],
      ['a wall thinner than the radius', 'a solid rod', 'C'],
      ['a small sag', 'under a tenth of the length', 'G', 'the push that snaps it'],
      [any, 'none known', 'U', 'wind and leaves'],
    ],
    shakers: [
      [any, 'none needed', 'C'],
      [any, 'none known', 'U', 'how loose the skin is at other sizes'],
      [any, 'none needed', 'C', 'drops are taken as round'],
      [any, 'never under 30%', 'M'],
      ['0 to 100% of the water', 'none needed', 'C'],
    ],
  };
I.jumpers = [
  [any, 'none needed', 'C'],
  [any, 'none needed', 'C', 'what the legs and the ground lose'],
  ['a time above zero', 'none known', 'U', 'the kick that would break its own legs'],
  ['still air', 'none known', 'U', 'wind, and the real angle of the jump'],
  [any, 'none needed', 'C'],
];
I.suckers = [
  ['a pressure drop until the water tears', '100 to 200 kPa under the air: bubbles', 'M'],
  ['a rim that seals', 'none known', 'U', 'how rough a rock it can still seal on'],
  ['suckers that all hold at once', 'none known', 'U', 'what happens when the first one slips'],
  [any, 'under 1 × it falls', 'C'],
  ['a steady stream', 'none known', 'U', 'a sideways pull, waves'],
];
I.bricks = [
  [any, 'none needed', 'C'],
  ['plates that slide before they snap', '300 MPa in a plate', 'G'],
  ['a crack that goes round every plate', 'none known', 'U', 'how many rows slide in other shells'],
  ['one scratch in a wide wall', 'none known', 'U', 'a scratch near an edge'],
  ['one clean break', 'none known', 'U', 'the ground, and a shell that rolls'],
];
I.shot = [
  I.jumpers[0],
  I.jumpers[1],
  ['a time above zero', 'none known', 'U', 'the push that would tear the spores'],
  ['a shot small enough for slow drag', 'none known', 'U', 'why the simple rule fits these flights so well'],
  I.jumpers[4],
];
I.sting = [
  I.jumpers[0],
  I.jumpers[1],
  ['a time above zero', 'none known', 'U', 'what the dart itself can bear'],
  [any, 'none needed', 'C'],
  ['a tip above zero', 'none known', 'U', 'how much of the push reaches the tip'],
];
I.glue = [
  [any, 'none needed', 'C', 'it asks only what suction could do'],
  ['a foot that lies flat', 'none known', 'U', 'how rough or dirty a rock it can still stick to'],
  ['feet that all hold at once', 'none known', 'U', 'how many hold in a storm'],
  [any, 'under 1 × it falls', 'C'],
  ['a steady stream', 'none known', 'U', 'the lift, and waves'],
];
I.gastube = [
  ['a tube with a thin wall', 'none known', 'U', 'what the strap round the wall adds in each species'],
  ['a push below what the box bears', 'its own cell would crush it', 'C'],
  [any, 'none needed', 'C'],
  ['a box lighter than water', 'the box would sink', 'C'],
];
I.gasdome = [
  ['a thin, even dome', 'none known', 'U', 'the hole for the tube, and the edge where it meets the shell'],
  ['a push below what the wall bears', 'the air alone would break it', 'C'],
  [any, 'none needed', 'C'],
  ['a box lighter than water', 'the box would sink', 'C'],
];
I.turner = [I.opener[0], I.opener[1], I.opener[2], I.opener[4]];
const pk = x => +(+x).toPrecision(5);
fs.writeFileSync(
  'src/data/contracts.json',
  JSON.stringify({
    J: Object.fromEntries(
      BR.map(b => {
        const c = JOIN[b.id];
        return [
          b.id,
          [
            c.take,
            c.fails.map(x => [x.name, x.b]),
            c.b,
            [c.missing, c.tested && 'only tested with ' + c.tested.name].filter(Boolean).join('; '),
          ],
        ];
      }),
    ),
    I,
    E: Object.fromEntries(
      J.map(r => [
        r.id,
        [
          { always: 0, limit: 1, never: 2, unknown: 3 }[r.verdict],
          pk(r.lo),
          pk(r.hi),
          r.start ? 1 : 0,
          [...new Map(r.edge.map((e, j) => [e[2] + e[1], [r.te[j], e[1] === 'to' ? 1 : 0, e[2], e[3]]])).values()],
          r.verdict === 'never' ? r.why.split('|')[0] : r.verdict === 'unknown' ? r.why : '',
        ],
      ]),
    ),
  }),
);

/* the two ranges of each join, found by walking out from a value that works */
const rows = [];
let odd = 0;
for (const r of J) {
  const o = join(r.id);
  let g = [r.lo, r.hi],
    s = r.v0,
    lo = null,
    hi = null,
    unit = '';
  if (r.br === 'repel') {
    const q = o.X.k.find(q => q.id === 's');
    g = [q.a, q.b];
    s = q.s;
    hi = 2 * begin(lone(r.b)).r;
    unit = 'µm between bumps';
  } else {
    const ok = v => o.test(v).ok,
      m = [];
    /* walk out from a value that works, past the ends of what is given */ let good = ok(s) ? s : null;
    if (good === null)
      for (let j = 0; j <= 4000 && good === null; j++) {
        const v = r.lg ? r.lo * (r.hi / r.lo) ** (j / 4000) : r.lo + ((r.hi - r.lo) * j) / 4000;
        if (ok(v)) good = v;
      }
    if (good !== null) {
      for (const d of [1, -1]) {
        let a = good,
          b = null;
        for (let j = 1; j <= 1400; j++) {
          const v = good > 0 ? good * 10 ** ((d * j) / 100) : good + d * j * 0.01 * (Math.abs(r.hi) || 1);
          if ((r.br !== 'fill' && r.br !== 'sun') || true)
            if (!ok(v)) {
              b = v;
              break;
            }
          a = v;
        }
        if (b !== null) {
          for (let t = 0; t < 60; t++) {
            const c = (a + b) / 2;
            ok(c) ? (a = c) : (b = c);
          }
          d > 0 ? (hi = a) : (lo = b > 0 || a > 0 ? a : null);
        }
      }
      /* one unbroken stretch? */ for (let j = 0; j <= 800; j++) {
        const v = r.lg ? r.lo * (r.hi / r.lo) ** (j / 800) : r.lo + ((r.hi - r.lo) * j) / 800,
          inn = (lo === null || v >= lo * (1 - 1e-6)) && (hi === null || v <= hi * (1 + 1e-6));
        if (inn !== ok(v) && Math.abs(v / (lo || 1) - 1) > 1e-4 && Math.abs(v / (hi || 1) - 1) > 1e-4) {
          odd++;
          break;
        }
      }
    } else {
      const k = r.br === 'hold' ? 1 : 0;
      /* never: how much it could take at most */ let a = 1e-12,
        b = r.lo;
      for (let t = 0; t < 90; t++) {
        const c = Math.sqrt(a * b);
        ok(c) ? (a = c) : (b = c);
      }
      hi = a;
    }
  }
  const inside = (lo === null || g[0] >= lo) && (hi === null || g[1] <= hi),
    out = (lo !== null && g[1] < lo) || (hi !== null && g[0] > hi),
    v = out ? 'never' : !inside ? 'limit' : r.verdict === 'unknown' ? 'unknown' : 'always';
  if (v !== r.verdict) console.log('DIFF', r.id, r.verdict, v, g, lo, hi);
  rows.push({ id: r.id, br: r.br, a: r.a, b: r.b, given: g, start: s, takes: [lo, hi], unit, verdict: r.verdict });
}

/* rounded with whole numbers only: what is given outward, what can be taken inward */
const gcd = (a, b) => {
    a = a < 0n ? -a : a;
    while (b) [a, b] = [b, a % b];
    return a;
  },
  frac = x => {
    let d = 1n;
    while (!Number.isInteger(x)) {
      x *= 2;
      d *= 2n;
    }
    return [BigInt(x), d];
  };
const six = (x, up) => {
  if (x === 0) return [0n, 1n];
  const e = Math.floor(Math.log10(Math.abs(x))) - 5,
    t = 10n ** BigInt(Math.abs(e));
  let [a, b] = frac(x);
  e >= 0 ? (b *= t) : (a *= t);
  let q = a / b;
  if (a % b) {
    if (up && a > 0n) q++;
    if (!up && a < 0n) q--;
  }
  const r = e >= 0 ? [q * t, 1n] : [q, t],
    g = gcd(r[0], r[1]);
  return [r[0] / g, r[1] / g];
};
const table = rows.map(r => {
  let [g, t] = [r.given, r.takes];
  if (r.br === 'sun') {
    g = [Math.max(0, +g[0].toFixed(9)), Math.min(100, +g[1].toFixed(9))];
    t = [0, 100];
  }
  const F = [six(g[0], false), six(g[1], true), t[0] === null ? null : six(t[0], true), t[1] === null ? null : six(t[1], false)],
    den = F.filter(Boolean).reduce((d, f) => (d * f[1]) / gcd(d, f[1]), 1n),
    w = f => {
      const v = f[0] * (den / f[1]);
      return v < 0n ? `(${v})` : String(v);
    },
    o = f => (f ? 'some ' + w(f) : 'none');
  return `⟨${w(F[0])}, ${w(F[1])}, ${o(F[2])}, ${o(F[3])}, ${r.verdict === 'unknown'}, .${r.verdict}⟩`;
});
const parts = [];
for (let i = 0; i < table.length; i += 46) parts.push(table.slice(i, i + 46));
const L = 'proofs/ValuesFit.lean',
  s = fs.readFileSync(L, 'utf8'),
  a = s.indexOf('def t0 : List Row'),
  m = 'def table : List Row := ',
  b = s.indexOf('\n\n', s.indexOf(m));
// the two sentences under the table say how many there are of each sort
const many = v => rows.filter(r => r.verdict === v).length,
  tail = s
    .slice(b)
    .replace(/all \d+ joins/, `all ${rows.length} joins`)
    .replace(/table\.length = \d+/, `table.length = ${rows.length}`)
    .replace(/\(·\.v = \.(\w+)\)\)\.length = \d+/g, (m, v) => `(·.v = .${v})).length = ${many(v)}`);
fs.writeFileSync(
  L,
  s.slice(0, a) +
    parts.map((c, k) => `def t${k} : List Row := [\n  ${c.join(',\n  ')}]\n`).join('') +
    m +
    parts.map((_, k) => 't' + k).join(' ++ ') +
    tail,
);
console.log('contracts', BR.length, 'joining laws; table', table.length, 'joins');

/* how many lives of each kind there are, for proofs/Joins.lean, which counts the joins that the laws allow */
const PLACE = { jumpers: 'jumper', suckers: 'sucker', shakers: 'shaker', gastube: 'gasTube', gasdome: 'gasDome' },
  n = {};
for (const id of IDS) {
  const [k, l] = id.split('/'),
    kd = kindOf(k, l),
    c =
      k === 'layers'
        ? ['morpho', 'peacock'].includes(l)
          ? 'airLayers'
          : 'wetLayers'
        : kd === 'vessels'
          ? forms.branches.l[l].full === 'air'
            ? 'airPipes'
            : 'waterPipes'
          : PLACE[kd] || kd;
  n[c] = (n[c] || 0) + 1;
}
const J1 = 'proofs/Joins.lean',
  was = fs.readFileSync(J1, 'utf8'),
  all = Object.entries(n);
fs.writeFileSync(
  J1,
  was
    .replace(
      /(def many : C → Nat\n)(?:  \|.*\n)+/,
      (_, a) =>
        a +
        [0, 9, 18]
          .map(
            i =>
              '  | ' +
              all
                .slice(i, i + 9)
                .map(([k, v]) => `${k} => ${v}`)
                .join(' | ') +
              '\n',
          )
          .join(''),
    )
    .replace(/(theorem every_life : total everyone = )\d+/, (_, a) => a + IDS.length)
    .replace(/(theorem every_join : .* = )\d+( := by decide)/, (_, a, b) => a + every().length + b),
);
