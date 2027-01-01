/-  Trees, legs, wings, fish, the smallest lives, the fire in all of them, the heart and the breath: what is proved behind their numbers.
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

/-! ## A body pushed through water. For the same body, cost = ∛f × (1 + 1.5 ÷ f^1.5 + 7 ÷ f³), f its length for its thickness -/

/-- the same body 8 times longer for its thickness has exactly twice the skin. s × s × s = k f -/
theorem longer_more_skin (s k f : Rat) (law : s*s*s = k*f) : (2*s)*(2*s)*(2*s) = k*(8*f) := by grind

/-- a longer body leaves a smaller wake. u and w stand for f × √f -/
theorem longer_less_wake (u w : Rat) (hu : 0 < u) (h : u ≤ w) : 3/2/w + 7/(w*w) ≤ 3/2/u + 7/(u*u) := by
  have hw : 0 < w := by grind
  have h1 : 1/w ≤ 1/u := by
    rw [div_most hw]
    have : 1/u*w = w/u := by grind
    rw [this, most_div hu]; grind
  have p : 0 ≤ 1/w := by rw [Rat.div_def]; exact Rat.le_of_lt (Rat.mul_pos (by decide) (Rat.inv_pos.mpr hw))
  have a : (1/w)*(1/w) ≤ (1/w)*(1/u) := Rat.mul_le_mul_of_nonneg_left h1 p
  have b : (1/w)*(1/u) ≤ (1/u)*(1/u) := Rat.mul_le_mul_of_nonneg_right h1 (by grind)
  have e1 : 7/(w*w) = 7*((1/w)*(1/w)) := by grind
  have e2 : 7/(u*u) = 7*((1/u)*(1/u)) := by grind
  rw [e1, e2]; grind

/-- powers keep the order -/
theorem pow_up {a b : Rat} (ha : 0 ≤ a) (h : a ≤ b) : ∀ n : Nat, a^n ≤ b^n ∧ 0 ≤ a^n
  | 0 => by constructor <;> simp <;> decide
  | n+1 => by
    have ⟨i, j⟩ := pow_up ha h n
    have hb : 0 ≤ b := Rat.le_trans ha h
    rw [Rat.pow_succ, Rat.pow_succ]
    exact ⟨Rat.le_trans (Rat.mul_le_mul_of_nonneg_right i ha) (Rat.mul_le_mul_of_nonneg_left h (Rat.le_trans j i)), Rat.mul_nonneg j ha⟩

/-- on a small step from a to b, the lowest that the cost can be is still above the line -/
def step (a b : Rat) : Bool := decide (0 ≤ a) && decide (2014/1000 * b^16 ≤ a^18 + 3/2*a^9 + 7)
theorem step_ok {a b w : Rat} (s : step a b = true) (h1 : a ≤ w) (h2 : w ≤ b) : 2014/1000 * w^16 ≤ w^18 + 3/2*w^9 + 7 := by
  simp only [step, Bool.and_eq_true, decide_eq_true_eq] at s
  have ha := s.1
  have hw : 0 ≤ w := Rat.le_trans ha h1
  have p := (pow_up hw h2 16).1
  have q := (pow_up ha h1 18).1
  have r := (pow_up ha h1 9).1
  have := s.2
  grind
/-- n steps of one thousandth and less, side by side -/
def steps (a h : Rat) : Nat → Bool
  | 0 => true
  | n+1 => step a (a+h) && steps (a+h) h n
theorem steps_ok {h w : Rat} : ∀ (n : Nat) (a : Rat), steps a h n = true → a ≤ w → w ≤ a + n*h → n ≠ 0 → 2014/1000 * w^16 ≤ w^18 + 3/2*w^9 + 7
  | 0, a, _, _, _, z => absurd rfl z
  | n+1, a, s, h1, h2, _ => by
    simp only [steps, Bool.and_eq_true] at s
    by_cases c : w ≤ a + h
    · exact step_ok s.1 h1 c
    · have c' : a + h ≤ w := Rat.le_of_lt (Rat.not_le.mp c)
      by_cases z : n = 0
      · subst z; exact absurd (by grind) c
      · exact steps_ok n (a+h) s.2 c' (by push_cast at h2; grind) z
theorem low : steps 0 (1/2000) 2900 = true := by decide +kernel
/-- no shape costs even 1% less than the best: 2.014 against 2.034. w is the sixth root of the length for the thickness -/
theorem best_shape (w : Rat) (hw : 0 ≤ w) : 2014/1000 * w^16 ≤ w^18 + 3/2*w^9 + 7 := by
  by_cases c : w ≤ 29/20
  · exact steps_ok 2900 0 low hw (by grind) (by decide)
  · have c' : 29/20 ≤ w := Rat.le_of_lt (Rat.not_le.mp c)
    have q := (pow_up hw (Rat.le_refl) 16).2
    have r := (pow_up hw (Rat.le_refl) 9).2
    have s := (pow_up (by grind : (0:Rat) ≤ 29/20) c' 2).1
    have e : w^18 = w^2 * w^16 := by grind
    have m := Rat.mul_le_mul_of_nonneg_right s q
    rw [e]; grind

/-! ## A breath that soaks in. A ball of radius r uses up m of it in every part, and it wanders in at D -/

/-- the time to the middle grows as the square: twice as wide, 4 times as long -/
theorem soak_time (r D z : Rat) (_ : D ≠ 0) : ((z*r)*(z*r))/(6*D) = z*z*(r*r/(6*D)) := by grind

/-- the middle is left with the air outside less the share used on the way, and nowhere in the ball is there less.
    Taken: a distance x from the middle, the air left is C − m (r² − x²) ÷ 6 D -/
theorem used_on_the_way (C m D r x : Rat) (hD : 0 < D) (hm : 0 ≤ m) :
    C - m*(r*r - 0*0)/(6*D) = C - (r*r/(6*D))*m ∧ C - m*(r*r - 0*0)/(6*D) ≤ C - m*(r*r - x*x)/(6*D) := by
  refine ⟨by grind, ?_⟩
  have h : 0 ≤ m*(x*x)/(6*D) := by
    rw [most_div (by grind)]
    have : 0 ≤ x*x := by
      by_cases c : 0 ≤ x
      · exact Rat.mul_nonneg c c
      · have := Rat.mul_nonneg (by grind : 0 ≤ -x) (by grind : 0 ≤ -x); grind
    have := Rat.mul_nonneg hm this; grind
  have e : m*(r*r - x*x)/(6*D) = m*(r*r - 0*0)/(6*D) - m*(x*x)/(6*D) := by grind
  rw [e]; grind

/-- a copy z times wider uses z × z times the share u, so its middle has air exactly while z × z is no more than 1 ÷ u -/
theorem starves_at (r D m C z : Rat) (hC : 0 < C) (hD : 0 < D) (h : 0 < r*r*m) :
    ((z*r)*(z*r)/(6*D))*m/C ≤ 1 ↔ z*z ≤ 1/((r*r/(6*D))*m/C) := by
  have h6 : 0 < 6*D := by grind
  have a : 0 < (r*r/(6*D))*m/C := by
    have p : 0 < r*r*m * ((6*D)⁻¹ * C⁻¹) := Rat.mul_pos h (Rat.mul_pos (Rat.inv_pos.mpr h6) (Rat.inv_pos.mpr hC))
    have e : (r*r/(6*D))*m/C = r*r*m * ((6*D)⁻¹ * C⁻¹) := by grind
    rw [e]; exact p
  rw [most_div a]
  have e : ((z*r)*(z*r)/(6*D))*m/C = z*z*((r*r/(6*D))*m/C) := by grind
  rw [e]

/-! ## A fire that grows more slowly than the body. The fire is c × weight^¾: with s⁴ for the weight it is c × s³ -/

/-- sixteen times the weight burns exactly eight times as much -/
theorem eight_for_sixteen (c s : Rat) :
    (2*s)*(2*s)*(2*s)*(2*s) = 16*(s*s*s*s) ∧ c*((2*s)*(2*s)*(2*s)) = 8*(c*(s*s*s)) := by
  constructor <;> grind

/-- and each part of it burns exactly half as much -/
theorem half_for_each (c s : Rat) (hs : s ≠ 0) :
    c*((2*s)*(2*s)*(2*s)) / ((2*s)*(2*s)*(2*s)*(2*s)) = 1/2 * (c*(s*s*s) / (s*s*s*s)) := by grind

/-- the same share f of fat, of which a kilogram holds E, lasts twice as long where each part burns half as much -/
theorem lasts_twice (f E b : Rat) (hb : b ≠ 0) : f*E/(1/2*b) = 2*(f*E/b) := by grind

/-- weight t¹² has a fire of c t⁹ and a skin of k t⁸, so with t twice as large it is 4,096 times heavier, burns 512 times as
    much through 256 times the skin, and is only twice as much warmer than the air -/
theorem hardly_warmer (c k h t : Rat) (hk : k ≠ 0) (hh : h ≠ 0) (ht : t ≠ 0) :
    (2*t)^12 = 4096*t^12 ∧ c*(2*t)^9 = 512*(c*t^9) ∧ k*(2*t)^8 = 256*(k*t^8)
    ∧ c*(2*t)^9/(k*(2*t)^8*h) = 2*(c*t^9/(k*t^8*h)) := by
  refine ⟨by grind, by grind, by grind, by grind⟩

/-- a copy z times longer that burns b in every part is z times as much warmer, so it stays within the room it has exactly up to
    room ÷ (how much warmer it is now) -/
theorem too_hot_at (b k h L z room : Rat) (hb : 0 < b) (hk : 0 < k) (hh : 0 < h) (hL : 0 < L) (hz : z ≠ 0) :
    b*((z*L)*(z*L)*(z*L))/(k*((z*L)*(z*L))*h) ≤ room ↔ z ≤ room/(b*(L*L*L)/(k*(L*L)*h)) := by
  have hkh : 0 < k*h := Rat.mul_pos hk hh
  have e0 : b*(L*L*L)/(k*(L*L)*h) = b*L*(k*h)⁻¹ := by grind
  have a : 0 < b*(L*L*L)/(k*(L*L)*h) := by
    rw [e0]; exact Rat.mul_pos (Rat.mul_pos hb hL) (Rat.inv_pos.mpr hkh)
  rw [most_div a]
  have e : b*((z*L)*(z*L)*(z*L))/(k*((z*L)*(z*L))*h) = z*(b*(L*L*L)/(k*(L*L)*h)) := by grind
  rw [e]

/-! ## A heart that beats more slowly in a bigger body. The weight is s⁴ and the pulse c ÷ s -/

/-- sixteen times the weight beats exactly half as often -/
theorem half_as_often (c s : Rat) (hs : s ≠ 0) :
    (2*s)*(2*s)*(2*s)*(2*s) = 16*(s*s*s*s) ∧ c/(2*s) = 1/2 * (c/s) := by
  constructor <;> grind

/-- and waits exactly twice as long between two beats. m is one minute -/
theorem twice_the_wait (m f : Rat) (hf : f ≠ 0) : m/(1/2*f) = 2*(m/f) := by grind

/-- a beat that moves the same share b of the body moves eight times the blood each minute: as much more as the fire needs -/
theorem blood_keeps_up (b c k s : Rat) (hs : s ≠ 0) :
    b*((2*s)*(2*s)*(2*s)*(2*s)) * (c/(2*s)) = 8*(b*(s*s*s*s) * (c/s)) ∧ k*((2*s)*(2*s)*(2*s)) = 8*(k*(s*s*s)) := by
  constructor <;> grind

/-- so what one beat brings to one kilogram, fire ÷ weight ÷ pulse, is the same at every size -/
theorem same_each_beat (k c s t : Rat) (hc : c ≠ 0) (hs : s ≠ 0) (ht : t ≠ 0) :
    k*(s*s*s)/(s*s*s*s)/(c/s) = k*(t*t*t)/(t*t*t*t)/(c/t) := by grind

/-- the same number N of beats lasts exactly twice as long in a heart that beats half as often -/
theorem lives_twice (N f : Rat) (hf : f ≠ 0) : N/(1/2*f) = 2*(N/f) := by grind

/-! ## A chest that fills more slowly in a bigger body, and at sea. The weight is s⁴, the breaths c ÷ s, the pulse h ÷ s -/

/-- a breath n times deeper, taken n times less often, moves the same air each minute -/
theorem deep_and_slow (n V f : Rat) (hn : n ≠ 0) : (n*V)*(f/n) = V*f := by grind

/-- the heartbeats in one breath, pulse ÷ breaths, are as many at every size -/
theorem same_beats_each_breath (h c s t : Rat) (hc : c ≠ 0) (hs : s ≠ 0) (ht : t ≠ 0) :
    (h/s)/(c/s) = (h/t)/(c/t) := by grind

/-- and the share that is kept of what is breathed in, fire ÷ (breath × breaths × what a unit of air can give), is the same at every size -/
theorem same_share_kept (k b c o s t : Rat) (hb : b ≠ 0) (hc : c ≠ 0) (ho : o ≠ 0) (hs : s ≠ 0) (ht : t ≠ 0) :
    k*(s*s*s)/(b*(s*s*s*s)*(c/s)*o) = k*(t*t*t)/(b*(t*t*t*t)*(c/t)*o) := by grind

/-! ## One body: lungs, blood and fire. A pump moves b for each part of the weight s⁴, c ÷ s times a minute, and each part of that gives up o -/

/-- a pump that just feeds the fire at one size s feeds it at every size t, with nothing changed but its pace: true for lungs and for a heart -/
theorem one_deal_for_all (k b c o s t : Rat) (hs : s ≠ 0) (ht : t ≠ 0) (h : b*(s*s*s*s)*(c/s)*o = k*(s*s*s)) :
    b*(t*t*t*t)*(c/t)*o = k*(t*t*t) := by
  have e : b*c*o = k := by
    have h3 : (s*s*s) ≠ 0 := by grind
    have : (b*c*o - k)*(s*s*s) = 0 := by grind
    grind
  grind

/-- what a pump could bring over what the fire uses is the same at every size, for the lungs (a) and for the blood (b), and so is the smaller of the two -/
theorem same_room_to_spare (k a b c h s t : Rat) (hk : k ≠ 0) (hs : s ≠ 0) (ht : t ≠ 0) :
    min (a*(s*s*s*s)*(c/s)/(k*(s*s*s))) (b*(s*s*s*s)*(h/s)/(k*(s*s*s)))
      = min (a*(t*t*t*t)*(c/t)/(k*(t*t*t))) (b*(t*t*t*t)*(h/t)/(k*(t*t*t))) := by
  have e : ∀ x y z : Rat, z ≠ 0 → x*(z*z*z*z)*(y/z)/(k*(z*z*z)) = x*y/k := by intro x y z hz; grind
  rw [e a c s hs, e b h s hs, e a c t ht, e b h t ht]

/-- sixteen times the weight: a beat, a breath, and the time in which the fire uses up as much as the body weighs, all last exactly twice as long -/
theorem all_twice_as_long (h c k s : Rat) (hh : h ≠ 0) (hc : c ≠ 0) (hk : k ≠ 0) (hs : s ≠ 0) :
    1/(h/(2*s)) = 2*(1/(h/s)) ∧ 1/(c/(2*s)) = 2*(1/(c/s))
    ∧ ((2*s)*(2*s)*(2*s)*(2*s))/(k*((2*s)*(2*s)*(2*s))) = 2*((s*s*s*s)/(k*(s*s*s))) := by
  refine ⟨?_, ?_, ?_⟩ <;> grind

/-! ## One breath held. The weight is s⁴ and the fire k × s³; b, m and a are what blood, muscle and lungs take along for each part of the weight -/

/-- twice the red stuff in the blood holds exactly twice the oxygen -/
theorem twice_as_rich (g h : Rat) : g*(2*h) = 2*(g*h) := by grind

/-- sixteen times the weight takes along exactly sixteen times the oxygen -/
theorem sixteen_times_aboard (b s : Rat) : b*((2*s)*(2*s)*(2*s)*(2*s)) = 16*(b*(s*s*s*s)) := by grind

/-- three stores together grow as the weight, like each of them -/
theorem three_tanks (b m a s : Rat) :
    b*(s*s*s*s) + m*(s*s*s*s) + a*(s*s*s*s) = (b+m+a)*(s*s*s*s)
    ∧ (b+m+a)*((2*s)*(2*s)*(2*s)*(2*s)) = 16*((b+m+a)*(s*s*s*s)) := by
  constructor <;> grind

/-- so with sixteen times the weight they last exactly twice as long; and so does twice the store, or half the fire -/
theorem stays_twice (o k s : Rat) (hk : k ≠ 0) (hs : s ≠ 0) :
    o*((2*s)*(2*s)*(2*s)*(2*s))/(k*((2*s)*(2*s)*(2*s))) = 2*(o*(s*s*s*s)/(k*(s*s*s)))
    ∧ (2*o)*(s*s*s*s)/(k*(s*s*s)) = 2*(o*(s*s*s*s)/(k*(s*s*s)))
    ∧ o*(s*s*s*s)/((1/2*k)*(s*s*s)) = 2*(o*(s*s*s*s)/(k*(s*s*s))) := by
  refine ⟨?_, ?_, ?_⟩ <;> grind

/-! ## Asleep. r is what an hour awake costs, in hours of sleep; y and h are the years of a life and the hours of a night -/

/-- 24 r / (1 + r) hours asleep pay for the rest of the day exactly, and are always fewer than 24 -/
theorem the_day_closes (r : Rat) (h : 0 < r) :
    24*r/(1+r) = r*(24 - 24*r/(1+r)) ∧ 24*r/(1+r) < 24 := by
  have p : 0 < 1 + r := by grind
  have q : 1 + r ≠ 0 := by grind
  refine ⟨by grind, ?_⟩
  rw [Rat.div_lt_iff p]; grind

/-- twice the life, with the same nights, is exactly twice the time asleep -/
theorem twice_the_life (y h : Rat) : (2*y)*h/24 = 2*(y*h/24) := by grind

/-! ## Seeing. x is the length of an eye and k its depth for that; g a grain, f the depth, a the angle that one grain covers -/

/-- twice as long and built alike is exactly twice as deep -/
theorem twice_as_deep (k x : Rat) : k*(2*x) = 2*(k*x) := by grind

/-- twice as deep, the same grain covers exactly half the angle -/
theorem twice_as_deep_half_the_angle (g f : Rat) : g/(2*f) = (g/f)/2 := by grind

/-- half the angle, exactly twice as many pairs of stripes -/
theorem half_the_angle_twice_as_sharp (a : Rat) : 1/(2*(a/2)) = 2*(1/(2*a)) := by grind

/-- twice as far away, the finest stripe is exactly twice as wide -/
theorem twice_as_far (x a : Rat) : (2*x)*a = 2*(x*a) := by grind

/-- an eye of many lenses, each as small as light allows: l² = w R, where w is half a wave and R the radius.
    A lens twice as wide goes with four times the radius -/
theorem four_times_the_eye (l w R : Rat) (h : l*l = w*R) : (2*l)*(2*l) = w*(4*R) := by grind

/-- the angle t that it sees is no smaller than the step from one lens to the next, D/R, and no smaller than the blur of one lens, w/D.
    So, whatever the lens, its square is never below w/R -/
theorem light_sets_a_floor (D R w t : Rat) (hD : 0 < D) (hR : 0 < R) (hw : 0 ≤ w)
    (step : D/R ≤ t) (blur : w/D ≤ t) : w/R ≤ t*t := by
  have a : 0 ≤ D/R := by
    rw [Rat.div_def]; exact Rat.mul_nonneg (Rat.le_of_lt hD) (Rat.le_of_lt (Rat.inv_pos.2 hR))
  have b : 0 ≤ w/D := by
    rw [Rat.div_def]; exact Rat.mul_nonneg hw (Rat.le_of_lt (Rat.inv_pos.2 hD))
  have e : w/R = (D/R)*(w/D) := by grind
  have p : (D/R)*(w/D) ≤ t*(w/D) := Rat.mul_le_mul_of_nonneg_right step b
  have q : t*(w/D) ≤ t*t := Rat.mul_le_mul_of_nonneg_left blur (Rat.le_trans a step)
  rw [e]; exact Rat.le_trans p q

/-! ## Hearing. d is the way from ear to ear, c the speed of sound, f a tone -/

/-- twice the way, exactly twice as late at the far ear -/
theorem twice_the_way_twice_as_late (d c : Rat) : (2*d)/c = 2*(d/c) := by grind

/-- the tone c/d has a wave exactly as long as the way from ear to ear; for half the way it is exactly twice the tone -/
theorem the_wave_that_fits (d c : Rat) (hd : d ≠ 0) (hc : c ≠ 0) : c/(c/d) = d ∧ c/(d/2) = 2*(c/d) := by
  constructor <;> grind

/-- twice the tone, exactly half the wave -/
theorem twice_the_tone_half_the_wave (c f : Rat) : c/(2*f) = (c/f)/2 := by grind

/-- round half the head fit as many waves, if the tone is exactly twice as high -/
theorem half_the_head_twice_the_tone (d c f : Rat) : (d/2)*(2*f)/c = d*f/c := by grind

/-! ## Smelling. m is what the wind carries in each metre, u the wind, K the faintest scent that the nose still tells, x a distance;
    near its source a scent spreads like a cone, so x metres on it fills an area of c·x² -/

/-- twice the wind, exactly half the scent in each metre of it -/
theorem twice_the_wind_half_the_scent (N u : Rat) : N/(2*u) = (N/u)/2 := by grind

/-- a nose that needs half as much still smells it when it is spread over exactly twice the area -/
theorem half_as_much_over_twice_the_area (m K : Rat) : m/(K/2) = 2*(m/K) := by grind

/-- where the scent fills the area m/K at the distance x, a nose a hundred times finer smells it at exactly ten times x -/
theorem a_hundred_times_finer_ten_times_as_far (m K c x : Rat) (h : c*x^2 = m/K) : c*(10*x)^2 = m/(K/100) := by grind

/-- four times the wind reaches a nose only half as far away, and gets there in an eighth of the time -/
theorem four_times_the_wind (m K c x u : Rat) (h : c*x^2 = m/(u*K)) : c*(x/2)^2 = m/(4*u*K) ∧ (x/2)/(4*u) = (x/u)/8 := by
  constructor <;> grind

/-! ## Walking. L is the length of a leg, g how hard the ground pulls, t the time of a swing, k a number that is the same for every leg;
    a leg that hangs swings by k·L = g·t². A body that goes over a stiff leg at the speed v needs v²/L of the pull -/

/-- a leg four times as long takes exactly twice as long for its swing -/
theorem four_times_the_leg_twice_the_swing (k L g t : Rat) (law : k*L = g*t^2) : k*(4*L) = g*(2*t)^2 := by grind

/-- to bring the same leg forward in half the time takes exactly four times the pull -/
theorem four_times_the_pull_half_the_time (k L g t : Rat) (law : k*L = g*t^2) : k*L = (4*g)*(t/2)^2 := by grind

/-- a is the time in the air and s its share of the stride: half the share makes the stride exactly twice as long -/
theorem half_the_share_in_the_air_twice_the_stride (a s : Rat) : a/(s/2) = 2*(a/s) := by grind

/-- its weight holds it on the arc exactly as long as v² is no more than g·L; with four times the leg, exactly up to twice the speed -/
theorem four_times_the_leg_twice_as_fast (v g L : Rat) (hL : 0 < L) :
    (v^2/L ≤ g ↔ v^2 ≤ g*L) ∧ (v^2 = g*L → (2*v)^2 = g*(4*L)) := by
  constructor
  · exact div_most hL
  · intro h; grind

end Growing
