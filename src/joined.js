// Two lives joined, on the same two sheets. On paper, the one that gives, as you would see it. On blueprint, the one
// that takes, as a working drawing with its new sizes. Between them, across the fold, what passes: its number, the law, the sum.
import { planOf, planned } from './plan/index.js';
import { proofPic } from './proved.js';
import { lone, begin } from './chains/splice.js';
import { esc, cl, cap, alone, curveOf, mostOf, sliders, howLarge, pictures, pulls, hold, now, reveal, center } from './spread.js';
const xOf = (q, t) => (q.log ? q.a * (q.b / q.a) ** t : q.a + (q.b - q.a) * t);
export const joinable = C => C.parts === 2 && planned(lone(C.X.id)) && planned(lone(C.Bid));
// the taker’s own working drawing, with the numbers it has now. A size that comes from the giver is yellow, and is not pulled here
export function takerPlan(C, j, v, p, w, h) {
  const s = C.segs[j],
    svg = planOf(lone(C.Bid), s.j)(lone(C.Bid), s.j, v.b, v.pb, w, h).svg(),
    has = id => C.k.some(q => q.id === 'b.' + id && !q.hid);
  return svg.replace(/<g class="pull" data-k="(\w+)"([^>]*?)>(<rect[^>]*>)<text class="nu hot"/g, (a, id, r, bk) =>
    has(id)
      ? `<g class="pull" data-k="b.${id}"${r}>${bk}<text class="nu hot"`
      : `<g class=""${r.replace(/ (tabindex|role|aria-label)="[^"]*"/g, '')}>${bk}<text class="nu out"`,
  );
}
// what the taker does alone, at the same step
export const aloneAt = (C, j) => {
  const B = lone(C.Bid),
    p = begin(B);
  return [B.f(p)[C.segs[j].j], p];
};
export function joined(o) {
  const { ink, blue, C } = o,
    n = C.d.length - 1,
    c = C.cut,
    start = begin(C),
    k = id => C.k.find(q => q.id === id),
    S = hold({ C, p: { ...start }, step: c, to: o.to, law: null, sel: C.sel });
  ink.innerHTML =
    o.crumbs +
    `<section class="sp l jn"><header><h1>${esc(o.head)}</h1><p><a href="#life/${o.A}">${esc(o.a)}</a> gives ${esc(o.what)} to <a href="#life/${C.Bid}">${esc(o.b)}</a>. Calculated, not built ≈.</p></header><div class="stage"><canvas></canvas><div class="bar"><i></i><span></span></div></div><p class="cap"></p><div class="hs"></div><div class="wire"><div><b>${esc(alone(C.d[c][1]))}</b><span id="wn"></span></div></div><div class="lad"><div class="ru"></div><svg aria-hidden="true"></svg></div><div class="info"><div><h3>Why it works</h3><p>${esc(o.say)}</p><h3>Does it matter?</h3><p>${esc(o.matters)}</p><p class="src"><a href="${o.wrong}" target="_blank" rel="noopener">Something wrong here?</a></p></div>${o.others}</div></section><span class="pass"></span>`;
  const law = C.l[c];
  blue.innerHTML = `<nav class="crumb r"><button class="back" hidden>Put it back</button><a href="${o.next[1]}">${esc(o.next[0])}</a></nav><section class="sp r jn"><header><h1></h1><p></p></header><div class="stage"></div><div class="hs"></div><div class="wire"><div><button class="lw" data-law="${c}"><b>${esc(cap(law.w))}</b> <i>${esc(law.eq)}</i> ✓</button><div class="hs jh"></div></div></div><ol class="st">${C.d
    .slice(c + 1)
    .map(
      (d, q) =>
        `<li>${q ? `<button class="eqn" data-law="${c + q}" title="${esc(C.l[c + q].w)}"><i>${esc(C.l[c + q].eq)} </i>✓</button>` : '<span class="eqn"></span>'}<button data-i="${c + 1 + q}"><b></b><span>${esc(d[1])}</span><em></em></button></li>`,
    )
    .join(
      '',
    )}</ol><div class="info"><div class="pf"></div><div class="cu"></div><div class="ma"></div></div><div class="info opn" hidden></div></section><span class="pass"></span>`;
  const L = ink.querySelector('.sp'),
    R = blue.querySelector('.sp'),
    back = blue.querySelector('.back');
  let raf = 0,
    was = null;
  // the handles a step hangs on. Those of the join itself stay in the middle
  const mid = C.k.filter(q => q.l === c && !q.hid),
    near = i => C.k.filter(q => !q.hid && (i ? q.l === i - 1 && q.l !== c : q.l == null)),
    set = (id, t) => {
      S.sel = id;
      S.p = { ...S.p, [id]: xOf(k(id), cl(t)) };
      paint(true);
    },
    // one step is chosen on each sheet
    go = i => {
      if (i <= c) S.step = i;
      else S.to = i;
      const q = near(i)[0];
      if (q) S.sel = q.id;
      paint();
    },
    show = l => {
      S.law = l;
      paint();
      if (l != null) reveal(R.querySelector('.opn'));
    };
  const inks = quick => now() === S && (was = pictures(L, S, o.draw, was, quick, c + 1));
  const past = (v, p) => C.lim.find(l => l[1](v, p)),
    ends = (v, p) => Math.min(...C.lim.filter(l => l[1](v, p)).map(l => l[0]), Infinity),
    told = (j, v, p) => (j > ends(v, p) || !isFinite(v[j]) ? 'never' : C.d[j][2](v[j], p));
  back.onclick = () => ((S.p = { ...start }), paint());
  const paint = quick => {
    back.hidden = C.k.every(q => S.p[q.id] === start[q.id]);
    const { p, step: i, to: j } = S,
      v = C.f(p),
      no = past(v, p),
      h1 = R.querySelector('h1'),
      [was0, p0] = aloneAt(C, j),
      B = lone(C.Bid),
      own = B.d[C.segs[j].j][2](was0, p0),
      say = told(j, v, p);
    h1.innerHTML = `${esc(alone(C.d[j][1]))}${say === 'never' ? ':' : ''} <b>${esc(say)}</b>`;
    h1.style.setProperty('--k', Math.min(1, 34 / h1.textContent.length).toFixed(2));
    R.querySelector('header p').innerHTML = no
      ? `<span class="no">${esc(cap(no[2]))}.</span> On its own: ${esc(own)}`
      : say === own
        ? 'The same as on its own.'
        : `On its own: ${esc(own)}`;
    const pl = R.querySelector('.stage'),
      r = pl.getBoundingClientRect();
    let g = '';
    if (say !== 'never')
      try {
        g = takerPlan(C, j, v, p, Math.round(r.width), Math.round(r.height));
      } catch {}
    pl.innerHTML = g && !/NaN|Infinity|undefined/.test(g) ? g : `<p class="none">${esc(cap(no ? no[2] : 'it no longer works'))}.</p>`;
    sliders(L.querySelector('.hs'), near(i), p, quick);
    sliders(R.querySelector('.hs'), near(j), p, quick);
    sliders(R.querySelector('.jh'), mid, p, quick);
    // what passes, on both sheets at once, so that it lies across the fold
    const wr = L.querySelector('.wire');
    for (const e of [ink, blue]) {
      const q = e.querySelector('.pass');
      q.textContent = told(c, v, p);
      q.style.setProperty('--at', L.offsetTop + wr.offsetTop + wr.offsetHeight / 2 + 'px');
    }
    let sum = '';
    try {
      sum = no && no[0] < c ? '' : law.now(v, p);
    } catch {}
    ink.querySelector('#wn').textContent = no && no[0] === c ? `Here it stops: ${no[2]}` : /NaN|undefined/.test(sum) ? '' : sum;
    R.querySelectorAll('.st [data-i]').forEach(b => {
      const q = +b.dataset.i,
        t = told(q, v, p),
        [w0, q0] = aloneAt(C, q),
        a = B.d[C.segs[q].j][2](w0, q0),
        [e, , m] = b.children;
      e.textContent = t;
      e.className = t.length > 12 ? 'lg' : '';
      m.textContent = a === t ? '' : 'alone ' + a;
      b.setAttribute('aria-pressed', q === j);
    });
    if (!quick) center(R.querySelector('.st'));
    const low = R.querySelector('.opn'),
      at = S.law;
    low.hidden = at == null;
    low.previousElementSibling.hidden = at != null;
    if (at != null) {
      if (low.dataset.l !== String(at)) low.innerHTML = o.law(at);
      low.dataset.l = at;
      let t = '';
      try {
        t = no && no[0] <= at ? '' : C.l[at].now(v, p);
      } catch {}
      low.querySelector('#ln').textContent = /NaN|undefined/.test(t) ? '' : t;
    } else {
      R.querySelector('.pf').innerHTML = proofPic(C.l[j - 1]);
      R.querySelector('.cu').innerHTML = curveOf(S, v);
      R.querySelector('.ma').innerHTML =
        mostOf(S, v, q => (q.id.startsWith('a.') ? `<s title="${esc(o.a)}"></s>` : '')) + `<p class="key"><s></s> ${esc(o.a)}’s own</p>`;
    }
    const d = C.d[i],
      l = i ? C.l[i - 1] : null;
    howLarge(L, d[3] ? d[3](v, p) : 0, o.size, `${alone(d[1])} ${told(i, v, p)}. `);
    L.querySelector('.cap').insertAdjacentHTML(
      'beforeend',
      l ? ` <button class="lw" data-law="${i - 1}" title="${esc(l.w)}">${esc(l.eq)} ✓</button>` : '',
    );
    cancelAnimationFrame(raf);
    if (window.__hold) return;
    raf = requestAnimationFrame(() => inks(quick));
    clearTimeout(S.t);
    if (quick) S.t = setTimeout(inks, 200);
  };
  for (const e of [L, R]) {
    e.oninput = a => a.target.dataset.k && set(a.target.dataset.k, a.target.value / 1000);
    e.onclick = a => {
      const f = a.target.closest('[data-law]'),
        i = a.target.closest('[data-i]'),
        m = a.target.closest('.ma button');
      if (a.target.closest('.pf a')) return (a.preventDefault(), show(S.to - 1));
      if (a.target.id === 'cl') return show(null);
      if (f) {
        const l = +f.dataset.law;
        go(l < c ? l + 1 : l === c ? S.to : l + 1);
        return show(l);
      }
      if (i) return go(+i.dataset.i);
      if (m) {
        S.sel = m.dataset.k;
        const q = k(S.sel);
        if (q.l !== c) q.l == null ? (S.step = 0) : q.l < c ? (S.step = q.l + 1) : (S.to = q.l + 1);
        paint();
      }
    };
  }
  pulls(R, S, k, set);
  Object.assign(S, {
    set,
    go,
    show,
    paint,
    shut: () => S.law != null && (show(null), true),
    by: d => S.to + d > c && S.to + d <= n && go(S.to + d),
  });
  paint();
}
