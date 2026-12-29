// A picture as an eye with few grains catches it: the ink that falls on each grain is gathered into one dot.
// w: how wide a grain is, as a share of the picture. No animal sees dots; this shows only how much reaches it.
export const halved = w => w >= 0.4 && w < 0.8;
export function dots(e, w) {
  const n = e.width,
    z = w * n,
    c = e.getContext('2d');
  // finer than the print: the picture stays as it is
  if (!(z > 5) || !n) return;
  const d = c.getImageData(0, 0, n, n).data,
    // where three dots in a row would leave the picture and one is too few, there are two
    two = halved(w),
    k = two ? 1 : Math.max(1, Math.ceil((n / z - 1) / 2)),
    N = two ? 2 : 2 * k + 1,
    off = two ? 0 : 0.5,
    a = new Float64Array(N * N);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = Math.floor((x - n / 2) / z + off) + k,
        j = Math.floor((y - n / 2) / z + off) + k;
      if (i >= 0 && j >= 0 && i < N && j < N) a[j * N + i] += d[(y * n + x) * 4 + 3];
    }
  c.clearRect(0, 0, n, n);
  c.fillStyle = 'rgb(41,27,19)';
  c.beginPath();
  a.forEach((s, i) => {
    // as much ink as fell on it, over its own size
    const q = s / 255 / (z * z),
      r = z * Math.min(0.62, Math.sqrt((q * 1.25) / Math.PI));
    if (r < 0.35) return;
    const x = n / 2 + ((i % N) - k + 0.5 - off) * z,
      y = n / 2 + (Math.floor(i / N) - k + 0.5 - off) * z;
    c.moveTo(x + r, y);
    c.arc(x, y, r, 0, 7);
  });
  c.fill();
}
