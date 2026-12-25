// what our eyes see for one wavelength: CIE 1931 curves (Wyman, Sloan and Shirley's fit), then the nearest colour a screen can show
const G = (x, m, a, b) => Math.exp(-0.5 * ((x - m) * (x < m ? a : b)) ** 2);
const xyz = l => {
  const X = 1.056 * G(l, 599.8, 0.0264, 0.0323) + 0.362 * G(l, 442, 0.0624, 0.0374) - 0.065 * G(l, 501.1, 0.049, 0.0382),
    Y = 0.821 * G(l, 568.8, 0.0213, 0.0247) + 0.286 * G(l, 530.9, 0.0613, 0.0322),
    Z = 1.217 * G(l, 437, 0.0845, 0.0278) + 0.681 * G(l, 459, 0.0385, 0.0725);
  return [X, Y, Z];
};
// a stack sends back a band of colour, not one pure wavelength: about 60 nm wide here (our choice)
export function light(l) {
  let X = 0,
    Y = 0,
    Z = 0;
  for (let i = -6; i <= 6; i++) {
    const w = Math.exp(-0.5 * ((i * 10) / 26) ** 2),
      q = xyz(l + i * 10);
    X += w * q[0];
    Y += w * q[1];
    Z += w * q[2];
  }
  let c = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z];
  c = c.map(v => Math.max(0, v));
  /* screens turn deep blue purple; hold the red back so it reads blue, as the papers describe it */ if (l < 470)
    ((c[0] *= 0.3), (c[1] = Math.max(c[1], 0.03 * c[2])));
  const M = Math.max(...c) || 1;
  return c.map(v => Math.pow(v / M, 1 / 2.2));
}
