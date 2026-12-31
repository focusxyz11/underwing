// One spread, two sheets, one grid. Row by row they speak of the same thing at the same height:
//   the name            | what the chosen step comes to, and its law
//   what you would see  | the working drawing of it, with its sizes on it
//   every part, by size | every step, by number
//   the trick, its home | what is proved, the curve, what matters most
// One step is chosen for both.
import { planOf, planned } from './plan/index.js';
import { bodyPlan } from './plan/bodies.js';
import { len, like } from './bodies.js';
import { size } from './plan/kit.js';
import { proofPic } from './proved.js';
import { drawn, ladder } from './field.js';
import { GROW, NOTE, grown } from './facts.js';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  tOf = (q, x) => (q.log ? Math.log(x / q.a) / Math.log(q.b / q.a) : (x - q.a) / (q.b - q.a)),
  xOf = (q, t) => (q.log ? q.a * (q.b / q.a) ** t : q.a + (q.b - q.a) * t),
  cap = s => s[0].toUpperCase() + s.slice(1),
  // a step's name, on its own: “so it bends” is “It bends”
  alone = s => cap(s.replace(/^(and|so) /, ''));
// the shape of the last number, as one handle is pulled
export const curveOf = (S, v) => {
  const { C } = S,
    q = C.k.find(a => a.id === S.sel),
    n = C.d.length - 1,
    N = 60,
    stops = (w, p) => !C.soft && (C.lim || []).some(l => l[1](w, p)),
    ys = Array.from({ length: N + 1 }, (_, i) => {
      const p = { ...S.p, [q.id]: xOf(q, i / N) },
        w = C.f(p);
      return isFinite(w[n]) && w[n] > 0 && !stops(w, p) ? w[n] : null;
    }),
    cut = ys.reduce(
      (a, y, i) =>
        y == null
          ? a + `<rect class="no" x="${(4 + ((i - 0.5) / N) * 232).toFixed(1)}" y="22" width="${(232 / N + 0.5).toFixed(1)}" height="100"/>`
          : a,
      '',
    ),
    g = ys.filter(y => y != null),
    lo = Math.min(...g),
    hi = Math.max(...g),
    log = hi / lo > 30,
    // what does not change is a flat line, not the dust of the last digit
    flat = hi / lo < 1 + 1e-6,
    Y = y => (flat ? 70 : 118 - (log ? Math.log(y / lo) / Math.log(hi / lo || 2) : (y - lo) / (hi - lo || 1)) * 96);
  let d = '',
    on = 0;
  ys.forEach((y, i) =>
    y == null ? (on = 0) : ((d += (on ? 'L' : 'M') + (4 + (i / N) * 232).toFixed(1) + ' ' + Y(y).toFixed(1)), (on = 1)),
  );
  const t = cl(tOf(q, S.p[q.id])),
    say = x => C.d[n][2](x, S.p);
  return `<h3>As you change ${/^(what|how) /.test(q.n) ? '' : 'the '}${esc(q.n.replace(/^the /, ''))}</h3><svg viewBox="0 0 240 150">${cut}<path class="ax" d="M4 122H236"/><path class="cv" d="${d}"/>${isFinite(v[n]) && v[n] > 0 && !stops(v, S.p) ? `<circle class="pt" cx="${(4 + t * 232).toFixed(1)}" cy="${Y(v[n]).toFixed(1)}" r="5"/>` : ''}<text x="4" y="12">${esc(say(hi))}</text><text x="4" y="143">${esc(size(q.f(q.a)))}</text><text x="236" y="143" text-anchor="end">${esc(size(q.f(q.b)))}</text></svg><p>${stops(v, S.p) ? 'Now it never does.' : `${esc(alone(C.d[n][1]))} ${esc(isFinite(v[n]) ? say(v[n]) : '')}.${cut ? ' Shaded: it never does.' : ''}`}</p>`;
};
// what a tenth more of each handle does to the last number; mark: something to set before a name
export const mostOf = (S, v, mark = () => '') => {
  const { C } = S,
    n = C.d.length - 1,
    a = C.k
      .filter(q => !q.hid)
      .map(q => {
        // one more leg, or steel for pine, is a leap and not a tenth
        const [x, t] = q.try ? q.try(S.p[q.id]) : [S.p[q.id] * 1.1, q.n];
        return { q, t, d: (C.f({ ...S.p, [q.id]: x })[n] / v[n] - 1) * 100 };
      })
      .filter(a => isFinite(a.d))
      .sort((a, b) => Math.abs(b.d) - Math.abs(a.d))
      .slice(0, 6),
    m = Math.max(10, ...a.filter(a => !a.q.try).map(a => Math.abs(a.d))),
    far = d => Math.min(1, Math.abs(d) / m) * 50;
  return `<h3>10% more of each moves it by</h3>${a
    .map(
      ({ q, t, d }) =>
        `<button data-k="${q.id}" class="${q.id === S.sel ? 'on' : ''}"><span>${mark(q)}${esc(cap(t))}</span><i><u style="${d < 0 ? 'right:50%' : 'left:50%'};width:${far(d).toFixed(1)}%"></u></i><b>${
          d > 200
            ? '× ' + +(1 + d / 100).toPrecision(2)
            : Math.abs(d) < 0.05
              ? '0%'
              : `${d > 0 ? '+' : '−'}${Math.abs(d) < 9.95 ? Math.abs(d).toFixed(1) : Math.round(Math.abs(d))}%`
        }</b></button>`,
    )
    .join('')}`;
};
// one slider for each handle, with what it says now
export function sliders(hs, K, p, quick) {
  const key = K.map(q => q.id).join();
  if (hs.dataset.i !== key) {
    hs.dataset.i = key;
    hs.innerHTML = K.map(
      q => `<label><span></span><input type="range" min="0" max="1000" data-k="${q.id}" aria-label="${esc(q.n)}"></label>`,
    ).join('');
  }
  hs.querySelectorAll('input').forEach(e => {
    const q = K.find(a => a.id === e.dataset.k);
    if (document.activeElement !== e || !quick) e.value = Math.round(cl(tOf(q, p[q.id])) * 1000);
    const t = e.previousSibling;
    // a size of your own can be typed
    if (t.firstElementChild) return;
    t.textContent = q.f(p[q.id]);
    t.className = q.u ? 'ty' : '';
  });
}
// how large the picture on paper is drawn, in words and as a bar; before: what to say first
export function howLarge(L, w, say, before = '', after = '', room = 1) {
  // the picture shows w metres across its middle 93%
  const st = L.querySelector('.stage'),
    px = Math.min(st.clientHeight * room, st.clientWidth - 40),
    a = drawn(px, w),
    bar = L.querySelector('.bar');
  L.querySelector('.cap').textContent = before + (a ? cap(a) + ' ≈' + (after && '.' + after) : '');
  bar.hidden = !(w > 0);
  if (!(w > 0)) return;
  const n = [1, 2, 5]
    .map(m => m * 10 ** Math.floor(Math.log10(w * 0.3)))
    .filter(m => m <= w * 0.42)
    .pop();
  bar.firstChild.style.width = ((n / w) * px).toFixed(0) + 'px';
  bar.lastChild.textContent = say(n);
}
// for a life with no known size: where it stands on a line of shapes, with others that anybody knows
function shapes(e, C, S, pen, quick, was) {
  const draw = (to, i, p, ...o) => pen(to, i, { ...p, ...C.line.side }, ...o);
  const w = e.clientWidth,
    c = Math.min(66, w / 7),
    Z = C.line,
    X = x => c / 2 + (Math.log(x / Z.ends[0]) / Math.log(Z.ends[1] / Z.ends[0])) * (w - c),
    me = X(cl(Z.at(S.p), ...Z.ends)),
    box = e.querySelector('.ru'),
    on = [me],
    L = Z.of().filter(a => {
      const x = X(Z.x(a)),
        free = on.every(y => Math.abs(y - x) > c * 0.98);
      if (free) on.push(x);
      return free;
    });
  e.querySelector('svg').setAttribute('viewBox', `0 0 ${w} 44`);
  e.querySelector('svg').innerHTML =
    Z.ticks
      .map(t => `<path d="M${X(t).toFixed(1)} 14v9"/><text x="${X(t).toFixed(1)}" y="38" text-anchor="middle">${Z.say(t)}</text>`)
      .join('') +
    `<text x="${w - 2}" y="38" text-anchor="end">${Z.what}</text><path d="M2 14H${w - 2}"/>` +
    [me, ...L.map(a => X(Z.x(a)))].map(x => `<path class="to" d="M${x.toFixed(1)} 0V14"/>`).join('');
  box.style.height = c + 'px';
  const has = L.map(a => a.id).join();
  if (box.dataset.has !== has) {
    box.dataset.has = has;
    box.innerHTML =
      `<button data-i="0" aria-pressed="true" aria-label="This one"><canvas></canvas></button>` +
      L.map(a => `<a href="#${C.kd}/${a.id}" title="${esc(a.c)}" aria-label="${esc(a.c)}"><canvas></canvas></a>`).join('');
    [...box.children].slice(1).forEach((b, i) => {
      b.style.cssText = `left:${(X(Z.x(L[i])) - c / 2).toFixed(1)}px;width:${c}px;height:${c}px`;
      draw(b.firstChild, L[i], S.p, null, true);
    });
  }
  box.firstChild.style.cssText = `left:${(me - c / 2).toFixed(1)}px;width:${c}px;height:${c}px`;
  if (was !== JSON.stringify([S.p, S.b])) draw(box.firstChild.firstChild, 0, S.p, null, true);
  return JSON.stringify([S.p, S.b]);
}
// the chosen step on paper, and its parts on one line of sizes; N: how many of the steps
export function pictures(L, S, draw, was, quick, N = S.C.d.length) {
  const { C, p } = S,
    big = L.querySelector('canvas'),
    B = S.body,
    v = C.f(p),
    r = big.parentNode.getBoundingClientRect(),
    // a whole body is wide and low, so it may reach past the row above and below
    z = Math.floor(Math.min(r.height * (B && S.step === 'b' ? B.room : 1), r.width - 40));
  big.style.width = big.style.height = z + 'px';
  B && S.step === 'b' ? S.whole(big, quick) : draw(big, S.step, p, v, quick);
  const e = L.querySelector('.lad'),
    w = e.clientWidth,
    c = Math.min(66, Math.floor(w / (B ? N + 1 : N)) - 6),
    g = ladder(
      // the whole body stands on the line too, once
      [...C.d.slice(0, N).map((d, i) => (d[3] && !(B && i === S.twin) ? d[3](v, p) : 0)), ...(B ? [B.wide(S.sizes()) / 1.2] : [])],
      w,
      c,
    ),
    box = e.querySelector('.ru'),
    sv = e.querySelector('svg');
  if (!g) return C.line ? shapes(e, C, S, draw, quick, was) : was;
  sv.setAttribute('viewBox', `0 0 ${w} 44`);
  sv.innerHTML = g.svg;
  box.style.height = c + 'px';
  if (B) for (const a of g.at) if (a.i === N) a.i = 'b';
  // a step past its limit has no size, and leaves the line
  const has = g.at.map(a => a.i).join();
  if (box.dataset.has !== has) was = null;
  if (box.dataset.has !== has)
    box.innerHTML = g.at
      .map(a => `<button data-i="${a.i}" aria-label="${esc(a.i === 'b' ? 'The whole body' : C.d[a.i][1])}"><canvas></canvas></button>`)
      .join('');
  box.dataset.has = has;
  g.at.forEach(a => {
    const b = box.querySelector(`[data-i="${a.i}"]`);
    b.style.cssText = `left:${(a.x - c / 2).toFixed(1)}px;width:${c}px;height:${c}px`;
    b.setAttribute('aria-pressed', a.i === S.step || (a.i === 'b' && S.step === S.twin));
    if (quick || was === JSON.stringify([p, S.b])) return;
    a.i === 'b' ? S.whole(b.firstChild, true) : draw(b.firstChild, a.i, p, v, true);
  });
  return quick ? was : JSON.stringify([p, S.b]);
}
// a blue size on the drawing is a handle: pull it right or up for more
export function pulls(R, S, k, set) {
  let pull = null;
  const at = id => (S.step === 'b' ? S.sizes() : S.p)[id];
  R.onpointerdown = e => {
    const g = e.target.closest('.pull');
    if (!g) return;
    e.preventDefault();
    pull = { k: g.dataset.k, x: e.clientX - e.clientY, t: tOf(k(g.dataset.k), at(g.dataset.k)) };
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
    // of whole things, a press gives one more
    set(id, tOf(k(id), at(id)) + (k(id).int ? Math.sign(d) / (k(id).b - k(id).a) : d));
    R.querySelector(`.pull[data-k="${id}"]`)?.focus();
  };
}
export { planned, esc, cl, cap, alone };
// on a phone: bring what was opened into view, and the chosen step to the middle of its row
const small = () => document.body.classList.contains('ph');
export const reveal = e => small() && e.closest('.layer').scrollTo({ top: e.offsetTop - 10, behavior: 'smooth' }),
  center = row => {
    const b = small() && row.querySelector('[aria-pressed="true"]');
    if (!b) return;
    const li = b.parentNode,
      left = li.offsetLeft - row.firstChild.offsetLeft - (row.clientWidth - li.offsetWidth) / 2 + 16;
    row.scrollTo({ left, behavior: row.dataset.in ? 'smooth' : 'auto' });
    row.dataset.in = 1;
  };
// the page that is open now
let open1 = null;
export const now = () => open1,
  hold = s => (open1 = s);
export function spread(o) {
  const { ink, blue, C, start, step } = o;
  const B = o.body,
    S = hold({ C, p: { ...(o.begin || start) }, z: 1, open: false, step: B ? 'b' : step, sel: C.sel || C.k[0].id });
  if (B) {
    S.body = B;
    S.b = { ...B.q };
    S.bs = B.main;
    // the step of the chain that shows the same body
    S.twin = o.twin;
    // where the chain asks how long the animal is, there is one length for both
    S.sizes = () => (C.k.some(q => q.id === 'L') && B.kind === 'shark' ? { ...S.b, L: S.p.L } : B.times(S.b, S.z));
    S.whole = (e, fast) => o.whole(e, B.frame(S.sizes(), o.tint ? { tint: o.tint } : {}), fast);
  }
  ink.innerHTML =
    o.crumbs +
    `<section class="sp l"><header><h1>${esc(o.name)}</h1><p class="tag">${o.latin ? `<em>${esc(o.latin)}</em> ` : ''}${esc(o.tag)}</p>${o.all ? `<p class="all"><a href="${o.all[0]}">${esc(o.all[1])}</a></p>` : ''}</header><div class="stage"><canvas></canvas><div class="bar"><i></i><span></span></div></div><p class="cap"></p><div class="lad"><div class="ru"></div><svg aria-hidden="true"></svg></div>${
      o.low ||
      `<div class="info"><div><h3>The trick</h3><p>${esc(o.trick)}</p><h3>In this one</h3><p>${o.rich ? o.seen : esc(o.seen)}</p><p class="src">${o.src} <a href="${o.wrong}" target="_blank" rel="noopener">Something wrong here?</a></p></div>${o.home}</div>`
    }</section>`;
  blue.innerHTML = `<nav class="crumb r"><button class="back" hidden>Put it back</button><a href="${o.next[1]}">${esc(o.next[0])}</a></nav><section class="sp r"><header><h1></h1><p></p></header><div class="stage"></div><div class="hs"></div><ol class="st${B ? ' wb' : ''}">${B ? `<li class="bo"><span class="eqn"></span><button data-i="b"><b></b><span>the whole body</span></button></li>` : ''}${C.d.map((d, i) => `<li>${i ? `<button class="eqn" data-l="${i}" title="${esc(C.l[i - 1].w)}"><i>${esc(C.l[i - 1].eq)} </i>✓</button>` : '<span class="eqn"></span>'}<button data-i="${i}"><b></b><span>${esc(d[1])}</span></button></li>`).join('')}</ol><div class="info"><div class="pf"></div><div class="cu"></div><div class="ma"></div></div><div class="info opn" hidden></div><p class="ft">${Object.keys(GROW[C.kd] || {}).length ? `<label title="${esc(NOTE[C.kd] || '')}">Make it bigger <input type="range" class="big" min="0" max="1000" value="0" aria-label="Make it bigger"> <b>life size</b></label>` : ''}<span>${o.foot || ''}${o.gives.length ? 'It can hand on ' + o.gives.map(g => `<a href="${g[2]}">${esc(g[0])} <i>${g[1]}</i></a>`).join(' ') : ''}</span></p></section>`;
  const L = ink.querySelector('.sp'),
    R = blue.querySelector('.sp'),
    // on the page of the body, a handle is one of its sizes
    k = id =>
      S.step === 'b' ? { ...B.k.find(q => q.id === id), f: v => B.k.find(q => q.id === id).f(v, S.sizes()) } : C.k.find(q => q.id === id),
    linked = () => B.kind === 'shark' && C.k.some(q => q.id === 'L');
  let raf = 0,
    was = null;
  const near = i => {
    const a = C.k.filter(q => (i ? q.l === i - 1 : q.l == null)),
      b = k(C.d[i][4]);
    return a.length ? a : [b || k(S.sel)];
  };
  // a number of its own; whole where only whole ones make sense
  const put = (id, x) => {
    S.took = C.was = null;
    S.p = { ...S.p, [id]: k(id).int ? Math.round(x) : x };
    paint(true);
  };
  const set = (id, t) => {
    if (S.step === 'b') {
      const x = xOf(k(id), cl(t));
      S.bs = id;
      S.into = null;
      cancelAnimationFrame(S.go1);
      // pulled at the size it is shown, kept at life size
      if (id === 'L' && linked()) S.p = { ...S.p, L: x };
      else S.b = { ...S.b, [id]: k(id).log && id !== 'E' && !linked() ? x / S.z ** (id === 'M' ? 3 : 1) : x };
      return paint(true);
    }
    S.sel = id;
    put(id, xOf(k(id), cl(t)));
  };
  const go = i => {
    S.step = i === 'b' ? i : +i;
    if (i !== 'b') S.sel = near(S.step)[0].id;
    paint();
  };
  // the body turns into that of its kin, at the same length: every size goes from its own to the other’s
  const into = id => {
    const from = { ...S.b },
      to = id === 'back' ? { ...B.q } : id === 'also' ? { ...B.q, ...B.also.q } : like(B, id, S.b),
      l0 = S.p.L,
      l1 = linked() ? (id === 'also' ? B.also.q.L : id === 'back' ? o.start.L : l0) : 0,
      t0 = performance.now(),
      slow = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1100;
    S.into = id === 'back' ? null : id;
    cancelAnimationFrame(S.go1);
    const run = now => {
      const u = cl((now - t0) / slow),
        e = u * u * (3 - 2 * u),
        q = { ...(u < 0.5 ? from : to) };
      for (const { id } of B.k) q[id] = from[id] + (to[id] - from[id]) * e;
      S.b = q;
      if (l1) S.p = { ...S.p, L: l0 + (l1 - l0) * e };
      paint(u < 1);
      if (u < 1 && now1()) S.go1 = requestAnimationFrame(run);
    };
    const now1 = () => now() === S;
    S.go1 = requestAnimationFrame(run);
  };
  S.turn = into;
  // the whole of it, z times as long: every size in it grows by its own power
  const bigger = z => {
    S.took = C.was = null;
    const one = grown(S.p, C.kd, 1 / S.z);
    S.z = z < 1.02 ? 1 : z;
    S.p = grown(one, C.kd, S.z);
    paint(true);
  };
  S.bigger = bigger;
  // the law behind the chosen step, opened in place of the curve
  const open = on => {
    S.open = on;
    paint();
    if (on) reveal(R.querySelector('.opn'));
  };
  S.show = open;
  S.shut = () => S.open && (open(false), true);
  S.by = d => {
    const L = [...(B ? ['b'] : []), ...C.d.keys()],
      i = L[L.indexOf(S.step) + d];
    if (i !== undefined) go(i);
  };
  S.set = set;
  S.put = put;
  S.go = go;
  const inks = quick => now() === S && (was = pictures(L, S, o.draw, was, quick));
  // past a limit, what comes after it never happens
  const past = (v, p) => (C.lim || []).find(l => l[1](v, p)),
    ends = (v, p) => (C.soft ? Infinity : Math.min(...(C.lim || []).filter(l => l[1](v, p)).map(l => l[0]), Infinity)),
    told = (j, v, p) => (j > ends(v, p) ? 'never' : C.d[j][2](v[j], p));
  // what somebody measured, where there is such a number
  const real = i => {
    const r = (C.real || []).find(r => r[0] === i);
    return r ? `. ${esc(cap(r[1]))}` : '';
  };
  const back = blue.querySelector('.back');
  back.onclick = () => (
    cancelAnimationFrame(S.go1),
    B && ((S.b = { ...B.q }), (S.into = null)),
    (S.p = { ...o.start }),
    (S.z = 1),
    (S.took = C.was = null),
    o.back?.(),
    paint()
  );
  const paint = quick => {
    back.hidden = C.k.every(q => S.p[q.id] === o.start[q.id]) && !(B && B.k.some(q => S.b[q.id] !== B.q[q.id]));
    const whole = S.step === 'b';
    const { p } = S,
      i = whole ? Math.max(0, C.k.find(q => q.id === S.sel)?.l ?? 0) : S.step,
      v = C.f(p),
      d = C.d[i],
      l = C.l[Math.max(0, i - 1)];
    if (whole) return body(p, v, quick);
    R.querySelector('h1').innerHTML = `${esc(alone(d[1]))}${told(i, v, p) === 'never' ? ':' : ''} <b>${esc(told(i, v, p))}</b>`;
    const no = past(v, p),
      h1 = R.querySelector('h1');
    // a long title is set smaller, so that it stays on its line
    h1.style.setProperty('--k', Math.min(1, 34 / h1.textContent.length).toFixed(2));
    R.querySelector('header p').innerHTML = no
      ? `<span class="no">${esc(cap(no[2]))}.</span>`
      : i
        ? `${esc(cap(l.w))}: <span class="eq">${esc(l.eq)}</span>${real(i)}`
        : 'The first number. Everything after it follows' + (real(i) || '.');
    const pl = R.querySelector('.stage'),
      r = pl.getBoundingClientRect();
    pl.innerHTML = planOf(C, i)(C, i, v, p, Math.round(r.width), Math.round(r.height)).svg();
    // the handles that this step hangs on
    const hs = R.querySelector('.hs'),
      K = near(i);
    sliders(hs, K, p, quick);
    rest(i, v, p, quick);
  };
  // the row of steps, and everything below it
  const rest = (i, v, p, quick) => {
    const whole = S.step === 'b',
      d = C.d[i],
      l = C.l[Math.max(0, i - 1)],
      no = past(v, p);
    R.querySelectorAll('.st [data-i]').forEach(b => {
      const j = b.dataset.i;
      b.firstChild.textContent = j === 'b' ? len(S.sizes()[B.k[0].id]) : told(+j, v, p);
      b.firstChild.className = b.firstChild.textContent.length > 12 ? 'lg' : '';
      b.setAttribute('aria-pressed', j === String(S.step));
    });
    if (!quick) center(R.querySelector('.st'));
    const zr = R.querySelector('.big');
    if (zr) {
      zr.value = Math.round((Math.log10(S.z) / 3) * 1000);
      zr.nextElementSibling.textContent = S.z === 1 ? 'life size' : `${+S.z.toPrecision(2)} times ≈`;
    }
    const low = R.querySelector('.opn'),
      at = Math.max(0, i - 1);
    low.hidden = !S.open;
    low.previousElementSibling.hidden = S.open;
    if (S.open) {
      if (low.dataset.l !== String(at)) low.innerHTML = o.law(at);
      low.dataset.l = at;
      let t = '';
      try {
        t = no && no[0] <= at && !C.soft ? '' : l.now(v, p);
      } catch {}
      low.querySelector('#ln').textContent = /NaN|undefined/.test(t) ? '' : t;
    } else {
      R.querySelector('.pf').innerHTML = proofPic(l);
      R.querySelector('.cu').innerHTML = curveOf(S, v);
      R.querySelector('.ma').innerHTML = mostOf(S, v);
    }
    howLarge(L, whole ? B.wide(S.sizes()) : d[3] ? d[3](v, p) : 0, o.size, '', whole ? '' : C.thick?.(i, p, v), whole ? B.room : 1);
    o.live?.(S);
    cancelAnimationFrame(raf);
    if (window.__hold) return;
    raf = requestAnimationFrame(() => inks(quick));
    clearTimeout(S.t);
    if (quick) S.t = setTimeout(inks, 200);
  };
  // the page of the body: its sizes, who measured them, and what it could turn into
  const body = (p, v, quick) => {
    const q = S.sizes(),
      C1 = { b: B, k: B.k },
      told = B.k.length - B.k.filter(k => k.no).length,
      h1 = R.querySelector('h1'),
      hs = R.querySelector('.hs'),
      pl = R.querySelector('.stage'),
      r = pl.getBoundingClientRect(),
      one = B.kind === 'flying' ? 'across its wings' : 'long';
    h1.innerHTML = `The whole body: <b>${esc(len(q[B.k[0].id]))}</b> ${one}`;
    h1.style.setProperty('--k', 1);
    R.querySelector('header p').innerHTML =
      S.into && S.into !== 'also'
        ? `The shape of the ${esc(o.kinName(S.into).replace(/^./, c => c.toLowerCase()))}, at the same length. Dashed: as it was.`
        : `${told ? `<b class="ok">${told} of its ${B.k.length} sizes were measured.</b> ` : ''}${esc(S.into === 'also' ? B.also.say : B.who)}`;
    pl.innerHTML = bodyPlan(C1, q, Math.round(r.width), Math.round(r.height)).svg();
    const sel = B.k.find(k => k.id === S.bs);
    sliders(hs, [{ ...sel, f: v => `${sel.n}: ${sel.f(v, q)}${sel.no ? ' ≈' : ''}` }], q, quick);
    const kin = [...(B.also ? [['also', B.also.n]] : []), ...B.kin.map(i => [i, o.kinName(i)])].slice(0, 3);
    if (kin.length && !hs.querySelector('.into'))
      hs.insertAdjacentHTML(
        'beforeend',
        `<div class="into"><span>Turn into</span>${kin.map(([i, n]) => `<button data-t="${i}">${esc(n)}</button>`).join('')}</div>`,
      );
    hs.querySelectorAll('.into button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === S.into));
    rest(Math.max(0, S.last ?? 0), v, p, quick);
  };
  L.querySelector('.lad').onclick = e => {
    const b = e.target.closest('button');
    if (b) go(b.dataset.i);
  };
  R.oninput = e =>
    e.target.className === 'big'
      ? bigger(10 ** ((e.target.value / 1000) * 3))
      : e.target.dataset.k && set(e.target.dataset.k, e.target.value / 1000);
  R.onclick = e => {
    const t = e.target.closest('.into button');
    if (t) return into(t.getAttribute('aria-pressed') === 'true' ? 'back' : t.dataset.t);
    if (e.target.closest('.pf a')) return (e.preventDefault(), open(true));
    if (e.target.closest('header .eq')) return open(true);
    if (e.target.id === 'cl') return open(false);
    const y = o.type && e.target.closest('.ty');
    if (y) {
      e.preventDefault();
      const q = k(y.parentNode.lastChild.dataset.k);
      if (!y.firstElementChild) o.type(y, q, S.p[q.id], x => (x == null ? paint() : put(q.id, x)));
      return;
    }
    const f = e.target.closest('.eqn');
    if (f) {
      go(+f.dataset.l);
      return open(true);
    }
    const a = e.target.closest('.st [data-i]'),
      b = e.target.closest('.ma button');
    if (a) go(a.dataset.i);
    if (b) {
      S.sel = b.dataset.k;
      const l = C.k.find(q => q.id === S.sel).l;
      S.step = l == null ? 0 : l + 1;
      paint();
    }
  };
  pulls(R, S, k, set);
  S.paint = paint;
  paint();
}
