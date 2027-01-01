// One animal whole: on paper the living thing, with its parts in their places; on blueprint every law that was measured on its kind.
// One pull makes all of it bigger, and each law answers in its own way.
import { PART, firstEnd } from './laws/whole.js';
import { plate, crop } from './asks.js';
import { where } from './draw/where.js';
import { grown } from './facts.js';
const TOP = 1.3, // the slider ends at 10^1.3, twenty times as long
  // which way the word of a part stands from its place
  SIDE = { eye: 'l', ear: 'r', nose: 'l', brain: 'u', heart: 'd', lungs: 'r', blood: 'r', fire: 'r', wing: 'u', leg: 'r', hip: 'r' },
  few = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
export function wholePage(w, o) {
  const { ink, blue, LAWS, MANY, crumbs, esc, cap, wt, draw, next, find, ph } = o,
    C = Object.fromEntries(w.laws.map(g => [g, MANY[g].chain(w.by[g])])),
    start = Object.fromEntries(w.laws.map(g => [g, Object.fromEntries(C[g].k.map(k => [k.id, k.s]))])),
    law = g => LAWS.find(q => q.id === PART[g].law),
    f = o.look(w),
    at = where(f),
    end = firstEnd(C),
    n = w.laws.length,
    cols = n > 4 ? 3 : n > 1 ? 2 : 1;
  document.title = w.c;
  ink.innerHTML = `${crumbs(['The book', '#'], ['Whole animals', '#whole'], [w.c])}<div class="bk-l wh"><h1>${esc(w.c)}</h1><p class="lead">${w.c !== w.n && !ph ? `<i>${esc(w.n)}</i>. ` : ''}${few[n]} laws at work in one body. Touch a ${at ? 'part' : 'law'}.</p><div class="wst"><div class="box" style="--k:${Math.min(1.24, 0.5 / ((at?.ground?.[1] ?? 0.8) - 0.43)).toFixed(3)}"><canvas class="big"></canvas><canvas class="wee" aria-hidden="true"></canvas>${
    at
      ? w.laws
          .filter(g => at[PART[g].part])
          .map(g => {
            const [x, y] = at[PART[g].part];
            return `<a class="prt ${SIDE[PART[g].part]}" data-g="${g}" href="#${g}/${w.by[g].id}" style="left:${(x * 100).toFixed(1)}%;top:${(y * 100).toFixed(1)}%"><span>${PART[g].part}</span></a>`;
          })
          .join('')
      : ''
  }</div></div><p class="sm say"></p></div>`;
  blue.innerHTML = `<nav class="crumb r"><a href="#whole/${next.id}">Next: ${esc(next.c)}</a></nav><div class="bk-r wh"><h2></h2><label class="zz"><input type="range" min="0" max="1000" value="0" aria-label="Make it bigger"><b></b></label><p class="sm fail"></p><div class="qs" style="--c:${cols};--r:${Math.ceil(n / cols)}">${w.laws
    .map(
      g =>
        `<a class="qt" data-g="${g}" href="#${g}/${w.by[g].id}"><span class="qp"></span><span class="qc"><em></em><b></b><i></i></span></a>`,
    )
    .join(
      '',
    )}</div><label class="fd">Find an animal <input id="wf" type="search" list="wl" autocomplete="off" spellcheck="false" placeholder="mouse, horse, owl"><datalist id="wl">${find}</datalist></label></div>`;
  const $ = q => blue.querySelector(q) || ink.querySelector(q),
    box = $('.box'),
    big = $('canvas.big'),
    wee = $('canvas.wee'),
    step = (g, k = 'tell') => C[g].d.findIndex(d => d[0] === (PART[g][k] || PART[g].tell)),
    told = (g, p) => {
      const i = step(g);
      return C[g].d[i][2](C[g].f(p)[i], p);
    },
    // where a copy of this size fails by one law; no law here says so for the others
    ends = Object.fromEntries(w.laws.map(g => [g, PART[g].ends ? C[g].f(start[g])[C[g].d.findIndex(d => d[0] === 'grown')] : Infinity])),
    two = x => +x.toPrecision(2);
  // each word stands on the first side where it covers no other place and no other word
  const settle = () => {
    const a = [...ink.querySelectorAll('.prt')],
      done = [],
      hit = (r, q) => r.left < q.right && q.left < r.right && r.top < q.bottom && q.top < r.bottom,
      dot = e => {
        const { left, top } = e.getBoundingClientRect();
        return { left: left - 6, right: left + 6, top: top - 6, bottom: top + 6 };
      };
    for (const e of a) {
      const mine = SIDE[PART[e.dataset.g].part],
        word = e.firstChild,
        clash = q => {
          e.className = 'prt ' + q;
          const r = word.getBoundingClientRect();
          return a.filter(b => b !== e && hit(r, dot(b))).length + 3 * done.filter(d => hit(r, d)).length;
        },
        by = [mine, ...'lrudvh'].map(q => [clash(q), q]);
      e.className = 'prt ' + by.reduce((m, q) => (q[0] < m[0] ? q : m))[1];
      done.push(word.getBoundingClientRect());
    }
  };
  // the paper: the animal as it is, and beside a larger copy the one of today
  const paper = () => {
      if (!box.clientWidth) return;
      draw(big, f);
    },
    small = z => {
      const s = box.clientWidth,
        g = at?.ground ? at.ground[1] : 0.86;
      wee.hidden = z < 1.02;
      if (wee.hidden) return;
      wee.width = Math.max(2, Math.round((big.width || 2) / z));
      wee.height = wee.width;
      const q = wee.getContext('2d');
      q.imageSmoothingQuality = 'high';
      q.drawImage(big, 0, 0, wee.width, wee.height);
      wee.style.cssText = `width:${(s / z).toFixed(1)}px;left:0;top:${(g * s * (1 - 1 / z)).toFixed(1)}px`;
    };
  let z = 1;
  const show = () => {
    const M = w.M * z ** 3,
      out = end && z > end.z;
    $('h2').textContent =
      z === 1
        ? 'What if it were bigger?'
        : `${two(z) === 2 ? 'Twice' : `${two(z)} times`} as long, ${two(two(z) ** 3).toLocaleString('en-US')} times as heavy`;
    $('.zz b').textContent = z === 1 ? 'life size' : w.M ? wt(+M.toPrecision(2)) + ' ≈' : `${two(z)} times`;
    // none of the laws here says when it fails, or only far past the end of the slider
    $('.fail').innerHTML =
      end && end.z < 1
        ? end.past
        : end && end.z < 10 ** TOP
          ? out
            ? `<b>Too big.</b> Past ${two(end.z)} times its size ≈, ${end.why}.`
            : `A copy built just like it could grow ${two(end.z)} times ≈. Past that, ${end.why}.`
          : `Every part grows alike. None of these laws stops a copy ${Math.round(10 ** TOP)} times as long; others may.`;
    for (const g of w.laws) {
      const e = blue.querySelector(`.qt[data-g="${g}"]`),
        p = grown(start[g], C[g].kd, z),
        i = step(g),
        was = told(g, start[g]),
        is = told(g, p),
        bad = z > ends[g],
        s = document.createElement('template');
      s.innerHTML = plate(PART[g].law, C[g], p, step(g, 'draw'));
      e.querySelector('.qp').replaceChildren(s.content.firstChild);
      crop(e.querySelector('.plate'));
      e.classList.toggle('bad', bad);
      e.querySelector('em').textContent = cap(C[g].d[i][1].replace(/^(so|and|but) /, ''));
      e.querySelector('b').textContent = is;
      e.querySelector('i').textContent = bad ? PART[g].ends : is === was ? law(g).n : `life size: ${was}`;
    }
    small(z);
  };
  // what is touched on one sheet answers on the other
  const all = [ink, blue].flatMap(s => [...s.querySelectorAll('[data-g]')]),
    on = g => all.forEach(e => e.classList.toggle('on', e.dataset.g === g));
  for (const e of all) {
    e.addEventListener('pointerenter', () => on(e.dataset.g));
    e.addEventListener('pointerleave', () => on(null));
    e.addEventListener('focus', () => on(e.dataset.g));
    e.addEventListener('blur', () => on(null));
  }
  let due = 0;
  $('.zz input').addEventListener('input', e => {
    z = 10 ** ((e.target.value / 1000) * TOP);
    if (e.target.value === '0') z = 1;
    cancelAnimationFrame(due);
    due = requestAnimationFrame(show);
  });
  $('#wf').addEventListener('change', e => {
    const t = e.target.value.trim().toLowerCase(),
      a = o.WH.find(a => a.c.toLowerCase() === t) || (t && o.WH.find(a => a.c.toLowerCase().includes(t) || a.n.toLowerCase().includes(t)));
    if (a) location.hash = '#whole/' + a.id;
  });
  const wide = f.q ? 8.46 / f.s.zoom / f.q : 0, // how much of the world the picture spans, in metres
    say = () => {
      const x = wide / (box.clientWidth * 2.646e-4);
      $('.say').innerHTML =
        `${wide && box.clientWidth ? `Drawn ${x >= 1.05 ? `${two(x)} times smaller` : x <= 0.95 ? `${two(1 / x)} times larger` : 'as large'} ${x >= 1.05 || x <= 0.95 ? 'than life' : 'as life'} ≈. ` : ''}${w.M > 1.25 * w.lo ? `Measured on animals of ${wt(+w.lo.toPrecision(2))} to ${wt(+w.M.toPrecision(2))}${ph ? '' : ', each law on others; the heaviest is drawn'}.` : `It weighs about ${wt(+w.M.toPrecision(2))}.`}${o.one ? ` <a href="#one/${w.id}">Fire, heart and breath work as one.</a>` : ''}`;
    };
  setTimeout(() => {
    paper();
    settle();
    say();
    show();
  }, 30);
  show();
  return {
    set: x => ((z = x), show()),
    get z() {
      return z;
    },
  };
}
