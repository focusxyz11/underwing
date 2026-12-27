// 245 living animals and 126 dinosaurs, each drawn and calculated from its own measured leg bones. One law: how thick must a leg be?
import B from '../data/bones.json';
import '../draw/bones.js';
import { times } from './trees.js';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  lg = Math.log10;
export const WALL = B.wall,
  STR = 205e6,
  G0 = 9.81,
  FIT = B.fit;
export const rule = M => 10 ** (FIT[0] + FIT[1] * lg(M)); // width (m) that living animals of this weight have
export const kg = x =>
  x >= 1e6
    ? +(x / 1e3).toPrecision(3).replace(/\.0+$/, '') * 1 + ' t'
    : x >= 1e3
      ? +(x / 1e3).toPrecision(3) + ' t'
      : x >= 1
        ? +x.toPrecision(3) + ' kg'
        : x >= 0.001
          ? +(x * 1e3).toPrecision(3) + ' g'
          : +(x * 1e6).toPrecision(2) + ' mg';
export const wid = x =>
  x >= 1 ? +x.toPrecision(3) + ' m' : x >= 0.01 ? +(x * 100).toPrecision(3) + ' cm' : +(x * 1000).toPrecision(2) + ' mm';
export const bears = D => ((Math.PI / 4) * D * D * WALL * STR) / G0; // kg on one leg before the bone is crushed
const TWO = /^(Macropus|Bettongia|Dipodomys|Dendrolagus)/,
  SWIM = /^(Callorhinus|Pagophilus|Phoca|Pusa)/,
  HANG = /^Choloepus/;
export const AN = [...B.an, ...B.di].map((a, i) => {
  const [c, n, g, M, FC, HC, FL, HL, sp, lo, hi, k, cla] = a;
  const D = FC / Math.PI / 1000,
    dn = g === 'd' || g === 'b',
    legs = g === 'b' || TWO.test(n) ? 2 : 4,
    Lf = FL || 10 ** (B.lf[0] + B.lf[1] * lg(FC)),
    Lh = HC ? HL || 10 ** (B.lh[0] + B.lh[1] * lg(HC)) : 0;
  return {
    i,
    c,
    n,
    g,
    M,
    D,
    FC,
    HC,
    FL,
    HL,
    Lf,
    Lh,
    sp,
    lo,
    hi,
    k: 1,
    km: k,
    cla,
    dn,
    legs,
    swim: SWIM.test(n),
    hang: HANG.test(n),
    F: dn ? 2 : g === 'r' ? 1 : 0,
    f: M / legs / bears(D),
    r: D / rule(M),
    id: n
      .toLowerCase()
      .replace(/[^a-z]+/g, '-')
      .replace(/-$/, ''),
  };
});
export const byAn = Object.fromEntries(AN.map(s => [s.id, s]));
export const NL = B.an.length,
  ND = B.di.length;
export const BT = (() => {
  const o = new Float32Array(AN.length * 3);
  AN.forEach((s, i) => {
    o[i * 3] = s.M;
    o[i * 3 + 1] = s.D;
    o[i * 3 + 2] = i;
  });
  return o;
})();
export const crouch = M => cl(1 - (lg(M) + 1.2) / 4.6);
export const bone1 = (s, D = s.D, z = 1) => ({ k: 'bone2', s: { P: [s.F, (D * 1000) / s.Lf, 0, 0], Q: [0, 0, 0, 0], zoom: z } });
export const mam = s => !s.dn && s.g !== 'r' && !s.swim && !s.hang;
export const runs = s => mam(s) && s.M >= 0.1 && s.M <= 300 && Math.abs(Math.log(s.D / rule(s.M))) < 0.6;
const nwt = x =>
    x >= 1e6
      ? +(x / 1e6).toPrecision(3) + ' MN'
      : x >= 1e3
        ? +(x / 1e3).toPrecision(3) + ' kN'
        : x >= 1
          ? +x.toPrecision(3) + ' N'
          : +(x * 1e3).toPrecision(3) + ' mN',
  mpa = x => (x >= 1e6 ? +(x / 1e6).toPrecision(3) + ' MPa' : +(x / 1e3).toPrecision(3) + ' kPa'),
  pc = x => (x < 9.95 ? +x.toPrecision(2) : Math.round(x)) + '%';
const CE = ['Campione & Evans 2012', 'https://doi.org/10.1186/1741-7007-10-60'],
  CB = ['Campione & Evans 2020', 'https://doi.org/10.1111/brv.12638'],
  BW = ['Biewener 1990', 'https://doi.org/10.1126/science.2251499'],
  LK = ['Lakes, strength of bone', 'https://lakeslab.ep.wisc.edu/BoneAniso.html'];
// How a bone lies in its picture, measured there (tests/hands.mjs): the ink pen draws in depth, so what is near looks larger.
// lies: how stout to ask for it, so that its shaft comes out as wide as the number says, and what share of the frame its length takes
const CUT = 0.7217, // the cut bone fills this much of the frame
  lies = (s, p) => {
    const X = p.Dw / p.Lb,
      x = X / (1 + (s.F ? 1.35 : 0.85) * X ** 1.5),
      own = Math.abs((p.Dw * s.Lf) / (p.Lb * s.D * 1000) - 1) < 1e-6 && s.HC; // the arm bone goes with the leg bone it was measured with
    return {
      x,
      arm: own ? [s.Lh / s.Lf, s.HC / Math.PI / s.Lf] : [0, 0],
      zoom: 1.12 / Math.max(1, 0.72 + 2 * x),
      long: X > 0.5 ? NaN : (0.653 + [0.42, 0.29, 0.195][s.F] * x) * (own ? 1.033 : 1), // stouter than this it is no longer true to size
    };
  };
export function boneChain(s) {
  const a = s.dn ? ' ≈' : '';
  const c = {
    kd: 'bones',
    id: 'animal/' + s.id,
    one: s,
    sel: 'Ms',
    soft: 1,
    stopAt: null,
    also: { Lb: s.Lf / 1000 }, // its length: it grows with the whole animal, and stays when only the width is pulled
    k: [
      { id: 'Ms', n: 'weight', a: s.M / 60, b: s.M * 400, s: s.M, log: 1, l: null, f: v => kg(v) + a },
      {
        id: 'lg',
        n: 'legs that share',
        a: 1,
        b: 8,
        s: s.legs,
        l: 0,
        int: 1,
        try: v => [v + 1, 'one more leg'],
        f: v => Math.round(v) + (Math.round(v) === 1 ? ' leg' : ' legs'),
      },
      { id: 'Dw', n: 'bone width', a: s.D / 6, b: s.D * 6, s: s.D, log: 1, l: 1, f: v => 'bone ' + wid(v) + ' wide' },
      { id: 'kv', n: 'hollow inside', a: 0, b: 0.95, s: 0.6, l: 1, f: v => 'hollow for ' + Math.round(v * 100) + '% ≈' },
      { id: 'st', n: 'strength of bone', a: 2e7, b: 2e9, s: STR, log: 1, l: 2, f: v => 'bone bears ' + mpa(v) + ' ≈' },
    ],
    d: [
      ['self', s.dn ? 'it weighed' : 'it weighs', v => kg(v) + a, (v, p) => p.Lb / lies(s, p).long / lies(s, p).zoom, 'Ms'],
      ['limb', 'each leg pushes with', v => nwt(v) + a, () => NaN],
      ['cut', 'each bit of bone feels', v => mpa(v) + ' ≈', (v, p) => p.Dw / CUT],
      ['share', 'share of its strength', v => pc(v) + ' ≈', (v, p) => p.Dw / CUT],
      ['grown', 'standing would crush it at', v => times(v) + ' ≈', (v, p) => ((p.Lb * 5.5) / 3.6 / lies({ ...s, HC: 0 }, p).long) * v[4]],
    ],
    l: [
      {
        eq: 'M g ÷ legs',
        w: s.swim
          ? 'on land; in water it weighs almost nothing'
          : s.hang
            ? 'it mostly hangs, so its bones are pulled'
            : 'if all legs share it',
        lean: 'shares_add_up',
        proves: 'However many legs there are, their shares add up to the whole weight.',
        assume: s.dn
          ? 'Nobody weighed it. Its weight comes from the width of its bones, by the rule that living animals follow.'
          : 'It was weighed. That it stands still, with the same on every leg, is our simplification.',
        src: [s.dn ? CB : CE],
        take: 'an animal standing still',
        now: (v, p) => `${kg(p.Ms)} × 9.81 ÷ ${+p.lg.toFixed(1)} = ${nwt(v[1])}`,
      },
      {
        eq: 'F ÷ (¼ π D² (1 − k²))',
        w: 'a thicker bone spreads the load',
        lean: 'twice_as_wide',
        proves: 'Twice the width, and each bit of bone feels exactly a quarter.',
        assume:
          'A round bone, pressed straight along its length, hollow for 0.6 of its width. The width was measured around the bone. The hollow is typical, not measured.',
        src: [CE],
        take: 'a bone pressed straight, not bent. Bending is harder on it',
        now: (v, p) => `${nwt(v[1])} ÷ ${+((Math.PI / 4) * p.Dw ** 2 * (1 - p.kv ** 2) * 1e6).toPrecision(3)} mm² = ${mpa(v[2])}`,
      },
      {
        eq: 'pressed ÷ strength',
        w: 'standing is easy for a bone',
        lean: 'holds_when',
        proves: 'The bone holds exactly when this share is no more than the whole.',
        assume: 'That every bone is as strong as a human thigh bone pressed along its length: 205 MPa.',
        src: [LK],
        take: 'any pressing',
        now: (v, p) => `${mpa(v[2])} ÷ ${mpa(p.st)} = ${pc(v[3])}`,
      },
      {
        eq: '1 ÷ share',
        w: 'weight grows faster than bone',
        lean: 'crushed_at',
        with: 'bone_grows',
        proves:
          'A copy z times bigger presses its bones z times harder. So standing crushes it past 1 ÷ share times its size, and never before.',
        assume: 'That the copy keeps its shape. Real big animals have thicker bones and keep their legs straighter.',
        src: [BW, CE],
        take: 'any share above zero',
        now: v => `1 ÷ ${+(v[3] / 100).toPrecision(3)} = ${times(v[4])}`,
      },
    ],
    lim: [[2, v => v[3] > 100, 'standing still would crush it']],
    f: p => {
      const F = (p.Ms * G0) / p.lg,
        q = F / ((Math.PI / 4) * p.Dw * p.Dw * (1 - p.kv * p.kv)),
        r = q / p.st;
      return [p.Ms, F, q, r * 100, 1 / r];
    },
    frame(i, p, v) {
      const n = c.d[i][0];
      if (n === 'cut') return { k: 'ring', s: { P: [cl(p.kv, 0.02, 0.95), 0, 0, 0], Q: [0, 0, 0, 0] } };
      if (n === 'share') return { k: 'ring', s: { P: [cl(p.kv, 0.02, 0.95), cl(v[3] / 100, 0.0004, 0.98), 0, 0], Q: [0, 0, 0, 0] } };
      if (n === 'limb') return { k: 'limb', s: { P: [s.g === 'r' ? 0.95 : crouch(p.Ms), p.Dw / p.Lb, s.F, 0], Q: [0, 0, 0, 0] } };
      if (n === 'grown') return { k: 'bone2', s: { P: [s.F, lies(s, p).x, 0, 0], Q: [1, 1, 0, 0] } };
      const b = lies(s, p);
      return { k: 'bone2', s: { P: [s.F, b.x, ...b.arm], Q: [0, 0, 0, 0], zoom: b.zoom } };
    },
  };
  return c;
}
export const BPICK = (() => {
  const L = s => [lg(s.M) / 6.5, lg(s.D) / 2.6],
    o = [],
    S = AN.filter(s => !s.dn),
    add = (s, w) => {
      if (s && !o.some(q => q.s === s)) o.push({ s, w });
    },
    best = (a, f) => a.reduce((x, y) => (f(y) > f(x) ? y : x));
  add(
    best(S, s => s.M),
    'the heaviest alive here',
  );
  add(
    best(AN, s => s.M),
    'the heaviest of all ≈',
  );
  add(
    best(
      AN.filter(s => s.g === 'b'),
      s => s.M,
    ),
    'the heaviest on two legs ≈',
  );
  add(
    best(S, s => -s.M),
    'the lightest',
  );
  add(
    best(S, s => s.r),
    'thickest for its weight',
  );
  add(
    best(S, s => -s.r),
    'thinnest for its weight',
  );
  add(
    best(
      S.filter(s => s.g === 'r'),
      s => s.M,
    ),
    'the heaviest reptile alive here',
  );
  while (o.length < 10)
    add(
      best(
        S.filter(s => s.g !== 'r' && !o.some(q => q.s === s)),
        s => Math.min(...o.map(q => Math.hypot(L(s)[0] - L(q.s)[0], L(s)[1] - L(q.s)[1]))),
      ),
      '',
    );
  return o;
})();
