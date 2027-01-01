// Every proved statement as a picture, worked out here and not on the page: src/data/claims.json.
// Lean has checked the theorem behind it for every fraction; this draws it with the page's own sums, and stops if the two disagree.
import fs from 'node:fs';
import { all, BR, begin, MADE, REACH } from '../../tests/all.mjs';
import { SHAPE, PULL } from '../../src/laws/claims.js';
import LEAN from '../../src/data/proofs.json';
// how much is put in and what comes out: tried with the page's own sum wherever one handle can be pulled for it
const pulled = (c, l) => {
  const S = SHAPE[l.lean],
    k = Object.keys(PULL)
      .filter(k => l.eq.startsWith(k))
      .sort((a, b) => b.length - a.length)[0];
  if (!c || !k || S.own || S.b === 1 || typeof PULL[k][1] !== 'number') return [S.a, S.b];
  const p = begin(c),
    g = PULL[k][0](p, c.f),
    h = Object.keys(g);
  if (h.length !== 1 || !(h[0] in p)) return [S.a, S.b];
  const q = c.f({ ...p, ...g }),
    w = c.f(p),
    i = c.l.indexOf(l) + 1;
  return [+(g[h[0]] / p[h[0]]).toPrecision(6), +(q[i] / w[i]).toPrecision(6)];
};
const M = new Map(),
  put = (l, who, more, c) => {
    const k = l.lean + '|' + l.proves;
    if (!M.has(k)) {
      const S = SHAPE[l.lean];
      if (!S) throw new Error(`${l.lean} has no shape yet: say in src/laws/claims.js what it looks like`);
      if (!LEAN[l.lean]) throw new Error(`${l.lean} is not proved`);
      M.set(k, {
        lean: l.lean,
        say: l.proves,
        eq: l.eq,
        s: S.s,
        ...(S.s === 'x' ? { e: slope(pulled(c, l)) } : {}),
        ...more?.(S),
        who: [],
      });
    }
    const o = M.get(k);
    if (!o.who.includes(who)) o.who.push(who);
  },
  slope = ([a, b]) => +(Math.log(b) / Math.log(a)).toFixed(3) + 0,
  span = (a, b, log, n) => Array.from({ length: n + 1 }, (_, i) => (log ? a * (b / a) ** (i / n) : a + ((b - a) * i) / n)),
  r4 = x => +x.toPrecision(4);
const curve = (c, i, S) => {
  if (S.g) return { o: S.o, h: S.n, c: span(S.a, S.b, S.a > 0 && S.b / S.a > 20, 48).map(x => r4(S.g(x))) };
  const pk = Object.keys(PULL).filter(k => c.l[i].eq.startsWith(k))[0],
    p = begin(c),
    h = c.k.find(k => k.id === S.h) || c.k.find(k => pk && k.id in PULL[pk][0](p, c.f)) || c.k.find(k => k.l === i) || c.k[0],
    at = q => S.at(q, c.f, i + 1, h);
  const L = span(h.a, h.b, h.log, 48).map(x => {
    const q = { ...p, [h.id]: x };
    return c.f(q)[i + 1] / at(q);
  });
  const bad = L.find(y => isFinite(y) && (S.o < 0 ? y > 1 + 1e-6 : y < 1 - 1e-6));
  if (bad) throw new Error(`${c.id}, ${c.l[i].lean}: Lean says it never passes, the page says ${bad}`);
  const t = h.log ? Math.log(p[h.id] / h.a) / Math.log(h.b / h.a) : (p[h.id] - h.a) / (h.b - h.a);
  return { o: S.o, h: h.n, c: L.map(y => (isFinite(y) ? r4(y) : null)), t: r4(t) };
};
let n = 0;
for (const c of all()) {
  if (c.j) continue;
  const g = c.id.split('/')[0],
    many = {
      tree: 'trees',
      animal: 'animals',
      bird: 'birds',
      fish: 'fish',
      small: 'the smallest lives',
      burn: 'the fires',
      beat: 'the hearts',
      breath: 'the breaths',
      one: 'the bodies',
      dive: 'the divers',
      sleep: 'the sleepers',
      see: 'the eyes',
      hear: 'the ears',
      smell: 'the noses',
      walk: 'the walkers',
    }[g];
  if (many && c.k === undefined) continue;
  c.l.forEach((l, i) => l.lean && put(l, many || c.id, S => (S.s === 'lim' ? curve(c, i, S) : {}), c));
  n++;
}
for (const b of BR) put(b, 'join/' + b.id, S => (S.s === 'lim' ? curve(null, 0, S.g ? S : SHAPE.adds_by_suction) : {}));
const L = [...M.values()].map((o, i) => ({ id: i, ...o }));
// how much of its limit a thing uses, as plain copies of it get bigger: u × size^e, up to the line at 1
const U = [];
const seen = {};
for (const c of all()) {
  if (c.j || !c.l) continue;
  const g = c.made ? 'made' : c.id.split('/')[0],
    every = { tree: 9, animal: 8, bird: 250, burn: 40, made: 1 }[g];
  if (!every) continue;
  seen[g] = (seen[g] || 0) + 1;
  if ((seen[g] - 1) % every) continue;
  const v = c.f(begin(c)),
    zm = v[v.length - 1],
    e = { tree: 1 / 3, animal: 1, bird: 1 / 2, burn: 1 }[g];
  if (!(zm > 1.02) || !isFinite(zm)) continue;
  const m = MADE.find(m => c.id === 'made/' + m.id || c.id === m.id),
    u = !m ? zm ** -e : v[3] < 101 && !c.d[3][1].includes('hover') ? v[3] / 100 : zm ** -0.5;
  if (u > 0 && u < 1) U.push([g, m ? m.c : '', +(-Math.log(u) / Math.log(zm)).toFixed(3), r4(zm)]);
}
// parts that make a whole
const eel = [...all()].find(c => c.id === 'cells/eel'),
  pe = begin(eel),
  va = eel.f({ ...pe, Ka: 1 })[1],
  vb = eel.f({ ...pe, Na: 1 })[1];
const A = [
  ['the legs of an elephant', [1, 1, 1, 1].map(() => 0.25)],
  ['the two salts of an eel', [va, vb].map(x => r4(x / (va + vb)))],
  ['two branches, each width cubed', [0.5, 0.5]],
  [
    'the suckers of an octopus',
    Array(24)
      .fill(1 / 24)
      .map(r4),
  ],
];
fs.writeFileSync('src/data/claims.json', JSON.stringify({ L, U, A }));
const by = k => L.filter(o => o.s === k).length;
console.log(
  'claims',
  L.length,
  'from',
  n,
  'chains:',
  by('x'),
  'steps,',
  by('lim'),
  'limits,',
  by('until'),
  'lines,',
  by('add'),
  'sums; slopes',
  [...new Set(L.filter(o => o.s === 'x').map(o => o.e))].sort((a, b) => a - b).join(' '),
);
