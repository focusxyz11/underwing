// The working drawings of a strip that bends with damp: pine cone, dandelion, wheat, stork's bill, Bauhinia pod.
import { Sheet, strip, rad } from './kit.js';
const say = (C, i, v, p) => C.d[i][2](v[i], p),
  hs = (C, id, p) =>
    C.k
      .find(k => k.id === id)
      .f(p[id])
      .replace(/^[^\d−-]*/, '');
export const PLAN = {
  // the fibres of the wood, end on: dashed is where they stood when it was soaked
  wet(C, i, v, p, w, h) {
    const d = 3,
      full = d + 0.62,
      now = d + (0.62 * p.h) / 100 + 0.03,
      g = new Sheet(
        w,
        h,
        [
          [-7.4, -4.6],
          [7.4, 4.6],
        ],
        [20, 20, 20, 20],
      );
    for (const [n, c] of [
      [full, 'gh'],
      [now, ''],
    ])
      for (let j = -1; j <= 1; j++)
        for (let q = -1; q <= 1; q++) {
          const x = (q + (j & 1 ? 0.5 : 0) - 0.166) * n,
            y = j * n * 0.866;
          if (c) g.circ(x, y, d / 2, c);
          else {
            const P = [];
            for (let a = 0; a < 360; a += 10) P.push([x + (d / 2) * Math.cos(a * rad), y + (d / 2) * Math.sin(a * rad)]);
            g.hatch(P).circ(x, y, d / 2);
          }
        }
    g.text(-7.2, -4.4, 'fibres of the wood, end on ≈', 'la', 'start');
    g.label(g.X(5.9), g.Y(0), 'damp ' + say(C, 0, v, p), 'hot', 'h');
    return g;
  },
  // the two sides, laid flat beside each other: each shrinks across its fibres
  section(C, i, v, p, w, h) {
    const s0 = 0.2 / Math.sin(74 * rad) ** 2,
      o = s0 * Math.sin(p.ao * rad) ** 2 * (95 - p.h),
      n = s0 * Math.sin(p.ai * rad) ** 2 * (95 - p.h),
      L = 16,
      t = 4.4,
      R = (x, y, a, b) => [
        [x, y],
        [x + a, y],
        [x + a, y + b],
        [x, y + b],
      ],
      g = new Sheet(
        w,
        h,
        [
          [0, -t],
          [L, t],
        ],
        [70, 70, 90, 70],
      ),
      A = L * (1 - o / 100),
      B = L * (1 - n / 100);
    g.path(R(0, 0, L, t), 'gh', 1).path(R(0, -t, L, t), 'gh', 1);
    g.hatch(R(0, 0, A, t), 180 - p.ao, 8)
      .path(R(0, 0, A, t), 'ob', 1)
      .hatch(R(0, -t, B, t), 180 - p.ai, 8)
      .path(R(0, -t, B, t), 'ob', 1);
    g.dim([A, t], [L, t], -24, '−' + o.toFixed(1) + '%', 'out', { dy: -18, flat: 1 });
    g.dim([B, -t], [L, -t], 24, '−' + n.toFixed(1) + '%', 'out', { dy: 18, flat: 1 });
    g.text(L, t / 2, 'outer side', 'la', 'start', 12, 5).text(L, -t / 2, 'inner side', 'la', 'start', 12, 5);
    g.label(g.X(5), g.Y(t / 2), 'fibres ' + p.ao.toFixed(0) + '°', 'hot', 'ao');
    g.label(g.X(5), g.Y(-t / 2), 'fibres ' + p.ai.toFixed(0) + '°', 'hot', 'ai');
    return g;
  },
  curl(C, i, v, p, w, h) {
    const k = Math.max(1e-6, v[2]),
      S = strip(0, 0, 90, k, p.Le, p.t),
      Z = strip(0, 0, 90, 1e-6, p.Le, p.t),
      r = 1 / k,
      far = r > 3 * p.Le,
      g = new Sheet(w, h, [...S.all, ...Z.all, ...(far ? [] : [[r, 0]])], [110, 30, 60, 50]);
    g.path(Z.all, 'gh', 1).hatch(S.inner, 45).hatch(S.outer, -45).path(S.all, 'ob', 1).path(S.M, 'th');
    const m = S.M[26],
      c = far ? [m[0] + (r - m[0]) * ((1.2 * p.Le) / r), m[1] * (1 - (1.2 * p.Le) / r)] : [r, 0];
    if (!far)
      g.path(
        [
          [r - 0.05 * p.Le, 0],
          [r + 0.05 * p.Le, 0],
        ],
        'ce',
      ).path(
        [
          [r, -0.05 * p.Le],
          [r, 0.05 * p.Le],
        ],
        'ce',
      );
    g.dim(c, m, 0, say(C, i, v, p).replace('radius', 'R'), 'out', { at: 0.42 });
    g.dim(S.B[7], S.A[7], 0, hs(C, 't', p).replace(' thick', ''), 'hot', { k: 't', flat: 1, dx: -72 });
    return g;
  },
  open(C, i, v, p, w, h) {
    const k = Math.max(1e-6, v[2]),
      S = strip(0, 0, 90, k, p.Le, p.t),
      Z = strip(0, 0, 90, 1e-6, p.Le, p.t),
      c = p.Le * 0.2,
      core = [
        [-p.t / 2 - c, -p.Le * 0.09],
        [-p.t / 2, -p.Le * 0.09],
        [-p.t / 2, p.Le * 1.02],
        [-p.t / 2 - c, p.Le * 1.02],
      ],
      tip = [S.end[0] + 0.3 * p.Le * Math.cos(S.a * rad), S.end[1] + 0.3 * p.Le * Math.sin(S.a * rad)],
      g = new Sheet(w, h, [...S.all, ...Z.all, ...core, tip, [0, p.Le * 1.15]], [100, 40, 60, 40]);
    g.hatch(core, 45, 8)
      .path(core, 'ob', 1)
      .path(Z.all, 'gh', 1)
      .hatch(S.inner, 45)
      .hatch(S.outer, -45)
      .path(S.all, 'ob', 1)
      .path(S.M, 'th');
    if (v[3] > 8 && v[3] < 150) {
      const t0 = S.end[0] / Math.sin((90 - S.a) * rad),
        V = [0, S.end[1] - t0 * Math.cos((90 - S.a) * rad)];
      g.path(
        [
          [0, p.Le],
          [0, p.Le * 1.15],
        ],
        'ex',
      ).path([V, tip], 'ex');
      g.ang(V, Math.min(p.Le * 0.62 * g.s, 190), 90, S.a, say(C, i, v, p), 'out');
    } else g.label(g.X(S.end[0]) + 40, g.Y(S.end[1]) - 20, say(C, i, v, p), 'out');
    g.dim([-p.t / 2 - c, 0], [-p.t / 2 - c, p.Le], -26, hs(C, 'Le', p).replace(' long', ''), 'hot', { k: 'Le' });
    return g;
  },
  // how far the tip goes; for the pine cone, the whole cone: left as it is when wet, right as it is now
  cone(C, i, v, p, w, h) {
    if (C.id !== 'movers/cone') {
      const k = Math.max(1e-6, v[2]),
        S = strip(0, 0, 90, k, p.Le, p.t),
        Z = strip(0, 0, 90, 1e-6, p.Le, p.t),
        g = new Sheet(w, h, [...S.all, ...Z.all], [110, 60, 90, 50]);
      g.path(Z.all, 'gh', 1).hatch(S.inner, 45).hatch(S.outer, -45).path(S.all, 'ob', 1).path(S.M, 'th');
      g.dim([0, S.end[1]], S.end, 0, say(C, i, v, p), 'out', { flat: 1, dy: S.end[1] > p.Le * 0.4 ? -22 : 22 });
      return g;
    }
    const Hc = 76,
      core = y => 7.2 * (1 - 0.62 * (y / Hc) ** 1.4),
      half = [];
    for (let j = 0; j <= 20; j++) half.push([core((j / 20) * 66), (j / 20) * 66 + 1]);
    const K = [
        ...half,
        ...half
          .slice()
          .reverse()
          .map(a => [-a[0], a[1]]),
      ],
      reach = Math.max(24, 9 + p.Le * 1.15),
      g = new Sheet(
        w,
        h,
        [
          [-reach, -2],
          [reach, Hc],
        ],
        [10, 8, 10, 14],
      ),
      M = P => P.map(a => [-a[0], a[1]]);
    let hot;
    for (let j = 0; j < 8; j++)
      for (const sd of [1, -1]) {
        const y = 4 + j * 7.7 + (sd < 0 ? 3.8 : 0);
        if (y > 63) continue;
        const u = y / Hc,
          len = p.Le * (0.72 + 0.5 * Math.sin(Math.PI * Math.min(1, 0.14 + u * 1.02))),
          m = sd > 0 ? a => a : M,
          S = strip(core(y) + 0.4, y, 70, sd > 0 ? v[2] : v[2] * 0.02, len, p.t, 26, 0.6);
        g.path(m(S.all), 'fi', 1)
          .hatch(m(S.inner), sd > 0 ? 45 : 135, 5)
          .path(m(S.all), 'ob', 1)
          .path(m(S.M), 'th');
        const q = S.B[5],
          a = 62 * rad,
          W = [];
        for (let e = 0; e < 32; e++) {
          const c = Math.cos((e / 32) * 6.2832) * 3.1,
            d = ((Math.sin((e / 32) * 6.2832) * p.nd) / 2) * 0.8;
          W.push([
            q[0] - Math.sin(a) * 1.5 + c * Math.cos(a) - d * Math.sin(a),
            q[1] + Math.cos(a) * 1.5 + c * Math.sin(a) + d * Math.cos(a),
          ]);
        }
        g.path(m(W), sd > 0 ? 'se' : 'se shut', 1);
        if (sd > 0 && j === 4) hot = [S, core(y) + 0.4, y, len];
      }
    g.path(K, 'fi', 1)
      .hatch(K, 45, 8)
      .path(K, 'ob', 1)
      .path(
        [
          [0, -2],
          [0, Hc],
        ],
        'ce',
      );
    const [S, x, y, len] = hot,
      a = 70 * rad,
      e = S.end,
      pr = (e[0] - x) * Math.cos(a) + (e[1] - y) * Math.sin(a);
    g.path(strip(x, y, 70, 1e-6, len, p.t, 26, 0.6).all, 'gh', 1);
    if (v[4] > 0.2) g.dim([x + pr * Math.cos(a), y + pr * Math.sin(a)], e, 0, say(C, i, v, p), 'out', { flat: 1, dx: 56, dy: 4 });
    g.text(-reach * 0.62, Hc, 'when wet', 'la', 'middle', 0, 6).text(reach * 0.62, Hc, 'now', 'la', 'middle', 0, 6);
    return g;
  },
  ribbon(C, i, v, p, w, h) {
    const L = 1,
      b = 0.16,
      th = v[3] * rad,
      E = s => Array.from({ length: 241 }, (_, j) => [(s * b * Math.cos((j / 240) * th)) / 2, (j / 240) * L]),
      g = new Sheet(
        w,
        h,
        [
          [-0.42, 0],
          [0.42, L],
        ],
        [30, 24, 30, 24],
      ),
      A = E(1),
      B = E(-1);
    // each stretch between two crossings shows one face, then the other
    let s = 0;
    for (let j = 1; j <= 240; j++)
      if (j === 240 || Math.sign(A[j][0]) !== Math.sign(A[j - 1][0])) {
        const P = [...A.slice(s, j + 1), ...B.slice(s, j + 1).reverse()];
        if (P.length > 5) g.hatch(P, A[Math.floor((s + j) / 2)][0] > 0 ? 45 : -45, 6);
        s = j;
      }
    g.path(A, 'ob')
      .path(B, 'ob')
      .path(
        [
          [0, -0.02],
          [0, L * 1.02],
        ],
        'ce',
      );
    g.dim([-0.2, 0], [-0.2, L], -10, hs(C, 'Le', p).replace(' long', ''), 'hot', { k: 'Le' });
    // a flat piece of it: how the fibres lean
    const f = [
      [0.2, 0.06],
      [0.4, 0.06],
      [0.4, 0.34],
      [0.2, 0.34],
    ];
    g.hatch(f, 90 - p.ph, 9).path(f, 'ob', 1);
    g.label(g.X(0.3), g.Y(0.2), 'lean ' + p.ph.toFixed(0) + '°', 'hot', 'ph');
    g.text(0.3, 0.34, 'laid flat', 'la', 'middle', 0, -10);
    g.label(g.X(0.3), g.Y(0.72), say(C, i, v, p) + ' round', 'out');
    return g;
  },
  // how far it has bent, minute by minute
  clock(C, i, v, p, w, h) {
    const n = C.d.length - 1,
      tau = 96 * (p.t / 2) ** 1.5,
      tm = v[n],
      need = 1 - Math.exp(-tm / tau),
      T = Math.max(tm * 1.7, tau * 1.9),
      q = [];
    for (let j = 0; j <= 80; j++) q.push([j / 80, 1 - Math.exp((-j / 80) * (T / tau))]);
    const g = new Sheet(
        w,
        h,
        [
          [0, 0],
          [1, 0.62],
        ],
        [70, 40, 40, 60],
      ),
      P = q.map(a => [a[0], a[1] * 0.62]),
      x = Math.min(1, tm / T),
      y = need * 0.62;
    g.hatch([[x, 0], [x, y], ...P.filter(a => a[0] > x), [1, 0]], 45, 7);
    g.path(
      [
        [0, 0],
        [1, 0],
      ],
      'di',
    )
      .path(
        [
          [0, 0],
          [0, 0.62],
        ],
        'di',
      )
      .path(P, 'ob')
      .path(
        [
          [0, y],
          [x, y],
        ],
        'gh',
      )
      .path(
        [
          [x, 0],
          [x, y],
        ],
        'th',
      );
    g.o += `<circle class="pt" cx="${g.X(x)}" cy="${g.Y(y)}" r="5"/>`;
    g.text(0, y, C.id === 'movers/cone' ? 'open enough for a seed' : 'as far as it must go', 'la', 'start', 8, -10);
    g.text(0, 0.62, 'fully bent', 'la', 'start', 8, 4).text(1, 0, 'time', 'la', 'end', 0, 24);
    g.label(g.X(x), g.Y(0) + 22, say(C, n, v, p), 'out');
    return g;
  },
};
