// Written by Lean from proofs/Sums.lean. Never edit by hand: change it there, then run sh proofs/check.sh write
export const bone = p => {
  const force = ((p.Ms * (981 / 100)) / p.lg);
  const press = (force / ((((Math.PI / 4) * p.Dw) * p.Dw) * (1 - (p.kv * p.kv))));
  const ratio = (press / p.st);
  return [p.Ms, force, press, (ratio * 100), (1 / ratio)];
};
