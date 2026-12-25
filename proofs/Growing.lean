/-  Trees, legs and wings: what is proved behind their numbers.
    Lean 4.37, no library. Each law comes from a paper. Lean shows what follows from it, for every size, with nothing rounded.
    Lean does not check that a law is true of nature, nor the measurements. -/
namespace Growing

/-- two rules about sharing out, for any numbers -/
theorem div_most {a b c : Rat} (hb : 0 < b) : a / b ≤ c ↔ a ≤ c * b := by
  have e : a / b * b = a := by grind
  constructor
  · intro h; have := Rat.mul_le_mul_of_nonneg_right h (Rat.le_of_lt hb); grind
  · intro h; refine Rat.not_lt.mp fun g => ?_; have := Rat.mul_lt_mul_of_pos_right g hb; grind
theorem most_div {a b c : Rat} (hb : 0 < b) : a ≤ c / b ↔ a * b ≤ c := by
  have e : c / b * b = c := by grind
  constructor
  · intro h; have := Rat.mul_le_mul_of_nonneg_right h (Rat.le_of_lt hb); grind
  · intro h; refine Rat.not_lt.mp fun g => ?_; have := Rat.mul_lt_mul_of_pos_right g hb; grind
theorem over_one {a b : Rat} (hb : 0 < b) : a / b ≤ 1 ↔ a ≤ b := by rw [div_most hb]; grind

/-! ## A trunk that holds itself up. It can stand H tall when H³ = k D² -/

/-- eight times the width stands exactly four times as tall -/
theorem wider_taller (H D k : Rat) (law : H*H*H = k*(D*D)) :
    (4*H)*(4*H)*(4*H) = k*((8*D)*(8*D)) := by grind

/-- it stands exactly when its share of the limit is no more than the whole -/
theorem stands_when (h H : Rat) (hH : 0 < H) : h/H ≤ 1 ↔ h ≤ H := over_one hH

/-- a copy z times bigger uses z times more of its limit, cubed -/
theorem tree_grows (h D k z : Rat) (hz : z ≠ 0) (hk : k*(D*D) ≠ 0) :
    ((z*h)*(z*h)*(z*h)) / (k*((z*D)*(z*D))) = z * ((h*h*h) / (k*(D*D))) := by grind

/-- so it stands up to 1 ÷ share³ times its size, and not one bit further -/
theorem tree_falls_at (h D k z : Rat) (hz : 0 < z) (hh : 0 < h) (hk : 0 < k*(D*D)) :
    ((z*h)*(z*h)*(z*h)) / (k*((z*D)*(z*D))) ≤ 1 ↔ z ≤ (k*(D*D)) / (h*h*h) := by
  have h3 : 0 < h*h*h := Rat.mul_pos (Rat.mul_pos hh hh) hh
  rw [tree_grows h D k z (by grind) (by grind), most_div h3]
  have e : z * ((h*h*h) / (k*(D*D))) = (z*(h*h*h)) / (k*(D*D)) := by grind
  rw [e]; exact over_one hk

/-! ## A leg bone that carries its share -/

/-- however many legs, their shares add up to the whole weight -/
theorem shares_add_up (W n : Rat) (hn : n ≠ 0) : n * (W/n) = W := by grind

/-- a bone twice as wide presses each bit of itself exactly a quarter as hard. a is the solid part of its area -/
theorem twice_as_wide (F a D : Rat) (h : a*(D*D) ≠ 0) :
    F / (a*((2*D)*(2*D))) = (F / (a*(D*D))) / 4 := by grind

/-- it holds exactly when the share is no more than the whole -/
theorem holds_when (p s : Rat) (hs : 0 < s) : p/s ≤ 1 ↔ p ≤ s := over_one hs

/-- a copy z times bigger weighs z³ times more on z² times the bone: each bit is pressed z times harder -/
theorem bone_grows (W a D z : Rat) (hz : z ≠ 0) (h : a*(D*D) ≠ 0) :
    (z*z*z*W) / (a*((z*D)*(z*D))) = z * (W / (a*(D*D))) := by grind

/-- so standing crushes it past 1 ÷ share times its size, and never before -/
theorem crushed_at (W a D z s : Rat) (hz : 0 < z) (hW : 0 < W) (h : 0 < a*(D*D)) :
    (z*z*z*W) / (a*((z*D)*(z*D))) ≤ s ↔ z ≤ s / (W / (a*(D*D))) := by
  have hp : 0 < W / (a*(D*D)) := by rw [Rat.div_def]; exact Rat.mul_pos hW (Rat.inv_pos.mpr h)
  rw [bone_grows W a D z (by grind) (by grind), most_div hp]

/-! ## Wings that hold a bird up. The lift is ½ ρ v² S C -/

/-- wings z times bigger have z × z times the area. p is ½π: the outer wing is a quarter of an ellipse -/
theorem wing_grows (p b L c z : Rat) :
    p*(z*L)*(z*c) + (z*b - 2*(z*L))*(z*c) = z*z*(p*L*c + (b - 2*L)*c) := by grind

/-- at this speed the lift is exactly the weight, and at any slower speed it is less -/
theorem slowest (W ρ S C v u : Rat) (h0 : 0 < ρ*S*C) (hv : v*v = 2*W/(ρ*S*C)) (hu : 0 ≤ u) (huv : u < v) :
    (1/2)*ρ*(v*v)*S*C = W ∧ (1/2)*ρ*(u*u)*S*C < W := by
  have a : (1/2)*ρ*(v*v)*S*C = W := by grind
  have h1 : u*u ≤ u*v := Rat.mul_le_mul_of_nonneg_left (Rat.le_of_lt huv) hu
  have h2 : u*v < v*v := Rat.mul_lt_mul_of_pos_right huv (by grind)
  have h3 : ((1/2)*(ρ*S*C))*(u*u) < ((1/2)*(ρ*S*C))*(v*v) := Rat.mul_lt_mul_of_pos_left (by grind) (by grind)
  exact ⟨a, by grind⟩

/-- the speed a copy needs, squared, grows with its size -/
theorem bird_grows (W ρ S C z : Rat) (hz : z ≠ 0) (h : ρ*S*C ≠ 0) :
    2*(z*z*z*W)/(ρ*(z*z*S)*C) = z * (2*W/(ρ*S*C)) := by grind

/-- so it needs more than V once it is past (V ÷ v)² times its size, and never before -/
theorem too_big_at (W ρ S C V z : Rat) (hz : 0 < z) (hW : 0 < W) (h : 0 < ρ*S*C) :
    2*(z*z*z*W)/(ρ*(z*z*S)*C) ≤ V*V ↔ z ≤ V*V / (2*W/(ρ*S*C)) := by
  have hp : 0 < 2*W/(ρ*S*C) := by rw [Rat.div_def]; exact Rat.mul_pos (by grind) (Rat.inv_pos.mpr h)
  rw [bird_grows W ρ S C z (by grind) (by grind), most_div hp]

/-! ## One question for all three: what happens when it gets bigger? -/

/-- a copy z times bigger weighs z³ times more, on z² times the room to carry it: it uses z times more of its limit -/
theorem copy_costs (W A z : Rat) (hz : z ≠ 0) (hA : A ≠ 0) :
    (z*z*z*W) / (z*z*A) = z * (W/A) := by grind

/-- it stays exactly as safe only if its width, squared, grows like its size, cubed -/
theorem stays_safe (W A z w : Rat) (hw : w ≠ 0) (hW : W ≠ 0) (hA : A ≠ 0) :
    (z*z*z*W) / (w*w*A) = W/A ↔ w*w = z*z*z := by
  have e : (z*z*z*W) / (w*w*A) = (z*z*z)/(w*w) * (W/A) := by grind
  have h : W/A ≠ 0 := by grind
  constructor <;> intro g <;> grind

/-- a change of shape that carries c times more: it uses z ÷ c times as much, so it is as safe as before only when c is z -/
theorem pays_back (W A z c : Rat) (hz : z ≠ 0) (hc : c ≠ 0) (hW : W ≠ 0) (hA : A ≠ 0) :
    (z*z*z*W) / (z*z*c*A) = z/c * (W/A) ∧ ((z*z*z*W) / (z*z*c*A) = W/A ↔ c = z) := by
  have e : (z*z*z*W) / (z*z*c*A) = z/c * (W/A) := by grind
  have h : W/A ≠ 0 := by grind
  refine ⟨e, ?_⟩
  rw [e]
  constructor <;> intro g <;> grind

/-- so at ten times the size, 31 times as wide is not enough, and 32 is more than enough. W ÷ A is what it used before -/
theorem ten_times (W A : Rat) (h : 0 < W/A) (hA : A ≠ 0) :
    W/A < (10*10*10*W) / (31*31*A) ∧ (10*10*10*W) / (32*32*A) < W/A := by
  have a : (10*10*10*W) / (31*31*A) = 1000/961 * (W/A) := by grind
  have b : (10*10*10*W) / (32*32*A) = 1000/1024 * (W/A) := by grind
  constructor <;> grind

/-! ## A drop on a jumping bug -/

/-- in a jump of k times gravity the drop is pulled exactly k times harder than its own weight, whatever its size -/
theorem whip_square (k m g : Rat) (h : m*g ≠ 0) : (m*(k*g)) / (m*g) = k := by grind

end Growing
