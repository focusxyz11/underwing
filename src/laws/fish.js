// 8,270 kinds of freshwater fish, each drawn and calculated from its own shape. One law: what does it cost to push through water?
import D from '../data/fish.json';
import '../draw/fish.js';
import { unpack, slug, spreadOut } from './pack.js';
// The water rubs along the skin, and the wake pulls from behind. Together, for the same body and the same speed,
// they cost skin × (1 + 1.5 ÷ f^1.5 + 7 ÷ f³), with f the length for the thickness (Hoerner 1965).
export const wake = f => 1.5 / f ** 1.5 + 7 / f ** 3,
  cost = f => Math.cbrt(f) * (1 + wake(f)),
  // the cheapest of all: u² = 5.25 u + 56, with u = f^1.5
  BEST = ((5.25 + Math.sqrt(5.25 ** 2 + 4 * 56)) / 2) ** (2 / 3),
  extra = f => (100 * cost(f)) / cost(BEST);
const KEYS = ['E', 'eye', 'eyeR', 'mouth', 'jaw', 'head', 'pec', 'pecL', 'tail'],
  lin = unpack(D.b, 10);
export const FI = D.n.split('\n').map((t, i) => {
  const [n, c] = t.split('\t'),
    F = D.f[lin(i, 9)],
    s = { i, n, c: c || n, fam: F[0], kin: F[1], arm: F[2], sort: F[3], id: slug(n) };
  KEYS.forEach((k, j) => {
    const u = lin(i, j),
      [a, b] = D.r[j];
    s[k] = u === 65535 ? null : a + ((b - a) * u) / 65534;
  });
  s.E = 10 ** s.E;
  s.x = extra(s.E);
  return s;
});
export const byFish = Object.fromEntries(FI.map(s => [s.id, s]));
// drawn in the frame: its length with the tail fills it. A number that nobody measured is a middle one ≈
// r: how many times as wide as it is first drawn, which is narrower than the round fish of the sum
export function swimmer(s, o = {}) {
  const E = o.E || s.E,
    q = 5.6 / (E < 1.6 ? 1.55 : 1),
    a = Math.min(q, 4.3 * Math.min(E, 1.6)) / 2,
    b = a / E,
    or = (x, y) => (x == null ? y : x),
    ped = Math.min(0.42 * b, 0.13 * a),
    tail = s.sort === 2 && !s.tail ? 0 : Math.min(or(s.tail, 2.4), 7) * ped;
  return {
    k: o.cut ? 'fishCut' : 'fish',
    s: {
      P: [a, b, s.head, ped],
      Q: [(2 * or(s.eye, 0.55) - 1) * b, Math.min(or(s.eyeR, 0.39), 0.8) * s.head * b, (2 * or(s.mouth, 0.4) - 1) * b, or(s.jaw, 0.37)],
      X: [
        (2 * or(s.pec, 0.27) - 1) * b,
        or(s.pecL, 0.18) * 2 * a,
        tail,
        s.sort + (s.arm ? 0.5 : 0) + 0.1 + 10 * Math.round(100 * (o.r || 1)),
      ],
      zoom: o.zoom || 1,
      ...(o.cam ? { cam: o.cam } : {}),
    },
  };
}
const BR = ['Brosse 2021', 'https://doi.org/10.1111/geb.13395'],
  HO = ['Hoerner 1965, as used here', 'https://eprints.soton.ac.uk/368401/1/USYS2014-draft04.pdf'],
  WA = ['Walker 2013', 'https://doi.org/10.1371/journal.pone.0075422'],
  n3 = x => +x.toPrecision(x < 9.95 ? 2 : 3),
  pc = x => (x < 0.095 ? 'under 0.1' : x < 9.95 ? +x.toFixed(1) : Math.round(x).toLocaleString('en-US')) + '%';
export const dear = x => (x - 100 < 0.05 ? 'nothing extra' : pc(x - 100) + ' extra');
export function fishChain(s) {
  const c = {
    kd: 'fish',
    id: 'fish/' + s.id,
    fish: s,
    sel: 'E',
    soft: 1,
    stopAt: null,
    k: [
      { id: 'E', n: 'length for its depth', a: 1, b: 30, s: s.E, log: 1, l: null, f: v => `${n3(v)}× as long as deep` },
      {
        id: 'r',
        n: 'width for its depth',
        a: 0.15,
        b: 1.6,
        s: 1,
        log: 1,
        l: null,
        f: v => (Math.abs(v - 1) < 0.005 ? '1× as wide as deep ≈' : `${n3(v)}× as wide as deep`),
      },
    ],
    d: [
      ['self', 'for its thickness, it is', v => `${n3(v)} times as long`, () => NaN, 'E'],
      ['skin', 'the skin that the water rubs', v => `${Math.round(v)}% of the best`, () => NaN],
      ['wake', 'and the wake adds', v => pc(v), () => NaN],
      ['extra', 'so it pays', v => dear(v) + ' ≈', () => NaN],
    ],
    l: [
      {
        eq: 'skin ∝ ∛f',
        w: 'the same body, drawn out longer, has more skin',
        lean: 'longer_more_skin',
        proves: 'The same body made 8 times longer for its thickness has exactly twice the skin.',
        assume: 'That the fish is as round as a bottle ≈. Our source does not say how wide it is. Pull the width to see what it changes.',
        src: [BR],
        take: 'a body drawn out evenly',
        now: v => `∛(${n3(v[0])} ÷ ${BEST.toFixed(2)}) = ${Math.round(v[1])}%`,
      },
      {
        eq: '1.5/f^1.5 + 7/f³',
        w: 'a stout body leaves a wide wake that pulls it back',
        lean: 'longer_less_wake',
        proves: 'The longer a body is for its thickness, the less its wake adds. It is never the other way round.',
        assume: 'A rule fitted to smooth, stiff bodies in water and air, from airship shapes to torpedoes. A fish bends as it swims.',
        src: [HO],
        take: 'a smooth body, well under the surface',
        now: v => `1.5 ÷ ${n3(v[0])}^1.5 + 7 ÷ ${n3(v[0])}³ = ${pc(v[2])}`,
      },
      {
        eq: 'skin × (1 + wake)',
        w: 'one falls while the other rises, so there is a best shape',
        lean: 'best_shape',
        proves: 'No shape, however long or stout, costs even 1% less than the best one here: 4.8 times as long as thick.',
        assume:
          'That it swims steadily and straight. A fish that turns among plants, or hides in mud, has other things to pay for. That is why some are far from the best.',
        src: [HO, WA],
        take: 'any body from a ball to a needle',
        now: v => `${Math.round(v[1])}% × (1 + ${pc(v[2])}) ÷ (1 + ${pc(100 * wake(BEST))}) = ${pc(v[3])}`,
      },
    ],
    lim: [],
    f: p => {
      const f = p.E / Math.sqrt(p.r);
      return [f, 100 * Math.cbrt(f / BEST), 100 * wake(f), extra(f)];
    },
    // how it stands among others by shape: a fish has no size here, so its line is one of shapes
    line: {
      side: { r: 1 }, // the small one stays seen from the side, like the others on the line
      at: p => p.E,
      of: () => FPICK.map(q => q.s).filter(a => a !== s),
      x: a => a.E,
      ends: [1, 26],
      ticks: [1, 2, 5, 10],
      say: n => n + '×',
      what: 'as long as deep',
    },
    // i: a step, or another fish to set beside it
    frame(i, p) {
      if (i.E) return swimmer(i);
      const n = c.d[i][0],
        cam = { self: [-0.3, 0.14, 11], skin: [-0.75, 0.3, 11], wake: [0.62, 0.16, 11], extra: [-0.2, 0.62, 11] }[n],
        // from the side nobody sees how wide it is: as the width is pulled, it turns to face us
        t = Math.min(1, Math.abs(Math.log(p.r)) / 0.35);
      return swimmer(s, {
        E: p.E,
        r: p.r,
        zoom: 1.2,
        cam: [cam[0] + (Math.sign(cam[0]) * 1.15 - cam[0]) * t * t * (3 - 2 * t), cam[1], 11],
      });
    },
  };
  return c;
}
// where each one stands in the pile: the floor is what its shape costs, and fish of one shape lie on each other
const BINS = 200,
  L0 = Math.log10(1),
  L1 = Math.log10(26);
export const floor = E => 0.06 + 1.25 * Math.log10(extra(E) / 100);
export const PILE = (() => {
  const n = new Uint16Array(BINS + 1),
    o = new Float32Array(FI.length * 3),
    at = s => Math.round(((Math.log10(s.E) - L0) / (L1 - L0)) * BINS);
  const most = (() => {
    const m = new Uint16Array(BINS + 1);
    for (const s of FI) m[at(s)]++;
    return Math.max(...m);
  })();
  for (const s of FI) {
    const b = at(s);
    s.px = 10 ** (L0 + ((b + ((s.i * 0.618) % 1) - 0.5) / BINS) * (L1 - L0));
    s.py = 10 ** (floor(s.px) + (0.45 * (n[b]++ + 0.5)) / most);
    o.set([s.px, s.py, s.i], s.i * 3);
  }
  return o;
})();
export const within = t => FI.filter(s => s.x <= 100 + t).length / FI.length;
const known = FI.filter(s => s.c !== s.n),
  best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x));
export const FPICK = spreadOut(
  known,
  s => [Math.log(s.E)],
  [
    [best(known, s => -s.x), 'the cheapest shape'],
    [best(FI, s => s.E), 'the longest for its depth'],
    [best(known, s => -s.E), 'one of the deepest'],
  ],
  10,
);
const near1 = s => [Math.log(s.E) * 2, (s.eyeR ?? 0.39) * 2, (s.mouth ?? 0.4) * 2, s.head * 2, Math.log((s.tail ?? 2.4) + 1)];
export const fishLike = (s, n) => {
  const q = near1(s);
  return FI.filter(a => a.fam !== s.fam)
    .map(a => [near1(a).reduce((t, x, i) => t + (x - q[i]) ** 2, 0), a])
    .sort((a, b) => a[0] - b[0])
    .slice(0, n)
    .map(a => a[1]);
};
