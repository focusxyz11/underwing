// the coasts on the small maps: npm i --no-save world-atlas topojson-client topojson-simplify, then node data/make/land.mjs
import fs from 'fs';
import * as tc from 'topojson-client';
import * as ts from 'topojson-simplify';
const w = JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json'));
let p = ts.presimplify(w);
p = ts.simplify(p, ts.quantile(p, 0.42));
const f = tc.feature(p, p.objects.land);
const polys = (f.features || [f]).flatMap(q => (q.geometry.type === 'Polygon' ? [q.geometry.coordinates] : q.geometry.coordinates));
let s = '',
  n = 0;
for (const P of polys)
  for (const R of P) {
    const o = R.map(([x, y]) => [Math.round((x + 180) * 2), Math.round((90 - y) * 2)]).filter(
      (a, i, L) => !i || a[0] !== L[i - 1][0] || a[1] !== L[i - 1][1],
    );
    if (o.length < 4) continue;
    const ys = o.map(a => a[1]);
    if (Math.min(...ys) > 300) continue;
    const xs = o.map(a => a[0]);
    if (Math.max(...xs) - Math.min(...xs) > 600 && Math.max(...ys) - Math.min(...ys) < 40) continue;
    if ((Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)) < 14) continue;
    n++;
    let q = o[0];
    s += 'M' + q[0] + ' ' + q[1];
    for (const a of o.slice(1, -1)) {
      s += (Math.abs(a[0] - q[0]) > 360 ? 'm' : 'l') + (a[0] - q[0]) + ' ' + (a[1] - q[1]);
      q = a;
    }
    s += 'z';
  }
fs.writeFileSync('src/data/land.json', JSON.stringify(s) + '\n');
console.log(n, s.length);
