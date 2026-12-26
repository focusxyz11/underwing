import MOTH from './moth.svg';
import { press } from './draw/press.js';
import { dive } from './draw/frames.js';
import { lone, begin, IDS, open, kindOf, nameOf, stopAt, weigh, byId, BR } from './chains/splice.js';
import LEAN from './data/proofs.json';
import FIT from './data/contracts.json';
import EV from './data/joins.json';
import { GROW, NOTE, wholeOf, grown } from './facts.js';
import DATA from './data/laws.json';
import { SP, PT, PICK, STAT, LIM, byTree, treeChain, plant, len } from './laws/trees.js';
import { AN, BT, BPICK, NL, ND, rule, kg, wid, byAn, boneChain, bone1, runs } from './laws/bones.js';
import {
  BD,
  BPT,
  DPICK,
  IND,
  byBird,
  birdChain,
  going,
  stand,
  wings,
  need,
  slow,
  kg as bkg,
  m2,
  ms,
  len as blen,
  near as alike,
  VFLY,
} from './laws/birds.js';
import { REACH, byReach, reachChain } from './laws/reach.js';
import { drawn, ladder, place as field, story, trickOf, birdField, treeField, animalField, homeField } from './field.js';
import { spread, planned, now as spreadNow } from './spread.js';
import { joined, joinable } from './joined.js';
import HOMES from '../data/homes.json';
import WILD from './data/homes.json';
import { provedPage } from './proved.js';
import { GROUPS, WALKERS, middle } from './laws/bigger.js';
import { MADE, KINDS, built as builtOf, madeChain, codeOf, readCode, typed, fitting, mustBe, HALF, HARD } from './laws/made.js';
/* global REPO: the address of the project, from package.json */
const $ = s => document.querySelector(s),
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  mix = (a, b, t) => a + (b - a) * t,
  still = matchMedia('(prefers-reduced-motion: reduce)').matches,
  esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LAWS = [
    ...DATA.laws.filter(q => q.id !== 'stand'),
    { id: 'span', n: 'Reach wide', eq: 'sag ∝ W L³ ÷ (E w t³)', L: [], reach: 1 },
    { id: 'stand', n: 'Stand tall', eq: 'H = 0.79 (E ÷ ρ)^⅓ D^⅔', L: [], trees: 1 },
    { id: 'carry', n: 'Carry weight', eq: 'width = 5.2 mm × M^0.35', L: [], bones: 1 },
    { id: 'fly', n: 'Stay up', eq: 'v = √(2 M g ÷ (ρ S 1.6))', L: [], birds: 1 },
  ],
  lawOf = {},
  fact = {};
LAWS.forEach(q =>
  q.L.forEach(a => {
    lawOf[a.i] = q;
    fact[a.i] = a;
  }),
);
const ORDER = LAWS.flatMap(q => q.L.map(a => a.i)),
  fig = i => ORDER.indexOf(i) + 1,
  LIVES = new Set(ORDER.map(i => fact[i].n)).size,
  kd = i => {
    const [k, l] = i.split('/');
    return kindOf(k, l);
  };
const im = (i, p) => {
  const k = ORDER.indexOf(i);
  return `<span class="im${p ? ' p' : ''}" style="background-position:${(((k % 10) / 9) * 100).toFixed(3)}% ${((Math.floor(k / 10) / 6) * 100).toFixed(3)}%"></span>`;
};
// what is handed on, in one plain word each
const WORD = {
  sun: 'light',
  shrink: 'shrinking',
  thin: 'shrinking',
  fill: 'damp',
  mortar: 'damp',
  fold: 'a bend',
  tilt: 'a bend',
  peel: 'a bend',
  wind: 'a bend',
  squeeze: 'volts',
  wet: 'volts',
  grip: 'volts',
  pump: 'volts',
  zap: 'volts',
  press: 'pressure',
  suck: 'suction',
  draw: 'suction',
  load: 'a pull',
  push: 'a pull',
  hold: 'its weight',
  carry: 'its weight',
  slip: 'trapped air',
  tops: 'fewer places to touch',
  repel: 'a skin that repels water',
  stiff: 'stiff fibre',
  whip: 'a shake',
  ride: 'a shake',
  toss: 'a kick',
  cling: 'a kick',
  mould: 'strength',
  weave: 'toughness',
};
const GIVE = {};
EV.forEach(([id, kind, r]) => {
  const [a, b, t] = id.split('>'),
    w = WORD[b.split('.')[0]];
  ((GIVE[a] = GIVE[a] || {})[w] = GIVE[a][w] || []).push({ id, t, kind, r });
});
const RK = { dial: 3, switch: 2, hardly: 1, never: 0 };
Object.values(GIVE).forEach(o => Object.values(o).forEach(L => L.sort((a, b) => RK[b.kind] - RK[a.kind] || b.r - a.r)));
const cv = $('#c'),
  ink = $('#ink'),
  blue = $('#blue'),
  knob = $('#seam');
let P,
  W = 1,
  H = 1,
  dpr = 1,
  ph = false,
  seam = 0.5,
  seamT = 0.5,
  view = { v: 'book' },
  C = null,
  p = {},
  step = 0,
  z = 1,
  cur = 0,
  fade = null,
  hov = null,
  dirty = true,
  sharp = 0,
  L = {};
const tOf = (q, x) => (q.log ? Math.log(x / q.a) / Math.log(q.b / q.a) : (x - q.a) / (q.b - q.a)),
  xOf = (q, t) => (q.log ? q.a * (q.b / q.a) ** t : q.a + (q.b - q.a) * t);
const knobOf = (c, i) => {
  const id = c.d[i][4] || (c.k.find(q => q.l === i - 1) || {}).id;
  return c.k.find(q => q.id === id) || c.k.find(q => q.id === c.sel);
};
const workView = () => view.v === 'life' || view.v === 'join';
function lay() {
  W = innerWidth;
  H = innerHeight;
  ph = W < 820;
  dpr = Math.min(2, devicePixelRatio || 1);
  if (dpr < 1.4) dpr = 1.35;
  dpr = Math.min(dpr, Math.sqrt(5e6 / (W * H)));
  document.body.classList.toggle('ph', ph);
  if (ph) {
    const S = Math.min(W * 0.8, H * 0.4);
    L = { ax: 1, S, cx: W / 2, cy: 66 + S / 2 + 4 };
    L.home = L.cy / H;
  } else {
    const S = Math.min(H * 0.67, W * 0.42);
    L = { ax: 0, S, cx: W / 2, cy: H * 0.065 + S / 2 + 4, home: 0.5 };
  }
  if (C || workView()) {
    const at = view.v === 'join' ? 0.33 : W < 1240 ? 0.33 : 0.36;
    if (ph) {
      const S = Math.min(W * 0.76, H * 0.32);
      L = { ax: 1, S, cx: W / 2, cy: 50 + S / 2, home: (50 + S + 84) / H };
    } else {
      const S = view.v === 'join' ? Math.min(H * 0.315, W * at * 0.62) : Math.min(H * 0.375, W * at * 0.8);
      L = { ax: 0, S, cx: (W * at) / 2, cy: 62 + S / 2, home: at };
    }
    if (view.v === 'join') {
      if (ph) {
        L.S = Math.min(W * 0.46, H * 0.25);
        L.at = [
          [W * 0.27, 50 + L.S / 2],
          [W * 0.73, 50 + L.S / 2],
        ];
        L.home = (50 + L.S + 34) / H;
      } else
        L.at = [
          [L.cx, 60 + L.S / 2],
          [L.cx, 60 + L.S * 1.5 + 38],
        ];
    }
  }
  const s = document.documentElement.style;
  s.setProperty('--seam', L.home * 100 + '%');
  s.setProperty('--S', L.S + 'px');
  s.setProperty('--cy', L.cy + 'px');
  s.setProperty('--low', L.cy + L.S / 2 + 'px');
}
const lim = () => (view.v === 'book' || view.v === 'spread' ? [0.5, 0.5] : ph ? [0, 1] : [0, 1]);
function cut() {
  const a = (seam * 100).toFixed(3) + '%',
    b = ((1 - seam) * 100).toFixed(3) + '%';
  ink.style.clipPath = L.ax ? `inset(0 0 ${b} 0)` : `inset(0 ${b} 0 0)`;
  blue.style.clipPath = L.ax ? `inset(${a} 0 0 0)` : `inset(0 0 0 ${a})`;
  const at = seam * (L.ax ? H : W);
  knob.style.transform = L.ax
    ? `translate(${W - 34}px,${cl(at, 26, H - 26)}px)`
    : `translate(${cl(at, 26, W - 26)}px,${view.v === 'law' ? H * 0.8 : L.cy}px)`;
  knob.setAttribute('aria-valuenow', Math.round(seam * 100));
}
/* pictures */
function shot(slot, c, i, q, v, n) {
  c.stopAt = null;
  const f = c.frame ? c.frame(i, q, v) : dive(c, i, v, q);
  if (!P.has(f.k)) return;
  take(slot, f, n);
}
const take = (i, f, n) => P.shoot(i, f.k, f.s, n);
const res = () => Math.round(Math.min(1150, L.S * dpr) * (sharp > performance.now() ? 0.55 : 1));
function shoot() {
  if (!C) {
    if (hov) hov.f.forEach((f, i) => take(i, f, Math.round(hov.at[i][2] * 2 * dpr)));
    return;
  }
  if (C.j) {
    const v = C.f(p),
      n = Math.round(res() * 0.9);
    const st = stopAt(C, v, p);
    for (const j of [0, 1]) {
      if (st && step[j] > st[0]) {
        P.S[j].off = 1;
        continue;
      }
      P.S[j].off = 0;
      const a = C.at(step[j], v, p);
      shot(j, a.c, a.i, a.p, a.v, n);
    }
  } else {
    const q = grown(p, C.kd, z);
    shot(cur, C, step, q, C.f(q), res());
  }
}
function place() {
  if (!P) return;
  const S = P.S;
  if (!C) {
    for (const i of [0, 1]) {
      const a = hov && hov.at[i];
      S[i].A[0] = a ? 1 : 0;
      S[i].A[1] = 1;
      if (a) S[i].R = [...a, 0];
    }
    return;
  }
  if (C.j) {
    for (const i of [0, 1]) {
      S[i].R = [...L.at[i], L.S / 2, 0];
      S[i].A[0] = S[i].off ? 0 : 1;
      S[i].A[1] = 1;
    }
    return;
  }
  for (const i of [0, 1]) S[i].R = [L.cx, L.cy, L.S / 2, 0];
  const o = 1 - cur;
  S[0].off = S[1].off = 0;
  if (fade) {
    const t = cl((performance.now() - fade.t0) / 620),
      e = t * t * (3 - 2 * t);
    S[cur].A[0] = cl(e * 1.6 - 0.35);
    S[cur].A[1] = fade.up ? mix(2.1, 1, e) : mix(0.42, 1, e);
    S[o].A[0] = cl(1 - e * 1.9);
    S[o].A[1] = fade.up ? mix(1, 0.42, e) : mix(1, 2.1, e);
    if (t >= 1) {
      fade = null;
      S[o].A[0] = 0;
      S[cur].A[0] = S[cur].A[1] = 1;
    }
    dirty = true;
  } else {
    S[cur].A[0] = S[cur].A[1] = 1;
    S[o].A[0] = 0;
  }
}
let shootNow = true,
  fine = 0;
const again = quick => {
  shootNow = true;
  dirty = true;
  if (quick) {
    sharp = performance.now() + 170;
    clearTimeout(fine);
    fine = setTimeout(() => {
      shootNow = true;
      dirty = true;
    }, 190);
  }
};
function tick() {
  if (Math.abs(seamT - seam) > 0.0004) {
    seam = still ? seamT : seam + (seamT - seam) * 0.14;
    cut();
    dirty = true;
  } else if (seam !== seamT) {
    seam = seamT;
    cut();
    dirty = true;
  }
  if (!dirty && P && C && pumps.size && !window.__hold) pump();
  if (dirty && P && !window.__hold) {
    dirty = false;
    if (shootNow && (C || hov)) {
      shootNow = false;
      shoot();
    }
    place();
    P.print({ w: W, h: H, dpr, seam: seam * (L.ax ? H : W), ax: L.ax });
  }
  requestAnimationFrame(tick);
}
/* words */
const range = (id, t, lab, txt) =>
  `<label class="rg"><span>${esc(lab)}</span><input type="range" min="0" max="1000" step="1" id="${id}" value="${Math.round(cl(t) * 1000)}" aria-valuetext="${esc(txt || '')}"><output>${esc(txt || '')}</output></label>`;
const crumbs = (...a) =>
  `<nav class="crumb">${a.map(([t, h], i) => (h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`)).join('<i>/</i>')}</nav>`;
const thumb = (i, pl, cls = '') => `<a class="th ${cls}" href="#life/${i}" data-i="${i}">${im(i, pl)}<b>${esc(fact[i].n)}</b></a>`;
const FACE = {
  colour: 'layers/morpho',
  crack: 'twist/scorpion',
  dry: 'bumps/lotus',
  glare: 'bumps/glasswing',
  slip: 'bumps/shark',
  hairs: 'hairs/gecko',
  suck: 'suckers/octopus',
  damp: 'movers/cone',
  jump: 'jumpers/froghopper',
  shake: 'shakers/dog',
  volts: 'cells/eel',
  fall: 'wings/maple',
  flow: 'branches/person',
  light: 'tubes/bamboo',
  slide: 'bricks/abalone',
};
const numS = (x, u) => {
  const a = Math.abs(x);
  const s =
    a >= 1e4 || (a > 0 && a < 0.001)
      ? (() => {
          const e = Math.floor(Math.log10(a));
          const m = (x / 10 ** e).toFixed(1).replace('.0', '');
          const S = '⁰¹²³⁴⁵⁶⁷⁸⁹';
          return a >= 1e4 && a < 1e7
            ? Math.round(x).toLocaleString('en-US')
            : `${m} × 10${e < 0 ? '⁻' : ''}${String(Math.abs(e))
                .split('')
                .map(c => S[c])
                .join('')}`;
        })()
      : String(+x.toPrecision(3));
  return s + (u ? (u === '°' || u === '%' ? '' : ' ') + u : '');
};
function book() {
  C = null;
  document.title = 'Underwing: same trick, many lives';
  ink.innerHTML = `<div class="bk-l"><div class="hd"><div><h1>Underwing</h1><p class="lead">Same trick, many lives. On this side, living things as you would meet them. On the other side, how they do it, measured.</p></div><figure class="moth">${MOTH}<figcaption>The blue underwing: a moth with wings like bark, and blue beneath.</figcaption></figure></div><div class="plate">${LAWS.map(q => `<a href="#law/${q.id}" data-l="${q.id}" aria-label="${esc(q.n)}">${q.reach ? '<span class="im"><canvas data-m="reach/lily"></canvas></span>' : q.trees ? pk(PICK.findIndex(p => p.w === 'measured most')) : q.bones ? bk(0) : q.birds ? dk(5) : im(FACE[q.id])}</a>`).join('')}</div></div>`;
  blue.innerHTML = `<div class="bk-r"><h2>${LAWS.length} laws, ${LIVES + REACH.length} lives, ${SP.length} trees, ${AN.length} animals, ${BD.length.toLocaleString('en-US')} birds</h2><p class="sm bj">${EV.length} ways to join them, <a href="#proofs">what is proved</a>, and one question: what if <a href="#bigger">lives</a>, or <a href="#bigger/made">things we build</a>, get bigger?</p><ol>${LAWS.map(q => `<li><a href="#law/${q.id}" data-l="${q.id}"><b>${esc(q.n)}</b><span>${q.reach ? REACH.length + ' lives' : q.trees ? SP.length + ' trees' : q.bones ? AN.length + ' animals' : q.birds ? BD.length.toLocaleString('en-US') + ' birds' : q.L.length === 1 ? '1 life' : q.L.length + ' lives'}</span></a></li>`).join('')}</ol></div>`;
  setTimeout(startPics, still ? 0 : 60);
  setTimeout(() => document.querySelector('.moth')?.classList.add('open'), still ? 0 : 900);
}
function lawPage(q) {
  C = null;
  document.title = q.n;
  const pad = ph ? { l: 44, r: 44, t: 150, b: H * 0.3 } : { l: W * 0.085, r: W * 0.085, t: H * 0.17, b: H * 0.26 },
    w = W - pad.l - pad.r,
    h = H - pad.t - pad.b,
    sx = x => pad.l + w * (q.xl ? Math.log(x / q.xr[0]) / Math.log(q.xr[1] / q.xr[0]) : (x - q.xr[0]) / (q.xr[1] - q.xr[0])),
    sy = y => pad.t + h * (1 - (q.yl ? Math.log(y / q.yr[0]) / Math.log(q.yr[1] / q.yr[0]) : (y - q.yr[0]) / (q.yr[1] - q.yr[0])));
  const D = q.c
      .filter(c => c[0] >= q.xr[0] * 0.999 && c[0] <= q.xr[1] * 1.001)
      .map(c => [sx(c[0]), sy(c[1])])
      .filter(c => c[1] > pad.t - 30 && c[1] < H - pad.b + 30),
    path = 'M' + D.map(c => c.map(a => a.toFixed(1)).join(' ')).join('L'),
    s = ph ? 74 : q.L.length > 6 ? 124 : 146;
  const hb = ph ? 36 : 46,
    N = q.L.map((a, i) => ({ a, x: sx(a.x), y: sy(a.y) })).sort((a, b) => a.x - b.x);
  let sd = N.length && N[0].y > H * 0.5 ? -1 : 1;
  N.forEach((n, i) => {
    const k = D.findIndex(c => c[0] >= n.x),
      a = D[Math.max(0, k - 1)] || [n.x - 1, n.y],
      b = D[Math.min(D.length - 1, Math.max(1, k + 1))] || [n.x + 1, n.y],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    n.nx = (b[1] - a[1]) / l;
    n.ny = -(b[0] - a[0]) / l;
    n.sd = i % 2 ? -sd : sd;
    n.px = n.x + n.nx * n.sd * s * 0.95;
    n.py = n.y + n.ny * n.sd * s * 0.95;
  });
  for (let k = 0; k < 700; k++)
    for (const n of N) {
      const q = k < 560 ? 1 : 0;
      n.px += (n.x + n.nx * n.sd * s * 0.9 - n.px) * 0.012 * q;
      n.py += (n.y + n.ny * n.sd * s * 0.9 - n.py) * 0.012 * q;
      for (const m of N) {
        if (m !== n) {
          const dx = n.px - m.px,
            dy = n.py - m.py,
            ox = s * 1.16 - Math.abs(dx),
            oy = s + hb - Math.abs(dy);
          if (ox > 0 && oy > 0) {
            if (ox < oy) n.px += (Math.sign(dx) || (n.x > m.x ? 1 : -1)) * ox * 0.22;
            else n.py += (Math.sign(dy) || 1) * oy * 0.22;
          }
        }
      }
      for (const c of D) {
        const dx = n.px - c[0],
          dy = n.py + hb * 0.3 - c[1],
          ex = s * 0.56 - Math.abs(dx),
          ey = s * 0.5 + hb * 0.5 - Math.abs(dy);
        if (ex > 0 && ey > 0) {
          n.px += n.nx * n.sd * Math.min(ex, ey) * 0.05;
          n.py += n.ny * n.sd * Math.min(ex, ey) * 0.05;
        }
      }
      n.px = cl(n.px, s * 0.62, W - s * 0.62);
      n.py = cl(n.py, (ph ? 112 : 70) + s * 0.5, H - (ph ? H * 0.17 : H * 0.165) - s * 0.5 - hb);
    }
  document.documentElement.style.setProperty('--lx', '50%');
  const tie = n => {
    const dx = n.x - n.px,
      dy = n.y - n.py,
      t = Math.min(1, (s * 0.5) / Math.max(1e-6, Math.abs(dx)), (dy > 0 ? s * 0.5 + hb : s * 0.5) / Math.max(1e-6, Math.abs(dy))),
      l = Math.hypot(dx, dy) * (1 - t);
    return l < 16
      ? ''
      : `<path class="tie" d="M${n.x.toFixed(1)} ${n.y.toFixed(1)}L${(n.px + dx * t).toFixed(1)} ${(n.py + dy * t).toFixed(1)}"/>`;
  };
  lawPage.at = [...Array(61)]
    .map((_, i) => (ph ? 0.45 : 0.35) + i * 0.005)
    .map(f => {
      const at = f * (ph ? H : W),
        hit = N.reduce((u, n) => u + (ph ? at > n.py - s * 0.52 && at < n.py + s * 0.52 + hb : Math.abs(at - n.px) < s * 0.62 ? 1 : 0), 0);
      return [hit * 10 + Math.abs(f - (ph ? 0.62 : 0.5)) * 8, f];
    })
    .sort((a, b) => a[0] - b[0])[0][1];
  const svg = pl =>
    `<svg class="plot" width="${W}" height="${H}" aria-hidden="true">${pl ? `<path class="ax" d="M${pad.l} ${H - pad.b}H${W - pad.r}M${pad.l} ${H - pad.b}V${pad.t}"/>` : ''}<path class="cv" d="${path}"/>${N.map(n => `${tie(n)}${n.a.m ? `<circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="5"/>` : `<circle class="cal" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="5"/>`}`).join('')}</svg>`;
  const pics = pl =>
    N.map(
      n =>
        `<a class="pt" href="#life/${n.a.i}" style="left:${(n.px - s / 2).toFixed(1)}px;top:${(n.py - s / 2).toFixed(1)}px;width:${s}px">${im(n.a.i, pl)}<b>${esc(n.a.n)}${pl ? `<i>${esc(numS(n.a.x, q.xu))} · ${esc(numS(n.a.y, q.yu))}</i>` : ''}</b></a>`,
    ).join('');
  document.documentElement.style.setProperty('--lx', Math.max(0.5, lawPage.at) * 100 + '%');
  const k = LAWS.indexOf(q),
    nx = LAWS[(k + 1) % LAWS.length];
  ink.innerHTML =
    crumbs(['The book', '#'], [q.n]) +
    svg(0) +
    pics(0) +
    `<div class="lw-l"><h1>${esc(q.n)}</h1><p>${q.L.length === 1 ? 'One life so far.' : `${q.L.length} lives, one law. Each stands at its own number.`}</p></div>`;
  blue.innerHTML =
    `<nav class="crumb r"><a href="#law/${nx.id}">Next law: ${esc(nx.n)}</a></nav>` +
    svg(1) +
    pics(1) +
    `<div class="lw-r"><p class="eq">${esc(q.eq)}</p><p>Across: ${esc(q.xn)}${q.xu ? ' (' + esc(q.xu) + ')' : ''}. Up: ${esc(q.yn)}${q.yu ? ' (' + esc(q.yu) + ')' : ''}.</p><p class="sm">A full dot was measured. A ring was calculated.</p></div>`;
}
/* ================= the working: every number, every law, every handle ================= */
const cap = s => s[0].toUpperCase() + s.slice(1),
  kn = id => C.k.find(q => q.id === id),
  full = () => (C.j ? p : grown(p, C.kd, z)),
  uniqBy = (L, f) => L.filter((a, i) => L.findIndex(b => f(b) === f(a)) === i),
  href = u => `<a class="ln" href="${esc(u[1])}" target="_blank" rel="noopener">${esc(u[0])}</a>`;
const BAS = { M: 'measured', C: 'calculated', G: 'our guess ≈', U: 'unknown' },
  isNew = () => !!C.soft,
  moved = () => z > 1 || C.k.some(q => Math.abs(p[q.id] - q.s) > 1e-9 * Math.max(1e-12, Math.abs(q.s)));
const low1 = id => {
  const n = nameOf(id);
  return /^(Insects|Land mam|Your)/.test(n) ? n[0].toLowerCase() + n.slice(1) : 'the ' + (fact[id] ? n[0].toLowerCase() + n.slice(1) : n);
};
function fitSay(id) {
  const e = FIT.E[id];
  if (!e) return '';
  const [v, , , st, ed, why] = e,
    [a, , B] = id.split('>'),
    A = low1(a),
    D = low1(B),
    out = st ? '' : ' With nature’s own numbers it is past that limit.';
  if (!v) return `Always: whatever ${A} can give, ${D} can take, at its own numbers.`;
  if (v === 2) return `No: with ${D} at its own numbers, nothing ${A} can give is enough. It would need this: ${why}.`;
  if (v === 3)
    return /^beyond /.test(why)
      ? 'Inside the ' + why.slice(7) + ', yes. Beyond that nobody has tested it.'
      : `Not known: ${why}. So we cannot say how far it fits.`;
  const F = ed.find(q => !q[1]),
    T = ed.find(q => q[1]),
    w = uniqBy([F, T].filter(Boolean), q => q[2]);
  return `${F && T && T !== F ? `From ${F[0]} to ${T[0]}` : F ? 'From ' + F[0] + ' up' : 'Up to ' + T[0]}. The limit: ${w.map(q => q[2] + ', ' + BAS[q[3]]).join(' and ')}.${out}`;
}
let sel = null,
  lawOn = null,
  pumps = new Set(),
  lastPic = {};
const stepHtml = (i, a = 0) => {
  const d = C.d[i],
    k = !i ? C.k.find(q => q.l == null && !q.hid) : null;
  return `<div class="stp" data-i="${i}" style="grid-column:${2 * (i - a) + 1}/span 2"><button class="pic" data-i="${i}" aria-label="${esc(d[1])}: draw it large"><canvas></canvas></button><span class="br"><i></i><u></u></span><span class="lb">${esc(d[1])}</span><output class="nm"></output><span class="rl"></span>${k ? `<input type="range" min="0" max="1000" data-k="${esc(k.id)}" aria-label="${esc(k.n)}">` : ''}</div>`;
};
const lawHtml = (i, a = 0) => {
  const l = C.l[i],
    K = C.k.filter(q => q.l === i && !q.hid);
  return `<div class="law${l.k === 2 ? ' new' : ''}" data-l="${i}" style="grid-column:${2 * (i - a) + 2}/span 2"><button class="bx" data-l="${i}" aria-expanded="false"><span class="eq">${esc(l.eq)}</span><sup>${l.lean ? '✓' : '≈'}</sup><span class="wd">${esc(l.w)}</span></button>${K.map(q => `<label class="ps" data-h="${esc(q.id)}"><span></span><input type="range" min="0" max="1000" data-k="${esc(q.id)}" aria-label="${esc(q.n)}"></label>`).join('')}</div>`;
};
// a chain is one row. A joined chain is two, and the law that joins them stands between
function chainHtml() {
  const n = C.d.length,
    row = (a, b) => {
      const m = b - a + 1;
      let h = `<div class="row" style="--n:${m}">`;
      for (let i = a; i <= b; i++) h += stepHtml(i, a) + (i < b ? lawHtml(i, a) : '');
      return h + '</div>';
    };
  return C.j
    ? row(0, C.cut) + `<div class="mid">${lawHtml(C.cut).replace(/ style="[^"]*"/, '')}</div>` + row(C.cut + 1, n - 1)
    : row(0, n - 1);
}
function workPage(o) {
  sel = C.sel && kn(C.sel) && !kn(C.sel).hid ? C.sel : C.k[0].id;
  lawOn = null;
  lastPic = {};
  pumps = new Set(C.d.keys());
  ink.innerHTML =
    crumbs(...o.crumb) + `<section class="wl${C.j ? ' two' : ''}">${o.left}</section><div class="sc"><i></i><span></span></div>`;
  blue.innerHTML = `<nav class="crumb r"><a href="${o.next[1]}">${esc(o.next[0])}</a></nav><section class="ws${C.j ? ' two' : ''}"><div id="chain">${chainHtml()}</div>${C.made ? o.foot : ''}<div id="low"></div><div id="tools">${C.j ? '' : Object.keys(GROW[C.kd]).length ? range('zr', Math.log10(z) / 3, 'Make it bigger', '') + '<p class="sm" id="zt" aria-live="polite"></p>' : `<p class="sm">${esc(NOTE[C.kd] || '')}</p>`}<button id="rs" hidden>Put it back as it was</button></div>${C.made ? '' : o.foot || ''}<p class="rv"><a class="ln" href="${REPO}/issues/new?template=wrong.yml&title=${encodeURIComponent(document.title + ': ')}&where=${encodeURIComponent(location.hash)}" target="_blank" rel="noopener">Something wrong on this page?</a></p></section>`;
  lowHtml();
  rows();
}
// one law, opened: today’s sum, what is taken on trust, how much it can take, the papers, and what Lean proved
function lawText(C, i) {
  const l = C.l[i],
    t = l.lean && LEAN[l.lean],
    tw = l.with && LEAN[l.with],
    sg = C.j ? C.segs[i] : null,
    q = l.br ? null : l.take ? null : (FIT.I[C.j ? sg.kd : C.kd] || [])[C.j ? sg.j : i],
    c = l.br ? FIT.J[l.br] : null,
    take = l.take || (q ? q[0] : c ? c[0] : ''),
    lm = q ? [q[1], q[2]] : c && c[1].length ? c[1][0] : null,
    op = (q && q[3]) || (c && c[3]) || '',
    num = C.soft && !C.made && !C.reach && (C.tree ? ['num_Trees', i > 1] : C.one ? ['num_Bones', i > 1] : ['num_Birds', i > 0]);
  const nb = num && num[1] ? band(C, i) : null;
  return `<div class="p1"><p class="big eq">${esc(l.eq)}</p><p id="ln" class="eq"></p><h3>Taken on trust ≈</h3><p>${esc(l.assume || 'Nothing more.')}</p>${take ? `<h3>It can take</h3><p>${esc(cap(take.replace(/^unknown: /, 'an unknown range: ')))}.${lm ? ` Limit: ${esc(lm[0])} (${BAS[lm[1]]}).` : ''}${op ? ` Not known: ${esc(op.replace(/^only/, 'whether it holds elsewhere; only'))}.` : ''}</p>` : ''}<h3>From</h3><p>${
    uniqBy((l.src || []).filter(Boolean), u => u[1])
      .map(href)
      .join(', ') || 'Plain geometry.'
  }</p></div>
 <div class="p2"><h3>${l.lean ? '✓ Proved by Lean, for every value' : '≈ Not proved'}</h3><p class="cl">${esc(l.proves || '')}</p>${l.k === 2 ? `<p><b>Do the values fit?</b> ${esc(fitSay(C.id))}</p>` : ''}${nb ? `<p>${nb}</p>` : ''}${t ? `<pre tabindex="0">${esc(t)}${tw ? '\n\n' + esc(tw) : ''}${l.k === 2 ? '\n\n' + esc(LEAN.every_value_fits || '') : ''}</pre>` : ''}<p class="fo"><button id="cl">Back to the curve</button><a class="ln" href="#proofs">Everything Lean has checked</a></p></div>`;
}
function lowHtml() {
  const e = $('#low');
  document.querySelectorAll('.bx').forEach(b => b.setAttribute('aria-expanded', +b.dataset.l === lawOn));
  document.querySelectorAll('.law').forEach(b => b.classList.toggle('on', +b.dataset.l === lawOn));
  if (lawOn == null) {
    e.className = 'gr';
    e.innerHTML = `<div><p id="pt"></p><svg id="pl" viewBox="0 0 420 158" tabindex="0" role="slider" aria-label="The curve: pull the dot"></svg></div><div><p id="wh"></p><div id="wt"></div></div>`;
    return;
  }
  e.className = 'prf';
  e.innerHTML = lawText(C, lawOn);
  now();
}
// what the number is as printed, and what Lean found when it worked it out from the measurements
function band(C, i) {
  const v = C.f(begin(C)),
    n = C.d.length - 1,
    j = i + 1,
    two = x => [+x.toPrecision(2), 0.5 * 10 ** (Math.floor(Math.log10(x) + 1e-12) - 1)],
    [x, e] = j === n || v[j] < 9.95 ? two(v[j]) : [Math.round(v[j]), 0.5],
    u = j === n ? ' times its size' : C.bird ? ' m/s' : '%',
    d = Math.max(0, -Math.floor(Math.log10(e) + 1e-9)),
    f = y => (y >= 1e4 ? Math.round(y).toLocaleString('en-US') : y.toFixed(d));
  return `Lean also worked out this ${C.tree ? 'tree' : C.one ? 'animal' : 'bird'}’s own number, with nothing rounded: between <span class="mo">${f(x - e)}</span> and <span class="mo">${f(x + e)}</span>${u}. ${C.tree ? 'It did so for all 418 trees.' : C.one ? 'It did so for all 371 animals.' : 'It did so for all 11,009 birds.'}`;
}
const now = () => {
  const e = $('#ln');
  if (!e) return;
  const q = full(),
    v = C.f(q),
    l = C.l[lawOn],
    st = stopAt(C, v, q);
  let t = '';
  if (st && st[0] <= lawOn && !C.soft) t = 'It stops here: ' + st[1] + '.';
  else
    try {
      t = C.j ? (l.now ? l.now(v, q) : '') : l.now ? l.now(v, q) : '';
    } catch (x) {}
  e.textContent = /NaN|undefined/.test(t) ? '' : t;
};
const fmt = (i, v, q) => {
  const t = C.d[i][2](v[i], q);
  return tiny(t, v[i]);
};
function rows() {
  const q = full(),
    v = C.f(q),
    st = stopAt(C, v, q),
    n = C.d.length - 1,
    dead = i => st && !C.soft && i > st[0],
    v0 = z > 1 ? C.f(p) : null,
    R = C.real || [];
  let same = 0;
  document.querySelectorAll('.stp').forEach(e => {
    const i = +e.dataset.i,
      off = dead(i);
    e.classList.toggle('off', !!off);
    e.classList.toggle('on', C.j ? i === step[0] || i === step[1] : i === step);
    const r = v0 && !off ? (C.d[i][0] === 'curl' ? Math.abs(v0[i] / v[i]) : Math.abs(v[i] / v0[i])) : 1,
      tx = v0 && !off ? ratio(r) : '';
    if (tx === 'same') same++;
    e.querySelector('.nm').textContent = off ? '?' : fmt(i, v, q);
    const m = R.find(r => r[0] === i),
      l = e.querySelector('.rl');
    l.textContent = tx ? (tx === 'same' ? 'the same' : tx) : m && !C.j ? m[1] : '';
    l.className =
      'rl' +
      (tx
        ? ' z'
        : m && m[2] && !moved() && (Array.isArray(m[2]) ? v[i] < m[2][0] * 0.9 || v[i] > m[2][1] * 1.1 : Math.abs(v[i] / m[2] - 1) > 0.1)
          ? ' miss'
          : '');
    const w = C.d[i][3] && !off ? C.d[i][3](v, q) : 0,
      b = e.querySelector('.br');
    b.style.visibility = w && isFinite(w) ? '' : 'hidden';
    if (w && isFinite(w)) {
      const [a, t] = barOf(w, 0.55);
      b.firstChild.style.width = a * 100 + '%';
      b.lastChild.textContent = t;
    }
  });
  document.querySelectorAll('.law').forEach(e => {
    const i = +e.dataset.l,
      b = st && st[0] === i;
    e.classList.toggle('bad', !!b);
    e.classList.toggle('off', !!(st && !C.soft && i > st[0]));
    e.querySelector('.wd').textContent = b ? st[1] : C.l[i].w;
  });
  blue.querySelectorAll('[data-k]').forEach(e => {
    const k = kn(e.dataset.k);
    e.value = Math.round(cl(tOf(k, p[k.id])) * 1000);
    let t = k.f(p[k.id]);
    if (!/[a-zµ°]/i.test(t)) t = cap(k.n) + ' ' + t;
    e.setAttribute('aria-valuetext', t);
    const s = e.parentNode.classList.contains('ps') && e.parentNode.firstChild;
    if (s && !s.firstElementChild) s.textContent = t;
    if (s && C.made && k.u) s.className = 'ty';
    e.parentNode.classList.toggle('sel', k.id === sel && e.parentNode.classList.contains('ps'));
  });
  $('#rs').hidden = !moved();
  if ($('#zr')) {
    $('#zr').value = Math.round((Math.log10(z) / 3) * 1000);
    $('#tools output').textContent = z < 1.02 ? 'life size' : numS(+z.toPrecision(2)) + ' times ≈';
    const m = n + 1;
    $('#zt').textContent =
      z < 1.02
        ? 'Pull it to see what still works when it is big.'
        : st && !C.soft
          ? 'Here it stops: ' + st[1] + '.'
          : (st && z > 1 ? cap(st[1]) + '. ' : '') +
            (same === m
              ? 'Every number stays the same.'
              : same === 0
                ? 'No number stays the same.'
                : `${same} of ${m} numbers stay the same.`) +
            (NOTE[C.kd] && !C.soft ? ' ' + NOTE[C.kd] : '');
  }
  if (lawOn == null) plot();
  else now();
  const lk = $('#lk');
  if (C.j) {
    for (const j of [0, 1]) {
      const e = $('#jl' + j);
      if (e) e.innerHTML = `${esc(cap(C.d[step[j]][1]))} <b>${esc(dead(step[j]) ? '?' : fmt(step[j], v, q))}</b>`;
    }
    scale(0);
  } else {
    const w = C.d[step][3] && C.d[step][3](v, q);
    if (lk) lk.textContent = w ? cap(drawn(L.S, w)) + ' ≈' : '';
    scale(w);
    rungs(q, v);
  }
  for (let i = 0; i <= n; i++) pumps.add(i);
  if (C.made) madeLive();
}
// the left sheet: every step at its own size, from the smallest to the whole
const LADDER = '<div class="lad"><h3></h3><div class="ru"></div><svg aria-hidden="true"></svg></div>';
let rung = null;
function rungs(q, v) {
  const e = document.querySelector('.lad');
  if (!e) return;
  const w = e.clientWidth - 6,
    c = Math.min(74, Math.floor(w / C.d.length) - 6),
    g = ladder(
      C.d.map(d => (d[3] ? d[3](v, q) : 0)),
      w,
      c,
    );
  e.hidden = !g;
  if (!g) return;
  const box = e.querySelector('.ru'),
    svg = e.querySelector('svg');
  e.querySelector('h3').textContent = g.far ? 'Closer and closer' : 'How big it is';
  svg.setAttribute('viewBox', `0 0 ${w} 44`);
  svg.innerHTML = g.svg;
  if (box.childElementCount !== g.at.length || rung !== C) {
    rung = C;
    box.innerHTML = g.at
      .map(a => `<button data-r="${a.i}" aria-label="${esc(C.d[a.i][1])}: look closer"><canvas></canvas></button>`)
      .join('');
  }
  box.style.height = c + 'px';
  const key = JSON.stringify([q, w]);
  g.at.forEach(a => {
    const b = box.querySelector(`[data-r="${a.i}"]`);
    b.style.cssText = `left:${(a.x - c / 2).toFixed(1)}px;width:${c}px;height:${c}px`;
    b.setAttribute('aria-pressed', a.i === step);
    b.dataset.w = key;
  });
  const one = () => {
    const b = P && rung === C && [...box.children].find(b => b.dataset.k !== b.dataset.w);
    if (!b) return false;
    b.dataset.k = b.dataset.w;
    try {
      const i = +b.dataset.r;
      mini2(b.firstChild, C.frame ? C.frame(i, q, v) : dive(C, i, v, q), 1, 0);
    } catch (x) {}
    return true;
  };
  rungs.all = () => {
    while (one());
  };
  clearTimeout(rungs.t);
  const go = () => {
    if (one()) rungs.t = setTimeout(go, 12);
  };
  if (!window.__hold) rungs.t = setTimeout(go, 240);
}
ink.addEventListener('click', e => {
  const b = e.target.closest('[data-r]');
  if (b) toStep(+b.dataset.r);
});
// how the last number follows the handle you touched, and which handle matters most
function plot() {
  const n = C.d.length - 1,
    k = kn(sel) || C.k[0],
    F = x =>
      C.d[n][2](x)
        .replace(/ ≈$/, '')
        .replace(/× its size$/, '×')
        .replace(/ (away|tall|a year|the weight)$/, ''),
    at = q => {
      const g = C.j ? q : grown(q, C.kd, z),
        v = C.f(g),
        s = stopAt(C, v, g);
      return [v[n], s, !isFinite(v[n]) || (s && !C.soft)];
    },
    PW = 326,
    PH = 112,
    X0 = 80,
    Y0 = 14,
    pts = [];
  for (let i = 0; i <= 80; i++) pts.push([i / 80, ...at({ ...p, [k.id]: xOf(k, i / 80) })]);
  const me = at(p),
    good = pts
      .filter(a => !a[3])
      .map(a => a[1])
      .concat(me[2] ? [] : [me[0]]),
    G = good.length ? good : [0, 1];
  let lo = Math.min(...G),
    hi = Math.max(...G);
  const lg = lo > 0 && hi / lo > 20;
  if (!lg && hi - lo < Math.abs(hi) * 0.02 + 1e-15) {
    const c = (hi + lo) / 2 || 1;
    lo = c - Math.abs(c) * 0.1;
    hi = c + Math.abs(c) * 0.1;
  }
  const Y = y => (lg ? Math.log(y / lo) / Math.log(hi / lo) : (y - lo) / (hi - lo)),
    sx = f => X0 + f * PW,
    sy = y => Y0 + PH - cl(Y(y)) * PH;
  let d = '',
    pen = 0,
    s = '',
    r0 = null;
  pts.forEach(([f, y, b, no], i) => {
    if (no) pen = 0;
    else {
      d += (pen ? 'L' : 'M') + sx(f).toFixed(1) + ' ' + sy(y).toFixed(1);
      pen = 1;
    }
    if (b || no) {
      if (r0 === null) r0 = f;
    }
    if ((!(b || no) || i === 80) && r0 !== null) {
      s += `<rect class="no" x="${sx(r0).toFixed(1)}" y="${Y0}" width="${Math.max(3, ((b || no ? 1 : f - 0.0125) - r0) * PW).toFixed(1)}" height="${PH}"/>`;
      r0 = null;
    }
  });
  const fx = cl(tOf(k, p[k.id]));
  const wy = pts.find(a => a[2]);
  $('#pl').innerHTML =
    s +
    `<path class="ax" d="M${X0} ${Y0}V${Y0 + PH}H${X0 + PW}"/><path class="cu" d="${d}"/>` +
    (good.length
      ? `<text x="${X0 - 8}" y="${Y0 + 9}" text-anchor="end">${esc(F(hi))}</text><text x="${X0 - 8}" y="${Y0 + PH}" text-anchor="end">${esc(F(lo))}</text>`
      : '') +
    `<text x="${X0}" y="${Y0 + PH + 20}">${esc(short(k, k.a))}</text><text x="${X0 + PW}" y="${Y0 + PH + 20}" text-anchor="end">${esc(short(k, k.b))}</text><path class="dt" d="M${sx(fx).toFixed(1)} ${Y0 + PH}V${(me[2] ? Y0 : sy(me[0])).toFixed(1)}"/>` +
    (me[2] ? '' : `<circle class="me" cx="${sx(fx).toFixed(1)}" cy="${sy(me[0]).toFixed(1)}" r="7"/>`);
  $('#pl').setAttribute('aria-valuetext', k.f(p[k.id]));
  $('#pl').setAttribute('aria-valuenow', Math.round(fx * 100));
  $('#pt').innerHTML =
    `<b>${esc(cap(C.d[n][1]))}</b>, as you change ${esc(/^(the|its|a|an) /.test(k.n) ? k.n : 'the ' + k.n)}${wy ? `. <span class="nz">Shaded: ${esc(wy[2][1])}</span>` : ''}`;
  const w = C.k
      .map(q => {
        const [x, n] = q.try ? q.try(p[q.id]) : [p[q.id] * 1.1, q.n],
          a = at({ ...p, [q.id]: x });
        return { q, n, d: !me[2] && !a[2] && Math.abs(me[0]) > 1e-15 ? 100 * (a[0] / me[0] - 1) : null };
      })
      .sort((a, b) => Math.abs(b.d || 0) - Math.abs(a.d || 0)),
    // one more leg, or steel for pine, can be a leap: its bar goes to the edge, and does not flatten the others
    mx = Math.max(12, ...w.filter(a => !a.q.try).map(a => Math.abs(a.d || 0)));
  $('#wh').innerHTML = me[2]
    ? `<b>It has stopped: ${esc(me[1] ? me[1][1] : 'no number comes out')}.</b> Move a handle to free it`
    : '<b>Which one matters most?</b> 10% more of each moves it by';
  $('#wt').innerHTML = w
    .filter((a, i) => i < 7 || a.q.id === sel)
    .map(
      ({ q, n, d }) =>
        `<button data-s="${esc(q.id)}" class="${q.id === sel ? 'on' : ''}"><span>${esc(cap(n))}</span><i><u style="${d < 0 ? 'right' : 'left'}:50%;width:${(Math.min(1, Math.abs(d || 0) / mx) * 50).toFixed(1)}%"></u></i><em>${d == null ? '–' : d > 200 ? '× ' + +(1 + d / 100).toPrecision(2) : (d > 0.05 ? '+' : d < -0.05 ? '−' : '') + (Math.abs(d) < 9.95 ? Math.abs(d).toFixed(1).replace('.0', '') : Math.round(Math.abs(d))) + '%'}</em></button>`,
    )
    .join('');
}
const short = (k, x) => {
  const t = k.f(x).replace(/ ≈$/, '');
  const m = t.match(/[−-]?\d[\d.,]*\s?(°C|°|%|×|[a-zA-Zµ²³/·]+)?/);
  return m
    ? m[0].replace(
        / (of|in|and|for|as|with|on|if|to|wide|tall|apart|cells|times|each|rows|long|thick|gap|layers|ply|tips|good|filled)$/,
        '',
      )
    : t.length < 14
      ? t
      : t.split(' ').pop();
};
const barOf = (w, f) => {
  const t = w * f,
    e10 = 10 ** Math.floor(Math.log10(t)),
    m = t / e10,
    n = (m >= 5 ? 5 : m >= 2 ? 2 : 1) * e10,
    u = units.find(u => n >= u[0] * 0.999) || units[5];
  return [n / w, +(n / u[0]).toPrecision(1) + ' ' + u[1]];
};
/* the small pictures are drawn on the spot, one at a time */
let mini = null;
const getMini = () => {
  if (!mini) {
    const c = document.createElement('canvas');
    mini = { c, p: press(c, { keep: 1, alpha: 1 }) };
  }
  return mini;
};
function drawPic(i, fast) {
  const e = document.querySelector(`.pic[data-i="${i}"] canvas`);
  if (!e || !P) return;
  const q = full(),
    v = C.f(q),
    st = stopAt(C, v, q);
  if (st && !C.soft && i > st[0]) {
    e.getContext('2d').clearRect(0, 0, e.width, e.height);
    lastPic[i] = '';
    return;
  }
  let f;
  try {
    if (C.j) {
      const a = C.at(i, v, q);
      a.c.stopAt = null;
      f = dive(a.c, a.i, a.v, a.p);
    } else {
      C.stopAt = null;
      f = C.frame ? C.frame(i, q, v) : dive(C, i, v, q);
    }
  } catch (x) {
    return;
  }
  if (!P.has(f.k)) return;
  const w = e.clientWidth,
    key = JSON.stringify(f) + w + (fast ? 'f' : '');
  if (lastPic[i] === key || w < 8) return;
  lastPic[i] = key;
  mini2(e, f, 2, fast);
}
function pump(all) {
  if (!C || !pumps.size) return;
  const fast = sharp > performance.now();
  do {
    const i = pumps.values().next().value;
    pumps.delete(i);
    drawPic(i, fast);
  } while (all && pumps.size);
}
/* hands */
const setK = (id, t) => {
  p = { ...p, [id]: xOf(kn(id), cl(t)) };
  sel = id;
  rows();
  again(1);
};
blue.addEventListener('input', e => {
  if (!C) return;
  const k = e.target.dataset && e.target.dataset.k;
  if (k) setK(k, e.target.value / 1000);
});
blue.addEventListener('focusin', e => {
  if (!C) return;
  const k = e.target.dataset && e.target.dataset.k;
  if (k && k !== sel) {
    sel = k;
    rows();
  }
});
blue.addEventListener('click', e => {
  if (!C) return;
  const t = s => e.target.closest(s);
  let b;
  if (C && C.made && (b = t('.ty'))) {
    e.preventDefault();
    if (b.firstElementChild) return;
    const id = b.parentNode.dataset.h;
    sel = id;
    typeIn(b, kn(id), p[id], x => {
      if (!C || !C.made) return;
      if (x != null) p = { ...p, [id]: x };
      rows();
      again();
    });
  } else if ((b = t('.pic'))) toStep(+b.dataset.i);
  else if ((b = t('.bx'))) {
    lawOn = lawOn === +b.dataset.l ? null : +b.dataset.l;
    lowHtml();
    rows();
    if (ph && lawOn != null) $('#low').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  } else if (t('#cl')) {
    lawOn = null;
    lowHtml();
    rows();
  } else if ((b = t('[data-s]'))) {
    sel = b.dataset.s;
    rows();
  } else if (t('#rs')) {
    p = begin(C);
    z = 1;
    if (C.made) forget();
    rows();
    again();
  }
});
let cd = 0;
const cf = e => {
  const r = $('#pl').getBoundingClientRect(),
    k = Math.min(r.width / 420, r.height / 158);
  return ((e.clientX - r.left - (r.width - 420 * k) / 2) / k - 80) / 326;
};
blue.addEventListener('pointerdown', e => {
  const s = e.target.closest('#pl');
  if (!s) return;
  cd = 1;
  blue.setPointerCapture(e.pointerId);
  setK(sel, cf(e));
});
blue.addEventListener('pointermove', e => {
  if (cd) setK(sel, cf(e));
});
for (const q of ['pointerup', 'pointercancel']) blue.addEventListener(q, () => (cd = 0));
blue.addEventListener('keydown', e => {
  if (e.target.id !== 'pl') return;
  const d = { ArrowRight: 0.02, ArrowUp: 0.02, ArrowLeft: -0.02, ArrowDown: -0.02 }[e.key];
  if (!d) return;
  e.preventDefault();
  e.stopPropagation();
  setK(sel, tOf(kn(sel), p[sel]) + d);
});
/* everything that Lean has checked, as pictures */
// small drawings of all that a statement is about: the lives that share it, each a way in
const faceOf = who => {
  const one = w => {
    const g = { trees: ['stand', pk, 1, '418 trees'], animals: ['carry', bk, 0, '371 animals'], birds: ['fly', dk, 5, '11,009 birds'] }[w];
    if (g) return `<a href="#law/${g[0]}" title="${g[3]}">${g[1](g[2])}</a>`;
    if (lawOf[w]) return `<a href="#life/${w}" title="${esc(fact[w].n)}">${im(w)}</a>`;
    if (/^(reach|made)\//.test(w)) return `<a href="#${w}"><span class="im"><canvas data-m="${w}"></canvas></span></a>`;
    // a law that joins two lives: the first two that it joins
    const e = EV.find(e => e[0].includes('>' + w.slice(5) + '.'));
    return ((e && String(e[0]).match(/[a-z]+\/[a-z]+/g)) || [])
      .filter(i => lawOf[i])
      .slice(0, 2)
      .map(i => `<a href="#join/${e[0]}" title="${esc(fact[i].n)}">${im(i)}</a>`)
      .join('');
  };
  return who.slice(0, 7).map(one).join('');
};
function proofsPage() {
  C = null;
  document.title = 'What is proved';
  provedPage({
    ink,
    blue,
    crumbs,
    face: faceOf,
    pics: () => setTimeout(startPics, 30),
    trees: (2 * (SP.length + AN.length + BD.length)).toLocaleString('en-US'),
  });
}
// a life whose steps all have a working drawing: one spread, two sheets
function spreadPage(id, c) {
  C = null;
  c.kd = kd(id);
  const a = fact[id],
    q = lawOf[id],
    nx = ORDER[(ORDER.indexOf(id) + 1) % ORDER.length];
  document.title = a.n;
  spread({
    ink,
    blue,
    C: c,
    start: begin(c),
    step: wholeOf(c, kd(id)),
    crumbs: crumbs(['The book', '#'], [q.n, '#law/' + q.id], [a.n]),
    next: ['Next page: ' + fact[nx].n, '#life/' + nx],
    name: a.n,
    latin: cap((HOMES[id]?.kind || '').split(/[,;]/)[0].replace(/ ≈$/, '')) + '.',
    tag: a.t,
    trick: trickOf(id).p,
    seen: a.s,
    src: `${esc(cap(a.b))}. ${a.u.map(href).join(', ')}`,
    gives: Object.entries(GIVE[id] || {}).map(([w, l]) => [w, l.length, '#join/' + l[0].id]),
    wrong: wrong(a.n),
    home: homeField(HOMES[id], WILD[id], href, BD),
    size: sizeOf,
    law: i => lawText(c, i),
    draw: (e, i, q, v, fast) => P && mini2(e, dive(c, i, v, q), 1, fast),
  });
}
const sizeOf = n => {
    const u = units.find(u => n >= u[0] * 0.999) || units[5];
    return +(n / u[0]).toPrecision(1) + ' ' + u[1];
  },
  wrong = t => `${REPO}/issues/new?template=wrong.yml&title=${encodeURIComponent(t + ': ')}&where=${encodeURIComponent(location.hash)}`,
  kinTo = (t, L) => `<p class="src">${esc(t)}: ${L.map(([a, c]) => `<a href="#${a}">${esc(c)}</a>`).join(', ')}</p>`;
// a page of a tree, an animal, a bird, or one that reaches wide, on the same two sheets
function widePage(o) {
  const c = C;
  C = null;
  document.title = o.name;
  c.among = o.among;
  spread({
    ink,
    blue,
    C: c,
    start: begin(c),
    gives: [],
    size: sizeOf,
    law: i => lawText(c, i),
    wrong: wrong(o.name),
    draw: (e, i, q, v, fast) => {
      const f = P && c.frame(i, q, v);
      if (f && P.has(f.k)) mini2(e, f, 1, fast);
    },
    ...o,
  });
}
function lifePage(id) {
  const q = lawOf[id],
    a = fact[id],
    k = ORDER.indexOf(id),
    nx = ORDER[(k + 1) % ORDER.length],
    G = GIVE[id] || {};
  document.title = a.n;
  const kin = q.L.filter(b => b.i !== id).slice(0, 4);
  workPage({
    crumb: [['The book', '#'], [q.n, '#law/' + q.id], [a.n]],
    next: ['Next page: ' + fact[nx].n, '#life/' + nx],
    left: `<p class="fg" id="lk"></p><h1>${esc(a.n)}</h1><p class="say">${esc(a.t)}</p>${homeField(HOMES[id], WILD[id], href, BD)}${LADDER}${story(trickOf(id).p, a.s)}<p class="sure">${esc(cap(a.b))}. ${a.u.map(href).join(', ')}</p>${kin.length ? `<div class="kn"><h3>The same trick</h3><div class="kin">${kin.map(b => thumb(b.i)).join('')}</div>${q.L.length > 1 ? `<a class="ln" href="#law/${q.id}">See all ${q.L.length} on one line</a>` : ''}</div>` : `<a class="ln" href="#law/${q.id}">See its law</a>`}`,
    foot: Object.keys(G).length
      ? `<div class="gv"><span>It can hand on</span>${Object.entries(G)
          .map(([w, l]) => `<a href="#join/${l[0].id}">${esc(w)} <i>${l.length}</i></a>`)
          .join('')}</div>`
      : '',
  });
}
const big = x =>
    x >= 0.95e12
      ? '10' +
        String(Math.round(Math.log10(x)))
          .split('')
          .map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])
          .join('')
      : x >= 0.95e9
        ? +(x / 1e9).toPrecision(2) + ' bn'
        : x >= 0.95e6
          ? +(x / 1e6).toPrecision(2) + ' m'
          : Math.round(x) >= 100
            ? (+x.toPrecision(2)).toLocaleString('en-US')
            : String(+x.toPrecision(2)),
  ratio = r => (!isFinite(r) || r === 0 ? '' : Math.abs(r - 1) < 0.02 ? 'same' : r > 1 ? '× ' + big(r) : '÷ ' + big(1 / r));
const tiny = (t, x) => (/^0(\.0+)?×/.test(t) && x ? numS(+x.toPrecision(2)) + t.replace(/^0(\.0+)?/, '') : t);
const units = [
  [1e3, 'km'],
  [1, 'm'],
  [1e-2, 'cm'],
  [1e-3, 'mm'],
  [1e-6, 'µm'],
  [1e-9, 'nm'],
];
function scale(w) {
  const e = document.querySelector('.sc');
  if (!e) return;
  if (!w || !isFinite(w)) {
    e.hidden = true;
    return;
  }
  e.hidden = false;
  const t = w * 0.3,
    e10 = 10 ** Math.floor(Math.log10(t)),
    m = t / e10,
    n = (m >= 5 ? 5 : m >= 2 ? 2 : 1) * e10,
    u = units.find(u => n >= u[0] * 0.999) || units[5];
  e.querySelector('i').style.width = ((n / w) * L.S).toFixed(1) + 'px';
  e.querySelector('span').textContent = +(n / u[0]).toPrecision(1) + ' ' + u[1];
}
// how much the giver moves the last number, from one end of its best handle to the other
const matters = (e, C) => {
  const h = C.k.find(q => q.id === weigh(C).h),
    who = nameOf(C.X.id);
  return !h || e.kind === 'never'
    ? 'No. With these two, it never works.'
    : e.kind === 'hardly'
      ? `Hardly. Whatever ${who} does, the last number stays almost the same.`
      : e.kind === 'switch'
        ? `Yes, like a switch. ${who}’s ${h.n} decides whether it works at all.`
        : `Yes. ${who}’s ${h.n}, pulled from end to end, makes the last number ${e.r > 1000 ? 'more than a thousand' : 'up to ' + +e.r.toPrecision(2)} times larger or smaller.`;
};
function joinPage(id) {
  const [A, b, B] = id.split('>'),
    br = byId[b.split('.')[0]],
    w = WORD[b.split('.')[0]],
    l = GIVE[A][w];
  document.title = C.head || 'Joined';
  const at = l.findIndex(e => e.id === id),
    oth = [...l.slice(at + 1), ...l.slice(0, at)].slice(0, ph ? 4 : 8);
  if (view.v === 'spread') {
    const c = C,
      many = [...l.slice(at + 1), ...l.slice(0, at)].slice(0, 6);
    C = null;
    return joined({
      ink,
      blue,
      C: c,
      A,
      to: view.to,
      a: fact[A].n,
      b: fact[B].n,
      what: w,
      head: c.head,
      say: c.say,
      matters: matters(l[at], c),
      crumbs: crumbs(['The book', '#'], [fact[A].n, '#life/' + A], [w]),
      next: ['Page of ' + nameOf(B), '#life/' + B],
      wrong: wrong(c.head || 'Joined'),
      others: many.length
        ? `<div class="oth"><h3>${esc(cap(w))} could also go to</h3><div>${many.map(e => `<a class="th" href="#join/${e.id}">${im(e.t)}<b>${esc(nameOf(e.t))}</b></a>`).join('')}</div></div>`
        : '<div></div>',
      size: sizeOf,
      law: i => lawText(c, i),
      draw: (e, i, q, v, fast) => {
        if (!P) return;
        const a = c.at(i, v, q);
        a.c.stopAt = null;
        const f = dive(a.c, a.i, a.v, a.p);
        if (P.has(f.k)) mini2(e, f, 1, fast);
      },
    });
  }
  workPage({
    crumb: [['The book', '#'], [fact[A].n, '#life/' + A], [w]],
    next: ['Page of ' + nameOf(B), '#life/' + B],
    left: `<p class="jl" id="jl0"></p><p class="jl" id="jl1"></p><h1>${esc(C.head || '')}</h1><p class="say">${esc(C.say || '')} Calculated, not built ≈.</p>`,
    foot: oth.length
      ? `<div class="oth"><span>${esc(cap(w))} could also go to</span>${oth.map(e => `<a class="th" href="#join/${e.id}">${im(e.t, 1)}<b>${esc(nameOf(e.t))}</b></a>`).join('')}</div>`
      : '',
  });
}
/* going places */
function go() {
  const h = decodeURIComponent(location.hash.slice(1)),
    [v, ...r] = h.split('/'),
    id = r.join('/'),
    was = view.v;
  let own;
  z = 1;
  fade = null;
  hov = null;
  if (v === 'tree' && byTree[id]) view = { v: 'life', id: 'tree/' + id, tree: byTree[id] };
  else if (v === 'animal' && byAn[id]) view = { v: 'life', id: 'animal/' + id, one: byAn[id] };
  else if (v === 'bird' && byBird[id]) view = { v: 'life', id: 'bird/' + id, bird: byBird[id] };
  else if ((v === 'reach' && byReach[id]) || h === 'law/span') view = { v: 'life', id: h, reach: byReach[id] || REACH[0] };
  else if (v === 'made' && (own = readCode(id))) view = { v: 'life', id: h, made: own.m, own };
  else if (v === 'made') view = { v: 'book', start: 1 };
  else if (v === 'proofs') view = { v: 'proofs' };
  else if (v === 'bigger') view = { v: 'law', id: v, big: 1, built: /^made/.test(id), pick: id.slice(5), q: { cloud: 1 } };
  else if (v === 'law' && LAWS.some(q => q.id === id)) view = { v, q: LAWS.find(q => q.id === id) };
  else if (v === 'life' && lawOf[id]) view = { v, id };
  else if (v === 'join' && EV.some(e => e[0] === id)) view = { v, id };
  else view = { v: 'book' };
  if (view.v === 'life' && innerWidth >= 820) {
    const c = view.reach
      ? reachChain(view.reach)
      : view.bird
        ? birdChain(view.bird)
        : view.one
          ? boneChain(view.one)
          : view.tree
            ? treeChain(view.tree)
            : view.made
              ? madeChain(view.made)
              : lawOf[view.id] && lone(view.id);
    if (c && planned(c)) view.v = 'spread';
  }
  if (view.v === 'join' && innerWidth >= 820 && joinable(open(view.id))) view.v = 'spread';
  document.body.dataset.v = view.v;
  C = null;
  lay();
  const home = view.v === 'spread' ? 0.5 : view.v === 'book' ? (ph ? 0.52 : 0.5) : view.v === 'proofs' ? (ph ? 0.5 : 0.38) : L.home;
  document.documentElement.style.setProperty('--seam', home * 100 + '%');
  if (was !== view.v || !go.n) {
    seam = still ? home : view.v === 'book' ? home : cl(home + (ph ? 0.3 : 0.32));
    if (!go.n) seam = home;
  }
  seamT = home;
  go.n = 1;
  if (view.start) startPage();
  else if (view.v === 'book') book();
  else if (view.v === 'proofs') proofsPage();
  else if (view.big) {
    biggerPage();
    seamT = cloud.at;
    if (still) seam = seamT;
  } else if (view.v === 'law' && (view.q.trees || view.q.bones || view.q.birds)) {
    cloudPage(view.q.trees ? TREES : view.q.bones ? BONES : BIRDS);
    seamT = cloud.at;
    if (still) seam = seamT;
  } else if (view.made) {
    C = madeChain(view.made);
    for (const k of C.k) widen(k, view.own.p[k.id]);
    p = { ...view.own.p };
    step = 3;
    madePage(view.made);
  } else if (view.reach) {
    C = reachChain(view.reach);
    p = begin(C);
    step = 3;
    reachPage(view.reach);
  } else if (view.bird) {
    C = birdChain(view.bird);
    p = begin(C);
    step = 0;
    birdPage(view.bird);
  } else if (view.one) {
    C = boneChain(view.one);
    p = begin(C);
    step = 0;
    bonePage(view.one);
  } else if (view.tree) {
    C = treeChain(view.tree);
    p = begin(C);
    step = 3;
    treePage(view.tree);
  } else if (view.v === 'law') {
    lawPage(view.q);
    seamT = lawPage.at;
    if (still) seam = seamT;
  } else if ((view.v === 'life' || view.v === 'spread') && !/>/.test(view.id)) {
    const c = lone(view.id);
    if (planned(c) && !ph) spreadPage(view.id, c);
    else {
      C = c;
      C.kd = kd(view.id);
      p = begin(C);
      step = wholeOf(C, C.kd);
      lifePage(view.id);
    }
  } else {
    C = open(view.id);
    p = begin(C);
    const wn = wholeOf(lone(C.Bid), kd(C.Bid)),
      t = C.segs.findIndex(s => s.part === 1 && s.j === wn);
    step = [C.cut, t >= 0 ? t : C.d.length - 1];
    view.to = t >= 0 ? t : C.d.length - 1;
    joinPage(view.id);
  }
  blue.scrollTop = ink.scrollTop = 0;
  scrollTo(0, 0);
  cut();
  again();
}
function toStep(i) {
  if (!C || i < 0 || i >= C.d.length) return;
  if (C.j) {
    step = i <= C.cut ? [i, step[1]] : [step[0], i];
    rows();
    again();
    return;
  }
  if (i === step) return;
  const up = i > step;
  step = i;
  cur = 1 - cur;
  fade = still ? null : { t0: performance.now(), up };
  rows();
  again();
}
const turn = t => {
  const q = C.j ? kn(sel) : knobOf(C, step);
  setK(q.id, t);
};
document.addEventListener('input', e => {
  if (e.target.id === 'zb') grow(trio.top() ** (e.target.value / 1000), 1);
  if (e.target.id === 'zc') {
    trio.t = e.target.value / 1000;
    grow(trio.z, 1);
  }
  if (e.target.id === 'zr') {
    z = 10 ** ((e.target.value / 1000) * 3);
    if (z < 1.02) z = 1;
    rows();
    again(1);
  }
});
for (const l of [ink, blue])
  for (const [ev, on] of [
    ['pointerover', 1],
    ['pointerout', 0],
    ['focusin', 1],
    ['focusout', 0],
  ])
    l.addEventListener(ev, e => {
      const a = e.target.closest && e.target.closest('[data-l]');
      if (view.v !== 'book' || !a) return;
      document.body.classList.toggle('pick', !!on);
      document.querySelectorAll('[data-l]').forEach(x => x.classList.toggle('lit', !!on && x.dataset.l === a.dataset.l));
    });
/* the edge between drawing and plan, and the thing itself */
let g = null;
const near = e => {
  if (view.v === 'book' || view.v === 'proofs') return 0;
  const at = seam * (L.ax ? H : W);
  return Math.abs((L.ax ? e.clientY : e.clientX) - at) < 16;
};
const inside = e => C && !C.j && Math.hypot(e.clientX - L.cx, e.clientY - L.cy) < L.S * 0.5;
addEventListener('pointerdown', e => {
  if (e.button || e.target.closest('a,button:not(#seam),input,label,#low,pre')) return;
  const s = e.target === knob || (near(e) && !(L.ax && e.target.closest('.ws')));
  const mk = view.big && trio.at.findIndex(a => Math.hypot(a[0] - e.clientX, a[1] - e.clientY) < (e.pointerType === 'mouse' ? 16 : 26));
  if (view.big && mk >= 0) g = { b: mk, o: trio.at[mk][0] - e.clientX, y: e.clientY, c: trio.c[mk] };
  else if (s) g = { s: 1, o: seam * (L.ax ? H : W) - (L.ax ? e.clientY : e.clientX) };
  else if (inside(e)) {
    const q = knobOf(C, step);
    g = { x: e.clientX, y: e.clientY, t: tOf(q, p[q.id]), m: 0 };
  } else return;
  g.id = e.pointerId;
  if (s || !L.ax) e.preventDefault();
});
addEventListener('pointermove', e => {
  if (!g) {
    document.body.style.cursor = e.pointerType !== 'mouse' ? '' : near(e) ? (L.ax ? 'ns-resize' : 'ew-resize') : inside(e) ? 'pointer' : '';
    return;
  }
  if (e.pointerId !== g.id) return;
  if (g.b != null) {
    g.m = 1;
    pull(g.b, e.clientX + g.o, e.clientY - g.y, g.c);
  } else if (g.s) {
    const [a, b] = lim();
    seam = seamT = cl(((L.ax ? e.clientY : e.clientX) + g.o) / (L.ax ? H : W), a, b);
    cut();
    dirty = true;
  } else {
    const dx = e.clientX - g.x;
    if (Math.abs(dx) > 6 || g.m) {
      g.m = 1;
      turn(g.t + dx / (L.S * 1.1));
    }
  }
});
addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.ways button');
  if (!b) return;
  trio.way[+b.dataset.j] = b.dataset.w;
  trio.t = 1;
  grow(trio.z < 1.05 ? 3 : trio.z);
});
addEventListener('pointerup', e => {
  if (!g) return;
  if (g.b == null && !g.s && !g.m && Math.hypot(e.clientX - g.x, e.clientY - g.y) < 7) toStep((step + 1) % C.d.length);
  g = null;
});
addEventListener('pointercancel', () => (g = null));
knob.addEventListener('keydown', e => {
  const d = { ArrowLeft: -0.05, ArrowUp: -0.05, ArrowRight: 0.05, ArrowDown: 0.05 }[e.key];
  if (d) {
    e.preventDefault();
    e.stopPropagation();
    seamT = cl(seamT + d);
  }
});
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' && e.key !== 'Escape') return;
  if (e.key === 'Escape' && C && lawOn != null) {
    lawOn = null;
    lowHtml();
    rows();
  } else if (e.key === 'Escape')
    location.hash =
      view.v === 'join'
        ? 'life/' + view.id.split('>')[0]
        : view.big
          ? ''
          : view.made
            ? 'bigger/made'
            : view.reach
              ? ''
              : view.bird
                ? 'law/fly'
                : view.one
                  ? 'law/carry'
                  : view.tree
                    ? 'law/stand'
                    : view.v === 'life'
                      ? 'law/' + lawOf[view.id].id
                      : '';
  else if (view.v === 'life') {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      toStep(step - 1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      toStep(step + 1);
    } else if (view.reach && /^Arrow[LR]/.test(e.key)) location.hash = 'reach/' + REACH[(REACH.indexOf(view.reach) + 1) % REACH.length].id;
    else if (view.made && /^Arrow[LR]/.test(e.key))
      location.hash = 'made/' + MADE[(MADE.indexOf(view.made) + (e.key === 'ArrowRight' ? 1 : -1) + MADE.length) % MADE.length].id;
    else if (view.bird && /^Arrow[LR]/.test(e.key))
      location.hash = 'bird/' + BD[(view.bird.i + (e.key === 'ArrowRight' ? 1 : -1) + BD.length) % BD.length].id;
    else if (view.one && /^Arrow[LR]/.test(e.key))
      location.hash = 'animal/' + AN[(view.one.i + (e.key === 'ArrowRight' ? 1 : -1) + AN.length) % AN.length].id;
    else if (view.tree && /^Arrow[LR]/.test(e.key))
      location.hash = 'tree/' + SP[(view.tree.i + (e.key === 'ArrowRight' ? 1 : -1) + SP.length) % SP.length].id;
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const k = ORDER.indexOf(view.id) + (e.key === 'ArrowRight' ? 1 : -1);
      location.hash = 'life/' + ORDER[(k + ORDER.length) % ORDER.length];
    }
  }
});
let wt = 0;
cv.addEventListener(
  'wheel',
  e => {
    if (!C || C.j || !inside(e) || Math.abs(e.deltaY) < 4) return;
    e.preventDefault();
    const n = performance.now();
    if (n < wt) return;
    wt = n + 420;
    toStep(step + (e.deltaY < 0 ? -1 : 1));
  },
  { passive: false },
);
addEventListener('hashchange', go);
addEventListener('resize', () => {
  const s = step,
    pp = p,
    zz = z;
  lay();
  go();
  if (C) {
    step = s;
    p = pp;
    z = zz;
    rows();
    again();
  }
});
/* one law, thousands of plants or animals: every dot is one that was measured */
const cell = (c, j, pl) =>
    `<span class="im ${c}" style="background-position:${(j % 5) * 25}% ${(((Math.floor(j / 5) + (pl ? 2 : 0)) / 3) * 100).toFixed(3)}%"></span>`,
  pk = (j, pl) => cell('pk', j, pl),
  bk = (j, pl) => cell('bk', j, pl),
  dk = (j, pl) => cell('dk', j, pl),
  ti = (s, pl) =>
    `<span class="im tr${pl ? ' p' : ''}" style="background-position:${((s.i % 21) * 5).toFixed(3)}% ${((Math.floor(s.i / 21) / 19) * 100).toFixed(3)}%"></span>`,
  bi = (s, pl) =>
    `<span class="im an${pl ? ' p' : ''}" style="background-position:${((s.i % 21) * 5).toFixed(3)}% ${((Math.floor(s.i / 21) / 17) * 100).toFixed(3)}%"></span>`;
const pct = f => (f >= 1 ? `${Math.round(f * 100)}% of its limit` : `${+(f * 100).toPrecision(2)}% of its limit`);
const TREES = {
  id: 'stand',
  h: 'Stand tall',
  pre: 'tree/',
  P: PT,
  S: SP,
  pick: PICK,
  cell: pk,
  xr: [5e-5, 3.2],
  yr: [0.003, 90],
  fit: x => LIM(x),
  full: () => LIM(1),
  lines: [
    [1, 'cv'],
    [0.5, 'hf'],
  ],
  top: 90,
  a0: 0.0007,
  a1: 0.05,
  t0: 'Above this line, a trunk falls under its own weight',
  tp: 'Above this, a trunk falls',
  t1: 'Too tall for its trunk',
  sub: () =>
    `${STAT.n.toLocaleString('en-US')} plants, ${SP.length} kinds, one law. ${ph ? 'Touch a dot.' : 'Each dot was measured by someone. Touch one to see it.'}`,
  find: 'Find a tree',
  eg: 'oak, pine, Shorea',
  ax: 'Across: trunk width. Up: height.',
  foot: 'Dashed: half the limit. Grown trees gather there.',
  pl: s => len(s.H),
  of: s => [s.D, s.H],
  live: (s, x, y) => plant(s, x, y),
  say: (s, x, y) => [len(y) + ' tall', 'trunk ' + len(x) + ' wide', pct(y / LIM(x))],
  one: k => `${k} measured. Press Enter for its page.`,
  big: s => s.H,
  unit: 'plants',
  ring: null,
  z: 2,
};
const BONES = {
  id: 'carry',
  h: 'Carry weight',
  pre: 'animal/',
  P: BT,
  S: AN,
  pick: BPICK,
  cell: bk,
  xr: [0.028, 1.3e5],
  yr: [0.0011, 0.62],
  fit: x => rule(x),
  lines: [[1, 'cv']],
  a0: 0.06,
  a1: 900,
  top: 0.62,
  t0: 'The bone that this much weight asks for',
  tp: 'The bone its weight asks for',
  t1: 'Rings: dinosaurs, weighed by this line ≈',
  sub: () =>
    `${NL} living animals and ${ND} dinosaurs, one law. ${ph ? 'Touch a dot.' : 'The width of its thigh bone tells what an animal weighs. Touch one to see it.'}`,
  find: 'Find an animal',
  eg: 'fox, turtle, rex',
  ax: 'Across: weight. Up: thigh bone width.',
  foot: 'A dot was weighed. A ring is a dinosaur, weighed by its bones ≈.',
  pl: s => kg(s.M) + (s.dn ? ' ≈' : ''),
  of: s => [s.M, s.D],
  live: s => bone1(s),
  say: (s, x, y) => [
    'bone ' + wid(y) + ' wide',
    (s.dn ? 'weighed ' : 'weighs ') + kg(x) + (s.dn ? ' ≈' : ''),
    `standing takes ${+(s.f * 100).toPrecision(2)}% of its strength ≈`,
  ],
  one: () => 'Press Enter for its page.',
  first: 2,
  big: s => s.M,
  unit: 'animals',
  ring: i => AN[i].dn,
  z: 5,
};
const BIRDS = {
  id: 'fly',
  h: 'Stay up',
  pre: 'bird/',
  P: BPT,
  S: BD,
  pick: DPICK,
  cell: dk,
  first: 4,
  xr: [0.0012, 170],
  yr: [0.00055, 2.4],
  top: 2.2,
  fit: x => need(x),
  lines: [
    [1, 'cv'],
    [2.25, 'hf'],
    [9, 'hf'],
    [25, 'hf'],
  ],
  tags: [
    [1, '15 m/s'],
    [2.25, '10'],
    [9, '5'],
    [25, '3 m/s'],
  ],
  a0: 0.034,
  a1: 5.2,
  off: x => (ph ? 8 : 10),
  t0: 'Below this line, no bird flies',
  tp: 'Below: no bird flies',
  t1: 'Too heavy for its wings',
  sub: () =>
    `${BD.length.toLocaleString('en-US')} kinds of bird, one law: how fast must it go to stay up? ${ph ? 'Touch a dot.' : 'Touch one to see it.'}`,
  find: 'Find a bird',
  eg: 'owl, penguin, swift',
  ax: 'Across: weight. Up: wing area.',
  foot: 'Dashed: the slowest speed that holds it up ≈. A ring cannot fly.',
  pl: s => ms(s.v) + ' ≈',
  of: s => [s.M, s.S],
  live: s => stand(s),
  say: (s, x, y) => ['weighs ' + bkg(s.M), 'wings ' + m2(s.S) + ' ≈', s.no ? 'it cannot fly' : 'must do ' + ms(s.v) + ' ≈'],
  one: () => 'Press Enter for its page.',
  big: s => s.M,
  unit: 'birds',
  ring: i => BD[i].no,
  z: 2,
};
// small pictures made on the spot, one at a time: no store of drawings, so there can be any number
const made = new Map();
function thumbs() {
  const L = [...document.querySelectorAll('.lt:not([data-ok])')];
  if (!L.length || !P) return;
  const e = L[0],
    id = e.dataset.b;
  let u = made.get(id);
  if (!u) {
    try {
      const mini = getMini(),
        f = stand(byBird[id], { air: 1, zoom: 1.18 });
      mini.p.shoot(0, f.k, f.s, 300);
      mini.p.S[0].A = [1, 1, 0, 0];
      mini.p.S[0].R = [75, 75, 75, 0];
      mini.p.S[1].A[0] = 0;
      mini.p.print({ w: 150, h: 150, dpr: 2, only: 1, solo: 1 });
      u = mini.c.toDataURL('image/webp', 0.85);
      made.set(id, u);
    } catch (x) {
      return;
    }
  }
  e.dataset.ok = 1;
  e.style.backgroundImage = `url(${u})`;
  setTimeout(thumbs, 16);
}
let cloud = null;
const grid = (xr, yr, pad) => {
  const w = W - pad.l - pad.r,
    h = H - pad.t - pad.b,
    l = Math.log10;
  return [x => pad.l + (w * (l(x) - l(xr[0]))) / (l(xr[1]) - l(xr[0])), y => pad.t + h * (1 - (l(y) - l(yr[0])) / (l(yr[1]) - l(yr[0])))];
};
function cloudPage(A) {
  C = null;
  document.title = A.h;
  const nx = LAWS[(LAWS.findIndex(q => q.id === A.id) + 1) % LAWS.length],
    pad = ph ? { l: 20, r: 20, t: H * 0.17, b: H * 0.3 } : { l: W * 0.055, r: W * 0.045, t: H * 0.1, b: H * 0.2 },
    [sx, sy] = grid(A.xr, A.yr, pad),
    T = A.P,
    n = T.length / 3,
    px = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    px[i * 2] = sx(T[i * 3]);
    px[i * 2 + 1] = Math.min(sy(T[i * 3 + 1]), H - pad.b);
  }
  const xa = A.xr[0],
    xb = (() => {
      let a = xa,
        b = A.xr[1];
      if (A.fit(b) <= A.top) return b;
      for (let k = 0; k < 60; k++) {
        const m = Math.sqrt(a * b);
        A.fit(m) > A.top ? (b = m) : (a = m);
      }
      return a;
    })(),
    cutx = (f, y) => {
      let a = A.xr[0],
        b = A.xr[1];
      if (f * A.fit(a) >= y) return a;
      if (f * A.fit(b) <= y) return b;
      for (let k = 0; k < 60; k++) {
        const m = Math.sqrt(a * b);
        f * A.fit(m) > y ? (b = m) : (a = m);
      }
      return a;
    },
    ln = f => {
      const p = cutx(f, A.yr[0]),
        q = cutx(f, A.top);
      return `M${sx(p).toFixed(1)} ${sy(f * A.fit(p)).toFixed(1)}L${sx(q).toFixed(1)} ${sy(f * A.fit(q)).toFixed(1)}`;
    },
    ang = (Math.atan2(sy(A.fit(xb)) - sy(A.fit(xa)), sx(xb) - sx(xa)) * 180) / Math.PI,
    s = ph ? 66 : Math.min(118, H * 0.135),
    hb = ph ? 30 : 40;
  // the ones that are drawn stand under the cloud, in order of size, each tied to its own dot
  const N = A.pick
    .map((q, j) => ({ ...q, j, x: sx(A.of(q.s)[0]), y: sy(A.of(q.s)[1]) }))
    .filter((q, j) => !ph || (q.w && (A === TREES || j < 6)))
    .sort((a, b) => a.x - b.x);
  N.forEach((q, k) => {
    q.px = ph ? W * (0.12 + 0.76 * (N.length > 1 ? k / (N.length - 1) : 0)) : 0;
  });
  const at = 0.6;
  if (!ph) {
    const cut = 0.6 * W,
      G = [N.filter(q => q.x + s * 0.6 < cut), N.filter(q => q.x + s * 0.6 >= cut)];
    while (G[1].length > 5) G[0].push(G[1].shift());
    G.forEach((A, g) => {
      const a = (g ? cut : W * 0.15) + s * 0.72,
        b = (g ? W - 24 : cut) - s * 0.72;
      A.forEach(q => (q.px = cl(q.x + s * 0.9, a, b)));
      const gap = Math.min(s * 1.42, (b - a) / Math.max(1, A.length - 1));
      for (let k = 0; k < 900; k++)
        A.forEach((q, i) => {
          const m = A[i + 1];
          if (m) {
            const o = gap - (m.px - q.px);
            if (o > 0) {
              q.px -= o * 0.5;
              m.px += o * 0.5;
            }
          }
          q.px = cl(q.px, a, b);
        });
    });
  }
  N.forEach((q, i) => {
    const d = [N[i - 1], N[i + 1]].filter(Boolean).map(m => Math.abs(m.px - q.px));
    q.wd = Math.min(ph ? 74 : 158, ...d) - 5;
  });
  const low = x => {
    let m = 0;
    for (let i = 0; i < n; i++) if (Math.abs(px[i * 2] - x) < s * 0.62 && px[i * 2 + 1] > m) m = px[i * 2 + 1];
    return Math.max(
      m,
      sy(A.fit(cl(10 ** (Math.log10(A.xr[0]) + ((x - pad.l) / (W - pad.l - pad.r)) * Math.log10(A.xr[1] / A.xr[0])), xa, xb))),
    );
  };
  N.forEach(q => {
    q.py = ph
      ? H * 0.665
      : cl(low(q.px) + s * 0.5 + 14, pad.t + s, H - pad.b * 0.86 - s * 0.5 - hb + (q.px > W * 0.5 ? -10 : W < 1250 ? -16 : 16));
  });
  const tie = q =>
      `<path class="tie" d="M${q.x.toFixed(1)} ${q.y.toFixed(1)}L${q.px.toFixed(1)} ${(q.py - s * 0.46).toFixed(1)}"/><circle ${A.ring && A.ring(q.s.i) ? 'class="cal"' : ''} cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="4.5"/>`,
    lab = (x, t) =>
      `<g transform="translate(${sx(x).toFixed(1)} ${(sy(A.fit(x)) - (A.off ? A.off(x) : A === TREES ? 12 : ph ? 26 : x === A.a1 ? 74 : 40)).toFixed(1)}) rotate(${ang.toFixed(2)})"><text>${t}</text></g>`;
  const svg = pl =>
    `<svg class="plot" width="${W}" height="${H}" aria-hidden="true">${A.lines.map(([f, c]) => `<path class="${c}" d="${ln(f)}"/>`).join('')}${pl ? (ph ? '' : lab(A.a1, A.t1)) : lab(A.a0, ph ? A.tp : A.t0)}${(
      A.tags || []
    )
      .map(([f, t]) => {
        const x = cutx(f, A.top);
        return `<text class="sp" x="${(sx(x) + (ph ? 2 : 6)).toFixed(1)}" y="${(sy(f * A.fit(x)) - 8).toFixed(1)}">${t}</text>`;
      })
      .join('')}${N.map(tie).join('')}</svg>`;
  const pics = pl =>
    N.map(
      q =>
        `<a class="pt tp" href="#${A.pre}${q.s.id}" style="left:${(q.px - s / 2).toFixed(1)}px;top:${(q.py - s / 2).toFixed(1)}px;width:${s.toFixed(1)}px">${A.cell(q.j, pl)}<b style="width:${q.wd.toFixed(0)}px;margin:-2px 0 0 ${((s - q.wd) / 2).toFixed(1)}px">${esc(q.s.c)}${ph ? '' : pl ? `<i>${esc(A.pl(q.s))}</i>` : q.w ? `<i>${esc(q.w)}</i>` : ''}</b></a>`,
    ).join('');
  document.documentElement.style.setProperty('--lx', at * 100 + '%');
  const dots = `<canvas class="dots"></canvas>`,
    cap = `<div class="hv" aria-live="polite"></div>`;
  ink.innerHTML =
    crumbs(['The book', '#'], [A.h]) +
    dots +
    svg(0) +
    pics(0) +
    (ph ? '' : cap) +
    `<div class="lw-l"><h1>${A.h}</h1><p>${A.sub()}</p></div>`;
  blue.innerHTML =
    `<nav class="crumb r">${ph ? '' : '<a href="#bigger">When it gets bigger</a><i>/</i>'}<a href="#law/${nx.id}">Next law: ${esc(nx.n)}</a></nav>` +
    dots +
    svg(1) +
    pics(1) +
    (ph ? cap : '') +
    `<div class="lw-r sd"><label class="fd">${A.find} <input id="fd" type="search" list="fl" autocomplete="off" spellcheck="false" placeholder="${A.eg}"><datalist id="fl">${(A.S.length > 999 ? [] : A.S).map(s => `<option value="${esc(s.c)}">${s.c !== s.n ? esc(s.n) : ''}</option>`).join('')}</datalist></label><p class="eq">${A.ax}</p><p class="sm" id="fm">${A.foot}</p></div>`;
  const rr = ph ? W * 0.19 : Math.min(W * 0.115, H * 0.205);
  cloud = {
    A,
    at,
    px,
    n,
    sx,
    sy,
    r: rr,
    cx: ph ? W * 0.25 : 32 + rr,
    cy: ph ? H * 0.165 + rr : H * 0.115 + rr,
    kind: i => T[i * 3 + 2],
    ring: A.ring,
    z: A.z,
  };
  paint();
  const t = A.pick[A.first || 0].s;
  touchDot(-1, t, ...A.of(t));
}
function paint(set) {
  const D = cloud;
  for (const [l, a, b] of [
    [ink, '46,31,21', '190,58,20'],
    [blue, '225,236,255', '255,214,102'],
  ]) {
    const c = l.querySelector('.dots');
    if (!c) return;
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    const g = c.getContext('2d');
    g.scale(dpr, dpr);
    const big = D.z > 3,
      z = ph ? (big ? 3.4 : 1.5) : D.z;
    g.fillStyle = `rgba(${a},${set ? 0.13 : big ? 0.72 : 0.34})`;
    g.strokeStyle = `rgba(${a},${set ? 0.2 : 0.9})`;
    g.lineWidth = 1.3;
    const dot = (i, q) => {
      g.beginPath();
      g.arc(D.px[i * 2], D.px[i * 2 + 1], q, 0, 7);
      D.ring && D.ring(i) ? g.stroke() : g.fill();
    };
    for (let i = 0; i < D.n; i++)
      if (big) dot(i, z / 2 + 0.6);
      else if (D.ring && D.ring(i)) {
        g.strokeStyle = `rgba(${a},${set ? 0.25 : 1})`;
        dot(i, ph ? 2.4 : 3.4);
      } else g.fillRect(D.px[i * 2] - z / 2, D.px[i * 2 + 1] - z / 2, z, z);
    if (set) {
      g.fillStyle = g.strokeStyle = `rgb(${b})`;
      g.lineWidth = 2.4;
      for (let i = 0; i < D.n; i++) if (set.has(D.kind(i))) dot(i, big ? 4 : ph ? 2 : 2.6);
    }
  }
}
const mark = (x, y) =>
  document.querySelectorAll('.plot').forEach(e => {
    let g = e.querySelector('.now');
    if (!g) {
      g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'now');
      e.append(g);
    }
    g.innerHTML = x == null ? '' : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9"/>`;
  });
function touchDot(i, s, a, b) {
  const D = cloud,
    A = D.A;
  hov = { s, i, go: A.pre + s.id, f: [A.live(s, a, b)], at: [[D.cx, D.cy, D.r]] };
  document.querySelectorAll('.hv').forEach(e => {
    e.style.left = ph ? '18px' : D.cx + D.r + 16 + 'px';
    e.style.top = (ph ? H * 0.775 : D.cy - 84) + 'px';
    e.innerHTML = `<a href="#${A.pre}${s.id}">${esc(s.c)}</a>${A.say(s, a, b)
      .map(t => `<span>${esc(t)}</span>`)
      .join('')}`;
  });
  mark(D.sx(a), D.sy(b));
  again();
}
const nearDot = e => {
    const D = cloud;
    let b = -1,
      m = (e.pointerType === 'mouse' ? 13 : 24) ** 2;
    for (let i = 0; i < D.n; i++) {
      const a = (D.px[i * 2] - e.clientX) ** 2 + (D.px[i * 2 + 1] - e.clientY) ** 2;
      if (a < m) {
        m = a;
        b = i;
      }
    }
    return b;
  },
  onDot = i => {
    const D = cloud;
    if (D.on) return D.on(i);
    touchDot(i, D.A.S[D.A.P[i * 3 + 2]], D.A.P[i * 3], D.A.P[i * 3 + 1]);
  };
const free = e =>
  view.v === 'law' &&
  (view.big || view.q.trees || view.q.bones || view.q.birds) &&
  !g &&
  !(e.target.closest && e.target.closest('a,input,label,#seam'));
addEventListener('pointermove', e => {
  if (!free(e) || near(e) || (e.pointerType !== 'mouse' && !e.buttons)) return;
  if (square(e)) return;
  const i = nearDot(e);
  document.body.style.cursor = i >= 0 ? 'pointer' : '';
  if (i >= 0 && (!hov || hov.i !== i)) onDot(i);
});
addEventListener('click', e => {
  if (!free(e) || near(e) || e.target.closest('.ways')) return;
  if (square(e, 1)) return;
  const i = nearDot(e);
  if (i < 0) return;
  if (cloud.pick) return cloud.pick(i);
  if (hov && hov.i === i && hov.go && matchMedia('(hover:hover)').matches) location.hash = hov.go;
  else onDot(i);
});
const find = t => {
  t = t.trim().toLowerCase();
  return t.length < 2 ? [] : cloud.A.S.filter(s => s.c.toLowerCase().includes(t) || s.n.toLowerCase().includes(t));
};
document.addEventListener('input', e => {
  if (e.target.id !== 'fd') return;
  const A = cloud.A,
    t = e.target.value.trim(),
    l = find(t);
  if (A.S.length > 999)
    $('#fl').innerHTML = l
      .slice(0, 25)
      .map(s => `<option value="${esc(s.c)}">${s.c !== s.n ? esc(s.n) : ''}</option>`)
      .join('');
  const x = l.find(s => s.c.toLowerCase() === t.toLowerCase());
  const L = x ? [x] : l;
  paint(L.length ? new Set(L.map(s => s.i)) : null);
  if (L.length) {
    const s = L.reduce((a, b) => (A.big(b) > A.big(a) ? b : a));
    touchDot(-1, s, ...A.of(s));
  }
  $('#fm').textContent = !t
    ? A.foot
    : !L.length
      ? 'None of these was measured.'
      : L.length === 1
        ? A.one(L[0].k)
        : A === TREES
          ? `${L.length} kinds, ${L.reduce((a, b) => a + b.k, 0).toLocaleString('en-US')} plants.`
          : `${L.length.toLocaleString('en-US')} ${A.unit}.`;
});
document.addEventListener('keydown', e => {
  if (e.target.id === 'fd' && e.key === 'Enter' && hov && find(e.target.value).length) location.hash = hov.go;
});
/* one question for all of them: what happens when it gets bigger? */
let trio = null;
const mini2 = (e, f, pen, fast) => {
  const w = e.clientWidth,
    d = Math.min(2, Math.max(1.4, devicePixelRatio || 1)),
    m = getMini();
  if (w < 8) return;
  m.f = f || m.f;
  if (f) m.p.shoot(0, m.f.k, m.f.s, Math.round(w * d * (fast ? 0.8 : 1.25)));
  m.p.S[0].A[0] = m.p.S[0].A[1] = 1;
  m.p.S[0].R = [w / 2, w / 2, w / 2, 0];
  m.p.S[1].A[0] = 0;
  m.p.print({ w, h: w, dpr: d, only: pen, solo: 1 });
  e.width = m.c.width;
  e.height = m.c.height;
  e.getContext('2d').drawImage(m.c, 0, 0);
};
const zText = z => (z < 1.05 ? 'as they are' : (z < 9.95 ? +z.toFixed(1) : Math.round(z).toLocaleString('en-US')) + ' times bigger');
function biggerPage() {
  C = null;
  const built = view.built,
    list = built ? builtOf(mine()) : GROUPS,
    h = built ? 'Can we build it bigger?' : 'What happens when it gets bigger?';
  document.title = h;
  const pad = ph
      ? { l: 12, r: 8, t: H * 0.182, b: H * 0.533 }
      : { l: W * 0.035, r: W * 0.025, t: H * 0.125, b: Math.max(H * 0.242, built ? 252 : 204) },
    // three places side by side, on one scale: a step to the right is the same growth everywhere
    span = [
      [0.009, 62],
      [0.026, 2.3],
      [0.011, 0.62],
    ],
    gap = ph ? 0.2 : 0.3,
    dec = span.map(([a, b]) => Math.log10(b / a)),
    one = (W - pad.l - pad.r) / (dec[0] + dec[1] + dec[2] + 2 * gap),
    left = [0, 1, 2].map(j => pad.l + one * (dec.slice(0, j).reduce((a, b) => a + b, 0) + gap * j)),
    sx = (j, x) => left[j] + one * Math.log10(x / span[j][0]),
    [, sy] = grid([1, 10], [8e-6, 6], pad),
    floor = H - pad.b,
    at = ph ? 0.82 : (left[1] - (gap * one) / 2) / W,
    n = GROUPS.reduce((a, g) => a + g.X.length, 0),
    px = new Float32Array((n + WALKERS.length) * 2),
    from = [],
    put = (k, j, x, u) => {
      px[k * 2] = sx(j, x);
      px[k * 2 + 1] = cl(sy(u), pad.t, floor);
    };
  let k = 0;
  GROUPS.forEach((g, j) => {
    from.push(k);
    for (let i = 0; i < g.X.length; i++) put(k++, j, g.X[i], g.U[i]);
  });
  for (const w of WALKERS) put(k++, 2, w.x, w.u);
  const which = i => (i < from[1] ? 0 : i < from[2] ? 1 : 2),
    f1 = x => x.toFixed(1),
    wide = j => one * dec[j],
    txt = ph ? 0 : H < 780 ? 78 : 92,
    c = [0, 1, 2].map(j =>
      ph ? Math.min(W * 0.22, H * 0.115) : j ? Math.min(H * (built && H < 780 ? 0.195 : 0.235), wide(j) * 0.82) : H * 0.175,
    ),
    cw = [0, 1, 2].map(j => (ph ? (W - 20) / 3 : j ? wide(j) + gap * one * 0.8 : 250)),
    cx = [0, 1, 2].map(j => (ph ? 10 + cw[j] * (j + 0.5) : j ? left[j] + wide(j) / 2 : Math.min(sx(0, 8), left[0] + wide(0) - 118))),
    end = W - pad.r,
    text = (x, y, t, k = '', a = '') => `<text class="${k}" x="${f1(x)}" y="${f1(y)}"${a ? ` text-anchor="${a}"` : ''}>${t}</text>`,
    rows = [
      [0.1, 'room for 10 times bigger', '10×'],
      [0.01, '100 times', '100×'],
      [0.001, '1,000 times', '1,000×'],
    ],
    svg = `<svg class="plot grow" width="${W}" height="${H}" aria-hidden="true">${rows
      .map(
        ([u, a, b], q) =>
          `<path class="tk" d="M${f1(left[0])} ${f1(sy(u))}H${f1(q ? left[0] + wide(0) * (q > 1 ? 0.55 : 1) : end)}"/>${text(left[0], sy(u) - 5, ph ? b : a, 'tt')}`,
      )
      .join(
        '',
      )}<path class="cv" d="M${f1(left[0])} ${f1(sy(1))}H${f1(end)}"/>${text(left[0], sy(1) - 9, ph ? 'At this line it breaks' : built ? 'At this line a mast falls, a table folds, a shelf sags, a drone lands too soon' : 'At this line a tree falls, a running leg breaks, a bird drops')}${GROUPS.map(
      (g, j) =>
        g.ticks
          .filter((_, q) => !ph || (j ? q === 1 : q % 2 === 0))
          .map(
            ([x, t]) =>
              `<path class="tk" d="M${f1(sx(j, x))} ${f1(floor)}v7"/>${text(sx(j, x), floor + (ph ? 19 : 23), t, 'tt', 'middle')}`,
          )
          .join('') + (ph ? '' : text(left[j] + (j ? 0 : 0), j ? sy(j > 1 ? 0.021 : built ? 0.03 : 0.075) : sy(1) + 24, g.count, 'gt')),
    ).join(
      '',
    )}${text(ph ? end : left[2] + wide(2), pad.t - 8, ph ? 'rings cannot fly' : `rings: ${WALKERS.length} birds that cannot fly`, 'gt', 'end')}<g class="go"></g></svg>`,
    card = pen =>
      list
        .map(
          (g, j) =>
            `<a class="life3" data-j="${j}" style="left:${f1(cx[j] - cw[j] / 2)}px;top:${f1(ph ? H * 0.497 : floor - c[j] - txt)}px;width:${f1(cw[j])}px"><canvas data-p="${pen}" style="width:${f1(c[j])}px;height:${f1(c[j])}px"></canvas><b></b><span></span><i></i></a>`,
        )
        .join(''),
    ref = (t, d) => `<a class="ln" href="https://doi.org/${d}" target="_blank" rel="noopener">${t}</a>`;
  ink.innerHTML =
    (ph ? crumbs(['The book', '#']) : crumbs(['The book', '#'], [h])) +
    '<canvas class="dots"></canvas>' +
    svg +
    `<nav class="sw"><a href="#bigger"${built ? '' : ' aria-current="page"'}>${ph ? 'Lives' : 'Things that live'}</a><a href="#bigger/made"${built ? ' aria-current="page"' : ''}>Things we build</a></nav>` +
    card(1) +
    `<div class="hv" aria-live="polite"></div><div class="lw-l"><h1>${h}</h1><p>${built ? 'Each square is a thing people make. Touch one, pull it right to grow it, down to change its shape. <a href="#made">Make your own</a>.' : W < 1280 ? 'Twice as big is 8 times the weight on 4 times the strength. Pull a dot right to grow it, down to change its shape.' : 'Twice as big is 8 times the weight on 4 times the trunk, bone or wing: a copy climbs to the line. Pull a dot right to grow it. Pull it down to change its shape.'}</p></div>` +
    `<div class="tug">${range('zb', 0, 'Make them bigger', '')}${range('zc', 0, 'Change their shape', '')}</div>`;
  blue.innerHTML =
    `<nav class="crumb r"><a href="#law/stand">Stand tall</a><i>/</i><a href="#law/carry">Carry weight</a><i>/</i><a href="#law/fly">Stay up</a></nav><canvas class="dots"></canvas>` +
    svg +
    card(2) +
    (built
      ? '<div class="lw-r ways"><h3></h3><div></div><div></div><div></div></div>'
      : `<div class="lw-r ten"><h3>${ph ? 'How much do real ones take back?' : 'How much of the climb do real ones take back?'}</h3><div>${[
          1, 0, 2,
        ]
          .map(j => {
            const g = GROUPS[j];
            return `<p class="ho"><span>${cap(g.n)}</span><u>${g.back.map(b => `<s style="width:${f1(b.v * 100)}%">${b.v > 0.4 ? (W < 1400 && !ph ? b.short : b.n) : ''}</s>${b.v < 0.4 && b.n ? `<em>${b.n}</em>` : ''}`).join('')}<i style="left:${f1(g.span[0] * 100)}%;width:${f1((g.span[1] - g.span[0]) * 100)}%"></i></u><b>${Math.round(100 * g.back.reduce((a, b) => a + b.v, 0))}% ≈</b></p>`;
          })
          .join(
            '',
          )}</div><p class="sm">${ph ? 'Brackets: how sure we are, cousins counted as cousins.' : `${W < 1280 ? '' : 'At 100% it is as safe as before; white is thicker bones. '}Brackets: how sure we are, cousins counted as cousins. Past about 300 kg legs are straight: ${ref('giants slow down', '10.1371/journal.pbio.2000473')}. <a class="ln" href="#proofs">✓ Proved</a>${W < 1280 ? '' : ': 10 times bigger must be 10 times stronger than a copy'}.`}</p></div>`);
  document.documentElement.style.setProperty('--lx', at * 100 + '%');
  // the thing that was asked for, or the first in each column
  const first = g =>
    Math.max(
      0,
      g.T.findIndex(t => t.id === view.pick),
    );
  trio = { list, built, way: [], on: built ? list.map(first) : GROUPS.map(middle), z: 1, c: [1, 1, 1], t: 0, key: [], sx, sy, one };
  trio.top = () => cl(Math.max(...trio.on.map((i, j) => 1 / list[j].U[i])) * 1.25, 1.6, built ? 40 : 1e9);
  // how far down one step of ten is
  trio.ten = (floor - pad.t) / Math.log10(6 / 8e-6);
  cloud = {
    at,
    px,
    n: n + WALKERS.length,
    kind: () => -1,
    ring: i => i >= n,
    z: 2,
    things: built ? list.flatMap((g, j) => g.T.map((t, i) => ({ j, i, t, x: sx(j, g.X[i]), y: cl(sy(g.U[i]), pad.t, floor) }))) : null,
    on(i) {
      const w = i >= n && WALKERS[i - n].s,
        g = GROUPS[which(i)],
        q = i - from[which(i)],
        e = $('#ink .hv');
      hov = { i, f: [], at: [] };
      e.innerHTML = w ? `<a>${esc(w.c)}</a><span>cannot fly</span>` : `<a>${esc(g.s(q).c)}</a><span>${esc(g.is(q, 1))}</span>`;
      e.style.left = cl(px[i * 2] + 14, 18, W - 220) + 'px';
      e.style.top = px[i * 2 + 1] - 26 + 'px';
    },
    pick(i) {
      if (i >= n || built) return;
      trio.on[which(i)] = i - from[which(i)];
      trio.c[which(i)] = 1;
      $('#ink .hv').innerHTML = '';
      grow(trio.z);
    },
  };
  hov = null;
  paint();
  for (const l of [ink, blue]) {
    const g = l.querySelector('.dots').getContext('2d');
    g.fillStyle = l === ink ? 'rgba(46,31,21,.8)' : 'rgba(225,236,255,.9)';
    for (let i = from[1]; i < from[2]; i++) {
      g.beginPath();
      g.arc(px[i * 2], px[i * 2 + 1], ph ? 1.7 : 2.6, 0, 7);
      g.fill();
    }
  }
  grow(1);
}
// Pull one right and all three grow. t: how far they change as real ones do, from 0, a plain copy, to 1. Pulled by hand, each has its own c.
// the squares: touch one and it takes its column's place
function square(e, tap) {
  if (!cloud || !cloud.things) return false;
  let b = null,
    m = (e.pointerType === 'mouse' ? 15 : 24) ** 2;
  for (const q of cloud.things) {
    const a = (q.x - e.clientX) ** 2 + (q.y - e.clientY) ** 2;
    if (a < m) [m, b] = [a, q];
  }
  if (!b) return false;
  const h = $('#ink .hv');
  document.body.style.cursor = 'pointer';
  hov = { i: -2, f: [], at: [] };
  if (tap) {
    trio.on[b.j] = b.i;
    trio.way[b.j] = null;
    trio.c[b.j] = 1;
    h.innerHTML = '';
    grow(trio.z);
  } else {
    h.innerHTML = `<a>${esc(b.t.c)}</a><span>${esc(trio.list[b.j].is(b.i, 1))}</span>`;
    h.style.left = cl(b.x + 14, 18, W - 220) + 'px';
    h.style.top = b.y - 26 + 'px';
  }
  return true;
}
function grow(z, quick) {
  const B = trio;
  B.z = z = cl(z, 1, B.top());
  // the way out that fits is found by a rule, until a hand chooses another
  const want = z < 1.05 ? 10 : z,
    word = (a, i) => (typeof a === 'function' ? a(i) : a);
  if (B.built) B.fit = B.list.map((q, j) => q.fit(B.on[j], mustBe(q.U[B.on[j]], want)));
  B.use = B.list.map((q, j) => B.built && (B.fit[j].find(a => a.w.n === B.way[j]) || B.fit[j][0]).w);
  if (B.t != null)
    B.c = B.list.map((q, j) => {
      const i = B.on[j];
      return cl((q.U[i] * z) / q.real(q.X[i] * z, i), 1, q.most(i, B.use[j])) ** B.t;
    });
  let g = '';
  B.now = [];
  B.at = B.list.map((q, j) => {
    const i = B.on[j],
      x = q.X[i],
      u = q.U[i],
      s = q.s(i),
      c = B.c[j],
      over = z >= c / u,
      // one that is too weak already stays where it is, above the line
      m = Math.max(1, Math.min(z, c / u)),
      sx = x => Math.min(W - 14, B.sx(j, x)),
      P2 = (x, u) => sx(x).toFixed(1) + ' ' + B.sy(u).toFixed(1);
    g += `<path class="hf" d="M${P2(x, u)}L${P2(x / u, 1)}"/>${c > 1.03 ? `<path class="dn" d="M${P2(x * m, Math.min(1, u * m))}L${P2(x * m, (u * m) / c)}"/>` : ''}<path class="mv" d="M${P2(x, u)}L${P2(x * m, (u * m) / c)}"/><circle class="st" cx="${B.sx(j, x).toFixed(1)}" cy="${B.sy(u).toFixed(1)}" r="4"/><circle class="hd${over ? ' ov' : ''}" cx="${sx(x * m).toFixed(1)}" cy="${B.sy((u * m) / c).toFixed(1)}" r="${ph ? 7 : 9}"/>`;
    const none = x * m > 1.05 * q.max;
    document.querySelectorAll(`.life3[data-j="${j}"]`).forEach(e => {
      e.href = B.built ? at1(s.id) : `#${q.id}/${s.id}`;
      e.classList.toggle('ov', over);
      e.querySelector('b').textContent = s.c;
      e.querySelector('span').textContent = q.is(i, m);
      e.querySelector('i').textContent =
        (over
          ? word(q.over, i)
          : c > 1.04
            ? q.pay(c, i, B.use[j]).split(ph && B.built ? /,(?! \d)/ : '\n')[0]
            : `${word(q.ends, i)} at ${zText(c / u).replace(' bigger', '')} ≈`) + (none && !ph ? '\nbigger than any measured here' : '');
    });
    B.now[j] = q.draw(i, (u * m) / c, over, c, B.use[j]);
    return [sx(x * m), B.sy((u * m) / c)];
  });
  if (B.built)
    g =
      cloud.things
        .filter(q => B.on[q.j] !== q.i)
        .map(
          q => `<rect class="sq${q.t.mine ? ' my' : ''}" x="${(q.x - 5).toFixed(1)}" y="${(q.y - 5).toFixed(1)}" width="10" height="10"/>`,
        )
        .join('') + g;
  document.querySelectorAll('.grow .go').forEach(e => (e.innerHTML = g));
  const say = (id, t, w) => {
    const r = $(id);
    if (document.activeElement !== r || !quick) r.value = Math.round(t * 1000);
    r.setAttribute('aria-valuetext', w);
    r.nextElementSibling.textContent = w;
  };
  say('#zb', Math.log(z) / Math.log(B.top()), zText(z));
  say(
    '#zc',
    B.t ?? 0.5,
    B.t == null
      ? 'your way'
      : B.t < 0.02
        ? 'plain copies'
        : B.t > 0.98
          ? B.built
            ? B.list.some((q, j) => B.c[j] < 0.99 * z)
              ? 'as far as this way goes'
              : 'as safe as before'
            : 'as real ones do'
          : 'part of the way',
  );
  if (B.built) {
    $('#blue .ways h3').textContent =
      `${cap(zText(want))}${ph ? ', as safe as before' : ' and as safe, against a plain copy' + (W < 1280 ? ' ≈' : '. Least new stuff first ≈')}`;
    document.querySelectorAll('.ways > div').forEach((e, j) => {
      const t = B.list[j].T[B.on[j]];
      e.innerHTML = `<h4><a href="${at1(t.id)}">${esc(t.c)}</a>${!ph && B.list[j].U[B.on[j]] > 1 ? ' too weak: to half its limit ≈' : ''}</h4>${waysHtml(B.fit[j], t.p, mustBe(B.list[j].U[B.on[j]], want), B.use[j], j)}`;
    });
  }
  cancelAnimationFrame(B.raf);
  clearTimeout(B.fine);
  B.raf = requestAnimationFrame(() => pens(quick));
  if (quick) B.fine = setTimeout(() => pens(0), 200);
}
// Right: it grows, as a copy, along its own line. Down: it changes its shape. dy: how far down the hand went, c0: the shape it had
function pull(j, x, dy, c0 = 1) {
  const B = trio,
    q = B.list[j],
    i = B.on[j],
    z = cl(10 ** ((x - B.sx(j, q.X[i])) / B.one), 1, B.top());
  B.t = null;
  B.c[j] = cl(c0 * 10 ** (dy / B.ten), 1, q.most(i, B.use[j]));
  if (B.c[j] < 1.06) B.c[j] = 1;
  grow(z, 1);
}
function pens(fast) {
  if (!P || !view.big) return;
  trio.now.forEach((f, j) => {
    const key = JSON.stringify(f) + (fast ? 'f' : '');
    if (trio.key[j] === key) return;
    trio.key[j] = key;
    const L = document.querySelectorAll(`.life3[data-j="${j}"] canvas`);
    mini2(L[0], f, 1, fast);
    mini2(L[1], null, 2, fast);
  });
}
// each way out, for things people make. The first is the one that fits
const waysHtml = (F, q, c, use, j) =>
  F.map(
    ({ w, can }) =>
      `<button data-j="${j}" data-w="${esc(w.n)}" aria-pressed="${w === use}" class="${can ? '' : 'no'}"><b>${esc(w.n)}</b>${ph ? '' : `<em>${esc(w.as)}</em><span>${esc(can ? w.say(c, q) : w.no)}</span>`}</button>`,
  ).join('');
const lowly = t => t.replace(/^[A-Z](?=[a-z])/, a => (/^(DJI|Parrot|Skydio)/.test(t) ? a : a.toLowerCase()));
/* anybody's own things. They are kept in this browser only; an address holds all of one */
const KEEP = 'underwing.mine';
let kept = [];
try {
  kept = JSON.parse(localStorage.getItem(KEEP) || '[]')
    .filter(t => typeof t === 'string' && (readCode(t) || {}).n)
    .slice(0, 60);
} catch (x) {
  kept = [];
}
const save = () => {
    try {
      localStorage.setItem(KEEP, JSON.stringify(kept));
    } catch (x) {}
  },
  mine = () => {
    const t = view.pick,
      L = [...kept];
    // one that came with the address, from somebody else
    if (t && t.includes('~') && !L.includes(t) && readCode(t)) L.push(t);
    return L.map(t => {
      const o = readCode(t);
      return { m: o.m, p: o.p, c: o.n, id: t, mine: 1 };
    });
  },
  at1 = t => '#made/' + encodeURIComponent(t),
  widen = (k, x) => {
    if (!k.log) return;
    const [lo, hi] = HARD[k.u] || [0, Infinity];
    k.a = Math.min(k.a, Math.max(lo, x / 4));
    k.b = Math.max(k.b, k.u === 'rib' ? x : Math.min(hi, x * 4));
  };
function forget() {
  kept = kept.filter(t => t !== view.code);
  save();
  view.code = null;
  view.own = { m: view.made, p: { ...view.made.from } };
  try {
    history.replaceState(null, '', '#made/' + view.made.id);
  } catch (x) {}
}
// every change goes into the address, and is kept. Says whether it is somebody's own by now
function owned(p) {
  const m = view.made,
    my = Object.keys(m.from).some(k => Math.abs(p[k] - m.from[k]) > 1e-9 * Math.abs(m.from[k] || 1));
  if (my) {
    if (!view.own.n) {
      const base = 'My ' + lowly(m.c);
      let n = base;
      for (let i = 2; kept.some(t => t.split('~')[1] === n); i++) n = base + ' ' + i;
      view.own.n = n;
    }
    const t = codeOf(m, view.own.n, p),
      i = kept.indexOf(view.code);
    if (t !== view.code) {
      if (i >= 0) kept[i] = t;
      else if (!kept.includes(t)) kept.push(t);
      view.code = t;
      clearTimeout(madeLive.t);
      madeLive.t = setTimeout(() => {
        save();
        try {
          if (view.code === t) history.replaceState(null, '', at1(t));
        } catch (x) {}
      }, 250);
    }
  }
  return my;
}
// its name, which can be written over once it is yours
function named(h1, my) {
  if (h1.dataset.my === String(my)) return false;
  h1.dataset.my = my;
  h1.innerHTML = my
    ? `<input id="mn" maxlength="40" spellcheck="false" aria-label="Its name" value="${esc(view.own.n)}">`
    : esc(view.made.c);
  nameUp();
  return true;
}
const likeA = w =>
  w.src
    ? `<a class="ln" href="${w.src[1]}" target="_blank" rel="noopener">${esc(w.as)}</a>`
    : w.to
      ? `<a class="ln" href="#${w.to}">${esc(w.as)}</a>`
      : esc(w.as);
const yours = m => `Yours, from the ${lowly(m.c)}. An idea, not a test ≈.`;
function madeLive() {
  const m = view.made,
    h1 = $('#mh');
  if (!h1) return;
  const my = owned(p);
  if (named(h1, my)) $('#ms').textContent = my ? yours(m) : m.sure;
  $('#ma').href = '#bigger/made/' + (my ? encodeURIComponent(view.code) : m.id);
  // what it needs: to stay as safe when it grows, or, if it is too weak already, to come down to half of its limit
  const u = m.k.u(C.f(p)),
    weak = u > 1,
    zz = z > 1.02 ? z : weak ? 1 : 10,
    c = mustBe(u, zz),
    F = fitting(m.k, p, c);
  $('#mf').innerHTML =
    `<h3>${weak ? `Too weak ${zz > 1 ? 'at that size' : 'as it is'}. What brings it down to half of its limit ≈?` : `What fits it? ${cap(zText(zz))} and as safe, against a plain copy`}</h3><div class="outs">` +
    F.map(
      ({ w, can }, i) =>
        `<div class="${can ? (i ? '' : 'it') : 'no'}"><canvas></canvas><p><b>${cap(w.n)}</b>, ${likeA(w)}<br>${esc(can ? w.say(c, p) : w.no)}</p></div>`,
    ).join('') +
    `</div><p class="wy lo">The one that needs least new stuff comes first ≈. ${esc(m.k.miss)}</p>`;
  // each way out, drawn from its own numbers
  clearTimeout(madeLive.d);
  madeLive.d = setTimeout(() => {
    if (!P || !C || !C.made) return;
    document.querySelectorAll('.outs canvas').forEach((e, i) => {
      const { w, can } = F[i];
      if (can) mini2(e, m.k.pic({ ...p, ...w.set(p, c) }, weak ? HALF : u, false, p), 2, 0);
    });
  }, 260);
  clearTimeout(madeLive.k);
  madeLive.k = setTimeout(kinOf, $('#mk').innerHTML ? 350 : 0);
}
function nameUp() {
  const n = view.own.n || view.made.c,
    c = document.querySelector('#ink .crumb > span:last-child');
  document.title = n;
  if (c) c.textContent = n;
}
// the living things most like it
function likest(m, p) {
  const v = m.k.f(p),
    far = (x, y) => Math.abs(Math.log(x / y)),
    by = (L, f) =>
      L.map(s => [f(s), s])
        .sort((a, c) => a[0] - c[0])
        .slice(0, 4)
        .map(a => a[1]);
  return {
    tree: () => [
      'Trees that use as much of their limit',
      by(
        SP.filter(s => !s.cl && s.c !== s.n),
        s => far(s.f, v[3] / 100),
      ).map(s => [`tree/${s.id}`, s.c, () => ti(s)]),
    ],
    animal: () => [
      'Animals that carry as much',
      by(
        AN.filter(s => !s.dn && s.c !== s.n),
        s => far(s.M, p.Ms),
      ).map(s => [`animal/${s.id}`, s.c, () => bi(s)]),
    ],
    bird: () => [
      'Birds nearest in weight',
      by(
        BD.filter(s => !s.no && s.src === 0 && s.c !== s.n),
        s => far(s.M, p.Ms),
      ).map(s => [`bird/${s.id}`, s.c, () => `<span class="im lt" data-b="${s.id}"></span>`]),
    ],
  }[m.k.life]();
}
function kinOf() {
  const e = $('#mk');
  if (!e || !C || !C.made) return;
  const [t, L] = likest(C.made, p),
    h = `<h3>${t}</h3><div class="kin">${L.map(([a, c, i]) => `<a class="th" href="#${a}">${i()}<b>${esc(c)}</b></a>`).join('')}</div>`;
  if (kinOf.h === h && e.innerHTML) return;
  e.innerHTML = kinOf.h = h;
  if (C.made.k.life === 'bird') setTimeout(thumbs, still ? 0 : 500);
}
function reachPage(s) {
  document.title = s.c;
  const nx = REACH[(REACH.indexOf(s) + 1) % REACH.length],
    kin = [
      ...REACH.filter(b => b !== s).map(b => ['reach/' + b.id, b.c]),
      ...MADE.filter(m => m.k === KINDS.reach).map(m => ['made/' + m.id, m.c]),
    ];
  const home = homeField({ ...HOMES['reach/' + s.id], facts: s.facts, at: s.map?.at, say: s.map?.say }, WILD['reach/' + s.id], href);
  if (view.v === 'spread')
    return widePage({
      step: s.id === 'lily' ? 2 : 4,
      crumbs: crumbs(['The book', '#'], ['Reach wide', '#law/span'], [s.c]),
      next: ['Next life: ' + nx.c, '#reach/' + nx.id],
      name: s.c,
      latin: s.n + '.',
      tag: s.t,
      trick: s.trick,
      seen: s.seen,
      src: `${esc(s.how)} ${href(s.src)}</p>${kinTo('They reach across too', kin)}<p>`,
      home,
    });
  workPage({
    crumb: [['The book', '#'], ['Reach wide', '#law/span'], [s.c]],
    next: ['Next life: ' + nx.c, '#reach/' + nx.id],
    left: `<p class="fg" id="lk"></p><h1>${esc(s.c)}</h1><p class="say"><em>${esc(s.n)}</em>. ${esc(s.t)}</p>${home}${LADDER}${story(s.trick, s.seen)}<p class="sure">${esc(s.how)} ${href(s.src)}</p><div class="kn"><h3>They reach across too</h3><div class="kin">${kin.map(([a, c]) => `<a class="th" href="#${a}"><span class="im"><canvas data-m="${a}"></canvas></span><b>${esc(c)}</b></a>`).join('')}</div><a class="ln" href="#made">Make your own, and give it ribs or posts</a></div>`,
  });
  setTimeout(startPics, still ? 0 : 600);
}
function madePage(m) {
  const nx = MADE[(MADE.indexOf(m) + 1) % MADE.length];
  view.code = view.own.n ? view.id.slice(5) : null;
  if (view.v === 'spread') return madeSpread(m, nx);
  workPage({
    crumb: [['The book', '#'], ['Things we build', '#made'], [view.own.n || m.c]],
    next: ['Next: ' + lowly(nx.c), '#made/' + nx.id],
    left: `<p class="fg" id="lk"></p><h1 id="mh">${esc(m.c)}</h1><p class="say">${esc(m.k.say)}</p><p class="sure" id="ms">${esc(m.sure)}</p><p class="sure how">Pull a handle, or touch a size and type it: the thing becomes yours.</p>${LADDER}<div class="kn" id="mk"></div><a class="ln" id="ma" href="#bigger/made/${m.id}">See it among all of them</a>`,
    foot: '<div class="dist" id="mf"></div>',
  });
  nameUp();
}
// how much stronger it must be, and which living tricks can do that. Too weak already: down to half of its limit.
// Strong enough: strong enough for a copy ten times bigger
const asks = (m, q, z = 10) => {
  const u = m.k.u(m.k.f(q)),
    c = mustBe(u, u > 1 ? 1 : z);
  return { u, c, F: fitting(m.k, q, c) };
};
// a thing we build, on the two sheets. Touch a living trick, and the thing takes it
function madeSpread(m, nx) {
  const c = C,
    pics = {};
  C = null;
  c.among =
    m.k === KINDS.mast
      ? SP.filter(s => !s.cl).map(s => s.f * 100)
      : m.k === KINDS.drone
        ? MADE.filter(a => a.k === m.k && a !== m).map(a => a.k.f(a.from)[3] / 60)
        : [];
  const S = () => spreadNow(),
    // drawn once each time something changes, a moment later
    picture = (s, F, from, k, half) => {
      clearTimeout(pics.t);
      pics.t = setTimeout(() => {
        if (S() !== s || !P) return;
        document.querySelectorAll('.tk canvas').forEach((e, i) => {
          const { w } = F[i];
          mini2(e, m.k.pic({ ...from, ...w.set(from, k) }, half, false, from), 1, 0);
        });
      }, 160);
    };
  const live = s => {
    const my = owned(s.p),
      h1 = ink.querySelector('h1');
    named(h1, my);
    ink.querySelector('.tag').textContent = my ? yours(m) : m.k.say;
    // what the maker says holds for the drone as it is sold
    c.real = !my && m.spec ? [[3, `its maker says ${m.spec} min`]] : null;
    blue.querySelector('#ma').href = '#bigger/made/' + (my ? encodeURIComponent(view.code) : m.id);
    // the cards stay as they are while one of them is taken
    const from = s.took ? s.took.from : s.p,
      { u, c: k, F } = asks(m, from),
      weak = u > 1,
      box = ink.querySelector('.tk'),
      key = JSON.stringify([from, s.took?.n]);
    if (box.dataset.k === key) return;
    box.dataset.k = key;
    ink.querySelector('.low h3').textContent = weak
      ? 'It is too weak. Give it a living trick, and it holds'
      : 'Give it a living trick, and it could be 10 times bigger';
    const L = F.filter(a => a.can).slice(0, 3),
      not = F.filter(a => !a.can),
      ids = L.map(a => a.w.n).join();
    if (box.dataset.w !== ids) {
      box.dataset.w = ids;
      box.innerHTML = L.map(
        ({ w }) =>
          `<div><button data-w="${esc(w.n)}"><canvas></canvas><b>${esc(cap(w.n))}</b></button><p>${likeA(w)}<br><span></span></p></div>`,
      ).join('');
    }
    [...box.children].forEach((e, i) => {
      const { w } = L[i],
        on = s.took?.n === w.n;
      e.firstChild.setAttribute('aria-pressed', on);
      e.querySelector('span').textContent = on ? 'given: touch to take it off' : w.say(k, from);
    });
    const [t, K] = likest(m, s.p);
    ink.querySelector('.low .src').innerHTML =
      `${my ? 'Kept in this browser, and in its address. ' : esc(m.sure) + ' '}${not.map(a => `${esc(cap(a.w.n))} cannot do it: ${esc(a.w.no)}. `).join('')}${weak ? 'Each trick brings it down to half of its limit ≈. ' : ''}${esc(m.k.miss)}<br>${t}: ${K.map(([a, n]) => `<a class="ln" href="#${a}">${esc(n)}</a>`).join(', ')}.`;
    picture(s, L, from, k, weak ? HALF : u);
  };
  document.title = view.own.n || m.c;
  spread({
    ink,
    blue,
    C: c,
    start: { ...m.from },
    begin: view.own.p,
    step: m.k === KINDS.reach ? 2 : 3,
    crumbs: crumbs(['The book', '#'], ['Things we build', '#made'], [view.own.n || m.c]),
    next: ['Next: ' + lowly(nx.c), '#made/' + nx.id],
    name: m.c,
    tag: m.k.say,
    low: '<div class="info low"><div><h3></h3><div class="tk"></div><p class="src"></p></div></div>',
    foot: '<a id="ma">See it among all of them</a>',
    gives: [],
    size: sizeOf,
    law: i => lawText(c, i),
    draw: (e, i, q, v, fast) => {
      const f = P && c.frame(i, q, v);
      if (f && P.has(f.k)) mini2(e, f, 1, fast);
    },
    back: forget,
    live,
    type: typeIn,
  });
  // a trick is given, and taken off again
  ink.querySelector('.tk').onclick = e => {
    const b = e.target.closest('button'),
      s = S();
    if (!b) return;
    const n = b.dataset.w,
      from = s.took ? s.took.from : s.p,
      { c: k, F } = asks(m, from);
    if (s.took?.n === n) {
      s.p = from;
      s.took = c.was = null;
    } else {
      const { w } = F.find(a => a.w.n === n);
      s.took = { n, from };
      c.was = from;
      s.p = { ...from, ...w.set(from, k) };
      for (const q of c.k) widen(q, s.p[q.id]);
    }
    s.paint();
  };
}
// a size, typed where it stands. done: gets the number, or nothing
function typeIn(s, k, now, done) {
  const was = k.f(now),
    e = document.createElement('input');
  e.type = 'text';
  e.value = (was.match(k.u === 'sag' ? /\d[\d.,]*(?= ≈)/ : /\d[\d.,]*(\s?([µmck]?m|k?g|t|%)(?![a-z]))?/) || [''])[0];
  e.setAttribute('aria-label', k.n);
  s.textContent = '';
  s.append(e);
  e.focus();
  e.select();
  let over = 0;
  const end = ok => {
    if (over) return;
    over = 1;
    const x = ok && e.value.trim() ? typed(k, e.value, was) : null;
    e.remove();
    if (x != null && isFinite(x)) widen(k, x);
    done(x != null && isFinite(x) ? x : null);
  };
  e.addEventListener('blur', () => end(1));
  e.addEventListener('keydown', a => {
    a.stopPropagation();
    if (a.key === 'Enter') end(1);
    if (a.key === 'Escape') end(0);
  });
}
document.addEventListener('input', e => {
  if (e.target.id !== 'mn') return;
  view.own.n = e.target.value.replace(/[~/#%]/g, ' ').trim() || 'My own';
  if (view.v === 'spread') spreadNow().paint(true);
  else madeLive();
  nameUp();
});
document.addEventListener('keydown', e => {
  if (e.target.id === 'mn' && e.key === 'Enter') e.target.blur();
});
/* where a thing of your own begins: the one most like it */
function startPage() {
  C = null;
  document.title = 'Things we build';
  const L = mine(),
    pic = (id, c, my) => `<a href="${at1(id)}"${my ? ' class="my"' : ''}><canvas data-m="${esc(id)}"></canvas><b>${esc(c)}</b></a>`,
    // the first of each kind, then the rest, in full rows
    first = m => MADE.filter(a => a.k === m.k).indexOf(m) < 2 || m.k === KINDS.reach,
    row = ph ? 3 : 4,
    own = L.slice(-4).reverse(),
    show = [...own.map(t => [t.id, t.c, 1]), ...[...MADE.filter(first), ...MADE.filter(m => !first(m))].map(m => [m.id, m.c])].slice(
      0,
      ph ? 6 : row * Math.ceil((own.length + 8) / row),
    );
  ink.innerHTML = `${crumbs(['The book', '#'], ['Things we build'])}<div class="bk-l begin"><h1>Make your own</h1><p class="lead">Start from the thing most like yours. Pull it, or type its sizes, until it is yours. Then see which living trick fits it.</p><div class="mts">${show.map(a => pic(...a)).join('')}</div></div>`;
  blue.innerHTML = `<nav class="crumb r"><a href="#bigger/made">See them all under one line</a></nav><div class="bk-r begin"><h2>How does it hold itself up?</h2><ol>${Object.values(
    KINDS,
  )
    .map(
      k =>
        `<li><p>${k.how[0]}, ${k.how[2] ? `<a class="ln" href="#${k.how[2]}">${k.how[1]}</a>` : k.how[1]}</p><p class="sm">${[
          ...MADE.filter(m => m.k === k).map(m => `<a class="ln" href="#made/${m.id}">${esc(m.c)}</a>`),
          ...L.filter(t => t.m.k === k).map(t => `<a class="ln my" href="${at1(t.id)}">${esc(t.c)}</a>`),
        ].join(' ')}</p></li>`,
    )
    .join('')}</ol></div>`;
  setTimeout(startPics, still ? 0 : 60);
}
function startPics() {
  const e = document.querySelector('canvas[data-m]:not([data-ok])');
  if (!e) return;
  if (!P) return setTimeout(startPics, 60);
  e.dataset.ok = 1;
  const t = e.dataset.m,
    w = byReach[t.replace('reach/', '')],
    o = w ? null : readCode(t.replace('made/', '')),
    c = w ? reachChain(w) : madeChain(o.m),
    q = w ? begin(c) : o.p;
  try {
    mini2(e, c.frame(3, q, c.f(q)), 1, 0);
  } catch (x) {}
  setTimeout(startPics, 12);
}
const doi = (t, d) => `<a class="ln" href="https://doi.org/${esc(d)}" target="_blank" rel="noopener">${esc(t)}</a>`;
function bonePage(s) {
  document.title = s.c;
  const nx = AN[(s.i + 1) % AN.length],
    kin = AN.filter(b => b !== s)
      .sort((a, b) => Math.abs(Math.log(a.M / s.M)) - Math.abs(Math.log(b.M / s.M)))
      .slice(0, 4);
  const say = s.dn
    ? `Known only from its bones. Its leg says ${kg(s.M)} ≈.`
    : s.swim
      ? 'It swims, so water carries most of its weight.'
      : s.hang
        ? 'It hangs from branches, so its bones are pulled, not pressed.'
        : s.r > 1.22
          ? 'Its leg bone is thicker than its weight asks for.'
          : s.r < 0.8
            ? 'Its leg bone is thinner than its weight asks for.'
            : 'Its leg bone is as thick as its weight asks for.';
  const run = `To run hard takes ${runs(s) ? `25 to 50% of its strength, ${doi('as in other mammals', '10.1126/science.2251499')} ≈` : 'an unknown share of its strength'}.`,
    sure = s.dn
      ? `The bone’s width was measured (${doi('Campione & Evans 2020', '10.1111/brv.12638')}). Its weight is calculated from it, give or take a quarter ≈. Models of the whole body, for a bone this wide, say ${s.lo === s.hi ? kg(s.lo) : `${kg(s.lo)} to ${kg(s.hi)}`}. Its length is a guess ≈.`
      : `Weight and bones were measured on one animal (${doi('Campione & Evans 2012', '10.1186/1741-7007-10-60')})${s.FL ? '' : ', but not the lengths ≈'}.`;
  if (view.v === 'spread')
    return widePage({
      step: 2,
      crumbs: crumbs(['The book', '#'], ['Carry weight', '#law/carry'], [s.c]),
      next: ['Next animal: ' + nx.c, '#animal/' + nx.id],
      name: s.c,
      latin: s.c !== s.n ? s.n + '.' : '',
      tag: say,
      trick:
        'A bone twice as wide is four times as strong, but the animal it carries is eight times as heavy. So heavy animals need thicker legs than a plain copy would have.',
      seen: run,
      rich: 1,
      src: `${sure}</p>${kinTo(
        'As heavy as this one',
        kin.map(b => ['animal/' + b.id, b.c]),
      )}<p>`,
      home: animalField(s, AN, kg, wid),
      among: AN.filter(b => !b.dn && b !== s).map(b => b.f * 100),
    });
  const X = [-4, 0.05],
    lx = f => ((Math.log10(f) - X[0]) / (X[1] - X[0])) * 400;
  workPage({
    crumb: [['The book', '#'], ['Carry weight', '#law/carry'], [s.c]],
    next: ['Next animal: ' + nx.c, '#animal/' + nx.id],
    left: `<p class="fg" id="lk"></p><h1>${esc(s.c)}</h1><p class="say">${s.c !== s.n ? `<em>${esc(s.n)}</em>. ` : ''}${esc(say)} ${run}</p>${LADDER}${animalField(s, AN, kg, wid)}<p class="sure">${sure}</p><div class="kn"><h3>As heavy as this one</h3><div class="kin">${kin.map(b => `<a class="th" href="#animal/${b.id}">${bi(b)}<b>${esc(b.c)}</b></a>`).join('')}</div><a class="ln" href="#law/carry">See all ${AN.length} on one line</a></div>`,
    foot: `<div class="dist"><h3>How close to breaking, among all ${NL} living</h3><svg class="strip" viewBox="0 0 400 54" preserveAspectRatio="none" aria-hidden="true">${AN.filter(
      b => !b.dn,
    )
      .map((b, i) => `<circle class="o" cx="${lx(b.f).toFixed(1)}" cy="${(8 + ((i * 0.618) % 1) * 28).toFixed(1)}" r="2"/>`)
      .join(
        '',
      )}<path d="M0 44H400"/><circle class="me" cx="${lx(s.f).toFixed(1)}" cy="22" r="6"/><path class="e" d="M${lx(1).toFixed(1)} 0V54"/></svg><p class="st"><span>0.01%, standing</span><span style="left:${(lx(1) / 4).toFixed(1)}%;transform:translateX(-100%)">breaks</span></p></div>`,
  });
}
function treePage(s) {
  document.title = s.c;
  const nx = SP[(s.i + 1) % SP.length],
    kin = SP.filter(b => b !== s && !b.cl === !s.cl)
      .sort((a, b) => Math.abs(a.f - s.f) - Math.abs(b.f - s.f))
      .slice(0, 4),
    src = s.doi ? doi(s.au + ' ' + s.yr, s.doi) : `${esc(s.au)} ${esc(s.yr)}`;
  const say = s.cl
    ? 'It climbs. Its stem is far too thin to stand alone.'
    : s.H < 1.5
      ? `Only young plants were measured, up to ${len(s.H)}.`
      : s.f > 0.62
        ? 'It lives closer to the edge than most.'
        : s.f < 0.34
          ? 'It keeps far from the edge.'
          : 'It keeps about half its limit in hand.';
  const all = [];
  for (let i = 0; i < PT.length; i += 3) if (PT[i + 2] === s.i) all.push(PT[i + 1] / LIM(PT[i]));
  const sure = `Height and trunk width were measured (${src}, in the open database ${doi('BAAD', '10.1890/14-1889.1')}). ${s.cw && s.hc ? 'So was the crown.' : s.cw ? 'So was the crown’s width.' : s.hc ? 'So was where the crown begins. Its width is a guess ≈.' : 'The crown is a guess ≈.'}`;
  if (view.v === 'spread')
    return widePage({
      step: 2,
      crumbs: crumbs(['The book', '#'], ['Stand tall', '#law/stand'], [s.c]),
      next: ['Next tree: ' + nx.c, '#tree/' + nx.id],
      name: s.c,
      latin: s.c !== s.n ? s.n + '.' : '',
      tag: say,
      trick:
        'A trunk too tall for its width bends over under its own weight. To stand twice as tall, it must be nearly three times as wide.',
      seen: `${s.k === 1 ? 'One was measured' : `${s.k.toLocaleString('en-US')} were measured`}, up to ${len(s.H)} tall. The tallest is drawn here.`,
      src: `${sure}</p>${kinTo(
        'Just as daring',
        kin.map(b => ['tree/' + b.id, b.c]),
      )}<p>`,
      home: treeField(s, len),
      among: all.map(f => f * 100),
    });
  const mx = Math.max(1.15, ...all) * 1.04,
    X = f => ((f / mx) * 100).toFixed(2);
  workPage({
    crumb: [['The book', '#'], ['Stand tall', '#law/stand'], [s.c]],
    next: ['Next tree: ' + nx.c, '#tree/' + nx.id],
    left: `<p class="fg" id="lk"></p><h1>${esc(s.c)}</h1><p class="say">${s.c !== s.n ? `<em>${esc(s.n)}</em>. ` : ''}${say}</p>${treeField(s, len)}${LADDER}<p class="sure">${sure}</p><div class="kn"><h3>Just as daring</h3><div class="kin">${kin.map(b => `<a class="th" href="#tree/${b.id}">${ti(b)}<b>${esc(b.c)}</b></a>`).join('')}</div><a class="ln" href="#law/stand">See all ${SP.length} under one line</a></div>`,
    foot: `<div class="dist"><h3>${all.length === 1 ? 'The one that was measured' : `All ${all.length} that were measured`}</h3><svg class="strip" viewBox="0 0 400 54" preserveAspectRatio="none" aria-hidden="true">${all.map((f, i) => `<circle cx="${((f / mx) * 400).toFixed(1)}" cy="${(8 + ((i * 0.618) % 1) * 28).toFixed(1)}" r="2.6"/>`).join('')}<path d="M0 44H400"/><path class="e" d="M${(400 / mx).toFixed(1)} 0V54"/></svg><p class="st"><span>0%</span><span style="left:${X(1)}%">its limit</span></p></div>`,
  });
}
function birdPage(s) {
  document.title = s.c;
  const nx = BD[(s.i + 1) % BD.length],
    kin = alike(s, 4),
    cr = going(s);
  const say = s.stub
    ? 'Its wing is a stub under the feathers.'
    : s.no
      ? s.v > VFLY
        ? s.fam === 'Spheniscidae'
          ? 'It flies under water, where its weight is held up.'
          : 'It cannot fly. Its wings are far too small.'
        : 'It cannot fly, though its wings are big enough. This law cannot say why.'
      : s.odd
        ? 'This weight does not fit the rest of the bird. It may be a slip in the source.'
        : s.v > 12
          ? 'It must rush to stay up. Few birds need more.'
          : s.v < 3.3
            ? 'It floats: few birds can fly this slowly.'
            : 'It flies like most birds of its size.';
  const cruise =
      cr === cr ? `On a long flight it does about ${ms(cr)} ≈, by ${doi('a rule from 138 kinds', '10.1371/journal.pbio.0050197')}.` : '',
    sure = `Weight, beak, legs, wing and tail ${s.inf ? 'were partly filled in from close relatives ≈' : 'were measured'} (${doi('AVONET', '10.1111/ele.13898')}). Its span ${s.src === 0 ? 'was measured' : 'is a guess from its wing ≈'} (${doi('Fox 2026', '10.6084/m9.figshare.32089083')}). Neck, stance and feathers are a guess ≈.`;
  if (view.v === 'spread')
    return widePage({
      step: 1,
      crumbs: crumbs(['The book', '#'], ['Stay up', '#law/fly'], [s.c]),
      next: ['Next bird: ' + nx.c, '#bird/' + nx.id],
      name: s.c,
      latin: s.c !== s.n ? s.n + '.' : '',
      tag: say,
      trick:
        'A wing holds more weight the faster it goes. A bird twice as large weighs eight times as much on four times the wing, so it must fly faster just to stay up.',
      seen: cruise || 'How fast it goes on a long flight is not known here.',
      rich: 1,
      src: `${sure}</p>${kinTo(
        'Same build, another family',
        kin.map(b => ['bird/' + b.id, b.c]),
      )}<p>`,
      home: birdField(s, BD),
      among: BD.filter(b => !b.no && b !== s).map(b => b.v),
    });
  const bins = new Array(64).fill(0);
  BD.forEach(b => {
    if (!b.no) bins[Math.min(63, Math.floor((b.v / 17) * 64))]++;
  });
  const mx = Math.sqrt(Math.max(...bins)),
    X = v => Math.min(1, v / 17) * 400;
  workPage({
    crumb: [['The book', '#'], ['Stay up', '#law/fly'], [s.c]],
    next: ['Next bird: ' + nx.c, '#bird/' + nx.id],
    left: `<p class="fg" id="lk"></p><h1>${esc(s.c)}</h1><p class="say">${s.c !== s.n ? `<em>${esc(s.n)}</em>. ` : ''}${esc(say)}${cruise && ' ' + cruise}</p>${birdField(s, BD)}${LADDER}<p class="sure">${sure}</p><div class="kn"><h3>Same build, another family</h3><div class="kin">${kin.map(b => `<a class="th" href="#bird/${b.id}"><span class="im lt" data-b="${b.id}"></span><b>${esc(b.c)}</b></a>`).join('')}</div><a class="ln" href="#law/fly">See all ${BD.length.toLocaleString('en-US')} at once</a></div>`,
    foot: `<div class="dist"><h3>How fast the others must go</h3><svg class="strip" viewBox="0 0 400 54" preserveAspectRatio="none" aria-hidden="true">${bins.map((n, i) => (n ? `<rect x="${(i * 6.25).toFixed(1)}" y="${(44 - (Math.sqrt(n) / mx) * 42).toFixed(1)}" width="5.2" height="${((Math.sqrt(n) / mx) * 42).toFixed(1)}"/>` : '')).join('')}<path d="M0 44H400"/><path class="mk" d="M${X(s.v).toFixed(1)} 0V48"/><path class="e" d="M${X(15).toFixed(1)} 0V54"/></svg><p class="st"><span>0</span><span style="left:${(X(15) / 4).toFixed(1)}%">15 m/s</span></p></div>`,
  });
  setTimeout(thumbs, still ? 0 : 900);
}
lay();
try {
  P = press(cv);
} catch (e) {
  document.body.classList.add('flat');
  console.warn(e);
}
go();
requestAnimationFrame(tick);
window.__b = {
  picks: () => [PICK, BPICK, DPICK].map(L => L.map(q => q.s.id)),
  trees: SP,
  animals: AN,
  birds: BD,
  thumbs,
  get trio() {
    return trio;
  },
  grow,
  pull,
  pens,
  get cloud() {
    return cloud;
  },
  get C() {
    return C;
  },
  get p() {
    return p;
  },
  get step() {
    return step;
  },
  get seam() {
    return seam;
  },
  get spread() {
    return spreadNow();
  },
  mini: (...a) => mini2(...a),
  pic: (c, i, q, v) => (c.frame ? c.frame(i, q, v) : dive(c, i, v, q)),
  view: () => view,
  ORDER,
  EV,
  LAWS,
  GIVE,
  toStep,
  turn,
  size: x => {
    z = x;
    rows();
    again();
  },
  get lawOn() {
    return lawOn;
  },
  law(i) {
    lawOn = i;
    lowHtml();
    rows();
  },
  pics() {
    pump(1);
    rungs.all && rungs.all();
  },
  setK,
  draw() {
    pump(1);
    rungs.all && rungs.all();
    shootNow = false;
    fade = null;
    seam = seamT;
    cut();
    sharp = 0;
    shoot();
    place();
    P.print({ w: W, h: H, dpr, seam: seam * (L.ax ? H : W), ax: L.ax });
  },
  split: x => {
    seam = seamT = x;
    cut();
  },
};
