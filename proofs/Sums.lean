/-  Sums that are written once, here, and nowhere else.
    Lean proves what such a sum does, for every value, and then prints the same sum as the page runs it: src/data/sums.js.
    `npm run prove` stops when that file and this one differ. `sh proofs/check.sh write` writes it again.
    What is still trusted: E.js below, which turns a sum into the page's code, and the rounding of the computer that runs it. -/
namespace Sums

/-- a sum: handles by name, fixed numbers, and how they are put together. `as` gives a step its name -/
inductive E where
  | v (handle : String)
  | pi
  | n (top bottom : Nat)
  | as (name : String) (e : E)
  | mul (a b : E) | div (a b : E) | sub (a b : E)
instance : Mul E := ⟨.mul⟩
instance : Div E := ⟨.div⟩
instance : Sub E := ⟨.sub⟩

/-- where the handles stand. π is no fraction, so what is proved holds for any number in its place -/
structure At where
  p : String → Rat
  pi : Rat
/-- the same, with one handle pulled to x -/
def At.pull (q : At) (h : String) (x : Rat) : At := { q with p := fun k => if k = h then x else q.p k }

/-- what a sum is worth, exactly -/
def E.at (q : At) : E → Rat
  | .v h => q.p h | .pi => q.pi | .n a b => a / b | .as _ e => e.at q
  | .mul a b => a.at q * b.at q | .div a b => a.at q / b.at q | .sub a b => a.at q - b.at q
theorem mul_at (a b : E) (q) : (a * b).at q = a.at q * b.at q := rfl
theorem div_at (a b : E) (q) : (a / b).at q = a.at q / b.at q := rfl
theorem sub_at (a b : E) (q) : (a - b).at q = a.at q - b.at q := rfl

/-- the same sum as the page runs it -/
def E.js : E → String
  | .v h => "p." ++ h | .pi => "Math.PI" | .n a 1 => toString a | .n a b => s!"({a} / {b})" | .as s _ => s
  | .mul a b => s!"({a.js} * {b.js})" | .div a b => s!"({a.js} / {b.js})" | .sub a b => s!"({a.js} - {b.js})"
/-- its steps one below the other, and the numbers that the page prints -/
def page (name : String) (steps show_ : List E) : String :=
  let line : E → String | .as s e => s!"  const {s} = {e.js};\n" | _ => ""
  s!"export const {name} = p => \{\n{String.join (steps.map line)}  return [{", ".intercalate (show_.map E.js)}];\n};"

theorem most_div {a b c : Rat} (hb : 0 < b) : a ≤ c / b ↔ a * b ≤ c := by
  have e : c / b * b = c := by grind
  constructor
  · intro h; have := Rat.mul_le_mul_of_nonneg_right h (Rat.le_of_lt hb); grind
  · intro h; refine Rat.not_lt.mp fun g => ?_; have := Rat.mul_lt_mul_of_pos_right g hb; grind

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
theorem shares_add_up (q) (h : q.p "lg" ≠ 0) : q.p "lg" * force.at q = q.p "Ms" * (981 / 100) := by
  simp only [force, div_at, E.at]; grind

/-- the load rests on the whole round of the bone without the round hole in it, and on nothing else -/
theorem ring_carries (q) (h : q.pi / 4 * (q.p "Dw" * q.p "Dw") - q.pi / 4 * ((q.p "kv" * q.p "Dw") * (q.p "kv" * q.p "Dw")) ≠ 0) :
    press.at q * (q.pi / 4 * (q.p "Dw" * q.p "Dw") - q.pi / 4 * ((q.p "kv" * q.p "Dw") * (q.p "kv" * q.p "Dw"))) = force.at q := by
  simp only [press, D, hole, div_at, sub_at, E.at] at *; grind

/-- a bone twice as wide presses each bit of itself exactly a quarter as hard -/
theorem twice_as_wide (q) : press.at (q.pull "Dw" (2 * q.p "Dw")) = press.at q / 4 := by
  simp only [press, force, D, hole, div_at, sub_at, E.at, At.pull, String.reduceEq, ite_true, ite_false]; grind

/-- it holds exactly when the share, in hundredths, is no more than the whole -/
theorem holds_when (q) (hs : 0 < q.p "st") : share.at q ≤ 100 ↔ press.at q ≤ q.p "st" := by
  have e : press.at q / q.p "st" * q.p "st" = press.at q := by grind
  have s : share.at q = press.at q / q.p "st" * 100 := by
    simp only [share, ratio, mul_at, div_at, E.at]; grind
  rw [s]; constructor
  · intro h; have := Rat.mul_le_mul_of_nonneg_right h (Rat.le_of_lt hs); grind
  · intro h; refine Rat.not_lt.mp fun g => ?_; have := Rat.mul_lt_mul_of_pos_right g hs; grind

/-- a copy z times bigger weighs z³ times more on bones z times wider: each bit is pressed z times harder -/
theorem bone_grows (q) (z : Rat) (hz : z ≠ 0) :
    press.at ((q.pull "Dw" (z * q.p "Dw")).pull "Ms" (z*z*z * q.p "Ms")) = z * press.at q := by
  simp only [press, force, D, hole, div_at, sub_at, E.at, At.pull, String.reduceEq, ite_true, ite_false]; grind

/-- so it stands up to `falls` times its size, and not one bit further -/
theorem crushed_at (q) (z : Rat) (hz : 0 < z) (hs : 0 < q.p "st") (hp : 0 < press.at q) :
    press.at ((q.pull "Dw" (z * q.p "Dw")).pull "Ms" (z*z*z * q.p "Ms")) ≤ q.p "st" ↔ z ≤ falls.at q := by
  have e : falls.at q = q.p "st" / press.at q := by simp only [falls, ratio, div_at, E.at]; grind
  rw [bone_grows q z (by grind), e]; exact (most_div hp).symm
end Bone

#eval IO.println (page "bone" [Bone.force, Bone.press, Bone.ratio] [.v "Ms", Bone.force, Bone.press, Bone.share, Bone.falls])
end Sums
