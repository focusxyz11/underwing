// The first page. On paper, the tree of life: every branch ends in one of its lives. On the blueprint, a few questions, each beside a
// working drawing, and the laws that answer them. Touch a law or a question, and each branch shows the life there that uses it.
// Touch a branch, and its laws answer with its lives.
import { plate, crop } from './asks.js';
import { TREE, NAMES, WHOLES } from './laws/kin.js';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
  num = n => n.toLocaleString('en-US'),
  day = Math.floor(Date.now() / 864e5);
// which branch uses which law, and by which lives: worked out from the lives, never written down
let USE = null;
function uses({ LAWS, MANY, REACH, HOMES, im, ti, bi, spot, kinds }) {
  const U = {},
    named = new Set(),
    add = (b, l, o) => ((U[b] = U[b] || {})[l] = U[b][l] || []).push(o);
  for (const q of LAWS) {
    for (const a of q.L)
      add(HOMES[a.i].kin, q.id, {
        id: a.i,
        n: a.n,
        href: '#life/' + a.i,
        pic: () => im(a.i),
        k: 1,
        whole: WHOLES.includes(a.i) && (() => spot('whole/' + a.i)),
      });
    if (q.reach)
      for (const r of REACH)
        add(HOMES['reach/' + r.id].kin, q.id, {
          id: r.id,
          n: r.c,
          href: '#reach/' + r.id,
          pic: () => spot('reach/' + r.id),
          k: 1,
          whole: () => spot('reach/' + r.id),
        });
    if (!q.many) continue;
    const M = MANY[q.many],
      by = {},
      // a kind that another law has counted already is not counted again
      fresh = new Set(M.S.filter(s => !named.has(s.n)).map(s => s.n));
    for (const s of M.S) named.add(s.n);
    for (const s of M.S) (by[kinds[q.many](s)] = by[kinds[q.many](s)] || []).push(s);
    for (const [b, L] of Object.entries(by)) {
      const known = L.filter(s => s.c !== s.n && !s.cl && !s.no),
        drawn = (M.A.pick || []).map(p => p.s).filter(s => L.includes(s) && s.c !== s.n),
        from = drawn.length ? drawn : known.length ? known : L,
        s = from[day % from.length],
        pic = { tree: () => ti(s), animal: () => bi(s) }[q.many] || (() => spot(M.A.pre + s.id));
      add(b, q.id, {
        id: M.A.pre + s.id,
        n: s.c,
        href: `#${M.A.pre}${s.id}`,
        pic,
        // a bone or an egg is not the animal
        whole: q.many !== 'animal' && !(q.many === 'small' && b === 'insects') && pic,
        k: L.length,
        fresh: new Set(L.filter(s => fresh.has(s.n)).map(s => s.n)).size,
        all: `${num(L.length)} ${L.length === 1 ? 'kind' : 'kinds'}`,
        law: '#law/' + q.id,
      });
    }
  }
  return U;
}
// a branch of wood, engraved: lines along it, closer and heavier on the side away from the light
function wood(A, B, C, D, w0, w1) {
  const n = Math.max(2, Math.round(w0 / 2.6)),
    N = 22;
  let s = '';
  for (let j = 0; j <= n; j++) {
    const o = j / n - 0.5;
    let d = '';
    for (let i = 0; i <= N; i++) {
      const t = i / N,
        u = 1 - t,
        at = k => u * u * u * A[k] + 3 * u * u * t * B[k] + 3 * u * t * t * C[k] + t * t * t * D[k],
        to = k => 3 * u * u * (B[k] - A[k]) + 6 * u * t * (C[k] - B[k]) + 3 * t * t * (D[k] - C[k]),
        x = to(0),
        y = to(1),
        l = Math.hypot(x, y) || 1,
        w = (w0 + (w1 - w0) * t) * o;
      d += `${i ? 'L' : 'M'}${(at(0) - (y / l) * w).toFixed(1)} ${(at(1) + (x / l) * w).toFixed(1)}`;
    }
    const edge = j === 0 || j === n;
    s += `<path d="${d}" style="stroke-width:${(edge ? 1.25 : 0.55 + 0.75 * (o + 0.5)).toFixed(2)};opacity:${edge ? 0.9 : 0.62}"/>`;
  }
  return s;
}
// no picture and no name may lie on another: they push each other away until none does. The trunk keeps its place
function apart(ends, w, h, foot, wide) {
  const B = ends.map(o => ({ o, w: Math.max(o.s, wide(o.id)) + 6, h: o.s + 20 })),
    lid = b => {
      b.o.x = Math.max(b.w / 2, Math.min(w - b.w / 2, b.o.x));
      b.o.y = Math.max(b.o.s / 2, Math.min(h - 18 - b.o.s / 2, b.o.y));
    };
  for (let n = 0; n < 900; n++) {
    let moved = 0;
    for (let i = 0; i < B.length; i++) {
      const a = B[i];
      for (let j = i + 1; j < B.length; j++) {
        const b = B[j],
          dx = b.o.x - a.o.x,
          dy = b.o.y - a.o.y,
          x = (a.w + b.w) / 2 - Math.abs(dx),
          y = (a.h + b.h) / 2 - Math.abs(dy);
        if (x <= 0.5 || y <= 0.5) continue;
        moved = 1;
        const k = x < y ? 'x' : 'y',
          z = (Math.min(x, y) / 2) * 0.6 * ((k === 'x' ? dx : dy) < 0 ? -1 : 1);
        a.o[k] -= z;
        b.o[k] += z;
      }
      const t = a.w / 2 + 16 - Math.abs(a.o.x - w / 2);
      if (a.o.y + a.o.s / 2 > h - foot * 2.4 && t > 0.5) ((moved = 1), (a.o.x += t * 0.5 * (a.o.x < w / 2 ? -1 : 1)));
      lid(a);
    }
    if (!moved) return true;
  }
  return false;
}
// where every branch ends: on two arcs, one behind the other, so that each has room
export function shape(w, h, foot, wide = () => 110) {
  const ends = [],
    walk = (q, d) => {
      const kids = Array.isArray(q) ? q.map(a => walk(a, d + 1)) : null,
        o = { d, kids, id: kids ? null : q };
      if (!kids) ends.push(o);
      return o;
    },
    top = walk(TREE, 0),
    n = ends.length,
    big = Math.min(136, w * 0.17, h * 0.17),
    ax = w / 2 - big * 0.5,
    ay = h - foot - big * 0.52,
    by = h - foot,
    P = (r, a) => [w / 2 + r * ax * Math.cos(a), by - r * ay * Math.sin(a)],
    arc = [0];
  // the same way along the arc from one to the next
  const a0 = Math.PI * 1.0,
    M = 400;
  for (let i = 1; i <= M; i++) {
    const p = P(1, a0 * (1 - (i - 1) / M)),
      q = P(1, a0 * (1 - i / M));
    arc.push(arc[i - 1] + Math.hypot(p[0] - q[0], p[1] - q[1]));
  }
  const settle = s => {
    ends.forEach((o, i) => {
      const l = (arc[M] * i) / (n - 1),
        k = arc.findIndex(x => x >= l - 1e-6);
      o.a = a0 * (1 - k / M);
      o.r = [1, 0.56][i % 2];
      o.s = s;
      [o.x, o.y] = P(o.r, o.a);
      o.k = 1;
    });
    return apart(ends, w, h, foot, wide);
  };
  // where there is less room, the pictures are smaller
  for (let s = big; !settle(s) && s > 44;) s *= 0.93;
  for (const o of ends) {
    // where it came to rest, seen from the foot of the tree
    const x = (o.x - w / 2) / ax,
      y = (by - o.y) / ay;
    o.a = Math.atan2(y, x);
    o.r = Math.hypot(x, y);
  }
  const up = o => {
    if (!o.kids) return o;
    o.kids.forEach(up);
    o.k = o.kids.reduce((a, b) => a + b.k, 0);
    // a fork looks to the middle of what it carries
    o.a = o.kids.reduce((a, b) => a + b.a * Math.sqrt(b.k), 0) / o.kids.reduce((a, b) => a + Math.sqrt(b.k), 0);
    o.a = Math.PI / 2 + (o.a - Math.PI / 2) * Math.min(1, 0.35 + o.d * 0.14);
    o.r = 0.05 + 0.05 * o.d;
    [o.x, o.y] = P(o.r, o.a);
    return o;
  };
  up(top);
  // as much wood after a fork as before it: that is how thick each one is
  const thick = k => Math.max(1.6, Math.min(7.4, w * 0.0112) * Math.sqrt(k)),
    out = (o, z) => {
      const e = P(o.r + 0.1, o.a),
        l = Math.hypot(e[0] - o.x, e[1] - o.y) || 1;
      return [o.x + ((e[0] - o.x) / l) * z, o.y + ((e[1] - o.y) / l) * z];
    };
  let s = wood([w / 2, h - 6], [w / 2, h - 6 - foot * 0.4], [top.x, top.y + 20], [top.x, top.y], thick(top.k) * 1.5, thick(top.k));
  const draw = o =>
      o.kids?.forEach(c => {
        const end = c.kids ? [c.x, c.y] : out(c, -c.s * 0.3),
          l = Math.hypot(end[0] - o.x, end[1] - o.y);
        s += `<g data-b="${under(c).join(' ')}">${wood([o.x, o.y], out(o, l * 0.36), out({ ...c, x: end[0], y: end[1] }, -l * 0.42), end, thick(c.k), c.kids ? thick(c.k) : 1.6)}</g>`;
        draw(c);
      }),
    under = o => (o.kids ? o.kids.flatMap(under) : [o.id]);
  draw(top);
  // the ground it stands on
  for (let i = 0; i < 26; i++) {
    const x = w / 2 + (i - 12.5) * 7.4 + ((i * 37) % 11) - 5,
      l = 9 + ((i * 53) % 17);
    s += `<path d="M${x.toFixed(1)} ${h - 6}l${(-l * 0.7).toFixed(1)} ${(l * 0.32).toFixed(1)}" style="stroke-width:.9;opacity:.6"/>`;
  }
  // a hole in the wood for every picture, so that no branch runs through a life
  const holes = ends.map(o => `<circle cx="${o.x.toFixed(1)}" cy="${o.y.toFixed(1)}" r="${(o.s * 0.41).toFixed(1)}"/>`).join('');
  return {
    ends,
    svg: `<defs><filter id="soft"><feGaussianBlur stdDeviation="4"/></filter><mask id="holes" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff" stroke="none"/><g fill="#000" stroke="none" filter="url(#soft)">${holes}</g></mask></defs><g mask="url(#holes)">${s}</g>`,
  };
}
let grown = false;
const WORD = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
export function cover(o) {
  const { ink, blue, MOTH, LAWS, ASKS, lawFace, EV, still } = o,
    ph = o.ph();
  USE = USE || uses(o);
  const all = b => Object.values(USE[b]).flat(),
    count = b =>
      new Set(all(b).map(a => a.id)).size - all(b).filter(a => a.all).length + all(b).reduce((t, a) => t + (a.all ? a.fresh : 0), 0),
    B = TREE.flat(Infinity),
    total = B.reduce((t, b) => t + count(b), 0),
    // another day, another life from every branch
    face = Object.fromEntries(
      B.map((b, i) => {
        const L = all(b).filter(a => a.whole),
          a = L[(day + i * 3) % L.length];
        return [b, { ...a, id: 'whole ' + a.id, pic: a.whole }];
      }),
    );
  ink.innerHTML = `<div class="bk-l"><div class="hd"><div><h1>Underwing</h1><p class="lead">Same trick, many lives.<span class="sides"> Touch a branch, or a law, and see what they share.</span></p><p class="start"><a href="#life/hairs/gecko">Start with the gecko</a>: how does it hang from a ceiling? Or with <a href="#whole/felis-catus">a whole cat</a>.</p></div><figure class="moth">${MOTH}<figcaption>The blue underwing: a moth with wings like bark, and blue beneath.</figcaption></figure></div><div class="tol${grown || still ? '' : ' new'}"><svg class="trk" aria-hidden="true"></svg>${B.map(b => `<div class="br" data-b="${b}"><a class="pc"></a><button class="nm"></button></div>`).join('')}<a class="br mk" href="#made"><span class="pc"><span class="im"><canvas data-m="made/table"></canvas></span></span><span class="nm">We build</span></a></div></div><svg class="ths" aria-hidden="true"></svg>`;
  blue.innerHTML = `<div class="bk-r"><h2>${WORD[ASKS.length] || ASKS.length} questions, ${LAWS.length} laws, ${num(total)} kinds of life</h2><p class="sm bj">${num(EV.length)} ways to join them, and one question more: what if <a href="#bigger">lives</a>, or <a href="#bigger/made">things we build</a>, get bigger? ✓ is <a href="#proofs">proved by Lean</a>, a proof checker. ≈ is a guess or our own choice. <a href="#credits">Whose work is this?</a></p><ol class="asks">${ASKS.map(
    a =>
      `<li class="ask" data-g="${a.id}"><a class="dr"><span></span><em></em></a><div><h3><a href="#ask/${a.id}">${esc(a.q)}</a></h3><ul>${a.L.map(
        l => LAWS.find(q => q.id === l),
      )
        .map(q => `<li data-l="${q.id}"><a href="#law/${q.id}"><b>${esc(q.n)}</b></a> <span class="who"></span></li>`)
        .join('')}</ul></div></li>`,
  ).join('')}</ol></div><svg class="ths" aria-hidden="true"></svg>`;
  grown = true;
  const tol = ink.querySelector('.tol'),
    box = b => tol.querySelector(`.br[data-b="${b}"]`),
    row = l => blue.querySelector(`li[data-l="${l}"]`),
    ask = g => blue.querySelector(`li[data-g="${g}"]`),
    askOf = l => ASKS.find(a => a.L.includes(l)),
    lawsIn = g => ASKS.find(a => a.id === g).L;
  // the tree fills the room that the words leave it, and that changes when the letters arrive
  const plant = () => {
    const w = tol.clientWidth,
      h = tol.clientHeight;
    if (ph || w < 50 || h < 50) return;
    const { ends, svg } = shape(w, h, Math.min(70, h * 0.11), b => box(b).querySelector('.nm').offsetWidth),
      e = tol.querySelector('.trk');
    e.setAttribute('viewBox', `0 0 ${w} ${h}`);
    e.innerHTML = svg;
    for (const q of ends)
      box(q.id).style.cssText = `left:${(q.x - q.s / 2).toFixed(1)}px;top:${(q.y - q.s / 2).toFixed(1)}px;width:${q.s.toFixed(1)}px`;
  };
  plant();
  const has = (b, l) => USE[b][l],
    // a question is asked through all of its laws at once
    within = (b, n) => (n.g ? lawsIn(n.g).flatMap(l => has(b, l) || []) : has(b, n.l) || []),
    kept = new Map(),
    // beside each question the drawing of one of its laws: today's, or the one that is touched
    plates = new Map(),
    draw = (a, l) => {
      const e = ask(a.id).querySelector('.dr');
      if (e.dataset.l === l) return;
      e.dataset.l = l;
      const f = lawFace(LAWS.find(q => q.id === l));
      if (!plates.has(l)) {
        const t = document.createElement('template');
        t.innerHTML = plate(l, f.C());
        plates.set(l, t.content.firstChild);
      }
      e.firstChild.replaceChildren(plates.get(l));
      crop(plates.get(l));
      e.lastChild.textContent = f.n;
      e.href = f.href;
    },
    // each picture is drawn once
    put = (b, a, name) => {
      const e = box(b).querySelector('.pc'),
        n = box(b).querySelector('.nm');
      if (e.dataset.id !== a.id) {
        e.dataset.id = a.id;
        if (!kept.has(a.id)) {
          const t = document.createElement('template');
          t.innerHTML = a.pic();
          kept.set(a.id, t.content.firstChild);
        }
        e.replaceChildren(kept.get(a.id));
      }
      e.href = a.href;
      e.setAttribute('aria-label', a.n);
      n.innerHTML = name ? `<em>${esc(a.n)}</em>` : `${esc(NAMES[b]).replace(/ and (kin|toads)/, '<s>$&</s>')} <i>${num(count(b))}</i>`;
    };
  // S: what is chosen, a law, a question or a branch; soft: nobody has chosen yet, and one law shows what the page does
  let S = null;
  const thread = (b, g) => {
      if (ph) return '';
      const p = box(b).querySelector('.pc').getBoundingClientRect(),
        r = ask(g).querySelector('.dr').getBoundingClientRect(),
        x0 = p.right - p.width * 0.12,
        y0 = p.top + p.height / 2,
        x1 = r.left - 5,
        y1 = r.top + r.height / 2,
        m = Math.max(40, (x1 - x0) * 0.5);
      return `<path pathLength="1" d="M${x0.toFixed(1)} ${y0.toFixed(1)}C${(x0 + m).toFixed(1)} ${y0.toFixed(1)} ${(x1 - m).toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}"/><circle cx="${x0.toFixed(1)}" cy="${y0.toFixed(1)}" r="4"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4"/>`;
    },
    names = (b, l) => {
      const L = has(b, l),
        A = L[0].all ? [`<a href="${L[0].law}">${L[0].all}</a>`] : L.slice(0, 1).map(a => `<a href="${a.href}">${esc(a.n)}</a>`),
        more = L[0].all ? 0 : L.length - A.length;
      return A.join(', ') + (more ? `, <a href="#law/${l}">${more} more</a>` : '');
    },
    show = (n = null) => {
      S = n;
      const hard = S && !S.soft,
        lit = b => S && (S.b ? S.b === b : within(b, S).length),
        on = l => S && (S.l ? S.l === l : S.g ? lawsIn(S.g).includes(l) : has(S.b, l));
      document.body.classList.toggle('pick', !!hard);
      document.body.classList.toggle('bybranch', !!(hard && S.b));
      for (const b of B) {
        box(b).classList.toggle('lit', !!lit(b));
        put(b, hard && !S.b && lit(b) ? within(b, S)[0] : face[b], hard && !S.b && lit(b));
        box(b)
          .querySelector('.nm')
          .setAttribute('aria-pressed', !!(hard && S.b === b));
      }
      tol.querySelectorAll('g[data-b]').forEach(g => g.classList.toggle('lit', !!hard && g.dataset.b.split(' ').some(lit)));
      ASKS.forEach((a, i) => {
        ask(a.id).classList.toggle('lit', !(S?.soft && ph) && a.L.some(on));
        // the law that is touched; or the first that the branch has; or the one of the day
        draw(a, S && a.L.some(on) && !S.g ? a.L.find(on) : a.L[(day + i * 2) % a.L.length]);
      });
      for (const q of LAWS) {
        const e = row(q.id),
          k = B.reduce((t, b) => t + (has(b, q.id) || []).reduce((u, a) => u + a.k, 0), 0);
        e.classList.toggle('lit', !!on(q.id) && !(S.soft && ph));
        e.querySelector('.who').innerHTML = hard && S.b && on(q.id) ? names(S.b, q.id) : `<i>${num(k)}</i>`;
      }
      o.thumbs();
      threads();
    },
    threads = () => {
      const T = !S
        ? ''
        : S.b
          ? ASKS.filter(a => a.L.some(l => has(S.b, l)))
              .map(a => thread(S.b, a.id))
              .join('')
          : B.filter(b => within(b, S).length)
              .map(b => thread(b, S.g || askOf(S.l).id))
              .join('');
      document.querySelectorAll('.ths').forEach(e => ((e.innerHTML = T), e.classList.toggle('soft', !!S?.soft)));
    },
    wide = LAWS.filter(q => B.filter(b => has(b, q.id)).length > 2),
    first = () => show(ph ? null : { l: wide[day % wide.length].id, soft: 1 });
  first();
  let size = '';
  new ResizeObserver(() => {
    const now = tol.isConnected && tol.clientWidth + ' ' + tol.clientHeight;
    if (!now || now === size) return;
    size = now;
    plant();
    threads();
    o.thumbs();
  }).observe(tol);
  setTimeout(() => ink.querySelector('.moth')?.classList.add('open'), still ? 0 : 900);
  // the side that is touched first asks, and the other side answers. On the way to an answer nothing else lights up
  let wait = 0;
  const at = e => {
      const b = e.target.closest?.('.br')?.dataset.b,
        l = e.target.closest?.('li[data-l]')?.dataset.l,
        g = e.target.closest?.('.dr,h3')?.closest('li[data-g]')?.dataset.g;
      return b ? { b } : l ? { l } : g ? { g } : null;
    },
    same = (a, b) => a && b && a.b === b.b && a.l === b.l && a.g === b.g && !a.soft,
    answers = n => S && !S.soft && (S.b ? !n.b && within(S.b, n).length : n.b && within(n.b, S).length),
    over = e => {
      clearTimeout(wait);
      const n = at(e);
      if (!n || same(S, n) || answers(n)) return;
      if (!S || S.soft || !!S.b === !!n.b) show(n);
      else wait = setTimeout(() => show(n), 320);
    };
  for (const R of [ink.firstChild, blue.firstChild]) {
    R.addEventListener('pointerover', e => e.pointerType === 'mouse' && over(e));
    R.addEventListener('focusin', e => {
      const n = at(e);
      if (n && e.target.matches(':focus-visible') && !same(S, n) && !answers(n)) show(n);
    });
    R.addEventListener('click', e => {
      const n = at(e),
        a = e.target.closest('a');
      if (!n) return a || S?.soft ? null : first();
      if (!n.b) return;
      const name = e.target.closest('.nm');
      // a finger asks first, and opens the second time
      if (name || (!same(S, n) && !answers(n))) {
        e.preventDefault();
        show(name && same(S, n) && !matchMedia('(hover:hover)').matches ? null : n);
      }
    });
  }
  cover.shut = () => S && !S.soft && (first(), true);
  cover.now = () => S;
  cover.USE = USE;
}
