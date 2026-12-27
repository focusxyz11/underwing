// What is proved, as four pictures. Every line was worked out by tools/make/claims.mjs with the page's own sums,
// after Lean had checked the theorem behind it for every fraction. The page only draws them.
import D from './data/claims.json';
import LEAN from './data/proofs.json';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
  f1 = x => x.toFixed(1),
  cl = (x, a, b) => Math.min(b, Math.max(a, x)),
  L = D.L,
  of = s => L.filter(o => o.s === s);
const NUM = { 0.125: '⅛', 0.25: '¼', 0.5: 'half', 1: 'the same', 2: 'twice', 4: '4 times', 8: '8 times', 16: '16 times' };
const times = e => {
  const x = 2 ** e;
  return NUM[x] || (x > 1 ? '+' + Math.round((x - 1) * 100) + '%' : '−' + Math.round((1 - x) * 100) + '%');
};
export const SLOPES = [...new Set(of('x').map(o => o.e))].sort((a, b) => b - a);
const n = L.length,
  proofs = new Set(L.map(o => o.lean)).size, // one theorem can stand behind many statements
  S = 380,
  T = 480;
/* 1. so many times more: every law is a straight line through "as it is now" */
function fan() {
  const cx = T / 2,
    cy = S / 2 - 4,
    Rx = 168,
    Ry = 152,
    X = 3.2; // doublings each way
  let g = '';
  for (let i = -3; i <= 3; i++)
    g += `<path class="gd" d="M${f1(cx + (i / X) * Rx)} ${cy - Ry}V${cy + Ry}M${cx - Rx} ${f1(cy + (i / X) * Ry)}H${cx + Rx}"/>`;
  // the numbers at the right edge keep a line of writing between them: from the middle outwards, each side by itself
  const row = {};
  for (const side of [1, -1]) {
    let y = side > 0 ? cy - 2 : cy + 16;
    for (const e of SLOPES.filter(e => Math.abs(e) <= 1 && (side > 0 ? e >= 0 : e < 0)).sort((a, b) => Math.abs(a) - Math.abs(b))) {
      y = side > 0 ? Math.min(cy - e * Ry + 5, y - (e ? 15 : -7)) : Math.max(cy - e * Ry + 5, y + 0);
      row[e] = y;
      if (side < 0) y += 15;
    }
  }
  for (const e of SLOPES) {
    const k = of('x').filter(o => o.e === e).length,
      u = Math.min(1, 1 / Math.max(1e-9, Math.abs(e))),
      dx = u * Rx,
      dy = e * u * Ry,
      d = `M${f1(cx - dx)} ${f1(cy + dy)}L${f1(cx + dx)} ${f1(cy - dy)}`,
      m = 2 ** Math.abs(e),
      t = e === 0 ? '×1' : (e > 0 ? '×' : '÷') + (m % 1 ? m.toFixed(1) : m),
      at =
        Math.abs(e) > 1
          ? [cx + dx + (Math.abs(e) > 3 ? -12 : Math.abs(e) > 2 ? 6 : 16), e > 0 ? cy - Ry - 7 : cy + Ry + 16, 'middle']
          : [cx + dx + 8, row[e], 'start'];
    g += `<g class="hit" data-e="${e}" tabindex="0" role="button" aria-label="${esc('Twice as much in, ' + times(e) + ' out: ' + k + ' statements')}"><path class="wide" d="${d}"/><path class="ln" style="stroke-width:${(0.9 + Math.sqrt(k) * 0.8).toFixed(2)}" d="${d}"/><text class="en" x="${f1(at[0])}" y="${f1(at[1])}" text-anchor="${at[2]}">${t}</text></g>`;
  }
  return (
    g +
    `<circle class="pt" cx="${cx}" cy="${cy}" r="5"/><text class="ax" x="${cx - Rx}" y="${S - 4}">twice in, and twice again →</text><text class="ax" transform="rotate(-90 ${cx - Rx - 12} ${cy + Ry})" x="${cx - Rx - 12}" y="${cy + Ry}">what comes out →</text>`
  );
}
/* 2. never past this: every limit is the same line, and each law comes near it from its own side */
function wall() {
  const m = 6,
    y0 = 172,
    w = T - 2 * m,
    up = r => y0 - Math.log2(Math.max(r, 1e-9)) * (r >= 1 ? 62 : 46);
  let g = `<rect class="past" x="${m}" y="${y0 - 5}" width="${w}" height="5"/>`;
  for (const o of of('lim')) {
    let d = '',
      was = null;
    const N = o.c.length - 1;
    o.c.forEach((r, i) => {
      if (r == null || r <= 0) return (was = null);
      const q = [m + (i / N) * w, up(r)],
        out = q[1] < 22 || q[1] > S - 34;
      if (out) {
        // leave the picture where it leaves it
        if (was) {
          const e = q[1] < 22 ? 22 : S - 34,
            t = (e - was[1]) / (q[1] - was[1]);
          d += `L${f1(was[0] + (q[0] - was[0]) * t)} ${e}`;
        }
        was = null;
        o.last = q;
        return;
      }
      if (!was && o.last && i) {
        const e = o.last[1] < 22 ? 22 : S - 34,
          t = (e - o.last[1]) / (q[1] - o.last[1]);
        d += `M${f1(o.last[0] + (q[0] - o.last[0]) * t)} ${e}L${f1(q[0])} ${f1(q[1])}`;
      } else d += (was ? 'L' : 'M') + f1(q[0]) + ' ' + f1(q[1]);
      was = q;
    });
    delete o.last;
    g += `<g class="hit" data-id="${o.id}" tabindex="0" role="button" aria-label="${esc(o.say)}"><path class="wide" d="${d}"/><path class="ln" d="${d}"/></g>`;
  }
  return (
    g +
    `<path class="edge" d="M${m} ${y0}H${T - m}"/><text class="ax" x="${m}" y="16">these stay above</text><text class="ax" x="${m}" y="${S - 20}">these stay below</text><text class="ax" x="${T - m}" y="${S - 4}" text-anchor="end">one handle, pulled from end to end →</text>`
  );
}
/* 3. holds until here: real trees, legs, wings, fires and built things, copied bigger until they reach the line */
function until() {
  const m = 6,
    w = T - 2 * m - 30,
    Z = 2.95, // up to 900 times its size
    y0 = 46,
    y1 = S - 48,
    zx = z => m + (Math.log10(z) / Z) * w,
    uy = u => y0 + (-Math.log10(u) / 1.15) * (y1 - y0);
  let g = `<path class="past" d="M${m} ${y0 - 28}H${T - m}V${y0}H${m}Z"/>`;
  for (const [k, c, e, z] of D.U) {
    if (z ** -e < 0.071 || z > 890) continue;
    const md = k === 'made' ? 'md' : '';
    g += `<g class="hit" data-u="${k}"><path class="wide" style="stroke-width:5" d="M${f1(zx(1))} ${f1(uy(z ** -e))}L${f1(zx(z))} ${y0}"/><path class="ln ${md}" d="M${f1(zx(1))} ${f1(uy(z ** -e))}L${f1(zx(z))} ${y0}"/><circle class="${md || 'dt'}" cx="${f1(zx(z))}" cy="${y0}" r="${md ? 4 : 2.6}"/>${c ? `<title>${esc(c)}</title>` : ''}</g>`;
  }
  for (const z of [1, 10, 100])
    g += `<path class="gd" d="M${f1(zx(z))} ${y0}V${y1}"/><text class="en" x="${f1(zx(z))}" y="${y1 + 18}" text-anchor="${z === 1 ? 'start' : 'middle'}">×${z}</text>`;
  return (
    g +
    `<path class="edge" d="M${m} ${y0}H${T - m}"/><text class="ax" x="${T - m - 6}" y="${y0 - 9}" text-anchor="end">here it falls, breaks, drops or is too hot</text><text class="ax" x="${T - m}" y="${S - 4}" text-anchor="end">a plain copy, bigger and bigger →</text>`
  );
}
/* 4. the parts make the whole */
function whole() {
  const m = 6,
    w = T - 2 * m;
  let g = '';
  D.A.forEach(([t, P], i) => {
    const y = 44 + i * 86;
    let x = m;
    g += `<g class="hit" data-a="${i}" tabindex="0" role="button" aria-label="${esc(t)}"><rect class="wide" x="${m}" y="${y - 26}" width="${w}" height="72"/><text class="ax" x="${m}" y="${y - 9}">${esc(t)}</text>`;
    for (const p of P) {
      g += `<rect class="pa" x="${f1(x + 0.8)}" y="${y}" width="${f1(p * w - 1.6)}" height="34"/>`;
      x += p * w;
    }
    g += `<path class="edge" d="M${m} ${y - 4}V${y + 38}M${T - m} ${y - 4}V${y + 38}"/></g>`;
  });
  return g;
}
const ADD = [/legs there are/, /two crowds/, /cubes of the widths/, /suckers are shared/];
const PICS = [
  ['x', 'So many times more', fan],
  ['lim', 'Never past this', wall],
  ['until', 'It holds until here', until],
  ['add', 'The parts make the whole', whole],
];
// who: what a statement is about; the page that calls this knows how to draw each of them
export function provedPage({ ink, blue, crumbs, face, pics, trees }) {
  let pick = { s: 'x', e: 3 },
    code = false;
  blue.innerHTML = `<section class="pv4">${PICS.map(([s, t, f], i) => `<figure data-s="${s}"><figcaption><b>${t}</b><span>${of(s).length} statements${s === 'x' ? `, only ${SLOPES.length} slopes` : s === 'lim' ? ', and none crosses' : ''}</span></figcaption><svg viewBox="0 0 ${T} ${S}" preserveAspectRatio="xMidYMin meet">${f(i)}</svg></figure>`).join('')}</section>`;
  const list = () =>
    pick.s === 'x'
      ? of('x').filter(o => o.e === pick.e)
      : pick.s === 'lim'
        ? pick.id != null
          ? [L[pick.id]]
          : of('lim')
        : pick.s === 'add'
          ? pick.a != null
            ? of('add').filter(o => ADD[pick.a].test(o.say))
            : of('add')
          : pick.u
            ? of('until').filter(o => o.who.some(w => (pick.u === 'made' ? /^made/ : new RegExp('^' + pick.u)).test(w)))
            : of('until');
  const head = () =>
    pick.s === 'x'
      ? pick.e === 0
        ? ['Twice as much in, and nothing changes.', 'It makes no difference, at any size.']
        : [`Twice as much in, ${times(pick.e).replace(/^([+−].*)$/, '$1')} out.`, 'Not nearly: exactly, whatever number you start from.']
      : pick.s === 'lim'
        ? ['A line that is never crossed.', 'Pull as hard as you like. Each comes as near as it can, and stops.']
        : pick.s === 'until'
          ? [
              'It holds up to a line, and not one bit past it.',
              `${D.U.length} real trees, animals, birds, fires and built things, each copied bigger. Every one meets the same line.`,
            ]
          : ['Cut it however you like.', 'The parts still add up to the whole.'];
  const show = () => {
    const A = list(),
      [h, p] = head();
    ink.innerHTML =
      crumbs(['The book', '#'], ['What is proved']) +
      `<section class="pvl"><p class="cnt"><b>${n}</b> statements about the laws, from <b>${proofs}</b> proofs that hold for every fraction</p><h1>${h}</h1><p class="lead">${p}</p><ol>${A.map(
        o =>
          `<li><span class="fc">${face(o.who)}</span><p>${esc(o.say)}${code && LEAN[o.lean] ? `<code>${esc(LEAN[o.lean])}</code>` : ''}</p></li>`,
      ).join(
        '',
      )}</ol><p class="how">${trees} numbers of trees, animals and birds were worked out again too, with nothing rounded. A proof says what follows from a law. It cannot say that the law is true of nature: that comes from measuring. <button id="cd" aria-pressed="${code}">${code ? 'Hide' : 'Show'} what Lean reads</button></p></section>`;
    blue.querySelectorAll('.hit').forEach(b => {
      const d = b.dataset;
      b.classList.toggle(
        'on',
        (pick.s === 'x' && d.e != null && +d.e === pick.e) ||
          (pick.s === 'lim' && pick.id != null && +d.id === pick.id) ||
          (pick.s === 'add' && pick.a != null && +d.a === pick.a) ||
          (pick.s === 'until' && pick.u && d.u === pick.u),
      );
    });
    pics();
    blue.querySelectorAll('figure').forEach(f => f.classList.toggle('on', f.dataset.s === pick.s));
  };
  const go = t => {
    const f = t.closest('figure'),
      b = t.closest('.hit');
    if (!f) return;
    const d = b ? b.dataset : {};
    pick = { s: f.dataset.s, e: d.e != null ? +d.e : 1, id: d.id != null ? +d.id : null, u: d.u, a: d.a != null ? +d.a : null };
    show();
  };
  const sec = blue.firstChild;
  // letters keep their size on the screen, however small the picture is drawn
  const fit = new ResizeObserver(E => {
    for (const { target: v, contentRect: r } of E)
      if (r.width) v.style.setProperty('--u', cl(Math.max(T / r.width, S / r.height), 0.8, 2.2).toFixed(2));
  });
  sec.querySelectorAll('svg').forEach(v => fit.observe(v));
  sec.addEventListener('click', e => go(e.target));
  sec.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') (e.preventDefault(), go(e.target));
  });
  ink.onclick = e => {
    if (e.target.id === 'cd') ((code = !code), show());
  };
  show();
}

// one statement, small: the picture of its shape with only its own line lit
export function proofPic(l) {
  const o = L.find(o => o.lean === l.lean && o.say === l.proves);
  if (!o) return `<h3>≈ Not proved</h3><p>${esc(l.assume || '')}</p>`;
  let g = '';
  if (o.s === 'x') {
    for (const e of SLOPES) {
      const u = Math.min(1, 1 / Math.max(1e-9, Math.abs(e)));
      g += `<path class="${e === o.e ? 'me' : 'ot'}" d="M${f1(120 - u * 96)} ${f1(74 + e * u * 58)}L${f1(120 + u * 96)} ${f1(74 - e * u * 58)}"/>`;
    }
    g += `<circle class="pt" cx="120" cy="74" r="4"/><text x="4" y="146">twice in, ${esc(times(o.e))} out</text>`;
  } else if (o.s === 'lim') {
    const y = r => 74 - Math.log2(Math.max(r, 1e-9)) * (r >= 1 ? 34 : 24);
    let on = 0,
      d = '';
    o.c.forEach((r, i) => {
      const q = r > 0 ? y(r) : 999;
      if (q < 6 || q > 134) return (on = 0);
      d += (on ? 'L' : 'M') + f1(4 + (i / (o.c.length - 1)) * 232) + ' ' + f1(q);
      on = 1;
    });
    g = `<rect class="past" x="4" y="${o.o < 0 ? 40 : 74}" width="232" height="34"/><path class="edge" d="M4 74H236"/><path class="me w" d="${d}"/><text x="236" y="146" text-anchor="end">${esc(o.h)} →</text>`;
  } else if (o.s === 'add')
    g =
      [0, 1, 2, 3].map(i => `<rect class="pa" x="${5 + i * 58}" y="54" width="56" height="34"/>`).join('') +
      '<path class="edge" d="M4 48V94M236 48V94"/>';
  else g = '<path class="edge" d="M4 34H236"/><path class="me w" d="M4 124L190 34"/><circle class="pt" cx="190" cy="34" r="4"/>';
  return `<h3>✓ Proved, for every fraction</h3><a href="#proofs"><svg viewBox="0 0 240 150">${g}</svg></a><p>${esc(o.say)} <a href="#proofs">See the proof</a></p>`;
}
