// The working drawing: lines built from the numbers, the way a draughtsman would. No shading, no filter.
// White is the thing, dashed is where it was, dash-dot is an axis. Blue sizes can be pulled; yellow ones the law gives.
export const rad = Math.PI / 180;
const f1 = x => x.toFixed(1);
export const rect = (x, y, a, b) => [
    [x, y],
    [x + a, y],
    [x + a, y + b],
    [x, y + b],
  ],
  cl = (x, a, b) => Math.min(b, Math.max(a, x)),
  // a sheet measured in dots, from its lower left corner
  page = (w, h) =>
    new Sheet(
      w,
      h,
      [
        [0, 0],
        [w, h],
      ],
      [0, 0, 0, 0],
    ),
  // what a step says, and the size in what a handle says
  say = (C, i, v, p) => C.d[i][2](v[i], p),
  size = t => (t.match(/[−-]?\d[\d.,]*(\s?(%|°C|°|×|[a-zA-Zµ][\w²³/µ·]*))?/) || [t])[0],
  hv = (C, id, p) => size(C.k.find(k => k.id === id).f(p[id])),
  at0 = (C, id) => C.k.find(k => k.id === id).s,
  // round things: a whole circle, an egg shape
  oval = (x, y, a, b, n = 48) =>
    Array.from({ length: n }, (_, i) => [x + a * Math.cos((i / n) * 2 * Math.PI), y + b * Math.sin((i / n) * 2 * Math.PI)]);
// on a narrow sheet the words are moved apart by a rule, so that none lies on another and none leaves the paper
export const NARROW = 500;
export function settle(o, w, h) {
  const B = [],
    word =
      /<g class="(?:pull)?"[^>]*?><rect class="bk" x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"|<text class="la" x="([-\d.]+)" y="([-\d.]+)" text-anchor="(\w+)">([^<]*)/g;
  for (const m of o.matchAll(word)) {
    if (m[3]) {
      const r = (Math.abs(+(m[0].match(/rotate\(([-\d.]+)/) || [0, 0])[1]) * Math.PI) / 180,
        [x, y, a, b] = m.slice(1, 5).map(Number);
      B.push({ x: x + a / 2, y: y + b / 2, a: (a * Math.cos(r) + b * Math.sin(r)) / 2, b: (a * Math.sin(r) + b * Math.cos(r)) / 2 });
    } else {
      const a = (m[8].length * 6.6) / 2;
      B.push({ x: +m[5] + { start: a, middle: 0, end: -a }[m[7]], y: +m[6] - 5, a, b: 9 });
    }
  }
  const keep = p => {
    p.x = p.a * 2 > w - 4 ? w / 2 : cl(p.x, p.a + 2, w - p.a - 2);
    p.y = cl(p.y, p.b + 1, h - p.b - 1);
  };
  for (const b of B) {
    [b.x0, b.y0] = [b.x, b.y];
    keep(b);
  }
  for (let n = 0; n < 200; n++) {
    let still = true;
    B.forEach((p, i) => {
      for (const q of B.slice(i + 1)) {
        const x = p.a + q.a + 3 - Math.abs(p.x - q.x),
          y = p.b + q.b + 2 - Math.abs(p.y - q.y);
        if (x <= 0 || y <= 0) continue;
        still = false;
        // the shorter way apart; after a while only up and down, for at the edge there is no room aside
        if (y < x || n > 60) {
          const s = ((p.y <= q.y ? -1 : 1) * (y + 0.5)) / 2;
          p.y += s;
          q.y -= s;
        } else {
          const s = ((p.x <= q.x ? -1 : 1) * (x + 0.5)) / 2;
          p.x += s;
          q.x -= s;
        }
      }
      keep(p);
    });
    if (still) break;
  }
  let i = 0;
  return o.replace(word, t => {
    const b = B[i++],
      x = b.x - b.x0,
      y = b.y - b.y0;
    if (Math.abs(x) + Math.abs(y) < 0.3) return t;
    const go = `translate(${f1(x)} ${f1(y)})`;
    return / transform="/.test(t) ? t.replace('transform="', 'transform="' + go + ' ') : t.replace('>', ` transform="${go}">`);
  });
}
let uid = 0;
export class Sheet {
  // w, h in dots; pts: what must fit, in the drawing's own units, y up; m: room around it [left, top, right, bottom]
  constructor(w, h, pts, m = [40, 40, 40, 40], max = Infinity) {
    if (w < NARROW) m = [m[0] * 0.62, m[1], m[2] * 0.62, m[3]];
    const xs = pts.map(p => p[0]),
      ys = pts.map(p => p[1]),
      a = Math.min(...xs),
      b = Math.max(...xs),
      c = Math.min(...ys),
      d = Math.max(...ys);
    this.w = w;
    this.h = h;
    this.s = Math.min((w - m[0] - m[2]) / Math.max(1e-9, b - a), (h - m[1] - m[3]) / Math.max(1e-9, d - c), max);
    this.ox = m[0] + (w - m[0] - m[2] - (b - a) * this.s) / 2 - a * this.s;
    this.oy = h - m[3] - (h - m[1] - m[3] - (d - c) * this.s) / 2 + c * this.s;
    this.o = '';
    this.id = `k${uid++}_`;
    this.n = 0;
  }
  X(x) {
    return this.ox + x * this.s;
  }
  Y(y) {
    return this.oy - y * this.s;
  }
  d(P, close) {
    return P.map((q, i) => (i ? 'L' : 'M') + f1(this.X(q[0])) + ' ' + f1(this.Y(q[1]))).join('') + (close ? 'Z' : '');
  }
  path(P, c = 'ob', close = false) {
    this.o += `<path class="${c}" d="${this.d(P, close)}"/>`;
    return this;
  }
  circ(x, y, r, c = 'ob') {
    this.o += `<circle class="${c}" cx="${f1(this.X(x))}" cy="${f1(this.Y(y))}" r="${f1(r * this.s)}"/>`;
    return this;
  }
  hatch(P, ang = 45, gap = 6, c = 'ha') {
    const id = this.id + this.n++,
      q = P.map(a => [this.X(a[0]), this.Y(a[1])]),
      xs = q.map(a => a[0]),
      ys = q.map(a => a[1]),
      cx = (Math.min(...xs) + Math.max(...xs)) / 2,
      cy = (Math.min(...ys) + Math.max(...ys)) / 2,
      r = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2 + 2,
      C = Math.cos(ang * rad),
      S = -Math.sin(ang * rad);
    let d = '';
    for (let t = -r; t <= r; t += gap)
      d += `M${f1(cx - C * r - S * t)} ${f1(cy - S * r + C * t)}L${f1(cx + C * r - S * t)} ${f1(cy + S * r + C * t)}`;
    this.o += `<clipPath id="${id}"><path d="${this.d(P, true)}"/></clipPath><path class="${c}" clip-path="url(#${id})" d="${d}"/>`;
    return this;
  }
  text(x, y, t, c = 'la', a = 'middle', dx = 0, dy = 0) {
    this.o += `<text class="${c}" x="${f1(this.X(x) + dx)}" y="${f1(this.Y(y) + dy)}" text-anchor="${a}">${t}</text>`;
    return this;
  }
  // words at a place on the paper itself, in dots from its upper left corner
  note(X, Y, t, a = 'middle') {
    this.o += `<text class="la" x="${f1(X)}" y="${f1(Y)}" text-anchor="${a}">${t}</text>`;
    return this;
  }
  tip(X, Y, a, c) {
    const L = 9,
      w = 0.3;
    this.o += `<path class="ah ${c}" d="M${f1(X)} ${f1(Y)}L${f1(X - L * Math.cos(a - w))} ${f1(Y - L * Math.sin(a - w))}L${f1(X - L * Math.cos(a + w))} ${f1(Y - L * Math.sin(a + w))}Z"/>`;
  }
  label(x, y, t, c, k, r = 0) {
    const W = t.length * 8.5 + 10;
    this.o += `<g class="${k ? 'pull' : ''}"${k ? ` data-k="${k}" tabindex="0" role="slider" aria-label="${t}"` : ''}${r ? ` transform="rotate(${f1(r)} ${f1(x)} ${f1(y)})"` : ''}><rect class="bk" x="${f1(x - W / 2)}" y="${f1(y - 11)}" width="${f1(W)}" height="22" rx="2"/><text class="nu ${c}" x="${f1(x)}" y="${f1(y + 5)}" text-anchor="middle">${t}</text>${k ? `<rect class="hit" x="${f1(x - W / 2 - 5)}" y="${f1(y - 21)}" width="${f1(W + 10)}" height="42"/>` : ''}</g>`;
    return this;
  }
  // a size, from a to b, moved out by off dots. o: k the handle it is, at, dx, dy, flat
  dim(a, b, off, t, c = '', o = {}) {
    const x1 = this.X(a[0]),
      y1 = this.Y(a[1]),
      x2 = this.X(b[0]),
      y2 = this.Y(b[1]),
      an = Math.atan2(y2 - y1, x2 - x1),
      nx = -Math.sin(an),
      ny = Math.cos(an),
      s = Math.sign(off) * 5,
      A = [x1 + nx * off, y1 + ny * off],
      B = [x2 + nx * off, y2 + ny * off],
      l = Math.hypot(x2 - x1, y2 - y1),
      u = [Math.cos(an), Math.sin(an)],
      e = 20;
    if (off)
      this.o += `<path class="ex" d="M${f1(x1 + nx * s)} ${f1(y1 + ny * s)}L${f1(A[0] + nx * s)} ${f1(A[1] + ny * s)}M${f1(x2 + nx * s)} ${f1(y2 + ny * s)}L${f1(B[0] + nx * s)} ${f1(B[1] + ny * s)}"/>`;
    if (l < 34) {
      this.o += `<path class="di ${c}" d="M${f1(A[0] - u[0] * e)} ${f1(A[1] - u[1] * e)}L${f1(A[0])} ${f1(A[1])}M${f1(B[0])} ${f1(B[1])}L${f1(B[0] + u[0] * e)} ${f1(B[1] + u[1] * e)}"/>`;
      this.tip(A[0], A[1], an, c);
      this.tip(B[0], B[1], an + Math.PI, c);
    } else {
      this.o += `<path class="di ${c}" d="M${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}"/>`;
      this.tip(A[0], A[1], an + Math.PI, c);
      this.tip(B[0], B[1], an, c);
    }
    let r = an / rad;
    if (r > 90) r -= 180;
    if (r < -90) r += 180;
    if (o.flat) r = 0;
    const at = o.at ?? 0.5;
    this.label(A[0] + (B[0] - A[0]) * at + (o.dx || 0), A[1] + (B[1] - A[1]) * at + (o.dy || 0), t, c, o.k, r);
    return this;
  }
  // an angle at o, r dots out, from a to b degrees
  ang(o, r, a, b, t, c = '', k = '', d = 0) {
    const x = this.X(o[0]),
      y = this.Y(o[1]),
      pt = (q, R = r) => [x + R * Math.cos(q * rad), y - R * Math.sin(q * rad)],
      A = pt(a),
      B = pt(b),
      s = b > a ? 1 : -1;
    if (Math.abs(b - a) * rad * r > 24) {
      this.o += `<path class="di ${c}" d="M${f1(A[0])} ${f1(A[1])}A${f1(r)} ${f1(r)} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 0 : 1} ${f1(B[0])} ${f1(B[1])}"/>`;
      this.tip(A[0], A[1], -(a * rad) + (s * Math.PI) / 2, c);
      this.tip(B[0], B[1], -(b * rad) - (s * Math.PI) / 2, c);
    }
    const m = pt((a + b) / 2, r + d);
    this.label(m[0], m[1], t, c, k);
    return this;
  }
  line(a, b, c = 'ob') {
    return this.path([a, b], c);
  }
  // a box: where it starts, how wide, how tall; ha: the angle of its hatching, or none
  box(x, y, a, b, c = 'ob', ha = null, gap = 8) {
    const P = rect(x, y, a, b);
    if (ha !== null) this.hatch(P, ha, gap);
    return this.path(P, c, true);
  }
  arrow(a, b, c = '') {
    const X = [a[0], b[0]].map(q => this.X(q)),
      Y = [a[1], b[1]].map(q => this.Y(q));
    this.o += `<path class="di ${c}" d="M${f1(X[0])} ${f1(Y[0])}L${f1(X[1])} ${f1(Y[1])}"/>`;
    this.tip(X[1], Y[1], Math.atan2(Y[1] - Y[0], X[1] - X[0]), c);
    return this;
  }
  // a stream, as wide as its share, z dots across
  band(a, b, z, c = '') {
    const x1 = this.X(a[0]),
      y1 = this.Y(a[1]),
      x2 = this.X(b[0]),
      y2 = this.Y(b[1]),
      an = Math.atan2(y2 - y1, x2 - x1),
      n = [-Math.sin(an), Math.cos(an)],
      u = [Math.cos(an), Math.sin(an)],
      r = Math.max(0.6, z / 2),
      t = r + 5,
      q = (x, y, k, j = 0) => f1(x + n[0] * k + u[0] * j) + ' ' + f1(y + n[1] * k + u[1] * j);
    this.o += `<path class="fl ${c}" d="M${q(x1, y1, r)}L${q(x2, y2, r, -t)}L${q(x2, y2, t, -t)}L${q(x2, y2, 0)}L${q(x2, y2, -t, -t)}L${q(x2, y2, -r, -t)}L${q(x1, y1, -r)}Z"/>`;
    return this;
  }
  // a wave along a line: from, how far, one whole wave, how tall, turned by (degrees), where in the wave it starts
  wave(x, y, L, lam, A, c = 'th', turn = 0, ph = 0) {
    const n = Math.min(900, Math.ceil((L / lam) * 24) + 2),
      C = Math.cos(turn * rad),
      S = Math.sin(turn * rad),
      P = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * L,
        b = A * Math.sin((a / lam) * 2 * Math.PI + ph);
      P.push([x + a * C - b * S, y + a * S + b * C]);
    }
    return this.path(P, c);
  }
  // where something was, or stands: a line with the ground under it
  ground(a, b, y = 0, up = false) {
    const z = 9 / this.s;
    return this.hatch(rect(a, up ? y : y - z, b - a, z), 45, 6).line([a, y], [b, y]);
  }
  // a cut through a line that is far longer than drawn
  gap(x, y, r = 0) {
    const X = this.X(x),
      Y = this.Y(y);
    this.o += `<g transform="rotate(${r} ${f1(X)} ${f1(Y)})"><rect class="bk" x="${f1(X - 5)}" y="${f1(Y - 9)}" width="10" height="18"/><path class="di" d="M${f1(X - 8)} ${f1(Y + 8)}L${f1(X - 2)} ${f1(Y - 8)}M${f1(X + 2)} ${f1(Y + 8)}L${f1(X + 8)} ${f1(Y - 8)}"/></g>`;
    return this;
  }
  eye(x, y, c = 'ob') {
    const X = this.X(x),
      Y = this.Y(y);
    this.o += `<path class="${c}" d="M${f1(X + 15)} ${f1(Y - 11)}Q${f1(X - 6)} ${f1(Y - 7)} ${f1(X - 15)} ${f1(Y)}Q${f1(X - 6)} ${f1(Y + 7)} ${f1(X + 15)} ${f1(Y + 11)}"/><path class="${c}" d="M${f1(X + 9)} ${f1(Y - 9)}A14 14 0 0 1 ${f1(X + 9)} ${f1(Y + 9)}"/>`;
    return this;
  }
  // a person, 1.7 m tall, for size
  person(x, y, H = 1.7, c = 'gh') {
    const P = [
      [0.02, 0],
      [0.035, 0.3],
      [0.07, 0.48],
      [0.075, 0.7],
      [0.13, 0.44],
      [0.155, 0.45],
      [0.12, 0.78],
      [0.03, 0.84],
    ];
    this.path(
      [
        ...P,
        ...P.slice()
          .reverse()
          .map(a => [-a[0], a[1]]),
      ].map(a => [x + a[0] * H, y + a[1] * H]),
      c,
      true,
    );
    return this.circ(x, y + 0.925 * H, 0.065 * H, c);
  }
  dot(x, y) {
    this.o += `<circle class="pt" cx="${f1(this.X(x))}" cy="${f1(this.Y(y))}" r="5"/>`;
    return this;
  }
  svg() {
    return `<svg class="wd" viewBox="0 0 ${this.w} ${this.h}" width="${this.w}" height="${this.h}">${this.w < NARROW || this.low ? settle(this.o, this.w, this.h) : this.o}</svg>`;
  }
}
// a strip bent evenly: where it starts, where it points (degrees), how much it bends, its length and thickness
export function strip(x, y, hd, k, L, t, n = 40, taper = 0) {
  const M = [],
    A = [],
    B = [],
    ds = L / n;
  let a = hd * rad;
  for (let i = 0; i <= n; i++) {
    const w = (t / 2) * (taper ? Math.min(1, 0.55 + taper * (1 - i / n)) : 1),
      nx = Math.sin(a),
      ny = -Math.cos(a);
    M.push([x, y]);
    A.push([x + nx * w, y + ny * w]);
    B.push([x - nx * w, y - ny * w]);
    const am = a - (k * ds) / 2;
    x += Math.cos(am) * ds;
    y += Math.sin(am) * ds;
    a -= k * ds;
  }
  return {
    M,
    A,
    B,
    end: M[n],
    a: a / rad,
    outer: [...A, ...M.slice().reverse()],
    inner: [...M, ...B.slice().reverse()],
    all: [...A, ...B.slice().reverse()],
  };
}

// the edge of a drop that meets a flat floor at an angle; one unit is the radius of its ball
export function drop(x, y, R, t, n = 60) {
  const P = [];
  for (let i = 0; i <= n; i++) {
    const a = (-90 + t - (2 * t * i) / n + 90) * rad;
    P.push([x + R * Math.sin(a), y + R * (Math.cos(a) - Math.cos(t * rad))]);
  }
  return P;
}
export const turned = (P, a, x = 0, y = 0) => {
  const C = Math.cos(a * rad),
    S = Math.sin(a * rad);
  return P.map(q => [x + q[0] * C - q[1] * S, y + q[0] * S + q[1] * C]);
};
