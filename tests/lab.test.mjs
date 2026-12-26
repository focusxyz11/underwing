import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { load } from '../tools/run.mjs';
const { MADE, BUILT, madeChain, GROUPS, WALKERS, middle, all, BR, BD, SP, AN, begin, stopAt, LEAN, FIT, EV, LAWS, ORDER } =
  await load('tests/all.mjs');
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
test('what people make is judged as in a second sum, written apart', () => {
  const v = Object.fromEntries(MADE.map(m => [m.id, madeChain(m).f(m.from)])),
    near = (a, b, m) => assert.ok(Math.abs(a / b - 1) < 0.006, `${m}: ${a}, not ${b}`);
  // a mast: Greenhill's number 7.8373 (the page rounds as McMahon did), with the bending and the weight of a round rod
  near(v.mast[2], Math.cbrt((7.8373 * 2.64e9 * Math.PI * 0.005 ** 4) / 4 / (1170 * 9.81 * Math.PI * 0.005 ** 2)), 'mast');
  near(v.table[2], (Math.PI ** 3 * 8.5e9 * 0.02 ** 4) / 16 / 0.72 ** 2 / 9.81, 'table');
  // a drone: weight to the power 1.5, the way the paper writes it
  const P = (0.9 * 9.81) ** 1.5 / Math.sqrt(2 * 1.225 * 4 * Math.PI * 0.119 ** 2) / 0.45;
  near(v.drone[3], (80 * 0.9 * 3600) / P, 'drone');
});
test('each way out makes a thing as much stronger as the page says, by the sums on its own page', () => {
  const tube = c => ({ hl: Math.sqrt((c - 1) / (c + 1)), k: Math.sqrt((c + 1) / 2) }),
    way = {
      mast: [(p, c) => ({ Dw: p.Dw * c ** 0.5 }), (p, c) => ({ hl: tube(c).hl, Dw: p.Dw * tube(c).k })],
      table: [(p, c) => ({ hl: tube(c).hl, Dw: p.Dw * tube(c).k }), (p, c) => ({ Dw: p.Dw * c ** 0.25 }), (p, c) => ({ nl: 4 * c })],
      drone: [(p, c) => ({ Rd: p.Rd * c ** 0.5 }), (p, c) => ({ nr: 4 * c })],
    };
  for (const b of BUILT)
    b.ways.forEach((w, i) => {
      for (const c of [1.5, 2, 4]) {
        const r = madeChain(b.m).f({ ...b.m.from, ...way[b.m.id][i](b.m.from, c) })[4] / madeChain(b.m).f(b.m.from)[4];
        assert.ok(Math.abs(r / c - 1) < 1e-9, `${b.m.id}, ${w[0]}: ${r}, not ${c}`);
        assert.match(w[3](c), /\d/);
      }
    });
});
test('nothing here points at one machine', () => {
  for (const f of src) assert.doesNotMatch(readFileSync(f, 'utf8'), /\/home\/|\/tmp\//, f);
});
test('a copy z times bigger uses z times more of its limit, by the sums on its own page', () => {
  const share = {
      stand: v => (v[3] / 100) ** 3,
      bones: v => v[3] / 100,
      bird: v => 1 / v[3],
      mast: v => 1 / v[4],
      table: v => 1 / v[4],
      drone: v => 1 / v[4],
    },
    long = { stand: ['Dw', 'Ht'], bones: ['Dw'], bird: ['b', 'L', 'c'], mast: ['Dw', 'Ht'], table: ['Dw', 'Lg'], drone: ['Rd'] },
    heavy = { stand: [], bones: ['Ms'], bird: ['Ms'], mast: [], table: ['Ms'], drone: ['Ms'] };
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
