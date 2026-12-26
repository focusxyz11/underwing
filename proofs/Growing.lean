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

/-! ## Things people make: a mast, a table leg, a drone -/

/-- it holds up to 1 ÷ share times its size, and not one bit further. s is the share that it uses now -/
theorem holds_until (s z : Rat) (hs : 0 < s) : z * s ≤ 1 ↔ z ≤ 1/s := (most_div hs).symm

/-- a mast and a hollow one: the copy uses z times more of its limit, cubed. d is the width of the hole -/
theorem mast_grows (H D d k z : Rat) (hz : z ≠ 0) (hk : k*(D*D + d*d) ≠ 0) :
    ((z*H)*(z*H)*(z*H)) / (k*((z*D)*(z*D) + (z*d)*(z*d))) = z * ((H*H*H) / (k*(D*D + d*d))) := by grind

/-- eight times the width, and eight times the hole, stands exactly four times as tall -/
theorem mast_taller (H D d k : Rat) (law : H*H*H = k*(D*D + d*d)) :
    (4*H)*(4*H)*(4*H) = k*((8*D)*(8*D) + (8*d)*(8*d)) := by grind

/-- a leg twice as wide, hole and all, is 16 times as stiff -/
theorem leg_stiffer (E D d : Rat) :
    E*((2*D)*(2*D)*(2*D)*(2*D) - (2*d)*(2*d)*(2*d)*(2*d)) = 16 * (E*(D*D*D*D - d*d*d*d)) := by grind

/-- a leg twice as long folds under a quarter of the load -/
theorem leg_longer (k B L : Rat) (hL : L ≠ 0) : k*B / ((2*(2*L))*(2*(2*L))) = (k*B / ((2*L)*(2*L))) / 4 := by grind

/-- a table z times bigger, with all that stands on it, uses z times more of what its n legs can carry -/
theorem table_grows (W L D d k n z : Rat) (hz : z ≠ 0) (h : n*k*(D*D*D*D - d*d*d*d) ≠ 0) :
    ((z*z*z*W)*((z*L)*(z*L))) / (n*k*((z*D)*(z*D)*(z*D)*(z*D) - (z*d)*(z*d)*(z*d)*(z*d)))
      = z * ((W*(L*L)) / (n*k*(D*D*D*D - d*d*d*d))) := by grind

/-- the same stuff in a tube: its stiffness, over that of a solid rod of the same stuff, is (D² + d²) ÷ (D² − d²).
    The solid rod's width, squared, is S -/
theorem hollow_pays (D d S : Rat) (same : S = D*D - d*d) (hS : S ≠ 0) :
    (D*D*D*D - d*d*d*d) / (S*S) = (D*D + d*d) / (D*D - d*d) := by grind

/-- the speed at which the air pushed down carries the weight exactly. A is all the room under the rotors -/
theorem air_carries (W ρ A v : Rat) (h : 2*ρ*A ≠ 0) (law : v*v = W/(2*ρ*A)) : 2*ρ*A*(v*v) = W := by grind

/-- a drone z times bigger must push the air down so much faster that the speed, squared, is z times greater -/
theorem drone_grows (W ρ A z : Rat) (hz : z ≠ 0) (h : 2*ρ*A ≠ 0) :
    (z*z*z*W) / (2*ρ*(z*z*A)) = z * (W / (2*ρ*A)) := by grind

/-- four times bigger hovers exactly half as long: time × speed stays the same, for the same battery share -/
theorem hovers_half (T v t k : Rat) (hv : v ≠ 0) (now : T*v = k) (big : t*(2*v) = k) : t = T/2 := by grind

/-- it hovers for m or longer up to T² ÷ m² times its size, and no further. t is its time at z times the size -/
theorem hovers_until (T t m z : Rat) (hz : 0 < z) (hm : 0 < m) (law : t*t = T*T/z) :
    m*m ≤ t*t ↔ z ≤ (T*T) / (m*m) := by
  have h : 0 < m*m := Rat.mul_pos hm hm
  rw [law, most_div hz, most_div h]
  have e : m*m*z = z*(m*m) := by grind
  rw [e]

/-! ## A shelf, a lamp arm, a bridge: things that reach across -/

/-- twice as thick is 8 times as stiff, hole and all. w is how wide it is, t how thick, h the hole's share of the width -/
theorem slab_stiffer (E w t h : Rat) : E*w*((2*t)*(2*t)*(2*t))*(1 - h*h*h*h)/12 = 8*(E*w*(t*t*t)*(1 - h*h*h*h)/12) := by grind

/-- the same stuff turned on its edge, k times as deep and k times as narrow, is k² times as stiff -/
theorem on_edge (E w t k : Rat) (hk : k ≠ 0) : E*(w/k)*((k*t)*(k*t)*(k*t))/12 = k*k*(E*w*(t*t*t)/12) := by grind

/-- a shelf z times bigger, with all that stands on it, sags z times more for its length -/
theorem sag_grows (c W L B z : Rat) (hz : z ≠ 0) (hB : B ≠ 0) (hL : L ≠ 0) :
    (c*(z*z*z*W)*((z*L)*(z*L)*(z*L))/(z*z*z*z*B))/(z*L) = z*((c*W*(L*L*L)/B)/L) := by grind

/-- the same weight on a shelf twice as long sags 8 times as far -/
theorem sag_longer (c W L B : Rat) (hB : B ≠ 0) : c*W*((2*L)*(2*L)*(2*L))/B = 8*(c*W*(L*L*L)/B) := by grind

/-- cut into n equal spans by posts, it sags n³ times less for the length of a span -/
theorem posts_pay (c W L B n : Rat) (hn : n ≠ 0) (hB : B ≠ 0) (hL : L ≠ 0) :
    (c*(W/n)*((L/n)*(L/n)*(L/n))/B)/(L/n) = ((c*W*(L*L*L)/B)/L)/(n*n*n) := by grind

/-! ## A water lily's leaf -/

/-- the same leaf pressed flat: its thickness, over the whole leaf, holds all of its stuff -/
theorem pressed_flat (V A t : Rat) (hA : A ≠ 0) (law : t = V/A) : t*A = V := by grind

/-- four times as stiff pushes back exactly twice as hard. K is the push for each bit it sinks, c the weight of water -/
theorem floats_back (K B c : Rat) (law : K*K = 64*B*c) : (2*K)*(2*K) = 64*(4*B)*c := by grind

/-- twice the weight sinks it exactly twice as far -/
theorem sinks_even (W K : Rat) : (2*W)/K = 2*(W/K) := by grind

/-! ## A drop on a jumping bug -/

/-- in a jump of k times gravity the drop is pulled exactly k times harder than its own weight, whatever its size -/
theorem whip_square (k m g : Rat) (h : m*g ≠ 0) : (m*(k*g)) / (m*g) = k := by grind

end Growing
