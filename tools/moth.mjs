// The moth on the cover, engraved line by line: src/moth.svg, and a plain one for the browser tab: src/icon.svg
import { writeFileSync } from 'node:fs';
const f = x => +x.toFixed(1),
  { sin, cos, exp, max, min, PI, abs, sqrt, round } = Math,
  INK = '#2e1f15';
// A wing is a fan from the hinge: u runs from the back edge (0) to the front edge (1), s from the hinge (0) to the rim (1).
const fan = (a0, a1, bow, reach) => (u, s) => {
  const a = a0 + (a1 - a0) * u + bow * u * sin(PI * s ** 0.8),
    r = reach(u) * s;
  return [sin(a) * r, cos(a) * r];
};
const fore = fan(0.03, 0.8, 0.13, u => 178 + 24 * sin(PI * u * 0.8) - 2.2 * sin(u * 42)),
  hind = fan(0.06, 0.92, 0.1, u => 150 + 16 * sin(PI * u) - 26 * u ** 3 - 3 * abs(sin(u * 14)));
const poly = P => 'M' + P.map(p => p.map(f).join(' ')).join('L'),
  run = (n, g) => Array.from({ length: n + 1 }, (_, i) => g(i / n));
const rim = w => poly([...run(16, s => w(0, s)), ...run(50, u => w(u, 1)), ...run(16, s => w(1, 1 - s))]) + 'Z';
const line = (d, w, c, o) => `<path d="${d}" stroke="${c}" stroke-width="${w}"${o ? ` stroke-opacity="${o}"` : ''}/>`;
// Bark: strokes that run out along the wing, thick where it is dark. Near the hinge most of them stop, so that it stays light.
const dark = (u, s) => {
  const wave = (at, k, w) => exp(-(((s - at - 0.022 * sin(u * k) - 0.012 * sin(u * k * 2.3 + 1)) / w) ** 2));
  const spot = exp(-(((u - 0.62) / 0.1) ** 2) - ((s - 0.565) / 0.06) ** 2);
  return max(
    0,
    min(
      1,
      0.16 +
        0.7 * wave(0.28, 15, 0.02) +
        0.85 * wave(0.43, 19, 0.02) +
        0.95 * wave(0.7, 21, 0.022) +
        0.7 * wave(0.79, 25, 0.015) +
        0.5 * wave(0.97, 9, 0.025) +
        0.2 * (1 - u) -
        0.9 * spot,
    ),
  );
};
const bins = {},
  N = 64;
for (let i = 1; i < N; i++) {
  const s0 = i % 2 ? 0.52 : i % 4 ? 0.27 : i % 8 ? 0.13 : 0.06;
  let last = null;
  for (let s = s0; s < 0.99; s += 0.022) {
    const w = 0.3 + round(dark(i / N, s) * 7) * 0.24,
      p = q =>
        fore(i / N, min(0.995, q))
          .map(f)
          .join(' ');
    bins[f(w * 10) / 10] = (bins[f(w * 10) / 10] || '') + (last === w ? '' : 'M' + p(s)) + 'L' + p(s + 0.022);
    last = w;
  }
}
const spot = poly(run(22, t => fore(0.62 + 0.08 * cos(2 * PI * t), 0.565 + 0.045 * sin(2 * PI * t)))) + 'Z';
const F = `<path d="${rim(fore)}" fill="#ddcfb0"/><g stroke="${INK}">${Object.entries(bins)
  .map(([w, d]) => `<path d="${d}" stroke-width="${w}"/>`)
  .join('')}</g>${line(spot, 1.1, INK)}${line(rim(fore), 1.3, INK)}`;
// Beneath: a blueprint, with the pale band that the real moth has.
const arc = (s, a = 0, b = 1) => run(36, t => hind(a + (b - a) * t, s)),
  band = [...arc(0.62), ...arc(0.77).reverse()];
const H = `<path d="${rim(hind)}" fill="#17469a"/>${line([0.2, 0.3, 0.4, 0.5, 0.86, 0.94].map(s => poly(arc(s))).join(''), 0.6, '#fff', 0.5)}<path d="${poly(band)}Z" fill="#8fc1f7"/>${line(run(34, u => poly([hind(u, 0.62), hind(u, 0.77)])).join(''), 0.6, '#17469a', 0.55)}${line([0.1, 0.23, 0.36, 0.49, 0.62, 0.75, 0.88].map(u => poly([hind(u, 0.06), hind(u, 1)])).join(''), 0.9, '#f1f6ff')}${line(rim(hind), 1.3, INK)}`;
// The body: rings of fine hair, closer where one ring meets the next.
const half = y => (y < 0 ? 13.5 * sqrt(max(0, 1 - ((y + 6) / 25) ** 4)) : 13.4 * (1 - (y / 152) ** 1.8) + 0.6),
  hair = [];
for (let y = -28; y < 150; y += 2.3) hair.push(`M${f(-half(y))} ${f(y)}Q0 ${f(y + 3 + 4 * abs(sin(y / 8)))} ${f(half(y))} ${f(y)}`);
const body = [...run(40, t => [half(-31 + 183 * t), -31 + 183 * t]), ...run(40, t => [-half(152 - 183 * t), 152 - 183 * t])];
const pair = (c, id, r) => {
  const g = `<g class="${c}" transform="rotate(${r})"><use href="#${id}"/></g>`;
  return `${g}<g transform="scale(-1 1)">${g}</g>`;
};
writeFileSync(
  'src/moth.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-216 -84 432 244" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs><g id="mh">${H}</g><g id="mf">${F}</g></defs>${pair('hr', 'mh', -26)}${pair('fr', 'mf', -58)}<path d="M-4 -28C-14 -54 -34 -68 -62 -76M4 -28C14 -54 34 -68 62 -76" stroke="${INK}" stroke-width="1.5"/><path d="${poly(body)}Z" fill="#d3c19a" stroke="${INK}" stroke-width="1.3"/>${line(hair.join(''), 0.75, INK)}<path d="M-10 -22h.01M10 -22h.01" stroke="${INK}" stroke-width="6.500"/></svg>\n`,
);
// At the size of a tab only the shapes can be read.
const small = `<g transform="rotate(-26)"><path d="${rim(hind)}" fill="#17469a"/><path d="${poly(band)}Z" fill="#8fc1f7"/></g><g transform="rotate(-58)"><path d="${rim(fore)}" fill="#6b5236"/></g>`;
writeFileSync(
  'src/icon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-216 -178 432 432">${small}<g transform="scale(-1 1)">${small}</g><path d="${poly(body)}Z" fill="${INK}"/></svg>\n`,
);
