// Three things people make, under the same laws as a tree, a leg and a wing. Each is a chain, like any life.
import { LIM, len, times, G0 } from './trees.js';
import { kg } from './bones.js';
import '../draw/made.js';
const lg = Math.log10,
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  AIR = 1.225,
  part = u => Math.cbrt(Math.min(u, 1)),
  block = M => Math.cbrt(M / 1000),
  pc = x => (x < 9.95 ? +x.toPrecision(2) + '%' : Math.round(x) + '%'),
  gp = v => +(v / 1e9).toPrecision(3) + ' GPa ≈',
  hole = v => (v < 0.02 ? 'solid' : `hollow: the hole is ${Math.round(v * 100)}% of the width`),
  halfHole = v => (v < 0.02 ? [0.5, 'a hole half as wide as it is'] : [Math.min(0.95, v * 1.1), 'hollow']),
  mins = t => (t >= 600 ? Math.round(t / 60) + ' min' : t >= 60 ? +(t / 60).toPrecision(2) + ' min' : Math.round(t) + ' s'),
  McM = ['McMahon 1973', 'https://doi.org/10.1126/science.179.4079.1201'],
  PLA = ['Lalegani Dezaki 2020, from the maker’s sheet', 'https://doi.org/10.3390/polym12122792'],
  WH = ['Wood Handbook', 'https://research.fs.usda.gov/treesearch/62244'],
  BAU = ['Bauersfeld & Scaramuzza 2022', 'https://arxiv.org/abs/2109.04741'];
const mast = {
  id: 'mast',
  n: 'a printed mast',
  c: 'Printed mast',
  say: 'It stands alone, like a tree, and carries only itself.',
  sure: 'One metre of printed plastic, one centimetre wide. The size is a choice ≈. No wind blows here, and a real mast feels wind.',
  miss: 'Wind is left out, and so is a thin wall that crumples.',
  life: 'tree',
  from: { E: 2.64e9, ro: 1170, Dw: 0.01, hl: 0, Ht: 1 },
  chain: p0 => ({
    kd: 'mast',
    sel: 'Dw',
    k: [
      { id: 'E', n: 'stiffness of the stuff', a: 1e9, b: 2.1e11, s: p0.E, log: 1, l: null, f: gp },
      { id: 'ro', n: 'weight of the stuff', a: 200, b: 8000, s: p0.ro, log: 1, l: 0, f: v => Math.round(v) + ' kg/m³ ≈' },
      { id: 'Dw', n: 'width', a: p0.Dw / 8, b: p0.Dw * 8, s: p0.Dw, log: 1, l: 1, f: v => 'mast ' + len(v) + ' wide' },
      { id: 'hl', n: 'hollow', a: 0, b: 0.95, s: p0.hl, l: 1, f: hole, try: halfHole },
      { id: 'Ht', n: 'height', a: p0.Ht / 8, b: p0.Ht * 8, s: p0.Ht, log: 1, l: 2, f: v => 'it stands ' + len(v) + ' tall' },
    ],
    d: [
      ['cut', 'printed plastic, this stiff', gp, (v, p) => p.Dw * 1.6, 'E'],
      ['foot', 'stiffness for its weight', v => (+(v / 1e3).toPrecision(3)).toLocaleString('en-US') + ' km ≈', (v, p) => p.Dw * 40],
      ['could', 'it could stand up to', v => len(v) + ' ≈', v => 1.3 * v[2]],
      ['share', 'share of that in use', v => pc(v) + ' ≈', (v, p) => 1.3 * Math.max(v[2], p.Ht)],
      ['grown', 'it would fall at', v => times(v) + ' ≈', (v, p) => 1.3 * p.Ht * v[4]],
    ],
    l: [
      {
        eq: 'E ÷ (ρ g)',
        w: 'stiff and light is what counts',
        lean: 'units_made',
        proves: 'A stiffness over a weight for each bit of room is a length. The units carry.',
        assume: 'The maker’s own numbers for solid printed plastic. A real print can be weaker across its layers.',
        src: [PLA],
        take: 'any one stuff all the way up',
        now: (v, p) => `${+(p.E / 1e9).toPrecision(3)} GPa ÷ (${Math.round(p.ro)} kg/m³ × 9.81) = ${+(v[1] / 1e3).toPrecision(3)} km`,
      },
      {
        eq: 'H³ = 0.5 x (D² + d²)',
        w: 'the law of a tree, with a hole',
        lean: 'mast_taller',
        with: 'hollow_pays',
        proves: 'Eight times the width, hole and all, stands exactly four times as tall, whatever the stuff.',
        assume:
          'A straight, even mast with no wind and nothing on top. A very thin wall would crumple first, and this law does not see that.',
        src: [McM],
        take: 'a mast that stands alone, solid or hollow',
        now: (v, p) =>
          `(0.497 × ${+(v[1] / 1e3).toPrecision(3)} km × (${len(p.Dw)}² + ${p.hl < 0.02 ? 0 : len(p.Dw * p.hl)}²))^⅓ = ${len(v[2])}`,
      },
      {
        eq: 'h ÷ H',
        w: 'how much of it is in use',
        lean: 'stands_when',
        proves: 'It stands exactly when this share is no more than the whole.',
        assume: 'The height is the one you choose.',
        src: [McM],
        take: 'any height',
        now: (v, p) => `${len(p.Ht)} ÷ ${len(v[2])} = ${pc(v[3])}`,
      },
      {
        eq: '1 ÷ share³',
        w: 'weight grows faster than width',
        lean: 'holds_until',
        with: 'mast_grows',
        proves:
          'In a copy z times bigger, share³ is z times greater. So it stands up to 1 ÷ share³ times its size, and not one bit further.',
        assume: 'That the copy keeps its shape and its stuff.',
        src: [McM],
        take: 'any share above zero',
        now: v => `1 ÷ ${+(v[3] / 100).toPrecision(3)}³ = ${times(v[4])}`,
      },
    ],
    lim: [[2, v => v[3] > 100, 'it falls under its own weight']],
    f(p) {
      const x = p.E / (p.ro * G0),
        H = LIM(p.Dw, x) * Math.cbrt(1 + p.hl * p.hl),
        q = p.Ht / H;
      return [p.E, x, H, q * 100, q ** -3];
    },
    frame(n, p, v) {
      const f = v[3] / 100,
        pole = (H, h1, bend, side) => ({ k: 'stand', s: { P: [0, p.Dw / H, 0, 0], Q: [bend, h1, 1.2, side], zoom: 1.14, seed: 1 } });
      if (n === 'cut') return { k: 'tube', s: { P: [p.hl, p.E < 6e9 ? 1 : 0, 0, 0], Q: [0, 0, 0, 0] } };
      if (n === 'foot') return { k: 'stand', s: { P: [0, 0.055, 0, 0], Q: [0, 9, 1.2, 0], zoom: 1.5, seed: 1 } };
      if (n === 'could') return pole(v[2], 5.6, 0.05, 0);
      if (n === 'grown') return pole(p.Ht, 5.6, 0.45, 0);
      return pole(p.Ht, 5.6 * Math.min(1, f), f <= 1 ? 0 : cl(0.28 + (f - 1) * 0.9, 0.28, 1.05), (5.6 * Math.min(1, f)) / f);
    },
  }),
};
const I = (D, h) => (Math.PI / 64) * D ** 4 * (1 - h ** 4);
const leg = {
  id: 'table',
  n: 'a pine table',
  c: 'Pine table',
  say: 'Its legs carry it, like an animal’s. But they are straight already, so it cannot use the animal’s escape.',
  sure: 'Four pine legs, 72 cm long and 4 cm wide, with 150 kg on them, table and all. The sizes are a choice ≈.',
  miss: 'A floor that is not flat, and a thin wall that crumples, are left out.',
  life: 'animal',
  from: { E: 8.5e9, Dw: 0.04, hl: 0, Lg: 0.72, Ms: 150, nl: 4 },
  chain: p0 => ({
    kd: 'table',
    sel: 'Dw',
    k: [
      { id: 'E', n: 'stiffness of the stuff', a: 1e9, b: 2.1e11, s: p0.E, log: 1, l: null, f: gp },
      { id: 'Dw', n: 'leg width', a: p0.Dw / 6, b: p0.Dw * 6, s: p0.Dw, log: 1, l: 0, f: v => 'legs ' + len(v) + ' wide' },
      { id: 'hl', n: 'hollow', a: 0, b: 0.95, s: p0.hl, l: 0, f: hole, try: halfHole },
      { id: 'Lg', n: 'leg length', a: p0.Lg / 6, b: p0.Lg * 6, s: p0.Lg, log: 1, l: 1, f: v => 'legs ' + len(v) + ' long' },
      { id: 'Ms', n: 'weight, table and all', a: 5, b: 20000, s: p0.Ms, log: 1, l: 2, f: v => kg(v) },
      {
        id: 'nl',
        n: 'how many legs',
        a: 3,
        b: 12,
        s: p0.nl,
        int: 1,
        l: 2,
        f: v => Math.round(v) + ' legs',
        try: v => [v + 1, 'one more leg'],
      },
    ],
    d: [
      ['cut', 'dry pine, this stiff', gp, (v, p) => p.Dw * 1.6, 'E'],
      ['strut', 'one leg resists bending with', v => +v.toPrecision(3) + ' N·m² ≈', (v, p) => p.Lg * 1.5],
      ['fold', 'one leg folds under', v => kg(v) + ' ≈', (v, p) => p.Lg * 1.5],
      ['table', 'share of that in use', v => pc(v) + ' ≈', (v, p) => p.Lg * 2.2],
      ['grown', 'its legs would fold at', v => times(v) + ' ≈', (v, p) => p.Lg * 2.2 * v[4]],
    ],
    l: [
      {
        eq: 'B = E π (D⁴ − d⁴) ÷ 64',
        w: 'stuff far from the middle counts most',
        lean: 'leg_stiffer',
        with: 'hollow_pays',
        proves: 'A leg twice as wide, hole and all, is exactly 16 times as stiff.',
        assume: 'The wood is the average of tested white pine, dry and without knots. A round, straight leg.',
        src: [WH],
        take: 'a round leg, solid or hollow',
        now: (v, p) =>
          `${+(p.E / 1e9).toPrecision(3)} GPa × π × (${len(p.Dw)}⁴ − ${p.hl < 0.02 ? 0 : len(p.Dw * p.hl)}⁴) ÷ 64 = ${+v[1].toPrecision(3)} N·m²`,
      },
      {
        eq: 'P = π² B ÷ (2L)²',
        w: 'longer legs fold far sooner',
        lean: 'leg_longer',
        with: 'units_made',
        proves: 'A leg twice as long folds under exactly a quarter of the load.',
        assume:
          'Euler’s law for a leg held firm at the top, with a foot that can turn. The whole table can sway, so each leg counts as twice its length.',
        src: [],
        take: 'a slender leg: a short thick one is crushed instead',
        now: (v, p) => `π² × ${+v[1].toPrecision(3)} N·m² ÷ (2 × ${len(p.Lg)})² = ${kg(v[2])} on one leg`,
      },
      {
        eq: 'W ÷ n ÷ P',
        w: 'the legs share the weight',
        lean: 'shares_add_up',
        proves: 'However many legs, their shares add up to the whole weight.',
        assume: 'Every leg carries the same. On a real floor one often carries more.',
        src: [],
        take: 'any weight, spread evenly',
        now: (v, p) => `${kg(p.Ms)} ÷ ${Math.round(p.nl)} ÷ ${kg(v[2])} = ${pc(v[3])}`,
      },
      {
        eq: '1 ÷ share',
        w: 'weight grows faster than legs',
        lean: 'holds_until',
        with: 'table_grows',
        proves:
          'A table z times bigger, with all that stands on it, uses z times more. So it holds up to 1 ÷ share times its size, and not one bit further.',
        assume: 'That everything on the table grows with it.',
        src: [],
        take: 'any share above zero',
        now: v => `1 ÷ ${+(v[3] / 100).toPrecision(3)} = ${times(v[4])}`,
      },
    ],
    lim: [[2, v => v[3] > 100, 'its legs fold']],
    f(p) {
      const B = p.E * I(p.Dw, p.hl),
        P = (Math.PI ** 2 * B) / (2 * p.Lg) ** 2 / G0,
        q = p.Ms / Math.round(p.nl) / P;
      return [p.E, B, P, q * 100, 1 / q];
    },
    frame(n, p, v) {
      const f = v[3] / 100,
        t = (u, fold) => ({
          k: 'table',
          s: { P: [p.Dw / p.Lg, Math.round(p.nl), 0.25 + 0.75 * part(u), 0], Q: [fold, 0, 0, 0], zoom: 1.02 },
        });
      if (n === 'cut') return { k: 'tube', s: { P: [p.hl, p.E < 6e9 ? 1 : 0, 0, 0], Q: [0, 0, 0, 0] } };
      if (n === 'strut') return { k: 'strut', s: { P: [p.Dw / p.Lg, p.hl, 0, 0], Q: [0.12, 0, 0, 0] } };
      if (n === 'fold') return { k: 'strut', s: { P: [p.Dw / p.Lg, p.hl, 0, 0], Q: [0.75, 0, 0, 0] } };
      if (n === 'grown') return t(1, 0.8);
      return t(f, f > 1 ? 0.8 : 0);
    },
  }),
};
const quad = (n, R, M, o = {}) => {
  // everything keeps its true size against the rest; the body is a guess from its weight ≈
  const b = 0.5 * Math.cbrt(M / 500),
    A = Math.max((R * 1.08) / Math.sin(Math.PI / n), b * 1.2 + R * 0.35),
    q = 2.75 / (A + R);
  return {
    k: 'quad',
    q,
    s: { P: [n, R * q, b * q, 0], Q: [o.tilt || 0, o.ground ? 1 : 0, 0, 0], zoom: o.zoom || 1, cam: o.cam || [-0.4, 0.5, 11] },
  };
};
const drone = {
  id: 'drone',
  n: 'a camera drone',
  c: 'Camera drone',
  say: 'It holds itself up on air, like a bird. The air must go down as fast as its weight asks.',
  sure: 'Weight, rotors and battery of a real one, the DJI Mavic 3, from a paper on drone flight. Its maker says 46 minutes, flying slowly. That it should hover for 20 is a choice ≈.',
  miss: 'Wider rotors weigh more too, and need stronger motors. That is left out.',
  life: 'bird',
  from: { Ms: 0.9, nr: 4, Rd: 0.238, eb: 80, ef: 0.45, Tm: 20 },
  chain: p0 => ({
    kd: 'drone',
    sel: 'Rd',
    k: [
      { id: 'Ms', n: 'weight', a: 0.05, b: 2000, s: p0.Ms, log: 1, l: null, f: v => kg(v) },
      {
        id: 'nr',
        n: 'how many rotors',
        a: 3,
        b: 16,
        s: p0.nr,
        int: 1,
        l: null,
        f: v => Math.round(v) + ' rotors',
        try: v => [v + 1, 'one more rotor'],
      },
      { id: 'Rd', n: 'rotor width', a: p0.Rd / 6, b: p0.Rd * 10, s: p0.Rd, log: 1, l: null, f: v => 'rotors ' + len(v) + ' wide' },
      { id: 'ef', n: 'motors and rotors use well', a: 0.2, b: 0.8, s: p0.ef, l: 1, f: v => Math.round(v * 100) + '% ≈' },
      { id: 'eb', n: 'battery for each kilo of drone', a: 20, b: 250, s: p0.eb, log: 1, l: 2, f: v => Math.round(v) + ' Wh/kg ≈' },
      { id: 'Tm', n: 'it should hover for', a: 5, b: 60, s: p0.Tm, l: 3, f: v => Math.round(v) + ' min ≈' },
    ],
    d: [
      ['top', 'weight on each m² of rotor', v => +v.toPrecision(3) + ' kg', (v, p) => p.Rd * 3, 'Ms'],
      ['air', 'so the air goes down at', v => +v.toPrecision(3) + ' m/s', (v, p) => p.Rd * 3],
      ['watt', 'power for each kilo', v => +v.toPrecision(3) + ' W ≈', (v, p) => p.Rd * 1.4],
      ['time', 'it can hover for', v => mins(v) + ' ≈', (v, p) => p.Rd * 3],
      ['grown', 'too heavy to hover that long at', v => times(v) + ' ≈', (v, p) => p.Rd * 3 * v[4]],
    ],
    l: [
      {
        eq: 'v² = w g ÷ (2 ρ)',
        w: 'the same push, from the air',
        lean: 'air_carries',
        proves: 'At exactly this speed, the air pushed down carries the whole weight.',
        assume: 'Smooth, still air at sea level, pushed down evenly under every rotor. Real air swirls, which costs more.',
        src: [BAU],
        take: 'a drone that hovers, not one that flies along',
        now: v => `√(${+v[0].toPrecision(3)} kg/m² × 9.81 ÷ (2 × 1.225)) = ${+v[1].toPrecision(3)} m/s`,
      },
      {
        eq: 'g v ÷ e',
        w: 'faster air costs more',
        lean: 'units_made',
        proves: 'A pull of the ground times a speed is a power for each kilo. The units carry.',
        assume: 'That 45% of the battery’s power ends up in the air: rotors 60%, motors 75%. The paper’s own typical numbers.',
        src: [BAU],
        take: 'any speed above zero',
        now: (v, p) => `9.81 × ${+v[1].toPrecision(3)} ÷ ${+p.ef.toPrecision(2)} = ${+v[2].toPrecision(3)} W for each kilo`,
      },
      {
        eq: 't = battery ÷ power',
        w: 'the battery runs down',
        lean: 'hovers_half',
        with: 'units_made',
        proves: 'If the air must go down twice as fast, it hovers exactly half as long.',
        assume: 'The whole battery is used, right down to empty. In real use you land well before that.',
        src: [BAU],
        take: 'a drone with nothing extra on board',
        now: (v, p) => `${Math.round(p.eb)} Wh/kg ÷ ${+v[2].toPrecision(3)} W/kg = ${mins(v[3])}`,
      },
      {
        eq: '(t ÷ t₀)²',
        w: 'weight grows faster than rotors',
        lean: 'hovers_until',
        with: 'drone_grows',
        proves: 'It hovers for the time you ask, t₀, up to (t ÷ t₀)² times its size, and not one bit further.',
        assume: 'That the copy keeps its shape, and the same share of battery. The time you ask for is a choice, not a law.',
        src: [BAU],
        take: 'any time above zero',
        now: (v, p) => `(${mins(v[3])} ÷ ${Math.round(p.Tm)} min)² = ${times(v[4])}`,
      },
    ],
    lim: [[3, (v, p) => v[4] < 1, 'it cannot hover as long as you ask']],
    f(p) {
      const n = Math.round(p.nr),
        w = p.Ms / (n * Math.PI * (p.Rd / 2) ** 2),
        v = Math.sqrt((w * G0) / (2 * AIR)),
        P = (G0 * v) / p.ef,
        t = (p.eb * 3600) / P;
      return [w, v, P, t, (t / (p.Tm * 60)) ** 2];
    },
    frame(n, p, v) {
      const N = Math.round(p.nr),
        q = o => {
          const f = quad(N, p.Rd / 2, p.Ms, o);
          return { k: f.k, s: f.s };
        };
      if (n === 'top') return q({ cam: [0, 1.45, 11] });
      if (n === 'air') return q({ cam: [-0.4, 0.22, 11] });
      if (n === 'watt') return q({ cam: [-0.9, 0.42, 11], zoom: 2.1 });
      if (n === 'grown') return q({ tilt: 0.5, ground: 1 });
      return q({ tilt: v[4] < 1 ? 0.5 : 0, ground: v[4] < 1 });
    },
  }),
};
export const MADE = [mast, leg, drone];
export const byMade = Object.fromEntries(MADE.map(m => [m.id, m]));
export function madeChain(m, from = m.from) {
  const c = m.chain(from),
    fr = c.frame;
  return { ...c, id: 'made/' + m.id, made: m, soft: 1, stopAt: null, frame: (i, p, v) => fr(c.d[i][0], p, v) };
}
const more = c => (c < 9.95 ? +c.toFixed(1) : Math.round(c)) + '×',
  // the same stuff in a tube: how big a hole makes it c times stiffer, and how much wider it gets
  tube = c => Math.sqrt((c - 1) / (c + 1)),
  wide = c => Math.sqrt((c + 1) / 2),
  THIN = 0.95;
// The same three, for the page that makes things bigger. ways: how each could escape, whose trick it is, and what it costs.
const top = (m, i) => madeChain(m).f(m.from)[i];
export const BUILT = [
  {
    m: mast,
    x: mast.from.Ht,
    u: (top(mast, 3) / 100) ** 3,
    is: z => len(mast.from.Ht * z) + ' tall',
    ends: 'falls',
    over: 'it falls',
    ways: [
      ['thicker', 'like a tree', 'tree', c => `${more(Math.sqrt(c))} as wide, ${more(c)} the plastic`, () => 1e4],
      [
        'hollow',
        'like bamboo',
        'life/bamboo',
        c => `a tube ${more(wide(c))} as wide, same plastic`,
        () => (1 + THIN ** 2) / (1 - THIN ** 2),
      ],
    ],
    draw(u, over, c, w) {
      const k = w ? wide(c) : Math.sqrt(c);
      return {
        k: 'stand',
        s: { P: [0, (mast.from.Dw / mast.from.Ht) * k, 0, 0], Q: [over ? 0.62 : 0, 5.6 * part(u), 1.2, 5.6], zoom: 1.14, seed: 1 },
      };
    },
  },
  {
    m: leg,
    x: block(leg.from.Ms),
    u: top(leg, 3) / 100,
    is: z => kg(leg.from.Ms * z ** 3) + ' on it',
    ends: 'folds',
    over: 'its legs fold',
    ways: [
      [
        'hollow legs',
        'like bamboo',
        'life/bamboo',
        c => `tubes ${more(wide(c))} as wide, same wood`,
        () => (1 + THIN ** 2) / (1 - THIN ** 2),
      ],
      ['thicker legs', 'like a tree', 'tree', c => `${more(c ** 0.25)} as wide, ${more(Math.sqrt(c))} the wood`, () => 1e4],
      [
        'more legs',
        'like a centipede',
        '',
        c => `${Math.ceil(4 * c - 1e-9)} legs, ${more(Math.ceil(4 * c - 1e-9) / 4)} the wood`,
        () => 4,
        'even 16 legs carry only 4×',
      ],
    ],
    draw(u, over, c, w) {
      const k = [wide(c), c ** 0.25, 1][w];
      return {
        k: 'table',
        s: {
          P: [(leg.from.Dw / leg.from.Lg) * k, w === 2 ? Math.ceil(4 * c - 1e-9) : 4, 0.25 + 0.75 * part(u), 0],
          Q: [over ? 0.8 : 0, 0, 0, 0],
          zoom: 1.02,
        },
      };
    },
  },
  {
    m: drone,
    x: block(drone.from.Ms),
    u: 1 / top(drone, 4),
    is: z => kg(drone.from.Ms * z ** 3),
    ends: 'under 20 min',
    over: 'it cannot hover 20 min',
    ways: [
      ['wider rotors', 'like a bird’s wings', 'bird', c => `rotors ${more(Math.sqrt(c))} as wide`, () => 1e4],
      ['more rotors', 'many small wings', '', c => `${Math.ceil(4 * c - 1e-9)} rotors, not 4`, () => 4, 'even 16 rotors lift only 4×'],
    ],
    draw(u, over, c, w) {
      const o = { tilt: over ? 0.5 : 0 },
        f = quad(w ? Math.ceil(4 * c - 1e-9) : 4, (drone.from.Rd / 2) * (w ? 1 : Math.sqrt(c)), drone.from.Ms, o),
        a = quad(4, drone.from.Rd / 2, drone.from.Ms, o);
      f.s.zoom = Math.min(1.25, (1.05 * part(u) * a.q) / f.q);
      return { k: f.k, s: f.s };
    },
  },
].map(b => ({
  ...b,
  id: 'made',
  X: [b.x],
  U: [b.u],
  s: () => ({ id: b.m.id, c: b.m.c }),
  is: (i, z) => b.is(z),
  draw: (i, u, over, c, w) => b.draw(u, over, c, w),
  most: (i, w) => b.ways[w][4](),
  pay: (c, i, w) => b.ways[w][3](c),
  real: () => b.u, // as safe as before
  max: Infinity,
}));
