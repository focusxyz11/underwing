// Written by Lean from proofs/Sums.lean. Never edit by hand: change it there, then run sh proofs/check.sh write
export const bone = p => {
  const force = ((p.Ms * (981 / 100)) / p.lg);
  const press = (force / ((((Math.PI / 4) * p.Dw) * p.Dw) * (1 - (p.kv * p.kv))));
  const ratio = (press / p.st);
  return [p.Ms, force, press, (ratio * 100), (1 / ratio)];
};
export const ear = p => {
  const delay = (p.d / p.c);
  return [p.d, (delay * 1000000), ((1 / 1000) / delay), (p.c / (p.f * 1000)), (((p.d * p.f) * 1000) / p.c)];
};
export const eye = p => {
  const depth = (p.q * p.A);
  const angle = (((p.g / 1000) / depth) / (Math.PI / 180));
  return [p.A, depth, angle, (1 / (2 * angle)), (((p.x * 1000) * angle) * (Math.PI / 180))];
};
export const fly = p => {
  const angle = (Math.max(((p.D / 1000) / p.A), ((1 / 4) / p.D)) / (Math.PI / 180));
  return [p.A, Math.sqrt((((1 / 4) * p.A) * 1000)), angle, (1 / (2 * angle)), (((p.x * 1000) * angle) * (Math.PI / 180))];
};
export const scent = p => {
  const each = ((((p.q * (1 / 1000000)) / p.gram) * p.mole) / p.u);
  const area = (each / (p.K * 1000000));
  const way = Math.sqrt((area / ((Math.PI * p.side) * p.up)));
  return [p.K, each, area, way, (way / p.u)];
};
export const stride = p => {
  const free = (Math.PI * Math.sqrt(((p.share * p.L) / p.g)));
  const air = (free * p.q);
  return [p.L, Math.sqrt((p.g * p.L)), free, air, (air / (1 - p.d))];
};
