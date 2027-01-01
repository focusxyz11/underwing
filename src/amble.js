// An animal on paper walks: for a dozen seconds, then it rests; touch it, and it walks again. Every moment of one stride is drawn once and kept,
// so that even a phone has little to do. Who asked for less movement sees it stand, until they touch it.
import { project } from './draw/where.js';
const REST = 12, // seconds
  WIDE = 720, // dots across, at most
  SLOW = 110, // ms: a screen that needs longer for one picture shows the animal standing
  still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let on = null;
const key = f => JSON.stringify([f.k, f.s, f.gait.d, f.gait.A, f.gait.leg]),
  ease = x => ((x = Math.max(0, Math.min(1, x))), x * x * (3 - 2 * x));
// short strokes, as engravers draw the ground. They stay where they are on it, while the animal goes past them
const LINES = [
  [-2.6, 0.5],
  [0.45, 0.9],
  [-1.5, 0.32],
  [0.75, 0.55],
  [-3.4, 0.7],
  [0.2, 0.4],
  [-2.0, 0.85],
  [0.6, 0.35],
  [-3.0, 0.45],
  [0.35, 0.6],
  [-1.2, 0.6],
];
function ground(c, on, W) {
  // how far out its feet stand on the side that we see
  const side = on.f.k === 'walk' ? on.f.s.P[1] : on.f.k === 'person' ? 0.7 : 0.6 * on.f.s.P[0],
    span = 8.4;
  c.lineWidth = Math.max(1, W / 560);
  c.lineCap = 'round';
  LINES.forEach(([z, l], j) => {
    const x = ((((j * 0.618034 * span + on.way) % span) + span) % span) - span / 2,
      a = 0.6 * ease((span / 2 - Math.abs(x)) / 1.4) * on.much;
    if (a < 0.02) return;
    c.strokeStyle = `rgba(41,27,19,${a.toFixed(3)})`;
    c.beginPath();
    for (const u of [-l / 2, l / 2]) {
      const [X, Y] = on.at([x + u, on.ground, z > 0 ? side + z : z]);
      u < 0 ? c.moveTo(X * W, Y * W) : c.lineTo(X * W, Y * W);
    }
    c.stroke();
  });
}
const aim = f => {
  const at = project(f);
  return { f, key: key(f), at: at.of, ground: at.ground, N: Math.round(Math.max(14, Math.min(40, f.gait.T * 24))), kept: [] };
};
function step(now) {
  if (!on) return;
  if (!on.e.isConnected || !on.e.clientWidth) return stop();
  const { f, e } = on,
    { T, d, A, leg, lag } = f.gait,
    wait = now - on.last,
    dt = Math.min(0.12, wait / 1e3);
  on.raf = requestAnimationFrame(step);
  // a picture is drawn at most thirty times in a second
  if (dt < 0.03) return;
  on.last = now;
  on.t += dt;
  on.u += dt / T;
  // it starts and stops over half a stride
  const half = Math.max(0.3, T / 2),
    much = Math.min(ease(on.t / half), ease((on.end + half - on.t) / half));
  on.much = much;
  on.way += (much * dt * 2 * A * leg) / (d * T);
  if (on.t > on.end + half) return stop(true);
  const k = Math.floor((on.u - Math.floor(on.u)) * on.N);
  let pic = much === 1 && on.kept[k];
  if (!pic) {
    const t0 = performance.now(),
      c = on.shot({ ...f, s: { ...f.s, W: [much === 1 ? k / on.N : on.u % 1, d, A * leg * much, lag] } }, on.w, on.dpr);
    if (much === 1) {
      pic = document.createElement('canvas');
      pic.width = c.width;
      pic.height = c.height;
      pic.getContext('2d').drawImage(c, 0, 0);
      on.kept[k] = pic;
    } else pic = c;
    draw(e, pic);
    // the first picture also waits for the pen to be made ready
    if (++on.n > 2 && !amble.patient && (performance.now() - t0 > SLOW || wait > 2 * SLOW) && ++on.late > 1)
      ((amble.slow = true), stop(true));
    return;
  }
  draw(e, pic);
}
function draw(e, pic) {
  if (e.width !== pic.width) e.width = e.height = pic.width;
  const c = e.getContext('2d');
  c.clearRect(0, 0, e.width, e.height);
  ground(c, on, e.width);
  c.drawImage(pic, 0, 0);
}
function stop(rest) {
  if (!on) return;
  const o = on;
  on = null;
  cancelAnimationFrame(o.raf);
  o.e.setAttribute('aria-pressed', 'false');
  if (rest && o.e.isConnected) o.stand(o.e, o.f);
}
export const amble = {
  patient: false,
  slow: false,
  get on() {
    return on;
  },
  stop,
  // e: the canvas; f: what stands on it; shot: draws one moment; stand: draws it at rest; asked: somebody touched it
  go(e, f, shot, stand, asked) {
    if (!f?.gait) return e === on?.e ? stop() : undefined;
    if (!e.dataset.walks) {
      e.dataset.walks = '1';
      e.tabIndex = 0;
      e.setAttribute('role', 'button');
      e.setAttribute('aria-label', 'Let it walk');
      e.title = 'Touch it: it walks, or it stands';
      const touch = () => (on?.e === e ? stop(true) : amble.go(e, e.stands, shot, stand, true));
      e.addEventListener('click', touch);
      e.addEventListener('keydown', k => (k.key === 'Enter' || k.key === ' ') && (k.preventDefault(), touch()));
    }
    e.stands = f;
    if (on?.e === e) {
      // a handle was pulled: it goes on walking, by the new numbers
      const a = aim(f);
      if (a.key === on.key && Math.abs(Math.log(a.N / on.N)) < 0.4) ((a.kept = on.kept), (a.N = on.N));
      Object.assign(on, a);
      if (on.t > on.end - 6) on.end = on.t + 6;
      return;
    }
    if (!asked && (still() || (amble.slow && !amble.patient))) return;
    stop(true);
    const w = e.clientWidth;
    if (w < 120) return;
    const dpr = Math.max(1, Math.min(2, Math.max(1.4, devicePixelRatio || 1), WIDE / w));
    on = {
      ...aim(f),
      e,
      shot,
      stand,
      w,
      dpr,
      t: 0,
      u: 0,
      way: 0,
      much: 0,
      n: 0,
      late: 0,
      end: Math.max(2, Math.ceil(REST / f.gait.T)) * f.gait.T,
      last: performance.now(),
    };
    if (asked && amble.slow) on.late = -1e9;
    e.setAttribute('aria-pressed', 'true');
    on.raf = requestAnimationFrame(step);
  },
};
