/-  Sums that are written once, here, and nowhere else.
    Lean proves what such a sum does, for every value, and then prints the same sum as the page runs it: src/data/sums.js.
    `npm run prove` stops when that file and this one differ. `sh proofs/check.sh write` writes it again.
    What is still trusted: E.js below, which turns a sum into the page's code, the browser's own square root,
    and the rounding of the computer that runs it. -/
namespace Sums
open Lean.Grind
attribute [local instance] Semiring.natCast
set_option linter.unusedSectionVars false

/-- a sum: handles by name, fixed numbers, and how they are put together. `as` gives a step its name -/
inductive E where
  | v (handle : String)
  | pi
  | n (top bottom : Nat)
  | as (name : String) (e : E)
  | mul (a b : E) | div (a b : E) | sub (a b : E) | add (a b : E)
  | root (a : E) | larger (a b : E)
instance : Mul E := ⟨.mul⟩
instance : Div E := ⟨.div⟩
instance : Sub E := ⟨.sub⟩
instance : Add E := ⟨.add⟩

/- K is any kind of number that can be added, multiplied, divided and put in order by the usual rules: fractions are, and so are the real numbers -/
variable {K : Type} [Field K] [LE K] [LT K] [Std.LawfulOrderLT K] [Std.IsLinearOrder K] [OrderedRing K] [DecidableLE K]

/-- where the handles stand. What is proved holds for any number in the place of π, and for any `root` that is a root where the law says so -/
structure At (K : Type) where
  p : String → K
  pi : K
  root : K → K
/-- the same, with one handle pulled to x -/
def At.pull (q : At K) (h : String) (x : K) : At K := { q with p := fun k => if k = h then x else q.p k }
/-- at x, root gives the number that is not below 0 and whose square is x -/
def At.roots (q : At K) (x : K) : Prop := 0 ≤ q.root x ∧ q.root x * q.root x = x

/-- what a sum is worth, exactly -/
def E.at (q : At K) : E → K
  | .v h => q.p h | .pi => q.pi | .n a b => (a : K) / (b : K) | .as _ e => e.at q
  | .mul a b => a.at q * b.at q | .div a b => a.at q / b.at q | .sub a b => a.at q - b.at q | .add a b => a.at q + b.at q
  | .root a => q.root (a.at q) | .larger a b => if a.at q ≤ b.at q then b.at q else a.at q
theorem mul_at (a b : E) (q : At K) : (a * b).at q = a.at q * b.at q := rfl
theorem div_at (a b : E) (q : At K) : (a / b).at q = a.at q / b.at q := rfl
theorem sub_at (a b : E) (q : At K) : (a - b).at q = a.at q - b.at q := rfl

/-- the same sum as the page runs it -/
def E.js : E → String
  | .v h => "p." ++ h | .pi => "Math.PI" | .n a 1 => toString a | .n a b => s!"({a} / {b})" | .as s _ => s
  | .mul a b => s!"({a.js} * {b.js})" | .div a b => s!"({a.js} / {b.js})" | .sub a b => s!"({a.js} - {b.js})" | .add a b => s!"({a.js} + {b.js})"
  | .root a => s!"Math.sqrt({a.js})" | .larger a b => s!"Math.max({a.js}, {b.js})"
/-- its steps one below the other, and the numbers that the page prints -/
def page (name : String) (steps show_ : List E) : String :=
  let line : E → String | .as s e => s!"  const {s} = {e.js};\n" | _ => ""
  s!"export const {name} = p => \{\n{String.join (steps.map line)}  return [{", ".intercalate (show_.map E.js)}];\n};"

theorem most_div {a b c : K} (hb : 0 < b) : a ≤ c / b ↔ a * b ≤ c := by
  have e : c / b * b = c := by grind
  constructor
  · intro h; have := OrderedRing.mul_le_mul_of_nonneg_right h (Std.le_of_lt hb); grind
  · intro h; refine Std.not_lt.mp fun g => ?_; have := OrderedRing.mul_lt_mul_of_pos_right g hb; grind

/-- two numbers from 0 up with the same square are the same number -/
theorem same_square {a b : K} (ha : 0 ≤ a) (hb : 0 ≤ b) (h : a * a = b * b) : a = b := by
  rcases Std.lt_trichotomy a b with g | g | g
  · have := OrderedRing.mul_le_mul_of_nonneg_left (Std.le_of_lt g) ha
    have := OrderedRing.mul_lt_mul_of_pos_right g (Std.lt_of_le_of_lt ha g); grind
  · exact g
  · have := OrderedRing.mul_le_mul_of_nonneg_left (Std.le_of_lt g) hb
    have := OrderedRing.mul_lt_mul_of_pos_right g (Std.lt_of_le_of_lt hb g); grind

/-- what stands under the root grows c times c times: the root grows c times -/
theorem root_grows (q : At K) {x y c : K} (hx : q.roots x) (hy : q.roots y) (hc : 0 ≤ c) (h : y = c * c * x) : q.root y = c * q.root x :=
  same_square hy.1 (OrderedRing.mul_nonneg hc hx.1) (by have := hx.2; have := hy.2; grind)

/-! ## The weight to the power ¼: its root, taken twice. Three of these multiplied are the power ¾. M: weight in kg -/
/-- at x, root can be taken twice: that gives the number whose fourth power is x -/
def At.quarters (q : At K) (x : K) : Prop := q.roots x ∧ q.roots (q.root x)
def quarter : E := .as "quarter" (.root (.root (.v "M")))
def threeQuarters : E := quarter * quarter * quarter

theorem quarter_pos (q : At K) (hM : 0 < q.p "M") (h : q.quarters (q.p "M")) : 0 < quarter.at q := by
  have z : 0 ≤ quarter.at q := h.2.1
  refine Std.lt_of_le_of_ne z fun e => ?_
  have a : quarter.at q * quarter.at q = q.root (q.p "M") := h.2.2
  have b := h.1.2
  rw [← a, ← e] at b; grind
/-- four quarters multiplied make the whole weight -/
theorem four_quarters (q : At K) (h : q.quarters (q.p "M")) : quarter.at q * (quarter.at q * quarter.at q * quarter.at q) = q.p "M" := by
  have a : quarter.at q * quarter.at q = q.root (q.p "M") := h.2.2
  have b := h.1.2
  rw [← a] at b; grind
/-- an animal z × z × z × z times as heavy -/
def At.heavier (q : At K) (z : K) : At K := q.pull "M" (z * z * (z * z) * q.p "M")
/-- its quarter is exactly z times as large: for sixteen times the weight, twice -/
theorem quarter_grows (q : At K) (z : K) (hz : 0 < z) (h : q.quarters (q.p "M")) (h' : q.quarters (z * z * (z * z) * q.p "M")) :
    quarter.at (q.heavier z) = z * quarter.at q :=
  have hz := Std.le_of_lt hz
  root_grows q h.2 h'.2 hz (root_grows q h.1 h'.1 (OrderedRing.mul_nonneg hz hz) rfl)

/-! ## A leg bone that carries its share. Ms: weight, lg: legs that share, Dw: bone width, kv: hollow inside, st: strength of bone -/
namespace Bone
def D : E := .v "Dw"
def hole : E := .v "kv"
def force : E := .as "force" (.v "Ms" * .n 981 100 / .v "lg")
def press : E := .as "press" (force / (.pi / .n 4 1 * D * D * (.n 1 1 - hole * hole)))
def ratio : E := .as "ratio" (press / .v "st")
def share : E := ratio * .n 100 1
def falls : E := .n 1 1 / ratio

/-- however many legs, their shares add up to the whole weight -/
theorem shares_add_up (q : At K) (h : q.p "lg" ≠ 0) : q.p "lg" * force.at q = q.p "Ms" * (981 / 100) := by
  simp only [force, div_at, E.at]; grind

/-- the load rests on the whole round of the bone without the round hole in it, and on nothing else -/
theorem ring_carries (q : At K) (h : q.pi / 4 * (q.p "Dw" * q.p "Dw") - q.pi / 4 * ((q.p "kv" * q.p "Dw") * (q.p "kv" * q.p "Dw")) ≠ 0) :
    press.at q * (q.pi / 4 * (q.p "Dw" * q.p "Dw") - q.pi / 4 * ((q.p "kv" * q.p "Dw") * (q.p "kv" * q.p "Dw"))) = force.at q := by
  simp only [press, D, hole, div_at, sub_at, E.at] at *; grind

/-- a bone twice as wide presses each bit of itself exactly a quarter as hard -/
theorem twice_as_wide (q : At K) : press.at (q.pull "Dw" (2 * q.p "Dw")) = press.at q / 4 := by
  simp only [press, force, D, hole, div_at, sub_at, E.at, At.pull, String.reduceEq, ite_true, ite_false]; grind

/-- it holds exactly when the share, in hundredths, is no more than the whole -/
theorem holds_when (q : At K) (hs : 0 < q.p "st") : share.at q ≤ 100 ↔ press.at q ≤ q.p "st" := by
  have e : press.at q / q.p "st" * q.p "st" = press.at q := by grind
  have s : share.at q = press.at q / q.p "st" * 100 := by
    simp only [share, ratio, mul_at, div_at, E.at]; grind
  rw [s]; constructor
  · intro h; have := OrderedRing.mul_le_mul_of_nonneg_right h (Std.le_of_lt hs); grind
  · intro h; refine Std.not_lt.mp fun g => ?_; have := OrderedRing.mul_lt_mul_of_pos_right g hs; grind

/-- a copy z times bigger weighs z³ times more on bones z times wider: each bit is pressed z times harder -/
theorem bone_grows (q : At K) (z : K) (hz : z ≠ 0) :
    press.at ((q.pull "Dw" (z * q.p "Dw")).pull "Ms" (z*z*z * q.p "Ms")) = z * press.at q := by
  simp only [press, force, D, hole, div_at, sub_at, E.at, At.pull, String.reduceEq, ite_true, ite_false]; grind

/-- so it stands up to `falls` times its size, and not one bit further -/
theorem crushed_at (q : At K) (z : K) (hz : 0 < z) (hs : 0 < q.p "st") (hp : 0 < press.at q) :
    press.at ((q.pull "Dw" (z * q.p "Dw")).pull "Ms" (z*z*z * q.p "Ms")) ≤ q.p "st" ↔ z ≤ falls.at q := by
  have e : falls.at q = q.p "st" / press.at q := by simp only [falls, ratio, div_at, E.at]; grind
  rw [bone_grows q z (by grind), e]; exact (most_div hp).symm
end Bone

/-! ## How high an animal hears. d: the way from ear to ear in metres, c: metres that sound goes in a second, f: the highest tone it hears in kHz -/
namespace Ear
def delay : E := .as "delay" (.v "d" / .v "c")
def micros : E := delay * .n 1000000 1
def fits : E := .n 1 1000 / delay
def wave : E := .v "c" / (.v "f" * .n 1000 1)
def waves : E := .v "d" * .v "f" * .n 1000 1 / .v "c"

/-- in the delay, given in millionths of a second, sound goes exactly the way from ear to ear -/
theorem sound_gets_there (q : At K) (hc : q.p "c" ≠ 0) : q.p "c" * (micros.at q / 1000000) = q.p "d" := by
  simp only [micros, delay, div_at, E.at]; grind

/-- at the tone that fits, one wave is exactly as long as the way from ear to ear -/
theorem one_wave_fits (q : At K) (hd : q.p "d" ≠ 0) (hc : q.p "c" ≠ 0) :
    wave.at (q.pull "f" (fits.at q)) = q.p "d" ∧ waves.at (q.pull "f" (fits.at q)) = 1 := by
  simp only [waves, wave, fits, delay, div_at, E.at, At.pull, String.reduceEq, ite_true, ite_false]; constructor <;> grind

/-- f thousand waves of this length, one behind the other, are as long as the way that sound goes in a second -/
theorem waves_in_a_second (q : At K) (hf : q.p "f" ≠ 0) : q.p "f" * 1000 * wave.at q = q.p "c" := by
  simp only [wave, div_at, E.at]; grind

/-- as many waves as are counted, one behind the other, reach exactly from ear to ear -/
theorem waves_fill_the_way (q : At K) (hc : q.p "c" ≠ 0) (hf : q.p "f" ≠ 0) : waves.at q * wave.at q = q.p "d" := by
  simp only [waves, wave, div_at, E.at]; grind

/-- round half the head fit as many waves, if the tone is exactly twice as high -/
theorem half_the_head (q : At K) : waves.at ((q.pull "d" (q.p "d" / 2)).pull "f" (2 * q.p "f")) = waves.at q := by
  simp only [waves, div_at, E.at, At.pull, String.reduceEq, ite_true, ite_false]; grind
end Ear

/-! ## How sharply an eye with one lens sees. A: its length in mm, q: how much of that is depth, g: the width of a grain in µm, x: how far away it looks, in metres -/
namespace Eye
def degree : E := .pi / .n 180 1
def depth : E := .as "depth" (.v "q" * .v "A")
def angle : E := .as "angle" (.v "g" / .n 1000 1 / depth / degree)
def pairs : E := .n 1 1 / (.n 2 1 * angle)
def stripe : E := .v "x" * .n 1000 1 * angle * degree

/-- the depth is that share of the length, and nothing else -/
theorem share_of_the_length (q : At K) (hA : q.p "A" ≠ 0) : depth.at q / q.p "A" = q.p "q" := by
  simp only [depth, E.at]; grind

/-- the grain is the same part of a whole circle round the lens, as deep as the eye, as its angle is of 360 degrees -/
theorem grain_on_the_circle (q : At K) (hd : depth.at q ≠ 0) (hp : q.pi ≠ 0) :
    angle.at q / 360 * (2 * q.pi * depth.at q) = q.p "g" / 1000 := by
  have e : angle.at q = q.p "g" / 1000 / depth.at q / (q.pi / 180) := by simp only [angle, degree, div_at, E.at]; grind
  rw [e]; generalize depth.at q = D at *; grind

/-- two grains for each pair of stripes: that many pairs fill exactly one degree -/
theorem two_grains_a_pair (q : At K) (ha : angle.at q ≠ 0) : pairs.at q * (2 * angle.at q) = 1 := by
  have e : pairs.at q = 1 / (2 * angle.at q) := by simp only [pairs, div_at, E.at]; grind
  rw [e]; generalize angle.at q = a at *; grind

/-- the finest stripe is to its distance what the grain is to the depth of the eye: the picture in the eye is the world made small.
    Stripe and depth are in mm; the grain in thousandths of that, the distance in thousands -/
theorem picture_is_the_world (q : At K) (hd : depth.at q ≠ 0) (hp : q.pi ≠ 0) :
    stripe.at q * depth.at q = q.p "x" * 1000 * (q.p "g" / 1000) := by
  have e : stripe.at q = q.p "x" * 1000 * (q.p "g" / 1000 / depth.at q / (q.pi / 180)) * (q.pi / 180) := by
    simp only [stripe, angle, degree, div_at, E.at]; grind
  rw [e]; generalize depth.at q = D at *; grind

/-- an eye z times as long, built alike and with the same grains, tells apart exactly z times as many pairs -/
theorem longer_eye_sharper (q : At K) (z : K) (hz : z ≠ 0) : pairs.at (q.pull "A" (z * q.p "A")) = z * pairs.at q := by
  simp only [pairs, angle, depth, degree, div_at, E.at, At.pull, String.reduceEq, ite_true, ite_false]; grind

/-- with grains just as much wider, it gains nothing -/
theorem wider_grains_undo_it (q : At K) (z : K) (hz : z ≠ 0) :
    pairs.at ((q.pull "A" (z * q.p "A")).pull "g" (z * q.p "g")) = pairs.at q := by
  simp only [pairs, angle, depth, degree, div_at, E.at, At.pull, String.reduceEq, ite_true, ite_false]; grind
end Eye

/-! ## How sharply an eye of many lenses sees. A: the radius of the ball in mm, D: the width of a lens in µm, x: how far away it looks, in metres.
    Half a wave of green light is a quarter of a µm -/
namespace Fly
def degree : E := .pi / .n 180 1
def halfWave : E := .n 1 4
def finest : E := .root (halfWave * .v "A" * .n 1000 1)
def step : E := .v "D" / .n 1000 1 / .v "A"
def blur : E := halfWave / .v "D"
def angle : E := .as "angle" (.larger step blur / degree)
def pairs : E := .n 1 1 / (.n 2 1 * angle)
def stripe : E := .v "x" * .n 1000 1 * angle * degree

/-- the lens that light allows: its square is half a wave times the radius, both in µm -/
theorem lens_squared (q : At K) (hr : q.roots (1 / 4 * (q.p "A" * 1000))) :
    finest.at q * finest.at q = 1 / 4 * (q.p "A" * 1000) := by
  have e : finest.at q = q.root (1 / 4 * (q.p "A" * 1000)) := by
    simp only [finest, halfWave, E.at]; congr 1; grind
  rw [e]; exact hr.2

/-- four times the radius goes with a lens exactly twice as wide -/
theorem four_times_the_radius (q : At K) (h1 : q.roots (1 / 4 * (q.p "A" * 1000))) (h4 : q.roots (1 / 4 * (4 * q.p "A" * 1000))) :
    finest.at (q.pull "A" (4 * q.p "A")) = 2 * finest.at q := by
  have e : finest.at q = q.root (1 / 4 * (q.p "A" * 1000)) := by
    simp only [finest, halfWave, E.at]; congr 1; grind
  have f : finest.at (q.pull "A" (4 * q.p "A")) = q.root (1 / 4 * (4 * q.p "A" * 1000)) := by
    simp only [finest, halfWave, E.at, At.pull, ite_true]; congr 1; grind
  rw [e, f]; obtain ⟨a1, b1⟩ := h1; obtain ⟨a4, b4⟩ := h4
  exact same_square a4 (by grind) (by grind)
/-- what the eye's angle is, without the degrees: the step from lens to lens or the blur of one lens, whichever is larger -/
theorem angle_at (q : At K) : angle.at q = (if q.p "D" / 1000 / q.p "A" ≤ 1 / 4 / q.p "D" then 1 / 4 / q.p "D" else q.p "D" / 1000 / q.p "A") / (q.pi / 180) := by
  have a : step.at q = q.p "D" / 1000 / q.p "A" := by simp only [step, div_at, E.at]; grind
  have b : blur.at q = 1 / 4 / q.p "D" := by simp only [blur, halfWave, div_at, E.at]; grind
  have c : degree.at q = q.pi / 180 := by simp only [degree, div_at, E.at]; grind
  show (if step.at q ≤ blur.at q then blur.at q else step.at q) / degree.at q = _
  rw [a, b, c]

/-- where the lenses stand wide, a lens is the same part of a whole circle round the ball as the angle is of 360 degrees -/
theorem lens_on_the_ball (q : At K) (hA : q.p "A" ≠ 0) (hp : q.pi ≠ 0) (h : 1 / 4 / q.p "D" < q.p "D" / 1000 / q.p "A") :
    angle.at q / 360 * (2 * q.pi * q.p "A") = q.p "D" / 1000 := by
  rw [angle_at, ite_eq_right (Std.not_le.mpr h)]; grind

/-- where they stand close, the angle is the blur: half a wave seen across the width of the lens -/
theorem blur_on_the_circle (q : At K) (hD : q.p "D" ≠ 0) (hp : q.pi ≠ 0) (h : q.p "D" / 1000 / q.p "A" ≤ 1 / 4 / q.p "D") :
    angle.at q / 360 * (2 * q.pi * q.p "D") = 1 / 4 := by
  rw [angle_at, ite_eq_left h]; grind

/-- of two numbers, the larger is no smaller than s, if together they make s times s -/
theorem one_is_large {a b s : K} (ha : 0 < a) (hs : 0 < s) (h : a * b = s * s) : s ≤ if a ≤ b then b else a := by
  refine Std.not_lt.mp fun g => ?_
  have g1 : a < s := by split at g <;> grind
  have g2 : b < s := by split at g <;> grind
  have := OrderedRing.mul_lt_mul_of_pos_left g2 ha
  have := OrderedRing.mul_lt_mul_of_pos_right g1 hs
  grind

theorem pos_div {a b : K} (ha : 0 < a) (hb : 0 < b) : 0 < a / b := by
  rw [Field.div_eq_mul_inv]; exact OrderedRing.mul_pos ha (Field.IsOrdered.inv_pos_iff.mpr hb)
theorem finest_pos (q : At K) (hA : 0 < q.p "A") (hr : q.roots (1 / 4 * (q.p "A" * 1000))) : 0 < finest.at q := by
  have e := lens_squared q hr
  have z : 0 ≤ finest.at q := by
    have e : finest.at q = q.root (1 / 4 * (q.p "A" * 1000)) := by
      simp only [finest, halfWave, E.at]; congr 1; grind
    rw [e]; exact hr.1
  exact Std.lt_of_le_of_ne z fun h => by rw [← h] at e; grind

/-- with the lens that light allows, step and blur are the same -/
theorem finest_at (q : At K) (hA : 0 < q.p "A") (hr : q.roots (1 / 4 * (q.p "A" * 1000))) :
    angle.at (q.pull "D" (finest.at q)) = 1 / 4 / finest.at q / (q.pi / 180) := by
  have e := lens_squared q hr; have l := finest_pos q hA hr
  rw [angle_at]; simp only [At.pull, String.reduceEq, ite_true, ite_false]
  generalize finest.at q = L at *
  have s : L / 1000 / q.p "A" = 1 / 4 / L := by grind
  rw [s]; split <;> rfl

/-- and no other lens, wider or narrower, sees a smaller angle in an eye of this size -/
theorem no_lens_beats_it (q : At K) (hA : 0 < q.p "A") (hD : 0 < q.p "D") (hp : 0 < q.pi) (hr : q.roots (1 / 4 * (q.p "A" * 1000))) :
    angle.at (q.pull "D" (finest.at q)) ≤ angle.at q := by
  have e := lens_squared q hr; have l := finest_pos q hA hr
  rw [finest_at q hA hr, angle_at]
  generalize finest.at q = L at *
  have big := one_is_large (a := q.p "D" / 1000 / q.p "A") (b := 1 / 4 / q.p "D") (s := 1 / 4 / L)
    (pos_div (pos_div hD (by grind)) hA) (pos_div (by grind) l) (by grind)
  rw [Field.div_eq_mul_inv, Field.div_eq_mul_inv (b := q.pi / 180)]
  exact OrderedRing.mul_le_mul_of_nonneg_right big (Std.le_of_lt (Field.IsOrdered.inv_pos_iff.mpr (pos_div hp (by grind))))

/-- two lenses for each pair of stripes: that many pairs fill exactly one degree -/
theorem two_lenses_a_pair (q : At K) (ha : angle.at q ≠ 0) : pairs.at q * (2 * angle.at q) = 1 := by
  have e : pairs.at q = 1 / (2 * angle.at q) := by simp only [pairs, div_at, E.at]; grind
  rw [e]; generalize angle.at q = a at *; grind

/-- so at its best, to see exactly twice as sharply, such an eye must be four times as large -/
theorem four_times_the_eye (q : At K) (hA : 0 < q.p "A") (hp : q.pi ≠ 0) (h1 : q.roots (1 / 4 * (q.p "A" * 1000)))
    (h4 : q.roots (1 / 4 * (4 * q.p "A" * 1000))) :
    pairs.at ((q.pull "A" (4 * q.p "A")).pull "D" (finest.at (q.pull "A" (4 * q.p "A")))) = 2 * pairs.at (q.pull "D" (finest.at q)) := by
  have f := four_times_the_radius q h1 h4; have l := finest_pos q hA h1
  have g : ∀ r : At K, pairs.at r = 1 / (2 * angle.at r) := fun r => by simp only [pairs, div_at, E.at]; grind
  rw [g, g, finest_at q hA h1, finest_at (q.pull "A" (4 * q.p "A")) (by simp only [At.pull, ite_true]; grind) (by simpa only [At.pull, ite_true, At.roots] using h4), f]
  simp only [At.pull]; generalize finest.at q = L at *; grind

/-- the finest stripe spans, at its distance, the same part of a whole circle as the angle is of 360 degrees. Stripe and distance in mm -/
theorem stripe_on_the_circle (q : At K) : stripe.at q = angle.at q / 360 * (2 * q.pi * (q.p "x" * 1000)) := by
  have e : stripe.at q = q.p "x" * 1000 * angle.at q * (q.pi / 180) := by simp only [stripe, degree, mul_at, div_at, E.at]; grind
  rw [e]; grind
/-- none of this is empty talk: there are numbers that fit, an eye of 0.4 mm and a lens of 10 µm -/
example : ∃ q : At Rat, 0 < q.p "A" ∧ q.roots (1 / 4 * (q.p "A" * 1000)) ∧ q.roots (1 / 4 * (4 * q.p "A" * 1000)) ∧ finest.at q = 10 :=
  ⟨⟨fun _ => 2 / 5, 1, fun x => if x = 100 then 10 else 20⟩, by unfold At.roots; decide +kernel⟩
end Fly

/-! ## How far away a scent is smelled. K: molecules that the nose needs in a cm³, q: what the source gives off, in millionths of a gram a second, u: wind in metres a second,
    gram: what a mole of the scent weighs, mole: molecules in a mole, side and up: how wide and how high the scent has spread, for each metre of the way -/
namespace Scent
def each : E := .as "each" (.v "q" * .n 1 1000000 / .v "gram" * .v "mole" / .v "u")
def area : E := .as "area" (each / (.v "K" * .n 1000000 1))
def under : E := area / (.pi * .v "side" * .v "up")
def way : E := .as "way" (.root under)
def soon : E := way / .v "u"

theorem each_at (q : At K) : each.at q = q.p "q" / 1000000 / q.p "gram" * q.p "mole" / q.p "u" := by
  simp only [each, div_at, E.at]; grind
theorem under_at (q : At K) : under.at q = q.p "q" / 1000000 / q.p "gram" * q.p "mole" / q.p "u" / (q.p "K" * 1000000) / (q.pi * q.p "side" * q.p "up") := by
  rw [← each_at]; simp only [under, area, div_at, E.at]; grind

/-- nothing is lost on the way: what the wind carries past in a second weighs what the source gave off in a second -/
theorem nothing_is_lost (q : At K) (hu : q.p "u" ≠ 0) (hg : q.p "gram" ≠ 0) (hm : q.p "mole" ≠ 0) :
    each.at q * q.p "u" / q.p "mole" * q.p "gram" * 1000000 = q.p "q" := by
  rw [each_at]; grind

/-- spread over this area, each cubic centimetre holds exactly what the nose needs. A metre of wind over a square metre holds a million of them -/
theorem just_enough (q : At K) (hK : q.p "K" ≠ 0) : area.at q * (q.p "K" * 1000000) = each.at q := by
  have e : area.at q = each.at q / (q.p "K" * 1000000) := by simp only [area, div_at, E.at]; grind
  rw [e]; generalize each.at q = m at *; grind

/-- at that distance the scent has spread over exactly this area: π times its width to one side times its height -/
theorem spread_that_far (q : At K) (hr : q.roots (under.at q)) (hp : q.pi ≠ 0) (hs : q.p "side" ≠ 0) (hu : q.p "up" ≠ 0) :
    q.pi * (q.p "side" * way.at q) * (q.p "up" * way.at q) = area.at q := by
  have e : way.at q * way.at q = area.at q / (q.pi * q.p "side" * q.p "up") := hr.2
  generalize way.at q = x at *; generalize area.at q = a at *; grind

/-- the wind brings it there in the time that the air itself needs -/
theorem as_fast_as_the_wind (q : At K) (hu : q.p "u" ≠ 0) : soon.at q * q.p "u" = way.at q := by
  show way.at q / q.p "u" * q.p "u" = _
  generalize way.at q = x; grind

/-- a nose a hundred times finer smells the same drop at exactly ten times the distance -/
theorem a_hundred_times_finer (q : At K) (h : q.roots (under.at q)) (h' : q.roots (under.at (q.pull "K" (q.p "K" / 100)))) :
    way.at (q.pull "K" (q.p "K" / 100)) = 10 * way.at q :=
  root_grows q h h' (by grind) (by rw [under_at, under_at]; simp only [At.pull, String.reduceEq, ite_true, ite_false]; grind)

/-- in four times the wind it smells the drop from half as far, an eighth of the time after it fell -/
theorem four_times_the_wind (q : At K) (h : q.roots (under.at q)) (h' : q.roots (under.at (q.pull "u" (4 * q.p "u")))) :
    way.at (q.pull "u" (4 * q.p "u")) = way.at q / 2 ∧ soon.at (q.pull "u" (4 * q.p "u")) = soon.at q / 8 := by
  have e : way.at (q.pull "u" (4 * q.p "u")) = 1 / 2 * way.at q :=
    root_grows q h h' (by grind) (by rw [under_at, under_at]; simp only [At.pull, String.reduceEq, ite_true, ite_false]; grind)
  refine ⟨by rw [e]; grind, ?_⟩
  show way.at (q.pull "u" (4 * q.p "u")) / (q.pull "u" (4 * q.p "u")).p "u" = way.at q / q.p "u" / 8
  rw [e]; simp only [At.pull, ite_true]; generalize way.at q = x; grind
/-- there are numbers that fit all of these at once -/
example : ∃ q : At Rat, q.roots (under.at q) ∧ q.roots (under.at (q.pull "K" (q.p "K" / 100))) ∧ q.roots (under.at (q.pull "u" (4 * q.p "u"))) ∧ way.at q = 1 :=
  ⟨⟨fun h => if h = "q" then 1000000 else if h = "K" then 1 / 1000000 else 1, 1, fun x => if x = 100 then 10 else if x = 1 then 1 else 1 / 2⟩,
    by unfold At.roots; decide +kernel⟩
end Scent

/-! ## How long a stride lasts. L: length of the leg in metres, g: how hard the ground pulls, share: it swings like a weight on a string this much of its length,
    q: what it takes in the air for each second that it would only hang, d: share of the time that the foot is down -/
namespace Stride
def arc : E := .v "g" * .v "L"
def top : E := .root arc
def under : E := .v "share" * .v "L" / .v "g"
def free : E := .as "free" (.pi * .root under)
def air : E := .as "air" (free * .v "q")
def whole : E := air / (.n 1 1 - .v "d")

theorem whole_at (q : At K) : whole.at q = free.at q * q.p "q" / (1 - q.p "d") := by
  simp only [whole, air, div_at, sub_at, E.at]; grind

/-- the top speed is the very last at which the weight can hold the body on its arc: that needs v² ÷ leg, and the ground gives g -/
theorem weight_holds_it (q : At K) (hL : 0 < q.p "L") (hr : q.roots (arc.at q)) (v : K) (hv : 0 ≤ v) :
    v * v / q.p "L" ≤ q.p "g" ↔ v ≤ top.at q := by
  have e : top.at q * top.at q = q.p "g" * q.p "L" := hr.2
  have z : 0 ≤ top.at q := hr.1
  generalize top.at q = t at *
  have c : v * v / q.p "L" * q.p "L" = v * v := by grind
  constructor
  · intro h; have := OrderedRing.mul_le_mul_of_nonneg_right h (Std.le_of_lt hL)
    refine Std.not_lt.mp fun n => ?_
    have := OrderedRing.mul_le_mul_of_nonneg_left (Std.le_of_lt n) z
    have := OrderedRing.mul_lt_mul_of_pos_right n (Std.lt_of_le_of_lt z n); grind
  · intro h; refine Std.not_lt.mp fun n => ?_
    have := OrderedRing.mul_lt_mul_of_pos_right n hL
    have := OrderedRing.mul_le_mul_of_nonneg_left h hv
    have := OrderedRing.mul_le_mul_of_nonneg_right h z; grind

/-- a leg that only hangs swings like a weight on a string: half a swing, times itself, is π times π times the string, shared by the pull -/
theorem like_a_weight_on_a_string (q : At K) (hg : q.p "g" ≠ 0) (hr : q.roots (under.at q)) :
    free.at q * free.at q * q.p "g" = q.pi * q.pi * (q.p "share" * q.p "L") := by
  have e : q.root (under.at q) * q.root (under.at q) = q.p "share" * q.p "L" / q.p "g" := hr.2
  show q.pi * q.root (under.at q) * (q.pi * q.root (under.at q)) * _ = _
  generalize q.root (under.at q) = r at *; grind

/-- a leg four times as long: twice the top speed, twice the swing and twice the stride -/
theorem four_times_the_leg (q : At K) (ha : q.roots (arc.at q)) (ha' : q.roots (arc.at (q.pull "L" (4 * q.p "L"))))
    (hu : q.roots (under.at q)) (hu' : q.roots (under.at (q.pull "L" (4 * q.p "L")))) :
    top.at (q.pull "L" (4 * q.p "L")) = 2 * top.at q ∧ free.at (q.pull "L" (4 * q.p "L")) = 2 * free.at q ∧
    whole.at (q.pull "L" (4 * q.p "L")) = 2 * whole.at q := by
  have f : free.at (q.pull "L" (4 * q.p "L")) = 2 * free.at q := by
    have := root_grows q (c := 2) hu hu' (by grind) (by simp only [under, div_at, E.at, At.pull, String.reduceEq, ite_true, ite_false]; grind)
    show q.pi * q.root _ = 2 * (q.pi * q.root _)
    rw [this]; grind
  refine ⟨root_grows q ha ha' (by grind) (by simp only [arc, mul_at, E.at, At.pull, String.reduceEq, ite_true, ite_false]; grind), f, ?_⟩
  rw [whole_at, whole_at, f]; simp only [At.pull, String.reduceEq, ite_false]; grind

/-- muscles that hurry the leg do what a harder pull would: q times q times the harder one is the pull of the ground -/
theorem hurry_is_a_harder_pull (q : At K) (hq : 0 < q.p "q") (hu : q.roots (under.at q))
    (hu' : q.roots (under.at (q.pull "g" (q.p "g" / (q.p "q" * q.p "q"))))) :
    free.at (q.pull "g" (q.p "g" / (q.p "q" * q.p "q"))) = air.at q := by
  have := root_grows q (c := q.p "q") hu hu' (Std.le_of_lt hq) (by simp only [under, div_at, E.at, At.pull, String.reduceEq, ite_true, ite_false]; grind)
  show q.pi * q.root _ = q.pi * q.root _ * q.p "q"
  rw [this]; grind

/-- the time in the air and the time on the ground make up the whole stride, and nothing is left over -/
theorem air_and_ground (q : At K) (hd : q.p "d" ≠ 1) : air.at q + q.p "d" * whole.at q = whole.at q := by
  have e : whole.at q = air.at q / (1 - q.p "d") := by simp only [whole, div_at, sub_at, E.at]; grind
  rw [e]; generalize air.at q = a; grind

/-- half the share in the air makes the stride exactly twice as long -/
theorem half_the_share_in_the_air (q : At K) : whole.at (q.pull "d" (1 - (1 - q.p "d") / 2)) = 2 * whole.at q := by
  rw [whole_at, whole_at]
  show free.at q * _ / _ = _
  simp only [At.pull, String.reduceEq, ite_true, ite_false]; generalize free.at q = f; grind
/-- there are numbers that fit all of these at once -/
example : ∃ q : At Rat, 0 < q.p "q" ∧ q.roots (arc.at q) ∧ q.roots (arc.at (q.pull "L" (4 * q.p "L"))) ∧ q.roots (under.at q) ∧
    q.roots (under.at (q.pull "L" (4 * q.p "L"))) ∧ q.roots (under.at (q.pull "g" (q.p "g" / (q.p "q" * q.p "q")))) ∧ free.at q = 1 :=
  ⟨⟨fun h => if h = "q" then 1 / 2 else 1, 1, fun x => if x = 4 then 2 else if x = 1 then 1 else 1 / 2⟩, by unfold At.roots; decide +kernel⟩
end Stride

/-! ## How fast a heart beats. c: beats a minute of one like it that weighs 1 kg, sv: blood in each beat in mL for each kg,
    w: fire in watts of one like it that weighs 1 kg, N: beats in a life, year: minutes in a year -/
namespace Beat
def rate : E := .as "rate" (.v "c" / quarter)
def gap : E := .as "gap" (.n 60 1 / rate)
def blood : E := .v "sv" * .v "M"
def joule : E := .v "w" * threeQuarters / .v "M" * gap
def life : E := .v "N" / rate / .v "year"

theorem rate_at (q : At K) : rate.at q = q.p "c" / quarter.at q := rfl
theorem gap_at (q : At K) : gap.at q = 60 / rate.at q := by simp only [gap, div_at, E.at]; grind

/-- z × z × z × z times the weight beats exactly z times as slowly: sixteen times the weight, half as often -/
theorem slower_by_the_quarter (q : At K) (z : K) (hz : 0 < z) (h : q.quarters (q.p "M")) (h' : q.quarters (z * z * (z * z) * q.p "M")) :
    rate.at (q.heavier z) = rate.at q / z := by
  rw [rate_at, rate_at, quarter_grows q z hz h h']; simp only [At.heavier, At.pull, String.reduceEq, ite_false]; generalize quarter.at q = r; grind

/-- that many beats, with that wait between them, fill exactly one minute -/
theorem beats_fill_the_minute (q : At K) (h : rate.at q ≠ 0) : rate.at q * gap.at q = 60 := by
  rw [gap_at]; generalize rate.at q = r at *; grind

/-- what a heart moves in a minute keeps step with the fire, whatever the weight -/
theorem blood_keeps_up (q : At K) (hM : 0 < q.p "M") (hw : q.p "w" ≠ 0) (h : q.quarters (q.p "M")) :
    blood.at q * rate.at q / (q.p "w" * threeQuarters.at q) = q.p "sv" * q.p "c" / q.p "w" := by
  have f := four_quarters q h; have p := quarter_pos q hM h
  have b : blood.at q = q.p "sv" * q.p "M" := rfl
  have e : threeQuarters.at q = quarter.at q * quarter.at q * quarter.at q := rfl
  rw [b, e, rate_at, ← f]; generalize quarter.at q = r at *; grind

/-- one beat brings each kilogram the same, in an animal of any weight: the weight falls out of the sum -/
theorem same_each_beat (q : At K) (hM : 0 < q.p "M") (hc : q.p "c" ≠ 0) (h : q.quarters (q.p "M")) :
    joule.at q = 60 * q.p "w" / q.p "c" := by
  have f := four_quarters q h; have p := quarter_pos q hM h
  have e : joule.at q = q.p "w" * (quarter.at q * quarter.at q * quarter.at q) / q.p "M" * gap.at q := rfl
  rw [e, gap_at, rate_at, ← f]; generalize quarter.at q = r at *; grind

/-- beating at that rate through that many years, the heart has beaten exactly its number of beats -/
theorem life_is_its_beats (q : At K) (h : rate.at q ≠ 0) (hy : q.p "year" ≠ 0) : rate.at q * (life.at q * q.p "year") = q.p "N" := by
  have e : life.at q = q.p "N" / rate.at q / q.p "year" := rfl
  rw [e]; generalize rate.at q = r at *; grind

/-- there are numbers that fit: an animal of 1 kg and one of 16 kg -/
example : ∃ q : At Rat, 0 < q.p "M" ∧ q.quarters (q.p "M") ∧ q.quarters (2 * 2 * (2 * 2) * q.p "M") ∧ rate.at q = 240 :=
  ⟨⟨fun h => if h = "c" then 240 else 1, 1, fun x => if x = 16 then 4 else if x = 4 then 2 else 1⟩, by unfold At.quarters At.roots; decide +kernel⟩
end Beat

/-! ## How often it breathes. c: breaths a minute of one like it that weighs 1 kg, v: air in each breath in mL for each kg, h: beats a minute of its heart at 1 kg,
    w: fire in watts at 1 kg, ox: share of oxygen in the air, energy: joules from each mL of oxygen -/
namespace Breath
def rate : E := .as "rate" (.v "c" / quarter)
def air : E := .as "air" (.v "v" * .v "M")
def minute : E := .as "minute" (air * rate)
def beats : E := .v "h" / quarter / rate
def kept : E := .n 100 1 * .v "w" * threeQuarters / (minute / .n 60 1 * .v "ox" * .v "energy")

theorem rate_at (q : At K) : rate.at q = q.p "c" / quarter.at q := rfl
theorem minute_at (q : At K) : minute.at q = q.p "v" * q.p "M" * (q.p "c" / quarter.at q) := rfl
theorem kept_at (q : At K) : kept.at q = 100 * q.p "w" * (quarter.at q * quarter.at q * quarter.at q) / (minute.at q / 60 * q.p "ox" * q.p "energy") := by
  simp only [kept, threeQuarters, div_at, E.at]; grind

/-- z × z × z × z times the weight breathes exactly z times as slowly -/
theorem slower_by_the_quarter (q : At K) (z : K) (hz : 0 < z) (h : q.quarters (q.p "M")) (h' : q.quarters (z * z * (z * z) * q.p "M")) :
    rate.at (q.heavier z) = rate.at q / z := by
  rw [rate_at, rate_at, quarter_grows q z hz h h']; simp only [At.heavier, At.pull, String.reduceEq, ite_false]; generalize quarter.at q = r; grind

/-- a breath z times as deep, taken z times less often, moves exactly the same air -/
theorem deep_and_slow (q : At K) (z : K) (hz : z ≠ 0) : minute.at ((q.pull "v" (z * q.p "v")).pull "c" (q.p "c" / z)) = minute.at q := by
  rw [minute_at, minute_at]
  show _ * _ * (_ / quarter.at q) = _
  simp only [At.pull, String.reduceEq, ite_true, ite_false]; generalize quarter.at q = r; grind

/-- each breath holds the same number of heartbeats, in an animal of any weight -/
theorem same_beats_each_breath (q : At K) (hM : 0 < q.p "M") (hc : q.p "c" ≠ 0) (h : q.quarters (q.p "M")) : beats.at q = q.p "h" / q.p "c" := by
  have p := quarter_pos q hM h
  have e : beats.at q = q.p "h" / quarter.at q / rate.at q := rfl
  rw [e, rate_at]; generalize quarter.at q = r at *; grind

/-- the oxygen that it keeps of a minute's air, burned in that minute, gives exactly its fire -/
theorem what_it_keeps_is_its_fire (q : At K) (hm : minute.at q ≠ 0) (ho : q.p "ox" ≠ 0) (he : q.p "energy" ≠ 0) :
    kept.at q / 100 * (minute.at q * q.p "ox") * q.p "energy" = q.p "w" * threeQuarters.at q * 60 := by
  have e : threeQuarters.at q = quarter.at q * quarter.at q * quarter.at q := rfl
  rw [kept_at, e]; generalize minute.at q = m at *; generalize quarter.at q = r; grind

/-- it keeps the same share of the oxygen, in an animal of any weight -/
theorem same_share_kept (q : At K) (hM : 0 < q.p "M") (hc : q.p "c" ≠ 0) (hv : q.p "v" ≠ 0) (ho : q.p "ox" ≠ 0) (he : q.p "energy" ≠ 0)
    (h : q.quarters (q.p "M")) : kept.at q = 6000 * q.p "w" / (q.p "v" * q.p "c" * q.p "ox" * q.p "energy") := by
  have f := four_quarters q h; have p := quarter_pos q hM h
  rw [kept_at, minute_at, ← f]; generalize quarter.at q = r at *; grind
end Breath

/-! ## How long one breath lasts a diver. hb: grams of red stuff in a litre of blood, gram: mL of oxygen that each holds, b: mL of blood for each kg,
    r: mL of oxygen in muscle and lungs for each kg, w: fire in watts at 1 kg, energy: joules from each mL of oxygen -/
namespace Dive
def hold : E := .as "hold" (.v "hb" * .v "gram")
def blood : E := .as "blood" (hold * .v "b" * .v "M" / .n 1000 1)
def aboard : E := .as "aboard" (blood + .v "r" * .v "M")
def last : E := aboard / (.n 60 1 * .v "w" * threeQuarters / .v "energy")

theorem blood_at (q : At K) : blood.at q = q.p "hb" * q.p "gram" * q.p "b" * q.p "M" / 1000 := by simp only [blood, hold, div_at, E.at]; grind
theorem aboard_at (q : At K) : aboard.at q = blood.at q + q.p "r" * q.p "M" := rfl
theorem last_at (q : At K) : last.at q = aboard.at q / (60 * q.p "w" * (quarter.at q * quarter.at q * quarter.at q) / q.p "energy") := by
  simp only [last, threeQuarters, div_at, E.at]; grind

/-- each gram of the red stuff in all its blood is full. Blood is counted in mL, the red stuff in grams for a litre -/
theorem every_gram_is_full (q : At K) : blood.at q = q.p "gram" * (q.p "hb" * (q.p "b" * q.p "M" / 1000)) := by rw [blood_at]; grind

/-- z times the weight takes along exactly z times the oxygen, if it is built the same -/
theorem as_much_more_aboard (q : At K) (z : K) : aboard.at (q.pull "M" (z * q.p "M")) = z * aboard.at q := by
  rw [aboard_at, aboard_at, blood_at, blood_at]; simp only [At.pull, String.reduceEq, ite_true, ite_false]; grind

/-- when the time is up, the fire has used exactly what was aboard: minutes × 60 × watts are the joules of that oxygen -/
theorem used_to_the_last (q : At K) (hM : 0 < q.p "M") (hw : q.p "w" ≠ 0) (he : q.p "energy" ≠ 0) (h : q.quarters (q.p "M")) :
    last.at q * 60 * (q.p "w" * threeQuarters.at q) = aboard.at q * q.p "energy" := by
  have p := quarter_pos q hM h
  have e : threeQuarters.at q = quarter.at q * quarter.at q * quarter.at q := rfl
  have n : quarter.at q * quarter.at q * quarter.at q ≠ 0 := by have := OrderedRing.mul_pos (OrderedRing.mul_pos p p) p; grind
  rw [last_at, e]; generalize quarter.at q * quarter.at q * quarter.at q = t at *; generalize aboard.at q = a; grind

/-- z × z × z × z times the weight stays under exactly z times as long: sixteen times the weight, twice -/
theorem longer_by_the_quarter (q : At K) (z : K) (hz : 0 < z) (h : q.quarters (q.p "M"))
    (h' : q.quarters (z * z * (z * z) * q.p "M")) : last.at (q.heavier z) = z * last.at q := by
  have a : aboard.at (q.heavier z) = z * z * (z * z) * aboard.at q := as_much_more_aboard q _
  rw [last_at, last_at, a, quarter_grows q z hz h h']; simp only [At.heavier, At.pull, String.reduceEq, ite_false]
  generalize quarter.at q = r; generalize aboard.at q = s
  have d : 60 * q.p "w" * (z * r * (z * r) * (z * r)) / q.p "energy" = z * z * z * (60 * q.p "w" * (r * r * r) / q.p "energy") := by grind
  rw [d]; generalize 60 * q.p "w" * (r * r * r) / q.p "energy" = b; grind

/-- with half the fire it lasts exactly twice as long -/
theorem half_the_fire (q : At K) : last.at (q.pull "w" (q.p "w" / 2)) = 2 * last.at q := by
  rw [last_at, last_at]
  show aboard.at q / (_ * (quarter.at q * quarter.at q * quarter.at q) / _) = _
  simp only [At.pull, String.reduceEq, ite_true, ite_false]; generalize quarter.at q * quarter.at q * quarter.at q = t; generalize aboard.at q = a; grind
end Dive

#eval IO.println (page "bone" [Bone.force, Bone.press, Bone.ratio] [.v "Ms", Bone.force, Bone.press, Bone.share, Bone.falls])
#eval IO.println (page "ear" [Ear.delay] [.v "d", Ear.micros, Ear.fits, Ear.wave, Ear.waves])
#eval IO.println (page "eye" [Eye.depth, Eye.angle] [.v "A", Eye.depth, Eye.angle, Eye.pairs, Eye.stripe])
#eval IO.println (page "fly" [Fly.angle] [.v "A", Fly.finest, Fly.angle, Fly.pairs, Fly.stripe])
#eval IO.println (page "scent" [Scent.each, Scent.area, Scent.way] [.v "K", Scent.each, Scent.area, Scent.way, Scent.soon])
#eval IO.println (page "stride" [Stride.free, Stride.air] [.v "L", Stride.top, Stride.free, Stride.air, Stride.whole])
#eval IO.println (page "beat" [quarter, Beat.rate, Beat.gap] [.v "M", Beat.rate, Beat.gap, Beat.blood, Beat.joule, Beat.life])
#eval IO.println (page "breath" [quarter, Breath.rate, Breath.air, Breath.minute] [.v "M", Breath.rate, Breath.air, Breath.minute, Breath.beats, Breath.kept])
#eval IO.println (page "dive" [quarter, Dive.hold, Dive.blood, Dive.aboard] [.v "M", Dive.hold, Dive.blood, Dive.aboard, Dive.last])
end Sums
