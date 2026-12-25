const rad = Math.PI / 180,
  acosd = c => Math.acos(Math.max(-1, Math.min(1, c))) / rad;
const N0 = (v, d = 0) => (Math.abs(v) < 10 ** -d / 2 ? 0 : v).toLocaleString('en', { minimumFractionDigits: d, maximumFractionDigits: d }),
  u = (d, s) => v => N0(v, d) + s,
  sig = v => (v >= 100 ? N0(v) : v >= 10 ? N0(v, 1) : N0(v, 2));
const kap = n => {
  const m = 1;
  return (6 * (1 + m) ** 2) / (3 * (1 + m) ** 2 + (1 + m * n) * (m * m + 1 / (m * n)));
};
const FALL = 1.1 / Math.sqrt(2.09);
// Each returns the numbers on the wire. p holds the parameters.
const F = {
  gecko: (a, p) => {
    const h = (a * p.den) / 1e6,
      f = h * p.pull;
    return [a, h, f, f / p.g];
  },
  cone: (h, p) => {
    const d = (p.o - p.i) * (95 - h),
      k = (kap(p.n) * d) / 100 / p.t;
    return [h, d, k, (k * p.L) / rad];
  },
  butterfly: (g, p) => {
    const s = Math.sin(p.tilt * rad),
      c = (n, d) => Math.sqrt(Math.max(0, n * n - s * s)) * d,
      l = 2 * (c(p.n, p.skin) + c(p.fill, g));
    return Object.assign([g, l, l], { skin: p.skin, air: g, lam: l, tilt: p.tilt, wet: p.fill });
  },
  bamboo: (o, p) => {
    const ro = p.D / 2000,
      ri = Math.max(0.001, ro - p.w / 1000),
      vo = o / 100,
      N = 300;
    let a = 0,
      b = 0;
    for (let i = 0; i < N; i++) {
      const q = (i + 0.5) / N,
        r = ri + (ro - ri) * q;
      a += q * r;
      b += r;
    }
    const W = a / b,
      vi = (p.V / 100 - W * vo) / (1 - W);
    let I = 0;
    for (let i = 0; i < N; i++) {
      const q = (i + 0.5) / N,
        r = ri + (ro - ri) * q;
      I += (p.E * 1e9 * (vi + (vo - vi) * q) * r ** 3 * (ro - ri)) / N;
    }
    I *= Math.PI;
    return Object.assign([o, p.E * vo, I / 1000, ((p.F * p.L ** 3) / 3 / I) * 1000], { vi, ri: ri / ro, E: p.E });
  },
  shark: (U, p) => {
    const nu = p.nu * 1e-6,
      cf = 0.027 * ((U * p.L) / nu) ** (-1 / 7),
      d = (nu / (U * Math.sqrt(cf / 2))) * 1e6,
      s = p.r / d;
    return [U, d, s, 9.9 * (1 - ((s - 16) / 16) ** 2)];
  },
  maple: (m, p) => {
    const q = (m * 9.81e-6) / (p.S * 1e-4),
      v = p.k * Math.sqrt(q);
    return [m, q, v, (p.H * p.W) / v];
  },
  leaf: (c, p) => {
    const q = c / 100,
      m = p.m,
      e = 2 / (m + 4),
      r = 0.5 ** e,
      C = (q, r) => ((m * q * q) / r ** 4 + 4 * r ** m) / (m + 4),
      a = q ** e,
      b = (1 - q) ** e;
    return [c, p.w * a, p.w * b, 100 * ((C(q, r) + C(1 - q, r)) / (C(q, a) + C(1 - q, b)) - 1)];
  },
  lotus: (s, p) => {
    const f = (Math.PI / 4) * (p.d / s) ** 2,
      t = acosd(f * (Math.cos(p.wax * rad) + 1) - 1),
      c = Math.cos(t * rad),
      R = Math.cbrt(p.vol / ((Math.PI * (2 - 3 * c + c ** 3)) / 3));
    return Object.assign([s, 100 * f, t, 2 * R * Math.sin(t * rad)], { pc: 100 * Math.sin(t * rad) });
  },
  eel: (n, p) => {
    const v = p.v * n;
    return [n, v, v / p.R, (v * v) / p.R / p.lamp];
  },
  damp: (h, p) => {
    const s = p.rate * (h - 20),
      d = p.d * (1 + s / 100);
    return Object.assign([h, s, d, 2 * p.n * d], { skin: d / 2, air: d / 2, lam: 2 * p.n * d, tone: '#fbe2a0' });
  },
  flyer: (h, p) => {
    const c = (((kap(4.53 / 0.86) * 0.14 * (h - 20)) / 100 / p.t) * p.L) / rad,
      S = p.S * Math.cos(Math.min(c, 90) * rad),
      v = FALL * Math.sqrt((p.m * 9.81e-6) / (S * 1e-4));
    return Object.assign([h, c, S, (p.H * p.W) / v], { v });
  },
  eeldrop: (n, p) => {
    const v = p.v * n,
      c = Math.cos(p.a0 * rad) + (8.854e-12 * p.e * v * v) / (2 * 0.072 * p.f * 1e-6),
      t = Math.max(8, acosd(c)),
      C = Math.cos(t * rad),
      R = Math.cbrt(p.vol / ((Math.PI * (2 - 3 * C + C ** 3)) / 3));
    return Object.assign([n, v, t, 2 * R * Math.sin(t * rad)], { film: 1, of: 22, raw: c, pc: 100 * Math.sin(t * rad) });
  },
};
// Where each law stops being true: [which law, test, why]
const LIM = {
  gecko: [[1, (v, p) => p.pull > 200.5, 'no hair was ever measured stronger']],
  cone: [
    [0, (v, p) => p.i >= p.o, 'inside now shrinks as much: it won’t open'],
    [2, v => v[3] > 170, 'the scale would hit itself'],
  ],
  butterfly: [
    [1, v => v[2] < 400, 'too short a wave for our eyes'],
    [1, v => v[2] > 700, 'too long a wave for our eyes'],
  ],
  bamboo: [
    [0, v => v.vi < 0, 'no fibre left for the inside'],
    [2, (v, p) => v[3] > p.L * 100, 'it bends too far for this simple law'],
  ],
  shark: [[2, v => v[2] > 32, 'ribs this big stir the water up']],
  maple: [[1, v => v[1] > 8 || v[1] < 0.3, 'no seed like this was measured ≈']],
  leaf: [],
  lotus: [
    [0, (v, p) => p.d >= v[0], 'the bumps now touch: no air left'],
    [1, (v, p) => p.wax < 90, 'without wax, water soaks down between'],
  ],
  eel: [],
  damp: [
    [2, v => v[3] < 400, 'too short a wave for our eyes'],
    [2, v => v[3] > 700, 'too long a wave for our eyes'],
  ],
  flyer: [[1, v => v[1] > 85, 'the wing is folded shut']],
  eeldrop: [[1, v => v.raw > Math.cos(80 * rad), 'real drops stop flattening before this ≈']],
};
// k: id, short name, shown as, lowest, highest, start, which law, log scale, our own choice
const K = (id, n, f, a, b, s, l, o = {}) => ({ id, n, f, a, b, s, l, ...o }),
  G = { g: 1 },
  LG = { log: 1 };
const E = {
  gecko: {
    t: 'Gecko toes',
    real: 'the real gecko',
    at: [0, 0],
    x: [20, 600, 227],
    lab: 'toe pad',
    k: [
      K('den', 'hairs', v => N0(v) + ' on each mm²', 1000, 20000, 14400, 0),
      K('pull', 'pull per hair', v => sig(v) + ' µN each', 1, 200, (20.1 / 227 / 14400) * 1e6, 1, LG),
      K('g', 'gravity', v => 'gravity ' + N0(v, 1), 1.6, 24.8, 9.81, 2),
    ],
    d: [
      ['gecko1', 'toe pads', u(0, ' mm²')],
      ['gecko2', 'hairs on them', u(1, ' million')],
      ['gecko3', 'the pull', v => sig(v) + ' N'],
      ['gecko4', 'what it carries', v => (v < 1 ? N0(v * 1000) + ' g' : sig(v) + ' kg')],
    ],
    l: [
      ['area × hairs', 'more pad, more hairs'],
      ['× one hair', 'set by a real gecko'],
      ['÷ gravity', 'force into weight'],
    ],
    h: 'Hairs, not glue.',
    p: 'Tested alone, one hair pulled up to 200 µN, but on the animal they average 6. Pull that number up and see what is held in reserve.',
    s: [
      ['20.1 N on 227 mm²', 'https://www.wikipedia.org/wiki/Synthetic_setae'],
      ['one hair, 200 µN', 'https://typeset.io/pdf/mechanisms-of-adhesion-in-geckos-4d6g2e9gv2.pdf'],
    ],
  },
  cone: {
    t: 'Pine cone',
    real: 'the real cone',
    at: [1, 0],
    x: [20, 95, 20],
    lab: 'damp',
    k: [
      K('o', 'outside shrinks', v => 'outside ' + N0(v, 2) + '% per 1%', 0.05, 0.4, 0.2, 0),
      K('i', 'inside shrinks', v => 'inside ' + N0(v, 2) + '% per 1%', 0, 0.3, 0.06, 0),
      K('t', 'thickness', v => N0(v, 1) + ' mm thick ≈', 0.5, 5, 2, 1, G),
      K('n', 'stiffer inside', v => 'inside ' + N0(v, 1) + '× stiffer', 1, 20, 4.53 / 0.86, 1),
      K('L', 'length', v => N0(v) + ' mm long ≈', 4, 40, 15, 2, G),
    ],
    d: [
      ['cone1', 'damp air', u(0, '%')],
      ['cone2', 'uneven shrinking', u(1, '%')],
      ['cone3', 'the bend', v => (v < 0.002 ? 'flat' : 'radius ' + N0(1 / v) + ' mm')],
      ['cone4', 'the scale opens', u(0, '°')],
    ],
    l: [
      ['outside − inside', 'the difference counts'],
      ['κ = K Δ ∕ h', 'thinner bends more'],
      ['θ = κ L', 'longer opens wider'],
    ],
    h: 'It moves when it is dead.',
    p: 'Drying shrinks the outside of a scale about three times more than the inside. No muscle and no battery.',
    s: [
      ['Dawson, 1997', 'https://www.nature.com/articles/37745.pdf'],
      ['the two rates', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5935463'],
    ],
  },
  butterfly: {
    t: 'Morpho butterfly',
    real: 'the blue one',
    at: [2, 0],
    x: [60, 300, 138],
    lab: 'gap',
    k: [
      K('skin', 'layer thickness', v => N0(v) + ' nm layers ≈', 30, 120, 65, 0, G),
      K('n', 'layer density', v => 'layers bend light ' + N0(v, 2), 1.3, 1.8, 1.56, 0),
      K(
        'fill',
        'what fills the gap',
        v => (v < 1.02 ? 'air' : v < 1.31 ? 'a mist' : v < 1.35 ? 'water' : v < 1.4 ? 'alcohol' : 'oil') + ' in the gap, ' + N0(v, 2),
        1,
        1.5,
        1,
        0,
      ),
      K('tilt', 'tilt', v => 'seen from ' + N0(v) + '°', 0, 70, 0, 1),
    ],
    d: [
      ['wing', 'gap in its scales', u(0, ' nm')],
      ['layers', 'light’s extra trip', u(0, ' nm')],
      ['spectrum', 'the colour that adds up', u(0, ' nm')],
    ],
    l: [
      ['2 (n d + gap)', 'down and back up'],
      ['λ = the trip', 'waves that line up add'],
    ],
    h: 'Blue with no blue in it.',
    p: 'Thin layers send back only the colour whose waves line up. A plain stack changes colour as you tilt it. A real Morpho hardly does, because its layers are broken into ridges.',
    s: [
      ['index 1.56, wide angle', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1690093'],
      ['Kinoshita, 2002', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1691047'],
    ],
  },
  bamboo: {
    t: 'Bamboo',
    real: 'the real bamboo',
    at: [0, 1],
    x: [20, 95, 60],
    lab: 'outer fibre',
    k: [
      K('V', 'fibre in all', v => N0(v) + '% fibre in all', 15, 60, 38.08, 0),
      K('E', 'fibre stiffness', v => 'fibre ' + N0(v) + ' GPa', 10, 230, 42, 0),
      K('D', 'width', v => N0(v) + ' mm wide ≈', 30, 160, 80, 1, G),
      K('w', 'wall', v => N0(v) + ' mm wall ≈', 3, 40, 15, 1, G),
      K('L', 'length', v => N0(v, 1) + ' m long ≈', 0.5, 6, 2, 2, G),
      K('F', 'load', v => N0(v) + ' N load ≈', 10, 1000, 100, 2, { ...LG, ...G }),
    ],
    d: [
      ['bam1', 'fibre at the outside', u(0, '%')],
      ['bam2', 'outer stiffness', u(0, ' GPa')],
      ['bam3', 'the whole tube', v => sig(v) + ' kN·m²'],
      ['bam4', 'the droop', v => sig(v) + ' mm'],
    ],
    l: [
      ['E × fibre', 'more fibre, stiffer'],
      ['∫ E r² dA', 'far out counts most'],
      ['F ℓ³ ∕ 3EI', 'how far it hangs'],
    ],
    h: 'The same fibre, moved outward.',
    p: 'Real bamboo puts about 60% fibre outside and 12% inside. Now try the width: it matters far more. The bend is drawn larger.',
    s: [
      ['fibre shares', 'https://par.nsf.gov//servlets/purl/10181497'],
      ['stiffness 5 to 25 GPa', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4233722'],
    ],
  },
  shark: {
    t: 'Shark skin',
    real: 'the starting shark',
    at: [1, 1],
    x: [0.5, 20, 4],
    lab: 'speed',
    k: [
      K('L', 'body length', v => N0(v, 1) + ' m shark ≈', 0.2, 10, 1, 0, { ...LG, ...G }),
      K('nu', 'water', v => (v > 1.5 ? 'cold' : v > 0.95 ? 'cool' : 'warm') + ' water, ' + N0(v, 2), 0.7, 1.8, 1.05, 0),
      K('r', 'rib width', v => 'ribs ' + N0(v) + ' µm ≈', 10, 300, 60, 1, { ...LG, ...G }),
    ],
    d: [
      ['shark1', 'swimming', u(1, ' m/s')],
      ['shark2', 'the slow layer', u(1, ' µm')],
      ['shark3', 'ribs, in layers', u(0, '')],
      ['shark4', 'less rubbing', v => N0(v, 1) + '%'],
    ],
    l: [
      ['ν ∕ u*', 'water held by the skin'],
      ['rib ∕ layer', 'is a swirl kept off?'],
      ['best near 16', '9.9% at best'],
    ],
    h: 'Tiny ribs keep the swirls off.',
    p: 'The best rib is about 16 slow layers wide. Change the speed, then find the rib that suits it. The curve’s exact shape is our estimate ≈.',
    s: [
      ['best at 15 to 17', 'https://link.springer.com/doi/10.1007/s00348-010-0936-7'],
      [
        '9.9%',
        'https://cambridge.org/core/journals/journal-of-fluid-mechanics/article/abs/experiments-on-dragreducing-surfaces-and-their-optimization-with-an-adjustable-geometry/16FACE9E75678D170A4ECCC7990C8158',
      ],
    ],
  },
  maple: {
    t: 'Maple seed',
    real: 'the real seed',
    at: [2, 1],
    x: [30, 400, 130],
    lab: 'weight',
    k: [
      K('S', 'wing area', v => 'wing ' + N0(v, 1) + ' cm²', 1, 15, 5.3, 0),
      K('k', 'fall factor', v => 'falls ' + N0(v, 2) + ' × √load', 0.4, 1.6, FALL, 1),
      K('H', 'tree height', v => N0(v) + ' m tree ≈', 2, 60, 15, 2, G),
      K('W', 'wind', v => N0(v, 1) + ' m/s wind ≈', 0, 12, 3, 2, G),
    ],
    d: [
      ['map1', 'the seed', u(0, ' mg')],
      ['map2', 'load on the wing', u(1, ' N/m²')],
      ['map3', 'falling', u(2, ' m/s')],
      ['map4', 'where it lands', u(0, ' m away')],
    ],
    l: [
      ['m g ∕ S', 'weight over wing'],
      ['× √ load', 'set by real seeds'],
      ['time × wind', 'more time, more drift'],
    ],
    h: 'Slow is how it travels.',
    p: 'It spins like a helicopter with no engine. Real Norway maple seeds fell at 1.1 m/s, and the falling law is set from them.',
    s: [
      ['fall speed', 'https://arxiv.org/pdf/2010.12553'],
      ['weight and wing', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6364650'],
    ],
  },
  leaf: {
    t: 'Leaf veins',
    real: 'the usual rule',
    at: [0, 2],
    x: [5, 50, 20],
    lab: 'share',
    k: [
      K('w', 'main vein', v => 'main vein ' + N0(v, 1) + ' mm ≈', 0.2, 4, 1, 0, G),
      K('m', 'price of width', v => 'price grows as width^' + N0(v, 1), 1, 4, 2, 1),
    ],
    d: [
      ['leaf1', 'share to one side', u(0, '%')],
      ['leaf2', 'small vein', u(2, ' mm')],
      ['leaf3', 'other vein', u(2, ' mm')],
      ['leaf4', 'cost of equal veins', v => '+' + N0(v) + '%'],
    ],
    l: [
      ['pump + build', 'the cheapest width'],
      ['same rule', 'for the bigger side'],
      ['against equal', 'what evenness costs'],
    ],
    h: 'Each vein is just wide enough.',
    p: 'Too thin costs pumping, too wide costs building. If building costs grow with the square of the width, the cubes add up; that case is proved in Lean.',
    s: [],
  },
  lotus: {
    t: 'Lotus leaf',
    real: 'the real leaf',
    at: [1, 2],
    x: [6, 80, 28],
    lab: 'bump spacing',
    k: [
      K('d', 'bump width', v => 'tops ' + N0(v, 1) + ' µm ≈', 1, 20, 8, 0, G),
      K('wax', 'wax', v => 'wax alone ' + N0(v) + '° ≈', 60, 120, 105, 1, G),
      K('vol', 'drop size', v => N0(v) + ' µl drop ≈', 1, 100, 10, 2, { ...LG, ...G }),
    ],
    d: [
      ['lotus1', 'space between bumps', u(0, ' µm')],
      ['lotus2', 'touching', u(0, '%')],
      ['drop', 'the drop’s edge', u(0, '°')],
      ['foot', 'how wide it sits', u(2, ' mm')],
    ],
    l: [
      ['tops ∕ floor', 'how much it touches'],
      ['the rest is air', 'air can’t wet it'],
      ['size × sin θ', 'the drop’s foot'],
    ],
    h: 'The drop stands on air.',
    p: 'A real lotus leaf measures 162°. We chose the bump spacing to give that. Try taking the wax away.',
    s: [['162°', 'https://www.doi.org/10.3762/bjnano.2.19']],
  },
  eel: {
    t: 'Electric eel',
    real: 'the strongest eel',
    at: [2, 2],
    x: [200, 8000, 6826],
    lab: 'number of cells',
    k: [
      K('v', 'volts per cell', v => N0(v * 1000) + ' mV each', 50, 150, 126, 0, { sc: 1000, g: 1 }),
      K('R', 'water', v => 'water ' + N0(v) + ' Ω ≈', 100, 5000, 860, 1, { ...LG, ...G }),
      K('lamp', 'lamp size', v => N0(v) + ' W lamps', 1, 60, 10, 2),
    ],
    d: [
      ['eel1', 'cells in a row', u(0, '')],
      ['cells', 'they add up', u(0, ' V')],
      ['flow', 'through the water', u(2, ' A')],
      ['lamps', 'lamps it could light', u(0, '')],
    ],
    l: [
      ['cells × volts', 'each adds a little'],
      ['V ∕ R', 'saltier water, more flow'],
      ['V I ∕ lamp', 'for a very short time'],
    ],
    h: 'Weak cells, in a long row.',
    p: 'The strongest eel measured gave 860 V. We worked backwards from that: it takes about 6,800 cells in a row.',
    s: [
      ['860 V', 'https://phys.org/news/2019-09-species-electric-eel-highest-voltage.pdf'],
      ['up to 1 A', 'https://www.uwa.edu.au/study/-/media/faculties/science/docs/electric-eels.pdf'],
    ],
  },
  damp: {
    t: 'A sign that shows damp',
    real: 'the first design',
    at: [3, 0],
    from: ['cone', 'butterfly'],
    x: [20, 95, 80],
    lab: 'damp',
    k: [
      K('rate', 'swelling', v => 'swells ' + N0(v, 2) + '% per 1%', 0.05, 1, 0.2, 0),
      K('d', 'dry layer', v => N0(v) + ' nm when dry ≈', 100, 230, 460 / 3, 1, G),
      K('n', 'layer density', v => 'bends light ' + N0(v, 2) + ' ≈', 1.3, 1.8, 1.5, 2, G),
    ],
    d: [
      ['rain', 'damp air', u(0, '%')],
      ['swell', 'each layer swells', u(1, '%')],
      ['layers', 'the spacing', u(0, ' nm')],
      ['sign', 'the sign’s colour', u(0, ' nm')],
    ],
    l: [
      ['rate × damp', 'the cone’s own rate', 0],
      ['d (1 + swell)', 'new: swelling sets the gap', 2],
      ['λ = 2 n d', 'the butterfly’s law', 1],
    ],
    h: 'Pine cone + butterfly',
    p: 'Blue in dry air, green in damp. Can you make it turn red? Similar gels exist, so the idea is not new; the chain is.',
    s: [],
  },
  flyer: {
    t: 'A flyer that waits for dry air',
    real: 'the first design',
    at: [3, 1],
    from: ['cone', 'maple'],
    x: [20, 95, 80],
    lab: 'damp',
    k: [
      K('L', 'root length', v => N0(v) + ' mm root ≈', 4, 30, 15, 0, G),
      K('t', 'root thickness', v => N0(v, 1) + ' mm thick ≈', 0.5, 5, 2, 0, G),
      K('S', 'wing area', v => 'wing ' + N0(v, 1) + ' cm² ≈', 1, 15, 5.3, 1, G),
      K('m', 'weight', v => N0(v) + ' mg ≈', 30, 400, 130, 2, G),
      K('H', 'height', v => N0(v) + ' m up ≈', 2, 60, 15, 2, G),
      K('W', 'wind', v => N0(v, 1) + ' m/s wind ≈', 0, 12, 3, 2, G),
    ],
    d: [
      ['rain', 'damp air', u(0, '%')],
      ['bend', 'the wing root bends', u(0, '°')],
      ['flyer', 'wing left to catch air', u(1, ' cm²')],
      ['land', 'where it lands', u(0, ' m away')],
    ],
    l: [
      ['the cone’s law', 'damp makes it bend', 0],
      ['S cos θ', 'new: bending folds it', 2],
      ['time × wind', 'the maple’s fall', 1],
    ],
    h: 'Pine cone + maple seed',
    p: 'It opens in dry air and folds in damp. The dandelion got there first: its fluff closes when wet, and it falls faster.',
    s: [['Seale, 2022', 'https://elifesciences.org/articles/81962']],
  },
  eeldrop: {
    t: 'Drops moved by a tiny eel',
    real: 'the first design',
    at: [3, 2],
    from: ['eel', 'lotus'],
    x: [100, 7000, 2500],
    lab: 'number of cells',
    k: [
      K('v', 'volts per cell', v => N0(v * 1000) + ' mV each', 50, 150, 126, 0, { sc: 1000, g: 1 }),
      K('f', 'film thickness', v => 'film ' + N0(v) + ' µm ≈', 5, 300, 50, 1, { ...LG, ...G }),
      K('e', 'film material', v => 'film stores ' + N0(v, 1) + '× ≈', 1.5, 10, 2.1, 1, G),
      K('a0', 'starting drop', v => 'starts at ' + N0(v) + '°', 95, 172, 162, 1),
      K('vol', 'drop size', v => N0(v) + ' µl drop ≈', 1, 100, 10, 2, { ...LG, ...G }),
    ],
    d: [
      ['cells', 'cells in a row', u(0, '')],
      ['film', 'across a thin film', u(0, ' V')],
      ['drop', 'the drop’s edge', u(0, '°')],
      ['foot', 'how wide it sits', u(2, ' mm')],
    ],
    l: [
      ['cells × volts', 'the eel’s cells', 0],
      ['+ ε V² ∕ 2γd', 'new: voltage flattens it', 2],
      ['size × sin θ', 'the lotus’s drop', 1],
    ],
    h: 'Electric eel + lotus leaf',
    p: 'Switch a patch and the drop there sinks and spreads. A full eel is too much for this film. Can you design one that takes it?',
    s: [],
  },
};
for (const e of Object.values(E))
  for (const k of e.k)
    if (k.sc) {
      k.a /= k.sc;
      k.b /= k.sc;
      k.s /= k.sc;
    }
export { N0, sig, u, kap, FALL, F, LIM, E, K, G, LG, acosd, rad };
