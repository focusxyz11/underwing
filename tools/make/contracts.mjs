// A contract for every law: what it can take, what it gives, and where each limit comes from.
// basis: M measured, C calculated, G guessed, U unknown (a limit must exist and nobody here has a number)
import { BR, lone, open, ways, kindOf, begin, stopAt, every, specOf, thinBy } from '../../src/chains/splice.js';
import { forms } from '../../src/lives.js';
const L = Object.values(forms.wings.l)
    .filter(a => !a.nt)
    .map(a => a.x),
  W0 = Math.min(...L),
  W1 = Math.max(...L);
export const WR = [W0, W1];
const e0 = 8.854e-12;
const own = (name, b, m) => ({ name, b, m }); /* m(c)>=0 means the law still works */
const holds = own('it holds at least its own weight', 'C', c => Math.log(Math.max(1e-30, c.vb[c.j1])));
const winds = c => c.x >= W0 * 0.999 && c.x <= W1 * 1.001;
export const JOIN = {
  shrink: { take: 'any shrinking under 100%', b: 'C', fails: [own('something is left of the pattern', 'C', c => 100 - c.v)] },
  thin: { take: 'any thinning of the wall under 100%', b: 'C', fails: [own('the pipe stays open', 'C', c => c.x)] },
  fold: {
    take: 'a bend under 88°. At 90° the wing is edge-on',
    b: 'C',
    fails: [own('the wing still catches air (under 88°)', 'C', c => 88 - c.v)],
    tested: own('wing loads that were weighed and dropped, ' + W0 + ' to ' + W1 + ' N/m²', 'M', winds),
  },
  tilt: {
    take: 'a bend up to 70° for a mirror, 80° for a leaf',
    b: 'G',
    fails: [own('it is not tipped right over', 'G', c => (c.B.k0 === 'layers' ? 70 : 80) - c.v)],
  },
  peel: { take: 'any bend: the share that touches runs from all to almost nothing', b: 'C', fails: [holds] },
  fill: { take: 'damp from 0 to 100%', b: 'C', fails: [own('a share', 'C', c => Math.min(c.v, 100 - c.v))] },
  squeeze: {
    take: 'volts that thin the sheet by less than a third',
    b: 'C',
    fails: [
      own(
        'the sheet does not snap flat (under a third thinner)',
        'C',
        c => 4 / 27 - (3 * e0 * (c.v / (c.q.h * 1e-6)) ** 2) / (c.q.Y * 1e6),
      ),
    ],
  },
  wet: {
    take: 'volts until the drop lies flat',
    b: 'C',
    fails: [
      own(
        'the drop is not yet flat',
        'C',
        c => 1 - (Math.cos((c.b0.wax * Math.PI) / 180) + (2.1 * e0 * c.v * c.v) / (2 * 0.072 * c.q.fl * 1e-6)),
      ),
    ],
  },
  grip: {
    take: 'under 100 volts for each µm of plastic',
    b: 'G',
    fails: [own('no spark through the plastic (100 V per µm)', 'G', c => 1e8 - c.v / (c.q.g * 1e-6)), holds],
  },
  pump: {
    take: 'unknown: strong volts heat water and make bubbles',
    b: 'U',
    fails: [],
    missing: 'how many volts the water bears before it heats or bubbles',
  },
  load: { take: 'any pull: the bone is made as wide as it needs', b: 'C', fails: [] },
  push: {
    take: 'a push that bends the pole by under a tenth of its length',
    b: 'G',
    fails: [own('a small sag (under a tenth of its length)', 'G', c => 0.1 - c.vb[4] / 1000 / c.P2.L)],
    missing: 'the push that snaps the pole',
  },
  hold: { take: 'any load the pads can carry', b: 'C', fails: [holds] },
  carry: {
    take: 'a wing load inside the range that was dropped',
    b: 'M',
    fails: [],
    tested: own('wing loads that were weighed and dropped, ' + W0 + ' to ' + W1 + ' N/m²', 'M', winds),
  },
  press: {
    take: 'a pressure under 90% of the softness',
    b: 'G',
    fails: [own('it is not crushed flat (under 90%)', 'G', c => 0.9 - (c.v * (c.X.k0 === 'hairs' ? 1e6 : 1)) / c.q.Yp)],
  },
  suck: {
    take: 'suction up to 101 kPa, the weight of the air',
    b: 'M',
    fails: [own('suction is under 101 kPa, all the air can give', 'M', c => 101325 - c.v), holds],
  },
  slip: { take: 'unknown: moving water washes the air away', b: 'U', fails: [], missing: 'how long the air stays under moving water' },
  tops: {
    take: 'at least two thirds touching, as in the test on geckos',
    b: 'M',
    fails: [holds],
    tested: own('at least two thirds of the pad touching, as in the gecko test', 'M', c => c.v >= 66),
  },
  stiff: { take: 'any stiffness above zero', b: 'C', fails: [own('stiffness above zero', 'C', c => c.x)] },
  sun: { take: 'any share of light, 0 to 100%', b: 'C', fails: [own('a share', 'C', c => Math.min(c.v, 100 - c.v) + 1e-9)] },
  repel: {
    take: 'an edge above 90°, and bumps that fit inside the pipe',
    b: 'C',
    fails: [
      own('the bumps fit inside the pipe', 'C', c => 2 * c.b0.r - c.pa.s),
      own('the skin repels water (above 90°)', 'C', c => c.v - 90),
    ],
  },
  whip: {
    take: 'up to 724 times gravity, the fastest cover that was built',
    b: 'M',
    fails: [],
    tested: own('up to 724 times gravity, as built', 'M', c => c.v <= 724),
  },
  ride: { take: 'any whip the pads can carry', b: 'C', fails: [holds] },
  toss: {
    take: 'unknown: the kick lasts about a thousandth of a second',
    b: 'U',
    fails: [],
    missing: 'how long a kick must last before the drop lets go',
  },
  cling: { take: 'any kick the pads can carry', b: 'C', fails: [holds] },
  wind: {
    take: 'unknown: a strip bent flat too far would crack',
    b: 'U',
    fails: [],
    missing: 'how far the strip can be held flat before it cracks',
  },
  draw: { take: 'a drop in pressure, until the water itself tears', b: 'M', fails: [] },
  zap: {
    take: 'under 100 volts for each µm of rubber',
    b: 'G',
    fails: [own('no spark through the rubber (100 V per µm)', 'G', c => 1e8 - c.v / (c.q.hz * 1e-6))],
  },
  mortar: { take: 'damp from 0 to 100%', b: 'C', fails: [own('a share', 'C', c => Math.min(c.v, 100 - c.v))] },
  mould: { take: 'any strength above zero', b: 'C', fails: [own('strength above zero', 'C', c => c.x)] },
  crush: { take: 'a pressure until the box gives way', b: 'C', fails: [] },
  lighten: {
    take: 'boxes that weigh less than the wall',
    b: 'C',
    fails: [own('it is no heavier than the wall itself', 'C', c => 1 - c.x)],
  },
  line: { take: 'any strength above zero', b: 'C', fails: [own('strength above zero', 'C', c => c.x)] },
  weave: { take: 'any toughness above zero', b: 'C', fails: [own('toughness above zero', 'C', c => c.x)] },
};
/* the stops the page already has, by kind of life: words -> basis */
export const STOP = {
  'too short a wave for our eyes': ['a colour we can see (above 400 nm)', 'M'],
  'too long a wave for our eyes': ['a colour we can see (below 700 nm)', 'M'],
  'this skin likes water: it soaks in': ['the wax itself repels water (above 90°)', 'C'],
  'this rain drives the water in': ['the pores keep out big raindrops (9 m/s)', 'M'],
  'the bumps now touch: no air left': ['air is left between the bumps', 'C'],
  'it leans too little: the drop stays': ['the leaf leans more than the drop needs', 'C'],
  'ribs this big make swirls of their own': ['ribs under 34 slow layers', 'G'],
  'inside now swells as much: it won’t open': ['the outside shrinks more than the inside', 'C'],
  'too damp or too stiff: it never gets that far': ['it bends far enough to do its job', 'C'],
  'the water itself tears: bubbles break the hold': ['the water in the cup is not torn', 'M'],
  'the plates snap before they slide ≈': ['the plates slide before they snap', 'G'],
  'the air alone would break it': ['the wall bears more than what presses on it', 'C'],
  'its own cell crushes it': ['the wall bears more than what presses on it', 'C'],
  'the box itself is heavier than water': ['the box is lighter than water', 'C'],
  'the leaf alone uses up all the pull': ['some pull is left for the trunk', 'C'],
};
/* one join as a function of the handed value and the giver's settings */
export function join(id, P) {
  const c = open(id),
    bid = c.br.id,
    X = c.X,
    B = lone(c.Bid),
    i = c.cut,
    b = c.br,
    J = JOIN[bid],
    p0 = begin(c),
    X0 = begin(X),
    T = c.k.find(q => /^b\._/.test(q.id)),
    t = (() => {
      const kd = kindOf(B.k0, B.l0);
      return b.t[kd] || b.t[B.k0];
    })(),
    j1 = t[2] ?? B.d.length - 1;
  const q = {};
  for (const z of c.k) if (z.id.startsWith('b._')) q[z.id.slice(3)] = z.s;
  const bk = B.k.find(z => z.id === t[0]),
    b0 = begin(B),
    vb0 = bid === 'pump' ? B.f({ ...b0 }) : null;
  if (P)
    for (const z in P) {
      if (z.startsWith('b._')) q[z.slice(3)] = P[z];
      else if (z.startsWith('b.') && (z.slice(2) !== t[0] || !b.rep)) b0[z.slice(2)] = P[z];
      else if (z.startsWith('a.')) X0[z.slice(2)] = P[z];
    }
  const ctx = (v, pa = X0) => {
    const x = b.f(v, b0[t[0]], q, B, b0, vb0, X, pa),
      P2 = { ...b0, [t[0]]: x },
      vb = B.f(P2);
    return { v, x, q, B, X, b0, P2, vb, pa, j1 };
  };
  const S = B.lim.filter(([h]) => h < j1);
  /* a limit that the second life already breaks by itself is its own habit, not the join's fault: a rose keeps its drops. Only the laws meant to free the drop answer for it. */
  const v1 = B.f(b0),
    skip = new Set(['whip', 'tilt'].includes(bid) ? [] : B.lim.filter(([, g]) => g(v1, b0)).map(a => a[2]));
  const test = (v, pa) => {
    const z = ctx(v, pa),
      bad = [];
    if (!isFinite(z.x)) bad.push(['the law gives a number', 'C']);
    for (const f of J.fails) if (!(f.m(z) >= 0)) bad.push([f.name, f.b]);
    for (const [, g, w] of S) if (!skip.has(w) && g(z.vb, z.P2)) bad.push(STOP[w]);
    return { bad, ok: !bad.length, tested: !J.tested || J.tested.m(z) };
  };
  return { c, X, B, i, J, test, ctx, lim: X.lim.filter(([h]) => h < i) };
}
/* everything the giver can give, over every setting of its own sliders at once */
/* does this slider ever decide whether an earlier step still works? */
const decides = (X, q, lim) => {
  let s = 17;
  const r = () => (s = (s * 48271) % 2147483647) / 2147483647,
    g = (z, f) => (z.log ? z.a * (z.b / z.a) ** f : z.a + (z.b - z.a) * f);
  for (let j = 0; j < 300; j++) {
    const p = {};
    for (const z of X.k) p[z.id] = g(z, j % 2 ? r() : Math.round(r()));
    const w = [0, 1].map(f => {
      const o = { ...p, [q.id]: g(q, f) },
        v = X.f(o);
      return lim.some(([, t]) => t(v, o));
    });
    if (w[0] !== w[1]) return true;
  }
  return false;
};
export function gives(X, i, lim) {
  const Q = X.k.filter(q => {
      if (lim.length && decides(X, q, lim)) return true;
      const p = begin(X);
      return [0.15, 0.5, 0.85].some(f => {
        const y = X.f({ ...p, [q.id]: q.log ? q.a * (q.b / q.a) ** f : q.a + (q.b - q.a) * f })[i];
        return (
          Math.abs(y - X.f(p)[i]) > 1e-12 * Math.abs(y) ||
          lim.some(([, t]) => t(X.f({ ...p, [q.id]: q.log ? q.a * (q.b / q.a) ** f : q.a + (q.b - q.a) * f }), { ...p, [q.id]: q.a }))
        );
      });
    }),
    at = (q, f) => (q.log ? q.a * (q.b / q.a) ** f : q.a + (q.b - q.a) * f),
    ev = u => {
      const p = { ...begin(X) };
      Q.forEach((q, k) => (p[q.id] = at(q, u[k])));
      const v = X.f(p);
      for (const [, t] of lim) if (t(v, p)) return NaN;
      return v[i];
    };
  const n = Q.length,
    P = [];
  if (n <= 9) for (let m = 0; m < 2 ** n; m++) P.push(Q.map((_, k) => (m >> k) & 1));
  let s = 11;
  const r = () => (s = (s * 48271) % 2147483647) / 2147483647;
  for (let m = 0; m < 1500; m++) P.push(Q.map(() => r()));
  const f0 = q => (q.log ? Math.log(q.s / q.a) / Math.log(q.b / q.a) : (q.s - q.a) / (q.b - q.a));
  P.push(Q.map(f0));
  let lo = [1 / 0],
    hi = [-1 / 0];
  for (const u of P) {
    const y = ev(u);
    if (isFinite(y)) {
      if (y < lo[0]) lo = [y, u];
      if (y > hi[0]) hi = [y, u];
    }
  }
  for (const [e, sg] of [
    [lo, 1],
    [hi, -1],
  ]) {
    let u = e[1].slice(),
      y = e[0];
    for (let st = 0.2; st > 1e-6; st *= 0.6)
      for (let k = 0; k < n; k++)
        for (const d of [st, -st]) {
          const w = u.slice();
          w[k] = Math.max(0, Math.min(1, w[k] + d));
          const z = ev(w);
          if (isFinite(z) && z * sg < y * sg) {
            y = z;
            u = w;
          }
        }
    e[0] = y;
  }
  return { lo: lo[0], hi: hi[0], v0: X.f(begin(X))[i], n };
}
const memo = {};
export function sort(id) {
  const o = join(id),
    k = o.X.id + '.' + o.i,
    G = memo[k] || (memo[k] = gives(o.X, o.i, o.lim)),
    lg = G.lo > 0 && G.hi / G.lo > 20,
    V = f => (lg ? G.lo * (G.hi / G.lo) ** f : G.lo + (G.hi - G.lo) * f),
    N = 600,
    R = [];
  for (let j = 0; j <= N; j++) R.push([V(j / N), o.test(V(j / N))]);
  const good = R.filter(a => a[1].ok),
    st = o.test(G.v0),
    f0 = lg ? Math.log(G.v0 / G.lo) / Math.log(G.hi / G.lo) : (G.v0 - G.lo) / (G.hi - G.lo || 1);
  let verdict,
    edge = [];
  if (!good.length && !st.ok) verdict = 'never';
  else if (good.length < R.length) {
    verdict = 'limit';
    /* every place where it starts or stops working, sharpened */ for (let j = 1; j <= N; j++)
      if (R[j][1].ok !== R[j - 1][1].ok) {
        let a = R[j - 1][0],
          b = R[j][0];
        for (let t = 0; t < 45; t++) {
          const m = (a + b) / 2;
          o.test(m).ok === R[j - 1][1].ok ? (a = m) : (b = m);
        }
        const bad = o.test(R[j][1].ok ? a : b).bad[0];
        edge.push([(a + b) / 2, R[j][1].ok ? 'from' : 'to', ...(bad || ['?', 'C'])]);
      }
  } else verdict = o.J.missing || R.some(a => !a[1].tested) ? 'unknown' : 'always';
  /* two laws also look at the giver itself, not only at the number it hands on: try the giver's whole box again */
  let mix = null;
  if (k.length && (o.c.br.id === 'repel' || o.c.br.id === 'slip')) {
    let s = 5;
    const r = () => (s = (s * 48271) % 2147483647) / 2147483647,
      X = o.X,
      p0 = begin(X);
    let ok = 0,
      n = 0,
      sm = 0;
    for (let j = 0; j < 6000; j++) {
      const p = { ...p0 };
      for (const q of X.k) {
        const f = j % 3 ? r() : Math.round(r());
        p[q.id] = q.log ? q.a * (q.b / q.a) ** f : q.a + (q.b - q.a) * f;
      }
      const v = X.f(p);
      if (o.lim.some(([, t]) => t(v, p)) || !isFinite(v[o.i])) continue;
      n++;
      if (o.test(v[o.i], p).ok) {
        ok++;
        sm = Math.max(sm, p.s);
      }
    }
    mix = { ok, n, sm };
    if (verdict !== 'unknown') {
      verdict = !ok ? 'never' : ok < n ? 'limit' : 'always';
      if (verdict === 'limit' && !edge.some(e => /pipe/.test(e[2])))
        edge = [[2 * begin(lone(o.c.Bid)).r, 'to', 'the bumps fit inside the pipe', 'C', 'µm between bumps']];
    }
  }
  return {
    id,
    mix,
    work: good.some(a => a[1].tested),
    br: o.c.br.id,
    a: id.split('>')[0],
    b: o.c.Bid,
    label: o.c.d[o.i][1],
    ...G,
    verdict,
    edge,
    share: good.length / R.length,
    start: st.ok,
    startBad: st.bad,
    why:
      verdict === 'unknown'
        ? o.J.missing || 'beyond ' + o.J.tested.name
        : verdict === 'never'
          ? o
              .test(G.v0)
              .bad.map(a => a.join('|'))
              .join('; ')
          : '',
    tested: R.filter(a => a[1].tested).length / R.length,
    fmt: o.c.d[o.i][2],
    f0,
    lg,
  };
}
