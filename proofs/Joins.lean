/- Joining any two living things, at any size.
   A chain is a list of laws. Each law takes one kind of quantity and gives another. -/
namespace Joining
variable {K : Type}
/-- `Runs x laws y`: start with a quantity of kind x, follow every law in turn, and end with kind y.
    A law can only be followed if it takes exactly what the one before it gave. -/
inductive Runs : K → List (K × K) → K → Prop
  | done (x : K) : Runs x [] x
  | step {x y z : K} {rest : List (K × K)} : Runs y rest z → Runs x ((x, y) :: rest) z

theorem Runs.append {x y z : K} {a b : List (K × K)} (h : Runs x a y) (g : Runs y b z) : Runs x (a ++ b) z := by
  induction h with
  | done => exact g
  | step _ ih => exact .step (ih g)
/-- any chain can be cut at any law, and both parts still run -/
theorem cut_anywhere {z : K} (a b : List (K × K)) : ∀ {x : K}, Runs x (a ++ b) z → ∃ y, Runs x a y ∧ Runs y b z := by
  induction a with
  | nil => intro x h; exact ⟨x, .done x, h⟩
  | cons l a ih =>
    intro x h
    cases h with
    | step h => obtain ⟨y, p, q⟩ := ih h; exact ⟨y, .step p, q⟩
/-- THE JOIN. Cut one chain after its first laws a, cut another before its last laws d, and put a joining law between
    that takes what a gives (u) and gives what d takes (v). The result runs from the start of the first
    to the end of the second. It is a chain again, so it can be joined again, as often as you like. -/
theorem join_any {x u v w : K} {a d : List (K × K)} (first : Runs x a u) (second : Runs v d w) :
    Runs x (a ++ (u, v) :: d) w := first.append (.step second)
/-- three in a row, by using the same theorem twice -/
theorem join_three {x u v s t w : K} {a b d : List (K × K)} (h1 : Runs x a u) (h2 : Runs v b s) (h3 : Runs t d w) :
    Runs x ((a ++ (u, v) :: b) ++ (s, t) :: d) w := join_any (join_any h1 h2) h3
end Joining

/-! ## Counting: which joins do the laws allow? -/
/-- kinds of creature here, split where a law makes a difference (wetLayers: the gaps hold more than plain air) -/
inductive C | airLayers | wetLayers | stair | plywood | dry | glare | shark | hairs | opener | turner | shaker | cells | wings | waterPipes | airPipes | tree | bamboo | bone | jumper | sucker | bricks | glue | shot | sting | gasTube | gasDome
deriving DecidableEq
open C in
def many : C → Nat
  | airLayers => 2 | wetLayers => 9 | stair => 2 | plywood => 5 | glare => 4 | dry => 6 | shark => 4 | hairs => 5 | opener => 3
  | turner => 2 | cells => 4 | wings => 8 | waterPipes => 4 | airPipes => 2 | tree => 1 | bone => 6 | bamboo => 1 | shaker => 4
  | jumper => 8 | shot => 3 | sting => 1 | sucker => 6 | glue => 5 | gasTube => 4 | gasDome => 2 | bricks => 3
open C in
/-- every joining law: who can give, who can take -/
def laws : List (List C × List C) :=
  [ ([opener, turner], [airLayers, wetLayers, stair, plywood, dry, glare, shark])     -- shrink
  , ([opener, turner], [waterPipes, airPipes, tree])                                  -- thin
  , ([opener], [wings])                                                               -- fold
  , ([opener], [airLayers, wetLayers, dry])                                           -- tilt
  , ([opener, turner], [hairs])                                                       -- peel
  , ([opener, turner], [airLayers])                                                   -- fill
  , ([cells], [airLayers, wetLayers, stair])                                          -- squeeze
  , ([cells], [dry])                                                                  -- wet
  , ([cells], [hairs])                                                                -- grip
  , ([cells], [waterPipes, tree])                                                     -- pump
  , ([hairs, shark, sucker, glue], [bone])                                                          -- load
  , ([hairs, shark, sucker, glue], [bamboo])                                                        -- push
  , ([shark, bone], [hairs, sucker, glue])                                                          -- hold
  , ([bone], [wings])                                                                 -- carry
  , ([waterPipes, airPipes, tree, hairs, sucker], [airLayers, wetLayers, stair])              -- press
  , ([waterPipes, airPipes, tree, sucker], [hairs])                                           -- suck
  , ([dry], [shark])                                                                  -- slip
  , ([dry], [hairs])                                                                  -- tops
  , ([bamboo], [opener, turner])                                                      -- stiff
  , ([airLayers, wetLayers, stair, glare], [opener, turner])                          -- sun
  , ([dry], [waterPipes])                                                             -- repel
  , ([shaker], [dry])                                                                 -- whip
  , ([shaker], [hairs, sucker, glue])                                                       -- ride
  , ([jumper], [dry])                                                                 -- toss
  , ([jumper], [hairs, sucker, glue])                                                       -- cling
  , ([opener, turner], [jumper])                                                      -- wind
  , ([waterPipes, airPipes, tree], [sucker])                                          -- draw
  , ([cells], [sucker])                                                               -- zap
  , ([opener, turner], [bricks])                                                      -- mortar
  , ([bricks], [bone])                                                                -- mould
  , ([bricks], [plywood])                                                             -- weave
  , ([waterPipes, airPipes], [gasTube, gasDome])                                      -- crush
  , ([gasTube, gasDome], [bone])                                                      -- lighten
  , ([bricks], [gasDome]) ]                                                           -- line
def total (l : List C) : Nat := (l.map many).foldr (· + ·) 0
def everyone : List C := [.shaker, .airLayers, .wetLayers, .stair, .plywood, .dry, .glare, .shark, .hairs, .opener, .turner, .cells, .wings, .waterPipes, .airPipes, .tree, .bamboo, .bone, .jumper, .sucker, .bricks, .glue, .shot, .sting, .gasTube, .gasDome]
theorem every_life : total everyone = 104 := by decide
/-- no law ever joins a creature to its own kind, so nothing is counted against itself -/
theorem never_itself : laws.all (fun l => l.1.all fun g => !l.2.contains g) = true := by decide
/-- the laws allow exactly this many joins, no more and no fewer (tools/make/fits.mjs writes the numbers) -/
theorem every_join : (laws.map fun l => total l.1 * total l.2).foldr (· + ·) 0 = 1732 := by decide

/-! ## Squeezing -/
/-- Why a soft sheet snaps. Squeezed to a fraction b/(a+b) of its thickness, the push it can resist is
    s(1-s)^2 of its stiffness, with s = a/(a+b). It is never more than 4/27, for any material. -/
theorem snap (a b : Int) (ha : 0 ≤ a) (hb : 0 ≤ b) : 27 * a * b * b ≤ 4 * (a + b) * (a + b) * (a + b) := by
  have h : 4 * (a + b) * (a + b) * (a + b) - 27 * a * b * b = (a + 4 * b) * ((2 * a - b) * (2 * a - b)) := by grind
  have k : 0 ≤ (a + 4 * b) * ((2 * a - b) * (2 * a - b)) := Int.mul_nonneg (by omega) (by
    rcases Int.le_total 0 (2 * a - b) with q | q
    · exact Int.mul_nonneg q q
    · exact Int.mul_nonneg_of_nonpos_of_nonpos q q)
  omega
/-- and the limit is reached exactly at one third -/
theorem at_one_third : 27 * (1:Int) * 2 * 2 = 4 * (1 + 2) * (1 + 2) * (1 + 2) := by decide
