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
