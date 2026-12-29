// How an insect is built: every size as a share of the length of its body. A size comes from its own kind if somebody measured it,
// or else from its nearest measured kin, or else it is a guess ≈.
import './draw/insects.js';
import D from './data/insect.json';
const DOI = x => 'https://doi.org/' + x;
export const INSECTS = D,
  PAPER = {
    'Powney 2014': DOI('10.3897/BDJ.2.e1041'),
    'Kaźmierczak 2023': DOI('10.31648/pjns.9269'),
    'Aibekova 2023': DOI('10.1093/iob/obad026'),
    'Kang 2025': DOI('10.17519/apiculture.2025.06.40.2.97'),
    'Ristroph 2013': DOI('10.1098/rsif.2013.0237'),
    'Shim & Song 2024': DOI('10.3897/zookeys.1206.123355'),
    'Nayem 2025': DOI('10.55446/ije.2025.3086'),
    'Nicolson 1984': DOI('10.1080/02541858.1984.11447872'),
    'Roberts 2025': DOI('10.1242/jeb.250379'),
    'Lima 2025': DOI('10.56238/arev7n7-258'),
    'Zhu 2025': DOI('10.1002/ece3.71760'),
    'Rozziansha 2021': DOI('10.1088/1755-1315/694/1/012051'),
    'Silva 2023': DOI('10.11606/1807-0205/2023.63.018'),
    'Talarico 2011': DOI('10.3897/zookeys.100.1528'),
    'EPPO 2020': 'https://gd.eppo.int/taxon/ANOLGL/datasheet',
    'Nyongesa & Ahmed 2026': DOI('10.21203/rs.3.rs-8568973/v1'),
    'Ishikawa & Moriya 2019': 'https://treatment.plazi.org/id/03A687D8FFD7FFC1E69C906AFD9CF867',
  };
/* The guesses ≈. plan: which drawing; k: which sort of it. W and T: how wide and how thick; hw the head; pl, pw the neck shield, long and wide;
   F, f, H, h the wings, long and wide; l3 the last leg, l1 the first; an the feelers; sn a snout or horn; c: how much of the box L × W × T it fills */
const G = {
    bee: { plan: 'bee', k: 0, W: 0.29, T: 0.3, hw: 0.28, F: 0.68, f: 0.23, H: 0.48, h: 0.13, l3: 0.79, an: 0.32, c: 0.56 },
    fly: { plan: 'fly', k: 0, W: 0.38, T: 0.36, hw: 0.38, F: 0.92, f: 0.37, l3: 0.98, an: 0.09, c: 0.5, hair: 1, eye: 0 },
    dragon: { plan: 'dragon', k: 0.62, W: 0.13, T: 0.16, hw: 0.155, F: 0.78, f: 0.19, H: 0.75, h: 0.26, l3: 0.34, an: 0.05, c: 0.17 },
    mantis: { plan: 'mantis', k: 0, W: 0.13, T: 0.1, hw: 0.1, pl: 0.33, pw: 0.075, F: 0.75, f: 0.12, l1: 0.95, l3: 0.98, an: 0.25, c: 0.4 },
    beetle: { plan: 'beetle', k: 0, W: 0.46, T: 0.34, hw: 0.22, pl: 0.23, pw: 0.36, l3: 0.9, l1: 0.66, an: 0.36, sn: 0, c: 0.46 },
    ant: { plan: 'ant', k: 0, W: 0.27, T: 0.26, hw: 0.21, l1: 0.8, l3: 1.02, an: 0.62, c: 0.3 },
    roach: { plan: 'roach', k: 1, W: 0.46, T: 0.2, pl: 0.25, pw: 0.37, F: 0.85, l1: 0.55, l3: 0.95, an: 0.95, c: 0.5 },
    beak: { plan: 'beak', k: 0, W: 0.36, T: 0.24, hw: 0.2, pl: 0.2, pw: 0.32, l1: 0.6, l3: 0.85, an: 0.6, c: 0.42 },
    hopper: { plan: 'hopper', k: 0, W: 0.27, T: 0.27, hw: 0.23, pl: 0.19, F: 0.6, l3: 1.25, l1: 0.6, an: 1.4, sn: 0, c: 0.5 },
  },
  as = (g, o) => ({ ...G[g], ...o }),
  // by family first, then by order
  BUILD = {
    Apidae: G.bee,
    Drosophilidae: as('fly', { hw: 0.32, l3: 0.9, eye: 0.35 }),
    Glossinidae: as('fly', { k: 0.12, W: 0.34, T: 0.32, F: 1.0, hair: 0.5 }),
    Pantophthalmidae: as('fly', { W: 0.36, F: 0.95, hair: 0, eye: 0.5 }),
    Bibionidae: as('fly', { k: 0.42, W: 0.26, T: 0.28, hw: 0.25, F: 0.68, f: 0.25, l3: 0.75, hair: 0, eye: 1 }),
    Asilidae: as('fly', { k: 1, W: 0.24, T: 0.28, hw: 0.3, F: 0.78, f: 0.25, l3: 0.9, hair: 0.5, eye: 1 }),
    Diptera: G.fly,
    Aeschnidae: as('dragon', { k: 0.52 }),
    Odonata: G.dragon,
    Mantodea: G.mantis,
    Carabidae: as('beetle', { k: 1, W: 0.37, T: 0.24, hw: 0.23, pl: 0.23, pw: 0.27, l3: 1.05, l1: 0.6, an: 0.55 }),
    Cerambycidae: as('beetle', { k: 2, W: 0.34, T: 0.27, hw: 0.2, pl: 0.2, pw: 0.24, l3: 0.92, l1: 0.9, an: 1.5 }),
    Scarabaeidae: as('beetle', { k: 3, W: 0.56, T: 0.42, hw: 0.28, pl: 0.27, pw: 0.5, l3: 0.87, l1: 0.6, an: 0.2 }),
    Curculionidae: as('beetle', { k: 4, W: 0.41, T: 0.36, hw: 0.16, pl: 0.3, pw: 0.32, l3: 0.85, l1: 0.95, an: 0.36, sn: 0.3 }),
    Coleoptera: G.beetle,
    Acrididae: as('hopper', { k: 1, W: 0.2, T: 0.24, hw: 0.17, pl: 0.2, F: 0.9, l3: 1.2, l1: 0.5, an: 0.42 }),
    Tanaoceridae: as('hopper', { k: 1, W: 0.24, T: 0.26, hw: 0.2, pl: 0.17, F: 0, l3: 1.1, l1: 0.5, an: 1.2 }),
    Tettigoniidae: as('hopper', { k: 2, W: 0.19, T: 0.26, hw: 0.16, pl: 0.22, F: 1.15, l3: 1.6, l1: 0.75, an: 1.9 }),
    // a cave cricket: no wings, long legs
    Gryllacrididae: as('hopper', { W: 0.3, T: 0.36, hw: 0.2, pl: 0.2, F: 0, l3: 1.7, l1: 0.95, an: 2 }),
    Orthoptera: G.hopper,
    Formicidae: G.ant,
    // a termite: soft, with beads for feelers
    Rhinotermitidae: as('ant', { k: 1, W: 0.26, T: 0.24, hw: 0.23, l1: 0.42, l3: 0.52, an: 0.38, c: 0.36 }),
    Blattidae: as('roach', { W: 0.4, T: 0.18, l3: 1.1 }),
    Blattodea: G.roach,
    Pentatomidae: as('beak', { k: 1, W: 0.62, T: 0.36, hw: 0.29, pl: 0.22, pw: 0.62, an: 0.7 }),
    Reduviidae: as('beak', { k: 2, W: 0.38, T: 0.18, hw: 0.1, pl: 0.18, pw: 0.27, l1: 0.65, l3: 0.95, an: 0.42 }),
    Lygaeidae: as('beak', { W: 0.36, T: 0.24, l3: 0.9 }),
    Membracidae: as('beak', { k: 3, W: 0.4, T: 0.36, pl: 0.2, pw: 0.44, l1: 0.45, l3: 0.6, an: 0.2 }),
    Hemiptera: G.beak,
  };
Object.assign(BUILD, { Tettigonildae: BUILD.Tettigoniidae, Orthoperta: BUILD.Orthoptera, Aeshnidae: BUILD.Aeschnidae });
// a few that are known for what they carry ≈
const OWN = {
    'Strategus aloeus': { sn: 0.24 },
    'Coeloesis biloba': { sn: 0.2 },
    'Circellium bacchus': { T: 0.5, W: 0.62 },
    'Acrocinus longimanus': { l1: 2.2, W: 0.36 },
    'Macrodontia dejeani': { an: 0.55 },
    'Stenodontes molaria': { an: 0.5 },
    // the hissing roaches have no wings
    'Gromphadorhina portentosa': { k: 0, F: 0, T: 0.24 },
    'Gromphadorhina chopardi': { k: 0, F: 0, T: 0.24 },
  },
  FAM = { Aeschnidae: 'Aeshnidae' },
  gm = a => Math.exp(a.reduce((s, x) => s + Math.log(x), 0) / a.length),
  fam = s => FAM[s.fam] || s.fam;
// the nearest that were measured for this one size: 0 its own kind, 1 its genus, 2 its family, 3 its order
const near = (s, key) => {
  const L = D.filter(d => d[key] && d.ord === s.ord);
  for (const [lv, f] of [
    d => d.n === s.n,
    d => d.n.split(' ')[0] === s.n.split(' ')[0],
    d => d.fam === fam(s),
    d => d.n !== s.n && !['Coleoptera', 'Diptera', 'Orthoptera', 'Hymenoptera', 'Hemiptera'].includes(d.ord),
  ].entries()) {
    const a = L.filter(f);
    if (a.length) return { lv, a };
  }
  return null;
};
export const KEYS = ['W', 'hw', 'pl', 'pw', 'F', 'f', 'H', 'h', 'l1', 'l3', 'an', 'sn'];
const kept = new Map();
export function insect(s) {
  const id = s.n + s.M;
  if (kept.has(id)) return kept.get(id);
  const g = BUILD[s.fam] || BUILD[s.ord];
  if (!g) return null;
  const z = { ...g, ...OWN[s.n] },
    from = {};
  for (const k of KEYS) {
    const m = near(s, k);
    // what is known of this very kind stays, unless it was measured itself
    if (!m || !g[k] || (OWN[s.n]?.[k] && m.lv)) continue;
    z[k] = gm(m.a.map(d => d[k] / d.L));
    from[k] = m;
  }
  // a leg whose first pair was measured beside it keeps their ratio, and so do the other sizes that belong together
  if (from.W && !OWN[s.n]?.T) z.T = (g.T / g.W) * z.W;
  if (from.F && !from.f) z.f = (g.f / g.F) * z.F;
  if (from.l3 && !from.l1) z.l1 = (g.l1 / g.l3) * z.l3;
  // how long it is for its weight: by those of its kind that were weighed and measured, or its kind's length at the weight in this book,
  // or its genus, or else by the box it fills
  const own = D.filter(d => d.n === s.n),
    kin = D.filter(d => d.M && d.ord === s.ord && d.n.split(' ')[0] === s.n.split(' ')[0]),
    of = d => d.L / 1e3 / Math.cbrt(d.M / 1e6),
    a = own.filter(d => d.M);
  z.per = a.length
    ? gm(a.map(of))
    : own.length && s.M
      ? gm(own.map(d => d.L / 1e3)) / Math.cbrt(s.M)
      : kin.length
        ? gm(kin.map(of))
        : 1 / Math.cbrt(1e3 * z.c * z.W * z.T);
  // without a weight it is as long as its kind was measured to be, or its genus ≈, or nobody knows
  const like = kin.length || s.M ? kin : D.filter(d => d.ord === s.ord && d.n.split(' ')[0] === s.n.split(' ')[0]);
  if (own.length || like.length) from.L = own.length ? { lv: 0, a: a.length ? a : own } : { lv: 1, a: like };
  const o = { z, from, long: M => (M ? z.per * Math.cbrt(M) : from.L ? gm(from.L.a.map(d => d.L / 1e3)) : null) };
  kept.set(id, o);
  return o;
}
// a leg is bent: along its joints it is about 1.4 times as long as it reaches
const BENT = 2 / 1.4;
// the picture in ink, half a length of `a` units; each number is where src/draw/insects.js expects it
const PUT = {
  bee: z => [
    [1, z.W, z.T, 0],
    [z.l3 * BENT, z.an * 2, z.F * 2, z.f * 2],
    [z.H * 2, z.h * 2, z.hw, 0],
  ],
  fly: z => [
    [1, z.W, z.T, -z.k],
    [z.l3 * BENT, z.an * 2, z.F * 2, z.f * 2],
    [-z.hair, 0, z.hw, -z.eye],
  ],
  dragon: z => [
    [1, z.W, z.T, -z.k],
    [z.l3 * BENT, z.an * 2, z.F * 2, z.f * 2],
    [z.H * 2, z.h * 2, z.hw, 0],
  ],
  mantis: z => [
    [1, z.W, z.T, z.pl * 2],
    [z.l3 * BENT, z.an * 2, z.F * 2, z.f],
    [z.pw, z.l1 * 1.25, z.hw, 0],
  ],
  beetle: z => [
    [1, z.W, z.T, -z.k],
    [z.l3 * BENT, z.an * 2, z.sn * 2, z.hw],
    [z.pl * 2, z.pw, -(z.l1 / z.l3), 0],
  ],
  ant: z => [[1, z.W, z.T, -z.k], [z.l3 * BENT, z.an * 2, z.l1 * BENT, z.hw], 0],
  roach: z => [
    [1, z.W, z.T, -z.k],
    [z.l3 * BENT, z.an * 2, z.l1 * BENT, z.F * 2],
    [z.pl * 2, z.pw, 0, 0],
  ],
  beak: z => [
    [1, z.W, z.T, -z.k],
    [z.l3 * BENT, z.an * 2, z.l1 * BENT, z.hw],
    [z.pl * 2, z.pw, 0, 0],
  ],
  hopper: z => [
    [1, z.W, z.T, -z.k],
    [z.l3 * 2, z.an * 2, z.F * 2, z.l1 * BENT],
    [z.pl * 2, 0, z.hw, z.k === 1 ? 0 : 0.5],
  ],
};
// how far it reaches from its middle, in half lengths: along and across
const REACH = {
  bee: z => [1.15, 0.8 * z.F * 2 + z.W],
  fly: z => [1.2, 0.62 * z.F * 2 + z.W],
  dragon: z => [1.05, z.F * 2 + z.W],
  mantis: z => [1.14, 0.95],
  beetle: z => [1 + (z.k === 2 ? 0.3 : 0.3 * z.an * 2), Math.max(Math.max(z.l3, 0.7 * z.l1) + 0.5 * z.W, z.k === 2 ? z.an * 1.0 : 0)],
  ant: z => [1.15 + 0.25 * z.an * 2, z.l3 * 1.15],
  roach: z => [1 + 0.35 * Math.min(2, z.an * 2), Math.max(z.l3 * 0.9 + 0.5 * z.W, 1.25 * z.an)],
  beak: z => [1 + 0.25 * z.an * 2, z.l3 * 0.95 + 0.5 * z.W],
  hopper: z => [1.25 + 0.25 * Math.min(z.an, 1.4), 0.75 * z.l3],
};
// below 0 in PUT: a number that is no length, so it does not grow with the picture
export function inkOf(I) {
  const z = I.z,
    [x, y] = REACH[z.plan](z),
    a = Math.min(2.65 / x, 2.75 / (0.82 * y)),
    [P, Q, X] = PUT[z.plan](z).map(r => r && r.map(v => (v < 0 ? -v : v * a)));
  return { k: z.plan, a, P, Q, X };
}
