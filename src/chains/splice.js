// Joining: any number in one chain can be handed to any handle in another, by a law. The result is a chain again, so it can be joined again.
import { N0, F as F1 } from './first.js';
import { deepOf, metres } from './deep.js';
import { specimens } from './spec.js';
import { life, forms } from '../lives.js';
const D = 'https://doi.org/',
  P = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC',
  A = (t, u) => [t, u],
  rad = Math.PI / 180,
  e0 = 8.854e-12;
const S = {
  dea: A('a sucker run by volts', D + '10.1089/soro.2018.0059'),
  bur: A('Burrows 2006', D + '10.1242/jeb.02539'),
  smithS: A('Smith 1996', 'https://cob.silverchair.com/jeb/article-pdf/199/4/949/3390371/jexbio_199_4_949.pdf'),
  barE: A('Barthelat & Espinosa 2007', 'https://www.colorado.edu/lab/barthelat/sites/default/files/attached-files/nacreem2007_0.pdf'),
  dick: A('Dickerson 2012', P + '3481573'),
  dryve: A('Jönsson & Claesson 2023', 'https://www.uppsatser.se/uppsats/42f5fd513d/'),
  tan: A(
    'electric gecko skin',
    'https://research-information.bris.ac.uk/en/publications/gecko-inspired-adhesion-enhanced-by-electroadhesive-forces/',
  ),
  arzt: A('Arzt 2003', P + '196850'),
  cone: A('Dawson 1997', D + '10.1038/37745'),
  fluff: A('Seale 2022', D + '10.7554/elife.81962'),
  beetle: A('Hercules beetle', D + '10.1088/1367-2630/10/3/033014'),
  mug: A('Mugele & Baret 2005', D + '10.1088/0953-8984/17/28/r01'),
  squeeze: A('squeezing with volts', D + '10.1126/science.287.5454.836'),
  snap: A('why it snaps', D + '10.1063/1.2768641'),
  eg: A('electric grip', D + '10.1109/tro.2019.2956869'),
  eo: A('electric flow', D + '10.1146/annurev.fluid.36.050802.122124'),
  ybert: A('Ybert 2007', D + '10.1063/1.2815730'),
  dan: A('Daniello 2009', D + '10.1063/1.3207885'),
  kolle: A('Sandt 2018', D + '10.1002/adhm.201800293'),
  gam: A('Gamel 2019', D + '10.1088/1748-3190/ab3895'),
  stark: A('Stark 2015', P + '4687937'),
  mag: A('Alduchov & Eskridge 1997', 'https://www.osti.gov/biblio/548871'),
  sun: A('Mariani', 'https://iris.unitn.it/retrieve/7c061dd6-8924-4fe7-b851-2a6d2475ed4a/590-ADMT-A_bioinspired_plasmonic.pdf'),
  cassie: A('Cassie & Baxter 1944', D + '10.1039/tf9444000546'),
  reys: A('Reyssat 2009', P + '2838359'),
  wings: A('animal wings study', 'https://escholarship.org/uc/item/17h2f1f7'),
  curr: A('Currey & Alexander 1985', D + '10.1111/j.1469-7998.1985.tb03551.x'),
  gas: A('Dutka 2023', P + '10185304'),
  sept: A('Lemanis 2016', P + '5028744'),
};
const cl = (v, a, b) => Math.max(a, Math.min(b, v)),
  len = m => metres(m),
  pre = (v, u) => {
    for (const [s, c] of [
      [1e6, 'M'],
      [1e3, 'k'],
      [1, ''],
      [1e-3, 'm'],
      [1e-6, 'µ'],
      [1e-9, 'n'],
    ])
      if (Math.abs(v) >= s * 0.9995) {
        const x = v / s;
        return N0(x, x < 10 ? 2 : x < 100 ? 1 : 0) + ' ' + c + u;
      }
    return '0 ' + u;
  };
const K = (id, n, f, a, b, s, log = 1) => ({ id, n, f, a, b, s, log, g: 1 });
export const thinBy = (V, h, Y) => {
  const p = (3 * e0 * (V / (h * 1e-6)) ** 2) / (Y * 1e6);
  if (p > 4 / 27) return NaN;
  let a = 0,
    b = 1 / 3;
  for (let i = 0; i < 50; i++) {
    const m = (a + b) / 2;
    m * (1 - m) ** 2 < p ? (a = m) : (b = m);
  }
  return (a + b) / 2;
};
export const kindOf = (k, l) =>
  k === 'bumps'
    ? forms.bumps.l[l]?.as || 'dry'
    : k === 'twist'
      ? forms.twist.l[l]?.x < 1
        ? 'stair'
        : 'plywood'
      : k === 'branches'
        ? l === 'oak'
          ? 'tree'
          : 'vessels'
        : k === 'tubes'
          ? l === 'bamboo'
            ? 'bamboo'
            : 'bone'
          : k === 'movers'
            ? ['stork', 'pod'].includes(l)
              ? 'turner'
              : 'opener'
            : k === 'floats'
              ? forms.floats.l[l]?.as === 'dome'
                ? 'gasdome'
                : 'gastube'
              : ['glue', 'shot', 'sting'].includes(forms[k]?.l[l]?.as)
                ? forms[k].l[l].as
                : k;
// these do another job than the rest of their kind, so a join for the rest is not for them
const APART = new Set(['glue', 'shot', 'sting']);
/* each joining law: g gives (kind, which number), t takes (kind: handle, the first number it changes, the last one it reaches) */
const LEN = { layers: ['d', 1], stair: ['t', 0], plywood: ['t', 0], dry: ['s', 2], glare: ['s', 1], shark: ['r', 2] },
  SOFT = { layers: ['d', 1], stair: ['t', 0] };
export const BR = [
  {
    id: 'shrink',
    eq: 'd (1 − Δ)',
    w: 'drying pulls it together',
    g: { opener: 1, turner: 1 },
    t: LEN,
    k: () => [],
    f: (a, b) => b * (1 - a / 100),
    now: (a, b, n) => `${n.base(b)} drawn in by ${N0(a, 1)}%: ${n.base(b * (1 - a / 100))}`,
    head: {
      layers: 'A colour that dries.',
      stair: 'A colour that dries.',
      plywood: 'Armour that tightens as it dries.',
      dry: 'A skin that sheds less as it dries.',
      glare: 'Glare that depends on the weather.',
      shark: 'Ribs that narrow as they dry.',
    },
    say: 'It dries, shrinks, and draws the other’s pattern together.',
    lean: 'same_share',
    proves: 'If the pattern shrinks by a share, the colour it sends back shrinks by exactly the same share.',
    assume: 'That the borrowed pattern is built into the shrinking wood and follows it fully.',
    src: [S.cone],
  },
  {
    id: 'thin',
    eq: 'r + w Δ',
    w: 'dry walls thin, the pipe opens',
    g: { opener: 1, turner: 1 },
    t: { vessels: ['r', 0], tree: ['rt', 2] },
    k: () => [K('w', 'wall', v => 'wall ' + N0(v, 1) + '× the bore', 0.3, 12, 3)],
    f: (a, b, q) => b * (1 + (q.w * a) / 100),
    now: (a, b, n, q) => `${n.base(b)} + ${N0(q.w, 1)} × ${N0(a, 1)}% = ${n.base(b * (1 + (q.w * a) / 100))}`,
    head: { vessels: 'Pipes that open in dry air.', tree: 'Sap that runs easier in dry air.' },
    say: 'Its walls thin as they dry, so the pipes they line get wider.',
    lean: 'dry_only_opens',
    proves: 'Drying can only open the pipe, never close it.',
    assume: 'That the wall shrinks away from the bore, and not into it.',
    src: [S.cone],
  },
  {
    id: 'fold',
    eq: 'load ÷ cos θ',
    w: 'a folded wing catches less',
    g: { opener: 3 },
    t: { wings: ['q', 1] },
    k: () => [],
    lim: [a => a >= 88, 'folded shut: it only drops'],
    f: (a, b) => b / Math.max(0.02, Math.cos(Math.min(a, 89) * rad)),
    now: (a, b, n) => `${n.base(b)} ÷ cos ${N0(a)}° = ${n.base(b / Math.max(0.02, Math.cos(Math.min(a, 89) * rad)))}`,
    head: { wings: 'A flyer that waits for the weather.' },
    say: 'As it bends, the wing folds and catches less air.',
    lean: 'fold_loads',
    proves: 'Folding never lightens the load on a wing.',
    assume: 'That the whole wing turns with the hinge. The dandelion does something like it.',
    src: [S.fluff, S.cone],
  },
  {
    id: 'tilt',
    eq: 'tilt = θ',
    w: 'its bend tips the other over',
    g: { opener: 3 },
    t: { layers: ['tl', 2], dry: ['sl', 5] },
    k: () => [],
    lim: [(a, b, B) => (B.k0 === 'layers' ? a > 70 : a > 80), 'tipped right over'],
    f: (a, b, q, B) => Math.min(a, B.k0 === 'layers' ? 70 : 80),
    rep: 1,
    now: a => `it bends ${N0(a)}°, so that is the new tilt`,
    head: { layers: 'A mirror that turns with the weather.', dry: 'A roof that tips itself dry.' },
    say: 'The bending strip carries the other on its back and tips it.',
    lean: 'never_past',
    proves: 'It is never tipped farther than the strip that carries it bends.',
    assume: 'That the piece it carries is light and stiff.',
    src: [S.cone, S.reys],
  },
  {
    id: 'peel',
    end: [v => v < 1, 'too little still touches: it falls'],
    eq: 'share = 2√(2 r ÷ κ) ÷ L',
    w: 'curling lifts hairs off',
    g: { opener: 2, turner: 2 },
    t: { hairs: ['A', 4] },
    k: B => [K('r', 'hair reach', v => 'hairs reach ' + N0(v, 2) + ' mm', 0.005, 0.5, 0.1)],
    f: (a, b, q) => b * Math.min(1, (2 * Math.sqrt((2 * q.r) / Math.max(1e-6, a))) / Math.sqrt(b)),
    now: (a, b, n, q) =>
      `${N0(100 * Math.min(1, (2 * Math.sqrt((2 * q.r) / Math.max(1e-6, a))) / Math.sqrt(b)))}% of the pad still touches`,
    head: { hairs: 'Tape that lets go as it dries.' },
    say: 'As the strip curls, only its middle still touches.',
    lean: 'share_of_all',
    proves: 'A part of the pad never holds more than the whole.',
    assume: 'That the strip is stiffer than the hairs are strong.',
    src: [S.reys],
  },
  {
    id: 'fill',
    eq: 'gap = 1 + 0.33 × damp',
    w: 'damp fills the gaps',
    g: { opener: 0, turner: 0 },
    t: { layers: ['nL', 1] },
    only: B => ['morpho', 'peacock'].includes(B.l0),
    k: () => [],
    f: (a, b) => b + ((1.33 - b) * a) / 100,
    now: (a, b) => `the gaps bend light ${N0(b + ((1.33 - b) * a) / 100, 2)}×`,
    head: { layers: 'A colour that drinks.' },
    say: 'Damp creeps into the other’s gaps, where only air had been.',
    lean: 'wetter_is_redder',
    proves: 'Whatever goes into the gaps, more bending can only make the colour longer.',
    assume: 'That the gaps fill in step with the damp. The Hercules beetle does something like it.',
    src: [S.beetle],
  },
  {
    id: 'squeeze',
    eq: 'ε (V ÷ h)² ÷ Y',
    w: 'volts squeeze it thin',
    g: { cells: 2 },
    t: SOFT,
    k: (B, X) => [
      K('h', 'sheet', v => N0(v, v < 1 ? 2 : v < 10 ? 1 : 0) + ' µm sheet', 0.05, 400, cl(V0(X, 2) / 43, 0.1, 200)),
      K('Y', 'softness', v => N0(v, v < 1 ? 2 : 1) + ' MPa stiff', 0.05, 10, 1),
    ],
    lim: [(a, b, B, q) => isNaN(thinBy(a, q.h, q.Y)), 'past one third it snaps flat'],
    f: (a, b, q) => {
      const s = thinBy(a, q.h, q.Y);
      return b * (1 - (isNaN(s) ? 1 / 3 : s));
    },
    now: (a, b, n, q) => {
      const s = thinBy(a, q.h, q.Y);
      return isNaN(s) ? 'too many volts' : `${pre(a, 'V')} across ${N0(q.h, 1)} µm thins it by ${N0(100 * s, 1)}%`;
    },
    head: { layers: 'A colour you turn with volts.', stair: 'A colour you turn with volts.' },
    say: 'Opposite charges pull across the soft sheet and thin it.',
    lean: 'snap',
    proves: 'However soft the sheet, it can give only a third before it snaps flat.',
    assume: 'A soft, even sheet between two stretchy plates.',
    src: [S.squeeze, S.snap],
  },
  {
    id: 'wet',
    eq: 'cos θ + ε V² ÷ 2 γ f',
    w: 'volts make water cling',
    g: { cells: 2 },
    t: { dry: ['wax', 0] },
    k: (B, X) => [
      K(
        'fl',
        'film',
        v => 'film ' + N0(v, v < 1 ? 2 : v < 10 ? 1 : 0) + ' µm',
        0.05,
        5000,
        cl(((V0(X, 2) ** 2 * 2.1 * e0) / (0.144 * 0.15)) * 1e6, 0.1, 3000),
      ),
    ],
    f: (a, b, q) => Math.acos(cl(Math.cos(b * rad) + (2.1 * e0 * a * a) / (2 * 0.072 * q.fl * 1e-6), -1, 1)) / rad,
    now: (a, b, n, q) =>
      `${N0(b)}° becomes ${N0(Math.acos(cl(Math.cos(b * rad) + (2.1 * e0 * a * a) / (2 * 0.072 * q.fl * 1e-6), -1, 1)) / rad)}°`,
    head: { dry: 'A skin that wets on command.' },
    say: 'Volts draw water onto the wax until it stops shedding.',
    lean: 'twice_volts',
    proves: 'Twice the volts do exactly four times as much.',
    assume: 'A drop that touches the live side, and no limit to the effect. Real drops stop flattening early.',
    src: [S.mug],
  },
  {
    id: 'grip',
    end: [v => v < 1, 'still too weak: it falls'],
    eq: '+ ½ ε (V ÷ gap)² A',
    w: 'volts add a pull',
    g: { cells: 2 },
    t: { hairs: ['ex', 4] },
    hid: 1,
    k: (B, X) => [K('g', 'plastic', v => N0(v, v < 1 ? 2 : v < 10 ? 1 : 0) + ' µm of plastic', 0.05, 500, cl(V0(X, 2) / 43, 0.1, 200))],
    lim: [(a, b, B, q) => a / (q.g * 1e-6) > 1e8, 'it would spark across ≈'],
    f: (a, b, q, B, pb) => 1.5 * e0 * (a / (q.g * 1e-6)) ** 2 * pb.A * 1e-6,
    now: (a, b, n, q, x) => `${pre(a, 'V')} across ${N0(q.g, 1)} µm adds ${pre(x, 'N')}`,
    head: { hairs: 'A grip with a switch.' },
    say: 'Its volts pull the hairs’ pad against the wall as well.',
    lean: 'twice_volts',
    proves: 'Twice the volts pull exactly four times as hard.',
    assume:
      'That the plastic keeps the charge in, and the two pulls simply add. Grips like this have been built: 4 kV added about half again to the pull.',
    src: [S.eg, S.tan],
  },
  {
    id: 'pump',
    eq: 'ε ζ V ÷ (L μ)',
    w: 'volts drag the water along',
    g: { cells: 2 },
    t: { vessels: ['Q', 3], tree: ['u', 3] },
    rep: 1,
    only: B => !['hopper', 'lungs'].includes(B.l0),
    k: () => [K('Lp', 'way between the poles', v => 'over ' + N0(v, v < 10 ? 1 : 0) + ' cm', 0.1, 200, 5)],
    f: (a, b, q, B, pb, vb) => {
      const u = (80 * e0 * 0.05 * a) / (q.Lp * 0.01 * (pb.mu || 1) * 1e-3);
      return B.l0 === 'oak' ? u * 1000 : u * Math.PI * (vb[2] * 1e-3) ** 2 * 6e7;
    },
    now: (a, b, n, q, x) => `${pre(a, 'V')} over ${N0(q.Lp, 1)} cm moves ${n.base(x)}`,
    head: { vessels: 'A pump with no moving parts.', tree: 'Sap that runs on volts.' },
    say: 'Volts pull on the charged skin of water along the pipe wall.',
    lean: 'twice',
    proves: 'Twice the volts move exactly twice as much.',
    assume: 'A wall charge of 50 mV, and that the volts alone move the water.',
    src: [S.eo],
  },
  {
    id: 'load',
    eq: 'force × arm',
    w: 'a pull bends what holds it',
    g: { hairs: 4, shark: 4, suckers: 3, glue: 3 },
    t: { bone: ['M', 2] },
    rep: 1,
    k: (B, X) => [K('arm', 'arm', v => N0(v, v < 10 ? 1 : 0) + ' mm arm', 1, 2000, X.k0 === 'bumps' ? 500 : 50)],
    f: (a, b, q) => Math.max(1e-6, (a * q.arm) / 1000),
    now: (a, b, n, q, x) => `${pre(a, 'N')} × ${N0(q.arm)} mm = ${pre(x, 'N·m')}`,
    head: { bone: 'How stout must the bone be?' },
    say: 'The bone has to bear what the other pulls.',
    lean: 'half_pull_long_arm',
    proves: 'Half the pull on an arm twice as long bends the bone just as much.',
    assume: 'That the whole pull goes through one bone. The arm is our pick.',
    src: [S.curr],
  },
  {
    id: 'push',
    eq: 'push = force',
    w: 'the pull leans on the tube',
    g: { hairs: 4, shark: 4, suckers: 3, glue: 3 },
    t: { bamboo: ['F', 4, 4] },
    rep: 1,
    k: () => [],
    f: a => Math.max(1e-6, a),
    now: a => `it is pushed with ${pre(a, 'N')}`,
    head: { bamboo: 'How far will the pole give?' },
    say: 'The pole bends under what the other pulls.',
    lean: 'twice',
    proves: 'Twice the pull bends the pole exactly twice as far.',
    assume: 'That it pulls at the very tip.',
    src: [S.curr],
  },
  {
    id: 'hold',
    eq: 'weight ÷ g',
    w: 'now it must hold this',
    g: { shark: 4, bone: 4 },
    t: { hairs: ['M', 5], suckers: ['M', 4, 4], glue: ['M', 4, 4] },
    rep: 1,
    end: [v => v < 1, 'too much: it lets go'],
    k: () => [],
    f: (a, b, q, B, pb, vb, X) => Math.max(1e-9, X.k0 === 'tubes' ? a / 1000 : a / 9.81),
    now: (a, b, n, q, x) => `as heavy as ${x < 1 ? N0(x * 1000, x < 0.01 ? 1 : 0) + ' g' : N0(x, 1) + ' kg'}`,
    head: { hairs: 'Will the pads hold it?', suckers: 'Will the suckers hold it?', glue: 'Will its feet hold it?' },
    say: 'What sticks has to carry the other’s load.',
    lean: 'twice_below',
    proves: 'Twice the load leaves exactly half the safety.',
    assume: 'That the pull is straight off the surface.',
    src: [S.arzt],
  },
  {
    id: 'carry',
    eq: 'm g ÷ wing',
    w: 'the wing must carry the bone',
    g: { bone: 4 },
    t: { wings: ['q', 1] },
    rep: 1,
    k: (B, X) => {
      const v = X.f(Object.fromEntries(X.k.map(q => [q.id, q.s])))[4],
        s = (((v / 1000) * 9.81) / B.k.find(q => q.id === 'q').s) * 1e4;
      return [K('S', 'wing area', v => (v < 1e4 ? N0(v) + ' cm²' : N0(v / 1e4, 1) + ' m²') + ' of wing', s / 20, s * 20, s)];
    },
    f: (a, b, q) => ((a / 1000) * 9.81) / (q.S * 1e-4),
    now: (a, b, n, q, x) => `${N0(a)} g on ${q.S < 1e4 ? N0(q.S) + ' cm²' : N0(q.S / 1e4, 1) + ' m²'} = ${n.base(x)}`,
    head: { wings: 'Hollow the bone, fall slower.' },
    say: 'A lighter bone puts less on each bit of wing.',
    lean: 'load_speed',
    proves: 'Four times the load falls exactly twice as fast.',
    assume: 'That the bone is all the weight. The wing starts at the size that suits it.',
    src: [S.wings],
  },
  {
    id: 'press',
    eq: 'd (1 − P ÷ Y)',
    w: 'pressing squeezes it',
    g: { vessels: 3, tree: 1, hairs: 3, suckers: 0 },
    t: SOFT,
    k: (B, X) => {
      const i = { hairs: 3, suckers: 0 }[X.k0] ?? (X.l0 === 'oak' ? 1 : 3),
        v = X.f(Object.fromEntries(X.k.map(q => [q.id, q.s])))[i] * (X.k0 === 'hairs' ? 1e6 : 1);
      return [K('Yp', 'softness', v => pre(v, 'Pa') + ' stiff', v * 1.2, v * 200, v * 10)];
    },
    lim: [(a, b, B, q, X) => (a * (X.k0 === 'hairs' ? 1e6 : 1)) / q.Yp > 0.9, 'crushed flat'],
    f: (a, b, q, B, pb, vb, X) => b * (1 - Math.min(0.9, (a * (X.k0 === 'hairs' ? 1e6 : 1)) / q.Yp)),
    now: (a, b, n, q, x, X) =>
      `${pre(a * (X.k0 === 'hairs' ? 1e6 : 1), 'Pa')} ÷ ${pre(q.Yp, 'Pa')}: ${N0(100 * Math.min(0.9, (a * (X.k0 === 'hairs' ? 1e6 : 1)) / q.Yp), 1)}% thinner`,
    head: { layers: 'A colour that shows how hard it is pressed.', stair: 'A colour that shows how hard it is pressed.' },
    say: 'What presses on the other thins it, so its colour gives the force away.',
    lean: 'same_share',
    proves: 'If the layers thin by a share, the colour shortens by exactly the same share.',
    assume:
      'A soft spring all through. We chose the softness so that it gives a tenth. A pressure-telling bandage has been built this way.',
    src: [S.kolle],
  },
  {
    id: 'suck',
    lim: [a => a > 101325 * 1.0001, 'more than the air can push: 101 kPa'],
    end: [v => v < 1, 'still too weak: it falls'],
    eq: '+ pressure × area',
    w: 'suction adds a pull',
    g: { vessels: 3, tree: 1, suckers: 0 },
    t: { hairs: ['ex', 4] },
    hid: 1,
    k: () => [],
    f: (a, b, q, B, pb) => Math.min(a, 101325) * pb.A * 1e-6,
    now: (a, b, n, q, x) => `${pre(Math.min(a, 101325), 'Pa')} over the pad adds ${pre(x, 'N')}`,
    head: { hairs: 'Hairs with a sucker behind them.' },
    say: 'Its pull empties a cup behind the hairs, as a remora does.',
    lean: 'only_adds',
    proves: 'Suction can only add to the hold.',
    assume: 'A perfect seal. Suction can never beat the air’s own weight, 101 kPa.',
    src: [S.gam],
  },
  {
    id: 'slip',
    eq: '÷ (1 + slip ÷ 11 layers)',
    w: 'air under the water lets it slip',
    g: { dry: 2 },
    t: { shark: ['slip', 4] },
    hid: 1,
    k: () => [],
    f: (a, b, q, B, pb, vb, X, pa) => {
      const f = Math.max(1e-4, a / 100);
      return Math.max(0, pa.s * (0.325 / Math.sqrt(f) - 0.44));
    },
    now: (a, b, n, q, x) => `${N0(a, 1)}% touching lets water slip ${N0(x, x < 0.1 ? 2 : 1)} µm`,
    head: { shark: 'A shark that wears a coat of air.' },
    say: 'Air caught between the bumps lets the water slide by.',
    lean: 'slip_helps',
    proves: 'Slip can only lower the rubbing.',
    assume: 'That the air stays put. On real ships it is soon washed away. The slow layers are taken as 11 deep ≈.',
    src: [S.ybert, S.dan],
  },
  {
    id: 'tops',
    end: [v => v < 1, 'too few tops to hold on to: it falls'],
    eq: 'pad × touching',
    w: 'only the tops touch',
    g: { dry: 2 },
    t: { hairs: ['A', 4] },
    k: () => [],
    f: (a, b) => (b * a) / 100,
    now: (a, b, n) => `${N0(a, 1)}% of ${n.base(b)}`,
    head: { hairs: 'Can it climb this?' },
    say: 'On bumps, the feet can only meet the tops.',
    lean: 'share_of_all',
    proves: 'A part of the pad never holds more than the whole.',
    assume:
      'That hairs cannot reach down. Geckos were tested on grooves with a third less to touch. From 2.4 N on smooth, this law says 1.6 N. They held 1.4 and 1.7 N, with a wide spread.',
    src: [S.stark],
  },
  {
    id: 'stiff',
    eq: 'n = fibre ÷ wood',
    w: 'one side made of fibre',
    g: { bamboo: 1 },
    t: { movers: ['n', 2] },
    rep: 1,
    k: () => [],
    f: a => a / 0.86,
    now: a => `${N0(a)} ÷ 0.86 GPa = ${N0(a / 0.86)}× stiffer`,
    head: { movers: 'Would a stiffer side help?' },
    say: 'The inner side is swapped for the other’s fibre.',
    lean: 'bend_limit',
    proves: 'No pair of materials, in any thickness, bends more than 1.5 × the difference over the thickness.',
    assume: 'That the fibre shrinks as little as the wood it replaces.',
    src: [S.cone],
  },
  {
    id: 'sun',
    eq: 'damp × 10^(−0.026 ΔT)',
    w: 'what isn’t sent back warms it',
    g: { layers: 3, stair: 3, glare: 2 },
    t: { movers: ['h', 0] },
    k: () => [K('G', 'sunlight', v => N0(v) + ' W/m² of sun', 20, 1000, 500, 0)],
    f: (a, b, q) => Math.max(1, b * 10 ** ((-0.0264 * (1 - a / 100) * q.G) / 15)),
    now: (a, b, n, q, x) => `${N0(((1 - a / 100) * q.G) / 15)}° warmer: ${N0(b)}% damp feels like ${N0(x)}%`,
    head: { movers: 'Opened by the sun, slowed by a mirror.' },
    say: 'What the surface doesn’t send back warms it, and warmth dries.',
    lean: 'share_of_all',
    proves: 'Warmth can only make the air feel drier.',
    assume: 'That all sunlight behaves like its own colour, and that a breeze takes 15 W off each degree.',
    src: [S.mag, S.sun],
  },
  {
    id: 'repel',
    lim: [(a, b, B, q, X, pb, pa) => pa.s >= 2 * pb.r, 'the bumps are too coarse for this pipe'],
    eq: '+ 2 γ cos θ ÷ r',
    w: 'water must be forced in',
    g: { dry: 3 },
    t: { vessels: ['cap', 3] },
    hid: 1,
    only: B => !['hopper', 'lungs'].includes(B.l0),
    k: () => [],
    f: (a, b, q, B, pb) => Math.max(0, (-2 * 0.072 * Math.cos(a * rad)) / (pb.r * 1e-6)),
    now: (a, b, n, q, x) => `at ${N0(a)}° it takes ${pre(x, 'Pa')} more`,
    head: { vessels: 'A pipe that stays dry.' },
    say: 'Line the pipes with the other’s skin and water has to be pushed in.',
    lean: 'half_below',
    proves: 'A pipe half as wide needs exactly twice the push.',
    assume: 'That the bumps fit inside so thin a pipe. Often they would not.',
    src: [S.cassie],
  },
  {
    id: 'whip',
    eq: 'weight × whip',
    w: 'a shake makes drops heavy',
    g: { shakers: 2 },
    t: { dry: ['gg', 4] },
    hid: 1,
    k: () => [],
    f: a => Math.max(1e-6, a),
    now: a => `the drop feels ${N0(a, a < 10 ? 1 : 0)} times as heavy`,
    head: { dry: 'A leaf that shakes itself dry.' },
    say: 'The shake does what a slope does, only many times harder.',
    lean: 'twice_volts',
    proves: 'Twice the shakes pull exactly four times as hard.',
    assume:
      'That the pull runs along the surface. A lens cover for trucks was built on this idea: spinning at 3,600 turns a minute, 724 times gravity, with a water-shy coat, it cleared most drops. The smallest ones stayed.',
    src: [S.dryve, S.dick],
  },
  {
    id: 'ride',
    eq: 'weight × whip',
    w: 'it must hold on through a shake',
    g: { shakers: 2 },
    t: { hairs: ['M', 5], suckers: ['M', 4, 4], glue: ['M', 4, 4] },
    end: [v => v < 1, 'thrown off'],
    k: () => [],
    f: (a, b) => b * Math.max(1e-6, a),
    now: (a, b, n, q, x) => `${n.base(b)} feels like ${x < 1 ? N0(x * 1000, x < 0.01 ? 1 : 0) + ' g' : N0(x, 1) + ' kg'}`,
    head: { hairs: 'Could it ride a wet dog?', suckers: 'Could it cling to a wet dog?', glue: 'Could it cling to a wet dog?' },
    say: 'Whatever clings to a shaking animal suddenly weighs many times more.',
    lean: 'twice',
    proves: 'Twice the whip makes it weigh exactly twice as much.',
    assume: 'That the shake pulls straight off the skin, at its hardest moment.',
    src: [S.dick, S.arzt],
  },
  {
    id: 'toss',
    eq: 'weight × kick',
    w: 'the kick throws drops off',
    g: { jumpers: 3 },
    t: { dry: ['gg', 4] },
    hid: 1,
    k: () => [],
    f: a => Math.max(1e-6, a),
    now: a => `the drop feels ${N0(a, a < 10 ? 1 : 0)} times as heavy`,
    head: { dry: 'One jump, and it is dry.' },
    say: 'For an instant the drop weighs many times more, and slides away.',
    lean: 'whip_square',
    proves: 'A drop that weighs k times more is pulled k times harder, whatever its size.',
    assume: 'That the kick lasts long enough for the drop to leave, and that it runs along the surface.',
    src: [S.bur],
  },
  {
    id: 'cling',
    eq: 'weight × kick',
    w: 'it must hold on through a jump',
    g: { jumpers: 3 },
    t: { hairs: ['M', 5], suckers: ['M', 4, 4], glue: ['M', 4, 4] },
    end: [v => v < 1, 'left behind'],
    k: () => [],
    f: (a, b) => b * Math.max(1e-6, a),
    now: (a, b, n, q, x) =>
      `${n.base(b)} feels like ${x < 1e-3 ? N0(x * 1e6, 1) + ' mg' : x < 1 ? N0(x * 1000, x < 0.01 ? 1 : 0) + ' g' : N0(x, 1) + ' kg'}`,
    head: { hairs: 'Could it ride a jumper?', suckers: 'Could it ride a jumper?', glue: 'Could it ride a jumper?' },
    say: 'Whatever sits on the back of a jumper is pressed down, or left behind.',
    lean: 'twice',
    proves: 'Twice the kick makes it weigh exactly twice as much.',
    assume: 'That the pull is straight off the back. Size is left out: some of these riders are far bigger than what they ride.',
    src: [S.bur],
  },
  {
    id: 'wind',
    eq: 'share × Y (κ t)² ÷ 24 ρ',
    w: 'a drying strip winds the spring',
    g: { opener: 2, turner: 2 },
    t: { jumpers: ['e', 0] },
    rep: 1,
    k: () => [K('shw', 'spring’s share', v => N0(v, 1) + '% of the body is spring', 0.1, 30, 2)],
    f: (a, b, q, B, pb, vb, X, pa) => Math.max(1e-6, ((q.shw / 100) * 0.86e9 * (a * pa.t) ** 2) / 24 / 1000),
    now: (a, b, n, q, x) => `held flat until it slips: ${N0(x, 1)} J for each kg`,
    head: { jumpers: 'A jumper wound by dry air.' },
    say: 'Hold a drying strip flat, and it stores what it would have bent. Then let go.',
    lean: 'twice_volts',
    proves: 'Twice the bend stores exactly four times the energy.',
    assume: 'Wood’s stiffness, 0.86 GPa, and nothing lost at the latch. The Bauhinia pod does something like it when it bursts.',
    src: [S.cone, S.reys],
  },
  {
    id: 'draw',
    eq: 'drop = pressure',
    w: 'its pull empties the cup',
    g: { vessels: 3, tree: 1 },
    t: { suckers: ['P', 0] },
    rep: 1,
    k: () => [],
    f: a => Math.max(1e-6, a),
    now: a => `the cup is ${pre(a, 'Pa')} below the water outside`,
    head: { suckers: 'A sucker with no muscle.' },
    say: 'The pipes empty the cup, as a pump would.',
    lean: 'twice',
    proves: 'Pipes that pull twice as hard make the cup hold exactly twice as much.',
    assume: 'That the pipe reaches the cup and does not collapse.',
    src: [S.smithS],
  },
  {
    id: 'zap',
    eq: 'ε (V ÷ h)²',
    w: 'volts pull the cup open',
    g: { cells: 2 },
    t: { suckers: ['P', 0] },
    rep: 1,
    k: (B, X) => [K('hz', 'skin', v => N0(v, v < 1 ? 2 : v < 10 ? 1 : 0) + ' µm of rubber', 0.05, 2000, cl(V0(X, 2) / 18, 0.1, 1500))],
    lim: [(a, b, B, q) => a / (q.hz * 1e-6) > 1e8, 'it would spark across ≈'],
    f: (a, b, q) => Math.max(1e-6, 3 * e0 * (a / (q.hz * 1e-6)) ** 2),
    now: (a, b, n, q, x) => `${pre(a, 'V')} across ${N0(q.hz, 1)} µm pulls with ${pre(x, 'Pa')}`,
    head: { suckers: 'A sucker with a switch.' },
    say: 'Volts squeeze its rubber skin, the cup swells, and the pressure inside falls.',
    lean: 'twice_volts',
    proves: 'Twice the volts pull exactly four times as hard.',
    assume: 'That all of the squeeze becomes pressure. One has been built: 10,750 V dropped the pressure by 3.6 kPa and held 8.3 N.',
    src: [S.dea],
  },
  {
    id: 'mortar',
    eq: 'glue × (1 − 0.4 × damp)',
    w: 'damp softens the glue',
    g: { opener: 0, turner: 0 },
    t: { bricks: ['ta', 0] },
    k: () => [K('soft', 'softening', v => 'soaked, it loses ' + N0(v) + '%', 0, 90, 40, 0)],
    f: (a, b, q) => b * (1 - ((q.soft / 100) * a) / 100),
    now: (a, b, n, q) => `at ${N0(a)}% damp, ${n.base(b * (1 - ((q.soft / 100) * a) / 100))}`,
    head: { bricks: 'A wall that gives when it is wet.' },
    say: 'Damp loosens the glue, so the plates slide sooner.',
    lean: 'share_of_all',
    proves: 'Damp can only weaken the glue, never strengthen it.',
    assume:
      'Between dry and soaked we draw a straight line. Dry nacre broke at 95 and 135 MPa. Soaked nacre began to give at 70, then stretched and grew tougher, which this law leaves out.',
    src: [S.barE],
  },
  {
    id: 'mould',
    eq: 'strength = strength',
    w: 'the bone is built of bricks',
    g: { bricks: 2 },
    t: { bone: ['sg', 0] },
    rep: 1,
    k: () => [],
    f: a => Math.max(1e-3, a),
    now: a => `the wall of the bone bears ${N0(a)} MPa`,
    head: { bone: 'A bone made of mother of pearl.' },
    say: 'Lay the plates along the bone, and it is as strong as they are.',
    lean: 'eight_strong_half_wide',
    proves: 'A wall eight times as strong lets the bone be exactly half as wide.',
    assume: 'That the plates can be laid round so tight a tube, and weigh as much as bone. Nacre is a third heavier ≈.',
    src: [S.barE, S.curr],
  },
  {
    id: 'weave',
    eq: 'toughness = toughness',
    w: 'each sheet is a brick wall',
    g: { bricks: 3 },
    t: { plywood: ['G0', 3] },
    rep: 1,
    k: () => [],
    f: a => Math.max(1e-3, a),
    now: a => `each straight crack costs ${pre(a, 'J/m²')}`,
    head: { plywood: 'Bricks, and then a twist.' },
    say: 'Make each twisted sheet out of bricks: a crack must turn, and drag every plate out as well.',
    lean: 'twice',
    proves: 'A sheet twice as tough makes the whole twist exactly twice as tough.',
    assume: 'That the two tricks multiply. A plate must be smaller than a sheet, which these are not yet.',
    src: [S.barE],
  },
  {
    id: 'crush',
    eq: 'push + pressure',
    w: 'the pipes press on the box',
    g: { vessels: 3 },
    t: { gastube: ['Tu', 2], gasdome: ['Tu', 2] },
    k: () => [],
    f: (a, b) => b + Math.max(0, a),
    now: (a, b, n, q, x) => `${pre(b, 'Pa')} already there + ${pre(a, 'Pa')} from the pipes = ${pre(x, 'Pa')}`,
    head: { floats: 'A float that a pump can sink.' },
    say: 'Pump water into the room round the box. It gives way sooner, and the thing goes down.',
    lean: 'push_costs_depth',
    proves: 'Whatever the pipes press comes off the depth. It never adds any.',
    assume: 'That the pressure reaches all sides of the box at once.',
    src: [S.gas],
  },
  {
    id: 'lighten',
    eq: 'filling = weight of the boxes',
    w: 'boxes of air fill the hole',
    g: { gastube: 3, gasdome: 3 },
    t: { bone: ['k', 3] },
    rep: 1,
    k: () => [],
    f: (a, b, q, B) => a / 1000 / (forms.tubes.l[B.l0].q?.[2] || 2),
    now: (a, b, n, q, x) => `${N0(a)} kg/m³ inside: ${N0(100 * x)}% as heavy as the wall`,
    head: { bone: 'A bone that never fills with water.' },
    say: 'Pack the hollow with stiff boxes of air. Nothing can soak in, and it stays nearly as light as an empty one.',
    lean: 'only_adds',
    proves: 'A filling can only add weight. So the lighter the boxes, the nearer to an empty bone.',
    assume: 'That the boxes fill the hole with no gaps, and carry none of the load.',
    src: [S.gas, S.curr],
  },
  {
    id: 'line',
    eq: 'strength = strength',
    w: 'the dome is built of bricks',
    g: { bricks: 2 },
    t: { gasdome: ['E', 1] },
    rep: 1,
    k: () => [],
    f: a => Math.max(1e-3, a),
    now: a => `the wall bears ${N0(a)} MPa`,
    head: { gasdome: 'A deeper float.' },
    say: 'The nautilus does this itself: its walls are mother of pearl. Now use another shell’s bricks.',
    lean: 'twice',
    proves: 'A wall twice as strong bears exactly twice the sea.',
    assume: 'That the plates follow the curve of the dome.',
    src: [S.barE, S.sept],
  },
];
const HAND = {
  shrink: ['shrinking', 'a width'],
  thin: ['shrinking', 'a pipe'],
  fold: ['a bend', 'a wing to fold'],
  tilt: ['a bend', 'a tilt'],
  peel: ['a bend', 'a pad to lift'],
  fill: ['damp', 'a gap to fill'],
  squeeze: ['volts', 'something soft to squeeze'],
  wet: ['volts', 'a wax'],
  grip: ['volts', 'an extra pull'],
  pump: ['volts', 'a flow'],
  load: ['a pull', 'a load'],
  push: ['a pull', 'a push'],
  hold: ['a weight', 'a load'],
  carry: ['a weight', 'a wing load'],
  press: ['a pressure', 'something soft to squeeze'],
  suck: ['suction', 'an extra pull'],
  slip: ['trapped air', 'a slippery skin'],
  tops: ['fewer places to touch', 'a pad'],
  stiff: ['stiff fibre', 'a stiff side'],
  sun: ['light sent back', 'damp or dry air'],
  repel: ['a skin that repels water', 'a pipe that resists'],
  whip: ['a whip', 'a drop to pull'],
  ride: ['a whip', 'a load'],
  toss: ['a kick', 'a drop to pull'],
  cling: ['a kick', 'a load'],
  wind: ['a bend', 'a spring to wind'],
  draw: ['suction', 'a cup to empty'],
  zap: ['volts', 'a cup to empty'],
  mortar: ['damp', 'a glue to soften'],
  mould: ['a strong wall', 'a strength'],
  weave: ['a tough wall', 'a toughness'],
  crush: ['a pressure', 'a push from outside'],
  lighten: ['boxes of air', 'a hollow to fill'],
  line: ['a strong wall', 'a strength'],
};
const uq = L => [...new Set(L)];
/* why two do not join: what one can hand on, what the other can take */
export const hands = id => {
    const X = lone(id),
      kd = kindOf(X.k0, X.l0);
    return uq(BR.filter(b => pat(b.g, kd, X.k0) != null).map(b => HAND[b.id][0]));
  },
  takes = id => {
    const X = lone(id),
      kd = kindOf(X.k0, X.l0);
    return uq(BR.filter(b => pat(b.t, kd, X.k0) && !(b.only && !b.only(X))).map(b => HAND[b.id][1]));
  };
export const byId = Object.fromEntries(BR.map(b => [b.id, b]));
const pat = (o, kd, k) => o[kd] ?? (APART.has(kd) ? undefined : o[k]);
export const specOf = Object.fromEntries(specimens.map(s => [s.k + '/' + s.l, s])),
  IDS = Object.keys(specOf);
const V0 = (X, i) => X.f(begin(X))[i];
/* which handles can reach these numbers at all */
const reaches = (c, q, a, b) => {
  const p = begin(c),
    v = c.f(p);
  return [0.15, 0.5, 0.85].some(f => {
    const w = c.f({ ...p, [q.id]: q.log ? q.a * (q.b / q.a) ** f : q.a + (q.b - q.a) * f });
    for (let j = a; j <= b; j++) if (Math.abs(w[j] - v[j]) > 1e-9 * Math.abs(v[j]) + 1e-300 || isNaN(w[j])) return true;
    return false;
  });
};
/* the giver's own first handle, or the one that moves the number handed on most */
export const mainOf = (X, i) => {
  const q0 = X.k.find(q => q.id === X.sel);
  if (q0 && reaches(X, q0, i, i)) return q0.id;
  const p = begin(X),
    v = X.f(p)[i];
  let b = null,
    m = -1;
  for (const q of X.k) {
    const z = X.f({ ...p, [q.id]: Math.min(q.b, Math.max(q.a, p[q.id] * 1.1 + 1e-9)) })[i],
      d = Math.abs(z - v);
    if (d > m) {
      m = d;
      b = q.id;
    }
  }
  return b;
};
const cache = {};
export const lone = id => cache[id] || (cache[id] = deepOf(...id.split('/')));
export const nameOf = id => life[id.split('/')[1]][0].replace(', extinct', '');
export const begin = c => ({ ...Object.fromEntries(c.k.map(q => [q.id, q.s])), ...c.also }),
  stopAt = (c, v, p) => {
    for (const [i, t, w] of c.lim) if (t(v, p)) return [i, w];
    return null;
  };
/* what a chain can hand on: every number still in sight, with the kind of creature it belongs to */
const outs = c => (c.segs ? c.segs.map((s, i) => [i, s.kd, s.k, s.j]) : c.d.map((_, i) => [i, kindOf(c.k0, c.l0), c.k0, i]));
export function ways(X, bid) {
  const B = lone(bid),
    kd = kindOf(B.k0, B.l0),
    r = [];
  for (const b of BR) {
    const t = pat(b.t, kd, B.k0);
    if (!t || (b.only && !b.only(B))) continue;
    for (const [i, okd, ok, j] of outs(X)) {
      if (pat(b.g, okd, ok) !== j) continue;
      if (X.segs && i < X.segs.findIndex(s => s.part === X.parts - 1)) continue;
      r.push([b.id, i]);
    }
  }
  return r;
}
const unp = (p, x) => {
  const o = {},
    n = x.length;
  for (const k in p) if (k.startsWith(x)) o[k.slice(n)] = p[k];
  return o;
};
export function splice(X, i, bid, Bid) {
  const b = byId[bid],
    B = lone(Bid),
    kd = kindOf(B.k0, B.l0),
    t = pat(b.t, kd, B.k0),
    [hk, j0, j1 = B.d.length - 1] = t,
    own = !X.segs,
    a = own ? 'a.' : '',
    T = 'bcdefgh'[own ? 0 : X.parts - 1] + '.',
    lt = T,
    bk = B.k.find(q => q.id === hk),
    nm = { base: v => (bk ? bk.f(v) : '') },
    extra = b.k(B, X);
  const X0 = begin(X),
    B0 = begin(B),
    pa = p => ({ ...X0, ...(own ? unp(p, 'a.') : p) }),
    pb = p => ({ ...B0, ...unp(p, lt) }),
    q_ = p => unp(p, T + '_');
  const f = p => {
    const A = pa(p),
      va = X.f(A),
      b0 = pb(p),
      q = q_(p),
      raw = va[i],
      vb0 = bid === 'pump' ? B.f({ ...b0, [hk]: bk.s }) : null,
      x = b.f(raw, b0[hk], q, B, b0, vb0, srcOf(X, i), segP(X, i, A)),
      P2 = { ...b0, [hk]: x },
      vb = B.f(P2),
      o = [...va.slice(0, i + 1), ...vb.slice(j0, j1 + 1)];
    o.a = va;
    o.b = vb;
    o.pb = P2;
    o.x = x;
    return o;
  };
  const d1 = i + 1 + j1 - j0 + 1;
  const kn = [
    ...X.k
      .filter(q => reaches(X, q, 0, i))
      .map(q => ({ ...q, id: a + q.id, l: q.l == null ? null : Math.min(q.l, Math.max(0, i - 1)), hid: q.hid || q.l >= i })),
    ...extra.map(q => ({ ...q, id: T + '_' + q.id, l: i })),
    ...B.k
      .filter(q => !(q.id === hk && b.rep) && (q.id === hk || reaches(B, q, j0, j1)))
      .map(q => {
        const base = q.id === hk,
          st = B.d.findIndex(d => d[4] === q.id),
          far = q.l == null ? (st < j0 || base ? i : null) : q.l < j0 || base ? i : Math.min(i + 1 + q.l - j0, d1 - 2);
        return { ...q, id: lt + q.id, l: far, hid: (far === i && !base) || q.l >= j1 };
      }),
  ];
  const segs = [
    ...(own ? X.d.slice(0, i + 1).map((_, j) => ({ kd: kindOf(X.k0, X.l0), k: X.k0, id: X.id, j, part: 0 })) : X.segs.slice(0, i + 1)),
    ...B.d.slice(j0, j1 + 1).map((_, j) => ({ kd, k: B.k0, id: Bid, j: j0 + j, part: own ? 1 : X.parts })),
  ];
  const d = [
    ...X.d.slice(0, i + 1).map((s, j) => [s[0], s[1], s[2], s[3] && ((v, p) => s[3](v.a, pa(p))), s[4] && a + s[4]]),
    ...B.d.slice(j0, j1 + 1).map((s, j) => {
      const h = s[4] === hk ? (b.rep || b.hid ? null : hk) : s[4];
      return [
        s[0],
        s[1],
        s[2],
        s[3] && ((v, p) => s[3](v.b, v.pb)),
        h && !(h === hk && b.rep) && B.k.some(q => q.id === h) ? lt + h : null,
      ];
    }),
  ];
  for (const z of d) if (z[4] && !kn.some(q => q.id === z[4])) z[4] = null; /* a handle that cancels out has nothing to turn */
  const l = [
    ...X.l.slice(0, i).map(z => ({ ...z, k: z.k ?? 0, now: (v, p) => z.now(v.a, pa(p)) })),
    {
      eq: b.eq,
      w: b.w,
      k: 2,
      br: b.id,
      lean: b.lean,
      proves: b.proves,
      assume: b.assume,
      src: b.src,
      now: (v, p) => b.now(v[i], pb(p)[hk], nm, q_(p), v.x, srcOf(X, i)),
    },
    ...B.l.slice(j0, j1).map(z => ({ ...z, k: 1, now: (v, p) => z.now(v.b, v.pb) })),
  ];
  const lim = [
    ...X.lim.filter(([h]) => h < i).map(([h, t, w]) => [h, (v, p) => t(v.a, pa(p)), w]),
    ...(b.lim ? [[i, (v, p) => b.lim[0](v[i], pb(p)[hk], B, q_(p), srcOf(X, i), pb(p), segP(X, i, pa(p))), b.lim[1]]] : []),
    ...B.lim.filter(([h]) => h < j1).map(([h, t, w]) => [h < j0 ? i : i + 1 + h - j0, (v, p) => t(v.b, v.pb), w]),
    ...(b.end ? [[d.length - 2, v => b.end[0](v[v.length - 1]), b.end[1]]] : []),
  ];
  const at = (n, v, p) =>
    n <= i ? (own ? { c: X, i: n, v: v.a, p: pa(p) } : X.at(n, v.a, pa(p))) : { c: B, i: n - i - 1 + j0, v: v.b, p: v.pb };
  return {
    id: X.id + '>' + (bid + '.' + i) + '>' + Bid,
    j: 1,
    parts: own ? 2 : X.parts + 1,
    members: [...(own ? [X.id] : X.members), Bid],
    br: b,
    Bid,
    cut: i,
    X,
    kd,
    k: kn,
    d,
    l,
    f,
    lim,
    segs,
    at,
    real: [],
    sel: a + mainOf(X, i),
    head: b.head[kd] || b.head[B.k0] || '',
    say: b.say,
  };
}
const srcOf = (X, i) => (X.segs ? lone(X.segs[i].id) : X),
  segP = (X, i, p) => (X.segs ? X.at(i, X.f(p), p).p : p);
export function open(id) {
  const z = id.split('>');
  let c = lone(z[0]);
  for (let i = 1; i + 1 < z.length; i += 2) {
    const [b, n] = z[i].split('.');
    if (!byId[b] || !specOf[z[i + 1]]) return null;
    c = splice(c, +n, b, z[i + 1]);
  }
  return c;
}
/* does it matter? turn each handle the giver brings, one at a time and end to end, and keep the one that matters most */
const RANK = { dial: 3, switch: 2, hardly: 1, never: 0 };
export function weigh(c) {
  const p0 = begin(c),
    n = c.d.length - 1,
    cut = c.cut;
  let b = null;
  for (const q of c.k) {
    if (!q.id.startsWith('a.')) continue;
    let lo = 1 / 0,
      hi = 0,
      go = 0,
      no = 0;
    for (let j = 0; j <= 40; j++) {
      const p = { ...p0, [q.id]: q.log ? q.a * (q.b / q.a) ** (j / 40) : q.a + ((q.b - q.a) * j) / 40 },
        v = c.f(p),
        st = stopAt(c, v, p);
      if (st && st[0] < cut) continue;
      if (st || !isFinite(v[n])) {
        no++;
        continue;
      }
      go++;
      const y = Math.abs(v[n]);
      lo = Math.min(lo, y);
      hi = Math.max(hi, y);
    }
    const r = go ? hi / Math.max(lo, 1e-12) : 1,
      w = { h: q.id, r, kind: !go ? 'never' : no > 2 ? 'switch' : r < 1.15 ? 'hardly' : 'dial' };
    if (!b || RANK[w.kind] > RANK[b.kind] || (w.kind === b.kind && r > b.r)) b = w;
  }
  return b;
}
let ALL = null;
export function every() {
  if (ALL) return ALL;
  ALL = [];
  for (const a of IDS)
    for (const b of IDS) {
      if (a === b) continue;
      for (const [br, i] of ways(lone(a), b)) {
        const id = a + '>' + br + '.' + i + '>' + b;
        ALL.push({ id, a, b, br, ...weigh(open(id)) });
      }
    }
  return ALL;
}
