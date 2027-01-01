// The questions that the laws answer. On the first page each stands beside one working drawing without its words; on its own page
// every law has one, and at the same place on paper stands the life that it was drawn from.
import { planOf } from './plan/index.js';
export const ASKS = [
  {
    id: 'hold',
    q: 'How does it hold on, or shake off?',
    say: 'A foot, an arm or a leaf meets a surface. Its smallest parts decide whether it sticks or lets go.',
    L: ['hairs', 'suck', 'dry', 'shake'],
  },
  {
    id: 'move',
    q: 'How does it move?',
    say: 'To walk, to leap, to sink slowly, to fly or to swim, a body works with its own weight, with air or with water, and it pays for every push.',
    L: ['walk', 'jump', 'damp', 'fall', 'float', 'fly', 'slip', 'swim'],
  },
  {
    id: 'light',
    q: 'How does it use light, sound or scent?',
    say: 'Layers and bumps choose which light comes back. Eyes, ears and noses tell what is out there. Rows of cells add up their volts.',
    L: ['colour', 'glare', 'see', 'hear', 'smell', 'volts'],
  },
  {
    id: 'whole',
    q: 'What keeps it from breaking?',
    say: 'Every shell, bone and stem has a limit. These tricks keep the load below it.',
    L: ['crack', 'slide', 'light', 'span', 'stand', 'carry'],
  },
  {
    id: 'live',
    q: 'How does it keep going?',
    say: 'Air, blood, warmth and sleep must come as fast as they are used up.',
    L: ['flow', 'breathe', 'burn', 'beat', 'breath', 'dive', 'sleep'],
    also: '<a href="#law/one">One body</a> joins three of them: fire, heart and breath.',
  },
];
// the step whose drawing shows the trick of a law; the first that a life has
const SHOW = {
  hairs: 'tuft',
  suck: 'self',
  dry: 'drop',
  shake: 'clump',
  walk: 'stride',
  jump: 'self',
  damp: 'open ribbon',
  fall: 'fall2',
  float: 'giveway',
  fly: 'wing',
  slip: 'ribs',
  swim: 'wake',
  colour: 'wave',
  glare: 'dark',
  see: 'grain',
  hear: 'count',
  smell: 'reach',
  volts: 'field',
  crack: 'crack',
  slide: 'pullout',
  light: 'self wall',
  span: 'ribs span',
  stand: 'could',
  carry: 'limb',
  flow: 'self',
  breathe: 'soak',
  burn: 'fire',
  beat: 'rate',
  breath: 'air',
  dive: 'blood',
  sleep: 'day',
};
export const askOf = l => ASKS.find(a => a.L.includes(l)),
  // the laws in the order of the questions
  inOrder = LAWS => ASKS.flatMap(a => a.L.map(l => LAWS.find(q => q.id === l))),
  stepOf = (l, C) =>
    SHOW[l]
      .split(' ')
      .map(n => C.d.findIndex(d => d[0] === n))
      .find(i => i >= 0) ?? -1;
// a working drawing with its words and sizes taken off
export function plate(l, C, p = Object.fromEntries(C.k.map(k => [k.id, k.s])), i = stepOf(l, C)) {
  const v = C.f(p);
  return planOf(C, i)(C, i, v, p, 520, 330)
    .svg()
    .replace(/<text[^]*?<\/text>/g, '')
    .replace(/<g class="(pull)?"[^]*?<\/g>/g, '')
    .replace('class="wd"', 'class="wd plate" aria-hidden="true"');
}
// close around what is drawn, for the words left room behind them
export function crop(e) {
  if (e.dataset.ok) return;
  let [a, b, c, d] = [1e9, 1e9, -1e9, -1e9];
  for (const q of e.querySelectorAll('path,circle')) {
    if (q.closest('clipPath') || q.hasAttribute('clip-path')) continue;
    const r = q.getBBox();
    [a, b, c, d] = [Math.min(a, r.x), Math.min(b, r.y), Math.max(c, r.x + r.width), Math.max(d, r.y + r.height)];
  }
  if (c < a) return;
  [a, b, c, d] = [Math.max(0, a), Math.max(0, b), Math.min(520, c), Math.min(330, d)];
  // a thin or a small one is not blown up
  const w = Math.max(c - a, 150) + 12,
    h = Math.max(d - b, 110) + 12;
  e.setAttribute('viewBox', [(a + c - w) / 2, (b + d - h) / 2, w, h].map(x => x.toFixed(1)).join(' '));
  e.removeAttribute('width');
  e.removeAttribute('height');
  e.dataset.ok = 1;
}
const num = n => n.toLocaleString('en-US');
// one question: its laws in blue, and at the same place on paper the life that each was drawn from
export function askPage(a, { ink, blue, LAWS, faceOf, ways, crumbs, esc, thumbs }) {
  document.title = a.q;
  const nx = ASKS[(ASKS.indexOf(a) + 1) % ASKS.length],
    Q = a.L.map(l => LAWS.find(q => q.id === l)),
    F = Q.map(faceOf),
    cols = Q.length > 4 ? 3 : 2,
    grid = T => `<div class="qs" style="--c:${cols};--r:${Math.ceil(Q.length / cols)}">${T.join('')}</div>`;
  ink.innerHTML = `${crumbs(['The book', '#'], [a.q])}<div class="bk-l ask"><h1>${esc(a.q)}</h1><p class="lead">${esc(a.say)}</p>${grid(
    F.map(
      (f, i) =>
        `<a class="qt" data-l="${Q[i].id}" href="${f.href}"><span class="qp">${f.pic()}</span><span class="qc"><b>${esc(f.n)}</b><i>${ways(Q[i]) === 1 ? 'the only one so far' : `one of ${num(ways(Q[i]))} lives`}</i></span></a>`,
    ),
  )}</div>`;
  blue.innerHTML = `<nav class="crumb r"><a href="#ask/${nx.id}">Next: ${esc(nx.q)}</a></nav><div class="bk-r ask"><h2>${Q.length} laws, one drawing each</h2><p class="sm">Each is drawn from the numbers of the life at the same place on paper. ${a.also || 'Touch one to open its law.'}</p>${grid(
    Q.map(
      (q, i) =>
        `<a class="qt" data-l="${q.id}" href="#law/${q.id}"><span class="qp">${plate(q.id, F[i].C())}</span><span class="qc"><b>${esc(q.n)}</b><i>${esc(q.eq)}</i></span></a>`,
    ),
  )}</div>`;
  blue.querySelectorAll('.plate').forEach(crop);
  // what is touched on one sheet answers on the other
  const all = [ink, blue].flatMap(s => [...s.querySelectorAll('.qt')]),
    on = l => all.forEach(e => e.classList.toggle('on', e.dataset.l === l));
  for (const e of all) {
    e.addEventListener('pointerenter', () => on(e.dataset.l));
    e.addEventListener('pointerleave', () => on(null));
    e.addEventListener('focus', () => on(e.dataset.l));
    e.addEventListener('blur', () => on(null));
  }
  thumbs();
}
