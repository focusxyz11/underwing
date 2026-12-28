// what each kind of trick does when it is made bigger: which handles are sizes, and how fast each grows (length 1, area 2, weight 3)
export const GROW = {
  layers: { d: 1, w: 1, sp: 1 },
  stair: { t: 1, sp: 1 },
  plywood: { t: 1, ar: 2 },
  glare: { s: 1, h: 1 },
  dry: { g: 1, d: 1, s: 1 },
  shark: { r: 1, L: 1 },
  hairs: { b: 1, N: -2, A: 2, M: 3 },
  opener: { t: 1, Le: 1, nd: 1 },
  turner: { t: 1, Le: 1 },
  cells: {},
  wings: { q: 1, R: 1 },
  vessels: { r: 1, Q: 3 },
  tree: { g: 1, rt: 1 },
  bone: { M: 4, L: 1 },
  bamboo: { D: 1, w: 1, L: 1, F: 3 },
  shakers: { R: 1, M: 3 },
  jumpers: { m: 3, t: 1, Ar: 2, Ln: 1 },
  shot: { m: 3, t: 1, Ln: 1 },
  sting: { m: 3, t: 1, Ln: 1 },
  suckers: { A: 2, M: 3 },
  glue: { A: 2, M: 3 },
  gastube: { d: 1, t: 1, Lg: 1 },
  gasdome: { d: 1, t: 1 },
  bricks: { Lt: 1, h: 1, Ar: 2, Ms: 3 },
  stand: { Dw: 1, Ht: 1 },
  bones: { Dw: 1, Lb: 1, Ms: 3 },
  bird: { Ms: 3, b: 1, L: 1, c: 1, z: 1 },
  mast: { Dw: 1, Ht: 1 },
  table: { Dw: 1, Lg: 1, Ms: 3 },
  lily: { V: 3, R: 1, H: 1, W: 3 },
  fig: { D: 1, L: 1 },
  reach: { bw: 1, tk: 1, Lg: 1, Ms: 3 },
  drone: { Ms: 3, Rd: 1 },
  small: { w: 1 },
  burn: { M: 3 },
  beat: { M: 3 },
  fish: {},
};
export const NOTE = {
  bird: '',
  bones: '',
  stand: 'A climber leans on others at every size.',
  bricks: 'Big plates hide bigger flaws and snap sooner. This law leaves that out.',
  shakers: 'It keeps its shaking speed here. Real big animals shake slower.',
  bone: 'The load grows faster than the bone.',
  bamboo: 'The push grows with its weight.',
  vessels: 'The flow grows with the body.',
  opener: 'The drying rule was fitted to real cones, so far from their size it is a guess.',
  turner: 'The drying rule was fitted to pine cones, so here it is a guess.',
  cells: 'Volts come from the number of cells, not from their size.',
  dry: 'The drop and the rain stay as they are.',
  beat: 'Made bigger, its heart slows as that of a real one of that size would.',
  burn: 'Made bigger, it burns as a real one of that size would.',
  shot: 'The drag rule holds only while it is small and slow.',
  gastube: 'A copy keeps its shape, so it bears the same pressure at every size.',
  gasdome: 'A copy keeps its shape, so it bears the same pressure at every size.',
};
// the step that shows the living thing whole
export const WHOLE = {
  layers: 'wing',
  stair: 'berry',
  plywood: 'self',
  glare: 'wing',
  dry: 'drop',
  shark: 'body',
  hairs: 'self',
  opener: 'open',
  turner: 'ribbon',
  cells: 'charged',
  wings: 'self',
  vessels: 'self',
  tree: 'self',
  bone: 'bonew',
  bamboo: 'wall',
  shakers: 'beast',
  jumpers: 'self',
  suckers: 'arm',
  glue: 'arm',
  shot: 'self',
  sting: 'self',
  gastube: 'afloat',
  gasdome: 'afloat',
  bricks: 'shell',
};
export const wholeOf = (c, kd) => {
  const n = c.d.map(d => d[0]),
    w = c.id === 'movers/cone' ? 'cone' : c.id === 'wings/maple' ? 'fall2' : c.id === 'bumps/moth' ? 'eye' : WHOLE[kd];
  const i = n.indexOf(w);
  return i < 0 ? Math.max(0, n.indexOf('self')) : i;
};
export const grown = (p, kd, z) => {
  if (z === 1) return p;
  const q = { ...p },
    g = GROW[kd] || {};
  for (const k in g) if (k in q) q[k] *= z ** g[k];
  return q;
};
