/- Underwing: what is proved behind each step.
   Two kinds of proof. UNITS: every chain, from the smallest scale to the largest, passes the right kind of
   quantity on at every step. SHAPE: what each law must do for every value, not only the ones on the page.
   Lean does not check that a law is true of nature, nor the measured numbers. -/

/-! ## Units. A quantity's kind = powers of metre, kilogram, second, ampere. -/
structure U where
  m : Int
  kg : Int
  s : Int
  a : Int
deriving DecidableEq, Repr
def U.mul (x y : U) : U := ⟨x.m + y.m, x.kg + y.kg, x.s + y.s, x.a + y.a⟩
def U.pow (x : U) (n : Int) : U := ⟨n * x.m, n * x.kg, n * x.s, n * x.a⟩
def U.div (x y : U) : U := x.mul (y.pow (-1))
infixl:70 " ⬝ " => U.mul
infixl:70 " ⧸ " => U.div
namespace U
def one : U := ⟨0,0,0,0⟩
def len : U := ⟨1,0,0,0⟩
def mass : U := ⟨0,1,0,0⟩
def time : U := ⟨0,0,1,0⟩
def amp : U := ⟨0,0,0,1⟩
def area := len.pow 2
def speed := len ⧸ time
def grav := len ⧸ time.pow 2
def force := mass ⬝ grav
def energy := force ⬝ len
def power := energy ⧸ time
def press := force ⧸ area
def tension := force ⧸ len
def dens := mass ⧸ len.pow 3
def visc := press ⬝ time
def kin := area ⧸ time
def volt := power ⧸ amp
def ohm := volt ⧸ amp
def cond := one ⧸ (ohm ⬝ len)
end U
open U
/-- a law: what goes in, multiplied out, must be what comes out -/
def ok (ins : U) (out : U) : Bool := ins == out

theorem units_hairs :
    ok (energy ⧸ len.pow 2) tension ∧ ok (tension ⬝ len) force ∧ ok (force ⬝ (one ⧸ area)) press
    ∧ ok (press ⬝ area) force ∧ ok (force ⧸ (mass ⬝ grav)) one := by decide
theorem units_layers :
    ok (one ⬝ len) len ∧ ok (len ⧸ len) one ∧ ok (len ⧸ one) len := by decide
theorem units_twist :
    ok (len ⧸ one) len ∧ ok (one ⬝ len) len ∧ ok (len ⧸ len) one ∧ ok ((energy ⧸ area) ⬝ one ⬝ area) energy := by decide
theorem units_dry :
    ok (tension ⧸ len) press ∧ ok (area ⧸ area) one ∧ ok ((tension ⬝ len) ⧸ (dens ⬝ len.pow 3 ⬝ grav)) one
    ∧ ok (press ⧸ dens) (speed.pow 2) ∧ ok (len ⧸ grav) (time.pow 2) := by decide
theorem units_shark :
    ok (visc ⧸ dens) kin ∧ ok (kin ⧸ speed) len ∧ ok (len ⧸ len) one
    ∧ ok (dens ⬝ speed.pow 2 ⬝ area) force ∧ ok (force ⬝ len) energy ∧ ok (power ⧸ speed) force := by decide
theorem units_cone :
    ok (one ⧸ len) (len.pow (-1)) ∧ ok (one ⧸ len.pow (-1)) len ∧ ok (len.pow (-1) ⬝ len) one ∧ ok (len ⬝ one) len ∧ ok (len ⧸ len.pow 2) (len.pow (-1)) ∧ ok (time ⬝ one) time := by decide
theorem units_cells :
    ok (volt ⬝ one) volt ∧ ok (volt ⧸ ohm) amp ∧ ok (one ⧸ (cond ⬝ len)) ohm
    ∧ ok (amp ⧸ (cond ⬝ len.pow 2)) (volt ⧸ len) ∧ ok (amp ⧸ (cond ⬝ (volt ⧸ len))) area := by decide
theorem units_wings :
    ok ((mass ⬝ grav) ⧸ area) press ∧ ok (press ⧸ dens) (speed.pow 2) ∧ ok (speed ⧸ len) (one ⧸ time)
    ∧ ok ((len ⧸ speed) ⬝ speed) len ∧ ok (len ⧸ time) speed := by decide
theorem units_vessels :
    ok (len ⬝ one) len ∧ ok (visc ⬝ (len.pow 3 ⧸ time) ⬝ len ⧸ len.pow 4) press ∧ ok (press ⬝ (len.pow 3 ⧸ time)) power := by decide
theorem units_tree :
    ok (tension ⧸ len) press ∧ ok (visc ⬝ speed ⧸ area) (press ⧸ len) ∧ ok (dens ⬝ grav) (press ⧸ len)
    ∧ ok (press ⧸ (press ⧸ len)) len := by decide
theorem units_made :
    ok (press ⧸ (dens ⬝ grav)) len ∧ ok (press ⬝ len.pow 4) (force ⬝ area)
    ∧ ok ((force ⬝ area) ⧸ len.pow 2) force ∧ ok (speed ⬝ grav) (power ⧸ mass)
    ∧ ok ((energy ⧸ mass) ⧸ (power ⧸ mass)) time := by decide
theorem units_bamboo :
    ok (press ⬝ one) press ∧ ok (press ⬝ len.pow 4) (force ⬝ area) ∧ ok (force ⬝ len.pow 3 ⧸ (force ⬝ area)) len
    ∧ ok ((force ⬝ area) ⧸ (force ⧸ len)) (len.pow 3) := by decide
theorem units_bone :
    ok (len ⧸ len) one ∧ ok ((force ⬝ len) ⧸ press) (len.pow 3) ∧ ok (dens ⬝ area ⬝ len) mass := by decide
theorem units_shake :
    ok (tension ⬝ len) force ∧ ok (len ⬝ (one ⧸ time).pow 2) grav ∧ ok (force ⧸ grav) mass
    ∧ ok (tension ⧸ (dens ⬝ len ⬝ len ⬝ grav)) one ∧ ok (energy ⧸ energy) one := by decide
/-- jumpers: energy for each kilogram is a speed squared; speed ÷ time is a push; speed² ÷ gravity is a height -/
theorem units_jump :
    ok (energy ⧸ mass) (speed.pow 2) ∧ ok ((energy ⧸ mass) ⬝ mass) energy ∧ ok ((speed ⧸ time) ⧸ grav) one ∧ ok (speed.pow 2 ⧸ grav) len ∧ ok (len ⧸ len) one := by decide
/-- suckers: pressure × area is a force; density × speed² is a pressure -/
theorem units_suck :
    ok (dens ⬝ grav ⬝ len) press ∧ ok (press ⬝ area) force ∧ ok (force ⧸ (mass ⬝ grav)) one ∧ ok (dens ⬝ speed.pow 2) press ∧ ok ((force ⧸ (dens ⬝ area))) (speed.pow 2) := by decide
/-- brick walls: glue × length ÷ thickness is a strength; strength × slide is a toughness; toughness × stiffness ÷ strength² is a length -/
theorem units_brick :
    ok (len ⧸ len) one ∧ ok (press ⬝ (len ⧸ len)) press ∧ ok (press ⬝ len) (energy ⧸ area) ∧ ok ((energy ⧸ area) ⬝ press ⧸ press.pow 2) len
    ∧ ok ((force ⧸ press).pow 1) area ∧ ok (mass ⧸ (dens ⬝ area)) len := by decide
/-- the joining laws: angle to angle, force to force, force × arm, pressure × area, tension ÷ width, weight ÷ gravity, volts to speed -/
theorem units_join :
    ok one one ∧ ok force force ∧ ok (force ⬝ len) energy ∧ ok (press ⬝ area) force ∧ ok (tension ⧸ len) press
    ∧ ok (force ⧸ grav) mass ∧ ok (len ⬝ one) len ∧ ok ((cond ⬝ time ⧸ len) ⬝ len ⬝ volt ⬝ volt ⧸ (len ⬝ visc)) speed
    ∧ ok ((cond ⬝ time) ⬝ (volt ⧸ len).pow 2) press := by decide
/-- the check can fail: a colour is a length, and no colour can carry a weight -/
theorem wrong_link_is_caught : ok len force = false := by decide

/-! ## Shape. Fractions stand for any measured value. -/
section
variable (a b c d k n p q r s w x y : Rat)

theorem mul_nn {x y : Rat} (hx : 0 ≤ x) (hy : 0 ≤ y) : 0 ≤ x * y := Rat.mul_nonneg hx hy
theorem sq_nn (x : Rat) : 0 ≤ x * x := by
  rcases Rat.le_total (a := 0) (b := x) with h | h
  · exact mul_nn h h
  · have : x * x = (-x) * (-x) := by grind
    rw [this]; exact mul_nn (by grind) (by grind)

/-- gecko: halve the gap and the molecular glue is four times stronger -/
theorem glue_gap (h : d ≠ 0) : a / ((d/2)*(d/2)) = 4 * (a / (d*d)) := by grind
/-- gecko: split one tip of width b into n×n tips, each n times narrower: n times the pull -/
theorem split_tips (h : n ≠ 0) : (n*n) * (w * (b/n)) = n * (w*b) := by grind
/-- drop: with a share f touching, the drop's edge sits between the wax's own angle and a perfect ball -/
theorem drop_between (f c : Rat) (h0 : 0 ≤ f) (h1 : f ≤ 1) (hc : -1 ≤ c) :
    -1 ≤ f*(c+1) - 1 ∧ f*(c+1) - 1 ≤ c := by
  have h2 := mul_nn h0 (show 0 ≤ c+1 by grind)
  have h3 := mul_nn (show 0 ≤ 1-f by grind) (show 0 ≤ c+1 by grind)
  constructor <;> grind
/-- rain: a pore four times narrower keeps out drops twice as fast -/
theorem rain_pore (v g : Rat) (hg : g ≠ 0) (h : v*v = p/g) : (2*v)*(2*v) = p/(g/4) := by grind
/-- drop: on the same leaf, half the pull downhill needs a time whose square is double -/
theorem slower_downhill (T g l : Rat) (hg : g ≠ 0) (h : T = 2*l/g) : 2*T = 2*l/(g/2) := by grind
/-- cone: a scale that bends twice as much needs only half its full bend to open the same gap -/
theorem open_sooner (s l : Rat) (hl : l ≠ 0) (hk : k ≠ 0) : (2*s/(l*l))/(2*k) = ((2*s/(l*l))/k)/2 := by grind
/-- layers: water in the gaps can only make the colour longer -/
theorem wetter_is_redder (hn : 0 ≤ d) (h : c ≤ k) : 2*(a + c*d) ≤ 2*(a + k*d) := by
  have := mul_nn (show 0 ≤ k-c by grind) hn; grind
/-- layers that swell too: x more of each solid layer, all of it water (w), while the gaps fill from c to k -/
theorem soaked_is_redder (hd : 0 ≤ d) (h : c ≤ k) (hx : 0 ≤ x) (hw : 0 ≤ w) : 2*(a + c*d) ≤ 2*((a + w*x) + k*d) := by
  have := mul_nn (show 0 ≤ k-c by grind) hd; have := mul_nn hw hx; grind
/-- One layer, or many multiplied together: the four numbers of a clear stack [[a, i b], [i c, d]]. -/
structure Stack where
  a : Rat
  b : Rat
  c : Rat
  d : Rat
def Stack.then (x y : Stack) : Stack := ⟨x.a*y.a - x.b*y.c, x.a*y.b + x.b*y.d, x.c*y.a + x.d*y.c, x.d*y.d - x.c*y.b⟩
/-- a clear layer: n bends the light, co and si are the cosine and sine of its thickness in waves -/
def clear (l : Rat × Rat × Rat) : Prop := l.1 ≠ 0 ∧ l.2.1*l.2.1 + l.2.2*l.2.2 = 1
def layer (l : Rat × Rat × Rat) : Stack := ⟨l.2.1, l.2.2/l.1, l.1*l.2.2, l.2.1⟩
def pile (ls : List (Rat × Rat × Rat)) : Stack := ls.foldr (fun l s => (layer l).then s) ⟨1, 0, 0, 1⟩
theorem keeps_light (ls : List (Rat × Rat × Rat)) (h : ∀ l ∈ ls, clear l) :
    (pile ls).a*(pile ls).d + (pile ls).b*(pile ls).c = 1 := by
  induction ls with
  | nil => show (1:Rat)*1 + 0*0 = 1; grind
  | cons l ls ih =>
    have h1 := ih (fun m hm => h m (List.mem_cons_of_mem _ hm))
    obtain ⟨hn, hc⟩ := h l List.mem_cons_self
    have e : pile (l :: ls) = (layer l).then (pile ls) := rfl
    rw [e]
    simp only [Stack.then, layer]
    generalize (pile ls).a = A at *
    generalize (pile ls).b = B at *
    generalize (pile ls).c = C at *
    generalize (pile ls).d = D at *
    have hq : l.2.2/l.1*(l.1*l.2.2) = l.2.2*l.2.2 := by grind
    grind
/-- layers: however many clear layers are piled up, the light sent back (left) is less than the light that
    arrives (right). g bends the light on both sides. Lost light would only lower it further. -/
theorem never_all (ls : List (Rat × Rat × Rat)) (h : ∀ l ∈ ls, clear l) (g : Rat) (hg : 0 < g) :
    let s := pile ls
    (g*s.a - g*s.d)*(g*s.a - g*s.d) + (g*g*s.b - s.c)*(g*g*s.b - s.c)
      < (g*s.a + g*s.d)*(g*s.a + g*s.d) + (g*g*s.b + s.c)*(g*g*s.b + s.c) := by
  intro s
  have k : s.a*s.d + s.b*s.c = 1 := keeps_light ls h
  have p : 0 < g*g := Rat.mul_pos hg hg
  have e : (g*s.a + g*s.d)*(g*s.a + g*s.d) + (g*g*s.b + s.c)*(g*g*s.b + s.c)
      = ((g*s.a - g*s.d)*(g*s.a - g*s.d) + (g*g*s.b - s.c)*(g*g*s.b - s.c)) + 4*(g*g)*(s.a*s.d + s.b*s.c) := by grind
  rw [e, k]; grind
/-- a flash: four times the light is seen exactly twice as far -/
theorem light_reach (x : Rat) (h : x*x = k*q) : (2*x)*(2*x) = k*(4*q) := by grind
/-- twist: plain light is half left-turning, half right-turning. A twist sends back a share s of one half
    and none of the other, so never more than half of it all -/
theorem at_most_half (s : Rat) (h : s ≤ 1) : (1/2)*s + (1/2)*0 ≤ 1/2 := by grind
/-- shark: no rib saves more than k, and only ribs exactly b layers wide reach it -/
theorem best_rib (hk : 0 < k) : k * (1 - (x-b)*(x-b)) ≤ k ∧ (k * (1 - (x-b)*(x-b)) = k → x = b) := by
  have h := mul_nn (Rat.le_of_lt hk) (sq_nn (x-b))
  have e : k * (1 - (x-b)*(x-b)) = k - k * ((x-b)*(x-b)) := by grind
  refine ⟨by rw [e]; grind, fun h2 => ?_⟩
  have h3 : k * ((x-b)*(x-b)) = 0 := by grind
  rcases Rat.mul_eq_zero.mp h3 with h4 | h4
  · grind
  · rcases Rat.mul_eq_zero.mp h4 with h5 | h5 <;> grind
/-- cone: if both sides shrink alike nothing bends -/
theorem no_difference_no_bend (s h : Rat) : k * (s - s) / h = 0 := by grind
/-- cone: x is the ratio of the layers' thickness, y of their stiffness. The bend is 6(1+x)² over
    3(1+x)² + (1+xy)(x² + 1/xy), times difference over thickness. It is never more than 3/2 of that.
    (Both sides are multiplied by the bottom of the fraction and by xy, which are positive.) -/
theorem bend_limit :
    6*((1+x)*(1+x))*(x*y) ≤ (3/2) * (3*((1+x)*(1+x))*(x*y) + (1 + x*y) * (x*x*(x*y) + 1)) := by
  have h := sq_nn (x*x*y - 1)
  have e : (3/2) * (3*((1+x)*(1+x))*(x*y) + (1 + x*y) * (x*x*(x*y) + 1)) - 6*((1+x)*(1+x))*(x*y)
      = (3/2) * ((x*x*y - 1) * (x*x*y - 1)) := by grind
  have p := mul_nn (show (0:Rat) ≤ 3/2 by grind) h
  grind
/-- cells: rows add, however they are cut -/
theorem rows_add (v : Rat) (m n : Nat) : ((m + n : Nat) : Rat) * v = m*v + n*v := by
  rw [Rat.natCast_add]; grind
/-- wings: four times the load falls exactly twice as fast -/
theorem load_speed (v : Rat) (h : v*v = k*q) : (2*v)*(2*v) = k*(4*q) := by grind
/-- vessels: when upkeep and pumping are balanced, flow follows the cube of the width, so the cubes add at a split -/
theorem cubes_add (Q Q1 Q2 r0 r1 r2 : Rat) (h0 : Q = k*(r0*r0*r0)) (h1 : Q1 = k*(r1*r1*r1)) (h2 : Q2 = k*(r2*r2*r2))
    (hQ : Q = Q1 + Q2) (hk : k ≠ 0) : r0*r0*r0 = r1*r1*r1 + r2*r2*r2 := by
  have h : k*(r0*r0*r0 - (r1*r1*r1 + r2*r2*r2)) = 0 := by grind
  rcases Rat.mul_eq_zero.mp h with h | h
  · exact absurd h hk
  · grind
/-- tree: friction can only cost height -/
theorem friction_costs (P g f H H' : Rat) (hg : 0 < g) (hf : 0 ≤ f) (h' : 0 ≤ H') (h1 : H*g = P) (h2 : H'*(g+f) = P) :
    H' ≤ H := by
  have h3 := mul_nn h' hf
  have h4 : 0 ≤ (H - H') * g := by grind
  rcases Rat.le_total (a := H') (b := H) with h | h
  · exact h
  · have h5 := mul_nn (show 0 ≤ H' - H by grind) (Rat.le_of_lt hg)
    have h6 : (H - H') * g = 0 := by grind
    rcases Rat.mul_eq_zero.mp h6 with h | h
    · grind
    · grind
/-- tube: with the same material, a tube is always at least as stiff as a rod. (A, B = outer and inner radius squared) -/
theorem tube_beats_rod (A B : Rat) (hB : 0 ≤ B) (h : B ≤ A) : (A-B)*(A-B) ≤ A*A - B*B := by
  have := mul_nn hB (show 0 ≤ A-B by grind); grind
/-- bamboo: twice as tall needs eight times the stiffness -/
theorem twice_as_tall (H E : Rat) (h : H*H*H = k*E) : (2*H)*(2*H)*(2*H) = k*(8*E) := by grind
/-- a body a quarter as wide must shake exactly twice as fast for the same whip -/
theorem small_shakes_fast : (r/4) * ((2*w)*(2*w)) = r * (w*w) := by grind
/-- however hard it shakes, never less than the trapped share d is left (c ÷ whip is what the shake can still reduce) -/
theorem never_dry (hc : 0 ≤ c) : d ≤ d + c := by grind
/-- join: if every spacing shrinks by a share, the colour shrinks by exactly the same share -/
theorem same_share : 2*(n*(d*(1-s))) = (1-s)*(2*(n*d)) := by grind
/-- join: folding a wing (c is the cosine, between 0 and 1) never lightens its load -/
theorem fold_loads (h1 : c ≤ 1) (hq : 0 ≤ q) : q * c ≤ q := by
  have := mul_nn hq (show 0 ≤ 1-c by grind); grind
/-- join: part of a pad never holds more than all of it -/
theorem share_of_all (h1 : s ≤ 1) (hp : 0 ≤ p) : p * s ≤ p := by
  have := mul_nn hp (show 0 ≤ 1-s by grind); grind
/-- join: twice the volts do exactly four times as much -/
theorem twice_volts : k * ((2*w)*(2*w)) = 4 * (k * (w*w)) := by grind
/-- join: slip x can only lower the rubbing r (r' is what is left: r' (1 + x) = r) -/
theorem slip_helps (r' : Rat) (hx : 0 ≤ x) (h' : 0 ≤ r') (h : r' * (1 + x) = r) : r' ≤ r := by
  have := mul_nn h' hx; grind
/-- glare: whatever the share that bounces, two clear sides never pass more than one -/
theorem two_sides (h0 : 0 ≤ r) (h1 : r ≤ 1) : (1-r)*(1-r) ≤ 1-r := by
  have := mul_nn h0 (show 0 ≤ 1-r by grind); grind
/-- seeds: a forest moves one landing per generation, no faster -/
theorem forest_speed (D T : Rat) (g : Nat) (hT : T ≠ 0) (hg : (g:Rat) ≠ 0) : (g*D)/(g*T) = D/T := by grind
/-- jumpers: at the same energy for each kilogram e, the take-off speed is the same for a flea and a horse (v² = 2 e, whatever the mass) -/
theorem same_speed_any_size (e v m₁ m₂ E₁ E₂ : Rat) (h1 : E₁ = e*m₁) (h2 : E₂ = e*m₂) (hv : v*v = 2*e) :
    v*v*m₁ = 2*E₁ ∧ v*v*m₂ = 2*E₂ := by constructor <;> grind
/-- jumpers: whatever the air takes, the real height is never more than the height without air -/
theorem air_only_lowers (H s : Rat) (hH : 0 ≤ H) (hs : 0 ≤ s) : H*(1-s) ≤ H := by
  have := mul_nn hH hs; grind
/-- suckers: the deeper it goes, the more the water outside can push -/
theorem deeper_more (A0 w z₁ z₂ : Rat) (hw : 0 ≤ w) (hz : z₁ ≤ z₂) : A0 + w*z₁ ≤ A0 + w*z₂ := by
  have := mul_nn hw (show 0 ≤ z₂ - z₁ by grind); grind
/-- suckers: a stream twice as fast pulls exactly four times as hard -/
theorem twice_speed_four_pull (k u : Rat) : k*((2*u)*(2*u)) = 4*(k*(u*u)) := by grind
/-- brick walls: thinner plates of the same length hold more, until they snap (glue g, overlap L, thickness h) -/
theorem thin_bricks_strong (g L h₁ h₂ s₁ s₂ : Rat) (h1 : s₁*h₁ = g*L) (h2 : s₂*h₂ = g*L) (hh : h₁ = 2*h₂) (h0 : h₂ ≠ 0) : s₂ = 2*s₁ := by grind

/-! ## How the plain steps behave. Each says only what follows from the law as it is written. -/
/-- twice as much in, exactly twice as much out -/
theorem twice (k x : Rat) : k*(2*x) = 2*(k*x) := by grind
/-- half as much below the line, exactly twice as much out -/
theorem half_below (a b : Rat) : a/(b/2) = 2*(a/b) := by grind
/-- twice as much below the line, exactly half as much out -/
theorem twice_below (a b : Rat) : a/(2*b) = (a/b)/2 := by grind
/-- what is added is never less than nothing, so the sum is never less than the rest -/
theorem only_adds (a x : Rat) (hx : 0 ≤ x) : a ≤ a + x := by grind
/-- grow twice in every direction: areas grow 4 times and weights 8, so what an area holds is worth half as much -/
theorem twice_as_big (F W : Rat) : (4*F)/(8*W) = (F/W)/2 := by grind
/-- and each bit of an area carries twice as much -/
theorem twice_as_big_presses (W S : Rat) : (8*W)/(4*S) = 2*(W/S) := by grind
/-- layers: o is one step as light feels it, c the cosine of the angle inside -/
theorem side_is_bluer (o c : Rat) (ho : 0 ≤ o) (hc : c ≤ 1) : 2*(o*c) ≤ 2*o := by
  have := mul_nn ho (show 0 ≤ 1-c by grind); grind
/-- glare: whatever bends light at least as much as air (n ≥ 1) only lengthens the wave it can fool -/
theorem never_shorter (s n : Rat) (hs : 0 ≤ s) (hn : 1 ≤ n) : s ≤ s*n := by
  have := mul_nn hs (show 0 ≤ n-1 by grind); grind
/-- glare: s is the sine of φ. A sine is never more than its angle, so its square is not either;
    q is the share (sin φ ÷ φ)² -/
theorem bumps_never_brighten (R s φ q : Rat) (hR : 0 ≤ R) (hφ : 0 < φ*φ) (hs : s*s ≤ φ*φ) (hq : q*(φ*φ) = s*s) : R*q ≤ R := by
  have q1 : q ≤ 1 := by
    rcases Rat.le_total (a := q) (b := 1) with h | h
    · exact h
    · have h1 := mul_nn (show 0 ≤ q-1 by grind) (Rat.le_of_lt hφ)
      have h2 : (q-1)*(φ*φ) = 0 := by grind
      rcases Rat.mul_eq_zero.mp h2 with h3 | h3 <;> grind
  have := mul_nn hR (show 0 ≤ 1-q by grind); grind
/-- twist: at each point the crack is L = √(1 + y²) times as long as a straight one -/
theorem twist_never_shortens (L y : Rat) (hL : 0 ≤ L) (h : L*L = 1 + y*y) : 1 ≤ L := by
  rcases Rat.le_total (a := 1) (b := L) with h1 | h1
  · exact h1
  · have h2 := mul_nn hL (show 0 ≤ 1-L by grind); have := sq_nn y; grind
/-- drop: tops half as wide, just as far apart, touch a quarter as much -/
theorem half_tops_quarter (k t s : Rat) : k*(((t/2)/s)*((t/2)/s)) = (k*((t/s)*(t/s)))/4 := by grind
/-- drop: twice as wide, its edge grips 2 times as much and it weighs 8 times as much -/
theorem big_drops_roll (g w : Rat) : (2*g)/(8*w) = (g/w)/4 := by grind
/-- shark: the layer d is ν ÷ u. A faster stream u' can only leave a thinner one -/
theorem faster_thinner (ν u u' d d' : Rat) (hu : 0 < u) (h : u ≤ u') (hd : 0 ≤ d') (h1 : d*u = ν) (h2 : d'*u' = ν) : d' ≤ d := by
  have h3 := mul_nn hd (show 0 ≤ u'-u by grind)
  rcases Rat.le_total (a := d') (b := d) with h4 | h4
  · exact h4
  · have h5 := mul_nn (show 0 ≤ d'-d by grind) (Rat.le_of_lt hu)
    have h6 : (d'-d)*u = 0 := by grind
    rcases Rat.mul_eq_zero.mp h6 with h7 | h7 <;> grind
/-- cone: k is the bend, c the cosine at the tip, y how far the tip moves. A strip bent by k lies on a circle 2/k wide -/
theorem tip_in_circle (k c y : Rat) (hk : 0 < k) (hc : -1 ≤ c) (h : y*k = 1 - c) : y ≤ 2/k := by
  have e : (2/k)*k = 2 := by grind
  rcases Rat.le_total (a := y) (b := 2/k) with h1 | h1
  · exact h1
  · have h2 := mul_nn (show 0 ≤ y - 2/k by grind) (Rat.le_of_lt hk)
    have h3 : (y - 2/k)*k = 0 := by grind
    rcases Rat.mul_eq_zero.mp h3 with h4 | h4 <;> grind
/-- cone: s and c are the sine and cosine of the lean, and s c is ½ sin 2φ. No lean turns it more than half of b, and only 45° (s = c) does that -/
theorem best_lean (b s c : Rat) (hb : 0 < b) (h : s*s + c*c = 1) : b*(s*c) ≤ b/2 ∧ (b*(s*c) = b/2 → s = c) := by
  have h1 := mul_nn (Rat.le_of_lt hb) (sq_nn (s-c))
  have e : b*((s-c)*(s-c)) = b - 2*(b*(s*c)) := by grind
  refine ⟨by grind, fun h2 => ?_⟩
  have h3 : b*((s-c)*(s-c)) = 0 := by grind
  rcases Rat.mul_eq_zero.mp h3 with h4 | h4
  · grind
  · rcases Rat.mul_eq_zero.mp h4 with h5 | h5 <;> grind
/-- cells: the two crowds push one after the other (a and b are the logarithms of their ratios) -/
theorem pushes_add (k a b : Rat) : k*(a + b) = k*a + k*b := by grind
/-- wings: fall half as fast through the same height and wind -/
theorem slow_is_far (H v W : Rat) : (H/(v/2))*W = 2*((H/v)*W) := by grind
theorem pow_split (g : Rat) (N n : Nat) : g^(N+n) = g^N * g^n := by
  induction n with
  | zero => simp [Rat.pow_zero]
  | succ n ih => rw [Nat.add_succ, Rat.pow_succ, ih, Rat.pow_succ]; grind
/-- vessels: g is what one split adds. If n splits double the width, then n more always double it again -/
theorem n_splits_double (r g : Rat) (n N : Nat) (h : g^n = 2) : r*g^(N+n) = 2*(r*g^N) := by
  rw [pow_split, h]; grind
/-- vessels: a pipe L of its own radii long. Half as wide is then also half as long -/
theorem half_pipe_eight (k L r : Rat) (h : r ≠ 0) : k*(L*(r/2))/((r/2)*(r/2)*(r/2)*(r/2)) = 8*(k*(L*r)/(r*r*r*r)) := by grind
/-- vessels: the push k Q grows with the flow Q, so the power k Q × Q grows twice over -/
theorem twice_flow_four_power (k Q : Rat) : (k*(2*Q))*(2*Q) = 4*((k*Q)*Q) := by grind
/-- bamboo: c is the cosine of the lean. Leaning chains can only make the fibre softer -/
theorem lean_softens (E c : Rat) (hE : 0 ≤ E) (hc : c*c ≤ 1) : E*((c*c)*(c*c)) ≤ E := by
  have h1 := mul_nn (sq_nn c) (show 0 ≤ 1 - c*c by grind)
  have := mul_nn hE (show 0 ≤ 1 - (c*c)*(c*c) by grind); grind
/-- bamboo: twice as long, it sags eight times as far -/
theorem twice_long_eight_sag (F l E : Rat) : F*((2*l)*(2*l)*(2*l))/(3*E) = 8*(F*(l*l*l)/(3*E)) := by grind
/-- bone: R is the cube of its radius and h the share taken out (q⁴); s is what a solid one would need -/
theorem hollow_is_wider (R h s : Rat) (hR : 0 ≤ R) (hh : 0 ≤ h) (e : R*(1-h) = s) : s ≤ R := by
  have := mul_nn hR hh; grind
/-- bone: a wall eight times as strong lets it be half as wide for the same load (R cubed × strength stays) -/
theorem eight_strong_half_wide (R s : Rat) : ((R/2)*(R/2)*(R/2))*(8*s) = (R*R*R)*s := by grind
/-- brick walls: twice the overlap o costs four times the work -/
theorem twice_overlap_four_work (k o h : Rat) : k*((2*o)*(2*o))/h = 4*(k*(o*o)/h) := by grind
/-- brick walls: put the two laws before into this one (strength g o ÷ h, work g o² ÷ 2h, N rows) and the overlap o is gone -/
theorem overlap_drops_out (E N g o h : Rat) (hg : g ≠ 0) (ho : o ≠ 0) (hh : h ≠ 0) :
    E*(N*(g*(o*o)/(2*h)))/((g*o/h)*(g*o/h)) = E*(N*h)/(2*g) := by grind
/-- join: w is the wall in bores, x the share it dries by -/
theorem dry_only_opens (b w x : Rat) (hb : 0 ≤ b) (hw : 0 ≤ w) (hx : 0 ≤ x) : b ≤ b*(1 + w*x) := by
  have := mul_nn hb (mul_nn hw hx); grind
/-- join: half the pull on an arm twice as long bends it just as much -/
theorem half_pull_long_arm (F a : Rat) : (F/2)*(2*a) = F*a := by grind
/-- join: it stops at a limit L, so it is never more than what bends it -/
theorem never_past (x L : Rat) : min x L ≤ x ∧ min x L ≤ L := by grind

end
#print axioms bend_limit
#print axioms units_cells
#print axioms friction_costs

/-! ## Floating on air, and small shots -/
/-- floats: p² L² d³ = c for a short, thin tube of one wall. A tube a quarter as wide, just as long, bears eight times the pressure -/
theorem quarter_wide_eight (p q d c : Rat) (hd : d ≠ 0) (hp : 0 ≤ p) (hq : 0 ≤ q)
    (h1 : p*p*(d*d*d) = c) (h2 : q*q*((d/4)*(d/4)*(d/4)) = c) : q = 8*p := by
  have h3 : (q - 8*p)*(q + 8*p)*(d*d*d) = 0 := by grind
  have hd3 : d*d*d ≠ 0 := by
    intro h; rcases Rat.mul_eq_zero.mp h with h | h
    · rcases Rat.mul_eq_zero.mp h with h | h <;> exact hd h
    · exact hd h
  rcases Rat.mul_eq_zero.mp h3 with h | h
  · rcases Rat.mul_eq_zero.mp h with h | h <;> grind
  · exact absurd h hd3
/-- floats: the box bears P, and T presses already. What is left is never more than all of it (w is the weight of water, a depth is a pressure times 1/w) -/
theorem push_costs_depth (P T w : Rat) (hT : 0 ≤ T) (hw : 0 ≤ w) : (P - T)*w ≤ P*w := by
  have := mul_nn hT hw; grind
/-- floats: with the share s = (b - w)/(b - g) of gas boxes g in a body b, the whole weighs just what water w does -/
theorem floats_even (b w g s : Rat) (h : s*(b - g) = b - w) : s*g + (1 - s)*b = w := by grind
/-- shots: in slow drag the way is k r². Twice as wide (and eight times as heavy) flies four times as far -/
theorem small_stops_soon (k r : Rat) : k*((2*r)*(2*r)) = 4*(k*(r*r)) := by grind
/-- stings: the same speed in half the time takes half the way -/
theorem half_run_half_time (v t : Rat) : (v*(t/2))/2 = ((v*t)/2)/2 := by grind
/-- stings: a tip half as wide presses four times as hard -/
theorem half_tip_four (F r : Rat) (hr : r ≠ 0) : F/((r/2)*(r/2)) = 4*(F/(r*r)) := by grind
