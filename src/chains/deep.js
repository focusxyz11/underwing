// Every living thing as one dive through sizes, smallest to largest.
// k = handles {id,n,f,a,b,s,l:law it sits under,own?}, d = scales [picture,label,format,width of the picture in metres,own handle], l = laws, f = numbers
import { N0, sig, kap, F as F1 } from './first.js';
import { forms } from '../lives.js';
const G = 1,
  rad = Math.PI / 180,
  K = (id, n, f, a, b, s, l, log = 0, g = 0) => ({ id, n, f, a, b, s, l, log, g });
const A = (t, u) => [t, u],
  P = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC',
  D = 'https://doi.org/';
const S = {
  autumn: A('Autumn 2002', P + '129431'),
  huber: A('Huber 2005', P + '1283435'),
  kendall: A('Kendall 1975', D + '10.1088/0022-3727/8/13/005'),
  arzt: A('Arzt 2003', P + '196850'),
  setae: A('Synthetic setae', 'https://www.wikipedia.org/wiki/Synthetic_setae'),
  leer: A('Leertouwer 2011', D + '10.1364/oe.19.024061'),
  vuk: A('Vukusic 1999', P + '1690093'),
  liu: A('Liu 2009', D + '10.1364/oe.17.016183'),
  seo: A('Seo & Lee 2017', P + '5359605'),
  cassie: A('Cassie & Baxter 1944', D + '10.1039/tf9444000546'),
  furm: A('Furmidge 1962', D + '10.1016/0095-8522(62)90011-9'),
  deng: A('Deng 2009', D + '10.1063/1.3110054'),
  gunn: A('Gunn & Kinzer 1949', D + '10.1175/1520-0469(1949)006%3C0243:ttvoff%3E2.0.co;2'),
  lotusn: A('Ensikat 2011', D + '10.3762/bjnano.2.19'),
  schulte: A('Schulte 2011', D + '10.3762/bjnano.2.27'),
  bech: A('Bechert 1997', D + '10.1017/s0022112096004673'),
  wshark: A('Watanabe 2019', 'https://cob.silverchair.com/jeb/article-pdf/222/4/jeb185603/1919599/jeb185603.pdf'),
  iosi: A('Iosilevskii 2016', P + '5098981'),
  dawson: A('Dawson 1997', D + '10.1038/37745'),
  rates: A('the two rates', P + '5935463'),
  reys: A('Reyssat 2009', P + '2838359'),
  xu: A('Xu & Lavan 2008', P + '2767210'),
  keynes: A('Keynes 1953', D + '10.1113/jphysiol.1953.sp004849'),
  cat: A('Catania 2019', D + '10.3389/fnint.2019.00023'),
  spread: A('Catania 2017', P + '5637291'),
  lent: A('Lentink 2009', D + '10.1126/science.1174196'),
  wingst: A('animal wings study', 'https://escholarship.org/uc/item/17h2f1f7'),
  clark: A('Clark 1998', D + '10.1086/286162'),
  murray: A('Murray 1926', D + '10.1073/pnas.12.3.207'),
  coro: A('coronary study', P + '11380967'),
  flow: A('Poiseuille, taught', 'https://www.vhlab.umn.edu/atlas/physiology-tutorial/blood-flow.shtml'),
  koch: A('Koch 2004', D + '10.1038/nature02417'),
  nish: A('Nishino 1995', D + '10.1002/polb.1995.090331110'),
  dixon: A('Dixon 2014', P + '4233722'),
  green: A(
    'Greenhill, explained',
    'https://eprints.lib.hokudai.ac.jp/dspace/bitstream/2115/92415/1/Summation%20rules%20in%20critical%20self-buckling%20states.pdf',
  ),
  share: A('fibre shares', 'https://par.nsf.gov//servlets/purl/10181497'),
  curr: A('Currey & Alexander 1985', D + '10.1111/j.1469-7998.1985.tb03551.x'),
  alex: A('Alexander 1992', 'https://biblio.naturalsciences.be/associated_publications/bjz/122-1/bjz_122_mcneill_alexander_23-29.pdf'),
  suk: A('Suksangpanya 2017', D + '10.1016/j.jmbbm.2017.06.010'),
  weav: A('Weaver 2012', D + '10.1126/science.1218764'),
  dick: A('Dickerson 2012', P + '3481573'),
  kleib: A('Kleiber 1932', D + '10.3733/hilg.v06n11p315'),
  bur: A('Burrows 2006', D + '10.1242/jeb.02539'),
  burL: A('Burrows 2021', P + '8714067'),
  resil: A('the springs, in 3D', P + '5479696'),
  smithS: A('Smith 1996', 'https://cob.silverchair.com/jeb/article-pdf/199/4/949/3390371/jexbio_199_4_949.pdf'),
  kang: A('Kang 2021', 'https://elifesciences.org/articles/63250'),
  wain: A('Wainwright 2013', P + '3645053'),
  linM: A('Lin & Meyers 2009', 'https://meyersgroup.ucsd.edu/papers/journals/Meyers%20325.pdf'),
  barE: A('Barthelat & Espinosa 2007', 'https://www.colorado.edu/lab/barthelat/sites/default/files/attached-files/nacreem2007_0.pdf'),
  taylor: A('Taylor & Dirks 2012', P + '3481597'),
  seeds: A('Seeds, 2026', 'https://arxiv.org/abs/2603.08746'),
  clap: A('Clapham & Hutley 1973', D + '10.1038/244281a0'),
};
// law: equation, five words, the same with today's numbers in it, what Lean proves (theorem, in words), what stays an assumption, papers
const L = (eq, w, now, lean, proves, assume, ...src) => ({ eq, w, now, lean, proves, assume, src });
const p1 =
    (d = 0) =>
    v =>
      N0(v, d) + '%',
  pre = (v, u, d) => {
    if (!isFinite(v)) return '–';
    const T = [
      [1e9, 'G'],
      [1e6, 'M'],
      [1e3, 'k'],
      [1, ''],
      [1e-3, 'm'],
      [1e-6, 'µ'],
      [1e-9, 'n'],
      [1e-12, 'p'],
      [1e-15, 'f'],
    ];
    for (const [s, c] of T)
      if (Math.abs(v) >= s * 0.9995) {
        const x = v / s;
        return N0(x, x < 10 ? 2 : x < 100 ? 1 : 0) + ' ' + c + u;
      }
    return '0 ' + u;
  };
export const metres = m => {
  const T = [
    [1e3, 'km'],
    [1, 'm'],
    [1e-2, 'cm'],
    [1e-3, 'mm'],
    [1e-6, 'µm'],
    [1e-9, 'nm'],
  ];
  for (const [s, c] of T)
    if (m >= s * 0.9995) {
      const x = m / s;
      return N0(x, x < 10 && x % 1 > 0.05 ? 1 : 0) + ' ' + c;
    }
  return N0(m / 1e-9, 2) + ' nm';
};
const gram = v => (v < 1 ? pre(v, 'g') : v < 1000 ? N0(v, v < 10 ? 1 : 0) + ' g' : N0(v / 1000, 1) + ' kg'),
  thick = v => (v < 0.1 ? N0(v * 1000) + ' µm' : N0(v, 1) + ' mm'),
  len = m => pre(m, 'm'),
  SIGHT = 2.909e-4,
  eyeS = l => Math.exp(-0.5 * ((l - 555) / 42) ** 2);
/* light sent back by N pairs of layers, by adding every wave (transfer matrix) */
export function stackR(nH, nL, dH, dL, N, lam) {
  let a = 1,
    b = 0,
    c = 0,
    d = 1;
  const Mu = (A, B, C, D) => {
    const r = [a * A - b * C, a * B + b * D, c * A + d * C, d * D - c * B];
    [a, b, c, d] = r;
  };
  for (let i = 0; i < N; i++)
    for (const [n, t] of [
      [nH, dH],
      [nL, dL],
    ]) {
      const f = (2 * Math.PI * n * t) / lam,
        co = Math.cos(f),
        s = Math.sin(f);
      Mu(co, s / n, n * s, co);
    }
  const g = nL;
  const Br = a,
    Bi = b * g,
    Cr = d * g,
    Ci = c;
  const nr = g * Br - Cr,
    ni = g * Bi - Ci,
    dr = g * Br + Cr,
    di = g * Bi + Ci;
  return (nr * nr + ni * ni) / (dr * dr + di * di);
}
const eyeLim = (i, j) => [
  [i, v => v[j] < 400, 'too short a wave for our eyes'],
  [i, v => v[j] > 700, 'too long a wave for our eyes'],
];
const ANG = (s, d, w) => {
    const q = (Math.PI / 4) * (d / s) ** 2;
    return Math.acos(Math.max(-1, Math.min(1, q * (Math.cos(w * rad) + 1) - 1))) / rad;
  },
  foot = (t, ul) => {
    const c = Math.cos(t * rad),
      R = Math.cbrt((3 * ul) / (Math.PI * (2 - 3 * c + c ** 3)));
    return 2 * R * Math.sin(t * rad);
  },
  GAM = 0.072;
const rollN = (t, ul, gr, gg = 1) => {
    const w = foot(t, ul) * 1e-3,
      s = (w * GAM * (Math.cos((t - gr) * rad) - Math.cos(t * rad))) / (ul * 1e-9 * 9810 * gg);
    return s >= 1 ? 90 : Math.asin(Math.max(0, s)) / rad;
  },
  gripFor = (t, ul, al) => {
    let a = 0,
      b = t - 5;
    for (let i = 0; i < 40; i++) {
      const m = (a + b) / 2;
      rollN(t, ul, m) < al ? (a = m) : (b = m);
    }
    return (a + b) / 2;
  };
/* ---------- the dives ---------- */
const seen = (id, s, l, n) => K(id, n, v => N0(v, v < 10 ? 1 : 0) + ' cm ' + (n === 'size' ? 'across' : n), 0.3, 60, s, l, 1, G);
/* a longhorn beetle's layers, wet through: the solid ones take in 15 nm of water, and the airy ones go from 1.2 to 1.44 (Liu 2009). Half wet is a straight line between ≈ */
const soaked = p => {
  const s = (p.wet || 0) / 100,
    solid = p.f * p.d,
    more = (solid * s * 15) / 105,
    d = p.d + more;
  return { ...p, d, f: (solid + more) / d, nH: (p.nH * solid + 1.333 * more) / (solid + more), nL: p.nL + 0.24 * s };
};
const DEEP = {
  hairs(l) {
    const m = forms.hairs.l[l].x,
      own = forms.hairs.l[l],
      [n, b, pad] = own.q || [
        10 ** (13.8 + 0.699 * Math.log10(m)) / 1e6,
        (0.56 * 1e6) / Math.sqrt(10 ** (13.8 + 0.699 * Math.log10(m)) / 1e6),
        227 * (m / 0.05) ** (2 / 3),
      ],
      geck = l === 'gecko';
    return {
      k: [
        K('D', 'gap', v => N0(v, 3) + ' nm gap', 0.12, 3, 0.165, null, 1, G),
        K('H', 'stickiness of molecules', v => 'molecules pull ' + N0(v) + ' zJ', 20, 200, 55, 0, 1, G),
        K('b', 'tip width', v => 'tip ' + N0(v) + ' nm wide', b * 0.2, b * 5, b, 1, 1, own.q ? 0 : G),
        K('th', 'peeling angle', v => 'peeled at ' + N0(v) + '°', 20, 150, 90, 1, 0, G),
        K(
          'N',
          'tips',
          v => (v < 1e6 ? N0(Math.round(v / 100) * 100) : N0(v / 1e6, 1) + ' million') + ' tips on a mm²',
          n / 20,
          n * 4,
          n,
          2,
          1,
        ),
        K('A', 'pad', v => N0(v, v < 10 ? 2 : 0) + ' mm² of pad', pad / 10, pad * 10, pad, 3, 1, geck || own.q ? 0 : G),
        K(
          'M',
          'body weight',
          v => (v < 0.001 ? N0(v * 1e6) + ' mg' : v < 1 ? N0(v * 1000, v < 0.01 ? 1 : 0) + ' g' : N0(v, 1) + ' kg'),
          m / 20,
          m * 60,
          m,
          4,
          1,
          geck ? G : 0,
        ),
      ],
      d: [
        ['gap', 'molecules this close', v => N0(v, 3) + ' nm', () => 2.5e-9, 'D'],
        ['tip', 'the glue between', v => N0(v, 1) + ' mJ/m²', (v, p) => p.b * 2.6e-9, 'H'],
        ['tuft', 'one tip pulls', v => pre(v * 1e-9, 'N'), (v, p) => p.b * 1.1e-8, 'b'],
        ['self', 'each mm² pulls', v => pre(v, 'N'), (v, p) => 7e-3 / Math.sqrt(p.N), 'N'],
        [
          'toe',
          geck ? 'two front feet pull' : 'all its pads pull',
          v => pre(v, 'N'),
          (v, p) => 2.2e-3 * Math.sqrt(p.A) * (geck ? 0.6 : 1),
          'A',
        ],
        ['ball', 'times its own weight', v => N0(v, v < 10 ? 1 : 0) + '×', () => (geck ? 0.25 : 0.02), 'M'],
      ],
      l: [
        L(
          'H ÷ 12π gap²',
          'closer is stickier',
          (v, p) => `${N0(p.H)} zJ ÷ (12π × ${N0(p.D, 3)}² nm²) = ${N0(v[1], 1)} mJ/m²`,
          'glue_gap',
          'Halve the gap and the glue is exactly four times stronger.',
          'That only the everyday pull between molecules acts. Damp air adds to it.',
          S.autumn,
          S.huber,
        ),
        L(
          'W b ÷ (1 − cos θ)',
          'peeled like tape',
          (v, p) => `${N0(v[1], 1)} mJ/m² × ${N0(p.b)} nm ÷ ${N0(1 - Math.cos(p.th * rad), 2)} = ${pre(v[2] * 1e-9, 'N')}`,
          'split_tips',
          'Split one tip into n × n narrower ones and the pull is n times greater.',
          'That a tip peels like a strip of tape. The 90° is our choice.',
          S.kendall,
          S.huber,
        ),
        L(
          '× tips',
          'small pulls add',
          (v, p) => `${pre(v[2] * 1e-9, 'N')} × ${N0(p.N / 1e6, p.N < 1e6 ? 3 : 1)} million = ${pre(v[3], 'N')}`,
          'twice',
          'Twice as many tips hold exactly twice as much.',
          'That every tip touches and all pull at once.',
          own.q ? own.u : S.arzt,
        ),
        L(
          '× pad area',
          'more pad, more hold',
          (v, p) => `${pre(v[3], 'N')} × ${N0(p.A, p.A < 10 ? 2 : 0)} mm² = ${pre(v[4], 'N')}`,
          'twice',
          'Twice the pad holds exactly twice as much.',
          geck ? 'Two front feet, as in the test.' : own.how || 'The pad size is scaled from the gecko’s.',
          own.q ? own.u : S.setae,
        ),
        L(
          '÷ weight',
          'force against gravity',
          (v, p) => `${pre(v[4], 'N')} ÷ ${pre(p.M * 9.81, 'N')} = ${N0(v[5], 1)}`,
          'twice_as_big',
          'Grow twice in every direction: the pads grow 4 times, the weight 8 times, so the grip is worth half as much.',
          own.q ? 'Its own weight, as weighed.' : 'A typical body weight.',
          S.arzt,
        ),
      ],
      f: p => {
        const W = p.H / (12 * Math.PI * p.D * p.D),
          F = (W * p.b) / (1 - Math.cos(p.th * rad)) / 1000,
          s = F * p.N * 1e-9,
          T = s * p.A + (p.ex || 0);
        return [p.D, W, F, s, T, T / (p.M * 9.81)];
      },
      lim: [],
      real: geck
        ? [
            [2, 'measured on glass 11.1 nN', 11.1],
            [4, 'measured 20.1 N', 20.1],
          ]
        : own.real || [],
      sel: 'D',
    };
  },
  layers(l) {
    const own = forms.layers.l[l],
      q = own.q,
      d0 = forms.layers.l[l].x,
      mo = l === 'morpho' || own.how,
      drinks = l === 'longhorn',
      now = drinks ? soaked : p => p;
    return {
      ...(drinks ? { soaked } : {}),
      k: [
        ...(drinks ? [K('wet', 'water', v => (v < 1 ? 'dry' : v > 99 ? 'soaked' : N0(v) + '% soaked'), 0, 100, 0, 0, 0, G)] : []),
        K('nH', 'the material', v => 'bends light ' + N0(v, 2), 1.3, 2.2, q[0], null, 0, mo ? 0 : G),
        K('d', 'spacing', v => N0(v) + ' nm apart', 80, 320, d0, 0),
        K('f', 'share filled', v => N0(100 * v) + '% ' + (drinks ? 'solid' : 'filled'), 0.05, 0.95, q[2], 0, 0, drinks || own.how ? 0 : G),
        K(
          'nL',
          'what fills the gap',
          v =>
            drinks
              ? 'airy layers bend light ' + N0(v, 2)
              : (v < 1.02 ? 'air' : v < 1.31 ? 'part water' : v < 1.35 ? 'water' : v < 1.4 ? 'alcohol' : 'oil') + ' in the gap',
          1,
          1.5,
          q[1],
          0,
          0,
          mo ? 0 : G,
        ),
        K('tl', 'tilt', v => 'seen from ' + N0(v) + '°', 0, 70, 0, 1),
        K('N', 'layers', v => N0(v) + ' layers', 1, 40, q[3], 2, 0, G),
        K('w', 'ridge width', v => 'ridge ' + (v < 1000 ? N0(v) + ' nm' : N0(v / 1000, 1) + ' µm') + ' wide', 200, 2e4, q[4], 3, 1, G),
        seen('sp', q[5], 4, 'size'),
      ],
      d: [
        ['strand', 'the material bends light', v => N0(v, 2) + '×', () => 4e-9, 'nH'],
        ['self', 'one step, as light feels it', v => N0(v) + ' nm', (v, p) => p.d * 8e-9, 'd'],
        ['wave', 'the colour that adds up', v => N0(v) + ' nm', (v, p) => 3e-6, 'tl'],
        ['shine', 'light sent back', v => (v > 99.5 ? 'over 99%' : N0(v) + '%'), () => 1.5e-4, 'N'],
        ['lobe', 'spreads over', v => (v >= 180 ? 'every way' : N0(v) + '°'), () => 2e-2, 'w'],
        ['wing', 'a flash we can see from', v => metres(v), (v, p) => p.sp * 1.5e-2, 'sp'],
      ],
      l: [
        L(
          'd (f n + (1 − f) gap)',
          drinks ? 'water swells it and fills it' : 'matter slows light',
          (v, p0, p = now(p0)) => `${N0(p.d)} nm × ${N0(p.f * p.nH + (1 - p.f) * p.nL, 3)} = ${N0(v[1])} nm`,
          drinks ? 'soaked_is_redder' : 'wetter_is_redder',
          drinks
            ? 'Water that swells a layer, and water that fills its gaps, can only make the colour longer.'
            : 'Whatever goes into the gaps, more bending can only make the colour longer.',
          drinks
            ? 'The layers were measured, dry and wet. The paper took 2.0 for the solid ones from other work, and worked out 1.2 for the airy ones. Half wet is a straight line between.'
            : mo
              ? own.how || 'How much of each step is solid.'
              : 'The two materials and their shares are our picks, to match the paper’s colour.',
          ...(drinks ? [S.liu, S.seo] : own.how ? [own.u] : [S.leer]),
        ),
        L(
          'λ = 2 × step × cos',
          'waves that line up',
          (v, p) => `2 × ${N0(v[1])} nm${p.tl > 1 ? ' × ' + N0(v[2] / v[1] / 2, 3) : ''} = ${N0(v[2])} nm`,
          'side_is_bluer',
          'Seen from the side, the colour can only get shorter, never longer.',
          'Flat, even layers.',
          S.vuk,
        ),
        L(
          'every wave, added',
          'many weak mirrors',
          (v, p0, p = now(p0)) => `${N0(p.N)} layers of ${N0(p.nH, 2)} and ${N0(p.nL, 2)} send back ${N0(v[3])}%`,
          'never_all',
          'However many clear layers are piled up, they never send back all the light.',
          'No light is soaked up on the way.',
          S.vuk,
        ),
        L(
          '0.89 λ ÷ width',
          'narrow ridges scatter wide',
          (v, p) => `0.89 × ${N0(v[2])} ÷ ${N0(p.w)} nm = ${v[4] >= 180 ? 'every way' : N0(v[4]) + '°'}`,
          'half_below',
          'A ridge half as wide spreads the light exactly twice as far round, until it goes every way.',
          'One plain slit. Real ridges are ragged, which spreads light more.',
          S.vuk,
        ),
        L(
          'size ÷ 0.00029 × √light',
          'far off, only light counts',
          (v, p) => `${N0(p.sp, 1)} cm ÷ 0.00029 × √(${N0(v[3])}% × 120 ÷ ${N0(v[4])} × ${N0(eyeS(v[2]), 2)}) = ${metres(v[5])}`,
          'light_reach',
          'Four times the light is seen exactly twice as far.',
          'A white page counts as 1. Our eyes see blue poorly: only the share shown. Haze is left out, and the size is our pick.',
        ),
      ],
      f: p0 => {
        const p = now(p0),
          n = p.f * p.nH + (1 - p.f) * p.nL,
          o = n * p.d,
          s = Math.sin(p.tl * rad),
          lam = 2 * p.d * Math.sqrt(Math.max(0.01, n * n - s * s)),
          R = 100 * stackR(p.nH, p.nL, p.f * p.d, (1 - p.f) * p.d, Math.round(p.N), 2 * o);
        return [
          p.nH,
          o,
          lam,
          R,
          Math.min(180, (0.886 * lam) / p.w / rad),
          (p.sp / 100 / SIGHT) * Math.sqrt(Math.max(1e-6, (((R / 100) * 120) / Math.min(180, (0.886 * lam) / p.w / rad)) * eyeS(lam))),
        ];
      },
      lim: eyeLim(1, 2),
      real: own.real,
      sel: drinks ? 'wet' : 'd',
    };
  },
  twist(l) {
    const D0 = forms.twist.l[l].x,
      big = D0 > 1,
      own = forms.twist.l[l],
      t0 = own.q ? own.q[0] : big ? (D0 > 20 ? 500 : 100) : 5,
      a0 = (t0 * 0.18) / D0;
    const kk = [
        K('t', 'sheet', v => N0(v, v < 10 ? 1 : 0) + ' nm sheets', t0 / 4, t0 * 4, t0, null, 1, G),
        K('a', 'turn', v => 'each turns ' + N0(v, 1) + '°', a0 / 3, a0 * 3, a0, 0, 1, G),
      ],
      half = L(
        'sheet × 180° ÷ turn',
        'like a spiral stair',
        (v, p) => `${N0(p.t, 1)} nm × 180 ÷ ${N0(p.a, 2)}° = ${len(v[1] * 1e-9)}`,
        'half_below',
        'Turn half as much from sheet to sheet, and half a turn takes exactly twice as long.',
        own.q
          ? 'The half turn was measured. The sheet is as thick as its fibres, about.'
          : 'The thickness of one sheet is our pick; the turn follows from the half turn.',
        ...(own.q ? [own.u] : []),
      );
    return big
      ? {
          k: [
            ...kk,
            K('c', 'crack width', v => 'crack ' + len(v * 1e-6) + ' wide', 2, 200, 20, 1, 1, G),
            K('G0', 'plain toughness', v => N0(v) + ' J/m² if straight', 50, 3000, 500, 2, 1, G),
            K('ar', 'area to break', v => N0(v, 1) + ' mm² to cross', 0.5, 60, 10, 2, 1, G),
          ],
          d: [
            ['strand', 'one sheet of fibres', v => N0(v, v < 10 ? 1 : 0) + ' nm', v => 4e-9, 't'],
            ['self', 'half a turn takes', v => len(v * 1e-9), v => v[1] * 2.4e-9, 'a'],
            ['crack', 'a crack must travel', v => N0(v, 2) + '× as far', v => v[1] * 3e-9, 'c'],
            ['dome', 'to break through it', v => pre(v, 'J'), () => 0.008, 'G0'],
          ],
          l: [
            half,
            L(
              'average √(1 + (πx ÷ D)²)',
              'tighter twist, longer crack',
              (v, p) => `a ${len(p.c * 1e-6)} crack in a ${len(v[1] * 1e-9)} twist: ${N0(v[2], 2)}×`,
              'twist_never_shortens',
              'A crack that follows a twist is never shorter than a straight one.',
              'That the crack follows the fibres all the way and never cuts across.',
              S.suk,
            ),
            L(
              'toughness × path × area',
              'more surface, more work',
              (v, p) => `${N0(p.G0)} × ${N0(v[2], 2)} × ${N0(p.ar, 1)} mm² = ${pre(v[3], 'J')}`,
              'twice',
              'Twice the surface costs exactly twice the work.',
              'The plain toughness and the area are guesses.',
              S.weav,
              S.suk,
            ),
          ],
          f: p => {
            const D = (p.t * 180) / p.a,
              u = (p.c * 1000 * Math.PI) / (2 * D),
              q = 0.5 * (Math.sqrt(1 + u * u) + Math.asinh(u) / u);
            return [p.t, D, q, p.G0 * q * p.ar * 1e-6];
          },
          lim: [],
          real: [],
          sel: 'a',
        }
      : {
          k: [
            ...kk,
            K('n', 'filling', v => 'bends light ' + N0(v, 2), 1.3, 1.8, 1.55, 1, 0, G),
            K('dn', 'unevenness', v => 'along and across differ ' + N0(v, 2), 0.01, 0.2, 0.06, 2, 1, G),
            K('N', 'half turns', v => N0(v) + ' half turns deep', 1, 80, 20, 2, 0, G),
            seen('sp', l === 'pollia' ? 0.5 : 2, 3, 'size'),
          ],
          d: [
            ['strand', 'one sheet of fibres', v => N0(v, 1) + ' nm', () => 4e-9, 't'],
            ['self', 'half a turn takes', v => N0(v) + ' nm', v => v[1] * 4e-9, 'a'],
            ['wave', 'the colour it answers', v => N0(v) + ' nm', () => 3e-6, 'n'],
            ['shine', 'light sent back', p1(), () => 1e-4, 'N'],
            ['berry', 'a flash we can see from', v => metres(v), (v, p) => p.sp * 2.2e-2, 'sp'],
          ],
          l: [
            half,
            L(
              'λ = 2 n × half turn',
              'one colour fits the stair',
              (v, p) => `2 × ${N0(p.n, 2)} × ${N0(v[1])} nm = ${N0(v[2])} nm`,
              'same_share',
              'If the stair shrinks by a share, its colour shrinks by exactly the same share.',
              'The half turn was worked back from the colour, so this match is no test.',
            ),
            L(
              '½ tanh²(π Δn L ÷ λ)',
              'only one way round',
              (v, p) => `½ of the light, ${N0(2 * v[3])}% of it caught`,
              'at_most_half',
              'A twist sends back one way of turning only, so never more than half.',
              'No light is soaked up.',
            ),
            L(
              'size ÷ 0.00029 × √light',
              'far off, only light counts',
              (v, p) => `${N0(p.sp, 1)} cm ÷ 0.00029 × √(${N0(v[3])}% × ${N0(eyeS(v[2]), 2)}) = ${metres(v[4])}`,
              'light_reach',
              'Four times the light is seen exactly twice as far.',
              'A white page counts as 1. Our eyes see blue poorly. Haze is left out, and the size is our pick.',
            ),
          ],
          f: p => {
            const D = (p.t * 180) / p.a,
              la = 2 * p.n * D,
              R = 50 * Math.tanh((Math.PI * p.dn * Math.round(p.N) * D) / la) ** 2;
            return [p.t, D, la, R, (p.sp / 100 / SIGHT) * Math.sqrt(Math.max(1e-6, (R / 100) * eyeS(la)))];
          },
          lim: eyeLim(1, 2),
          real: l === 'pollia' ? [[2, 'the paper calculates 445 nm', 445]] : [[2, 'measured 530 nm', 530]],
          sel: 'a',
        };
  },
  bumps(l) {
    return DEEP[forms.bumps.l[l].as || 'dry'](l);
  },
  dry(l) {
    const [s, d, g, al] = {
        lotus: [22.6, 6.55, 300, 3],
        pansy: [24.9, 4.42, 1000, 4],
        rose: [31.1, 12.2, 1500, 44],
        springtail: [0.8, 0.25, 100, 20],
        taro: [20.8, 5.03, 300, 9.5],
        earleaf: [24, 8.87, 1000, 26],
      }[l],
      w0 = 105,
      t0 = ANG(s, d, w0),
      gr = gripFor(t0, 10, al),
      sm = v => (v < 1 ? N0(v * 1000) + ' nm' : N0(v, 1) + ' µm');
    const own = ['lotus', 'taro', 'earleaf'].includes(l) ? S.lotusn : l === 'springtail' ? forms.bumps.l.springtail.u : S.schulte;
    return {
      k: [
        K('wax', 'wax', v => N0(v) + '°', 70, 120, w0, null, 0, G),
        K('g', 'pores in the skin', v => 'pores ' + len(v * 1e-9), 50, 3e4, g, 0, 1, G),
        K('d', 'bump width', v => 'tops ' + sm(v), s * 0.05, s * 0.9, d, 1, 1, G),
        K('s', 'bump spacing', v => sm(v) + ' apart', s * 0.35, s * 3, s, 1, 1, l === 'springtail' ? G : 0),
        K('gr', 'grip', v => 'the drop lags ' + N0(v, 1) + '°', 0.2, 90, gr, 3, 1, G),
        K('vol', 'drop size', v => N0(v, v < 0.1 ? 2 : v < 1 ? 1 : 0) + ' µl drop', 0.02, 60, 10, 3, 1, G),
        K('rn', 'rain', v => 'rain at ' + N0(v) + ' m/s', 0, 12, 9, 1),
        K(
          'sl',
          'slope of the leaf',
          v =>
            (l === 'springtail' ? 'back' : ['lotus', 'taro', 'earleaf', 'pansy'].includes(l) ? 'leaf' : 'petal').replace('pansy', 'petal') +
            ' leans ' +
            N0(v) +
            '°',
          2,
          80,
          l === 'springtail' ? 35 : l === 'earleaf' ? 40 : 15,
          4,
          0,
          G,
        ),
      ],
      d: [
        ['strand', 'on flat wax, a drop sits at', v => N0(v) + '°', () => 4e-9, 'wax'],
        ['tubes', 'pores keep out rain up to', v => N0(v, v < 10 ? 1 : 0) + ' m/s', (v, p) => p.g * 6e-9, 'g'],
        ['self', 'touching', p1(1), (v, p) => p.s * 7e-6, 's'],
        ['drop', 'the drop’s edge', v => N0(v) + '°', (v, p) => Math.cbrt(p.vol) * 2.4e-3, 'd'],
        ['tilt', 'rolls off at a tilt of', v => (v >= 90 ? 'never' : N0(v, v < 10 ? 1 : 0) + '°'), () => 0.05, 'gr'],
        ['rain', 'so rain is gone in', v => (v < 0.1 ? N0(v * 1000) + ' ms' : N0(v, 2) + ' s'), () => 0.02, 'sl'],
      ],
      l: [
        L(
          '√(8 γ cos θ ÷ ρ pore)',
          'rain pushes, pores push back',
          (v, p) =>
            `4 × 0.072 × ${N0(-Math.cos(p.wax * rad), 2)} ÷ ${len(p.g * 1e-9)} holds ${pre(v[1] * v[1] * 500, 'Pa')}: rain at ${N0(v[1], 1)} m/s`,
          'rain_pore',
          'A pore four times narrower keeps out rain twice as fast.',
          'Round, even pores of a size we picked, and a steady push. The very first tap is harder, so the true limit is lower.',
          own,
          S.deng,
          S.gunn,
        ),
        L(
          'tops ÷ floor',
          'held up, it meets only tops',
          (v, p) => `¼π (${sm(p.d)} ÷ ${sm(p.s)})² = ${N0(v[2], 1)}%`,
          'half_tops_quarter',
          'Tops half as wide, just as far apart, touch exactly a quarter as much.',
          l === 'springtail'
            ? 'Its grains are 200 to 300 nm across. We chose their spacing to give an angle just over the 160° seen.'
            : 'Flat round tops. We chose their width to give the measured angle.',
          own,
        ),
        L(
          'f (cos θ + 1) − 1',
          'the rest is air',
          (v, p) => `${N0(v[2] / 100, 3)} × ${N0(1 + Math.cos(p.wax * rad), 2)} − 1 → ${N0(v[3])}°`,
          'drop_between',
          'Bumps can only raise the angle, and never past a perfect ball.',
          'The drop rests on the tops and never sinks between.',
          S.cassie,
        ),
        L(
          'grip ÷ weight',
          'the edge drags behind',
          (v, p) => `a ${N0(foot(v[3], p.vol), 2)} mm foot under ${N0(p.vol)} µl → ${v[4] >= 90 ? 'stuck' : N0(v[4], 1) + '°'}`,
          'big_drops_roll',
          'A drop twice as wide grips twice as much but weighs 8 times as much, so a quarter of the pull downhill moves it.',
          l === 'rose' ? 'The lag is worked back from the measured 44°.' : 'How much the edge lags is our pick.',
          S.furm,
          own,
        ),
        L(
          '√(2 × way ÷ pull downhill)',
          'what is left pulls it away',
          (v, p) => `10 cm down a ${N0(p.sl)}° slope, less ${N0(v[4], 1)}° of grip = ${N0(v[5], 2)} s`,
          'slower_downhill',
          'Half the pull downhill makes the square of the time exactly double.',
          'The drop slides freely once it lets go. The slope is our pick.',
          S.furm,
        ),
      ],
      f: p => {
        const P = (-4 * GAM * Math.cos(p.wax * rad)) / (p.g * 1e-9),
          q = 25 * Math.PI * (p.d / p.s) ** 2,
          t = ANG(p.s, p.d, p.wax);
        const gg = p.gg || 1,
          al = rollN(t, p.vol, Math.min(p.gr, t - 1), gg),
          pull = Math.sin(p.sl * rad) - Math.sin(al * rad);
        return [p.wax, P > 0 ? Math.sqrt((2 * P) / 1000) : 0, q, t, al, Math.sqrt(0.2 / (9.81 * gg * Math.max(1e-6, pull)))];
      },
      lim: [
        [0, v => v[1] <= 0, 'this skin likes water: it soaks in'],
        [1, (v, p) => p.rn > v[1], 'this rain drives the water in'],
        [1, (v, p) => p.d >= p.s, 'the bumps now touch: no air left'],
        [4, (v, p) => v[4] >= p.sl - 0.3, 'it leans too little: the drop stays'],
      ],
      real: [
        ...{
          lotus: [[3, 'measured 162°', 162]],
          pansy: [
            [3, 'measured 169°', 169],
            [4, 'measured under 5°', [0, 5]],
          ],
          rose: [
            [3, 'measured 155.6°', 155.6],
            [4, 'measured 44°', 44],
          ],
          springtail: [[3, 'measured over 160°', [160, 180]]],
          taro: [[3, 'measured 165°', 165]],
          earleaf: [[3, 'measured 157°', 157]],
        }[l],
        [1, 'big raindrops: 9 m/s'],
      ],
      sel: l === 'rose' ? 'sl' : 'gr',
    };
  },
  glare(l) {
    const s = forms.bumps.l[l].x * 1000,
      own = forms.bumps.l[l],
      h = own.h,
      // what it lives in bends light too: next to water, skin has little to hide
      sea = own.sea || 1,
      bare = n => ((n - sea) / (n + sea)) ** 2,
      wing = l !== 'moth';
    return {
      k: [
        K('n', 'the material', v => 'bends light ' + N0(v, 2), 1.3, 1.8, 1.56, null),
        K('s', 'bump spacing', v => N0(v) + ' nm apart', 80, 500, s, 0, 0, own.sea ? G : 0),
        K('h', 'bump height', v => N0(v) + ' nm tall', 5, 600, h, 1, 0, own.sea ? 0 : G),
        K('far', 'bare shine', v => 'bare, seen from ' + N0(v) + ' m', 10, 300, 100, 3, 1, G),
      ],
      d: [
        ['strand', 'the material bends light', v => N0(v, 2) + '×', () => 4e-9, 'n'],
        ['self', 'bumps vanish for waves over', v => N0(v) + ' nm', (v, p) => p.s * 8e-9, 's'],
        ['dark', 'light that bounces off', p1(own.sea ? 3 : 2), () => 4e-6, 'h'],
        [
          wing ? 'wing' : 'eye',
          own.sea ? 'passes through a leg' : wing ? 'passes through the wing' : 'reaches the eye',
          p1(own.sea ? 2 : 1),
          () => own.wide || (wing ? 0.05 : 0.004),
          'h',
        ],
        ['glint', 'a hunter sees the glint at', v => metres(v), () => own.wide || (wing ? 0.08 : 0.05), 'far'],
      ],
      l: [
        L(
          'spacing × n',
          'light shrinks inside',
          (v, p) => `${N0(p.s)} nm × ${N0(p.n, 2)} = ${N0(v[1])} nm`,
          'never_shorter',
          'The wave that is fooled is never shorter than the spacing itself.',
          'Light sees the bumps as one smooth slope only above this wave.',
          S.clap,
        ),
        L(
          'R₀ (sin φ ÷ φ)², φ = 2π n̄ h ÷ λ',
          'no sudden step to bounce from',
          (v, p) => `bare ${N0(100 * bare(p.n), 1)}% → ${N0(v[2], v[2] < 0.01 ? 4 : 2)}%`,
          'bumps_never_brighten',
          'However tall the bumps, they never send back more than the bare face.',
          'Straight-sided cones. Averaged over all the waves we see.' +
            (own.sea ? ' The skin lies in sea water, which bends light 1.34 ≈.' : ''),
          S.clap,
          ...(own.sea ? [own.u] : []),
        ),
        L(
          wing ? '(1 − R)²' : '1 − R',
          wing ? 'two sides, two losses' : 'what is left goes in',
          (v, p) => `${N0(100 - v[2], 2)}%${wing ? ' twice' : ''} = ${N0(v[3], 1)}%`,
          'two_sides',
          'Two sides never pass more than one.',
          'Nothing is soaked up.',
        ),
        L(
          'distance × √(R ÷ R₀)',
          'light thins as it spreads',
          (v, p) => `${N0(p.far)} m × ${N0(v[4] / p.far, 2)} = ${metres(v[4])}`,
          'light_reach',
          'Four times the light sent back is seen exactly twice as far.',
          'The bare distance is our pick. Only the ratio means something.',
        ),
      ],
      f: p => {
        const R0 = bare(p.n),
          nb = (sea + p.n) / 2,
          c = p.s * p.n;
        let t = 0;
        for (let i = 0; i <= 30; i++) {
          const la = 400 + 10 * i,
            f = (2 * Math.PI * nb * p.h) / la;
          t += la < c ? 1 : (Math.sin(f) / f) ** 2;
        }
        const R = (R0 * t) / 31;
        return [p.n, c, 100 * R, 100 * (wing ? (1 - R) ** 2 : 1 - R), p.far * Math.sqrt(R / R0)];
      },
      lim: [],
      real: [],
      sel: 'h',
    };
  },
  shark(l) {
    const own = forms.bumps.l[l],
      [T, U, r, L0, rest] = own.q;
    return {
      k: [
        K('T', 'sea', v => 'sea at ' + N0(v) + ' °C', 0, 30, T, 0),
        K('U', 'speed', v => 'swims ' + N0(v, 1) + ' m/s', 0.4, 14, U, 0, 1, l === 'shark' || own.u2 ? 0 : G),
        K('r', 'rib width', v => 'ribs ' + N0(v) + ' µm', 10, 400, r, 1, 1),
        K('L', 'body length', v => N0(v, 1) + ' m shark', L0 / 10, L0 * 2.4, L0, 3, 1, G),
        K('P0', 'body at rest', v => 'body burns ' + N0(v, v < 10 ? 1 : 0) + ' W', rest / 15, rest * 4, rest, 4, 1, G),
        K('ef', 'muscle and tail', v => N0(100 * v) + '% becomes push', 0.08, 0.3, 0.175, 4, 0, G),
      ],
      d: [
        ['gas', 'how thick the water is', v => N0(v, 2) + ' mm²/s', () => 2e-9, 'T'],
        ['slow', 'the slow layer at the skin', v => N0(v, 1) + ' µm', v => v[1] * 4e-5, 'U'],
        ['ribs', 'ribs, in slow layers', v => N0(v, v < 10 ? 1 : 0), (v, p) => p.r * 7e-6, 'r'],
        ['calm', 'rubbing saved', v => (v < 0 ? 'worse' : N0(v, 1) + '%'), (v, p) => p.r * 1.4e-5, 'r'],
        ['body', 'drag on the whole shark', v => pre(v, 'N'), (v, p) => p.L * 1.25, 'L'],
        ['heap', 'fat burned over 1,000 km', v => N0(v, v < 1 ? 2 : v < 100 ? 1 : 0) + ' kg', null, 'P0'],
      ],
      l: [
        L(
          'ν ÷ u*',
          'water held by the skin',
          (v, p) => `${N0(v[0], 2)} mm²/s at ${N0(p.U, 1)} m/s → ${N0(v[1], 1)} µm`,
          'faster_thinner',
          'Faster rubbing can only leave a thinner slow layer.',
          'Smooth, steady water along a flat side.',
          S.bech,
        ),
        L(
          'rib ÷ slow layer',
          'is a swirl kept off?',
          (v, p) => `${N0(p.r)} ÷ ${N0(v[1], 1)} = ${N0(v[2], 1)}`,
          'twice',
          'Ribs twice as wide count exactly twice as much.',
          l === 'shark'
            ? 'The ribs were measured. Its speed was worked out from them, not timed.'
            : l === 'mako'
              ? 'The ribs were measured, and so was its cruising speed, on other makos.'
              : 'The ribs were measured. Its speed is a guess.',
          own.u,
          ...(own.u2 ? [own.u2] : []),
        ),
        L(
          'best at 16 layers',
          'too wide is worse',
          (v, p) => `9.9% × (1 − ((${N0(v[2], 1)} − 16) ÷ 16)²): saves ${N0(Math.max(0, v[3]), 1)}%`,
          'best_rib',
          'No rib saves more than 9.9%, and only one size reaches it.',
          'The peak is measured. The curve’s shape is our estimate ≈.',
          S.bech,
        ),
        L(
          '½ ρ U² S c',
          'the whole body feels it',
          (v, p) => `${N0(p.L, 1)} m at ${N0(p.U, 1)} m/s, less ${N0(Math.max(0, v[3]), 1)}% → ${pre(v[4], 'N')}`,
          'twice_speed_four_pull',
          'At the same rubbing c, twice the speed costs exactly four times the force.',
          'Skin area taken as 0.4 × length², with 30% added for its shape ≈.',
          S.iosi,
        ),
        L(
          '(swim + rest) × way',
          'going slow costs too',
          (v, p) =>
            `drag ÷ share pushed + rest ÷ speed: (${N0(v[4] / p.ef)} + ${N0(p.P0 / p.U)}) N × 1,000 km ÷ 39 MJ/kg = ${N0(v[5], 1)} kg`,
          'half_below',
          'At half the speed, the resting part of the bill is exactly twice as big.',
          'The resting burn and the share that becomes push are guesses.',
          S.iosi,
          S.wshark,
        ),
      ],
      f: p => {
        const nu = 1.05 * 1.792 * Math.exp(-0.0337 * p.T + 0.000221 * p.T * p.T),
          n = nu * 1e-6,
          c1 = 0.027 * ((p.U * p.L) / n) ** (-1 / 7),
          d = (n / (p.U * Math.sqrt(c1 / 2))) * 1e6,
          s = p.r / d,
          sv = 9.9 * (1 - ((s - 16) / 16) ** 2),
          dr = (((0.5 * 1025 * p.U ** 2 * 0.4 * p.L ** 2 * c1 * 7) / 6) * 1.3 * (1 - sv / 100)) / (1 + (p.slip || 0) / (11 * d));
        return [nu, d, s, sv, dr, ((dr / p.ef + p.P0 / p.U) * 1e6) / 39e6];
      },
      lim: [[2, v => v[2] > 34, 'ribs this big make swirls of their own']],
      real: own.real,
      sel: 'U',
    };
  },
  movers(l) {
    const tw = l === 'stork' ? 18 : l === 'pod' ? 45 : 0,
      part = (v, p) => (tw ? p.nd / Math.max(1e-6, v[3]) : (2 * p.nd) / p.Le ** 2 / Math.max(1e-9, v[2])),
      sz = { cone: [2, 15], dandelion: [0.1, 0.5], wheat: [1.5, 20], stork: [0.4, 30], pod: [2, 120] }[l],
      s0 = 0.2 / Math.sin(74 * rad) ** 2,
      mine = l === 'cone',
      need = { cone: 3, dandelion: 0.04, wheat: 6, stork: 80, pod: 110 }[l];
    return {
      k: [
        K('h', 'damp', v => N0(v) + '%', 5, 95, l === 'dandelion' ? 50 : 20, null),
        K('ao', 'outer fibres', v => 'outer fibres lie at ' + N0(v) + '°', 5, 90, 74, 0, 0, G),
        K('ai', 'inner fibres', v => 'inner at ' + N0(v) + '°', 5, 90, 33, 0, 0, G),
        K('t', 'thickness', v => N0(v, v < 1 ? 2 : 1) + ' mm thick', sz[0] / 8, sz[0] * 3, sz[0], 1, 1, G),
        K('n', 'stiffness', v => 'inside ' + N0(v, 1) + '× stiffer', 1, 20, 4.53 / 0.86, 1, 1),
        K('Le', 'length', v => N0(v, v < 5 ? 1 : 0) + ' mm long', sz[1] / 5, sz[1] * 3, sz[1], 2, 1, G),
        K(
          'nd',
          tw ? 'turn it needs' : mine ? 'thickness of a seed' : 'move it needs',
          v =>
            tw ? 'must turn ' + N0(v) + '°' : (mine ? 'a seed is ' : 'must move ') + N0(v, v < 1 ? 2 : 1) + ' mm' + (mine ? ' thick' : ''),
          need / 8,
          need * 6,
          need,
          tw ? 3 : 4,
          1,
          G,
        ),
        ...(tw ? [K('ph', 'lean', v => 'fibres lean ' + N0(v) + '°', 0, 45, tw, 2, 0, l === 'pod' ? 0 : G)] : []),
      ],
      d: [
        ['wet', 'damp in the air', v => N0(v) + '%', () => 8e-9, 'h'],
        ['section', 'the sides differ by', p1(1), () => 1.2e-4, 'ao'],
        [
          'curl',
          'so it bends',
          v => (v < 1e-4 ? 'flat' : 'radius ' + (1 / v < 1 ? N0(1 / v, 2) : N0(1 / v)) + ' mm'),
          (v, p) => p.t * 2e-3,
          't',
        ],
        [tw ? 'ribbon' : 'open', tw ? 'and turns' : 'and opens', v => N0(v) + '°', (v, p) => p.Le * 1.6e-3, 'Le'],
        ...(tw
          ? []
          : [
              [
                'cone',
                mine ? 'a way out for seeds' : 'its tip moves',
                v => (v < 10 ? thick(v) : N0(v) + ' mm'),
                (v, p) => p.Le * (mine ? 6e-3 : 3e-3),
                'Le',
              ],
            ]),
        [
          'clock',
          mine ? 'seeds can leave after' : 'it has done its work in',
          v => (v < 1 ? N0(v * 60, v * 60 < 1 ? 1 : 0) + ' s' : v < 90 ? N0(v, v < 10 ? 1 : 0) + ' min' : N0(v / 60, 1) + ' h'),
          null,
          't',
        ],
      ],
      l: [
        L(
          's₀ sin² θ, each side',
          'wood swells across its fibres',
          (v, p) =>
            `0.22% × sin² of each angle: (${N0(s0 * Math.sin(p.ao * rad) ** 2, 2)} − ${N0(s0 * Math.sin(p.ai * rad) ** 2, 2)})% × ${N0(95 - p.h)} drier = ${N0(v[1], 1)}%`,
          'no_difference_no_bend',
          'If both sides shrink alike, nothing bends at all.',
          'The angles are our picks, chosen to give the measured 0.20 and 0.06.',
          S.dawson,
          S.rates,
        ),
        L(
          'K Δ ÷ thickness',
          'two strips glued together',
          (v, p) => `${N0(kap(p.n), 2)} × ${N0(v[1], 1)}% ÷ ${N0(p.t, 2)} mm${v[2] > 1e-4 ? ' → radius ' + N0(1 / v[2], 1) + ' mm' : ''}`,
          'bend_limit',
          'No pair of materials, in any thickness, bends more than 1.5 × the difference over the thickness.',
          'Both layers equally thick.',
          S.reys,
          S.dawson,
        ),
        tw
          ? L(
              'bend × length × ½ sin 2φ',
              'leaning fibres make it turn',
              (v, p) => `fibres at ${N0(p.ph)}° over ${N0(p.Le)} mm → ${N0(v[3])}°`,
              'best_lean',
              'No lean turns the strip more than half its bend, and only 45° reaches that.',
              'A thin, narrow strip.',
              forms.movers.l[l].u,
            )
          : L(
              'bend × length',
              'longer opens wider',
              (v, p) => `${N0(p.Le, 1)} mm ÷ ${v[2] > 1e-4 ? N0(1 / v[2], 1) + ' mm' : 'flat'} = ${N0(v[3])}°`,
              'twice',
              'Twice as long, it opens exactly twice as wide.',
              'It bends evenly from end to end.',
              S.reys,
            ),
        ...(tw
          ? []
          : [
              L(
                '(1 − cos θ) ÷ bend',
                'a small bend, a big move',
                (v, p) => `${N0(v[3])}° at the tip lifts ${thick(v[4])}`,
                'tip_in_circle',
                'The tip never moves farther than the width of the circle the strip bends into.',
                'The length is our pick.',
                S.reys,
              ),
            ]),
        L(
          'drying^1.5, part way',
          'it need not dry fully',
          (v, p) =>
            `96 × ${N0(p.t / 2, 2)}^1.5 = ${N0(96 * (p.t / 2) ** 1.5, 1)} min to dry; it needs ${N0(100 * part(v, p))}% of its full bend`,
          'open_sooner',
          'Bend twice as much, and half the full bend opens the same gap. The 96 minutes is a fit to real cones: nothing to prove.',
          mine ? 'Fitted to pine cones of many sizes.' : 'Fitted to pine cones, borrowed here.',
          S.reys,
        ),
      ],
      f: p => {
        const df = s0 * (Math.sin(p.ao * rad) ** 2 - Math.sin(p.ai * rad) ** 2) * (95 - p.h),
          k = (kap(p.n) * df) / 100 / p.t,
          th = k * p.Le,
          tm =
            -96 *
            (p.t / 2) ** 1.5 *
            Math.log(
              1 -
                Math.min(
                  0.9999,
                  Math.max(
                    1e-6,
                    tw
                      ? p.nd / Math.max(1e-6, (k * p.Le * 0.5 * Math.sin(2 * p.ph * rad)) / rad)
                      : (2 * p.nd) / p.Le ** 2 / Math.max(1e-9, k),
                  ),
                ),
            );
        return tw
          ? [p.h, df, k, (th * 0.5 * Math.sin(2 * p.ph * rad)) / rad, tm]
          : [p.h, df, k, th / rad, Math.abs(k) < 1e-6 ? 0 : (1 - Math.cos(Math.min(th, Math.PI))) / k, tm];
      },
      lim: [
        [0, (v, p) => p.ai >= p.ao, 'inside now swells as much: it won’t open'],
        [tw ? 3 : 4, (v, p) => part(v, p) >= 0.999, 'too damp or too stiff: it never gets that far'],
      ],
      real: mine
        ? [
            [3, 'measured up to 100°', [0, 100]],
            [5, 'measured: minutes to hours', [2, 600]],
          ]
        : [],
      sel: 'h',
    };
  },
  cells(l) {
    const c = forms.cells.l[l],
      [sg, kg] = { eel: [200, 17.2], catfish: [200, 17.2], ray: [5e4, 15], elephant: [200, 17.2] }[l],
      n = c.x === 6825 ? 6826 : c.x;
    return {
      k: [
        K('Ka', 'potassium', v => N0(v) + '×', 2, 80, 27.3, null, 1, G),
        K('Na', 'sodium', v => 'sodium ' + N0(v) + '× outside', 2, 40, 12.5, 0, 1, G),
        K('ef', 'what gets out', v => N0(100 * v) + '% gets out', 0.2, 1, 0.84, 0, 0, G),
        K('n', 'cells in a row', v => N0(v) + ' cells', Math.max(1, n / 8), n * 1.6, n, 1, 1, G),
        K(
          'sg',
          'water',
          v =>
            (v < 1000 ? 'fresh' : v < 2e4 ? 'brackish' : 'salt') +
            ' water, ' +
            (v < 1000 ? N0(v) + ' µS' : N0(v / 1000, 1) + ' mS') +
            '/cm',
          20,
          6e4,
          sg,
          2,
          1,
          G,
        ),
        K(
          'E',
          'enough to feel',
          v => 'felt at ' + (v < 0.01 ? N0(v * 1e6) + ' µV' : v < 1 ? N0(v * 1000) + ' mV' : N0(v, 1) + ' V') + '/cm',
          l === 'elephant' ? 1e-5 : 0.02,
          l === 'elephant' ? 0.1 : 5,
          l === 'elephant' ? 0.001 : 1,
          3,
          1,
          G,
        ),
      ],
      d: [
        ['ions', 'more potassium inside', v => N0(v) + '×', () => 2e-8, 'Ka'],
        ['cell', 'one cell makes', v => N0(v) + ' mV', () => 2e-4, 'Na'],
        ['charged', 'the row adds up to', v => pre(v, 'V'), () => 0.02, 'n'],
        ['field', 'the water carries', v => pre(v, 'A'), () => 2, 'sg'],
        ['reach', l === 'elephant' ? 'it can feel out to' : 'it can stun out to', v => metres(v), v => Math.max(1, v[4] * 4), 'E'],
      ],
      l: [
        L(
          '25.7 mV × ln(ratios)',
          'crowds push through doors',
          (v, p) => `25.7 × (ln ${N0(p.Ka)} + ln ${N0(p.Na)}) × ${N0(100 * p.ef)}% = ${N0(v[1])} mV`,
          'pushes_add',
          'The two crowds push one after the other, and their volts simply add.',
          'The ratios are worked back from the −85 and +65 mV measured. The 84% is our pick.',
          S.xu,
          S.keynes,
        ),
        L(
          'cells × volts',
          'each adds a little',
          (v, p) => `${N0(p.n)} × ${N0(v[1])} mV = ${pre(v[2], 'V')}`,
          'rows_add',
          'However a row is cut, its parts add to the whole.',
          'We counted the cells backwards from the volts.',
          c.u,
        ),
        L(
          'V ÷ R, R from saltiness',
          'saltier water, more flow',
          (v, p) => `${pre(v[2], 'V')} ÷ ${N0(kg / (p.sg * 1e-4), kg / (p.sg * 1e-4) < 10 ? 1 : 0)} Ω = ${pre(v[3], 'A')}`,
          'twice',
          'Water twice as salty carries exactly twice the flow.',
          l === 'ray'
            ? 'How the body’s shape spreads the current is one number. Here it is our guess ≈, set so that volts times amps come to about the 1 kW reported at best.'
            : 'How the body’s shape spreads the current is one fitted number.',
          S.spread,
        ),
        L(
          '√(I ÷ 4πσE)',
          'it thins as it spreads',
          (v, p) =>
            `${pre(v[3], 'A')} spread to ${p.E < 1 ? N0(p.E * 1000, p.E < 0.01 ? 2 : 0) + ' mV' : N0(p.E, 1) + ' V'}/cm → ${metres(v[4])}`,
          'light_reach',
          'An animal that feels a field four times weaker feels it exactly twice as far away.',
          'Current leaves one end evenly in open water. The threshold is a guess.',
          S.spread,
          S.cat,
        ),
      ],
      f: p => {
        const u = 25.69 * (Math.log(p.Ka) + Math.log(p.Na)) * p.ef,
          V = (u * p.n) / 1000,
          s = p.sg * 1e-4,
          I = (V * s) / kg;
        return [p.Ka, u, V, I, Math.sqrt(I / (4 * Math.PI * s * p.E * 100))];
      },
      lim: [],
      real: {
        eel: [
          [2, 'measured 860 V', 860],
          [3, 'reported up to 1 A', [0, 1]],
        ],
        catfish: [[2, 'reported 350 V', 350]],
        ray: [[2, 'reported 50 to 60 V', [50, 60]]],
        elephant: [[2, 'reported about 1 V ≈', 1]],
      }[l],
      sel: 'n',
    };
  },
  wings(l) {
    const c = forms.wings.l[l],
      ma = l === 'maple',
      R = { maple: 4, humming: 4.5, monarch: 3.9, skimmer: 3.6, moth: 4.3, hoverfly: 0.85, mahogany: 8.6, buddha: 7.7 }[l],
      // how fast the tip runs for each metre of fall, and how often it turns: timed for five wings, five times for a seed
      [J, turns] = {
        maple: [5, 18],
        humming: [2.0 / 1.2, 7],
        monarch: [1.7 / 0.5, 7],
        skimmer: [0.9 / 0.6, 4],
        moth: [3.5 / 0.6, 13],
        hoverfly: [1.6 / 1.5, 30],
      }[l] || [5],
      C0 = 2 / (1.225 * (1.1 / Math.sqrt(2.09)) ** 2);
    return {
      k: [
        K('z', 'height above the sea', v => N0(v) + ' m up a mountain', 0, 5000, 0, null),
        K('q', 'load', v => N0(v, 2) + ' N on each m²', 0.07, 45, c.x, 0, 1),
        K('C', 'grip on the air', v => 'air grip ' + N0(v, 1), 0.5, 6, C0, 1, 0, G),
        K('R', 'wing length', v => N0(v, 1) + ' cm wing', 0.5, 15, R, 2, 1, G),
        K('J', 'tip speed', v => 'tip ' + N0(v, 1) + '× as fast', 1, 9, J, 2, 0, turns && !ma ? 0 : G),
        K('H', 'height', v => 'from ' + N0(v) + ' m up', 2, 60, ma ? 15 : 10, 3, 1, G),
        K('W', 'wind', v => N0(v, 1) + ' m/s wind', 0, 12, 3, 3, 0, G),
        ...(ma ? [K('Y', 'years to seed', v => N0(v) + ' years to make seed', 5, 80, 25, 4, 0, G)] : []),
      ],
      d: [
        ['gas', 'a litre of air weighs', v => N0(v, 2) + ' g', () => 3e-8, 'z'],
        ['self', 'weight on each m²', v => N0(v, 2) + ' N', () => (ma ? 0.004 : 4e-4), 'q'],
        ['fall', 'so it falls at', v => N0(v, 2) + ' m/s', (v, p) => p.R * 0.025, 'C'],
        ['fall2', 'spinning', v => N0(v) + ' turns a second', (v, p) => p.R * 0.022, 'R'],
        ['land', 'and lands', v => metres(v) + ' away', (v, p) => Math.max(10, v[4] * 1.3), 'W'],
        ...(ma ? [['forest', 'so a forest moves', v => metres(v) + ' a year', () => 200, 'Y']] : []),
      ],
      l: [
        L(
          'weight ÷ wing area',
          'light body, wide wing',
          (v, p) => `${N0(p.q, 2)} N on each m² of wing, in air of ${N0(v[0], 2)} g a litre`,
          'twice_as_big_presses',
          'Grow twice in every direction, and each bit of wing carries exactly twice as much.',
          'Its own wing, as weighed.',
          c.u,
        ),
        L(
          '√(2 × load ÷ (air × grip))',
          'air must push back',
          (v, p) => `√(2 × ${N0(p.q, 2)} ÷ (${N0(v[0], 2)} × ${N0(p.C, 2)})) = ${N0(v[2], 2)} m/s`,
          'load_speed',
          'Four times the load falls exactly twice as fast.',
          ma
            ? 'The grip was set from this very seed.'
            : c.rough
              ? 'The grip comes from the maple seed. This seed was timed, but we could only read its speed by eye from a graph ≈.'
              : 'The grip comes from the maple seed. This wing is a real test.',
          S.lent,
          c.u,
        ),
        L(
          'tip speed ÷ circle',
          'falling turns it',
          (v, p) => `${N0(p.J, 1)} × ${N0(v[2], 2)} ÷ (2π × ${N0(p.R, 1)} cm) = ${N0(v[3])} a second`,
          'half_below',
          'A wing half as long turns exactly twice as fast.',
          turns && !ma
            ? `In the test its tip ran ${N0(J, 1)} times as fast as it fell, so that is used here. The wing’s length is worked back from its turns.`
            : 'That the tip runs about five times as fast as it falls ≈.' +
                (ma ? ' A maple seed was timed at 18 turns a second.' : ' Borrowed from the maple seed.'),
          turns ? S.wingst : S.lent,
        ),
        L(
          'time in the air × wind',
          'slow is far',
          (v, p) => `${N0(p.H)} m ÷ ${N0(v[2], 2)} m/s × ${N0(p.W, 1)} m/s = ${metres(v[4])}`,
          'slow_is_far',
          'Falling half as fast carries it exactly twice as far.',
          'A steady wind and no gusts.',
          S.clark,
        ),
        ...(ma
          ? [
              L(
                'landing ÷ years',
                'each tree throws once more',
                (v, p) => `${metres(v[4])} ÷ ${N0(p.Y)} years = ${metres(v[5])} a year`,
                'forest_speed',
                'However many generations pass, one landing each time gives this speed and no other.',
                'No storms, birds or rivers. That is what the real forests must have had.',
                S.clark,
              ),
            ]
          : []),
      ],
      f: p => {
        const ro = 1.225 * Math.exp(-p.z / 8400),
          v = Math.sqrt((2 * p.q) / (ro * p.C)),
          r = (p.J * v) / ((2 * Math.PI * p.R) / 100),
          x = (p.H / v) * p.W;
        return ma ? [ro, p.q, v, r, x, x / p.Y] : [ro, p.q, v, r, x];
      },
      lim: [],
      real: ma
        ? [
            [2, 'measured 1.10 m/s: it set the rule', 1.1],
            [3, 'measured 18 a second', 18],
            [5, 'after the ice: 100 to 1,000 m a year', [100, 1000]],
          ]
        : c.rough
          ? [[2, `measured about ${N0(c.rough[0], 1)} to ${N0(c.rough[1], 1)} m/s ≈`, c.rough]]
          : [
              [2, `measured ${N0(c.y, 2)} m/s`, c.y],
              [3, `measured ${turns} a second`, turns],
            ],
      sel: 'q',
    };
  },
  branches(l) {
    return l === 'oak' ? DEEP.tree() : DEEP.vessels(l);
  },
  vessels(l) {
    const own = forms.branches.l[l],
      q = own.q,
      n = own.x,
      fl = own.full;
    return {
      k: [
        K('r', 'smallest pipe', v => len(v * 1e-6), q[0] / 5, q[0] * 6, q[0], null, 1, own.real ? 0 : G),
        K('n', 'branching number', v => 'branching number ' + N0(v, 2), 1.9, 3.2, n, 0),
        K('N', 'splits', v => N0(v) + ' splits', 4, 30, q[1], 1, 0, G),
        K(
          'mu',
          'thickness of the ' + fl,
          v => fl + ' ' + N0(v / (fl === 'air' ? 0.018 : 1), 1) + (fl === 'air' ? '× as thick as air' : '× as thick as water'),
          q[2] / 4,
          q[2] * 4,
          q[2],
          2,
          1,
          fl === 'blood' ? G : 0,
        ),
        K('Lr', 'pipe length', v => 'each ' + N0(v) + '× as long as wide'.replace('wide', 'its radius'), 5, 100, q[3], 2, 1, G),
        K(
          'Q',
          'flow',
          v =>
            (v < 1e-3 ? N0(v * 1e6) + ' nl' : v < 1 ? N0(v * 1000) + ' µl' : v < 1000 ? N0(v) + ' ml' : N0(v / 1000) + ' litres') +
            ' a minute',
          q[4] / 10,
          q[4] * 10,
          q[4],
          3,
          1,
          G,
        ),
      ],
      d: [
        ['capil', 'the smallest pipe', v => len(v * 1e-6), (v, p) => p.r * 1e-5, 'r'],
        ['fork', 'each split keeps', v => N0(v) + '% width', (v, p) => p.r * 1e-4, 'n'],
        ['self', 'so the trunk is', v => len(v * 1e-3) + ' in radius', v => v[2] * 0.02, 'N'],
        ['speed', 'pressure it needs', v => pre(v, 'Pa'), v => v[2] * 0.004, 'mu'],
        ['pump', 'work to keep it flowing', v => pre(v, 'W'), () => own.wide || (l === 'person' ? 0.12 : 0.01), 'Q'],
      ],
      l: [
        L(
          '2^(−1 ∕ n)',
          'two share one',
          (v, p) => `2^(−1 ÷ ${N0(p.n, 2)}) = ${N0(v[1])}%`,
          'cubes_add',
          'If each pipe’s flow grows as the cube of its width, the cubes of the widths add at a split. That is n = 3.',
          l === 'person'
            ? 'Flow goes as the cube when pumping and upkeep are balanced. Hearts of people measure 2.42, not 3, so something else matters there.'
            : 'Flow goes as the cube when pumping and upkeep are balanced. The branching number is the paper’s.',
          l === 'person' ? S.coro : forms.branches.l[l].u,
          S.murray,
        ),
        L(
          'smallest × 2^(splits ∕ n)',
          'back up through every split',
          (v, p) => `${len(p.r * 1e-6)} × 2^(${N0(p.N)} ÷ ${N0(p.n, 2)}) = ${len(v[2] * 1e-3)}`,
          'n_splits_double',
          'If the pipe is twice as wide after n splits, it doubles again with every n more.',
          'Every split is even. The number of splits is our pick.',
          S.murray,
        ),
        L(
          '8 μ Q ℓ ÷ π r⁴, all added',
          'thin pipes fight back',
          (v, p) => `${N0(p.N)} rounds of pipes, ${N0(p.Lr)} radii long → ${pre(v[3], 'Pa')}`,
          'half_pipe_eight',
          'Every pipe is so many of its own radii long. Half as wide, and so half as long, it needs exactly 8 times the push.',
          l === 'person'
            ? 'We chose the pipe length so the pressure comes out near a real one.'
            : own.real
              ? 'The lengths and the flow of one canal are from the paper’s table. We split it evenly six times, the sponge in only two steps, so our sum comes out higher. Its doors and nets are left out: they cost the most.'
              : 'The pipe lengths are guesses.',
          S.flow,
        ),
        L(
          'pressure × flow',
          'the pump pays for all',
          (v, p) =>
            `${pre(v[3], 'Pa')} × ${p.Q < 1 ? N0(p.Q * 1000) + ' µl' : p.Q < 1000 ? N0(p.Q) + ' ml' : N0(p.Q / 1000) + ' litres'} a minute = ${pre(v[4], 'W')}`,
          'twice_flow_four_power',
          'Twice the flow through the same pipes costs exactly four times the power.',
          own.real ? 'The flow of one canal, from the paper’s table.' : 'The flow is our pick.',
          S.flow,
        ),
      ],
      f: p => {
        const N = Math.round(p.N),
          Q = (p.Q * 1e-6) / 60;
        let P = 0;
        for (let i = 0; i <= N; i++) {
          const r = p.r * 1e-6 * 2 ** ((N - i) / p.n);
          P += (8 * p.mu * 1e-3 * (Q / 2 ** i) * p.Lr * r) / (Math.PI * r ** 4);
        }
        P += p.cap || 0;
        return [p.r, 100 * 2 ** (-1 / p.n), (p.r * 2 ** (N / p.n)) / 1000, P, P * Q];
      },
      lim: [],
      real: l === 'person' ? [[3, 'blood pressure: about 13 kPa', 13000]] : own.real || [],
      sel: 'n',
    };
  },
  tree() {
    return {
      k: [
        K('g', 'pores in the leaf’s walls', v => N0(v) + ' nm', 2, 2000, 10, null, 1, G),
        K('Pc', 'pull that lets air in', v => 'air breaks in at ' + N0(v, 1) + ' MPa', 0.3, 6, 1.9, 3, 1),
        K('rt', 'pipe', v => 'pipe ' + N0(v) + ' µm in radius', 5, 200, 50, 1, 1, G),
        K('N', 'splits in the leaf', v => N0(v) + ' splits', 0, 12, 6, 1, 0, G),
        K('n', 'branching number', v => 'branching number ' + N0(v, 2), 1.9, 3.1, 2.25, 1),
        K('u', 'sap speed', v => 'sap ' + N0(v, v < 0.1 ? 3 : 1) + ' mm/s', 0.05, 8, 1, 2, 1, G),
      ],
      d: [
        ['pores', 'pores this fine', v => N0(v) + ' nm', (v, p) => p.g * 1.2e-8, 'g'],
        ['menis', 'could hold up', v => pre(v, 'Pa'), (v, p) => p.g * 1.6e-8, 'g'],
        ['self', 'the finest vein', v => N0(v, 1) + ' µm', v => v[2] * 2e-4, 'N'],
        ['speed', 'each metre up costs', v => pre(v, 'Pa'), (v, p) => p.rt * 1e-5, 'rt'],
        ['forest', 'so the tallest tree is', v => metres(v), v => Math.max(20, v[4] * 1.6), 'Pc'],
      ],
      l: [
        L(
          '2 γ ÷ pore radius',
          'water clings in small holes',
          (v, p) => `2 × 0.072 ÷ ${N0(p.g)} nm = ${pre(v[1], 'Pa')}`,
          'half_below',
          'A pore half as wide holds water exactly twice as hard.',
          'Round pores that water wets fully. Their size is our pick.',
          S.koch,
        ),
        L(
          'pipe × 2^(−splits ∕ n)',
          'veins split and split',
          (v, p) => `${N0(p.rt)} µm × 2^(−${N0(p.N)} ÷ ${N0(p.n, 2)}) = ${N0(v[2], 1)} µm`,
          'cubes_add',
          'If each pipe’s flow grows as the cube of its width, the cubes of the widths add at a split. That is n = 3.',
          'Even splits. Flow goes as the cube when pumping and upkeep are balanced. Leaves measure 2.0 to 2.5, so more matters there.',
          forms.branches.l.oak.u,
        ),
        L(
          '8 μ u ÷ r² + ρ g',
          'rubbing, and plain weight',
          (v, p) => `${pre(v[3] - 9810, 'Pa')} of rubbing + 9.81 kPa of weight`,
          'only_adds',
          'Rubbing can only add to the plain weight of the water.',
          'One size of pipe all the way up.',
          S.flow,
        ),
        L(
          'pull ÷ cost',
          'the column must not snap',
          (v, p) => `(${pre(Math.min(v[1], p.Pc * 1e6), 'Pa')} − the leaf’s share) ÷ ${pre(v[3], 'Pa')} = ${metres(v[4])}`,
          'friction_costs',
          'Rubbing in the pipes can only make the tallest tree shorter.',
          'The breaking point is the redwoods’, 1.9 MPa.',
          S.koch,
        ),
      ],
      f: p => {
        const P = (2 * GAM) / (p.g * 1e-9),
          N = Math.round(p.N),
          r = p.rt * 2 ** (-N / p.n),
          mu = 1e-3,
          per = (8 * mu * p.u * 1e-3) / (p.rt * 1e-6) ** 2 + 9810,
          ul = (p.u * 1e-3 * (p.rt / r) ** 2) / 2 ** N,
          leaf = (8 * mu * ul * 0.1) / (r * 1e-6) ** 2;
        return [p.g, P, r, per, Math.max(0, (Math.min(P, p.Pc * 1e6) - leaf) / per)];
      },
      lim: [[3, v => v[4] <= 0, 'the leaf alone uses up all the pull']],
      real: [[4, 'paper’s limit 122 to 130 m', [122, 130]]],
      sel: 'Pc',
    };
  },
  tubes(l) {
    return l === 'bamboo' ? DEEP.bamboo() : DEEP.bone(l);
  },
  bamboo() {
    return {
      k: [
        K('E0', 'the chain', v => N0(v) + ' GPa', 20, 250, 138, null),
        K('cr', 'share of chains', v => N0(100 * v) + '% good chains', 0.05, 0.8, 0.3236, 0, 0, G),
        K('mf', 'angle of the chains', v => 'chains wind at ' + N0(v) + '°', 0, 50, 10, 0, 0, G),
        K('x', 'fibre outside', v => N0(v) + '% fibre outside', 20, 95, 60, 1),
        K('V', 'fibre in all', v => N0(v) + '% fibre in all', 15, 60, 38.08, 1),
        K('D', 'width', v => N0(v) + ' mm wide', 30, 200, 80, 2, 1, G),
        K('w', 'wall', v => N0(v) + ' mm wall', 3, 14.9, 14.9, 2, 1, G),
        K('F', 'push', v => 'pushed with ' + N0(v) + ' N', 10, 1000, 100, 3, 1, G),
        K('L', 'length', v => N0(v, 1) + ' m of it', 0.5, 6, 2, 3, 0, G),
        K('ro', 'density', v => N0(v) + ' kg/m³', 300, 1200, 630, 4),
      ],
      d: [
        ['strand', 'one cellulose chain', v => N0(v) + ' GPa', () => 4e-9, 'E0'],
        ['wet', 'one fibre', v => N0(v) + ' GPa', () => 4e-7, 'mf'],
        ['fibres', 'the outer rind', v => N0(v) + ' GPa', () => 8e-4, 'x'],
        ['wall', 'the whole tube', v => sig(v) + ' kN·m²', (v, p) => p.D * 1.6e-3, 'D'],
        ['pole', 'sags by', v => metres(v / 1000), (v, p) => p.L * 1.2, 'F'],
        ['grove', 'could stand', v => metres(v) + ' tall', v => v[5] * 1.7, 'ro'],
      ],
      l: [
        L(
          'E₀ × share × cos⁴ θ',
          'straight chains are stiff',
          (v, p) => `${N0(p.E0)} × ${N0(p.cr, 2)} × ${N0(Math.cos(p.mf * rad) ** 4, 2)} = ${N0(v[1])} GPa`,
          'lean_softens',
          'Chains that lean can only make the fibre softer.',
          'The share and the angle are our picks, to give the 42 GPa we use for one fibre.',
          S.nish,
        ),
        L(
          'fibre × share',
          'more fibre, stiffer',
          (v, p) => `${N0(v[1])} GPa × ${N0(p.x)}% → ${N0(v[2])} GPa`,
          'share_of_all',
          'The wall is never stiffer than the fibre in it.',
          'The soft part between counts little.',
          S.dixon,
          S.share,
        ),
        L(
          '∫ E r² dA',
          'far out counts most',
          (v, p) => `a ${N0(p.D)} mm tube with a ${N0(p.w)} mm wall: ${sig(v[3])} kN·m²`,
          'tube_beats_rod',
          'With the same amount of stuff, a tube is always at least as stiff as a rod.',
          'Round and even. The sizes are our example.',
          S.dixon,
        ),
        L(
          'F ℓ³ ÷ 3 EI',
          'how far it hangs',
          (v, p) => `${N0(p.F)} N on ${N0(p.L, 1)} m → ${metres(v[4] / 1000)}`,
          'twice_long_eight_sag',
          'Twice as long, it sags exactly eight times as far.',
          'Held at one end, small sag.',
        ),
        L(
          '∛(7.84 EI ÷ w)',
          'too tall, it buckles',
          (v, p) =>
            `w is its weight per metre: ∛(7.84 × ${sig(v[3])} kN·m² ÷ ${N0(p.ro * 9.81 * Math.PI * ((p.D / 2) ** 2 - (p.D / 2 - p.w) ** 2) * 1e-6, 1)} N/m) = ${metres(v[5])}`,
          'twice_as_tall',
          'To stand twice as tall, the tube must be exactly eight times stiffer.',
          'No taper, no leaves, no wind.',
          S.green,
        ),
      ],
      f: p => {
        const E = p.E0 * p.cr * Math.cos(p.mf * rad) ** 4,
          w = Math.min(p.w, p.D / 2 - 0.5),
          r = F1.bamboo(p.x, { V: p.V, E, D: p.D, w, L: p.L, F: p.F }),
          a = Math.PI * ((p.D / 2) ** 2 - (p.D / 2 - w) ** 2) * 1e-6;
        return [p.E0, E, r[1], r[2], r[3], Math.cbrt((7.84 * r[2] * 1000) / (p.ro * 9.81 * a))];
      },
      lim: [],
      real: [[2, 'measured 5 to 25 GPa, inside to outside', [5, 25]]],
      sel: 'D',
    };
  },
  shakers(l) {
    const [M, R, f, Gm] = {
      mouse: [0.0272, 1.3, 29, 66],
      rat: [0.3077, 2.6, 17.87, 53],
      dog: [26.8, 11.9, 4.6, 16],
      bear: [260, 24, 4, 24],
    }[l];
    return {
      k: [
        K('gam', 'water’s own pull', v => N0(v) + ' mN/m' + (v < 40 ? ', soapy' : ''), 20, 75, 72, null),
        K('R0', 'wet clump', v => 'clump ' + N0(2 * v, 1) + ' mm thick', 0.4, 5, 1.7, 0, 1, G),
        K('R', 'body', v => 'body ' + N0(2 * v, v < 5 ? 1 : 0) + ' cm thick', R / 4, R * 4, R, 1, 1),
        K('f', 'shaking', v => N0(v, v < 10 ? 1 : 0) + ' shakes a second', f / 6, f * 6, f, 1, 1),
        K('A', 'swing', v => 'skin swings ' + N0(v) + '° each way', 15, 120, 71.8, 1, 0, G),
        K('th', 'how water sits on hair', v => 'water sits at ' + N0(v) + '° on hair', 0, 120, 60, 3, 0),
        K('dh', 'gap between hairs', v => N0(v, 2) + ' mm between hairs', 0.05, 1.5, 0.28, 3, 1),
        K('M', 'body weight', v => (v < 1 ? N0(v * 1000) + ' g' : N0(v) + ' kg'), M / 8, M * 8, M, 4, 1),
      ],
      d: [
        ['wet', 'water pulls itself in with', v => N0(v) + ' mN/m', () => 3e-9, 'gam'],
        ['clump', 'a wet clump holds a drop with', v => pre(v / 1000, 'N'), (v, p) => p.R0 * 9e-3, 'R0'],
        ['beast', 'a shake whips it with', v => N0(v, v < 10 ? 1 : 0) + '× gravity', (v, p) => p.R * 0.075, 'f'],
        ['self', 'drops this small still stay', v => N0(v, v < 1 ? 2 : 1) + ' mm', (v, p) => p.R0 * 2.4e-2, 'f'],
        ['fur', 'water left in the fur', p1(), (v, p) => p.dh * 1e-2, 'dh'],
        ['heap', 'warmth saved, of a day’s food', p1(), null, 'M'],
      ],
      l: [
        L(
          '2π R₀ γ × 0.4',
          'a ring of water holds on',
          (v, p) => `2π × ${N0(p.R0, 1)} mm × ${N0(p.gam)} mN/m × 0.4 = ${pre(v[1] / 1000, 'N')}`,
          'twice',
          'A clump twice as wide holds exactly twice as hard.',
          'The 0.4 is their fit to drops let go by wet brushes. The clump is one of the three sizes they tried.',
          S.dick,
        ),
        L(
          'R (2π f A)²',
          'wide and fast beats heavy',
          (v, p) => `${N0(p.R, 1)} cm × (2π × ${N0(p.f, 1)} × ${N0(p.A * rad, 2)})² = ${N0(v[2], 1)} × gravity`,
          'small_shakes_fast',
          'A body a quarter as wide must shake exactly twice as fast for the same whip.',
          'The swing of 72° is worked back from their table, which it then fits to 5%.',
          S.dick,
        ),
        L(
          'grip ÷ whip = weight',
          'heavy drops tear off',
          (v, p) =>
            `${pre(v[1] / 1000, 'N')} ÷ ${N0(v[2], 1)} g = a ${N0((v[1] / 1000 / (v[2] * 9.81)) * 1e6, 2)} mg drop, ${N0(v[3], 2)} mm wide`,
          'twice_below',
          'Twice the whip throws off drops half as heavy.',
          'A round drop.',
          S.dick,
        ),
        L(
          '30% + 2γ cos θ ÷ (ρ gap 18 mm whip)',
          'fine gaps keep a share',
          (v, p) => `30% + ${N0(Math.max(0, v[4] - 30), 1)}% held between hairs = ${N0(v[4])}%`,
          'never_dry',
          'However hard it shakes, less than the trapped share can never be left.',
          'The 30% that never leaves is measured, not explained. The 18 mm depth is worked back from their fit.',
          S.dick,
        ),
        L(
          'water thrown × 0.6 λ ÷ a day’s food',
          'dry fur keeps you warm',
          (v, p) =>
            `${N0(47 * p.M ** 0.97)} g soaked in, ${N0(47 * p.M ** 0.97 * (1 - v[4] / 100))} g thrown off → ${N0(v[5])}% of a day at rest`,
          'share_of_all',
          'It never saves more than if every drop were thrown off.',
          'Six tenths of the heat comes from the body. A day at rest is 293 kJ × weight^0.75.',
          S.dick,
          S.kleib,
        ),
      ],
      f: p => {
        const F = 2 * Math.PI * p.R0 * p.gam * 0.4,
          Fg = F / 1000,
          a = (p.R / 100) * (2 * Math.PI * p.f * p.A * rad) ** 2,
          G0 = a / 9.81,
          m = Fg / 1000 / a,
          w = 1000 * Math.cbrt((6 * m) / (Math.PI * 1000)),
          left = Math.min(
            100,
            30 + (((100 * 2 * p.gam) / 1000) * Math.max(0, Math.cos(p.th * rad))) / (((1000 * p.dh) / 1000) * 0.0181 * a),
          ),
          W = 0.047 * p.M ** 0.97;
        return [p.gam, F / 1000, G0, w, left, (100 * W * (1 - left / 100) * 2257 * 0.6) / (293 * p.M ** 0.75)];
      },
      lim: [],
      real: [
        [2, 'measured ' + Gm + '×', Gm],
        ...(l === 'rat'
          ? [[4, 'measured 31%, give or take 12', [19, 43]]]
          : l === 'dog'
            ? [
                [4, 'about 30% stays, by their count', 30],
                [5, 'their estimate: a fifth of a day'],
              ]
            : []),
      ],
      sel: 'f',
    };
  },
  bone(l) {
    const own = forms.tubes.l[l],
      pt = own.k === 0,
      x = own.x,
      Z = own.q,
      ro = Z ? Z[2] : 2;
    return {
      net: own.net,
      k: [
        K(
          'sg',
          own.fill ? 'strength of the net' : 'bone strength',
          v => N0(v) + ' MPa',
          Z ? Math.min(40, Z[0] / 3) : 40,
          Z ? Math.min(300, Z[0] * 4) : 300,
          Z ? Z[0] : 150,
          null,
          0,
          G,
        ),
        K('x', 'radius ÷ wall', v => 'radius ' + N0(v, 1) + '× the wall', 1.02, 20, x, 0, 1),
        K(
          'M',
          'the load',
          v => 'bent by ' + (v < 5 ? pre(v, 'N·m') : N0(v) + ' N·m'),
          Z ? Z[1] / 20 : 5,
          Z ? Z[1] * 20 : 500,
          Z ? Z[1] : pt ? 50 : 150,
          1,
          1,
          G,
        ),
        K(
          'k',
          'what’s inside',
          v => (v < 0.05 ? (own.fill || 'air') + ' inside' : 'inside ' + N0(100 * v) + '% as heavy'),
          0,
          1,
          pt ? 0 : Z ? Z[5] : 0.5,
          2,
          0,
          G,
        ),
        K(
          'L',
          'length',
          v => N0(v * 100, v < 0.1 ? 1 : 0) + ' cm long',
          Z ? Z[3] / 3 : 0.05,
          Z ? Z[3] * 4 : 1,
          Z ? Z[3] : pt ? 0.6 : 0.25,
          3,
          1,
          G,
        ),
      ],
      d: [
        ['mineral', ((Z && Z[4]) || 'bone stuff') + ' can bear', v => N0(v) + ' MPa', () => 8e-8, 'sg'],
        ['self', 'radius ÷ wall', v => N0(v, 1), v => v[2] * 2e-3, 'x'],
        [
          'pole',
          own.fill ? 'so the tower must be' : Z && Z[4] ? 'so the leg must be' : 'so the bone must be',
          v => thick(v) + ' wide',
          (v, p) => p.L * 1.1,
          'M',
        ],
        ['weigh', 'against a solid rod', v => N0(v) + '% the weight', () => 0.1, 'k'],
        [
          'bonew',
          own.fill ? 'the whole tower weighs' : Z && Z[4] ? 'the whole leg weighs' : 'the whole bone weighs',
          gram,
          (v, p) => p.L * 1.2,
          'L',
        ],
      ],
      l: [
        L(
          'radius ÷ wall',
          'the shape it chose',
          (v, p) => `a wall one ${N0(p.x, 1)}th of the radius`,
          'half_below',
          'A wall half as thick makes this number exactly twice as big.',
          l === 'ptero'
            ? 'Pterosaur bones run from 3 to 10, some to 20.'
            : own.how
              ? own.how
              : Z
                ? 'Measured. The load is worked back so that the width comes out real.'
                : 'Most land mammals sit near 2.',
          forms.tubes.l[l].u,
          S.curr,
        ),
        L(
          '∛(4M ÷ πσ(1 − q⁴))',
          'hollow must be wider',
          (v, p) => `${p.M < 5 ? pre(p.M, 'N·m') : N0(p.M) + ' N·m'} at ${N0(p.sg)} MPa → ${thick(v[2])}`,
          'hollow_is_wider',
          'For the same strength, a hollow bone is never thinner outside than a solid one.',
          'It breaks where it is bent most.',
          S.curr,
        ),
        L(
          'wall + filling',
          'then weigh it',
          (v, p) => `${N0(v[3])}% of a rod that bears the same`,
          'tube_beats_rod',
          'With the same amount of stuff, a tube is always at least as stiff as a rod.',
          own.fill
            ? 'The water inside weighs nothing in the sea.'
            : Z && Z[4]
              ? 'The flesh inside weighs a little over water.'
              : 'Marrow weighs half as much as bone.',
          S.curr,
          S.alex,
        ),
        L(
          `× length × ${N0(ro * 1000)} kg/m³`,
          'the animal carries it',
          (v, p) => `${N0(p.L * 100)} cm of it = ${gram(v[4])}`,
          'twice',
          'Twice as long, it weighs exactly twice as much.',
          own.fill ? 'An even tube. It widens a little in life.' : 'An even tube with no knobbly ends.',
          S.curr,
        ),
      ],
      f: p => {
        const q = 1 - 1 / p.x,
          c = Math.cbrt((4 * p.M) / (Math.PI * p.sg * 1e6)),
          R = c * (1 - q ** 4) ** (-1 / 3),
          a = R * R * (1 - q * q + p.k * q * q);
        return [p.sg, p.x, 2000 * R, (100 * a) / (c * c), 1e6 * ro * Math.PI * a * p.L];
      },
      lim: [],
      real: own.real || [],
      sel: 'x',
    };
  },
};
Object.assign(DEEP, {
  jumpers(l) {
    const own = forms.jumpers.l[l],
      [e, m, t, Ar, Ln] = own.q,
      shot = own.as === 'shot',
      sting = own.as === 'sting',
      frog = own.as === 'frog',
      // a ball of water of this weight: how wide it is, and how the air holds it back
      ball = p => Math.cbrt((3 * p.m * 1e-6) / (4 * Math.PI * 1000)),
      secs = v => pre(v * 1e-3, 's'),
      long = v => metres(v * 1e-3);
    return {
      k: [
        K('e', 'spring energy', v => N0(v, 1) + ' J wound up for each kg', 0.3, 60, e, null, 1),
        K(
          'm',
          shot ? 'weight of the shot' : sting ? 'weight of the dart' : 'body weight',
          v => pre(v * 1e-3, 'g'),
          m / 20,
          m * 40,
          m,
          0,
          1,
          m < 0.1 ? G : 0,
        ),
        K('t', 'time to let go', v => 'let go in ' + secs(v), t / 8, t * 12, t, 2, 1),
        ...(Ar ? [K('Ar', 'side it shows the wind', v => 'faces the air with ' + N0(v) + ' mm²', Ar / 10, Ar * 20, Ar, 3, 1, G)] : []),
        K(
          'Ln',
          shot ? 'its own width' : sting ? 'radius of its tip' : 'body length',
          shot ? v => long(v) + ' wide' : sting ? v => 'a tip of ' + N0(v) + ' nm' : v => N0(v, v < 10 ? 1 : 0) + ' mm long',
          Ln / 3,
          Ln * 4,
          Ln,
          4,
          1,
          ['froghopper', 'stickhopper', 'jellyear', 'hydra'].includes(l) ? 0 : G,
        ),
      ],
      d: [
        [
          'arch',
          shot
            ? 'the push gives'
            : sting
              ? 'the stretched wall gives'
              : l === 'canetoad'
                ? 'its muscle gives'
                : frog
                  ? 'the stretched tendon gives'
                  : 'the bent spring holds',
          v => N0(v, 1) + ' J/kg',
          (v, p) => (shot ? p.Ln * 4e-3 : own.as ? 8e-9 : 4e-4),
          'e',
        ],
        ['spring', 'wound up in all', v => pre(v, 'J'), (v, p) => (shot ? p.Ln * 3e-3 : sting ? 3e-5 : p.Ln * (frog ? 7e-4 : 4e-4)), 'm'],
        [
          'self',
          shot ? 'so it leaves at' : sting ? 'so the dart strikes at' : 'so it takes off at',
          v => N0(v, 1) + ' m/s',
          (v, p) => (sting ? 0.012 : shot ? { hatthrower: 0.012, dungcannon: 0.004, jellyear: 0.09 }[l] : p.Ln * 3e-3),
          'e',
        ],
        [
          'whipg',
          'it is pressed with',
          v => (v >= 1e6 ? N0(v / 1e6, 1) + ' million' : N0(v, v < 10 ? 1 : 0)) + '× gravity',
          (v, p) => (sting ? 3e-5 : p.Ln * 3e-3),
          't',
        ],
        ...(sting
          ? [
              ['gap', 'while it moves only', v => metres(v), () => 3e-5, 't'],
              ['prick', 'and its tip presses with', v => pre(v, 'Pa'), (v, p) => p.Ln * 1e-8, 'Ln'],
            ]
          : [
              ['leap', shot ? 'the air stops it after' : 'so it could rise', v => metres(v), v => v[4] * 1.5, shot ? 'm' : 'Ar'],
              ['bodies', shot ? 'times its own width' : 'times its own length', v => N0(v, v < 10 ? 1 : 0) + '×', v => v[4] * 1.5, 'Ln'],
            ]),
      ],
      l: [
        L(
          'energy × weight',
          'all of it is one spring',
          (v, p) => `${N0(p.e, 1)} J/kg × ${pre(p.m * 1e-3, 'g')} = ${pre(v[1], 'J')}`,
          'twice',
          'Twice the weight needs exactly twice the energy.',
          own.as
            ? own.spring +
                (frog ? '.' : '. Only the part that ends up as movement is counted here, worked back from the speed that was seen.')
            : l === 'leaproach' || l === 'stickhopper'
              ? 'The energy is the one measured in the jump. How much of it a spring stored is not known here.'
              : 'The energy is the one measured in the jump. It is let go far faster than muscle can shorten, so it was stored first.',
          ...(own.as ? [own.u2 || own.u] : [S.burL, S.resil]),
        ),
        L(
          '√(2 E ÷ m)',
          'weight drops out',
          (v, p) => `√(2 × ${pre(v[1], 'J')} ÷ ${pre(p.m * 1e-3, 'g')}) = ${N0(v[2], 1)} m/s`,
          'same_speed_any_size',
          'A body k times heavier with k times the energy leaves at exactly the same speed.',
          frog
            ? 'Nothing is lost, and the height won before the feet let go is left out.'
            : 'Nothing is lost on the way' + (own.as ? '.' : ' to the legs.'),
          ...(own.as ? [own.u] : [S.bur, S.burL]),
        ),
        L(
          'speed ÷ time ÷ g',
          'sooner gone, harder pressed',
          (v, p) => `${N0(v[2], 1)} m/s in ${secs(p.t)} = ${N0(v[3], v[3] < 10 ? 1 : 0)}× gravity`,
          'half_below',
          'The same speed in half the time presses exactly twice as hard.',
          l === 'stickhopper'
            ? 'A steady push. It takes 30 ms in all, but we use 15 to match the measured pull.'
            : shot
              ? 'A steady push. The time is worked back from the hardest start that was filmed.'
              : 'A steady push from start to end.',
          own.as ? own.u : S.bur,
        ),
        ...(sting
          ? [
              L(
                '½ speed × time',
                'it hardly has to move',
                (v, p) => `½ × ${N0(v[2], 1)} m/s × ${secs(p.t)} = ${metres(v[4])}`,
                'half_run_half_time',
                'The same speed in half the time needs exactly half the way.',
                'A steady push from start to end.',
                own.u,
              ),
              L(
                'weight × kick ÷ tip',
                'all of it on one point',
                (v, p) => `${pre(p.m * 1e-6 * v[3] * 9.81, 'N')} on a tip ${N0(2 * p.Ln)} nm wide = ${pre(v[5], 'Pa')}`,
                'half_tip_four',
                'A tip half as wide presses exactly four times as hard.',
                'As if the prey stopped it as hard as the cell threw it. The authors say only: more than 7 GPa.',
                own.u,
              ),
            ]
          : shot
            ? [
                L(
                  'speed × weight ÷ drag',
                  'the air is thick for small things',
                  (v, p) => `${N0(v[2], 1)} m/s × ${pre(p.m * 1e-3, 'g')} ÷ (6π × air × ${metres(ball(p))}) = ${metres(v[4])}`,
                  'small_stops_soon',
                  'Twice as wide, and so eight times as heavy, it flies exactly four times as far.',
                  'A ball of water in still air, with no pull down. The simple rule of slow drag fits these flights better than the full one, and nobody quite knows why.',
                  own.u,
                ),
                L(
                  'way ÷ width',
                  'in its own measure',
                  (v, p) => `${metres(v[4])} ÷ ${long(p.Ln)} = ${N0(v[5])}`,
                  'half_below',
                  'The same flight for a shot half as wide is exactly twice as many widths.',
                  l === 'jellyear' ? 'The spore was measured.' : 'The width is worked back from the flight.',
                  own.u,
                ),
              ]
            : [
                L(
                  '(m ÷ 2k) ln(1 + k v² ÷ m g)',
                  'the air takes its share',
                  (v, p) => `without air ${metres((v[2] * v[2]) / 19.62)}, with it ${metres(v[4])}`,
                  'air_only_lowers',
                  'Air can only make the jump lower, never higher.',
                  'Straight up, with a drag of 1. Real jumps go forward. The area is our guess.',
                  own.as ? own.u : S.bur,
                ),
                L(
                  'height ÷ length',
                  'in its own measure',
                  (v, p) => `${metres(v[4])} ÷ ${N0(p.Ln, p.Ln < 10 ? 1 : 0)} mm = ${N0(v[5], v[5] < 10 ? 1 : 0)}`,
                  'half_below',
                  'The same height for a body half as long is exactly twice as many lengths.',
                  'Straight up. A flat jump would go farther.',
                  own.as ? own.u : S.bur,
                ),
              ]),
      ],
      f: p => {
        const m = p.m * 1e-6,
          E = p.e * m,
          v = Math.sqrt(2 * p.e),
          a = v / (p.t * 1e-3);
        if (sting) return [p.e, E, v, a / 9.81, 0.5 * v * p.t * 1e-3, (m * a) / (Math.PI * (p.Ln * 1e-9) ** 2)];
        if (shot) {
          const go = (v * m) / (6 * Math.PI * 1.81e-5 * ball(p));
          return [p.e, E, v, a / 9.81, go, go / (p.Ln * 1e-3)];
        }
        const k = 0.5 * 1.2 * p.Ar * 1e-6,
          h = (m / (2 * k)) * Math.log(1 + (k * v * v) / (m * 9.81));
        return [p.e, E, v, a / 9.81, h, h / (p.Ln * 1e-3)];
      },
      lim: [],
      real: own.real,
      sel: 'e',
    };
  },
  suckers(l) {
    const own = forms.suckers.l[l],
      [P, A, n, sh, M, Cd, z0 = 0] = own.q,
      one = own.one,
      glue = own.as === 'glue',
      wt = l === 'midge' || own.arm || (one && !own.real[1]) || (glue && !one) ? G : 0;
    return {
      k: [
        K(
          'P',
          glue ? 'glue' : 'pressure drop',
          v => (glue ? 'glue bears ' : 'pressure down by ') + pre(v, 'Pa'),
          P / 20,
          Math.max(3e5, P * 1.8),
          P,
          null,
          1,
        ),
        K('z', 'depth', v => N0(v, v < 10 ? 1 : 0) + ' m under water', 0, 60, z0, 0, 0, z0 ? G : 0),
        K(
          'A',
          glue ? 'one foot' : 'one sucker',
          v => (v < 1 ? N0(v, 3) : N0(v, glue && v < 10 ? 1 : 0)) + ' mm² each',
          A / 10,
          A * 10,
          A,
          1,
          1,
          own.arm || (one && !own.real[1]) ? G : 0,
        ),
        K('sh', glue ? 'share that sticks' : 'share that seals', v => N0(100 * v) + (glue ? '% stuck' : '% sealed'), 0.05, 1, sh, 1, 0, G),
        K(
          'n',
          glue ? 'feet' : 'suckers',
          v => N0(v) + (glue ? (v < 1.5 ? ' foot' : ' feet') : v < 1.5 ? ' sucker' : ' suckers'),
          1,
          l === 'midge' ? 6 : own.arm ? 300 : glue && !one ? n * 3 : 4,
          n,
          2,
          0,
          l === 'cuttlefish' || l === 'starfish' ? G : 0,
        ),
        K(
          'M',
          'body weight',
          v => (v < 1e-3 ? N0(v * 1e6, 1) + ' mg' : v < 1 ? N0(v * 1000) + ' g' : N0(v, 1) + ' kg'),
          M / 20,
          M * 60,
          M,
          3,
          1,
          wt,
        ),
        K('Cd', 'shape', v => 'drag ' + N0(v, 2), 0.05, 1.5, Cd, 4, 1, G),
      ],
      d: [
        ['strand', glue ? 'its glue bears' : 'it lowers the pressure by', v => pre(v, 'Pa'), () => 4e-9, 'P'],
        [
          'seal',
          glue ? 'by suction, left inside' : 'left inside the cup',
          v => (v < 0 ? '−' : '') + pre(Math.abs(v), 'Pa'),
          (v, p) => Math.sqrt(p.A) * 2e-4,
          'z',
        ],
        ['self', glue ? 'one foot holds' : 'one sucker holds', v => pre(v, 'N'), (v, p) => Math.sqrt(p.A) * 2.2e-3, 'A'],
        [
          'arm',
          own.arm ? 'one arm holds' : one ? 'so the whole foot holds' : glue ? 'all that are down hold' : 'all of them hold',
          v => pre(v, 'N'),
          (v, p) => Math.sqrt(p.A * p.n) * 3e-3,
          'n',
        ],
        ['ball', 'times its own weight', v => N0(v, v < 10 ? 1 : 0) + '×', (v, p) => Math.cbrt(p.M / 1000) * 3, 'M'],
        ['stream', 'so it stays in water at', v => N0(v, 1) + ' m/s', (v, p) => Math.cbrt(p.M / 1000) * 6, 'Cd'],
      ],
      l: [
        L(
          glue ? 'air + water above − glue' : 'air + water above − drop',
          glue ? 'if it were suction' : 'deeper leaves more to use',
          (v, p) =>
            `101 kPa of air + ${N0(9.98 * p.z)} of water − ${pre(p.P, 'Pa')} = ${v[1] < 0 ? '−' : ''}${pre(Math.abs(v[1]), 'Pa')}${v[1] < 0 ? (glue ? ': less than nothing' : ': the water is stretched') : ''}`,
          'deeper_more',
          'The water above only adds to the air: deeper down, a sucker never has less to use.',
          glue
            ? P > 101325
              ? 'A question, not a step: near the surface a sucker cannot hold this hard for long. It has to be glue, and glue is what its footprints are made of.'
              : 'A question, not a step: suction could hold this hard. What it leaves behind on the rock is glue.'
            : 'Sea water, 998 kg/m³ or a little more. Stretched water holds together, for a while.',
          glue ? own.u2 || own.u : S.smithS,
        ),
        L(
          glue ? 'glue × area × share that sticks' : 'drop × area × sealed share',
          glue ? 'a bigger foot, a bigger hold' : 'the sea presses it on',
          (v, p) =>
            `${pre(p.P, 'Pa')} × ${p.A < 1 ? N0(p.A, 3) : N0(p.A, glue && p.A < 10 ? 1 : 0)} mm² × ${N0(100 * p.sh)}% = ${pre(v[2], 'N')}`,
          'share_of_all',
          glue ? 'A foot that is only part stuck can only hold less.' : 'A leaky edge can only make it weaker.',
          glue
            ? 'It is pulled straight off smooth glass or plastic.'
            : l === 'remora'
              ? 'We set the sealed share so that the pull comes out near the reported 10 to 20 N.'
              : own.arm
                ? 'The size of the sucker is our pick: they come in many sizes.'
                : one
                  ? 'The size of its foot is our guess, and that all of it seals.'
                  : 'The whole cup keeps its seal.',
          l === 'midge' ? S.kang : l === 'clingfish' ? S.wain : one || glue ? own.u : S.smithS,
        ),
        L(
          glue ? '× feet' : '× suckers',
          'many small ones, one grip',
          (v, p) => `${pre(v[2], 'N')} × ${N0(p.n)} = ${pre(v[3], 'N')}`,
          'rows_add',
          glue ? 'However the feet are shared out, their pulls add.' : 'However the suckers are shared out, their pulls add.',
          'That all of them hold at once.',
          forms.suckers.l[l].u,
        ),
        L(
          '÷ weight',
          'force against gravity',
          (v, p) => `${pre(v[3], 'N')} ÷ ${pre(p.M * 9.81, 'N')} = ${N0(v[4], 1)}`,
          'twice_as_big',
          glue
            ? 'Grow twice in every direction: the feet grow 4 times, the weight 8 times, so the hold is worth half as much.'
            : 'Grow twice in every direction: the suckers grow 4 times, the weight 8 times, so the hold is worth half as much.',
          l === 'midge'
            ? 'Its weight is worked back from the pull of 600 times its weight that others measured.'
            : own.arm
              ? `One arm against a whole ${N0(M, M < 1 ? 1 : 0)} kg animal. Its weight is our pick.`
              : glue
                ? wt
                  ? 'Its weight is our guess. In the sea it weighs far less.'
                  : 'Its weight in air. In the sea it weighs far less.'
                : 'A typical body weight.',
          forms.suckers.l[l].u,
        ),
        L(
          '√(2 F ÷ ρ c A)',
          glue ? 'then the waves pull' : 'then the river pulls',
          (v, p) =>
            `its front meets the water with ${N0((p.M / 1000) ** (2 / 3) * 1e6, p.M < 0.001 ? 1 : 0)} mm²: it lets go at ${N0(v[5], 1)} m/s`,
          'twice_speed_four_pull',
          'Twice the speed pulls exactly four times as hard.',
          'Its front is taken as one side of a cube of the same weight, and it holds sideways as well as straight.' +
            (glue ? ' Water that rushes over it also lifts it: that is left out.' : ''),
          l === 'midge' ? S.kang : null,
        ),
      ],
      f: p => {
        const F = p.P * p.A * 1e-6 * p.sh,
          T = F * Math.round(p.n);
        return [
          p.P,
          101325 + 998 * 9.81 * p.z * 1.025 - p.P,
          F,
          T,
          T / (p.M * 9.81),
          Math.sqrt((2 * T) / (1025 * p.Cd * (p.M / 1000) ** (2 / 3))),
        ];
      },
      lim: glue ? [] : [[0, (v, p) => v[1] < -1e5, 'the water itself tears: bubbles break the hold']],
      real: own.real,
      sel: z0 ? 'z' : 'P',
    };
  },
  floats(l) {
    const own = forms.floats.l[l],
      dome = own.as === 'dome',
      [E, d, t, Lg, Tu, rw, rb] = own.q,
      // widths are in nm for a tube of protein, in mm for a wall of shell
      un = dome ? 1e-3 : 1e-9,
      wide = v => metres(v * un),
      stuff = dome ? 2700 : 1350;
    return {
      k: [
        K(
          'E',
          dome ? 'strength of the wall' : 'stiffness of the wall',
          v => (dome ? 'bears ' + N0(v) + ' MPa' : N0(v, 1) + ' GPa stiff'),
          E / 6,
          E * 4,
          E,
          1,
          1,
          G,
        ),
        K(
          'd',
          dome ? 'curve of the wall' : 'width',
          v => (dome ? 'as round as a ball ' + wide(v) + ' wide' : wide(v) + ' wide'),
          d / 4,
          d * 4,
          d,
          0,
          1,
          own.g && !dome ? G : 0,
        ),
        K('t', 'wall', v => 'wall ' + wide(v), t / 2, t * 3, t, 0, 1, dome ? 0 : G),
        ...(dome ? [] : [K('Lg', 'length', v => wide(v) + ' long', Lg / 4, Lg * 4, Lg, 1, 1, l === 'anabaena' ? 0 : G)]),
        K(
          'Tu',
          dome ? 'air on top of the sea' : 'push of its own cell',
          v => (dome ? 'air adds ' : 'the cell presses with ') + pre(v, 'Pa'),
          0,
          Math.max(5e5, Tu * 4),
          Tu,
          2,
          0,
          l === 'anabaena' ? 0 : G,
        ),
        K('rb', dome ? 'body and shell' : 'the cell without gas', v => 'body ' + N0(v) + ' kg/m³', rw + 4, rw + 300, rb, 4, 0, G),
      ],
      d: [
        ['self', 'the box, width ÷ wall', v => N0(v) + '×', (v, p) => p.d * un * (dome ? 1.6 : 6), 'd'],
        ['giveway', dome ? 'its wall breaks at' : 'it is pressed flat at', v => pre(v, 'Pa'), (v, p) => p.d * un * (dome ? 1.6 : 3), 't'],
        [
          'deep',
          'so it is safe down to',
          v => (v <= 0 ? 'nowhere' : v < 10 ? N0(v, 1) + ' m' : N0(v) + ' m'),
          v => Math.max(1, v[2]),
          'Tu',
        ],
        ['airy', 'a litre of it weighs', v => (v < 1000 ? N0(v) + ' g' : N0(v / 1000, 2) + ' kg'), (v, p) => p.d * un * 6, 't'],
        [
          'afloat',
          'to float, it must fill',
          v => N0(v, v < 10 ? 1 : 0) + '% of it',
          () => ({ anabaena: 6e-5, redlake: 6e-5, salt: 6e-6, square: 6e-6, nautilus: 0.24, ramshorn: 0.06 })[l],
          'rb',
        ],
      ],
      l: [
        dome
          ? L(
              '4 strength × wall ÷ width',
              'a dome turns a push into a pull',
              (v, p) => `4 × ${N0(p.E)} MPa × ${wide(p.t)} ÷ ${wide(p.d)} = ${pre(v[1], 'Pa')}`,
              'half_below',
              'A dome curved twice as tight bears exactly twice the sea.',
              'An even dome, held all round. Real ones are thinner in places and pierced by a tube. The strength was worked back from shells that broke.',
              own.u,
            )
          : L(
              '3 E (wall ÷ width)^2.5 ÷ (length ÷ width)',
              'narrow tubes buckle late',
              (v, p) => `3 × ${N0(p.E, 1)} GPa × (${N0(p.t, 1)} ÷ ${N0(p.d)})^2.5 ÷ ${N0(p.Lg / p.d, 1)} = ${pre(v[1], 'Pa')}`,
              'quarter_wide_eight',
              'A tube a quarter as wide, just as long, bears exactly eight times the pressure.',
              'The rule for short, thin pipes. The stiffness is our pick, so that Anabaena comes out right. It lies between the two that were used for this wall, 1 and 4 GPa: along the ribs and across them.',
              A('Dutka 2023', P + '10185304'),
              A('Bright & Walsby 1999', D + '10.1099/00221287-145-10-2769'),
            ),
        L(
          '(limit − push) ÷ weight of water',
          dome ? 'the sea does the rest' : 'its own cell presses too',
          (v, p) =>
            `(${pre(v[1], 'Pa')} − ${pre(p.Tu, 'Pa')}) ÷ (${N0(rw)} kg/m³ × g) = ${v[2] <= 0 ? 'nothing left' : N0(v[2], v[2] < 10 ? 1 : 0) + ' m'}`,
          'push_costs_depth',
          'Whatever presses on it from inside the ' + (dome ? 'room' : 'cell') + ' comes off the depth. It never adds any.',
          dome
            ? 'The gas in its rooms is thinner than air, so the air on top of the sea presses a little too.'
            : 'A plump cell presses on all that is in it.' + (l === 'anabaena' ? ' This one was measured.' : ''),
          own.u2 || own.u,
        ),
        L(
          'share of wall × its weight',
          'most of it is nothing',
          (v, p) => `${N0((100 * v[3]) / stuff, 1)}% of the box is solid, at ${N0(stuff / 1000, 2)} kg for each litre`,
          'share_of_all',
          'A box is never heavier than a full one of the same stuff.',
          dome
            ? 'As if the room were a ball. The gas weighs almost nothing.'
            : 'The ribs stand 4 nm high, but only half of that is solid protein ≈. The air inside weighs almost nothing.',
          own.u2 || own.u,
        ),
        L(
          '(body − water) ÷ (body − box)',
          'just enough gas, no more',
          (v, p) => `(${N0(p.rb)} − ${N0(rw)}) ÷ (${N0(p.rb)} − ${N0(v[3])}) = ${N0(v[4], v[4] < 10 ? 1 : 0)}% of it`,
          'floats_even',
          'With exactly this share of gas it neither sinks nor rises.',
          'How heavy the body is without gas is our guess.' + (dome ? '' : ' Others say 3 to 10% of a cell is enough.'),
          own.u,
        ),
      ],
      f: p => {
        const w = Math.max(0, 1 - (2 * p.t) / p.d),
          give = dome ? (4 * p.E * 1e6 * p.t) / p.d : (3 * p.E * 1e9 * (p.t / p.d) ** 2.5 * p.d) / p.Lg,
          box = dome ? stuff * (1 - w ** 3) : stuff * 0.5 * (1 - w * w);
        return [p.d / p.t, give, (give - p.Tu) / (rw * 9.81), box, (100 * (p.rb - rw)) / (p.rb - box)];
      },
      lim: [
        [1, (v, p) => v[2] <= 0, dome ? 'the air alone would break it' : 'its own cell crushes it'],
        [3, v => v[3] >= rw, 'the box itself is heavier than water'],
      ],
      real: own.real || [],
      sel: 'd',
    };
  },
  bricks(l) {
    const [ta, Nz, rl] = {
        abalone: [
          36.9,
          14,
          [
            [1, 'measured about 14'],
            [2, 'measured 95 to 135 MPa, dry', [95, 135]],
            [3, 'measured 1.5 kJ/m²', 1500],
          ],
        ],
        oyster: [50, 14, []],
        topshell: [60, 4, [[3, 'measured about 700 J/m²', 700]]],
      }[l],
      own = l === 'abalone' ? 0 : G;
    return {
      k: [
        K('ta', 'glue', v => 'glue gives at ' + N0(v, 1) + ' MPa', 2, 120, ta, null, 1, own),
        K('Lt', 'plate length', v => N0(v, 1) + ' µm long', 1.5, 30, 7, 0, 1, own),
        K('h', 'plate thickness', v => N0(v, 2) + ' µm thick', 0.1, 3, 0.5, 0, 1, own),
        K('o', 'overlap', v => 'overlaps by ' + N0(100 * v) + '%', 0.05, 0.5, 0.25, 1, 0, G),
        K('Nz', 'rows that slide', v => N0(v) + ' rows slide', 1, 200, Nz, 2, 1, G),
        K('E', 'stiffness', v => N0(v) + ' GPa stiff', 10, 150, 80, 3, 0, own),
        K('Ar', 'area to break', v => N0(v, v < 10 ? 1 : 0) + ' cm² to break', 0.5, 60, 10, 4, 1, G),
        K('Ms', 'shell weight', v => N0(v) + ' g', 5, 3000, { abalone: 300, oyster: 120, topshell: 150 }[l], 4, 1, G),
      ],
      d: [
        ['strand', 'the glue gives way at', v => N0(v, 1) + ' MPa', () => 5e-8, 'ta'],
        ['self', 'each plate, length ÷ thickness', v => N0(v), (v, p) => p.Lt * 3e-6, 'h'],
        ['pullout', 'a pull it can bear', v => N0(v) + ' MPa', (v, p) => p.Lt * 2.4e-6, 'o'],
        ['crackb', 'to break through it', v => pre(v, 'J/m²'), (v, p) => p.h * p.Nz * 4e-6, 'Nz'],
        ['notch', 'a scratch this deep is harmless', v => metres(v / 1000), v => v[4] * 4e-3, 'E'],
        ['shell', 'it survives a fall of', v => metres(v), () => 0.2, 'Ar'],
      ],
      l: [
        L(
          'length ÷ thickness',
          'long, flat bricks',
          (v, p) => `${N0(p.Lt, 1)} µm ÷ ${N0(p.h, 2)} µm = ${N0(v[1])}`,
          'half_below',
          'Bricks half as thick are exactly twice as flat.',
          'The thickness is the middle of a wide range.',
          S.barE,
        ),
        L(
          'glue × overlap ÷ thickness',
          'glue holds along the plate',
          (v, p) => `95% × ${N0(p.ta, 1)} MPa × ${N0(p.o * p.Lt, 2)} µm ÷ ${N0(p.h, 2)} µm = ${N0(v[2])} MPa`,
          'thin_bricks_strong',
          'Halve the thickness of the plates and the wall bears exactly twice the pull.',
          'The plates slide out and do not snap. We chose the overlap so that the strength comes out right.',
          S.linM,
          S.barE,
        ),
        L(
          '½ glue × overlap² ÷ thickness × rows',
          'every plate must be dragged',
          (v, p) => `one row costs ${pre(v[3] / Math.round(p.Nz), 'J/m²')}; ${N0(p.Nz)} rows cost ${pre(v[3], 'J/m²')}`,
          'twice_overlap_four_work',
          'Twice the overlap costs a crack exactly four times the work.',
          'How many rows slide is worked back from the measured toughness.',
          S.barE,
        ),
        L(
          'E J ÷ π σ²',
          'small scratches do not grow',
          (v, p) => `${N0(p.E)} GPa × ${pre(v[3], 'J/m²')} ÷ π (${N0(v[2])} MPa)² = ${metres(v[4] / 1000)}`,
          'overlap_drops_out',
          'How far the bricks overlap makes no difference to the scratch it can bear. Their thickness, their glue and the rows that slide do.',
          'One scratch in a wide wall.',
          S.barE,
        ),
        L(
          'energy to break ÷ weight',
          'so a gull must fly higher',
          (v, p) => `${pre(v[3], 'J/m²')} × ${N0(p.Ar)} cm² ÷ ${pre(p.Ms * 9.81e-3, 'N')} = ${metres(v[5])}`,
          'twice_below',
          'A shell twice as heavy, no harder to break, needs only half the height.',
          'All the fall goes into one clean break. Area and weight are our picks.',
        ),
      ],
      f: p => {
        const Lo = p.o * p.Lt * 1e-6,
          h = p.h * 1e-6,
          t = p.ta * 1e6,
          s = (0.95 * t * Lo) / h,
          J = ((0.95 * t * Lo * Lo) / (2 * h)) * Math.round(p.Nz);
        return [p.ta, p.Lt / p.h, s / 1e6, J, (1000 * p.E * 1e9 * J) / (Math.PI * s * s), (J * p.Ar * 1e-4) / (p.Ms * 9.81e-3)];
      },
      lim: [[1, (v, p) => (2 * p.ta * p.o * p.Lt) / p.h > 600, 'the plates snap before they slide ≈']],
      real: rl,
      sel: 'h',
    };
  },
});
export const deepOf = (k, l) => {
  const c = DEEP[k](l);
  return { ...c, id: k + '/' + l, k0: k, l0: l, deep: 1 };
};
