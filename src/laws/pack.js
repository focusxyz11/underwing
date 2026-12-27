// What the large groups share: numbers packed two bytes each, an address for a name, and which few to draw.
export const unpack = (b, N) => {
  const t = atob(b);
  return (i, j) => {
    const k = (i * N + j) * 2;
    return t.charCodeAt(k) | (t.charCodeAt(k + 1) << 8);
  };
};
export const slug = s =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
// the ends first, each with its reason; then, one by one, the known one that stands farthest from all chosen so far
export const spreadOut = (S, at, ends, n) => {
  const o = [];
  for (const [s, w] of ends) if (s && !o.some(q => q.s === s)) o.push({ s, w });
  while (o.length < n) {
    let m = -1,
      b = null;
    for (const s of S) {
      if (o.some(q => q.s === s)) continue;
      const p = at(s),
        d = Math.min(...o.map(q => Math.hypot(...at(q.s).map((x, i) => x - p[i]))));
      if (d > m) [m, b] = [d, s];
    }
    if (!b) break;
    o.push({ s: b, w: '' });
  }
  return o;
};
