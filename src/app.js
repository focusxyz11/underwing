import MOTH from './moth.svg';
import { press } from './draw/press.js';
import { dive } from './draw/frames.js';
import { ASKS, askOf, inOrder, askPage } from './asks.js';
import { lone, begin, open, kindOf, nameOf, weigh } from './chains/splice.js';
import LEAN from './data/proofs.json';
import FIT from './data/contracts.json';
import EV from './data/joins.json';
import { wholeOf } from './facts.js';
import { BODY, bodyOf } from './bodies.js';
import DATA from './data/laws.json';
import { SP, PT, PICK, STAT, LIM, byTree, treeChain, plant, len } from './laws/trees.js';
import { AN, BT, BPICK, NL, ND, rule, kg, wid, byAn, boneChain, bone1, runs } from './laws/bones.js';
import { BD, BPT, DPICK, byBird, birdChain, going, stand, need, kg as bkg, m2, ms, near as alike, VFLY } from './laws/birds.js';
import { FI, PILE, FPICK, BEST, byFish, fishChain, swimmer, fishLike, floor, within, dear } from './laws/fish.js';
import { SM, SPT, SPICK, WAY, bySmall, smallChain, rod, smallLike, wide, time, used, FROM } from './laws/small.js';
import {
  BU,
  BUPT,
  BUPICK,
  byBurn,
  burnChain,
  burnLike,
  among,
  wt,
  watt,
  days,
  size,
  MAMMAL,
  COLD,
  FITS,
  FROM as FIRE,
} from './laws/burn.js';
import {
  HB,
  HBPT,
  HBPICK,
  FB,
  LIFE,
  PACE,
  byBeat,
  beatChain,
  beatLike,
  bpm,
  bn,
  secs,
  years,
  seen as beatSeen,
  srcOf,
  FROM_LIFE,
  lifeOf,
  doing,
  MIDDLE,
} from './laws/beat.js';
import {
  SL,
  SLPT,
  SLPICK,
  FS,
  bySleep,
  sleepChain,
  sleepLike,
  slept,
  hours,
  brainwt,
  wokeBy,
  paperOf,
  NOTES,
  mins as costs,
} from './laws/sleep.js';
import {
  EY,
  EYPT,
  EYPICK,
  FE,
  byEye,
  eyeChain,
  eyeLike,
  eyeSeen,
  long as eyeLong,
  ball as eyeBall,
  um as eyeUm,
  stripes,
  likeFly,
  least,
  finest,
  TABLE as EYETABLE,
  MOTH as SPAN,
  AWAY,
} from './laws/see.js';
import { EA, EAPT, EAPICK, FA as FH, byEar, earChain, earLike, earSeen, usualTone, tone, way, late, waves, EARS } from './laws/hear.js';
import { WH, byWhole, wholeId, PART as PARTS } from './laws/whole.js';
import { wholePage } from './whole.js';
import {
  NO,
  NOPT,
  NOPICK,
  FA as FN,
  byNose,
  smellChain,
  smellLike,
  noseSeen,
  NOSES,
  SCENTS,
  OURS,
  reach,
  thin,
  count,
  far,
} from './laws/smell.js';
import {
  WA,
  WAPT,
  WAPICK,
  FK as FW,
  byWalk,
  walkChain,
  walkLike,
  walkSeen,
  FILMS,
  usual,
  legs,
  time as strideTime,
  pace,
  down,
} from './laws/walk.js';
import { amble } from './amble.js';
import { dots } from './draw/dots.js';
import { DV, DVPT, DVPICK, FD, byDive, diveChain, diveLike, linkOf, min as mins, timed, lasts } from './laws/dive.js';
import { OB, OBPT, OBPICK, byOne, oneChain, oneLike } from './laws/one.js';
import { LU, LUPT, LUPICK, FA, LAND, SEA, WORLD, byBreath, breathChain, breathLike, rate, wait, airOf } from './laws/breath.js';
import { look, parts } from './looks.js';
import { PAPER } from './insects.js';
import { REACH, byReach, reachChain } from './laws/reach.js';
import {
  trickOf,
  birdField,
  treeField,
  animalField,
  fishField,
  smallField,
  burnField,
  beatField,
  breathField,
  diveField,
  sleepField,
  eyeField,
  earField,
  noseField,
  walkField,
  homeField,
} from './field.js';
import { spread, now as spreadNow } from './spread.js';
import { joined } from './joined.js';
import HOMES from '../data/homes.json';
import WILD from './data/homes.json';
import { provedPage } from './proved.js';
import { cover } from './cover.js';
import { kinds } from './laws/kin.js';
import './draw/kin.js';
import { forms } from './lives.js';
import { creditsPage } from './credits.js';
import CREDITS from '../CREDITS.md';
import { GROUPS, WALKERS, middle } from './laws/bigger.js';
import { MADE, KINDS, built as builtOf, madeChain, codeOf, readCode, typed, fitting, mustBe, HALF, HARD } from './laws/made.js';
/* global REPO: the address of the project, from package.json */
const $ = s => document.querySelector(s),
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  still = matchMedia('(prefers-reduced-motion: reduce)').matches,
  esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LAWS = inOrder([
    ...DATA.laws.filter(q => q.id !== 'stand'),
    { id: 'span', n: 'Reach wide', eq: 'sag ∝ W L³ ÷ (E w t³)', L: [], reach: 1 },
    { id: 'stand', n: 'Stand tall', eq: 'H = 0.79 (E ÷ ρ)^⅓ D^⅔', L: [], many: 'tree' },
    { id: 'carry', n: 'Carry weight', eq: 'width = 5.2 mm × M^0.35', L: [], many: 'animal' },
    { id: 'see', n: 'See sharply', eq: 'angle = grain ÷ depth', L: [], many: 'see' },
    { id: 'hear', n: 'Hear high', eq: 'waves = way ÷ wave', L: [], many: 'hear' },
    { id: 'walk', n: 'Walk on a swinging leg', eq: 'stride ∝ √ leg', L: [], many: 'walk' },
    { id: 'smell', n: 'Smell far', eq: 'distance = √(scent ÷ (wind × needed))', L: [], many: 'smell' },
    { id: 'fly', n: 'Stay up', eq: 'v = √(2 M g ÷ (ρ S 1.6))', L: [], many: 'bird' },
    { id: 'swim', n: 'Shaped to swim', eq: 'cost = ∛f (1 + 1.5 ÷ f^1.5 + 7 ÷ f³)', L: [], many: 'fish' },
    { id: 'breathe', n: 'Breathe through the skin', eq: 't = r² ÷ 6 D', L: [], many: 'small' },
    { id: 'burn', n: 'Burn slowly', eq: 'fire ∝ weight^¾', L: [], many: 'burn' },
    { id: 'beat', n: 'Beat slowly', eq: 'pulse ∝ 1 ÷ weight^¼', L: [], many: 'beat' },
    { id: 'breath', n: 'Breathe slowly', eq: 'breaths ∝ 1 ÷ weight^¼', L: [], many: 'breath' },
    { id: 'dive', n: 'Stay under', eq: 'time ∝ oxygen on board × weight^¼', L: [], many: 'dive' },
    { id: 'sleep', n: 'Sleep it off', eq: 'asleep ÷ awake ∝ 1 ÷ brain^¼', L: [], many: 'sleep' },
  ]),
  lawOf = {},
  fact = {};
LAWS.forEach(q =>
  q.L.forEach(a => {
    lawOf[a.i] = q;
    fact[a.i] = a;
  }),
);
const ORDER = LAWS.flatMap(q => q.L.map(a => a.i)),
  LIVES = new Set(ORDER.map(i => fact[i].n)).size,
  kd = i => {
    const [k, l] = i.split('/');
    return kindOf(k, l);
  };
// the first lives were drawn once, into ink.webp and plan.webp, in this order; any other is drawn when it is seen
const SHEET = Object.entries({
    layers: 'peacock tetra begonia morpho longhorn',
    twist: 'pollia jewel scorpion mantis arapaima',
    bumps: 'springtail lotus pansy rose taro earleaf moth glasswing cicada shark',
    hairs: 'hoverfly leafbeetle spider gecko',
    suckers: 'octopus clingfish remora midge',
    movers: 'cone dandelion wheat stork pod',
    jumpers: 'froghopper planthopper lantern leaproach stickhopper',
    shakers: 'mouse rat dog bear',
    cells: 'eel catfish ray elephant',
    wings: 'maple humming mahogany buddha monarch skimmer moth hoverfly',
    branches: 'sponge hopper lungs pig person oak',
    tubes: 'deer ptero bluecrab locust vulture bamboo',
    bricks: 'abalone oyster topshell',
  }).flatMap(([k, l]) => l.split(' ').map(a => k + '/' + a)),
  im = (i, p) => {
    const k = SHEET.indexOf(i);
    if (k < 0) return spot('whole/' + i, p);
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
  crush: 'pressure',
  lighten: 'lightness',
  line: 'strength',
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
  hov = null,
  dirty = true,
  L = {};
function lay() {
  W = innerWidth;
  H = innerHeight;
  // a phone on its side has room for both sheets, side by side
  ph = W < 820 || (view.v === 'spread' && H < 500);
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
  if (ph && view.v === 'spread') {
    const side = W > H;
    L = { ax: side ? 0 : 1, S: 0, cx: W / 2, cy: H - 40, home: side ? 0.42 : cl(H * 0.4, 236, 380) / H };
    document.body.classList.toggle('side', side);
  }
  const s = document.documentElement.style;
  s.setProperty('--seam', L.home * 100 + '%');
  s.setProperty('--home', L.home * (L.ax ? H : W) + 'px');
  s.setProperty('--S', L.S + 'px');
  s.setProperty('--cy', L.cy + 'px');
  s.setProperty('--low', L.cy + L.S / 2 + 'px');
}
const lim = () => (view.v === 'book' || (view.v === 'spread' && !ph) ? [0.5, 0.5] : [0, 1]);
function cut() {
  const a = (seam * 100).toFixed(3) + '%',
    b = ((1 - seam) * 100).toFixed(3) + '%';
  // on a phone each sheet ends at the fold, and scrolls on its own
  const own = ph && view.v === 'spread';
  document.documentElement.style.setProperty('--fold', (seam * (L.ax ? H : W)).toFixed(1) + 'px');
  if (own) ink.style.clipPath = blue.style.clipPath = 'none';
  else ink.style.clipPath = L.ax ? `inset(0 0 ${b} 0)` : `inset(0 ${b} 0 0)`;
  if (!own) blue.style.clipPath = L.ax ? `inset(${a} 0 0 0)` : `inset(0 0 0 ${a})`;
  const at = seam * (L.ax ? H : W);
  knob.style.transform = L.ax
    ? `translate(${W - 34}px,${cl(at, 26, H - 26)}px)`
    : `translate(${cl(at, 26, W - 26)}px,${view.v === 'law' ? H * 0.8 : L.cy}px)`;
  knob.setAttribute('aria-valuenow', Math.round(seam * 100));
}
/* pictures */
// the one that is touched, drawn large in the cloud
let shootNow = true;
const again = () => (shootNow = dirty = true),
  shoot = () => hov?.f.forEach((f, i) => P.shoot(i, f.k, f.s, Math.round(hov.at[i][2] * 2 * dpr))),
  place = () => {
    for (const i of [0, 1]) {
      const a = hov?.at[i];
      P.S[i].A[0] = a ? 1 : 0;
      P.S[i].A[1] = 1;
      if (a) P.S[i].R = [...a, 0];
    }
  };
let before = 0;
function tick(at = 0) {
  // by the clock, not by the frame: a slow phone moves the fold as fast as a quick one
  const part = 1 - Math.exp(-Math.min(at - before, 400) / 110);
  before = at;
  if (Math.abs(seamT - seam) > 0.0004) {
    seam = still ? seamT : seam + (seamT - seam) * part;
    cut();
    dirty = true;
  } else if (seam !== seamT) {
    seam = seamT;
    cut();
    dirty = true;
  }
  if (dirty && P && !window.__hold) {
    dirty = false;
    if (shootNow && hov) {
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
// the life that shows a law today, its picture in ink, and its own chain
const day = Math.floor(Date.now() / 864e5);
function lawFace(q) {
  if (q.reach) {
    const r = REACH[day % REACH.length];
    return { id: 'reach/' + r.id, n: r.c, href: '#reach/' + r.id, pic: () => spot('reach/' + r.id), C: () => reachChain(r) };
  }
  if (!q.many) {
    const a = q.L[day % q.L.length];
    return { id: a.i, n: a.n, href: '#life/' + a.i, pic: () => im(a.i), C: () => lone(a.i) };
  }
  const M = MANY[q.many],
    P = M.A.pick.map(p => p.s).filter(s => s.c !== s.n),
    s = P[day % P.length],
    id = M.A.pre + s.id;
  return { id, n: s.c, href: '#' + id, pic: () => ({ tree: ti, animal: bi })[q.many]?.(s) || spot(id), C: () => M.chain(s) };
}
// where a law stands in the book: under its question
const under = q => [askOf(q.id).q, '#ask/' + askOf(q.id).id],
  ways = q => (q.reach ? REACH.length : q.many ? MANY[q.many].S.length : q.L.length);
function book() {
  document.title = 'Underwing: same trick, many lives';
  cover({
    ink,
    blue,
    MOTH,
    LAWS,
    ASKS,
    lawFace,
    MANY,
    REACH,
    HOMES,
    EV,
    im,
    ti,
    bi,
    spot,
    kinds,
    still,
    ph: () => ph,
    thumbs: () => setTimeout(startPics, 0),
  });
}
function lawPage(q) {
  document.title = q.n;
  const pad = ph ? { l: 44, r: 44, t: 150, b: H * 0.3 } : { l: W * 0.085, r: W * 0.085, t: H * 0.17, b: H * 0.26 },
    w = W - pad.l - pad.r,
    h = H - pad.t - pad.b,
    sx = x => pad.l + w * (q.xl ? Math.log(x / q.xr[0]) / Math.log(q.xr[1] / q.xr[0]) : (x - q.xr[0]) / (q.xr[1] - q.xr[0])),
    sy = y => pad.t + h * (1 - (q.yl ? Math.log(y / q.yr[0]) / Math.log(q.yr[1] / q.yr[0]) : (y - q.yr[0]) / (q.yr[1] - q.yr[0])));
  const seen = c =>
      c
        .filter(c => c[0] >= q.xr[0] * 0.999 && c[0] <= q.xr[1] * 1.001)
        .map(c => [sx(c[0]), sy(c[1])])
        .filter(c => c[1] > pad.t - 30 && c[1] < H - pad.b + 30),
    D = seen(q.c),
    // some laws have a second line, for another way to make the same thing
    D2 = q.c2 ? seen(q.c2) : [],
    path = [D, D2]
      .filter(D => D.length)
      .map(D => 'M' + D.map(c => c.map(a => a.toFixed(1)).join(' ')).join('L'))
      .join(''),
    s = ph ? (q.L.length > 10 ? 60 : 74) : q.L.length > 10 ? 104 : q.L.length > 6 ? 124 : 146;
  const hb = ph ? 46 : 46,
    N = q.L.map((a, i) => ({ a, x: sx(a.x), y: sy(a.y) })).sort((a, b) => a.x - b.x);
  let sd = N.length && N[0].y > H * 0.5 ? -1 : 1;
  N.forEach((n, i) => {
    const k = D.findIndex(c => c[0] >= n.x),
      a = D[Math.max(0, k - 1)] || [n.x - 1, n.y],
      b = D[Math.min(D.length - 1, Math.max(1, k + 1))] || [n.x + 1, n.y],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    n.nx = (b[1] - a[1]) / l;
    n.ny = -(b[0] - a[0]) / l;
    // between two lines, each life hangs beneath its own
    n.sd = D2.length ? (n.ny > 0 ? 1 : -1) : i % 2 ? -sd : sd;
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
      // off the dots of the others, and off the lines
      for (const m of N) {
        const dx = n.px - m.x,
          dy = n.py + hb * 0.5 - m.y,
          ox = s * 0.6 - Math.abs(dx),
          oy = (s + hb) * 0.52 - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          if (ox < oy) n.px += (Math.sign(dx) || 1) * ox * 0.12;
          else n.py += (Math.sign(dy) || 1) * oy * 0.12;
        }
      }
      for (const c of D2.length ? [...D, ...D2] : D) {
        const dx = n.px - c[0],
          dy = n.py + hb * 0.3 - c[1],
          ex = s * 0.56 - Math.abs(dx),
          ey = s * 0.5 + hb * 0.5 - Math.abs(dy);
        if (ex > 0 && ey > 0) {
          n.px += n.nx * n.sd * Math.min(ex, ey) * 0.05;
          n.py += n.ny * n.sd * Math.min(ex, ey) * 0.05;
        }
      }
      n.px = cl(n.px, Math.max(46, s * 0.62), W - Math.max(46, s * 0.62));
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
        `<a class="pt" href="#life/${n.a.i}" style="left:${(n.px - s / 2).toFixed(1)}px;top:${(n.py - s / 2).toFixed(1)}px;width:${s}px">${im(n.a.i, pl)}<b>${esc(n.a.n)}${pl ? `<i>${esc(numS(n.a.x, q.xu))}${ph ? '<br>' : ' · '}${esc(numS(n.a.y, q.yu))}</i>` : ''}</b></a>`,
    ).join('');
  document.documentElement.style.setProperty('--lx', Math.max(0.5, lawPage.at) * 100 + '%');
  const k = LAWS.indexOf(q),
    nx = LAWS[(k + 1) % LAWS.length];
  ink.innerHTML =
    crumbs(['The book', '#'], under(q), [q.n]) +
    svg(0) +
    pics(0) +
    `<div class="lw-l"><h1>${esc(q.n)}</h1><p>${q.L.length === 1 ? 'One life so far.' : `${q.L.length} lives, one law. Each stands at its own number.`}</p></div>`;
  blue.innerHTML =
    `<nav class="crumb r"><a href="#law/${nx.id}">Next law: ${esc(nx.n)}</a></nav>` +
    svg(1) +
    pics(1) +
    `<div class="lw-r"><p class="eq">${esc(q.eq)}</p><p>Across: ${esc(q.xn)}${q.xu ? ' (' + esc(q.xu) + ')' : ''}. Up: ${esc(q.yn)}${q.yu ? ' (' + esc(q.yu) + ')' : ''}.</p>${q.say ? `<p>${esc(q.say)}</p>` : ''}<p class="sm">A full dot was measured. A ring was calculated.</p></div>`;
}
/* ================= one law, opened ================= */
const cap = s => s[0].toUpperCase() + s.slice(1),
  uniqBy = (L, f) => L.filter((a, i) => L.findIndex(b => f(b) === f(a)) === i),
  href = u => `<a class="ln" href="${esc(u[1])}" target="_blank" rel="noopener">${esc(u[0])}</a>`;
const BAS = { M: 'measured', C: 'calculated', G: 'our guess ≈', U: 'unknown' };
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
    nb = band(C, i);
  return `<div class="p1"><p class="big eq">${esc(l.eq)}</p><p id="ln" class="eq"></p><h3>Taken on trust ≈</h3><p>${esc(l.assume || 'Nothing more.')}</p>${take ? `<h3>It can take</h3><p>${esc(cap(take.replace(/^unknown: /, 'an unknown range: ')))}.${lm ? ` Limit: ${esc(lm[0])} (${BAS[lm[1]]}).` : ''}${op ? ` Not known: ${esc(op.replace(/^only/, 'whether it holds elsewhere; only'))}.` : ''}</p>` : ''}<h3>From</h3><p>${
    uniqBy((l.src || []).filter(Boolean), u => u[1])
      .map(href)
      .join(', ') || 'Plain geometry.'
  }</p></div>
 <div class="p2"><h3>${l.lean ? '✓ Proved by Lean, for every fraction' : '≈ Not proved'}</h3><p class="cl">${esc(l.proves || '')}</p>${l.k === 2 ? `<p><b>Do the values fit?</b> ${esc(fitSay(C.id))}</p>` : ''}${nb ? `<p>${nb}</p>` : ''}${t ? `<pre tabindex="0">${esc(t)}${tw ? '\n\n' + esc(tw) : ''}${l.k === 2 ? '\n\n' + esc(LEAN.every_value_fits || '') : ''}</pre>` : ''}<p class="fo"><button id="cl">Back to the curve</button><a class="ln" href="#proofs">Everything Lean has checked</a></p></div>`;
}
// what the number is as printed, and what Lean found when it worked it out from the measurements
function band(C, i) {
  const M = MANY[C.id.split('/')[0]],
    r = M && M.num(i, C.f(begin(C)), C);
  if (!r) return null;
  const [x, e, u] = r,
    d = Math.max(0, -Math.floor(Math.log10(e) + 1e-9)),
    f = y => (y >= 1e4 ? Math.round(y).toLocaleString('en-US') : Math.max(0, y).toFixed(d));
  return `Lean also worked out ${M.its}’s own number, with nothing rounded: between <span class="mo">${f(x - e)}</span> and <span class="mo">${f(x + e)}</span>${u}. It did so for all ${M.S.length.toLocaleString('en-US')} ${M.n}.`;
}
/* the small pictures are drawn on the spot, one at a time */
let mini = null;
const getMini = () => {
  if (!mini) {
    const c = document.createElement('canvas');
    mini = { c, p: press(c, { keep: 1, alpha: 1 }) };
  }
  return mini;
};
/* everything that Lean has checked, as pictures */
// small drawings of all that a statement is about: the lives that share it, each a way in
const faceOf = who => {
  const one = w => {
    const g = Object.values(MANY).find(m => m.whole === w);
    if (g) return `<a href="#law/${g.A.id}" title="${g.S.length.toLocaleString('en-US')} ${g.n}">${g.face()}</a>`;
    if (lawOf[w]) return `<a href="#life/${w}" title="${esc(fact[w].n)}">${im(w)}</a>`;
    if (/^(reach|made|fish|small|burn|beat|breath|one|dive|sleep|see|hear|smell|walk)\//.test(w))
      return `<a href="#${w}"><span class="im"><canvas data-m="${w}"></canvas></span></a>`;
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
  document.title = 'What is proved';
  provedPage({
    ink,
    blue,
    crumbs,
    face: faceOf,
    pics: () => setTimeout(startPics, 30),
    trees: Object.values(MANY)
      .reduce((a, m) => a + (m.sums || 2) * m.S.length, 0)
      .toLocaleString('en-US'),
  });
}
function whole(w) {
  view.w = wholePage(w, {
    ink,
    blue,
    LAWS,
    MANY,
    WH,
    crumbs,
    esc,
    cap,
    wt,
    ph,
    draw: (e, f) => P && P.has(f.k) && (mini2(e, f, 1), stroll(e, f)),
    one: byOne[w.id],
    look: w => beatSeen(w.s, w.M),
    next: WH[(w.i + 1) % WH.length],
    find: WH.map(a => `<option value="${esc(a.c)}">${a.c !== a.n ? esc(a.n) : ''}</option>`).join(''),
  });
}
function creditPage() {
  document.title = 'Whose work this is';
  creditsPage({ ink, blue, crumbs, face: faceOf, md: CREDITS, repo: REPO });
  setTimeout(startPics, 30);
}
// a life whose steps all have a working drawing: one spread, two sheets
function spreadPage(id, c) {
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
    trick: trickOf(id),
    seen: a.s,
    src: `${esc(cap(a.b))}. ${a.u.map(href).join(', ')}${BODY[id] ? `. Its body: ${BODY[id].src.map(href).join(', ')}${['shark', 'fish'].includes(BODY[id].kind) ? '; how thick from side to side, a guess ≈' : ''}` : ''}`,
    gives: Object.entries(GIVE[id] || {}).map(([w, l]) => [w, l.length, '#join/' + l[0].id]),
    wrong: wrong(a.n),
    home: homeField(HOMES[id], WILD[id], href, BD),
    size: sizeOf,
    law: i => lawText(c, i),
    draw: (e, i, q, v, fast) => P && mini2(e, dive(c, i, v, q), 1, fast),
    body: bodyOf(id),
    // the step that shows the same body, and the colour that its chain gives it
    twin: BODY[id] && c.d.findIndex(d => (id.startsWith('layers') || id === 'bumps/cicada' ? d[0] === 'wing' : d[0] === 'body')),
    tint: id.startsWith('layers') && BODY[id] && dive(c, wholeOf(c, kd(id)), c.f(begin(c)), begin(c)).s.tint,
    whole: (e, f, fast) => P && P.has(f.k) && mini2(e, f, 1, fast),
    kinName: i => nameOf(i),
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
  const c = view.C;
  document.title = o.name;
  c.among = o.among;
  c.thick ||= (i, p, v) => (c.frame?.(i, p, v)?.gait ? ' Touch it: it walks, or it stands.' : '');
  const w = view.one && byWhole[wholeId(view.one)];
  spread({
    // one animal has a page where all of its laws stand together
    all: w ? [`#whole/${w.id}`, 'See it whole'] : null,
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
      if (!f || !P.has(f.k)) return;
      const large = e.closest('.stage');
      if (!large || amble.on?.e !== e) mini2(e, f, 1, fast);
      if (f.dots) dots(e, f.dots);
      if (large) stroll(e, f, fast);
    },
    ...o,
  });
}
const units = [
  [1e3, 'km'],
  [1, 'm'],
  [1e-2, 'cm'],
  [1e-3, 'mm'],
  [1e-6, 'µm'],
  [1e-9, 'nm'],
];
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
function joinPage(id, c) {
  const [A, b, B] = id.split('>'),
    w = WORD[b.split('.')[0]],
    l = GIVE[A][w];
  document.title = c.head || 'Joined';
  const at = l.findIndex(e => e.id === id),
    many = [...l.slice(at + 1), ...l.slice(0, at)].slice(0, 6);
  joined({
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
/* going places */
// the page that is open, without the numbers in its address
let opened;
function go() {
  const h = decodeURIComponent(location.hash.slice(1)),
    [v, ...r] = h.split('/'),
    id = r.join('/'),
    was = view.v;
  let own;
  opened = h.split('~')[0];
  hov = null;
  if (Object.hasOwn(MANY, v) && MANY[v].by[id]) view = { v: 'spread', id: h, one: MANY[v].by[id], many: MANY[v] };
  else if ((v === 'reach' && byReach[id]) || h === 'law/span') view = { v: 'spread', id: h, reach: byReach[id] || REACH[0] };
  else if (v === 'made' && (own = readCode(id))) view = { v: 'spread', id: h, made: own.m, own };
  else if (v === 'made') view = { v: 'book', start: 1 };
  else if (v === 'ask' && ASKS.some(a => a.id === id)) view = { v: 'book', ask: ASKS.find(a => a.id === id) };
  else if (v === 'whole') view = { v: 'book', whole: byWhole[id] || WH[day % 22] };
  else if (v === 'proofs' || v === 'credits') view = { v };
  else if (v === 'bigger') view = { v: 'law', id: v, big: 1, built: /^made/.test(id), pick: id.slice(5), q: { cloud: 1 } };
  // not a law of its own: three laws in one body
  else if (h === 'law/one') view = { v, q: { id, many: 'one' } };
  else if (v === 'law' && LAWS.some(q => q.id === id)) view = { v, q: LAWS.find(q => q.id === id) };
  else if (v === 'life' && lawOf[id]) view = { v: 'spread', id };
  else if (v === 'join' && EV.some(e => e[0] === id)) view = { v: 'spread', id, join: 1 };
  else view = { v: 'book' };
  if (view.v === 'spread')
    view.C = view.join
      ? open(id)
      : view.reach
        ? reachChain(view.reach)
        : view.many
          ? view.many.chain(view.one)
          : view.made
            ? madeChain(view.made)
            : lone(id);
  document.body.dataset.v = view.v;
  lay();
  // where the fold lies: beside the drawings on a computer, beneath them on a phone
  const [wide, tall] = { book: [0.5, 0.51], credits: [0.5, 0.6], proofs: [0.38, 0.5] }[view.v] || [L.home, L.home],
    home = ph ? tall : wide;
  document.documentElement.style.setProperty('--seam', home * 100 + '%');
  if (was !== view.v || !go.n) {
    seam = still ? home : view.v === 'book' ? home : cl(home + (ph ? 0.3 : 0.32));
    if (!go.n) seam = home;
  }
  seamT = home;
  go.n = 1;
  if (view.start) startPage();
  else if (view.ask) askPage(view.ask, { ink, blue, LAWS, faceOf: lawFace, ways, crumbs, esc, thumbs });
  else if (view.whole) whole(view.whole);
  else if (view.v === 'book') book();
  else if (view.v === 'proofs') proofsPage();
  else if (view.v === 'credits') creditPage();
  else if (view.big) {
    biggerPage();
    seamT = cloud.at;
    if (still) seam = seamT;
  } else if (view.v === 'law' && view.q.many) {
    cloudPage(MANY[view.q.many].A);
    seamT = cloud.at;
    if (still) seam = seamT;
  } else if (view.made) {
    for (const k of view.C.k) widen(k, view.own.p[k.id]);
    madePage(view.made);
  } else if (view.reach) reachPage(view.reach);
  else if (view.many) view.many.page(view.one);
  else if (view.v === 'law') {
    lawPage(view.q);
    seamT = lawPage.at;
    if (still) seam = seamT;
  } else if (view.join) {
    const c = view.C,
      whole = wholeOf(lone(c.Bid), kd(c.Bid)),
      t = c.segs.findIndex(s => s.part === 1 && s.j === whole);
    view.to = t >= 0 ? t : c.d.length - 1;
    joinPage(view.id, c);
  } else spreadPage(view.id, view.C);
  setTimeout(startPics, 30);
  blue.scrollTop = ink.scrollTop = 0;
  scrollTo(0, 0);
  cut();
  again();
}
document.addEventListener('input', e => {
  if (e.target.id === 'zb') grow(trio.top() ** (e.target.value / 1000), 1);
  if (e.target.id === 'zc') {
    trio.t = e.target.value / 1000;
    grow(trio.z, 1);
  }
});
/* the edge between drawing and plan, and the thing itself */
let g = null;
const near = e => {
  if (['book', 'proofs', 'credits', 'spread'].includes(view.v)) return 0;
  const at = seam * (L.ax ? H : W);
  return Math.abs((L.ax ? e.clientY : e.clientX) - at) < 16;
};
addEventListener('pointerdown', e => {
  if (e.button || e.target.closest('a,button:not(#seam),input,label,pre')) return;
  const s = e.target === knob || (ph && e.target.closest('.pass')) || near(e);
  const mk = view.big && trio.at.findIndex(a => Math.hypot(a[0] - e.clientX, a[1] - e.clientY) < (e.pointerType === 'mouse' ? 16 : 26));
  if (view.big && mk >= 0) g = { b: mk, o: trio.at[mk][0] - e.clientX, y: e.clientY, c: trio.c[mk] };
  else if (s) g = { s: 1, o: seam * (L.ax ? H : W) - (L.ax ? e.clientY : e.clientX) };
  else return;
  g.id = e.pointerId;
  if (s || !L.ax) e.preventDefault();
});
addEventListener('pointermove', e => {
  if (!g) {
    document.body.style.cursor = e.pointerType !== 'mouse' ? '' : near(e) ? (L.ax ? 'ns-resize' : 'ew-resize') : '';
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
  // let go, the fold comes to rest: all paper, both, or all blueprint
  if (g.s && ph && view.v === 'spread') seamT = [0, L.home, 1].reduce((a, b) => (Math.abs(b - seam) < Math.abs(a - seam) ? b : a));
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
// the ones on either side of the page that is open
const beside = d => {
  const next = (pre, L, a) => pre + (L[(L.indexOf(a) + d + L.length) % L.length].id ?? L[(L.indexOf(a) + d + L.length) % L.length]);
  return view.made
    ? next('made/', MADE, view.made)
    : view.reach
      ? next('reach/', REACH, view.reach)
      : view.many
        ? next(view.many.A.pre, view.many.S, view.one)
        : view.join
          ? null
          : next('life/', ORDER, view.id);
};
addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' && e.key !== 'Escape') return;
  const S = view.v === 'spread' && spreadNow();
  if (e.key === 'Escape') {
    if (S && S.shut()) return;
    if (view.v === 'book' && !view.start && !view.ask && cover.shut()) return;
    location.hash = view.join
      ? 'life/' + view.id.split('>')[0]
      : view.made
        ? 'bigger/made'
        : view.many
          ? 'law/' + view.many.A.id
          : S && !view.reach
            ? 'law/' + lawOf[view.id].id
            : '';
  } else if (S && !e.defaultPrevented && !e.target.closest('.pull,pre,#seam')) {
    const d = { ArrowUp: -1, ArrowDown: 1 }[e.key],
      b = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) {
      e.preventDefault();
      S.by(d);
    } else if (b && beside(b)) location.hash = beside(b);
  }
});
addEventListener('hashchange', go);
addEventListener('resize', () => {
  // the keyboard of a phone makes the window lower: somebody is typing, so nothing may move
  if (innerWidth === W && (innerHeight === H || document.activeElement?.matches('input:not([type="range"])'))) return;
  const a = view.v === 'spread' && spreadNow(),
    was = opened;
  // its address may still be a moment behind
  if (view.code) {
    clearTimeout(owned.t);
    save();
    try {
      history.replaceState(null, '', at1(view.code));
    } catch (x) {}
  }
  go();
  // turned on its side, the page keeps what was pulled; a page that opened at the same moment has numbers of its own
  const b = a && was === opened && spreadNow();
  if (!b) return;
  for (const k of ['p', 'step', 'to', 'sel', 'z', 'took']) if (k in a) b[k] = a[k];
  b.C.was = a.C.was;
  b.paint();
});
/* one law, thousands of plants or animals: every dot is one that was measured */
const cell = (c, j, pl) =>
    `<span class="im ${c}" style="background-position:${(j % 5) * 25}% ${(((Math.floor(j / 5) + (pl ? 2 : 0)) / 3) * 100).toFixed(3)}%"></span>`,
  pk = (j, pl) => cell('pk', j, pl),
  bk = (j, pl) => cell('bk', j, pl),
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
    `${NL} living animals and ${ND} dinosaurs${ph ? '. Touch a dot.' : ', one law. The width of its thigh bone tells what an animal weighs. Touch one to see it.'}`,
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
  cell: (j, pl) => spot('bird/' + DPICK[j].s.id, pl),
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
    `${BD.length.toLocaleString('en-US')} kinds of bird, ${ph ? 'how fast must each go? Touch a dot.' : 'one law: how fast must it go to stay up? Touch one to see it.'}`,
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
const spot = (id, pl) => `<span class="im"><canvas data-m="${id}"${pl ? ' data-p="1"' : ''}></canvas></span>`;
const FISH = {
  id: 'swim',
  h: 'Shaped to swim',
  pre: 'fish/',
  P: PILE,
  S: FI,
  pick: FPICK,
  cell: (j, pl) => spot('fish/' + FPICK[j].s.id, pl),
  first: 0,
  xr: [0.97, 28],
  yr: [0.36, 15],
  top: 15,
  at: [0.33, 0.175],
  lift: 26,
  fit: x => 10 ** floor(x),
  lines: [],
  // what each shape costs is the floor, and the fish lie on it like sand
  path: (sx, sy) =>
    `<path class="cv" d="M${Array.from({ length: 121 }, (_, i) => 1 * 26 ** (i / 120))
      .map(x => sx(x).toFixed(1) + ' ' + sy(10 ** floor(x)).toFixed(1))
      .join('L')}"/><path class="hf" d="M${sx(BEST).toFixed(1)} ${sy(10 ** 0.06).toFixed(1)}V${sy(10 ** 0.69).toFixed(1)}"/>`,
  words: () => [
    [ph ? 1.55 : 1.42, 10 ** 0.72, ph ? 'stout' : 'Stout: the wake pulls it back', 'start'],
    [ph ? BEST : BEST * 0.95, 10 ** 0.655, `cheapest: ${BEST.toFixed(1)} times as long as deep`, ph ? 'middle' : 'end'],
    [25, 10 ** 0.42, ph ? 'long' : 'Long: the skin rubs', 'end'],
  ],
  sub: () =>
    `${FI.length.toLocaleString('en-US')} kinds of freshwater fish. The curve is what each shape costs to push through water, and the fish lie in it like sand in a valley: ${Math.round(within(10) * 100)} in 100 cost less than a tenth more than the cheapest.${ph ? ' Touch a dot.' : ''}`,
  find: 'Find a fish',
  eg: 'pike, discus, eel',
  ax: 'Across: length for its depth. Curve: cost ≈.',
  foot: 'Fish of one shape lie on top of each other.',
  pl: s => dear(s.x) + ' ≈',
  of: s => [s.px, s.py],
  live: s => swimmer(s),
  say: s => [`${+s.E.toPrecision(2)} times as long as deep`, s.kin || s.fam, dear(s.x) + ' ≈'],
  one: () => 'Press Enter for its page.',
  big: s => -s.x,
  unit: 'fish',
  ring: null,
  z: 2.4,
};
const LEVELS = [1e-3, 1, 60].map(t => [Math.sqrt(24 * WAY * t), t === 60 ? '1 minute' : time(t)]);
const SMALL = {
  id: 'breathe',
  h: 'Breathe through the skin',
  pre: 'small/',
  P: SPT,
  S: SM,
  pick: SPICK,
  cell: (j, pl) => spot('small/' + SPICK[j].s.id, pl),
  first: 0,
  xr: [5e-8, 3e-2],
  yr: [4e-8, 1.6e-2],
  top: 1.2e-2,
  fit: x => x,
  lines: [[1, 'cv']],
  a0: 7e-6,
  a1: 7e-6,
  off: () => 12,
  t0: 'As wide as long: a ball',
  tp: 'a ball',
  t1: 'As wide as long: a ball',
  path: (sx, sy) =>
    LEVELS.map(
      ([w]) =>
        `<path class="hf" d="M${Math.max(24, sx(w) - W * 0.23).toFixed(1)} ${sy(w).toFixed(1)}L${(W - 24).toFixed(1)} ${sy(w).toFixed(1)}"/>`,
    ).join(''),
  words: () => LEVELS.map(([w, t], i) => [w * 0.62, w * 1.14, ph ? t : i ? `in ${t}` : `a breath reaches the middle in ${t}`, 'end']),
  sub: () =>
    `${SM.length.toLocaleString('en-US')} lives with no lungs and no blood: germs, spores, and the eggs of insects. ${ph ? 'How long does a breath take to soak in?' : 'Air can only wander in. Ten times wider, and it takes a hundred times as long.'}`,
  find: 'Find a small life',
  eg: 'E. coli, beetle, yeast',
  lift: 26,
  ax: 'Across: length. Up: width.',
  foot: 'Dashed: how long a breath takes to its middle ≈.',
  pl: s => time(s.t) + ' ≈',
  of: s => [s.l, s.w],
  live: s => rod(s),
  say: s => [
    wide(s.w) + ' wide',
    s.g === 'germ' ? s.kind : `${s.g === 'egg' ? 'egg' : 'spore'} of ${s.kind}`,
    `a breath takes ${time(s.t)} ≈`,
  ],
  one: () => 'Press Enter for its page.',
  big: s => s.w,
  unit: 'small lives',
  ring: null,
  z: 2,
};
const FIRES = {
  id: 'burn',
  h: 'Burn slowly',
  pre: 'burn/',
  P: BUPT,
  S: BU,
  pick: BUPICK,
  cell: (j, pl) => spot('burn/' + BUPICK[j].s.id, pl),
  first: 0,
  xr: [1.5e-9, 3e3],
  yr: [1e-9, 2e3],
  top: 1.2e3,
  fit: x => x ** 0.75,
  // the middle mammal, and the middle cold-blooded one
  lines: [
    [MAMMAL, 'cv'],
    [COLD, 'hf'],
  ],
  // where it would be if a bigger body burned as hard as a mouse in every part
  path: (sx, sy) => {
    const m = byBurn['mus-musculus'],
      b = Math.min(3e3, (1.2e3 * m.M) / m.B);
    return `<path class="hf" d="M${sx(m.M).toFixed(1)} ${sy(m.B).toFixed(1)}L${sx(b).toFixed(1)} ${sy((m.B / m.M) * b).toFixed(1)}"/>`;
  },
  words: () =>
    ph
      ? [
          [1.1e-3, 0.4, 'warm-blooded', 'end'],
          [0.85, 1.9e-4, 'cold-blooded', 'start'],
        ]
      : [
          [1.6e-9, 2e-5, 'the middle mammal', 'start'],
          [1.6e-9, 5e-9, 'cold-blooded', 'start'],
          [25, 800, 'if all burned as hard as a mouse', 'end'],
        ],
  sub: () =>
    `${BU.length.toLocaleString('en-US')} animals at rest, from a mite to a camel. ${ph ? 'How hard does each burn? Touch a dot.' : `Sixteen times the weight burns only about eight times as much. A cold-blooded one burns ${Math.round(MAMMAL / COLD)} times less.`}`,
  find: 'Find an animal',
  eg: 'camel, mouse, python',
  ax: 'Across: weight. Up: what it burns at rest.',
  foot: `Measured slopes, with relatives counted as relatives: ${FITS.mammals.kin.map(x => x.toFixed(2)).join(' to ')} for mammals, ${FITS.birds.kin.map(x => x.toFixed(2)).join(' to ')} for birds. The rule says 0.75.`,
  pl: s => watt(s.B),
  of: s => [s.M, s.B],
  live: s => look(s, s.M),
  say: s => [`${s.what}, weighs ${wt(s.M)}`, `burns ${watt(s.B)} at rest`, `each kilogram: ${watt(s.B / s.M)}`],
  one: () => 'Press Enter for its page.',
  big: s => s.M,
  unit: 'animals',
  ring: null,
  z: 3,
};
const HEARTS = {
  id: 'beat',
  h: 'Beat slowly',
  pre: 'beat/',
  P: HBPT,
  S: HB,
  pick: HBPICK,
  cell: (j, pl) => spot('beat/' + HBPICK[j].s.id, pl),
  first: 1,
  xr: [2.4e-3, 2.5e5],
  yr: [0.012, 9],
  top: 6,
  fit: x => (60 / PACE) * x ** 0.25,
  // the middle mammal, and the middle bird
  lines: [
    [1, 'cv'],
    [PACE / MIDDLE.bird.pace, 'cv soft'],
  ],
  words: () =>
    ph
      ? []
      : [
          [3.4e-3, 0.05, 'the middle mammal', 'start'],
          [5e-3, 0.25, 'the middle bird', 'start'],
        ],
  sub: () =>
    `${HB.filter(s => !s.bird).length} mammals, from a mouse to a blue whale, and ${HB.filter(s => s.bird).length} birds. ${ph ? 'How slow is each heart? Touch a dot.' : `Sixteen times the weight, half as many beats. Birds keep the same law on a slower beat: weight for weight a bird’s heart is larger, moves more blood each time, and beats less often. A long life holds about ${bn(LIFE)} beats in a mammal, and about ${bn(MIDDLE.bird.life)} in a bird ≈.`}`,
  find: 'Find an animal',
  eg: 'whale, human, ostrich',
  get ax() {
    return 'Across: weight. Up: time between beats.' + (ph ? '' : ' Rings: birds.');
  },
  get foot() {
    return ph
      ? `Rings: birds. Slope ${slope(FB.rate)}; the rule says −0.25.`
      : `Measured slope of the pulse: ${FB.rate.power.toFixed(2).replace('-', '−')} ± ${FB.rate.sure.toFixed(2)}, and ${FB.rate.kin.map(x => x.toFixed(2).replace('-', '−')).join(' to ')} with relatives counted as relatives. The rule says −0.25. The ${FB.bird.rate.n} birds give ${slope(FB.bird.rate)}. How calm an animal was changes its pulse, so the gap between the two lines is rough ≈.`;
  },
  pl: s => secs(60 / s.f),
  of: s => [s.M, 60 / s.f],
  live: s => beatSeen(s, s.M),
  say: s => [
    `${s.what}, weighs ${wt(s.M)}`,
    `its heart beats ${bpm(s.f)}`,
    s.beats
      ? `${bn(s.beats)} beats in its longest known life`
      : s.young
        ? 'it weighed less than half of what its kind does'
        : 'how long it can live is not in our source',
  ],
  one: () => 'Press Enter for its page.',
  big: s => s.M,
  unit: 'hearts',
  ring: i => !!HB[i].bird,
  z: 6,
};
const slope = f => `${f.power.toFixed(2).replace('-', '−')} ± ${f.sure.toFixed(2)}`;
const BREATHS = {
  id: 'breath',
  h: 'Breathe slowly',
  pre: 'breath/',
  P: LUPT,
  S: LU,
  pick: LUPICK,
  cell: (j, pl) => spot('breath/' + LUPICK[j].s.id, pl),
  first: 1,
  xr: [2.4e-3, 1.6e5],
  yr: [0.02, 500],
  top: 400,
  fit: x => (60 / LAND) * x ** 0.25,
  // the middle one on land, at sea, and among birds
  lines: [
    [1, 'cv'],
    [LAND / SEA, 'cv'],
    [LAND / WORLD.bird.pace, 'cv soft'],
  ],
  words: () =>
    ph
      ? []
      : [
          [3.4e-3, 0.115, 'the middle on land', 'start'],
          [3.4e-3, 1.15, 'the middle bird', 'start'],
          [3.4e-3, 3.1, 'the middle at sea', 'start'],
        ],
  sub: () =>
    `${LU.filter(s => !s.bird).length} mammals, from a shrew to a fin whale, and ${LU.filter(s => s.bird).length} birds. ${ph ? 'How long until the next breath? Touch a dot.' : 'Sixteen times the weight, half as many breaths. At sea it is a seventh as many as on land, each three times as deep ≈; in a bird a third as many, twice as deep, and in big birds still fewer.'}`,
  find: 'Find an animal',
  eg: 'dolphin, human, ostrich',
  get ax() {
    return 'Across: weight. Up: time between breaths.' + (ph ? '' : ' Rings: birds.');
  },
  get foot() {
    return ph
      ? 'Rings: birds.'
      : `Measured slope: ${slope(FA.land)} on land, ${slope(FA.sea)} at sea, ${slope(FA.bird.rate)} in birds; the rule says −0.25. With relatives counted as relatives it is ${FA.land.kin.map(x => x.toFixed(2).replace('-', '−')).join(' to ')} on land, so it is not settled. In birds it does not fit: many big ones live on water, and those breathe seldom.`;
  },
  pl: s => wait(60 / s.f),
  of: s => [s.M, 60 / s.f],
  live: s => beatSeen(s, s.M),
  say: s => [
    `${s.what}, weighs ${wt(s.M)}`,
    `it breathes ${rate(s.f)}`,
    `${s.r > 1.1 ? `${+s.r.toPrecision(2)} times as often as` : s.r < 0.9 ? `${+(1 / s.r).toPrecision(2)} times less often than` : 'as often as'} the middle ${s.bird ? 'bird' : s.sea ? 'at sea' : 'on land'}`,
  ],
  one: () => 'Press Enter for its page.',
  big: s => s.M,
  unit: 'chests',
  ring: i => !!LU[i].bird,
  z: 6,
};
// fire, heart and breath as one machine: how long a beat takes against how long a breath takes
const ONES = {
  id: 'one',
  then: 'breathe',
  h: 'One body',
  pre: 'one/',
  P: OBPT,
  S: OB,
  pick: OBPICK,
  cell: (j, pl) => spot('one/' + OBPICK[j].s.id, pl),
  first: 0,
  xr: [0.06, 16],
  // on a phone the hummingbird, the lowest of all, must still stand on the paper
  get yr() {
    return [ph ? 0.06 : 0.25, 260];
  },
  top: 230,
  fit: x => FA.beats.at * x,
  // as many beats to a breath: the middle on land, and at sea
  lines: [
    [1, 'cv'],
    [FA.dive.at / FA.beats.at, 'cv'],
  ],
  words: () =>
    ph
      ? []
      : [
          [0.068, 0.9, `the middle on land: ${+FA.beats.at.toPrecision(2)} beats`, 'start'],
          [0.068, 1.45, `the middle at sea: ${+FA.dive.at.toPrecision(2)} beats to a breath`, 'start'],
        ],
  sub: () =>
    ph
      ? 'Air comes in, blood carries it, the fire uses it. Touch a dot, then pull the animal bigger.'
      : `Air comes in, blood carries it, the fire uses it: three laws in one body. When the fire slows, breath and heart slow with it. ${OB.filter(s => !s.bird).length} mammals and ${OB.filter(s => s.bird).length} birds whose hearts and breaths were both counted. Open one, and pull it bigger.`,
  find: 'Find an animal',
  eg: 'dolphin, human, ostrich',
  get ax() {
    return ph ? 'Across: one beat. Up: one breath.' : 'Across: time between heartbeats. Up: time between breaths. Rings: birds.';
  },
  get foot() {
    return ph
      ? 'Rings: birds.'
      : 'Along a line, heart and breath slow down by the same share. The dots lie wide around it, for kinds differ in how deep they breathe: a line is the middle, not a law without exceptions.';
  },
  pl: s => `${+s.hb.toPrecision(2)} beats a breath`,
  of: s => [60 / s.h, 60 / s.f],
  live: s => beatSeen(s, s.M),
  say: s => [
    `${s.what}, weighs ${wt(s.M)}`,
    `a beat takes ${secs(60 / s.h)}, a breath ${wait(60 / s.f)}`,
    `${+s.hb.toPrecision(2)} heartbeats in each breath`,
  ],
  one: () => 'Press Enter for its page.',
  big: s => s.M,
  unit: 'bodies',
  ring: i => !!OB[i].bird,
  z: 9,
};
// the longest dive of each kind that was measured, against how long its oxygen would last a calm fire
const mid = FA => +FA.toPrecision(2),
  DIVES = {
    id: 'dive',
    h: 'Stay under',
    pre: 'dive/',
    P: DVPT,
    S: DV,
    pick: DVPICK,
    cell: (j, pl) => spot('dive/' + DVPICK[j].s.id, pl),
    first: 4,
    xr: [1.4e-2, 5e4],
    yr: [0.25, 420],
    top: 380,
    // as much oxygen for each kilogram as we take along, and a seal's three or four times of it, for the middle fire
    fit: x => lasts(byDive['homo-sapiens'].store, MAMMAL, x),
    lines: [
      [1, 'cv'],
      [byDive['leptonychotes-weddellii'].store / byDive['homo-sapiens'].store, 'hf'],
    ],
    words: () =>
      ph
        ? []
        : [
            [0.02, 3.3, 'with as much oxygen as we take along', 'start'],
            [0.02, 10.5, 'with as much as a Weddell seal', 'start'],
          ],
    sub: () =>
      ph
        ? 'How long can one breath last? Touch a dot.'
        : `${DV.length} mammals, from a mole to a sperm whale. The longest dive of ${FD.long.n} was measured. The lines say how long the oxygen on board would last at rest. Above them a diver must turn its own fire down.`,
    find: 'Find a diver',
    eg: 'seal, beaver, human',
    ax: 'Across: weight. Up: the longest dive.',
    get foot() {
      return ph
        ? 'A ring lives in the sea.'
        : `A ring lives in the sea. Measured slope of the longest dives: ${FD.long.power.toFixed(2)} ± ${FD.long.sure.toFixed(2)}. The rule alone says 0.25: big divers also take along more for each kilogram, and some calm their fire far below rest. For ${DV.filter(s => s.more).length} of them the source only says "more than". No longest dive of a killer whale is in our sources, so it has no dot.`;
    },
    pl: s => `${s.more ? 'over ' : ''}${timed(s.long)}`,
    of: s => [s.M, s.long || s.last],
    live: s => beatSeen(s, s.M),
    say: s => [
      `${s.what}, weighs ${wt(s.M)}`,
      s.long ? `its longest dive: ${s.more ? 'over ' : ''}${timed(s.long)}` : 'its longest dive is not in our sources',
      `at rest its oxygen lasts ${mins(s.last)} ≈`,
    ],
    one: () => 'Press Enter for its page.',
    big: s => s.M,
    unit: 'mammals',
    ring: i => DV[i].sea,
    z: 10,
  };
// two places, or whole: the number, and half a unit of its last place
const two = x => [+x.toPrecision(2), 0.5 * 10 ** (Math.floor(Math.log10(x) + 1e-12) - 1)],
  three = x => [+x.toPrecision(3), 0.5 * 10 ** (Math.floor(Math.log10(x) + 1e-12) - 2)],
  whole2 = x => (x < 9.95 ? two(x) : [Math.round(x), 0.5]);
// every large group: its lives, its law, its chain, its page, and which of its numbers Lean worked out again
// how many pairs of stripes in a degree, against the depth of one eye or the radius of the other kind: both in mm
const OUREYE = A => (0.643 * A * 1e3 * Math.PI) / 360 / byEye['homo-sapiens'].grain,
  FLYEYE = R => 1 / (2 * least(R, finest(R)));
const EYES = {
  id: 'see',
  h: 'See sharply',
  pre: 'see/',
  P: EYPT,
  S: EY,
  pick: EYPICK,
  cell: (j, pl) => spot('see/' + EYPICK[j].s.id, pl),
  first: 0,
  xr: [0.13, 90],
  yr: [0.02, 300],
  top: 300,
  // the pictures stand below the line of the many lenses
  fit: x => FLYEYE(x),
  lines: [],
  path: (sx, sy) => {
    const line = (a, b, f, c) => {
      let d = '';
      for (let i = 0; i <= 40; i++) {
        const x = a * (b / a) ** (i / 40);
        d += `${i ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(f(x)).toFixed(1)}`;
      }
      return `<path class="${c}" d="${d}"/>`;
    };
    return line(0.13, 90, FLYEYE, 'hf') + line(0.13, 90, OUREYE, 'cv');
  },
  words: () =>
    ph
      ? []
      : [
          [0.15, 1.3, 'one lens, grains like ours', 'start'],
          [88, 6.8, 'many lenses', 'end'],
        ],
  sub: () =>
    ph
      ? 'How fine a stripe can each eye see? Touch a dot.'
      : `${EY.filter(s => s.g === 'mammal').length} mammals, ${EY.filter(s => s.g === 'bird').length} birds and ${EY.filter(s => s.many).length} insects. An eye like ours that is twice as long can see twice as sharply. An eye of many lenses must be four times as large for that.`,
  find: 'Find an eye',
  eg: 'eagle, cat, bee',
  ax: 'Across: length of the eye. Up: pairs of stripes in a degree.',
  get foot() {
    return ph
      ? 'A ring has many lenses, and stands at its radius.'
      : `A ring has many lenses, and stands at its radius. With grains all alike the slope would be 1. Measured: ${slope(FE.mammals)} for mammals, ${slope(FE.birds)} for birds; counted as relatives ${FE.mammals.kin.map(x => x.toFixed(1)).join(' to ')} and ${FE.birds.kin.map(x => x.toFixed(1)).join(' to ')}. To see as we do, an insect would need eyes of about ${Math.round(likeFly(byEye['homo-sapiens'].v))} metres in radius ≈.`;
  },
  pl: s => stripes(s.v),
  of: s => [s.A, s.v],
  live: s => eyeSeen(s),
  say: s => [
    `${s.id === 'homo-sapiens' ? 'you, with an eye' : s.what + ', its eye'} ${s.many ? `bent like a ball of radius ${eyeBall(s.A)}` : `${eyeLong(s.A)} long`}`,
    `tells apart ${stripes(s.v)} ${ph ? '' : 'of stripes '}in a degree`,
    s.many || s.how === 'counted' ? 'worked out from how its eye is built' : s.id === 'homo-sapiens' ? 'people were asked' : 'it was asked',
  ],
  one: () => 'Press Enter for its page.',
  big: s => s.v,
  unit: 'eyes',
  ring: i => EY[i].many,
  z: 6,
  lift: 64,
};
// the highest tone that it hears, in kHz, against how long a sound needs from ear to ear, in millionths of a second
const HEARS = {
  id: 'hear',
  h: 'Hear high',
  pre: 'hear/',
  P: EAPT,
  S: EA,
  pick: EAPICK,
  cell: (j, pl) => spot('hear/' + EAPICK[j].s.id, pl),
  first: 2,
  at: [0.7, 0.21],
  xr: [30, 5000],
  yr: [0.62, 260],
  top: 260,
  // the pictures stand below both lines
  fit: t => Math.min(usualTone(t), t < 250 ? 1e3 / t : 1e9),
  lines: [],
  path: (sx, sy) => {
    const line = (a, b, f, c) =>
      `<path class="${c}" d="M${sx(a).toFixed(1)} ${sy(f(a)).toFixed(1)}L${sx(b).toFixed(1)} ${sy(f(b)).toFixed(1)}"/>`;
    return line(30, 5000, usualTone, 'cv') + line(30, 830, t => 1e3 / t, 'hf');
  },
  words: () =>
    ph
      ? []
      : [
          [31, 8, 'here one wave fits round the head', 'start'],
          [4900, 17.5, 'the usual', 'end'],
        ],
  sub: () =>
    ph
      ? 'How high does each animal hear? Touch a dot.'
      : `${EA.length} mammals that were asked. A wave longer than the head bends round it, and both ears hear nearly the same. To tell the side, a small head must hear high tones. ${FH.up.n} hear waves that fit round the head three times or more. Three that live in tunnels do not reach one.`,
  find: 'Find an animal',
  eg: 'mouse, cat, elephant',
  ax: 'Across: how long a sound needs from ear to ear. Up: the highest tone it hears.',
  get foot() {
    return ph
      ? 'A ring lives in tunnels.'
      : `A ring lives in tunnels, and cannot tell where a short sound comes from. If every head held as many waves, the slope would be −1. Measured, without the three: ${slope(FH.up).replace('-', '−')}; with relatives counted as relatives ${FH.up.kin.map(x => x.toFixed(1).replace('-', '−')).join(' to ')}. So a big head has waves to spare.`;
  },
  pl: s => tone(s.f),
  of: s => [s.t, s.f],
  live: s => earSeen(s),
  say: s => [`${way(s.d)} from ear to ear`, `hears up to ${tone(s.f)}`, `${waves(s.w)} ${s.sea ? 'through' : 'round'} the head`],
  one: () => 'Press Enter for its page.',
  big: s => s.t,
  unit: 'mammals',
  ring: i => EA[i].dig,
  z: 8,
  lift: 30,
};
// how long one stride lasts, in seconds, against how long the hind leg is, in metres
const WALKS = {
  id: 'walk',
  h: 'Walk on a swinging leg',
  pre: 'walk/',
  P: WAPT,
  S: WA,
  pick: WAPICK,
  cell: (j, pl) => spot('walk/' + WAPICK[j].s.id, pl),
  first: 0,
  at: [0.33, 0.175],
  xr: [0.11, 4.2],
  yr: [0.17, 4.6],
  top: 4.6,
  fit: usual,
  lines: [
    [1, 'cv'],
    [usual(1, FW.bird) / usual(1), 'cv soft'],
  ],
  ring: i => !!WA[i].bird,
  words: () => (ph ? [] : [[0.14, usual(0.14) * 3.7, 'four times the leg: twice the time', 'start']]),
  sub: () =>
    ph
      ? 'How long does each animal take for one stride? Touch a dot.'
      : `${WA.filter(s => !s.bird).length - 1} kinds of mammal and ${FW.bird.n} of bird, filmed when they walked as they liked, and people. A leg hangs from the hip like a weight on a string: four times as long, it swings half as often. An emperor penguin is as heavy as an emu, but its leg is not half as long, and it takes two strides while the emu takes one.`,
  find: 'Find an animal',
  eg: 'giraffe, penguin, human',
  ax: 'Across: how long its hind leg is. Up: how long one stride lasts. Rings: birds.',
  get foot() {
    return ph
      ? 'A dot is the middle of its films. Rings are birds.'
      : `The line is the swing of a leg, hurried as the middle walker does. Measured, the stride grows as leg^${FW.byleg[0].toFixed(2)}, somewhere between ${FW.byleg[1].toFixed(2)} and ${FW.byleg[2].toFixed(2)}; a swing says 0.5. The ${FW.own[0]} whose own leg was measured give ${FW.own[1].toFixed(2)}. The thin line is the same for birds: they give ${FW.bird.byleg[0].toFixed(2)}, between ${FW.bird.byleg[1].toFixed(2)} and ${FW.bird.byleg[2].toFixed(2)}. Where nobody measured the leg of a kind, it is lent by its bones or its relatives ≈.`;
  },
  pl: s => strideTime(s.T),
  of: s => [s.L, s.T],
  live: s => walkSeen(s),
  say: s => [`a leg of ${legs(s.L)}${s.lv ? ' ≈' : ''}`, `one stride in ${strideTime(s.T)}`],
  one: () => 'Press Enter for its page.',
  big: s => s.L,
  unit: 'walkers',
  z: 8,
  lift: 30,
};
// how far away it smells one and the same drop, in metres, against how finely it smells: one molecule of the scent in so many of the air
const SMELLS = {
  id: 'smell',
  h: 'Smell far',
  pre: 'smell/',
  P: NOPT,
  S: NO,
  pick: NOPICK,
  cell: (j, pl) => spot('smell/' + NOPICK[j].s.id, pl),
  first: 0,
  at: [0.7, 0.21],
  xr: [4e6, 1.6e12],
  yr: [0.03, 300],
  top: 300,
  fit: x => reach(thin(1) / x),
  lines: [[1, 'cv']],
  words: () => (ph ? [] : [[2.2e7, reach(thin(1) / 2.2e7) * 7, 'a hundred times finer: ten times as far', 'start']]),
  sub: () =>
    ph
      ? 'From how far does each animal smell the same drop? Touch a dot.'
      : `${NO.length} mammals that were asked, and one drop that smells of rancid butter. The wind carries the scent, and it spreads to the side and up. At twice the distance it fills four times the area. So the finest nose here needs ${Math.round(FN.finer / 1e3).toLocaleString('en-US')},000 times less than the dullest, but smells the drop only ${Math.round(Math.sqrt(FN.finer) / 10) * 10} times as far.`,
  find: 'Find an animal',
  eg: 'dog, mouse, human',
  ax: 'Across: how finely it smells, one molecule of the scent in so many of the air. Up: how far away it smells the drop.',
  get foot() {
    return ph
      ? 'The noses were measured, the metres worked out ≈.'
      : `The noses were measured; the metres are worked out from them, for a drop and a wind that we chose ≈, so all lie on one line. No nose is best at everything: of ${FN.both} scents that both were asked for, people smell ${FN.people} better than mice do.`;
  },
  pl: s => far(s.r),
  of: s => [thin(s.K), s.r],
  live: s => noseSeen(s),
  say: s => [`smells 1 in ${count(thin(s.K))}`, `the same drop from ${far(s.r)} ≈`],
  one: () => 'Press Enter for its page.',
  big: s => s.K,
  unit: 'mammals',
  z: 8,
  lift: 30,
};
// how many hours awake one hour of sleep pays for, against the weight; at 1 half of each day is slept
const NIGHTS = {
  id: 'sleep',
  h: 'Sleep it off',
  pre: 'sleep/',
  P: SLPT,
  S: SL,
  pick: SLPICK,
  cell: (j, pl) => spot('sleep/' + SLPICK[j].s.id, pl),
  first: 0,
  xr: [2.5e-3, 6e4],
  yr: [0.1, 24],
  top: 24,
  fit: x => x ** 0.1875 / FS.all.at,
  lines: [[1, 'cv']],
  path: (sx, sy) =>
    `<path class="hf" d="M${sx(2.5e-3).toFixed(1)} ${sy(1).toFixed(1)}L${sx(ph ? 6e4 : 30).toFixed(1)} ${sy(1).toFixed(1)}"/>`,
  words: () => (ph ? [] : [[0.003, 1.13, 'asleep half of each day', 'start']]),
  sub: () =>
    ph
      ? 'How long awake does an hour of sleep pay for? Touch a dot.'
      : `${SL.length} mammals, from a bat to an elephant. While it is awake a brain wears; asleep it mends. A bigger brain burns more slowly in every gram, so an hour of sleep keeps a big animal awake for longer ≈.`,
  find: 'Find a sleeper',
  eg: 'sloth, lion, bat',
  ax: 'Across: weight. Up: awake ÷ asleep.',
  get foot() {
    return ph
      ? 'A ring was measured in the wild.'
      : `A ring was measured in the wild. Measured slope: ${slope({ ...FS.all, power: -FS.all.power })}; the rule says 0.19. With relatives counted as relatives it is ${FS.all.kin.map(x => (-x).toFixed(2)).join(' to ')}, so it is not settled, and most kinds stand up to twice above or below the line. Kept by people an animal is safe and fed: a sloth sleeps 14 hours there, and ${+bySleep['bradypus-variegatus'].h.toPrecision(2)} in its forest.`;
  },
  pl: s => slept(s.h) + ' a day',
  of: s => [s.M, 1 / s.cost],
  live: s => beatSeen(s, s.M),
  say: s => [`${s.what}, weighs ${wt(s.M)}`, `sleeps ${slept(s.h)} a day`, `an hour awake costs it ${costs(60 * s.cost)} of sleep`],
  one: () => 'Press Enter for its page.',
  big: s => s.M,
  unit: 'mammals',
  ring: i => SL[i].s === 0,
  z: 6,
  lift: 46,
};
const MANY = {
  tree: {
    A: TREES,
    S: SP,
    by: byTree,
    chain: treeChain,
    page: s => treePage(s),
    whole: 'trees',
    n: 'trees',
    its: 'this tree',
    face: () => pk(1),
    num: (i, v) => (i === 2 ? [...whole2(v[3]), '%'] : i === 3 ? [...two(v[4]), ' times its size'] : null),
  },
  animal: {
    A: BONES,
    S: AN,
    by: byAn,
    chain: boneChain,
    page: s => bonePage(s),
    whole: 'animals',
    n: 'animals',
    its: 'this animal',
    face: () => bk(0),
    num: (i, v) => (i === 2 ? [...whole2(v[3]), '%'] : i === 3 ? [...two(v[4]), ' times its size'] : null),
  },
  bird: {
    A: BIRDS,
    S: BD,
    by: byBird,
    chain: birdChain,
    page: s => birdPage(s),
    whole: 'birds',
    n: 'birds',
    its: 'this bird',
    face: () => spot('bird/' + DPICK[5].s.id),
    num: (i, v) => (i === 1 ? [...whole2(v[2]), ' m/s'] : i === 2 ? [...two(v[3]), ' times its size'] : null),
  },
  fish: {
    A: FISH,
    S: FI,
    by: byFish,
    chain: fishChain,
    page: s => fishPage(s),
    whole: 'fish',
    n: 'fish',
    its: 'this fish',
    face: () => spot('fish/' + FPICK[0].s.id),
    num: (i, v) => {
      const x = i === 1 ? v[2] : i === 2 ? v[3] - 100 : null;
      return x == null
        ? null
        : [...(x < 0.095 ? [0.05, 0.05] : x < 9.95 ? [+x.toFixed(1), 0.05] : [Math.round(x), 0.5]), i === 1 ? '%' : '% extra'];
    },
  },
  small: {
    A: SMALL,
    S: SM,
    by: bySmall,
    chain: smallChain,
    page: s => smallPage(s),
    whole: 'the smallest lives',
    n: 'of the smallest lives',
    its: 'this one',
    face: () => spot('small/escherichia-coli'),
    num: (i, v) => {
      if (i === 1) return [...whole2(v[2]), '%'];
      if (i) return null;
      const [u, n] =
        v[1] >= 5400
          ? [3600, 'hours']
          : v[1] >= 90
            ? [60, 'minutes']
            : v[1] >= 0.995
              ? [1, 's']
              : v[1] >= 0.995e-3
                ? [1e-3, 'ms']
                : [1e-6, 'µs'];
      return [...two(v[1] / u), ' ' + n];
    },
  },
  beat: {
    A: HEARTS,
    S: HB,
    by: byBeat,
    chain: beatChain,
    page: s => beatPage(s),
    whole: 'the hearts',
    n: 'animals',
    its: 'this animal',
    sums: 4,
    face: () => spot('beat/homo-sapiens'),
    num: (i, v) => {
      if (i === 1) return v[2] >= 0.995 ? [...two(v[2]), ' s'] : [Math.round(v[2] * 1e3), 0.5, ' ms'];
      if (i === 2) {
        const [u, n] = v[3] >= 995 ? [1e3, ' litres'] : v[3] >= 0.995 ? [1, ' mL'] : [1e-3, ' µL'];
        return [...two(v[3] / u), n];
      }
      if (i === 3) return v[4] >= 0.0995 ? [...two(v[4]), ' J'] : [...two(v[4] * 1e3), ' mJ'];
      return i === 4 ? (v[5] >= 1.95 ? [...two(v[5]), ' years'] : [...two(v[5] * 12), ' months']) : null;
    },
  },
  breath: {
    A: BREATHS,
    S: LU,
    by: byBreath,
    chain: breathChain,
    page: s => breathPage(s),
    whole: 'the breaths',
    n: 'animals',
    its: 'this animal',
    sums: 4,
    face: () => spot('breath/tursiops-truncatus'),
    num: (i, v) => {
      if (i === 1 || i === 2) {
        const x = v[i + 1],
          [u, n] = x >= 995 ? [1e3, ' litres'] : x >= 0.995 ? [1, ' mL'] : [1e-3, ' µL'];
        return [...two(x / u), n];
      }
      return i === 3 ? [...two(v[4]), ' beats'] : i === 4 ? [...whole2(v[5]), '%'] : null;
    },
  },
  one: {
    A: ONES,
    S: OB,
    by: byOne,
    chain: oneChain,
    page: s => onePage(s),
    whole: 'the bodies',
    n: 'animals',
    its: 'this animal',
    sums: 5,
    face: () => spot('one/homo-sapiens'),
    num: (i, v) => {
      if (i === 0 || i === 2) {
        const x = v[i + 1],
          [u, n] = x >= 995 ? [1e3, ' litres'] : x >= 0.995 ? [1, ' mL'] : [1e-3, ' µL'];
        return [...two(x / u), n];
      }
      if (i === 3) return v[4] >= 99.5 ? [...two(v[4] / 60), ' minutes'] : [...two(v[4]), ' s'];
      return i === 1 ? [...whole2(v[2]), '%'] : i === 4 ? [...two(v[5]), ' times'] : null;
    },
  },
  sleep: {
    A: NIGHTS,
    S: SL,
    by: bySleep,
    chain: sleepChain,
    page: s => sleepPage(s),
    whole: 'the sleepers',
    n: 'mammals',
    its: 'this animal',
    // the years asleep only where a longest life is known
    sums: 3 + SL.filter(s => s.y).length / SL.length,
    face: () => spot('sleep/panthera-leo'),
    num: (i, v) =>
      i === 0
        ? v[1] >= 995
          ? [...two(v[1] / 1e3), ' kg']
          : v[1] >= 0.995
            ? [...two(v[1]), ' g']
            : [...two(v[1] * 1e3), ' mg']
        : i === 1
          ? v[2] >= 99.5
            ? [...two(v[2] / 60), ' hours']
            : [...two(v[2]), ' minutes']
          : i === 2
            ? [+v[3].toPrecision(3), 0.5 * 10 ** (Math.floor(Math.log10(v[3]) + 1e-12) - 2), ' hours']
            : v.length > 4
              ? v[4] >= 1.95
                ? [...two(v[4]), ' years']
                : [...two(v[4] * 12), ' months']
              : null,
  },
  see: {
    A: EYES,
    S: EY,
    by: byEye,
    chain: eyeChain,
    page: s => eyePage(s),
    whole: 'the eyes',
    n: 'eyes',
    its: 'this eye',
    // Lean works out the depth or the narrowest lens, the angle, the pairs, and the finest stripe
    sums: 4,
    face: () => spot('see/aquila-audax'),
    num: (i, v, C) => {
      if (i === 0) {
        const x = v[1];
        return C.facet
          ? [...two(x), ' µm']
          : x >= 99.5
            ? [...two(x / 10), ' cm']
            : [+x.toPrecision(3), 0.5 * 10 ** (Math.floor(Math.log10(x) + 1e-12) - 2), ' mm'];
      }
      if (i === 1) return v[2] >= 0.0995 ? [...two(v[2]), '°'] : [...two(1 / v[2]), ' to a degree'];
      if (i === 2) return v[3] >= 99.5 ? [Math.round(v[3]), 0.5, ' pairs'] : [...two(v[3]), ' pairs'];
      return i === 3 ? (v[4] >= 9.95 ? [...two(v[4] / 10), ' cm'] : [...two(v[4]), ' mm']) : null;
    },
  },
  hear: {
    A: HEARS,
    S: EA,
    by: byEar,
    chain: earChain,
    page: s => earPage(s),
    whole: 'the ears',
    n: 'mammals',
    its: 'this animal',
    // Lean works out the delay, the tone that fits, the shortest wave and how many of them fit
    sums: 4,
    face: () => spot('hear/felis-catus'),
    num: (i, v) => {
      const x = v[i + 1];
      if (i === 0) return x >= 995 ? [...three(x / 1e3), ' ms'] : [...three(x), ' µs'];
      if (i === 1) return [...three(x), ' kHz'];
      if (i === 2) return x >= 0.00995 ? [...two(x * 100), ' cm'] : [...two(x * 1e3), ' mm'];
      return i === 3 ? [...whole2(x), ' waves'] : null;
    },
  },
  walk: {
    A: WALKS,
    S: WA,
    by: byWalk,
    chain: walkChain,
    page: s => strollPage(s),
    whole: 'the walkers',
    n: 'walkers',
    its: 'this walker',
    // Lean works out the free swing, the time in the air, the stride and the fastest walk
    sums: 4,
    face: () => spot('walk/equus-quagga'),
    num: (i, v) => [...two(v[i + 1]), i ? ' s' : ' m/s'],
  },
  smell: {
    A: SMELLS,
    S: NO,
    by: byNose,
    chain: smellChain,
    page: s => nosePage(s),
    whole: 'the noses',
    n: 'mammals',
    its: 'this animal',
    // Lean works out what each metre of wind holds, the area, the distance and the time
    sums: 4,
    face: () => spot('smell/mus-musculus'),
    num: (i, v) => {
      const x = v[i + 1];
      if (i === 0) return [...two(x / 1e15), ' million billion'];
      if (i === 1) return x >= 0.0995 ? [...two(x), ' m²'] : [...two(x * 1e4), ' cm²'];
      if (i === 2) return x >= 0.995 ? [...two(x), ' m'] : [...two(x * 100), ' cm'];
      return i === 3 ? [...two(x), ' s'] : null;
    },
  },
  dive: {
    A: DIVES,
    S: DV,
    by: byDive,
    chain: diveChain,
    page: s => divePage(s),
    whole: 'the divers',
    n: 'mammals',
    its: 'this animal',
    sums: 4,
    face: () => spot('dive/leptonychotes-weddellii'),
    num: (i, v) => {
      if (i === 3) return v[4] < 0.995 ? [...two(v[4] * 60), ' s'] : [...two(v[4]), ' minutes'];
      const x = v[i + 1],
        [u, n] = x >= 995 ? [1e3, ' litres'] : x >= 0.995 ? [1, ' mL'] : [1e-3, ' µL'];
      return i < 3 ? [...two(x / u), n] : null;
    },
  },
  burn: {
    A: FIRES,
    sums: 3,
    S: BU,
    by: byBurn,
    chain: burnChain,
    page: s => burnPage(s),
    whole: 'the fires',
    n: 'animals',
    its: 'this animal',
    face: () => spot('burn/mus-musculus'),
    num: (i, v) => {
      if (i === 1) {
        const [u, n] = v[2] >= 0.995 ? [1, ' W'] : v[2] >= 0.995e-3 ? [1e-3, ' mW'] : [1e-6, ' µW'];
        return [...two(v[2] / u), n];
      }
      if (i === 2) {
        const [u, n] = v[3] >= 730 ? [365, ' years'] : v[3] >= 1.95 ? [1, ' days'] : [1 / 24, ' hours'];
        return [...two(v[3] / u), n];
      }
      return i === 4 ? [...two(v[5]), '× its size'] : null;
    },
  },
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
  document.title = A.h;
  const nx = LAWS[(LAWS.findIndex(q => q.id === A.id) + 1 || LAWS.findIndex(q => q.id === A.then) + 1) % LAWS.length],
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
    .filter((q, j) => !ph || (q.w && (A === TREES || j < 5)))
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
      : cl(
          low(q.px) + s * 0.5 + 14,
          pad.t + s,
          H - pad.b * 0.86 - s * 0.5 - hb - (A.lift || 0) + (q.px > W * 0.5 ? -10 : W < 1250 ? -16 : 16),
        );
  });
  const tie = q =>
      `<path class="tie" d="M${q.x.toFixed(1)} ${q.y.toFixed(1)}L${q.px.toFixed(1)} ${(q.py - s * 0.46).toFixed(1)}"/><circle ${A.ring && A.ring(q.s.i) ? 'class="cal"' : ''} cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="4.5"/>`,
    lab = (x, t) =>
      `<g transform="translate(${sx(x).toFixed(1)} ${(sy(A.fit(x)) - (A.off ? A.off(x) : A === TREES ? 12 : ph ? 26 : x === A.a1 ? 74 : 40)).toFixed(1)}) rotate(${ang.toFixed(2)})"><text>${t}</text></g>`;
  const svg = pl =>
    `<svg class="plot" width="${W}" height="${H}" aria-hidden="true">${A.lines.map(([f, c]) => `<path class="${c}" d="${ln(f)}"/>`).join('')}${A.path ? A.path(sx, sy) : ''}${(A.words
      ? A.words()
      : []
    )
      .map(([x, y, t, a]) => `<text class="wo" x="${sx(x).toFixed(1)}" y="${sy(y).toFixed(1)}" text-anchor="${a}">${esc(t)}</text>`)
      .join('')}${!A.a0 ? '' : pl ? (ph ? '' : lab(A.a1, A.t1)) : lab(A.a0, ph ? A.tp : A.t0)}${(A.tags || [])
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
    cap = `<div class="hv" aria-live="polite"></div>`,
    // the words of the touched dot stand on the sheet that its large picture is on
    onBlue = ph || A.at?.[0] > 0.6;
  ink.innerHTML =
    crumbs(['The book', '#'], under(A.then ? { id: 'beat' } : A), [A.h]) +
    dots +
    svg(0) +
    pics(0) +
    (onBlue ? '' : cap) +
    `<div class="lw-l"><h1>${A.h}</h1><p>${A.sub()}</p></div>`;
  blue.innerHTML =
    `<nav class="crumb r">${ph ? '' : (['burn', 'beat', 'breath'].includes(A.id) ? '<a href="#law/one">One body</a><i>/</i>' : '') + '<a href="#bigger">When it gets bigger</a><i>/</i>'}<a href="#law/${nx.id}">Next law: ${esc(nx.n)}</a></nav>` +
    dots +
    svg(1) +
    pics(1) +
    (onBlue ? cap : '') +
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
    cx: ph ? W * 0.25 : A.at ? W * A.at[0] : 32 + rr,
    cy: ph ? H * 0.165 + rr : A.at ? H * A.at[1] : H * 0.115 + rr,
    kind: i => T[i * 3 + 2],
    ring: A.ring,
    z: A.z,
  };
  paint();
  const t = A.pick[A.first || 0].s;
  touchDot(-1, t, ...A.of(t));
  setTimeout(startPics, 30);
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
const free = e => view.v === 'law' && (view.big || view.q.many) && !g && !(e.target.closest && e.target.closest('a,input,label,#seam'));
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
  // a tree the size of a thumb keeps a trunk that can be seen; only the large one is true to size
  if (f?.k === 'stand' && w < 120) f = { ...f, s: { ...f.s, X: undefined } };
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
// one moment of a walk, on the canvas that all small pictures share; and the animal at rest
const moment = (f, w, d) => {
    const m = getMini();
    m.f = f;
    m.p.shoot(0, f.k, f.s, Math.round(w * d));
    m.p.S[0].A[0] = m.p.S[0].A[1] = 1;
    m.p.S[0].R = [w / 2, w / 2, w / 2, 0];
    m.p.S[1].A[0] = 0;
    m.p.print({ w, h: w, dpr: d, only: 1, solo: 1 });
    return m.c;
  },
  stroll = (e, f, fast) => {
    clearTimeout(e.soon);
    if (amble.on?.e === e || !f.gait) amble.go(e, f);
    else if (!fast) e.soon = setTimeout(() => e.isConnected && amble.go(e, f, moment, (e, f) => mini2(e, f, 1)), 500);
  };
const zText = z => (z < 1.05 ? 'as they are' : (z < 9.95 ? +z.toFixed(1) : Math.round(z).toLocaleString('en-US')) + ' times bigger');
function biggerPage() {
  const built = view.built,
    list = built ? builtOf(mine()) : GROUPS,
    // nothing we build here is too hot: there the heat stays away
    shown = GROUPS.slice(0, built ? 3 : 4),
    h = built ? 'Can we build it bigger?' : 'What happens when it gets bigger?';
  document.title = h;
  // on a phone, from the bottom up: what real ones do, the two sliders, the three pictures, and the rest is the chart
  const deep = built ? 158 : 188,
    round = Math.min(W * (built ? 0.22 : 0.2), H * 0.1),
    cards = H - deep - 78 - round - (built ? 70 : 84),
    pad = ph
      ? { l: 12, r: 8, t: 130, b: H - cards + 30 }
      : { l: W * 0.035, r: W * 0.025, t: H * 0.125, b: Math.max(H * 0.242, built ? 252 : 204) },
    // three places side by side, on one scale: a step to the right is the same growth everywhere.
    // The fourth, the heat, stands on paper over the small trees, where that place is empty
    span = [
      [0.009, 62],
      [0.026, 2.3],
      [0.011, 0.62],
      [0.0152, 0.8],
    ],
    gap = ph ? 0.2 : 0.3,
    dec = span.map(([a, b]) => Math.log10(b / a)),
    one = (W - pad.l - pad.r) / (dec[0] + dec[1] + dec[2] + 2 * gap),
    left = [0, 1, 2, 3].map(j => pad.l + (j > 2 ? (ph ? 26 : 134) : one * (dec.slice(0, j).reduce((a, b) => a + b, 0) + gap * j))),
    sx = (j, x) => left[j] + one * Math.log10(x / span[j][0]),
    [, sy] = grid([1, 10], [8e-6, 6], pad),
    floor = H - pad.b,
    at = ph ? 1 - deep / H : (left[1] - (gap * one) / 2) / W,
    n = shown.reduce((a, g) => a + g.X.length, 0),
    px = new Float32Array((n + WALKERS.length) * 2),
    from = [],
    put = (k, j, x, u) => {
      px[k * 2] = sx(j, x);
      px[k * 2 + 1] = cl(sy(u), pad.t, floor);
    };
  let k = 0;
  shown.forEach((g, j) => {
    from.push(k);
    for (let i = 0; i < g.X.length; i++) put(k++, j, g.X[i], g.U[i]);
  });
  from.push(k);
  for (const w of WALKERS) put(k++, 2, w.x, w.u);
  const which = i => from.findLastIndex(k => i >= k),
    f1 = x => x.toFixed(1),
    wide = j => one * dec[j],
    txt = ph ? 0 : H < 780 ? 78 : 92,
    c = [0, 1, 2, 3].map(j =>
      ph ? round : j > 2 ? H * 0.155 : j ? Math.min(H * (built && H < 780 ? 0.195 : 0.235), wide(j) * 0.82) : H * 0.175,
    ),
    cw = [0, 1, 2, 3].map(j => (ph ? (W - 20) / list.length : j > 2 ? 152 : j ? wide(j) + gap * one * 0.8 : 250)),
    cx = [0, 1, 2, 3].map(j =>
      ph
        ? 10 + cw[j] * (built ? j + 0.5 : ((j + 1) % 4) + 0.5)
        : j > 2
          ? left[0] + 74
          : j
            ? left[j] + wide(j) / 2
            : Math.min(sx(0, 8), left[0] + wide(0) - 118),
    ),
    end = W - pad.r,
    text = (x, y, t, k = '', a = '') => `<text class="${k}" x="${f1(x)}" y="${f1(y)}"${a ? ` text-anchor="${a}"` : ''}>${t}</text>`,
    rows = [
      [0.1, 'room for 10 times bigger', '10×'],
      [0.01, '100 times', '100×'],
      [0.001, '1,000 times', '1,000×'],
    ].slice(0, built ? 3 : 2),
    // where the picture of the heat hangs: under its own dots
    hang = ph ? cards : sy(0.052),
    svg = `<svg class="plot grow" width="${W}" height="${H}" aria-hidden="true">${rows
      .map(
        ([u, a, b], q) =>
          `<path class="tk" d="M${f1(q && !built && !ph ? left[0] + 190 : left[0])} ${f1(sy(u))}H${f1(q ? left[0] + wide(0) * (q > 1 ? 0.55 : 1) : end)}"/>${q && !built && !ph ? text(left[0] + wide(0), sy(u) - 5, a, 'tt', 'end') : text(left[0], sy(u) - 5, ph ? b : a, 'tt')}`,
      )
      .join(
        '',
      )}<path class="cv" d="M${f1(left[0])} ${f1(sy(1))}H${f1(end)}"/>${text(left[0], sy(1) - 9, ph ? 'At this line it breaks' : built ? 'At this line a mast falls, a table folds, a shelf sags, a drone lands too soon' : 'At this line a tree falls, a leg breaks, a bird drops, a body is too hot')}${shown
      .map(
        (g, j) =>
          g.ticks
            .filter((_, q) => !ph || (j ? q === 1 : q % 2 === 0))
            .map(
              ([x, t]) =>
                `<path class="tk" d="M${f1(sx(j, x))} ${f1(j > 2 ? sy(0.045) : floor)}v7"/>${text(sx(j, x), (j > 2 ? sy(0.045) : floor) + (ph ? 19 : 23), t, 'tt', 'middle')}`,
            )
            .join('') +
          (ph
            ? ''
            : text(
                j > 2 ? left[0] : j || built ? left[j] : sx(0, 0.17),
                j > 2 ? sy(1) + 24 : j ? sy(j > 1 ? 0.021 : built ? 0.03 : 0.075) : built ? sy(1) + 24 : floor - 8,
                !j && !built && W < 1200 ? g.count.replace(/, by.*/, '') : g.count,
                'gt',
              )),
      )
      .join(
        '',
      )}${text(ph ? end : left[2] + wide(2), pad.t - 8, ph ? 'rings cannot fly' : `rings: ${WALKERS.length} birds that cannot fly`, 'gt', 'end')}${built || W < 1400 ? '' : text(sx(3, 0.76), sy(1) + 18, 'seals, in cold water', 'tt')}<g class="go"></g></svg>`,
    card = pen =>
      list
        .map(
          (g, j) =>
            `<a class="life3" data-j="${j}" style="left:${f1(cx[j] - cw[j] / 2)}px;top:${f1(ph ? cards : j > 2 ? hang : floor - c[j] - txt)}px;width:${f1(cw[j])}px"><canvas data-p="${pen}" style="width:${f1(c[j])}px;height:${f1(c[j])}px"></canvas><b></b><span></span><i></i></a>`,
        )
        .join(''),
    ref = (t, d) => `<a class="ln" href="https://doi.org/${d}" target="_blank" rel="noopener">${t}</a>`;
  ink.innerHTML =
    (ph ? crumbs(['The book', '#']) : crumbs(['The book', '#'], [h])) +
    '<canvas class="dots"></canvas>' +
    svg +
    `<nav class="sw"><a href="#bigger"${built ? '' : ' aria-current="page"'}>${ph ? 'Lives' : 'Things that live'}</a><a href="#bigger/made"${built ? ' aria-current="page"' : ''}>${ph ? 'We build' : 'Things we build'}</a><a href="#law/one">One body</a></nav>` +
    card(1) +
    `<div class="hv" aria-live="polite"></div><div class="lw-l"><h1>${h}</h1><p>${built ? 'Each square is a thing people make. Touch one, pull it right to grow it, down to change its shape. <a href="#made">Make your own</a>.' : W < 1280 ? 'Twice as big is 8 times the weight on 4 times the strength. Pull a dot right to grow it, down to change it.' : 'Twice as big is 8 times the weight and the fire, on 4 times the trunk, bone, wing or skin: a copy climbs to the line. Pull a dot right to grow it, down to change it.'}</p></div>` +
    `<div class="tug"${ph ? ` style="bottom:${deep + 10}px"` : ''}>${range('zb', 0, 'Make them bigger', '')}${range('zc', 0, built ? 'Change their shape' : 'Let them change', '')}</div>`;
  blue.innerHTML =
    `<nav class="crumb r"><a href="#law/stand">Stand tall</a><i>/</i><a href="#law/carry">Carry weight</a><i>/</i><a href="#law/fly">Stay up</a><i>/</i><a href="#law/burn">Burn slowly</a></nav><canvas class="dots"></canvas>` +
    svg +
    card(2) +
    (built
      ? '<div class="lw-r ways"><h3></h3><div></div><div></div><div></div></div>'
      : `<div class="lw-r ten"><h3>${ph ? 'How much do real ones take back?' : 'How much of the climb do real ones take back?'}</h3><div>${[
          1, 3, 0, 2,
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
  trio = { list, built, way: [], on: built ? list.map(first) : GROUPS.map(middle), z: 1, c: list.map(() => 1), t: 0, key: [], sx, sy, one };
  trio.heat = !built && [cx[3], (ph ? cards : hang) + c[3] / 2, c[3] / 2];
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
    // few, so each is larger
    for (const [j, r] of [
      [1, ph ? 1.7 : 2.6],
      [3, ph ? 1.1 : 1.8],
    ])
      for (let i = from[j]; i < from[j + 1]; i++) {
        g.beginPath();
        g.arc(px[i * 2], px[i * 2 + 1], r, 0, 7);
        g.fill();
      }
  }
  grow(1);
}
// Pull one right and all grow. t: how far they change as real ones do, from 0, a plain copy, to 1. Pulled by hand, each has its own c.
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
  // the heat that leaves each piece of its skin: twice as long an arrow, twice as much
  if (B.heat) {
    const [x, y, r] = B.heat,
      u = Math.min(1, (B.list[3].U[B.on[3]] * z) / B.c[3]);
    for (let k = 0; k < 12; k++) {
      const a = ((k + 0.5) / 12) * 2 * Math.PI,
        [c, s] = [Math.cos(a), Math.sin(a)],
        R = (r * (ph ? 0.6 : 0.7)) / Math.hypot(c * 0.8, s * 1.15),
        at = d => `${(x + c * (R + d)).toFixed(1)} ${(y + s * (R + d)).toFixed(1)}`,
        l = 2 + r * (ph ? 0.32 : 0.42) * u;
      g += `<path class="ht" d="M${at(0)}L${at(l)}"/>`;
    }
  }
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
      clearTimeout(owned.t);
      owned.t = setTimeout(() => {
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
function reachPage(s) {
  document.title = s.c;
  const nx = REACH[(REACH.indexOf(s) + 1) % REACH.length],
    kin = [
      ...REACH.filter(b => b !== s).map(b => ['reach/' + b.id, b.c]),
      ...MADE.filter(m => m.k === KINDS.reach).map(m => ['made/' + m.id, m.c]),
    ];
  const home = homeField({ ...HOMES['reach/' + s.id], facts: s.facts, at: s.map?.at, say: s.map?.say }, WILD['reach/' + s.id], href);
  widePage({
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
}
function madePage(m) {
  const nx = MADE[(MADE.indexOf(m) + 1) % MADE.length];
  view.code = view.own.n ? view.id.slice(5) : null;
  madeSpread(m, nx);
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
  const c = view.C,
    pics = {};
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
  spreadNow().paint(true);
  nameUp();
});
document.addEventListener('keydown', e => {
  if (e.target.id === 'mn' && e.key === 'Enter') e.target.blur();
});
/* where a thing of your own begins: the one most like it */
function startPage() {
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
// one of the first lives, whole: a portrait, or the step of its chain that shows the living thing
const wholeFrame = i => {
  const [k, l] = i.split('/'),
    b = forms[k].l[l].body,
    m = bodyOf(i);
  // a body that somebody measured, before any other
  if (m && k !== 'layers') return m.frame();
  // one that sends back a colour, or swims, is shown by its chain
  if (b && k !== 'layers' && k !== 'bumps')
    return { k: b[0], s: { P: [...b.slice(1), 0, 0, 0, 0].slice(0, 4), Q: [0, 0, 0, 0], seed: 4, zoom: 1.12 } };
  const c = lone(i),
    p = begin(c);
  return dive(c, wholeOf(c, kd(i)), c.f(p), p);
};
function startPics() {
  const e = document.querySelector('canvas[data-m]:not([data-ok])');
  if (!e) return;
  if (!P) return setTimeout(startPics, 60);
  e.dataset.ok = 1;
  const t = e.dataset.m,
    [g, id] = t.split('/'),
    w = byReach[t.replace('reach/', '')],
    o = w || MANY[g] || g === 'whole' ? null : readCode(t.replace('made/', '')),
    c = MANY[g] || g === 'whole' ? null : w ? reachChain(w) : madeChain(o.m),
    q = w ? begin(c) : o?.p,
    s = MANY[g]?.by[id];
  try {
    mini2(
      e,
      g === 'whole'
        ? wholeFrame(t.slice(6))
        : g === 'bird'
          ? stand(s, { air: 1, zoom: 1.12 })
          : s
            ? MANY[g].A.live(s, ...MANY[g].A.of(s))
            : c.frame(3, q, c.f(q)),
      e.dataset.p ? 2 : 1,
      0,
    );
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
  widePage({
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
  widePage({
    step: 2,
    crumbs: crumbs(['The book', '#'], ['Stand tall', '#law/stand'], [s.c]),
    next: ['Next tree: ' + nx.c, '#tree/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: say,
    trick: 'A trunk too tall for its width bends over under its own weight. To stand twice as tall, it must be nearly three times as wide.',
    seen: `${s.k === 1 ? 'One was measured' : `${s.k.toLocaleString('en-US')} were measured`}, up to ${len(s.H)} tall. The tallest is drawn here.`,
    src: `${sure}</p>${kinTo(
      'Just as daring',
      kin.map(b => ['tree/' + b.id, b.c]),
    )}<p>`,
    home: treeField(s, len),
    among: all.map(f => f * 100),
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
  widePage({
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
}
function fishPage(s) {
  document.title = s.c;
  const nx = FI[(s.i + 1) % FI.length],
    stout = s.E < BEST,
    x = s.x - 100;
  widePage({
    step: 3,
    crumbs: crumbs(['The book', '#'], ['Shaped to swim', '#law/swim'], [s.c]),
    next: ['Next fish: ' + nx.c, '#fish/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag:
      x < 1
        ? 'Its shape is about the cheapest there is to push through water.'
        : x < 10
          ? `A little ${stout ? 'stouter' : 'longer'} than the cheapest shape, and it hardly pays for it.`
          : `Far too ${stout ? 'stout' : 'long'} to swim cheaply. It must live by something else.`,
    trick:
      'A long body has more skin for the water to rub. A stout one leaves a wake that pulls it back. In between lies the cheapest shape.',
    seen: `It is ${+s.E.toPrecision(2)} times as long as deep, the cheapest ${BEST.toFixed(1)}. ${stout ? 'Its wake' : 'Its skin'} costs it ${dear(s.x)} ≈.`,
    src: `Its shape was measured on pictures of real fish (${doi('Brosse 2021', '10.1111/geb.13395')}). For a quarter of all, a lost decimal point was put back ≈. Its width, scales and upper fins are a guess ≈, and its size is not known here.</p>${kinTo(
      'Same build, another family',
      fishLike(s, 4).map(b => ['fish/' + b.id, b.c]),
    )}<p>`,
    home: fishField(s, FI),
    among: FI.filter(b => b !== s).map(b => b.E),
  });
}
function smallPage(s) {
  document.title = s.c;
  const nx = SM[(s.i + 1) % SM.length],
    egg = s.g === 'egg',
    what = { germ: s.kind, egg: `The egg of ${s.kind}`, spore: `The spore of ${s.kind}` }[s.g];
  widePage({
    step: 1,
    crumbs: crumbs(['The book', '#'], ['Breathe through the skin', '#law/breathe'], [s.c]),
    next: ['Next: ' + nx.c, '#small/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: `${cap(what)}. ${s.u > 100 ? 'By this law it is too wide to breathe.' : s.u > 25 ? 'It is near the size where the skin is not enough.' : 'So small that air is never far away.'}`,
    trick:
      'With no lungs and no blood, air can only wander in from the skin. Twice as wide takes four times as long. So life like this stays small.',
    seen: `A breath takes ${time(s.t)} to reach its middle ≈. ${
      s.n === 'Thiomargarita namibiensis'
        ? 'This giant gets round the law: nearly all of it is a bubble of liquid, and only a thin skin is alive.'
        : egg && s.u > 100
          ? 'Eggs this wide breathe more slowly than a warm moth’s, or let the air in through fine pipes in the shell.'
          : `By then it has used ${used(s.u)} of it ≈.`
    }`,
    src: `Its size was measured (${href(FROM[s.g])}). How hard it breathes is taken from ${s.g === 'germ' ? 'E. coli, growing fast' : 'a hawkmoth’s egg, kept warm'} ≈. Its skin${s.g === 'germ' && /tails|swims/.test(s.go || '') ? ' and tails are' : ' is'} a guess ≈.</p>${kinTo(
      'The same size, of another kind',
      smallLike(s, 4).map(b => ['small/' + b.id, b.c]),
    )}<p>`,
    home: smallField(s, SM, wide),
  });
}
// who measured the parts of a body that the drawing goes by
const MEASURED = {
  limb: ['Gordon 2025', 'https://doi.org/10.1016/j.cub.2025.10.068'],
  bone: ['Campione & Evans 2012', 'https://doi.org/10.1186/1741-7007-10-60'],
  neon: ['NEON', 'https://data.neonscience.org/data-products/DP1.10072.001'],
  south: ['Gonçalves 2018', 'https://doi.org/10.1002/ecy.2106'],
  pan: ['PanTHERIA', 'https://doi.org/10.1890/08-1494.1'],
};
function burnPage(s) {
  document.title = s.c;
  const nx = BU[(s.i + 1) % BU.length],
    v = burnChain(s).f(begin(burnChain(s))),
    r = s.fire / MAMMAL,
    [less, all] = among(s),
    share = less / all,
    group = { mammal: 'mammals', bird: 'birds', reptile: 'reptiles', insect: 'insects', spider: 'spiders and their kin' }[s.g],
    b = s.bird,
    L = parts(s),
    from = [...new Set(L.flatMap(q => q[4]))].map(k => href(MEASURED[k] || [k, PAPER[k]])).join(', '),
    named = n => (BU.find(q => q.n === n) || AN.find(q => q.n === n))?.c || n;
  widePage({
    step: 1,
    crumbs: crumbs(['The book', '#'], ['Burn slowly', '#law/burn'], [s.c]),
    next: ['Next: ' + nx.c, '#burn/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: `${cap(s.what)}. ${
      s.warm
        ? r > 1.6
          ? 'Its fire burns hot for its weight.'
          : r < 0.6
            ? 'Its fire burns low for its weight.'
            : 'It burns about what an animal of its weight does.'
        : `It burns ${r < 0.095 ? 'less than a tenth' : 'about ' + Math.round(r * 100) + '%'} of what a mammal this heavy would.`
    }`,
    trick:
      'All that a body burns turns to heat, and heat can only leave through the skin. A big body has little skin for its weight. So it burns more slowly in every part, and its food lasts longer.',
    seen: `Each kilogram of it burns ${watt(v[2])}. A tenth of its weight in fat would last it ${days(v[3])} at rest ≈.${group ? ` Of ${(all + 1).toLocaleString('en-US')} ${group} here, ${share > 0.5 ? `${less.toLocaleString('en-US')} burn less for their weight` : `${(all - less).toLocaleString('en-US')} burn more for their weight`}.` : ''}`,
    src: `Weight and fire were measured on live animals at rest${s.ref === 'PanTHERIA' ? '' : `, by ${esc(s.ref)}`} (${href(FIRE(s))}).${
      s.warm
        ? s.t == null
          ? ''
          : ` The air was at ${+s.t.toPrecision(2)} °C${s.t < 28 && s.M < 0.1 ? ', cool for one so small, so it also burned to stay warm' : ''}.`
        : ` It was brought to what it would be at 25 °C ≈.`
    } How it is built is ${
      b
        ? 'measured, in museums'
        : `a guess from its ${s.L ? 'weight, its length' : 'weight'} and its family ≈${
            L.length
              ? `, but for its ${L.map(q => q[0].toLowerCase())
                  .join(' and ')
                  .replace(/ and (?=.* and )/, ', ')} (${from})`
              : ''
          }`
    }.</p>${kinTo(
      'The same weight, built another way',
      burnLike(s, 4).map(b => ['burn/' + b.id, b.c]),
    )}<p>`,
    home: burnField(s, wt, watt, L, named),
  });
}
function beatPage(s) {
  document.title = s.c;
  const nx = HB[(s.i + 1) % HB.length],
    { pace: P, life: N, n: kind } = s.its,
    r = s.pace / P,
    L = s.bird ? [] : parts(s.kin || s),
    from = [...new Set(L.flatMap(q => q[4]))].map(k => href(MEASURED[k])).join(', '),
    named = n => (HB.find(q => q.n === n) || BU.find(q => q.n === n) || AN.find(q => q.n === n))?.c || n,
    k = s.beats / N,
    used = s.of.filter(o => o[2] === s.s),
    who = [...new Set(used.map(o => o[3]))],
    also = s.of.filter(o => o[2] !== s.s);
  widePage({
    step: 2,
    crumbs: crumbs(['The book', '#'], ['Beat slowly', '#law/beat'], [s.c]),
    next: ['Next: ' + nx.c, '#beat/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: `${cap(s.what)}. ${r > 1.35 ? 'Its heart is fast for its weight.' : r < 0.74 ? 'Its heart is slow for its weight.' : 'Its heart is about as fast as its weight asks.'}`,
    trick: s.bird
      ? 'A big body burns slowly in every part, so its blood can take its time. And a bird has a larger heart than a mammal of its weight: it moves more with each beat, so at rest it can beat less often.'
      : 'A big body burns slowly in every part, so its blood can take its time. A bigger heart moves more with each beat, and beats less often. One beat brings each kilogram about the same in a mouse and in an elephant.',
    seen: `It beats about ${(+(s.f * 1440).toPrecision(2)).toLocaleString('en-US')} times a day. ${
      s.beats
        ? `In its longest known life, ${years(s.y)}, that makes ${bn(s.beats)} beats: ${k > 1.9 ? `${+k.toPrecision(2)} times as many as` : k > 1.2 ? 'more than' : k < 0.53 ? 'less than half as many as' : k < 0.83 ? 'fewer than' : 'about as many as'} the middle ${kind}, which has ${bn(N)}.`
        : s.young
          ? 'It weighed less than half of what its kind does, so it may have been young, with a faster heart ≈. The beats of its life are not counted.'
          : 'How long it can live is not in our source.'
    }`,
    src: `Its pulse was measured by ${s.bird ? srcOf(s).map(href).join(', ') : `${esc(who.join(', '))} (${srcOf(s).map(href).join(', ')})`}${s.bird ? `: ${doing(s)}` : s.s === 0 ? ', awake and at rest' : s.s === 1 ? ', awake; whether it was calm is not said ≈' : ', under drugs, which can change a pulse ≈'}.${
      also.length
        ? ` Not used: ${also.map(o => `${bpm(o[1])} at ${wt(o[0])}, ${o[2] === 2 ? 'under drugs' : 'not said to be at rest'} (${esc(o[3])})`).join('; ')}.`
        : ''
    }${s.y ? ` Its longest known life: ${href(lifeOf(s))}.` : ''} How it is built is a guess from its weight and its family ≈${
      L.length
        ? `, but for its ${L.map(q => q[0].toLowerCase())
            .join(' and ')
            .replace(/ and (?=.* and )/, ', ')} (${from})`
        : ''
    }.</p>${kinTo(
      'As many beats in a life, at another weight',
      beatLike(s, 4).map(b => ['beat/' + b.id, b.c]),
    )}<p>`,
    home: beatField(s, { wt, bpm, years, how: doing(s) }, L, named),
  });
}
function eyePage(s) {
  document.title = s.c;
  const nx = EY[(s.i + 1) % EY.length],
    L = s.g === 'mammal' ? parts(s.kin || s) : s.many ? parts(s) : [],
    me = byEye['homo-sapiens'],
    r = s.v / me.v,
    src = EYETABLE(s).map(href).join(', ');
  widePage({
    step: 4,
    crumbs: crumbs(['The book', '#'], ['See sharply', '#law/see'], [s.c]),
    next: ['Next: ' + nx.c, '#see/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: `${cap(s.what)}. ${s === me ? `We tell apart ${stripes(s.v)} of stripes in one degree.` : `It sees ${r > 1.12 ? `${+r.toPrecision(2)} times as sharply as we do` : r > 0.88 ? 'about as sharply as we do' : `${Math.round(1 / r).toLocaleString('en-US') === '1' ? 'a little less' : `${+(1 / r).toPrecision(2)} times less`} sharply than we do`}.`}`,
    trick: s.many
      ? 'Its eye is a ball of small lenses, and each gives one dot of the picture. To see twice as well it needs twice as many in a row, each twice as wide, for a small lens blurs the light. So the eye must be four times as large.'
      : 'One lens throws a picture on the back wall of the eye, and each grain of that wall catches one dot of it. In a longer eye the picture is larger, so more grains share it. Fine grains see more, but each gets less light.',
    seen: `${s.many ? `Each lens is ${eyeUm(s.D)} wide. To see as we do, its eyes would have to be about ${Math.round(likeFly(me.v))} metres in radius ≈.` : `Each grain is ${eyeUm(s.grain)} wide ≈.${s === me ? '' : ` Ours are ${eyeUm(me.grain)}.`}`} On paper: a moth ${SPAN * 100} cm wide, ${AWAY} metres away, with one dot for each ${s.many ? 'lens' : 'grain'}.`,
    src: `${s.many ? `A lens and the angle to the next one, in ${esc(s.where)}, collected by Heras & Laughlin` : `${s === me ? 'People were asked which stripes they could still see' : s.how === 'seen' ? 'It was asked: it chose stripes over plain grey, or it turned after stripes that moved' : 'It was not asked: its sharpness was worked out from the length of its eye and the cells at the back of it'}. Collected by ${s.g === 'mammal' ? 'Veilleux & Kirk' : 'Caves and others'}`} (${src}). ${s.many ? `Nobody gave its weight there. ${L.length ? `Its body goes by the sizes in the table (${[...new Set(L.flatMap(q => q[4]))].map(k => href([k, PAPER[k]])).join(', ')}), and the rest by its family ≈` : 'Its body goes by its family ≈, and we do not say how large it is drawn'}` : s.g === 'mammal' ? 'How it is built is a guess from its weight and its family ≈' : 'How it is built was measured, in museums'}.</p>${kinTo(
      'Sees about as sharply, with another eye',
      eyeLike(s, 4).map(b => ['see/' + b.id, b.c]),
    )}<p>`,
    home: eyeField(
      s,
      { wt, long: eyeLong, ball: eyeBall, um: eyeUm, stripes },
      L,
      n => [EY, SL, DV, LU, HB, BU, AN].map(S => S.find(q => q.n === n)).find(Boolean)?.c || n,
    ),
  });
}
function earPage(s) {
  document.title = s.c;
  const nx = EA[(s.i + 1) % EA.length],
    L = parts(s.kin || s),
    me = byEar['homo-sapiens'],
    r = s.f / me.f,
    u = usualTone(s.t),
    x = s.f / u;
  widePage({
    step: 4,
    crumbs: crumbs(['The book', '#'], ['Hear high', '#law/hear'], [s.c]),
    next: ['Next: ' + nx.c, '#hear/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: `${cap(s.what)}. ${s === me ? `We hear up to ${tone(s.f)}, when we are young.` : `It hears up to ${tone(s.f)}, ${r > 1.12 ? `${+r.toPrecision(2)} times as high as we do` : r > 0.88 ? 'about as high as we do' : 'lower than we do'}.`}`,
    trick: s.dig
      ? 'It lives in tunnels, where a sound can come only from the front or from behind. It cannot tell where a short sound comes from. Even the shortest wave that it hears is longer than the way round its head.'
      : s.sea
        ? 'Under water sound is four times as fast and goes straight through the head. So its ears are as close in time as those of a weasel, and it needs high tones to tell the side. It also listens for the echo of its own clicks.'
        : 'A sound from the side is louder in the near ear, if its wave is short enough for the head to throw a shadow. A small head throws one only for high tones. So the smaller the head, the higher it must hear.',
    seen: `${waves(s.w)} of its highest tone ${s.w < 0.95 ? 'fits' : 'fit'} ${s.sea ? 'through' : 'round'} its head${s.dig ? '' : `; the middle animal here has ${Math.round(FH.up.waves)}`}. A head like this usually hears up to ${tone(+u.toPrecision(2))} ≈, so it hears ${x > 1.12 ? 'higher than its head says' : x < 0.88 ? 'lower than its head says' : 'about as high as its head says'}.`,
    src: `It was trained to answer when it heard a tone (${EARS(s).map(href).join(', ')}).${s.src.includes('Charlton') ? ' The first says how high it hears, the second how far its ears are apart.' : ''} How it is built is a guess from its weight and its family ≈.</p>${kinTo(
      'Hears about as high, with another head',
      earLike(s, 4).map(b => ['hear/' + b.id, b.c]),
    )}<p>`,
    home: earField(
      s,
      { wt, way, tone, late, waves },
      L,
      n => [EA, EY, SL, DV, LU, HB, BU, AN].map(S => S.find(q => q.n === n)).find(Boolean)?.c || n,
    ),
  });
}
function strollPage(s) {
  document.title = s.c;
  const nx = WA[(s.i + 1) % WA.length],
    L = parts(s.kin || s),
    me = byWalk['homo-sapiens'],
    r = s.T / me.T,
    x = s.T / usual(s.L, s.its),
    b = s.bird;
  widePage({
    step: 4,
    crumbs: crumbs(['The book', '#'], ['Walk on a swinging leg', '#law/walk'], [s.c]),
    next: ['Next: ' + nx.c, '#walk/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: `${cap(s.what)}. ${s === me ? `One of our strides, two steps, lasts ${strideTime(s.T)}.` : `One stride lasts ${strideTime(s.T)}, ${r > 1.06 ? `${+r.toPrecision(2)} times as long as ours` : r > 0.94 ? 'about as long as ours' : `and ours ${strideTime(me.T)}`}.`}`,
    trick:
      'A leg hangs from the hip like a weight on a string. Short ones swing fast and long ones slowly: four times the length, twice the time. Walking in step with that swing costs little, for its weight does much of the work. Muscles only hurry it.',
    seen: `Its leg needs ${+s.q.toPrecision(2)} of the time that it would take if it only hung; the middle ${b ? 'bird' : 'walker'} needs ${s.its.q[0].toFixed(2)}. For a${b ? ' bird with a' : ''} leg this long the stride is ${x > 1.12 ? 'slow' : x < 0.88 ? 'quick' : 'about as it should be'}. Each foot is on the ground ${down(s.d)} of the time.`,
    src: `${s === me ? 'Ten men walked at their own pace past a light gate' : `Timed on ${s.k > 1 ? `${s.k} films` : 'a film'} of animals that walked as they liked`} (${FILMS(s).map(href).join(', ')}). On this page it walks at that pace. ${b ? 'How far its feet reach is a guess ≈. Its beak, wing, tail and foot bone are as long as they were measured; its neck and its stance are guesses from its family ≈.' : `The order of its feet is the usual one for ${s.ord === 'Primates' ? (s === me ? 'people' : 'monkeys and apes') : 'its kind of animal'}, and how far they reach is worked out from its weight ≈. How it is built is a guess from its weight and its family ≈.`}</p>${kinTo(
      'Steps at about the same pace',
      walkLike(s, 4).map(b => ['walk/' + b.id, b.c]),
    )}<p>`,
    home: walkField(
      s,
      { wt, legs, time: strideTime, pace, down },
      L,
      n => [WA, EA, EY, SL, DV, LU, HB, BU, AN].map(S => S.find(q => q.n === n)).find(Boolean)?.c || n,
    ),
  });
}
function nosePage(s) {
  document.title = s.c;
  const nx = NO[(s.i + 1) % NO.length],
    L = parts(s.kin || s),
    me = byNose['homo-sapiens'],
    r = s.r / me.r,
    fine = me.K / s.K,
    both = s.all.filter(q => me.all.some(m => m[0] === q[0])),
    won = both.filter(q => q[1] > me.all.find(m => m[0] === q[0])[1]).length;
  widePage({
    step: 3,
    crumbs: crumbs(['The book', '#'], ['Smell far', '#law/smell'], [s.c]),
    next: ['Next: ' + nx.c, '#smell/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: `${cap(s.what)}. ${s === me ? `We smell a drop of rancid butter’s acid from ${far(s.r)} ≈.` : `It smells a drop of rancid butter’s acid from ${far(s.r)} ≈, ${r > 1.12 ? `${+r.toPrecision(2)} times as far as we do` : r > 0.88 ? 'about as far as we do' : `and we from ${far(me.r)}`}.`}`,
    trick:
      'The wind takes the scent along, and on its way it spreads to the side and up. At twice the distance it fills four times the area, so it is four times as thin. A nose that is a hundred times finer therefore smells only ten times as far.',
    seen: `One molecule of the scent in ${count(thin(s.K))} of the air is enough for ${s === me ? 'us' : 'it'}.${
      s === me
        ? ''
        : ` ${fine > 1.2 ? `It needs ${count(fine)} times less than we do` : fine < 0.83 ? `It needs ${count(1 / fine)} times as much as we do` : 'It needs about as much as we do'}.`
    }${s === me ? ` Of the ${FN.both} scents that mice were asked for too, we smell ${FN.people} better than they do.` : won === both.length ? ` We smell all ${won} scents better that both were asked for.` : won ? ` No nose is best at everything: of ${both.length} scents that both were asked for, we smell ${won} better.` : ` It smells all ${both.length} scents better that both were asked for.`}`,
    src: `${s === me ? 'People were asked which of a few bottles held the scent' : 'It was trained to choose the bottle that held the scent'}, fainter and fainter (${NOSES(s).map(href).join(', ')}).${s.src.includes('figure 7') ? ' Those numbers were read off a drawing.' : ''} The drop and the wind are ours ≈, and nobody tested how far away it smells. How it is built is a guess from its weight and its family ≈.</p>${kinTo(
      'Smells it from about as far',
      smellLike(s, 4).map(b => ['smell/' + b.id, b.c]),
    )}<p>`,
    home: noseField(
      s,
      { wt, count, far, reach, SCENTS, OURS },
      L,
      n => [NO, EA, EY, SL, DV, LU, HB, BU, AN].map(S => S.find(q => q.n === n)).find(Boolean)?.c || n,
    ),
  });
}
function sleepPage(s) {
  document.title = s.c;
  const nx = SL[(s.i + 1) % SL.length],
    L = parts(s.kin || s),
    note = NOTES[s.id],
    x = s.h / s.usual,
    [, , how, , who] = s.of[0],
    kept = s.s === 0 && s.of.find(o => o[1] > 0),
    old = s.s === 1 && s.of.find(o => o[1] === 2),
    whale = s.ord === 'Cetacea';
  widePage({
    step: 3,
    crumbs: crumbs(['The book', '#'], ['Sleep it off', '#law/sleep'], [s.c]),
    next: ['Next: ' + nx.c, '#sleep/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: `${cap(s.what)}. ${s.n === 'Homo sapiens' ? 'Without electric light we sleep' : s.s === 0 ? 'In the wild it sleeps' : 'It sleeps'} ${slept(s.h)} a day.`,
    trick: whale
      ? 'It must come up for air even while it sleeps. So one half of its brain sleeps while the other half wakes and keeps it swimming, and then they change places.'
      : 'While a brain is awake it burns, and burning wears it. Asleep, it mends. A bigger brain burns more slowly in every gram, so an hour awake wears it less, and a shorter night is enough ≈.',
    seen: `An hour awake costs it ${costs(60 * s.cost)} of sleep. The middle one of its weight sleeps ${hours(s.usual)} ≈, so it sleeps ${x > 1.12 ? 'longer than its weight says' : x < 0.88 ? 'less than its weight says' : 'about as its weight says'}.${kept ? ` Where ${s.n === 'Homo sapiens' ? 'there is electric light we' : 'people keep it, it'} sleep${s.n === 'Homo sapiens' ? '' : 's'} ${slept(kept[0])}.` : ''}`,
    src: `${who ? `Measured by ${esc(who)}` : 'From the table of Savage & West, who collected such measurements'} (${wokeBy(s).map(href).join(', ')})${who ? { brain: ', by the waves of the brain', moves: ', by a sensor that feels every move', watched: ', by watching' }[how] : how === 'genus' ? '; it names only the genus, and that it is this kind is our reading ≈' : ''}.${note ? ` ${note[0]}${note[1].length ? ` (${note[1].map(href).join(', ')})` : ''}` : ''}${old ? ` Not used: ${slept(old[0])} in the older table (${href(paperOf('Savage & West 2007'))}).` : ''}${s.w ? ' No weight is given there, so it has the usual one of its kind ≈.' : ''} ${s.brain ? 'Its brain was weighed' : 'Its brain is lent by its kin or by the middle mammal ≈'}. How it is built is a guess from its weight and its family ≈.</p>${kinTo(
      'Sleeps about as long, at another weight',
      sleepLike(s, 4).map(b => ['sleep/' + b.id, b.c]),
    )}<p>`,
    home: sleepField(
      s,
      { wt, slept, brainwt, years },
      L,
      n => [SL, DV, LU, HB, BU, AN].map(S => S.find(q => q.n === n)).find(Boolean)?.c || n,
    ),
  });
}
function divePage(s) {
  document.title = s.c;
  const nx = DV[(s.i + 1) % DV.length],
    L = parts(s.kin || s),
    u = byDive['homo-sapiens'],
    x = s.store / u.store,
    down = Math.round(100 / s.times),
    seal = s.id === 'leptonychotes-weddellii';
  widePage({
    step: 4,
    crumbs: crumbs(['The book', '#'], ['Stay under', '#law/dive'], [s.c]),
    next: ['Next: ' + nx.c, '#dive/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: `${cap(s.what)}. ${s.long ? `Its longest measured dive took ${s.more ? 'more than ' : ''}${timed(s.long)}.` : 'Its longest dive is not in our sources.'}`,
    trick:
      s.fam === 'Phocidae'
        ? 'A true seal breathes out before it dives, and takes its oxygen along in blood and muscle. It has far more blood for its weight than we do, and richer blood. Then it slows its heart and lets most of its body wait.'
        : s.sea
          ? 'It takes oxygen along in blood, muscle and lungs. A bigger one burns more slowly in every part, so the same share lasts it longer. To stay longer still, it slows its heart and lets most of its body wait.'
          : 'It takes oxygen along in its lungs, its blood and a little in its muscles. A small body burns fast in every part, so it must soon come up. A big one, built the same, could stay longer.',
    seen: `Each kilogram takes along ${mid(s.store)} mL of oxygen ≈, ${s === u ? 'so at rest it is gone after some minutes' : x > 1.15 ? `${mid(x)} times as much as ours` : x > 0.87 ? 'about as much as ours' : 'less than ours'}. ${
      !s.long
        ? ''
        : s.times > 1.1
          ? `Its longest dive took ${mid(s.times)} times as long as that lasts at rest, so its fire must have fallen to ${down}% of rest, or it burned without oxygen ≈.`
          : s.times > 0.9
            ? 'Its longest dive is about as long as that lasts at rest ≈.'
            : 'Its longest dive ends well before that is gone ≈.'
    }${seal ? ' Measured: after about 20 minutes acid begins to rise in its blood, the sign that the oxygen runs out.' : ''}`,
    src: `Blood, muscle and air: ${s.by.map(k => href(linkOf(k))).join(', ')}.${s.dive ? ` The longest dive: ${href(linkOf(s.dive))}.` : ''} ${s.B ? 'Its fire at rest was measured' : 'Its fire is lent by its kin or by the middle mammal ≈'} (${href(FROM_LIFE)}). How it is built is a guess from its weight and its family ≈.</p>${kinTo(
      'As much oxygen for each kilogram, at another weight',
      diveLike(s, 4).map(b => ['dive/' + b.id, b.c]),
    )}<p>`,
    home: diveField(s, { wt, timed }, L, n => [DV, LU, HB, BU, AN].map(S => S.find(q => q.n === n)).find(Boolean)?.c || n),
  });
}
// lungs, blood and fire of one animal, and nothing in it that the three laws do not say already
function onePage(s) {
  document.title = s.c;
  const nx = OB[(s.i + 1) % OB.length],
    b = s.heart,
    v = view.C.f(begin(view.C)),
    has = [s.B > 0 && 'its fire', 'its pulse', 'its breaths', s.v && 'the air of a breath', b.v && 'the blood of a beat'].filter(Boolean),
    m = byAn[s.id],
    and = L => L.join(', ').replace(/, (?=[^,]*$)/, ' and ');
  widePage({
    step: 0,
    crumbs: crumbs(['The book', '#'], ['One body', '#law/one'], [s.c]),
    next: ['Next: ' + nx.c, '#one/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: `${cap(s.what)}. Its heart beats ${+s.hb.toPrecision(2)} times in each breath.`,
    trick:
      'Lungs take oxygen out of the air, blood carries it round, and the fire uses it: all three must be even. A bigger body burns more slowly in every part, so chest and heart may slow down by the same share. Pull it bigger: the pipes stay, and only the time changes.',
    seen: `Of the oxygen in a breath it keeps about ${v[2] >= 9.95 ? Math.round(v[2]) : +v[2].toPrecision(2)}%, and each litre of its blood gives up about ${Math.round(v[3])} mL ≈. ${s.bird ? 'In the lungs of a bird air flows one way, so the middle one keeps about a sixth of the oxygen ≈, where a mammal of the land keeps a twelfth.' : s.sea ? 'Animals of the sea keep more of each breath: a fifth, in the middle ≈.' : 'On land the middle one keeps a twelfth of it ≈.'}`,
    src: `Measured in this kind: ${and(has)}. The rest is lent by ${s.bird ? 'the middle bird' : 'its kin or by the middle animal'} ≈. The breaths: ${airOf(s).map(href).join(', ')}. The heart: ${srcOf(b).map(href).join(', ')}. These were other animals on other days, so the sums join kinds, not one single body.</p><p class="src">One law at a time: ${[`<a href="#beat/${s.id}">how slowly its heart beats</a>`, `<a href="#breath/${s.id}">how seldom it breathes</a>`, s.kin && `<a href="#burn/${s.id}">how slowly it burns</a>`, m && `<a href="#animal/${m.id}">how it carries its weight</a>`, s.bird && s.bird.v <= VFLY && `<a href="#bird/${s.id}">how it flies</a>`].filter(Boolean).join(', ')}</p>${kinTo(
      'As many beats to a breath, at another weight',
      oneLike(s, 4).map(b => ['one/' + b.id, b.c]),
    )}<p>`,
    home: breathField(
      s,
      { wt, rate },
      s.bird ? [] : parts(s.kin || s),
      n => [LU, HB, BU, AN].map(S => S.find(q => q.n === n)).find(Boolean)?.c || n,
    ),
  });
}
function breathPage(s) {
  document.title = s.c;
  const nx = LU[(s.i + 1) % LU.length],
    L = s.bird ? [] : parts(s.kin || s),
    from = [...new Set(L.flatMap(q => q[4]))].map(k => href(MEASURED[k])).join(', '),
    named = n => [LU, HB, BU, AN].map(S => S.find(q => q.n === n)).find(Boolean)?.c || n,
    { where } = s.its,
    who = [...new Set(s.of.filter(o => o[2] === s.s).map(o => o[3]))],
    also = s.of.filter(o => o[2] !== s.s),
    [other, near] = breathLike(s, 4);
  const them = { [WORLD.land.where]: 'mammals of the land', [WORLD.sea.where]: 'at sea', [WORLD.bird.where]: 'birds' };
  widePage({
    step: 2,
    crumbs: crumbs(['The book', '#'], ['Breathe slowly', '#law/breath'], [s.c]),
    next: ['Next: ' + nx.c, '#breath/' + nx.id],
    name: s.c,
    latin: s.c !== s.n ? s.n + '.' : '',
    tag: `${cap(s.what)}. It breathes ${s.r > 1.45 ? 'often for' : s.r < 0.69 ? 'seldom for' : 'about as often as'} a ${s.bird ? 'bird' : s.sea ? 'sea mammal' : 'land mammal'} of its weight.`,
    trick: s.bird
      ? 'A bird breathes slowly and deeply: about a third as often as a land mammal of its weight, and twice as deep. Thin sacs beside the lungs work as bellows and push the air through in one direction, in both halves of a breath. So fresh air is there all the time, and it can keep more of the oxygen.'
      : s.sea
        ? 'Air is only at the top, and the food is below. So they come up a seventh as often as a land animal of their weight, and take breaths about three times as deep. A bigger one still breathes less often than a small one, by the same rule as on land.'
        : 'A big body burns slowly in every part, so it can take its time. A bigger chest takes in more with each breath, and breathes less often. On land a heart beats about four times for each breath, in a small body and in a big one.',
    seen: `It breathes about ${(+(s.f * 1440).toPrecision(2)).toLocaleString('en-US')} times a day, ${s.f < 1 ? `with ${wait(60 / s.f)} from one breath to the next` : `one breath each ${wait(60 / s.f)}`}. ${
      s.h
        ? `Its heart beats ${+(s.h / s.f).toPrecision(2)} times in that time; the middle one ${where} beats ${+s.its.beats.at.toPrecision(2)} times.`
        : 'Its pulse is not in our sources.'
    }`,
    src: `Its breaths were counted by ${s.bird ? airOf(s).map(href).join(', ') : `${esc(who.join(', '))} (${airOf(s).map(href).join(', ')})`}${s.of.some(o => o[2] === s.s && o[6]) ? `, grown and calm. ${esc(s.of.find(o => o[6])[3])} counted at home and through the night, so some of their animals were asleep, and awake it may be a little faster ≈` : s.bird ? (s.s === 0 ? ', at rest' : ', awake, with a mask or a wire on, so it may breathe a little faster than one left alone ≈') : s.s === 0 ? ', awake and calm' : ', awake; whether it was calm is not said ≈'}.${s.w ? ' No weight is given there, so it has the usual one of its kind ≈.' : ''}${
      also.length
        ? ` Not used: ${also.map(o => `${rate(o[1])} at ${wt(o[0])}, ${o[2] === 2 ? 'a young one' : 'not said to be calm'} (${esc(o[3])})`).join('; ')}.`
        : ''
    } How it is built is a guess from its weight and its family ≈${
      L.length
        ? `, but for its ${L.map(q => q[0].toLowerCase())
            .join(' and ')
            .replace(/ and (?=.* and )/, ', ')} (${from})`
        : ''
    }.</p>${kinTo(
      other ? `About as heavy, but ${them[other.where]}` : 'Nearest in weight',
      near.map(b => ['breath/' + b.id, b.c]),
    )}<p>`,
    home: breathField(s, { wt, rate }, L, named),
  });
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
  // every pen, tried: those that do not draw, and why
  broken: () =>
    Object.keys(P.K).flatMap(k => {
      try {
        P.warm(k);
        return [];
      } catch (e) {
        return [e.message];
      }
    }),
  BU,
  picks: () => [PICK, BPICK, DPICK].map(L => L.map(q => q.s.id)),
  trees: SP,
  animals: AN,
  birds: BD,
  MANY,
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
  get seam() {
    return seam;
  },
  fold: x => (seamT = x),
  get spread() {
    return spreadNow();
  },
  mini: (...a) => mini2(...a),
  amble,
  pic: (c, i, q, v) => (c.frame ? c.frame(i, q, v) : dive(c, i, v, q)),
  view: () => view,
  whole: i => wholeFrame(i),
  BODY,
  bodyOf,
  ORDER,
  EV,
  LAWS,
  GIVE,
  draw() {
    shootNow = false;
    seam = seamT;
    cut();
    shoot();
    place();
    P.print({ w: W, h: H, dpr, seam: seam * (L.ax ? H : W), ax: L.ax });
  },
  split: x => {
    seam = seamT = x;
    cut();
  },
};
