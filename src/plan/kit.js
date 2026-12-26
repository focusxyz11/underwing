// The working drawing: lines built from the numbers, the way a draughtsman would. No shading, no filter.
// White is the thing, dashed is where it was, dash-dot is an axis. Blue sizes can be pulled; yellow ones the law gives.
export const rad = Math.PI / 180;
const f1 = x => x.toFixed(1);
let uid = 0;
export class Sheet {
  // w, h in dots; pts: what must fit, in the drawing's own units, y up; m: room around it [left, top, right, bottom]
  constructor(w, h, pts, m = [40, 40, 40, 40], max = Infinity) {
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
    this.id = 'k' + uid++;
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
  tip(X, Y, a, c) {
    const L = 9,
      w = 0.3;
    this.o += `<path class="ah ${c}" d="M${f1(X)} ${f1(Y)}L${f1(X - L * Math.cos(a - w))} ${f1(Y - L * Math.sin(a - w))}L${f1(X - L * Math.cos(a + w))} ${f1(Y - L * Math.sin(a + w))}Z"/>`;
  }
  label(x, y, t, c, k, r = 0) {
    const W = t.length * 8.5 + 10;
    this.o += `<g class="${k ? 'pull' : ''}"${k ? ` data-k="${k}" tabindex="0" role="slider" aria-label="${t}"` : ''}${r ? ` transform="rotate(${f1(r)} ${f1(x)} ${f1(y)})"` : ''}><rect class="bk" x="${f1(x - W / 2)}" y="${f1(y - 11)}" width="${f1(W)}" height="22" rx="2"/><text class="nu ${c}" x="${f1(x)}" y="${f1(y + 5)}" text-anchor="middle">${t}</text></g>`;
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
  svg() {
    return `<svg class="wd" viewBox="0 0 ${this.w} ${this.h}" width="${this.w}" height="${this.h}">${this.o}</svg>`;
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
