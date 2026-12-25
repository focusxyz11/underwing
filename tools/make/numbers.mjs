// every starting number on the pages of trees, animals and birds, written out for Lean to work out again
import fs from 'node:fs';
import { SP, treeChain } from '../../src/laws/trees.js';
import { AN, boneChain } from '../../src/laws/bones.js';
import { BD, birdChain } from '../../src/laws/birds.js';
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
console.log('numbers', SP.length, AN.length, BD.length);
