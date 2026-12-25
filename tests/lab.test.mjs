import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { load } from '../tools/run.mjs';
const { GROUPS, WALKERS, middle, all, BR, BD, SP, AN, begin, stopAt, LEAN, FIT, EV, LAWS, ORDER } = await load('tests/all.mjs');
const chains = [...all()];
const src = ['src', 'src/laws', 'src/chains', 'src/draw'].flatMap(d =>
  readdirSync(d)
    .filter(f => f.endsWith('.js'))
    .map(f => d + '/' + f),
);

test('a law that says it is proved has a proof', () => {
  for (const c of chains)
    for (const l of c.l)
      if (l.lean) assert.ok(LEAN[l.lean]?.includes('theorem'), `${c.id}: ${l.eq} names ${l.lean}, which is in no Lean file`);
  for (const b of BR) if (b.lean) assert.ok(LEAN[b.lean], `${b.id} names ${b.lean}`);
});
test('every law says what is proved, what is taken on trust, and where it is from', () => {
  for (const c of chains) for (const l of c.l) assert.ok(l.eq && l.w && l.proves && Array.isArray(l.src), `${c.id}: ${l.eq}`);
});
test('no number is missing, at the start or with a handle pulled to either end', () => {
  for (const c of chains) {
    const p = begin(c);
    for (const q of [null, ...c.k])
      for (const x of q ? [q.a, q.b] : [0]) {
        const r = q ? { ...p, [q.id]: x } : p,
          v = c.f(r),
          s = stopAt(c, v, r);
        c.d.forEach((d, i) => {
          if (s && !c.soft && i > s[0]) return;
          assert.doesNotMatch(String(d[2](v[i], r)), /NaN|undefined|Infinity/, `${c.id} ${d[1]}, ${q ? q.n + ' at ' + x : 'at the start'}`);
        });
      }
  }
});
test('every handle changes something, alone or beside another', () => {
  for (const c of chains.filter(c => !c.j)) {
    const see = p => JSON.stringify([c.f(p), stopAt(c, c.f(p), p)]),
      ends = (p, q) => [q.a, q.b].map(x => ({ ...p, [q.id]: x })),
      moves = (p, q) => ends(p, q).some(r => see(r) !== see(p)),
      p = begin(c);
    for (const q of c.k) assert.ok(moves(p, q) || c.k.some(o => o !== q && ends(p, o).some(r => moves(r, q))), `${c.id}: ${q.n}`);
  }
});
test('every life stands on one law, and every join has its two ranges', () => {
  assert.equal(new Set(ORDER).size, ORDER.length);
  assert.equal(
    ORDER.length,
    LAWS.reduce((n, q) => n + q.L.length, 0),
  );
  for (const [id] of EV) assert.ok(FIT.E[id], id);
});
test('addresses are not shared', () => {
  for (const L of [SP, AN, BD]) assert.equal(new Set(L.map(s => s.id)).size, L.length);
});
test('a law is judged the same way on its page as in a second sum, written apart', () => {
  const near = (a, b, m) => assert.ok(Math.abs(a / b - 1) < 1e-9, m);
  const at = c => c.f(begin(c));
  for (const c of chains) {
    const v = c.soft && at(c);
    if (c.tree) near(v[4], (0.792 ** 3 * (1.05e5 / 6.18e-4 / 100) * c.tree.D ** 2) / c.tree.H ** 3, c.id);
    if (c.one) near(v[3], ((c.one.M * 9.81) / c.one.legs / (Math.PI * 0.16 * c.one.D ** 2) / 205e6) * 100, c.id);
    if (c.bird) near(v[2] ** 2, (2 * c.bird.M * 9.81) / (1.96 * c.bird.S1 * ((Math.PI / 2 - 2) * c.bird.WL + c.bird.WS)), c.id);
  }
});
test('a beetle nobody fitted comes out right, dry and wet', () => {
  const c = chains.find(c => c.id === 'layers/longhorn'),
    at = wet => c.f({ ...begin(c), wet })[2],
    dry = [600, 578.3],
    soaked = [662, 632.6]; /* Liu 2009; Seo & Lee 2017 */
  for (const [v, m] of [
    [at(0), dry],
    [at(100), soaked],
  ])
    for (const x of m) assert.ok(Math.abs(v / x - 1) < 0.05, `${v} nm against ${x} measured`);
  assert.ok(Math.abs(at(100) - 2 * (105 * 2 + 15 * 1.333 + 70 * 1.44)) < 1e-9);
});
/* What Lean proved about a law must also be what the page's own sum does. For each law: pull a handle (go), and say what
   the number after it must do: a times (2, 1/4), or a check of its own (new numbers, old numbers, new handles, old handles). */
const near = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(Math.abs(a), Math.abs(b), 1e-300);
const PULL = {
  '× tips': [p => ({ N: 2 * p.N }), 2],
  '× pad area': [p => ({ A: 2 * p.A }), 2],
  '÷ weight': [p => ({ A: 4 * p.A, M: 8 * p.M }), 1 / 2],
  'λ = 2 × step × cos': [() => ({ tl: 60 }), (v, w) => v[2] <= w[2]],
  '0.89 λ ÷ width': [p => ({ w: p.w / 2 }), (v, w) => near(v[4], Math.min(180, 2 * w[4]))],
  'sheet × 180° ÷ turn': [p => ({ a: p.a / 2 }), 2],
  /* the path is added up again here in 4,000 short steps */
  'average √': [
    p => ({ a: 2 * p.a }),
    (v, w, p) => {
      const u = (p.c * 1000 * Math.PI) / (2 * v[1]);
      let s = 0;
      for (let i = 0; i < 4000; i++) s += Math.sqrt(1 + (((i + 0.5) / 4000) * u) ** 2) / 4000;
      return v[2] >= 1 && w[2] >= 1 && Math.abs(v[2] / s - 1) < 1e-4;
    },
  ],
  'toughness × path × area': [p => ({ ar: 2 * p.ar }), 2],
  'λ = 2 n × half turn': [p => ({ t: 0.9 * p.t }), 0.9],
  'tops ÷ floor': [p => ({ d: p.d / 2 }), 1 / 4],
  'grip ÷ weight': [
    p => ({ vol: 8 * p.vol }),
    (v, w) => w[4] >= 90 || near(Math.sin((v[4] * Math.PI) / 180), Math.sin((w[4] * Math.PI) / 180) / 4),
  ],
  'spacing × n': [p => ({ n: 1.1 * p.n }), (v, w, p) => v[1] >= p.s && w[1] >= p.s],
  'R₀ (sin φ': [p => ({ h: 2 * p.h }), (v, w, p) => v[2] <= 100 * ((p.n - 1) / (p.n + 1)) ** 2],
  'distance × √': [p => ({ h: p.h / 2 }), (v, w) => near((v[4] / w[4]) ** 2, v[2] / w[2])],
  'ν ÷ u*': [p => ({ U: 2 * p.U }), (v, w) => v[1] <= w[1]],
  'rib ÷ slow layer': [p => ({ r: 2 * p.r }), 2],
  /* c itself falls as speed to the power −1/7, and by what the ribs save */
  '½ ρ U² S c': [p => ({ U: 2 * p.U }), (v, w) => near(v[4] / w[4], (4 * 2 ** (-1 / 7) * (100 - v[3])) / (100 - w[3]))],
  '(swim + rest)': [(p, f) => ({ U: p.U / 2 }), (v, w, p, q, f) => near(v[5] - f({ ...p, P0: 0 })[5], 2 * (w[5] - f({ ...q, P0: 0 })[5]))],
  'bend × length × ½': [() => ({ ph: 45 }), (v, w) => Math.abs(w[3]) <= Math.abs(v[3]) * (1 + 1e-9)],
  'bend × length': [p => ({ Le: 2 * p.Le }), 2],
  '(1 − cos θ)': [p => ({ Le: 2 * p.Le }), v => Math.abs(v[4]) <= 2 / Math.abs(v[2])],
  '25.7 mV': [() => ({ Ka: 1 }), (v, w, p, q, f) => near(w[1], v[1] + f({ ...q, Na: 1 })[1])],
  'V ÷ R': [p => ({ sg: 2 * p.sg }), 2],
  '√(I ÷ 4πσE)': [p => ({ E: p.E / 4 }), 2],
  'tip speed ÷ circle': [p => ({ R: p.R / 2 }), 2],
  'time in the air': [p => ({ q: p.q / 4 }), 2],
  'smallest × 2^': [p => ({ n: 3, N: p.N + 3 }), (v, w, p, q, f) => near(v[2], 2 * f({ ...q, n: 3 })[2])],
  '8 μ Q ℓ': [p => ({ r: p.r / 2, cap: 0 }), (v, w, p, q, f) => near(v[3], 8 * f({ ...q, cap: 0 })[3])],
  'pressure × flow': [p => ({ Q: 2 * p.Q, cap: 0 }), (v, w, p, q, f) => near(v[4], 4 * f({ ...q, cap: 0 })[4])],
  '2 γ ÷ pore radius': [p => ({ g: p.g / 2 }), 2],
  '8 μ u ÷ r²': [p => ({ u: 2 * p.u }), (v, w) => v[3] >= 9810 && w[3] >= 9810],
  'E₀ × share': [p => ({ mf: 2 * p.mf }), (v, w, p) => v[1] <= p.E0 * p.cr && w[1] <= p.E0 * p.cr],
  'fibre × share': [p => ({ V: p.V / 2 }), (v, w) => v[2] <= v[1] && w[2] <= w[1]],
  'F ℓ³ ÷ 3 EI': [p => ({ L: 2 * p.L }), 8],
  '2π R₀ γ': [p => ({ R0: 2 * p.R0 }), 2],
  'grip ÷ whip': [p => ({ A: Math.SQRT2 * p.A }), (v, w) => near(v[3] ** 3, w[3] ** 3 / 2)],
  'water thrown ×': [p => ({ f: 2 * p.f }), (v, w, p) => v[5] <= (100 * 0.047 * p.M ** 0.97 * 2257 * 0.6) / (293 * p.M ** 0.75)],
  '∛(4M': [p => ({ x: 2 * p.x }), (v, w, p) => v[2] / 2000 >= Math.cbrt((4 * p.M) / (Math.PI * p.sg * 1e6))],
  '× length ×': [p => ({ L: 2 * p.L }), 2],
  'energy × weight': [p => ({ m: 2 * p.m }), 2],
  'speed ÷ time ÷ g': [p => ({ t: p.t / 2 }), 2],
  'height ÷ length': [p => ({ Ln: p.Ln / 2 }), 2],
  'drop × area': [p => ({ sh: p.sh / 2 }), (v, w, p, q) => w[2] <= q.P * q.A * 1e-6 * (1 + 1e-9)],
  '× suckers': [() => ({ n: 7 }), (v, w, p, q, f) => near(v[3], f({ ...q, n: 3 })[3] + f({ ...q, n: 4 })[3])],
  'length ÷ thickness': [p => ({ h: p.h / 2 }), 2],
  '½ glue': [p => ({ o: 2 * p.o }), 4],
  'E J ÷ π σ²': [p => ({ o: 2 * p.o }), 1],
  'energy to break ÷': [p => ({ Ms: 2 * p.Ms }), 1 / 2],
  'E ÷ (ρ g)': [p => ({ ro: p.ro / 2 }), 2],
};
/* these two print a measured number, not a sum of ours */
const TYPED = ['weight ÷ wing area', 'radius ÷ wall'];
test('the page does what Lean proved, at its start and at the ends of its handles', () => {
  const PLAIN = /^(twice|twice_below|twice_as_big|twice_as_big_presses|half_below|only_adds)$/,
    used = new Set();
  for (const c of chains.filter(c => !c.j))
    c.l.forEach((l, i) => {
      const k = Object.keys(PULL)
        .filter(k => l.eq.startsWith(k))
        .sort((a, b) => b.length - a.length)[0];
      if (!k) return assert.ok(!PLAIN.test(l.lean) || TYPED.includes(l.eq), `${c.id}: nothing tries ${l.eq}`);
      used.add(k);
      const [go, must] = PULL[k],
        q0 = begin(c),
        starts = [
          q0,
          ...c.k.filter(h => h.id !== 'wet' && !go(q0).hasOwnProperty(h.id)).flatMap(h => [h.a, h.b].map(x => ({ ...q0, [h.id]: x }))),
        ];
      for (const q of starts) {
        const p = { ...q, ...go(q) },
          w = c.f(q),
          v = c.f(p);
        if (!isFinite(w[i + 1]) || !isFinite(v[i + 1])) continue;
        const ok = typeof must === 'number' ? near(v[i + 1], must * w[i + 1]) : must(v, w, p, q, c.f);
        const odd = Object.keys(q).filter(h => q[h] !== q0[h]);
        assert.ok(ok, `${c.id}: ${l.eq} says “${l.proves}” but gives ${w[i + 1]} then ${v[i + 1]} (${odd.map(h => h + ' at ' + q[h])})`);
      }
    });
  assert.deepEqual(
    Object.keys(PULL).filter(k => !used.has(k)),
    [],
    'no law is written like this any more',
  );
});
test('a join does what Lean proved, and so does the law it feeds', () => {
  const J = Object.fromEntries(BR.map(b => [b.id, b])),
    lone = id => chains.find(c => c.id === id),
    joins = (id, to, a, more = {}) => {
      const b = J[id],
        B = lone(to),
        pb = begin(B),
        h = b.t[B.k0] || Object.values(b.t).find(t => t[0] in pb);
      const q = Object.fromEntries((b.k(B, B) || []).map(k => [k.id, k.s]));
      return b.f(a, h ? pb[h[0]] : undefined, { ...q, ...more }, B, pb, B.f(pb), B);
    },
    pull = (to, h, x, i) => {
      const B = lone(to),
        p = begin(B);
      return B.f({ ...p, [h]: x * p[h] })[i] / B.f(p)[i];
    },
    twice = (id, to, a) => assert.ok(near(joins(id, to, 2 * a), 2 * joins(id, to, a)), id);
  twice('pump', 'branches/oak', 10);
  twice('push', 'tubes/bamboo', 3);
  twice('hold', 'suckers/octopus', 3);
  twice('ride', 'suckers/octopus', 3);
  twice('cling', 'hairs/gecko', 3);
  twice('draw', 'suckers/octopus', 3000);
  twice('weave', 'twist/mantis', 300);
  assert.ok(near(joins('mould', 'tubes/deer', 800), 8 * joins('mould', 'tubes/deer', 100)));
  assert.ok(near(joins('load', 'tubes/deer', 5, { arm: 80 }), joins('load', 'tubes/deer', 10, { arm: 40 })));
  for (const a of [1, 50, 89]) assert.ok(joins('tilt', 'layers/morpho', a) <= a && joins('tilt', 'bumps/lotus', a) <= a);
  for (const a of [0, 5, 20]) assert.ok(joins('thin', 'branches/oak', a) >= begin(lone('branches/oak')).rt);
  for (const a of [0, 1e3, 1e9]) assert.ok(joins('suck', 'hairs/gecko', a) >= 0);
  for (const a of [0, 40, 100]) assert.ok(joins('sun', 'movers/cone', a) <= begin(lone('movers/cone')).h);
  const wide = lone('branches/pig'),
    pw = begin(wide),
    push = r => J.repel.f(150, 0, {}, wide, { ...pw, r }, wide.f(pw), wide);
  assert.ok(near(push(pw.r / 2), 2 * push(pw.r)));
  assert.ok(near(pull('tubes/bamboo', 'F', 2, 4), 2), 'the pole');
  assert.ok(near(pull('suckers/octopus', 'M', 2, 4), 1 / 2), 'the load');
  assert.ok(near(pull('suckers/octopus', 'P', 2, 3), 2), 'the cup');
  assert.ok(near(pull('tubes/deer', 'sg', 8, 2), 1 / 2), 'the wall');
  assert.ok(near(pull('twist/mantis', 'G0', 2, 3), 2), 'the sheets');
});
test('nothing here points at one machine', () => {
  for (const f of src) assert.doesNotMatch(readFileSync(f, 'utf8'), /\/home\/|\/tmp\//, f);
});
test('a copy z times bigger uses z times more of its limit, by the sums on its own page', () => {
  const share = { stand: v => (v[3] / 100) ** 3, bones: v => v[3] / 100, bird: v => 1 / v[3] },
    long = { stand: ['Dw', 'Ht'], bones: ['Dw'], bird: ['b', 'L', 'c'] },
    heavy = { stand: [], bones: ['Ms'], bird: ['Ms'] };
  for (const c of chains.filter(c => share[c.kd]))
    for (const z of [2, 10]) {
      const p = begin(c),
        q = { ...p };
      for (const k of long[c.kd]) q[k] *= z;
      for (const k of heavy[c.kd]) q[k] *= z ** 3;
      const r = share[c.kd](c.f(q)) / share[c.kd](c.f(p));
      assert.ok(Math.abs(r / z - 1) < 1e-9, `${c.id}: ${z} times bigger uses ${r} times more`);
    }
});
test('how far each group takes back the climb, as in a second sum, written apart', () => {
  const fit = { tree: [[1.1825, 1.4495]], animal: [null, [1.0222, 1.0363]], bird: [[1.1036, 1.1425]] },
    back = { tree: 0.63, animal: 0.84, bird: 0.25 };
  for (const g of GROUPS) {
    g.back.forEach((b, k) => b.fit && b.fit.forEach((x, i) => assert.ok(Math.abs(x - fit[g.id][k][i]) < 0.001, `${g.id}: ${b.fit}`)));
    assert.ok(Math.abs(g.back.reduce((a, b) => a + b.v, 0) - back[g.id]) < 0.006, g.id);
  }
  const run = n => GROUPS[1].U[[...GROUPS[1].U.keys()].find(i => GROUPS[1].s(i).c === n)];
  for (const [n, u] of [
    ['African elephant', 0.79],
    ['European rabbit', 0.34],
    ['Hippopotamus', 0.69],
  ])
    assert.ok(Math.abs(run(n) - u) < 0.006, `${n}: ${run(n)}`);
});
test('no mammal here runs, and no bird flies, past the line', () => {
  for (const g of GROUPS.slice(1)) assert.ok(Math.max(...g.U) < 1, g.id);
  assert.ok(WALKERS.length === 52 && WALKERS.some(w => w.u > 1));
  for (const g of GROUPS) assert.ok(g.U[middle(g)] < 1 && g.real(g.max * 9) === g.real(g.max), g.id);
});
