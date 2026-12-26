/* What Lean proved about a law must also be what the page's own sum does. For each law: pull a handle (go), and say what
   the number after it must do: a times (2, 1/4), or a check of its own (new numbers, old numbers, new handles, old handles). */
export const near = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(Math.abs(a), Math.abs(b), 1e-300);
export const PULL = {
  '× tips': [p => ({ N: 2 * p.N }), 2],
  '× pad area': [p => ({ A: 2 * p.A }), 2],
  '÷ weight': [p => ({ A: 4 * p.A, M: 8 * p.M }), 1 / 2],
  'λ = 2 × step × cos': [() => ({ tl: 60 }), (v, w) => v[2] <= w[2]],
  '0.89 λ ÷ width': [p => ({ w: p.w / 2 }), (v, w) => near(v[4], Math.min(180, 2 * w[4]))],
  'sheet × 180° ÷ turn': [p => ({ a: p.a / 2 }), 2],
  /* the path is added up again here in 4,000 short steps */
  'average √': [
    p => ({ a: 2 * p.a }),
    (v, w, p) => {
      const u = (p.c * 1000 * Math.PI) / (2 * v[1]);
      let s = 0;
      for (let i = 0; i < 4000; i++) s += Math.sqrt(1 + (((i + 0.5) / 4000) * u) ** 2) / 4000;
      return v[2] >= 1 && w[2] >= 1 && Math.abs(v[2] / s - 1) < 1e-4;
    },
  ],
  'toughness × path × area': [p => ({ ar: 2 * p.ar }), 2],
  'λ = 2 n × half turn': [p => ({ t: 0.9 * p.t }), 0.9],
  'tops ÷ floor': [p => ({ d: p.d / 2 }), 1 / 4],
  'grip ÷ weight': [
    p => ({ vol: 8 * p.vol }),
    (v, w) => w[4] >= 90 || near(Math.sin((v[4] * Math.PI) / 180), Math.sin((w[4] * Math.PI) / 180) / 4),
  ],
  'spacing × n': [p => ({ n: 1.1 * p.n }), (v, w, p) => v[1] >= p.s && w[1] >= p.s],
  'R₀ (sin φ': [p => ({ h: 2 * p.h }), (v, w, p) => v[2] <= 100 * ((p.n - 1) / (p.n + 1)) ** 2],
  'distance × √': [p => ({ h: p.h / 2 }), (v, w) => near((v[4] / w[4]) ** 2, v[2] / w[2])],
  'ν ÷ u*': [p => ({ U: 2 * p.U }), (v, w) => v[1] <= w[1]],
  'rib ÷ slow layer': [p => ({ r: 2 * p.r }), 2],
  /* c itself falls as speed to the power −1/7, and by what the ribs save */
  '½ ρ U² S c': [p => ({ U: 2 * p.U }), (v, w) => near(v[4] / w[4], (4 * 2 ** (-1 / 7) * (100 - v[3])) / (100 - w[3]))],
  '(swim + rest)': [(p, f) => ({ U: p.U / 2 }), (v, w, p, q, f) => near(v[5] - f({ ...p, P0: 0 })[5], 2 * (w[5] - f({ ...q, P0: 0 })[5]))],
  'bend × length × ½': [() => ({ ph: 45 }), (v, w) => Math.abs(w[3]) <= Math.abs(v[3]) * (1 + 1e-9)],
  'bend × length': [p => ({ Le: 2 * p.Le }), 2],
  '(1 − cos θ)': [p => ({ Le: 2 * p.Le }), v => Math.abs(v[4]) <= 2 / Math.abs(v[2])],
  '25.7 mV': [() => ({ Ka: 1 }), (v, w, p, q, f) => near(w[1], v[1] + f({ ...q, Na: 1 })[1])],
  'V ÷ R': [p => ({ sg: 2 * p.sg }), 2],
  '√(I ÷ 4πσE)': [p => ({ E: p.E / 4 }), 2],
  'tip speed ÷ circle': [p => ({ R: p.R / 2 }), 2],
  'time in the air': [p => ({ q: p.q / 4 }), 2],
  'smallest × 2^': [p => ({ n: 3, N: p.N + 3 }), (v, w, p, q, f) => near(v[2], 2 * f({ ...q, n: 3 })[2])],
  '8 μ Q ℓ': [p => ({ r: p.r / 2, cap: 0 }), (v, w, p, q, f) => near(v[3], 8 * f({ ...q, cap: 0 })[3])],
  'pressure × flow': [p => ({ Q: 2 * p.Q, cap: 0 }), (v, w, p, q, f) => near(v[4], 4 * f({ ...q, cap: 0 })[4])],
  '2 γ ÷ pore radius': [p => ({ g: p.g / 2 }), 2],
  '8 μ u ÷ r²': [p => ({ u: 2 * p.u }), (v, w) => v[3] >= 9810 && w[3] >= 9810],
  'E₀ × share': [p => ({ mf: 2 * p.mf }), (v, w, p) => v[1] <= p.E0 * p.cr && w[1] <= p.E0 * p.cr],
  'fibre × share': [p => ({ V: p.V / 2 }), (v, w) => v[2] <= v[1] && w[2] <= w[1]],
  'F ℓ³ ÷ 3 EI': [p => ({ L: 2 * p.L }), 8],
  '2π R₀ γ': [p => ({ R0: 2 * p.R0 }), 2],
  'grip ÷ whip': [p => ({ A: Math.SQRT2 * p.A }), (v, w) => near(v[3] ** 3, w[3] ** 3 / 2)],
  'water thrown ×': [p => ({ f: 2 * p.f }), (v, w, p) => v[5] <= (100 * 0.047 * p.M ** 0.97 * 2257 * 0.6) / (293 * p.M ** 0.75)],
  '∛(4M': [p => ({ x: 2 * p.x }), (v, w, p) => v[2] / 2000 >= Math.cbrt((4 * p.M) / (Math.PI * p.sg * 1e6))],
  '× length ×': [p => ({ L: 2 * p.L }), 2],
  'energy × weight': [p => ({ m: 2 * p.m }), 2],
  'speed ÷ time ÷ g': [p => ({ t: p.t / 2 }), 2],
  'height ÷ length': [p => ({ Ln: p.Ln / 2 }), 2],
  'drop × area': [p => ({ sh: p.sh / 2 }), (v, w, p, q) => w[2] <= q.P * q.A * 1e-6 * (1 + 1e-9)],
  '× suckers': [() => ({ n: 7 }), (v, w, p, q, f) => near(v[3], f({ ...q, n: 3 })[3] + f({ ...q, n: 4 })[3])],
  'length ÷ thickness': [p => ({ h: p.h / 2 }), 2],
  '½ glue': [p => ({ o: 2 * p.o }), 4],
  'E J ÷ π σ²': [p => ({ o: 2 * p.o }), 1],
  'energy to break ÷': [p => ({ Ms: 2 * p.Ms }), 1 / 2],
  'g v ÷ e': [p => ({ ef: p.ef / 2 }), 2],
  'E ÷ (ρ g)': [p => ({ ro: p.ro / 2 }), 2],
};
