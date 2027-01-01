// every starting number on the pages of the large groups, written out for Lean to work out again
import fs from 'node:fs';
import { SP, treeChain } from '../../src/laws/trees.js';
import { AN, boneChain } from '../../src/laws/bones.js';
import { BD, birdChain } from '../../src/laws/birds.js';
import { FI, fishChain, BEST, cost } from '../../src/laws/fish.js';
import { SM, smallChain } from '../../src/laws/small.js';
import { BU, burnChain } from '../../src/laws/burn.js';
import { HB, beatChain } from '../../src/laws/beat.js';
import { DV, diveChain, GRAM } from '../../src/laws/dive.js';
import { SL, sleepChain } from '../../src/laws/sleep.js';
import { EY, eyeChain } from '../../src/laws/see.js';
import { EA, earChain } from '../../src/laws/hear.js';
import { NO, smellChain } from '../../src/laws/smell.js';
import { WA, walkChain } from '../../src/laws/walk.js';
import { OB, oneChain, holds } from '../../src/laws/one.js';
import { LU, breathChain, OX, AIR1 } from '../../src/laws/breath.js';
const beg = C => Object.fromEntries(C.k.map(q => [q.id, q.s])),
  U = 1e9;
// the number as printed, and half a unit of its last place either side, in billionths
const band = (x, round) => {
    const r = round(x),
      e = r[1];
    return [Math.round((r[0] - e) * U), Math.round((r[0] + e) * U)];
  },
  two = x => {
    const n = +x.toPrecision(2);
    return [n, 0.5 * 10 ** (Math.floor(Math.log10(x) + 1e-12) - 1)];
  },
  pc = x => (x < 9.95 ? two(x) : [Math.round(x), 0.5]),
  ms = pc,
  big = x => two(x);
const um = x => Math.round(x * 1e9),
  mg = x => Math.round(x * 1e9);
const out = (f, h, rows, n) => {
  const k = [];
  for (let i = 0; i < rows.length; i += 400) k.push(rows.slice(i, i + 400));
  fs.writeFileSync(
    f,
    h +
      k
        .map(
          (r, i) =>
            `def t${i} : List Row := [\n${r.map(a => '⟨' + a.join(',') + '⟩').join(',\n')}]\ntheorem ok${i} : t${i}.all Row.ok = true := by decide +kernel\n`,
        )
        .join('') +
      `theorem how_many : ${k.map((_, i) => `t${i}.length`).join(' + ')} = ${rows.length} := by decide +kernel\nend ${n}\n`,
  );
};
const F = x => x > 0 && x < 1e15;
{
  const R = SP.map(s => {
    const C = treeChain(s),
      v = C.f(beg(C)),
      a = band(v[3], pc),
      b = band(v[4], big);
    return [um(s.H), um(s.D), ...a, ...b];
  });
  out(
    'proofs/numbers/Trees.lean',
    `/- ${SP.length} trees. Height and trunk width in billionths of a metre. Then the share of its limit as printed (in %), and the size at which it falls, each from lo to hi in billionths.
   The law: H³ = 0.792³ x D², with x = 105000 ÷ 0.000618 ÷ 100 metres. Everything is multiplied out, so nothing is rounded. -/
namespace Trees
structure Row where
  (h D sLo sHi zLo zHi : Nat)
/-- k = 0.792³ x, as a fraction: 792³ × 105000 × 10⁴ over 10⁹ × 618/100·... kept whole on both sides -/
def kN : Nat := 792*792*792 * 105000 * 1000000
def kD : Nat := 1000*1000*1000 * 618 * 100
def U : Nat := 1000000000
/-- share³ = h³ ÷ (k D²), and falls at (k D²) ÷ h³ -/
def Row.ok (r : Row) : Bool :=
  let L := kN * r.D * r.D * U        -- k D², in the units of h³
  let h3 := kD * r.h * r.h * r.h
  let c := 100 * U
  decide (r.sLo^3 * L ≤ c^3 * h3) && decide (c^3 * h3 ≤ r.sHi^3 * L) && decide (r.zLo * h3 ≤ U * L) && decide (U * L ≤ r.zHi * h3)
`,
    R,
    'Trees',
  );
}
{
  const R = AN.map(s => {
    const C = boneChain(s),
      v = C.f(beg(C)),
      a = band(v[3], pc),
      b = band(v[4], big);
    return [mg(s.M), s.legs, um(s.D), ...a, ...b];
  });
  out(
    'proofs/numbers/Bones.lean',
    `/- ${AN.length} animals. Weight in billionths of a kilogram, legs, bone width in billionths of a metre, then the printed share (in %) and the printed size.
   The law: share = (M g ÷ legs) ÷ (¼ π D² (1 − 0.6²)) ÷ 205 MPa. π is only used through 3.1415926 < π < 3.1415927. -/
namespace Bones
structure Row where
  (M n D sLo sHi zLo zHi : Nat)
def U : Nat := 1000000000
def pLo : Nat := 31415926
def pHi : Nat := 31415927
/-- load × 4 × 10⁷·..., and what the bone can bear with a given π -/
def Row.load (r : Row) : Nat := r.M * 981 * 4 * 100 * 10000000 * U
def Row.bear (r : Row) (p : Nat) : Nat := p * r.D * r.D * 64 * 205000000 * 100 * r.n
def Row.ok (r : Row) : Bool :=
  decide (r.sLo * r.bear pHi ≤ 100 * U * r.load) && decide (100 * U * r.load ≤ r.sHi * r.bear pLo)
  && decide (r.zLo * r.load ≤ U * r.bear pLo) && decide (U * r.bear pHi ≤ r.zHi * r.load)
`,
    R,
    'Bones',
  );
}
{
  const R = BD.map(s => {
    const C = birdChain(s),
      v = C.f(beg(C)),
      a = band(v[2], ms),
      b = band(v[3], big);
    return [mg(s.M), um(s.WS), um(s.WL), um(s.S1), ...a, ...b];
  });
  out(
    'proofs/numbers/Birds.lean',
    `/- ${BD.length} kinds of bird. Weight in billionths of a kilogram; span, folded wing and wing width in billionths of a metre; then the printed speed and the printed size.
   The law: v² = 2 M g ÷ (1.225 × 1.6 × S), with S = ½ π L c + (b − 2 L) c. π is only used through 3.1415926 < π < 3.1415927. -/
namespace Birds
structure Row where
  (M b L c vLo vHi zLo zHi : Nat)
def U : Nat := 1000000000
def pLo : Nat := 31415926
def pHi : Nat := 31415927
/-- 2·10⁷ S, for a given π -/
def Row.area (r : Row) (p : Nat) : Nat := p * r.L * r.c + (r.b - 2 * r.L) * r.c * 20000000
/-- 2 M g, brought to the same units as v² × 1.96 × S -/
def Row.pull (r : Row) : Nat := 2 * r.M * 981 * 20000000 * U * U * U
def Row.lift (r : Row) (p v2 : Nat) : Nat := v2 * 196 * r.area p
def Row.ok (r : Row) : Bool :=
  decide (2 * r.L ≤ r.b) && decide (r.lift pHi (r.vLo * r.vLo) ≤ r.pull) && decide (r.pull ≤ r.lift pLo (r.vHi * r.vHi))
  && decide (r.zLo * r.pull ≤ U * r.lift pLo (225 * U * U)) && decide (U * r.lift pHi (225 * U * U) ≤ r.zHi * r.pull)
`,
    R,
    'Birds',
  );
}
{
  // as printed: nothing extra, under 0.1, one place, or whole
  const near = x =>
      (x < 0.05
        ? [0, 0.05]
        : x < 0.095
          ? [0, 0.1]
          : x < 9.95
            ? [+x.toFixed(1) - 0.05, +x.toFixed(1) + 0.05]
            : [Math.round(x) - 0.5, Math.round(x) + 0.5]
      ).map(q => Math.round(q * U)),
    R = FI.map(s => {
      const C = fishChain(s),
        v = C.f(beg(C)),
        w = Math.floor(s.E ** (1 / 6) * U);
      return [Math.round(s.E * U), w - 2, w + 3, ...near(v[2]), ...near(v[3] - 100)];
    });
  out(
    'proofs/numbers/Fish.lean',
    `/- ${FI.length} kinds of fish. Length for its depth in billionths; the sixth root w of it, from below and from above; then the wake and the extra cost as printed (in %), each from lo to hi.
   The law: wake = 1.5 ÷ w⁹ + 7 ÷ w¹⁸, and cost = w² (1 + wake) = (w¹⁸ + 1.5 w⁹ + 7) ÷ w¹⁶, against ${cost(BEST).toFixed(9)}, the cost at ${BEST.toFixed(4)}. No shape costs 1% less than that: best_shape in Growing. -/
namespace Fish
structure Row where
  (f wLo wHi kLo kHi xLo xHi : Nat)
def U : Nat := 1000000000
def best : Nat := ${Math.round(cost(BEST) * U)}
/-- 2 (w¹⁸ + 1.5 w⁹ + 7) and 2 (1.5 w⁹ + 7), over U¹⁸ -/
def all (w : Nat) : Nat := 2 * w^18 + 3 * w^9 * U^9 + 14 * U^18
def pull (w : Nat) : Nat := 3 * w^9 * U^9 + 14 * U^18
def Row.ok (r : Row) : Bool :=
  decide (r.wLo^6 ≤ r.f * U^5) && decide (r.f * U^5 ≤ r.wHi^6)
  && decide (r.kLo * (2 * r.wLo^18) ≤ 100 * U * pull r.wLo) && decide (100 * U * pull r.wHi ≤ r.kHi * (2 * r.wHi^18))
  && decide ((100 * U + r.xLo) * best * (2 * r.wLo^16) * U ≤ 100 * U * all r.wHi + 2 * best * (2 * r.wLo^16) * U) && decide (100 * U * all r.wLo ≤ (100 * U + r.xHi) * (best + 1) * (2 * r.wHi^16) * U)
`,
    R,
    'Fish',
  );
}
{
  // a time is printed in the unit that fits it, with two places; a share with two, or whole
  const span = (x, u) => {
      const [n, e] = two(x / u);
      return [(n - e) * u, (n + e) * u].map(q => BigInt(Math.round(q * 1e18)));
    },
    unit = t => (t >= 5400 ? 3600 : t >= 90 ? 60 : t >= 0.995 ? 1 : t >= 0.995e-3 ? 1e-3 : 1e-6),
    R = SM.map(s => {
      const C = smallChain(s),
        v = C.f(beg(C)),
        [n, e] = pc(v[2]);
      return [
        Math.round(s.w * 1e15),
        s.g === 'germ' ? 4500 : 29,
        ...span(v[1], unit(v[1])),
        Math.round((n - e) * 1e12),
        Math.round((n + e) * 1e12),
      ];
    });
  out(
    'proofs/numbers/Small.lean',
    `/- ${SM.length} of the smallest lives. Width in millionths of a nanometre; its breath m in 1/3600 mol for each m³ and second; then the time to its middle as printed, from lo to hi in 10⁻¹⁸ s, and the share used on the way, from lo to hi in 10⁻¹² %.
   The law: time = w² ÷ (24 × 2 × 10⁻⁹), used = time × m ÷ 0.258. -/
namespace Small
structure Row where
  (w m tLo tHi uLo uHi : Nat)
/-- time × 48 × 10²¹ = w², and used % × 48 × 0.258 × 3600 × 10¹⁶ = w² m, in the units above -/
def Row.ok (r : Row) : Bool :=
  decide (r.tLo * 48000 ≤ r.w * r.w) && decide (r.w * r.w ≤ r.tHi * 48000)
  && decide (r.uLo * 445824000000 ≤ r.w * r.w * r.m) && decide (r.w * r.w * r.m ≤ r.uHi * 445824000000)
`,
    R,
    'Small',
  );
}
{
  // what each kilogram burns and how long its fat lasts are printed in the unit that fits, with two places; the size with two, or whole tens
  const E = 1e15,
    span = (x, u, k) => {
      const [n, e] = two(x / u);
      return [Math.ceil((n - e) * u * k - 1e-6), Math.floor((n + e) * u * k + 1e-6)].map(q => BigInt(q));
    },
    R = BU.map(s => {
      const C = burnChain(s),
        v = C.f(beg(C));
      return [
        BigInt(Math.round(s.M * E)),
        BigInt(Math.round(s.B * E)),
        s.warm ? 20 : 15,
        ...span(v[2], v[2] >= 0.995 ? 1 : v[2] >= 0.995e-3 ? 1e-3 : 1e-6, 1e9),
        ...span(v[3], v[3] >= 730 ? 365 : v[3] >= 1.95 ? 1 : 1 / 24, 1e9),
        ...span(v[5], 1, 1e9),
      ];
    });
  out(
    'proofs/numbers/Burn.lean',
    `/- ${BU.length} animals at rest. Weight and fire in 10⁻¹⁵ kg and W; the room it has, in degrees; then what each kilogram burns, how many days its fat lasts, and the size at which it is too hot, each as printed, from lo to hi in billionths.
   The law: each = fire ÷ weight; days = 0.1 × 39 000 000 × weight ÷ (fire × 86400); size³ = (room × 0.1 × 8)³ × weight² ÷ fire³. Everything is multiplied out, so nothing is rounded. -/
namespace Burn
structure Row where
  (M B room eLo eHi dLo dHi zLo zHi : Nat)
def U : Nat := 1000000000
def E : Nat := 1000000000000000
def Row.ok (r : Row) : Bool :=
  decide (r.eLo * r.M ≤ U * r.B) && decide (U * r.B ≤ r.eHi * r.M)
  && decide (r.dLo * r.B * 86400 ≤ U * 3900000 * r.M) && decide (U * 3900000 * r.M ≤ r.dHi * r.B * 86400)
  && decide (r.zLo^3 * r.B^3 * 1000 ≤ U^3 * (8 * r.room)^3 * r.M^2 * E) && decide (U^3 * (8 * r.room)^3 * r.M^2 * E ≤ r.zHi^3 * r.B^3 * 1000)
`,
    R,
    'Burn',
  );
}
{
  // each number in the unit it is printed in: two places, but whole thousandths of a second
  const span = (x, u, k, whole) => {
      const [n, e] = whole ? [Math.round(x / u), 0.5] : two(x / u);
      return [Math.ceil((n - e) * u * k - 1e-6), Math.floor((n + e) * u * k + 1e-6)].map(q => BigInt(q));
    },
    R = HB.map(s => {
      const C = beatChain(s),
        p = beg(C),
        v = C.f(p);
      return [
        BigInt(Math.round(s.M * 1e9)),
        BigInt(Math.round(s.f * 1e6)),
        BigInt(Math.round(p.sv * 1e6)),
        BigInt(Math.round(p.w * 1e9)),
        BigInt(Math.round(p.N)),
        ...span(v[2], v[2] >= 0.995 ? 1 : 1e-3, 1e9, v[2] < 0.995),
        ...span(v[3], v[3] >= 995 ? 1e3 : v[3] >= 0.995 ? 1 : 1e-3, 1e6),
        ...span(v[4], v[4] >= 0.0995 ? 1 : 1e-3, 1e9),
        ...span(v[5], v[5] >= 1.95 ? 1 : 1 / 12, 1e9),
      ];
    });
  out(
    'proofs/numbers/Beat.lean',
    `/- ${HB.length} hearts. Weight in millionths of a gram, beats a minute in millionths, blood for each kg in 10⁻⁶ mL, the fire of one kilogram in 10⁻⁹ W, beats in a long life; then the time between two beats, the blood of one, what it brings each kilogram, and the years of that life, each as printed, from lo to hi in billionths (the blood in millionths).
   The law: gap = 60 ÷ f; blood = share × weight; (each × f)⁴ × weight = (60 × fire)⁴, for a fire that grows as weight^¾; years = beats ÷ (f × 525 960). Everything is multiplied out, so nothing is rounded. -/
namespace Beat
structure Row where
  (M f b w N gLo gHi vLo vHi eLo eHi yLo yHi : Nat)
def U : Nat := 1000000000
def E : Nat := 1000000
def Row.ok (r : Row) : Bool :=
  decide (r.gLo * r.f ≤ 60 * U * E) && decide (60 * U * E ≤ r.gHi * r.f)
  && decide (r.vLo * U ≤ r.b * r.M) && decide (r.b * r.M ≤ r.vHi * U)
  && decide ((r.eLo * r.f)^4 * r.M ≤ (60 * r.w * E)^4 * U) && decide ((60 * r.w * E)^4 * U ≤ (r.eHi * r.f)^4 * r.M)
  && decide (r.yLo * r.f * 525960 ≤ r.N * U * E) && decide (r.N * U * E ≤ r.yHi * r.f * 525960)
`,
    R,
    'Beat',
  );
}
{
  const span = (x, u, whole) => {
      const [n, e] = whole ? [Math.round(x / u), 0.5] : two(x / u);
      return [Math.ceil((n - e) * u * 1e6 - 1e-6), Math.floor((n + e) * u * 1e6 + 1e-6)].map(q => BigInt(q));
    },
    unit = x => (x >= 995 ? 1e3 : x >= 0.995 ? 1 : 1e-3),
    J = Math.round(OX * AIR1 * 1e5),
    R = LU.map(s => {
      const C = breathChain(s),
        p = beg(C),
        v = C.f(p);
      return [
        BigInt(Math.round(s.M * 1e9)),
        BigInt(Math.round(s.f * 1e6)),
        BigInt(Math.round(p.v * 1e6)),
        BigInt(Math.round(p.h * 1e6)),
        BigInt(Math.round(p.w * 1e9)),
        ...span(v[2], unit(v[2])),
        ...span(v[3], unit(v[3])),
        ...span(v[4], 1),
        ...span(v[5], 1, v[5] >= 9.95),
      ];
    });
  out(
    'proofs/numbers/Breath.lean',
    `/- ${LU.length} chests. Weight in millionths of a gram, breaths a minute in millionths, air for each kg in 10⁻⁶ mL, the pulse and the fire of one kilogram in millionths and in 10⁻⁹ W; then the air of one breath, the air of one minute, the heartbeats in a breath, and how many in a hundred parts of the oxygen are kept, each as printed, from lo to hi in millionths.
   The law: breath = share × weight; minute = breath × f; (beats × f)⁴ × weight = pulse⁴; (kept × share × f × ${J} ÷ 10⁵)⁴ × weight = (6000 × fire)⁴, for a pulse that falls as weight^¼, a fire that grows as weight^¾, and ${J} ÷ 10⁵ J in the oxygen of each mL of air. Everything is multiplied out, so nothing is rounded. -/
namespace Breath
structure Row where
  (M f b p w aLo aHi mLo mHi hLo hHi kLo kHi : Nat)
def U : Nat := 1000000000
def E : Nat := 1000000
def Row.ok (r : Row) : Bool :=
  decide (r.aLo * U ≤ r.b * r.M) && decide (r.b * r.M ≤ r.aHi * U)
  && decide (r.mLo * U * E ≤ r.b * r.M * r.f) && decide (r.b * r.M * r.f ≤ r.mHi * U * E)
  && decide ((r.hLo * r.f)^4 * r.M ≤ (r.p * E)^4 * U) && decide ((r.p * E)^4 * U ≤ (r.hHi * r.f)^4 * r.M)
  && decide ((r.kLo * r.b * r.f * ${J})^4 * r.M ≤ (6000 * r.w * 100000 * U)^4 * U)
  && decide ((6000 * r.w * 100000 * U)^4 * U ≤ (r.kHi * r.b * r.f * ${J})^4 * r.M)
`,
    R,
    'Breath',
  );
}
{
  const span = (x, u, whole) => {
      const [n, e] = whole ? [Math.round(x / u), 0.5] : two(x / u);
      return [Math.ceil((n - e) * u * 1e6 - 1e-6), Math.floor((n + e) * u * 1e6 + 1e-6)].map(q => BigInt(q));
    },
    unit = x => (x >= 995 ? 1e3 : x >= 0.995 ? 1 : 1e-3),
    J = Math.round(OX * AIR1 * 1e5),
    A = Math.round(AIR1 * 10),
    R = OB.map(s => {
      const C = oneChain(s),
        p = beg(C),
        v = C.f(p);
      return [
        BigInt(Math.round(s.M * 1e9)),
        BigInt(Math.round(s.f * 1e6)),
        BigInt(Math.round(s.h * 1e6)),
        BigInt(Math.round(p.v * 1e6)),
        BigInt(Math.round(p.sv * 1e6)),
        BigInt(Math.round(p.w * 1e9)),
        BigInt(Math.round(holds(s) * 100)),
        ...span(v[1], unit(v[1])),
        ...span(v[2], 1, v[2] >= 9.95),
        ...span(v[3], unit(v[3])),
        ...span(v[4], v[4] >= 99.5 ? 60 : 1),
        ...span(v[5], 1),
      ];
    });
  out(
    'proofs/numbers/Body.lean',
    `/- ${OB.length} bodies. Weight in millionths of a gram, breaths and heartbeats a minute in millionths, air of a breath and blood of a beat for each kg in 10⁻⁶ mL, the fire of one kilogram in 10⁻⁹ W, and what a litre of blood can hold in hundredths of a mL; then, each as printed, from lo to hi in millionths: the oxygen of one minute (mL), how many in a hundred parts of the oxygen in the air are kept, the mL that a litre of blood gives up, the seconds of one breath, and how many times more could be brought.
   The law: (oxygen × ${AIR1})⁴ = (60 × fire)⁴ × weight³; (kept × air × breaths × ${J} ÷ 10⁵)⁴ × weight = (6000 × fire)⁴; (given × blood × beats × ${AIR1})⁴ × weight = (60000 × fire)⁴; time × breaths = 60; and what could be brought is the smaller of 100 ÷ kept and hold ÷ given. Everything is multiplied out, so nothing is rounded. -/
namespace Body
structure Row where
  (M f h a b w c oLo oHi kLo kHi gLo gHi tLo tHi sLo sHi : Nat)
def U : Nat := 1000000000
def E : Nat := 1000000
/-- the smaller of the two is at least s: both lungs and blood can bring s times what is used -/
def Row.can (r : Row) (s : Nat) : Bool :=
  decide ((s * 6000 * r.w * 100000 * U)^4 * U ≤ (100 * E * E * r.a * r.f * ${J})^4 * r.M)
  && decide ((s * 600000 * r.w * U * 100)^4 * U ≤ (r.c * E * E * r.b * r.h * ${A})^4 * r.M)
def Row.ok (r : Row) : Bool :=
  decide ((r.oLo * ${A} * U)^4 * U^3 ≤ (r.w * E * 600)^4 * r.M^3) && decide ((r.w * E * 600)^4 * r.M^3 ≤ (r.oHi * ${A} * U)^4 * U^3)
  && decide ((r.kLo * r.a * r.f * ${J})^4 * r.M ≤ (6000 * r.w * 100000 * U)^4 * U)
  && decide ((6000 * r.w * 100000 * U)^4 * U ≤ (r.kHi * r.a * r.f * ${J})^4 * r.M)
  && decide ((r.gLo * r.b * r.h * ${A})^4 * r.M ≤ (600000 * r.w * U)^4 * U)
  && decide ((600000 * r.w * U)^4 * U ≤ (r.gHi * r.b * r.h * ${A})^4 * r.M)
  && decide (r.tLo * r.f ≤ 60 * E * E) && decide (60 * E * E ≤ r.tHi * r.f)
  && r.can r.sLo && !r.can (r.sHi + 1)
`,
    R,
    'Body',
  );
}
{
  const span = (x, u) => {
      const [n, e] = two(x / u);
      return [Math.ceil((n - e) * u * 1e6 - 1e-6), Math.floor((n + e) * u * 1e6 + 1e-6)].map(q => BigInt(q));
    },
    unit = x => (x >= 995 ? 1e3 : x >= 0.995 ? 1 : 1e-3),
    A = Math.round(AIR1 * 10),
    G = Math.round(GRAM * 100),
    R = DV.map(s => {
      const C = diveChain(s),
        p = beg(C),
        v = C.f(p);
      return [
        BigInt(Math.round(s.M * 1e9)),
        BigInt(Math.round(p.hb * 10)),
        BigInt(Math.round(p.b * 10)),
        BigInt(Math.round(p.r * 1e6)),
        BigInt(Math.round(p.w * 1e9)),
        ...span(v[1], 1),
        ...span(v[2], unit(v[2])),
        ...span(v[3], unit(v[3])),
        ...span(v[4], v[4] < 0.995 ? 1 / 60 : 1),
      ];
    });
  out(
    'proofs/numbers/Dive.lean',
    `/- ${DV.length} divers. Weight in millionths of a gram, the red stuff of blood in tenths of a gram for each litre, blood in tenths of a mL for each kg, the oxygen in muscle and lungs in 10⁻⁶ mL for each kg, the fire of one kilogram in 10⁻⁹ W; then, each as printed, from lo to hi in millionths: what a litre of blood holds (mL), what all of it holds, what the whole body takes along, and the minutes that it lasts.
   The law: hold = red stuff × ${GRAM}; blood = hold × blood × weight; all = blood + rest × weight; (60 × fire × time)⁴ = (${AIR1} × all for each kg)⁴ × weight. Everything is multiplied out, so nothing is rounded. -/
namespace Dive
structure Row where
  (M h b r w hLo hHi bLo bHi aLo aHi tLo tHi : Nat)
def U : Nat := 1000000000
def E : Nat := 1000000
/-- the oxygen in blood for each kg, and in the whole body, in 10⁻⁷ mL and in 10⁻⁷ mL -/
def Row.blood (r : Row) : Nat := r.h * r.b * ${G}
def Row.all (r : Row) : Nat := r.blood + r.r * 10
def Row.ok (r : Row) : Bool :=
  decide (r.hLo * 1000 ≤ r.h * ${G} * E) && decide (r.h * ${G} * E ≤ r.hHi * 1000)
  && decide (r.bLo * U * 10 ≤ r.blood * r.M) && decide (r.blood * r.M ≤ r.bHi * U * 10)
  && decide (r.aLo * U * 10 ≤ r.all * r.M) && decide (r.all * r.M ≤ r.aHi * U * 10)
  && decide ((r.tLo * 60 * r.w * 100)^4 * U ≤ (${A} * r.all * U)^4 * r.M)
  && decide ((${A} * r.all * U)^4 * r.M ≤ (r.tHi * 60 * r.w * 100)^4 * U)
`,
    R,
    'Dive',
  );
}
{
  // each as the page prints it: two digits
  const span = (x, u) => {
      const [n, e] = two(x / u);
      return [Math.ceil((n - e) * u * 1e6 - 1e-6), Math.floor((n + e) * u * 1e6 + 1e-6)].map(q => BigInt(q));
    },
    // a brain that was weighed can lie exactly between two printed numbers, so its span gets a millionth to spare
    wide = ([a, b]) => [a - a / 1000000n - 1n, b + b / 1000000n + 1n],
    three = x => {
      const n = +x.toPrecision(3),
        e = 0.5 * 10 ** (Math.floor(Math.log10(x) + 1e-12) - 2);
      return [Math.ceil((n - e) * 1e6 - 1e-6), Math.floor((n + e) * 1e6 + 1e-6)].map(q => BigInt(q));
    },
    R = SL.map(s => {
      const C = sleepChain(s),
        p = beg(C),
        v = C.f(p);
      return [
        BigInt(Math.round(s.M * 1e9)),
        BigInt(Math.round(p.q * 1e6)),
        BigInt(Math.round(s.h * 100)),
        BigInt(Math.round(s.y * 10)),
        ...wide(span(v[1], v[1] >= 995 ? 1e3 : v[1] >= 0.995 ? 1 : 1e-3)),
        ...span(v[2], v[2] >= 99.5 ? 60 : 1),
        ...three(v[3]),
        ...(s.y ? span(v[4], v[4] >= 1.95 ? 1 : 1 / 12) : [0n, 0n]),
      ];
    });
  out(
    'proofs/numbers/Sleep.lean',
    `/- ${SL.length} sleepers. Weight in millionths of a gram, the brain of one kilogram in millionths of a gram, the hours slept in a day in hundredths, as they were measured, and the longest life in tenths of a year (0 where nobody knows it); then, each as printed, from lo to hi in millionths: its brain (g), the minutes of sleep that an hour awake costs, the hours slept in a day, and the years slept in its longest life. The span of a brain has a millionth to spare.
   The law: brain⁴ = one⁴ × weight³; cost × (24 − hours) = 60 × hours; slept × 24 = life × hours. Everything is multiplied out, so nothing is rounded. -/
namespace Sleep
structure Row where
  (M q h y gLo gHi cLo cHi hLo hHi lLo lHi : Nat)
def U : Nat := 1000000000
def E : Nat := 1000000
def Row.ok (r : Row) : Bool :=
  decide (r.gLo^4 * U^3 ≤ r.q^4 * r.M^3) && decide (r.q^4 * r.M^3 ≤ r.gHi^4 * U^3)
  && decide (0 < r.h) && decide (r.h < 2400)
  && decide (r.cLo * (2400 - r.h) ≤ 60 * r.h * E) && decide (60 * r.h * E ≤ r.cHi * (2400 - r.h))
  && decide (r.hLo ≤ r.h * 10000) && decide (r.h * 10000 ≤ r.hHi)
  && decide (r.lLo * 24000 ≤ r.y * r.h * E) && decide (r.y * r.h * E ≤ r.lHi * 24000)
`,
    R,
    'Sleep',
  );
}
{
  // only whole numbers go to Lean: lengths in tenths of a µm or finer, and the sharpness in thousandths of a pair, as they were measured
  const span = (x, u, k) => {
      const [n, e] = two(x / u);
      return [Math.ceil((n - e) * u * k - 1e-6), Math.floor((n + e) * u * k + 1e-6)].map(q => BigInt(q));
    },
    R = EY.map(s => {
      const C = eyeChain(s),
        v = C.f(beg(C)),
        // the angle as printed: whole degrees, or one part of so many
        [aLo, aHi] =
          v[2] >= 0.0995
            ? span(v[2], 1, 1e9)
            : (([n, e]) => [BigInt(Math.floor(1e9 / (n + e))), BigInt(Math.ceil(1e9 / (n - e)))])(two(1 / v[2])),
        wide = (a, b) => [a - 1n, b + 1n],
        pairs =
          v[3] >= 99.5
            ? [BigInt(Math.round((Math.round(v[3]) - 0.5) * 1e6)), BigInt(Math.round((Math.round(v[3]) + 0.5) * 1e6))]
            : span(v[3], 1, 1e6);
      // the first law: how deep the eye is, as a share of its length; or how wide its lenses must at least be
      const first = s.many
        ? [BigInt(Math.round(s.D * 10)), 0n, ...span(v[1], 1, 1e3)]
        : [
            BigInt(Math.round(s.A * 1000)),
            BigInt(Math.round((s.f / s.A) * 1000)),
            ...(v[1] >= 99.5
              ? span(v[1], 10, 1e7)
              : (([n, e]) => [BigInt(Math.round((n - e) * 1e6)), BigInt(Math.round((n + e) * 1e6))])([
                  +v[1].toPrecision(3),
                  0.5 * 10 ** (Math.floor(Math.log10(v[1]) + 1e-12) - 2),
                ])),
          ];
      return s.many
        ? [1n, ...first, BigInt(Math.round(s.a * 1000)), ...wide(aLo, aHi), ...pairs, ...span(v[4], v[4] >= 9.95 ? 10 : 1, 1e9)]
        : [0n, ...first, BigInt(Math.round(s.v * 1000)), ...wide(aLo, aHi), ...pairs, ...span(v[4], v[4] >= 9.95 ? 10 : 1, 1e9)];
    });
  out(
    'proofs/numbers/Eyes.lean',
    `/- ${EY.length} eyes. many: 1 for an eye of many lenses. w: the length of the eye in µm, or the width of one lens in tenths of a µm. h: the depth for that length, in thousandths (a guess).
   dLo to dHi: the depth, or the narrowest lens that light allows, as printed, in nm. m: how sharp it is, in thousandths: the angle from one lens to the next (degrees), or else the pairs
   of stripes that it tells apart in a degree. Then, each as printed, from lo to hi: the angle of one grain in billionths of a degree (its span has one billionth to spare),
   the pairs in a degree in millionths, and the finest stripe at 2 metres in millionths of a µm.
   The laws: depth = share × length; lens² = ¼ µm × radius, where radius = lens ÷ angle; angle × 2 × pairs = 1; stripe = 2 m × angle × π ÷ 180. For π stand two fractions, one below it and one above. Everything is multiplied out, so nothing is rounded. -/
namespace Eyes
structure Row where
  (many w h dLo dHi m aLo aHi pLo pHi sLo sHi : Nat)
-- 333 ÷ 106 < π < 355 ÷ 113
def Row.ok (r : Row) : Bool :=
  if r.many = 1 then
    decide (r.dLo * r.dLo * r.m * 355 ≤ 4500000000 * r.w * 113) && decide (4500000000 * r.w * 106 ≤ r.dHi * r.dHi * r.m * 333)
    && decide (r.aLo ≤ r.m * 1000000) && decide (r.m * 1000000 ≤ r.aHi)
    && decide (r.pLo * 2 * r.m ≤ 1000000000) && decide (1000000000 ≤ r.pHi * 2 * r.m)
    && decide (r.sLo * 180000 * 113 ≤ 2000 * 1000000000 * r.m * 355) && decide (2000 * 1000000000 * r.m * 333 ≤ r.sHi * 180000 * 106)
  else
    decide (0 < r.m) && decide (r.dLo ≤ r.w * r.h) && decide (r.w * r.h ≤ r.dHi)
    && decide (r.aLo * 2 * r.m ≤ 1000000000000) && decide (1000000000000 ≤ r.aHi * 2 * r.m)
    && decide (r.pLo ≤ r.m * 1000) && decide (r.m * 1000 ≤ r.pHi)
    && decide (r.sLo * 180 * 2 * r.m * 113 ≤ 2000 * 1000000000 * 1000 * 355) && decide (2000 * 1000000000 * 1000 * 333 ≤ r.sHi * 180 * 2 * r.m * 106)
`,
    R,
    'Eyes',
  );
}
{
  // whole numbers again: the way in µm is the delay in µs times the metres in a second
  const span = (x, digits, k) => {
      const e = 0.5 * 10 ** (Math.floor(Math.log10(x) + 1e-12) - digits + 1),
        n = +x.toPrecision(digits);
      return [Math.ceil((n - e) * k - 1e-6), Math.floor((n + e) * k + 1e-6)].map(q => BigInt(q));
    },
    R = EA.map(s => {
      const C = earChain(s),
        v = C.f(beg(C));
      return [
        BigInt(s.dig),
        BigInt(Math.round(s.t * s.c0)),
        BigInt(s.c0),
        BigInt(Math.round(s.f * 1e3)),
        ...span(v[1], 3, 1e3),
        ...span(v[2], 3, 1e6),
        ...span(v[3], 2, 1e9),
        ...(v[4] >= 9.95 ? [Math.round(v[4]) - 0.5, Math.round(v[4]) + 0.5].map(q => BigInt(Math.round(q * 1e6))) : span(v[4], 2, 1e6)),
      ];
    });
  out(
    'proofs/numbers/Ears.lean',
    `/- ${EA.length} mammals that were asked which tones they hear. dig: 1 for the three that live in tunnels. d: the way from ear to ear in µm. c: how many metres sound goes in a second.
   f: the highest tone in Hz. Then, each as printed, from lo to hi: the delay in thousandths of a µs, the tone that just fits in thousandths of a Hz, the shortest wave in nm,
   and how many of them fit, in millionths.
   The laws: delay = way ÷ speed; tone = speed ÷ way; wave = speed ÷ tone; waves = way ÷ wave. And each of those above ground, or in the sea, fits three waves or more, while the three in tunnels fit less than one.
   Everything is multiplied out, so nothing is rounded. -/
namespace Ears
structure Row where
  (dig d c f tLo tHi oLo oHi wLo wHi nLo nHi : Nat)
def Row.ok (r : Row) : Bool :=
  decide (r.tLo * r.c ≤ r.d * 1000) && decide (r.d * 1000 ≤ r.tHi * r.c)
  && decide (r.oLo * r.d ≤ r.c * 1000000000) && decide (r.c * 1000000000 ≤ r.oHi * r.d)
  && decide (r.wLo * r.f ≤ r.c * 1000000000) && decide (r.c * 1000000000 ≤ r.wHi * r.f)
  && decide (r.nLo * r.c ≤ r.d * r.f) && decide (r.d * r.f ≤ r.nHi * r.c)
  && (if r.dig = 1 then decide (r.d * r.f < r.c * 1000000) else decide (3 * r.c * 1000000 ≤ r.d * r.f))
`,
    R,
    'Ears',
  );
}
{
  // each as printed, two digits, from lo to hi
  const span = (x, k) => {
      const e = 0.5 * 10 ** (Math.floor(Math.log10(x) + 1e-12) - 1),
        n = +x.toPrecision(2);
      return [Math.ceil((n - e) * k - 1e-6), Math.floor((n + e) * k + 1e-6)].map(q => BigInt(q));
    },
    R = NO.map(s => {
      const C = smellChain(s),
        v = C.f(beg(C));
      return [BigInt(s.K), ...span(v[1], 1), ...span(v[2], 1e6), ...span(v[3], 1e3), ...span(v[4], 1e6)];
    });
  out(
    'proofs/numbers/Noses.lean',
    `/- ${NO.length} mammals that were asked how faint a scent they still smell. K: molecules of butanoic acid in a cubic centimetre. The drop gives off a millionth of a gram in a second,
   a mole of the acid weighs 88.11 grams and holds 6.02214 × 10²³ molecules, and the wind blows at 3 metres in a second.
   Then, each as printed, from lo to hi: the molecules in a metre of wind, the area in mm², the distance in mm, the time in thousandths of a ms.
   The laws: in a metre = given off ÷ wind; area = in a metre ÷ needed; π × 0.0048 × distance² = area; time = distance ÷ wind.
   Everything is multiplied out, so nothing is rounded. 333 ÷ 106 < π < 355 ÷ 113 -/
namespace Noses
structure Row where
  (K mLo mHi aLo aHi xLo xHi tLo tHi : Nat)
-- given off × 88.11 g × 100: 6.02214 × 10¹⁷ × 100
def G : Nat := 60221400000000000000
def Row.ok (r : Row) : Bool :=
  decide (r.mLo * 8811 * 3 ≤ G) && decide (G ≤ r.mHi * 8811 * 3)
  && decide (r.aLo * 8811 * 3 * r.K ≤ G) && decide (G ≤ r.aHi * 8811 * 3 * r.K)
  && decide (48 * 355 * (r.xLo * r.xLo) * 8811 * 3 * r.K ≤ 10000 * 113 * G) && decide (10000 * 106 * G ≤ 48 * 333 * (r.xHi * r.xHi) * 8811 * 3 * r.K)
  && decide (48 * 355 * (3 * r.tLo * (3 * r.tLo)) * 8811 * 3 * r.K ≤ 10000 * 113 * G * 1000000) && decide (10000 * 106 * G * 1000000 ≤ 48 * 333 * (3 * r.tHi * (3 * r.tHi)) * 8811 * 3 * r.K)
`,
    R,
    'Noses',
  );
}
{
  const span = (x, k) => {
      const e = 0.5 * 10 ** (Math.floor(Math.log10(x) + 1e-12) - 1),
        n = +x.toPrecision(2);
      return [Math.ceil((n - e) * k - 1e-6), Math.floor((n + e) * k + 1e-6)].map(q => BigInt(q));
    },
    R = WA.map(s => {
      const C = walkChain(s),
        v = C.f(beg(C));
      return [
        Math.round(s.its.share * 100),
        Math.round(s.L * 1e3),
        Math.round(s.T * 1e3),
        Math.round(s.d * 1e3),
        ...[2, 3, 4, 1].flatMap(i => span(v[i], 1e6)),
      ];
    });
  out(
    'proofs/numbers/Walks.lean',
    `/- ${WA.length} walkers, mammals and birds. S: its leg swings like a weight on a string this many hundredths of its length; L: the leg in mm; T: one stride in ms; d: how much of it a foot is on the ground, in thousandths.
   Then, each as printed, from lo to hi: half a free swing, the time in the air and the stride, in millionths of a second, and the fastest walk in millionths of a metre a second.
   The laws: half a swing = π √(S L ÷ 100 g); in the air = T (1 − d); stride = in the air ÷ (1 − d); fastest² = g L; g is 9.80665 m/s².
   Everything is multiplied out, so nothing is rounded. 333 ÷ 106 < π < 355 ÷ 113 -/
namespace Walks
structure Row where
  (S L T d fLo fHi aLo aHi sLo sHi vLo vHi : Nat)
def Row.ok (r : Row) : Bool :=
  decide (r.fLo * r.fLo * 980665 * (106 * 106) ≤ r.S * r.L * 1000000000000 * (333 * 333))
  && decide (r.S * r.L * 1000000000000 * (355 * 355) ≤ r.fHi * r.fHi * 980665 * (113 * 113))
  && decide (r.aLo ≤ r.T * (1000 - r.d)) && decide (r.T * (1000 - r.d) ≤ r.aHi)
  && decide (r.sLo * (1000 - r.d) ≤ 1000 * (r.T * (1000 - r.d))) && decide (1000 * (r.T * (1000 - r.d)) ≤ r.sHi * (1000 - r.d))
  && decide (r.vLo * r.vLo ≤ 980665 * r.L * 10000) && decide (980665 * r.L * 10000 ≤ r.vHi * r.vHi) && decide (r.d < 1000)
`,
    R,
    'Walks',
  );
}
console.log(
  'numbers',
  NO.length,
  WA.length,
  EA.length,
  EY.length,
  SL.length,
  DV.length,
  OB.length,
  LU.length,
  HB.length,
  SP.length,
  AN.length,
  BD.length,
  FI.length,
  SM.length,
  BU.length,
);
