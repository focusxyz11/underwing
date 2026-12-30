// Sound round a hard ball, worked out: what the drawings and the words of the hearing law rest on.
/* a flat wave that meets a hard ball (the ball 1 wide from its middle, k waves of 2π in that length): the pressure at r and at the angle t from
   where the wave goes: the wave as it came, and the sum of the round parts that the ball sends back. Rayleigh worked it out; nothing is fitted */
export function round(k, R, T) {
  const N = Math.ceil(k + 4.5 * Math.cbrt(k) + 6),
    // spherical Bessel functions: j downward (it is steady that way), y upward
    bess = x => {
      const top = N + 24 + Math.ceil(x),
        j = new Float64Array(top + 2),
        y = new Float64Array(N + 2);
      j[top] = 1e-30;
      for (let n = top; n > 0; n--) {
        j[n - 1] = ((2 * n + 1) / x) * j[n] - j[n + 1];
        if (Math.abs(j[n - 1]) > 1e200) for (let q = n - 1; q <= top; q++) j[q] *= 1e-200;
      }
      // the sum of (2n + 1) j² is 1
      let s = 0;
      for (let n = 0; n <= top; n++) s += (2 * n + 1) * j[n] * j[n];
      const z =
        (Math.abs(Math.sin(x)) > 0.1
          ? Math.sign(Math.sin(x) / x) * Math.sign(j[0])
          : Math.sign(Math.sin(x) / x ** 2 - Math.cos(x) / x) * Math.sign(j[1])) / Math.sqrt(s);
      for (let n = 0; n <= N + 1; n++) j[n] *= z;
      y[0] = -Math.cos(x) / x;
      y[1] = -Math.cos(x) / x ** 2 - Math.sin(x) / x;
      for (let n = 1; n <= N; n++) y[n + 1] = ((2 * n + 1) / x) * y[n] - y[n - 1];
      return [j, y];
    },
    slope = (f, n, x) => (n / x) * f[n] - f[n + 1],
    [ja, ya] = bess(k),
    // how much of each part comes back from the ball: j' ÷ (j' + i y')
    back = Array.from({ length: N + 1 }, (_, n) => {
      const a = slope(ja, n, k),
        b = slope(ya, n, k),
        q = a * a + b * b;
      return [(a * a) / q, (-a * b) / q];
    }),
    // the Legendre part for each angle
    P = T.map(t => {
      const c = Math.cos(t),
        p = [1, c];
      for (let n = 1; n < N; n++) p[n + 1] = ((2 * n + 1) * c * p[n] - n * p[n - 1]) / (n + 1);
      return p;
    });
  return R.map(r => {
    const [j, y] = bess(k * r),
      // what comes back: −iⁿ (2n + 1) back (j + i y)
      A = back.map(([u, w], n) => {
        const a = -u * j[n] + w * y[n],
          b = -(u * y[n] + w * j[n]),
          m = 2 * n + 1;
        return [
          [a, b],
          [-b, a],
          [-a, -b],
          [b, -a],
        ][n % 4].map(q => q * m);
      });
    return P.map(p => {
      let a = Math.cos(k * r * p[1]),
        b = Math.sin(k * r * p[1]);
      for (let n = 0; n <= N; n++) {
        a += A[n][0] * p[n];
        b += A[n][1] * p[n];
      }
      return [a, b];
    });
  });
}
// how much of the sound that the near ear gets reaches the side turned away (its middle third, on the average), when n waves fit from ear to ear
const had = new Map();
export function faint(n) {
  const id = +n.toPrecision(3);
  if (!had.has(id)) {
    const T = Array.from({ length: 41 }, (_, i) => (i / 40) * (Math.PI / 3)),
      [F] = round(2 * id, [1], [...T, Math.PI]),
      q = F.map(([a, b]) => a * a + b * b);
    let s = 0,
      z = 0;
    T.forEach((t, i) => ((s += q[i] * Math.sin(t)), (z += Math.sin(t))));
    had.set(id, Math.sqrt(s / z / q[41]));
  }
  return had.get(id);
}
