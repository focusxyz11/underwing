// One spread, two sheets, one grid. Row by row they speak of the same thing at the same height:
//   the name            | what the chosen step comes to, and its law
//   what you would see  | the working drawing of it, with its sizes on it
//   every part, by size | every step, by number
//   the trick, its home | what is proved, the curve, what matters most
// One step is chosen for both.
import { PLAN } from './plan/movers.js';
import { proofPic } from './proved.js';
import { drawn, ladder } from './field.js';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  tOf = (q, x) => (q.log ? Math.log(x / q.a) / Math.log(q.b / q.a) : (x - q.a) / (q.b - q.a)),
  xOf = (q, t) => (q.log ? q.a * (q.b / q.a) ** t : q.a + (q.b - q.a) * t),
  cap = s => s[0].toUpperCase() + s.slice(1),
  // a step's name, on its own: “so it bends” is “It bends”
  alone = s => cap(s.replace(/^(and|so) /, ''));
export const planned = C => !C.j && C.d.every(d => PLAN[d[0]]);
let S = null;
export const now = () => S;
export function spread(o) {
  const { ink, blue, C, start, step } = o;
  S = { C, p: { ...start }, step, sel: C.sel || C.k[0].id };
  ink.innerHTML =
    o.crumbs +
    `<section class="sp l"><header><h1>${esc(o.name)}</h1><p>${o.latin ? `<em>${esc(o.latin)}</em> ` : ''}${esc(o.tag)}</p></header><div class="stage"><canvas></canvas><div class="bar"><i></i><span></span></div></div><p class="cap"></p><div class="lad"><div class="ru"></div><svg aria-hidden="true"></svg></div><div class="info"><div><h3>The trick</h3><p>${esc(o.trick)}</p><h3>In this one</h3><p>${esc(o.seen)}</p><p class="src">${o.src}</p></div>${o.home}</div></section>`;
  blue.innerHTML = `<nav class="crumb r"><button class="back" hidden>Put it back</button><a href="${o.next[1]}">${esc(o.next[0])}</a></nav><section class="sp r"><header><h1></h1><p></p></header><div class="stage"></div><div class="hs"></div><ol class="st">${C.d.map((d, i) => `<li>${i ? `<span class="eqn" title="${esc(C.l[i - 1].w)}"><i>${esc(C.l[i - 1].eq)} </i>✓</span>` : '<span class="eqn"></span>'}<button data-i="${i}"><b></b><span>${esc(d[1])}</span></button></li>`).join('')}</ol><div class="info"><div class="pf"></div><div class="cu"></div><div class="ma"></div></div><p class="ft"><span>${o.gives.length ? 'It can hand on ' + o.gives.map(g => `<a href="${g[2]}">${esc(g[0])} <i>${g[1]}</i></a>`).join(' ') : ''}</span><a href="${o.wrong}" target="_blank" rel="noopener">Something wrong here?</a></p></section>`;
  const L = ink.querySelector('.sp'),
    R = blue.querySelector('.sp'),
    big = L.querySelector('canvas'),
    k = id => C.k.find(q => q.id === id);
  let raf = 0,
    was = null;
  const near = i => {
    const a = C.k.filter(q => (i ? q.l === i - 1 : q.l == null)),
      b = k(C.d[i][4]);
    return a.length ? a : [b || k(S.sel)];
  };
  const set = (id, t) => {
    S.sel = id;
    S.p = { ...S.p, [id]: xOf(k(id), cl(t)) };
    paint(true);
  };
  const go = i => {
    S.step = i;
    S.sel = near(i)[0].id;
    paint();
  };
  S.set = set;
  S.go = go;
  // the shape of the last number as one handle is pulled, and what a tenth more of each does to it
  const curve = v => {
    const q = k(S.sel),
      n = C.d.length - 1,
      N = 60,
      stops = (w, p) => (C.lim || []).some(l => l[1](w, p)),
      ys = Array.from({ length: N + 1 }, (_, i) => {
        const p = { ...S.p, [q.id]: xOf(q, i / N) },
          w = C.f(p);
        return isFinite(w[n]) && w[n] > 0 && !stops(w, p) ? w[n] : null;
      }),
      cut = ys.reduce(
        (a, y, i) =>
          y == null
            ? a +
              `<rect class="no" x="${(4 + ((i - 0.5) / N) * 232).toFixed(1)}" y="22" width="${(232 / N + 0.5).toFixed(1)}" height="100"/>`
            : a,
        '',
      ),
      g = ys.filter(y => y != null),
      lo = Math.min(...g),
      hi = Math.max(...g),
      log = hi / lo > 30,
      Y = y => 118 - (log ? Math.log(y / lo) / Math.log(hi / lo || 2) : (y - lo) / (hi - lo || 1)) * 96;
    let d = '',
      on = 0;
    ys.forEach((y, i) =>
      y == null ? (on = 0) : ((d += (on ? 'L' : 'M') + (4 + (i / N) * 232).toFixed(1) + ' ' + Y(y).toFixed(1)), (on = 1)),
    );
    const t = cl(tOf(q, S.p[q.id])),
      say = x => C.d[n][2](x, S.p);
    return `<h3>As you change the ${esc(q.n)}</h3><svg viewBox="0 0 240 150">${cut}<path class="ax" d="M4 122H236"/><path class="cv" d="${d}"/>${isFinite(v[n]) && v[n] > 0 && !stops(v, S.p) ? `<circle class="pt" cx="${(4 + t * 232).toFixed(1)}" cy="${Y(v[n]).toFixed(1)}" r="5"/>` : ''}<text x="4" y="12">${esc(say(hi))}</text><text x="4" y="143">${esc(q.f(q.a).replace(/^[^\d]*/, ''))}</text><text x="236" y="143" text-anchor="end">${esc(q.f(q.b).replace(/^[^\d]*/, ''))}</text></svg><p>${stops(v, S.p) ? 'Now it never does.' : `${esc(alone(C.d[n][1]))} ${esc(isFinite(v[n]) ? say(v[n]) : '')}.${cut ? ' Shaded: it never does.' : ''}`}</p>`;
  };
  const most = v => {
    const n = C.d.length - 1,
      a = C.k
        .map(q => ({ q, d: (C.f({ ...S.p, [q.id]: S.p[q.id] * 1.1 })[n] / v[n] - 1) * 100 }))
        .filter(a => isFinite(a.d))
        .sort((a, b) => Math.abs(b.d) - Math.abs(a.d))
        .slice(0, 6),
      m = Math.max(10, ...a.map(a => Math.abs(a.d)));
    return `<h3>10% more of each moves it by</h3>${a.map(({ q, d }) => `<button data-k="${q.id}" class="${q.id === S.sel ? 'on' : ''}"><span>${esc(cap(q.n))}</span><i><u style="${d < 0 ? 'right:50%' : 'left:50%'};width:${((Math.abs(d) / m) * 50).toFixed(1)}%"></u></i><b>${d > 0 ? '+' : '−'}${Math.abs(d) < 9.95 ? Math.abs(d).toFixed(1) : Math.round(Math.abs(d))}%</b></button>`).join('')}`;
  };
  const inks = quick => {
    const p = S.p,
      v = C.f(p),
      r = big.parentNode.getBoundingClientRect(),
      z = Math.floor(Math.min(r.height, r.width - 40));
    big.style.width = big.style.height = z + 'px';
    o.draw(big, S.step, p, v, quick);
    const e = L.querySelector('.lad'),
      w = e.clientWidth,
      c = Math.min(66, Math.floor(w / C.d.length) - 6),
      g = ladder(
        C.d.map(d => (d[3] ? d[3](v, p) : 0)),
        w,
        c,
      ),
      box = e.querySelector('.ru'),
      sv = e.querySelector('svg');
    if (!g) return;
    sv.setAttribute('viewBox', `0 0 ${w} 44`);
    sv.innerHTML = g.svg;
    box.style.height = c + 'px';
    if (!box.childElementCount)
      box.innerHTML = g.at.map(a => `<button data-i="${a.i}" aria-label="${esc(C.d[a.i][1])}"><canvas></canvas></button>`).join('');
    g.at.forEach(a => {
      const b = box.querySelector(`[data-i="${a.i}"]`);
      b.style.cssText = `left:${(a.x - c / 2).toFixed(1)}px;width:${c}px;height:${c}px`;
      b.setAttribute('aria-pressed', a.i === S.step);
      if (!quick && was !== JSON.stringify(p)) o.draw(b.firstChild, a.i, p, v, true);
    });
    if (!quick) was = JSON.stringify(p);
  };
  // past a limit, what comes after it never happens
  const ends = (v, p) => Math.min(...(C.lim || []).filter(l => l[1](v, p)).map(l => l[0]), Infinity),
    told = (j, v, p) => (j > ends(v, p) ? 'never' : C.d[j][2](v[j], p));
  const back = blue.querySelector('.back');
  back.onclick = () => ((S.p = { ...o.start }), paint());
  const paint = quick => {
    back.hidden = C.k.every(q => S.p[q.id] === o.start[q.id]);
    const { p, step: i } = S,
      v = C.f(p),
      d = C.d[i],
      l = C.l[Math.max(0, i - 1)];
    R.querySelector('h1').innerHTML = `${esc(alone(d[1]))} <b>${esc(told(i, v, p))}</b>`;
    R.querySelector('header p').innerHTML = i
      ? `${esc(cap(l.w))}: <span class="eq">${esc(l.eq)}</span>`
      : 'The first number. Everything after it follows.';
    const pl = R.querySelector('.stage'),
      r = pl.getBoundingClientRect();
    pl.innerHTML = PLAN[d[0]](C, i, v, p, Math.round(r.width), Math.round(r.height)).svg();
    // the handles that this step hangs on
    const hs = R.querySelector('.hs'),
      K = near(i);
    if (hs.dataset.i !== String(i)) {
      hs.dataset.i = i;
      hs.innerHTML = K.map(
        q => `<label><span></span><input type="range" min="0" max="1000" data-k="${q.id}" aria-label="${esc(q.n)}"></label>`,
      ).join('');
    }
    hs.querySelectorAll('input').forEach(e => {
      const q = k(e.dataset.k);
      if (document.activeElement !== e || !quick) e.value = Math.round(cl(tOf(q, p[q.id])) * 1000);
      e.previousSibling.textContent = q.f(p[q.id]);
    });
    R.querySelectorAll('.st button').forEach((b, j) => {
      b.firstChild.textContent = told(j, v, p);
      b.setAttribute('aria-pressed', j === i);
    });
    R.querySelector('.pf').innerHTML = proofPic(l);
    R.querySelector('.cu').innerHTML = curve(v);
    R.querySelector('.ma').innerHTML = most(v);
    const w = d[3] ? d[3](v, p) : 0,
      z = Math.min(L.querySelector('.stage').clientHeight, L.querySelector('.stage').clientWidth - 40),
      // the picture shows w metres across its middle 93%
      px = z,
      a = drawn(px, w),
      nice = w
        ? [1, 2, 5]
            .map(m => m * 10 ** Math.floor(Math.log10(w * 0.3)))
            .filter(m => m <= w * 0.42)
            .pop()
        : 0;
    L.querySelector('.cap').textContent = a ? cap(a) + ' ≈' : '';
    const bar = L.querySelector('.bar');
    bar.hidden = !w;
    if (w) {
      bar.firstChild.style.width = ((nice / w) * px).toFixed(0) + 'px';
      bar.lastChild.textContent = o.size(nice);
    }
    cancelAnimationFrame(raf);
    if (window.__hold) inks();
    else {
      raf = requestAnimationFrame(() => inks(quick));
      clearTimeout(S.t);
      if (quick) S.t = setTimeout(() => S.C === C && inks(), 200);
    }
  };
  L.querySelector('.lad').onclick = e => {
    const b = e.target.closest('button');
    if (b) go(+b.dataset.i);
  };
  R.oninput = e => e.target.dataset.k && set(e.target.dataset.k, e.target.value / 1000);
  R.onclick = e => {
    const a = e.target.closest('.st button'),
      b = e.target.closest('.ma button');
    if (a) go(+a.dataset.i);
    if (b) {
      S.sel = b.dataset.k;
      const l = k(S.sel).l;
      S.step = l == null ? 0 : l + 1;
      paint();
    }
  };
  // a blue size on the drawing is a handle: pull it right or up for more
  let pull = null;
  R.onpointerdown = e => {
    const g = e.target.closest('.pull');
    if (!g) return;
    e.preventDefault();
    pull = { k: g.dataset.k, x: e.clientX - e.clientY, t: tOf(k(g.dataset.k), S.p[g.dataset.k]) };
    R.setPointerCapture(e.pointerId);
  };
  R.onpointermove = e => pull && set(pull.k, pull.t + (e.clientX - e.clientY - pull.x) / 320);
  R.onpointerup = R.onpointercancel = () => (pull = null);
  R.onkeydown = e => {
    const g = e.target.closest('.pull'),
      d = { ArrowRight: 0.02, ArrowUp: 0.02, ArrowLeft: -0.02, ArrowDown: -0.02 }[e.key];
    if (!g || !d) return;
    e.preventDefault();
    const id = g.dataset.k;
    set(id, tOf(k(id), S.p[id]) + d);
    R.querySelector(`.pull[data-k="${id}"]`)?.focus();
  };
  S.paint = paint;
  paint();
}
