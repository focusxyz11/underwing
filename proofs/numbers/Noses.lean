/- 10 mammals that were asked how faint a scent they still smell. K: molecules of butanoic acid in a cubic centimetre. The drop gives off a millionth of a gram in a second,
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
def t0 : List Row := [
⟨3810000000,2250000000000000,2350000000000000,595000,605000,6250,6350,2050000,2150000⟩,
⟨3170000000,2250000000000000,2350000000000000,715000,725000,6850,6950,2250000,2350000⟩,
⟨155000000000,2250000000000000,2350000000000000,14500,15500,985,995,325000,335000⟩,
⟨103000000000,2250000000000000,2350000000000000,21500,22500,1150,1250,395000,405000⟩,
⟨178000000000,2250000000000000,2350000000000000,12500,13500,915,925,305000,315000⟩,
⟨894000000,2250000000000000,2350000000000000,2450000,2550000,12500,13500,4250000,4350000⟩,
⟨2410000000,2250000000000000,2350000000000000,945000,955000,7850,7950,2550000,2650000⟩,
⟨373000000,2250000000000000,2350000000000000,6050000,6150000,19500,20500,6650000,6750000⟩,
⟨74300000,2250000000000000,2350000000000000,30500000,31500000,44500,45500,14500000,15500000⟩,
⟨1180000000000,2250000000000000,2350000000000000,1850,1950,355,365,115000,125000⟩]
theorem ok0 : t0.all Row.ok = true := by decide +kernel
theorem how_many : t0.length = 10 := by decide +kernel
end Noses
