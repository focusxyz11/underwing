import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { load } from '../tools/run.mjs';
const {
  INKS,
  EYE,
  byBird,
  byWalk,
  standsAt,
  marks,
  COAT,
  MARKS,
  boneChain,
  birdChain,
  WH,
  byWhole,
  wholeId,
  firstEnd,
  PART,
  where,
  EA,
  NO,
  NOPICK,
  FN,
  NOSES,
  SCENTS,
  OURS,
  FILL,
  WIDE,
  TALL,
  reach,
  thin,
  count,
  far,
  smellChain,
  smellLike,
  noseField,
  WA,
  WAPICK,
  FW,
  SHARE,
  FILMS,
  loose,
  usual,
  legs,
  time,
  pace,
  down,
  walkChain,
  walkLike,
  walkField,
  gaitOf,
  foot,
  LIFT,
  earChain,
  earField,
  earLike,
  EARS,
  FH,
  round,
  faint,
  usualTone,
  EAPICK,
  INSECTS,
  insect,
  INSECTPAPER,
  insectAt,
  span,
  grown,
  MADE,
  KINDS,
  built,
  madeChain,
  codeOf,
  readCode,
  typed,
  fitting,
  waysOf,
  mustBe,
  credits,
  faceFor,
  REACH,
  reachChain,
  birdField,
  treeField,
  animalField,
  ladder,
  GROUPS,
  WALKERS,
  middle,
  all,
  BR,
  BD,
  SP,
  AN,
  begin,
  stopAt,
  LEAN,
  FIT,
  EV,
  LAWS,
  ORDER,
  PULL,
  near,
  planOf,
  takerPlan,
  joinable,
  planned,
  CL,
  HOMES,
  KIN,
  LEG,
  FI,
  SM,
  BU,
  BUPICK,
  burnChain,
  FITS,
  MAMMAL,
  COLD,
  burnField,
  HB,
  srcOf,
  doing,
  HBPICK,
  FB,
  LIFE,
  PACE,
  beatChain,
  beatLike,
  seen,
  beatField,
  LU,
  LUPICK,
  FA,
  LAND,
  SEA,
  WORLD,
  SHALLOW,
  DEEP,
  breathChain,
  breathLike,
  OB,
  OBPICK,
  oneChain,
  oneLike,
  CARRY,
  holds,
  DV,
  DVPICK,
  FD,
  byDive,
  diveChain,
  diveLike,
  LINK,
  diveField,
  SL,
  SLPICK,
  FS,
  bySleep,
  sleepChain,
  sleepLike,
  asleep,
  PAPER,
  paperOf,
  NOTES,
  sleepField,
  eyeField,
  EY,
  EYPICK,
  FE,
  byEye,
  eyeChain,
  eyeLike,
  least,
  finest,
  LIGHT,
  likeFly,
  EYETABLE,
  airOf,
  breathField,
  look,
  parts,
  sizesOf,
  within,
  BEST,
  cost,
  fishField,
  smallField,
  smallChain,
  fat,
  ROWS,
  TREE,
  NAMES,
  BODY,
  bodyOf,
  like,
  bodyPlan,
  SHAPE,
  WHOLES,
  kinds,
  forms,
  K,
  shape,
  ASKS,
  askOf,
  stepOf,
  plate,
} = await load('tests/all.mjs');
const chains = [...all()];
const src = ['src', 'src/laws', 'src/chains', 'src/draw', 'src/plan'].flatMap(d =>
  readdirSync(d)
    .filter(f => f.endsWith('.js'))
    .map(f => d + '/' + f),
);

test('a law that says it is proved has a proof', () => {
  for (const c of chains)
    for (const l of c.l)
      if (l.lean) assert.ok(LEAN[l.lean]?.includes('theorem'), `${c.id}: ${l.eq} names ${l.lean}, which is in no Lean file`);
  for (const b of BR) if (b.lean) assert.ok(LEAN[b.lean], `${b.id} names ${b.lean}`);
});
test('every law says what is proved, what is taken on trust, and where it is from', () => {
  for (const c of chains) for (const l of c.l) assert.ok(l.eq && l.w && l.proves && Array.isArray(l.src), `${c.id}: ${l.eq}`);
});
test('no number is missing, at the start or with a handle pulled to either end', () => {
  for (const c of chains) {
    const p = begin(c);
    for (const q of [null, ...c.k])
      for (const x of q ? [q.a, q.b] : [0]) {
        const r = q ? { ...p, [q.id]: x } : p,
          v = c.f(r),
          s = stopAt(c, v, r);
        c.d.forEach((d, i) => {
          if (s && !c.soft && i > s[0]) return;
          assert.doesNotMatch(String(d[2](v[i], r)), /NaN|undefined|Infinity/, `${c.id} ${d[1]}, ${q ? q.n + ' at ' + x : 'at the start'}`);
        });
      }
  }
});
test('every handle changes something, alone or beside another', () => {
  for (const c of chains.filter(c => !c.j)) {
    const see = p => JSON.stringify([c.f(p), stopAt(c, c.f(p), p)]),
      ends = (p, q) => [q.a, q.b].map(x => ({ ...p, [q.id]: x })),
      moves = (p, q) => ends(p, q).some(r => see(r) !== see(p)),
      p = begin(c);
    for (const q of c.k) assert.ok(moves(p, q) || c.k.some(o => o !== q && ends(p, o).some(r => moves(r, q))), `${c.id}: ${q.n}`);
  }
});
test('every life stands on one law, and every join has its two ranges', () => {
  assert.equal(new Set(ORDER).size, ORDER.length);
  assert.equal(
    ORDER.length,
    LAWS.reduce((n, q) => n + q.L.length, 0),
  );
  for (const [id] of EV) assert.ok(FIT.E[id], id);
});
test('every life is on a branch, and every branch has a law, a life drawn whole, and a name', () => {
  const B = TREE.flat(Infinity),
    on = new Set(Object.values(ROWS).map(r => r.kin));
  assert.equal(new Set(B).size, B.length);
  for (const [id, r] of Object.entries(ROWS)) assert.ok(B.includes(r.kin), id);
  for (const [k, L] of Object.entries({
    tree: SP,
    animal: AN,
    bird: BD,
    fish: FI,
    small: SM,
    burn: BU,
    beat: HB,
    breath: LU,
    one: OB,
    dive: DV,
    sleep: SL,
    see: EY,
    hear: EA,
    smell: NO,
    walk: WA,
  }))
    for (const s of L) on.add(kinds[k](s));
  for (const b of B) assert.ok(NAMES[b] && on.has(b), b);
  assert.deepEqual([...on].sort(), [...B].sort());
  for (const i of WHOLES) assert.ok(ORDER.includes(i), i);
});
test('no branch of animals is thin: each has three kinds or more, and a life that says it has a drawing has one', () => {
  const n = {};
  for (const r of Object.values(ROWS)) n[r.kin] = (n[r.kin] || 0) + 1;
  for (const b of ['sponges', 'molluscs', 'spiders', 'crabs', 'insects', 'sharks', 'jellyfish', 'starfish', 'frogs'])
    assert.ok(n[b] >= 3, `${b}: ${n[b]}`);
  for (const f of Object.values(forms)) for (const [l, a] of Object.entries(f.l)) if (a.body) assert.ok(K[a.body[0]], l);
});
test('layers that were measured give the colour that was seen, and the page says where they do not', () => {
  for (const [l, a] of Object.entries(forms.layers.l)) {
    if (!a.test) continue;
    const c = chains.find(c => c.id === 'layers/' + l),
      off = Math.abs(c.f(begin(c))[2] / a.y - 1);
    assert.ok(off < 0.1 || (a.t.includes('misses') && off < 0.3), `${l}: ${off}`);
  }
});
test('the speed that suits a shark’s ribs is near the one another team worked out', () => {
  // Sayama 2024: 10.5 m/s for the mako and 5.9 for the megalodon. Their sum used none of ours
  for (const [l, m] of [
    ['mako', 10.5],
    ['megalodon', 5.9],
  ]) {
    const c = chains.find(c => c.id === 'bumps/' + l),
      p = begin(c);
    let best = 0,
      at = 0;
    for (let U = 0.5; U < 14; U += 0.05) {
      const s = c.f({ ...p, U })[3];
      if (s > best) ((best = s), (at = U));
    }
    assert.ok(Math.abs(at / m - 1) < 0.2, `${l}: ${at.toFixed(1)} against ${m} m/s`);
    // at its cruising speed the ribs do little
    assert.ok(c.f(p)[3] < 4, l);
  }
});
test('the jumping spider breaks the rule of hairs, and its own numbers give its grip', () => {
  const c = chains.find(c => c.id === 'hairs/jumpspider'),
    v = c.f(begin(c)),
    a = forms.hairs.l.jumpspider;
  assert.ok(a.q[0] / forms.hairs.f(a.x) > 70);
  assert.ok(v[2] > 38.1 / 2 && v[2] < 38.1 * 2 && v[4] > 0.0238 / 2 && v[4] < 0.0238 * 2);
});
test('what is said of the fish is what the sums give', () => {
  const x = Array.from({ length: 40001 }, (_, i) => 1 + i / 1000),
    low = Math.min(...x.map(cost));
  // no shape between a ball and 41 times as long is cheaper than the one that is called the best
  assert.ok(Math.abs(low / cost(BEST) - 1) < 1e-6 && BEST > 4.8 && BEST < 4.82);
  const t = readFileSync('README.md', 'utf8');
  assert.ok(t.includes(`${Math.round(within(10) * 100)} in 100 cost less than a tenth more`));
  // the same share, if shapes were spread evenly (by ratio) from the stoutest to the longest
  const E = FI.map(s => s.E),
    [a, b] = [Math.min(...E), Math.max(...E)],
    n = 20000,
    even = Array.from({ length: n }, (_, i) => a * (b / a) ** ((i + 0.5) / n)).filter(f => cost(f) < 1.1 * cost(BEST)).length / n;
  assert.ok(t.includes(`${Math.round(even * 100)} in 100 would`), String(even));
});
test('one germ of all is too wide to breathe through its skin, and it is mostly a bubble', () => {
  assert.deepEqual(
    SM.filter(s => s.g === 'germ' && s.u > 100).map(s => s.n),
    ['Thiomargarita namibiensis'],
  );
});
test('sixteen times the weight, about eight times the fire: what the page says of it is in the measurements', () => {
  assert.equal(BU.length, 1086);
  // a straight line by hand, through the logarithms, each kind counted as a stranger
  const slope = L => {
    const x = L.map(s => Math.log(s.M)),
      y = L.map(s => Math.log(s.B)),
      m = a => a.reduce((p, q) => p + q, 0) / a.length,
      [mx, my] = [m(x), m(y)];
    return x.reduce((t, a, i) => t + (a - mx) * (y[i] - my), 0) / x.reduce((t, a) => t + (a - mx) ** 2, 0);
  };
  for (const [g, n] of [
    ['mammal', 'mammals'],
    ['bird', 'birds'],
  ]) {
    assert.ok(Math.abs(slope(BU.filter(s => s.g === g)) - FITS[n].strangers) < 0.002, n);
    assert.ok(FITS[n].kin[0] < 0.75 && FITS[n].kin[1] > 0.75, n);
  }
  assert.ok(Math.round(MAMMAL / COLD) === 12);
  assert.ok(BUPICK.length >= 8 && BUPICK.every(p => p.s && BU.includes(p.s)));
  // what a second hand works out for the mouse: fire ÷ (0.1 M^⅔ × 8), a tenth of it fat at 39 MJ/kg, and 20 degrees of room
  const c = burnChain(BU.find(s => s.id === 'mus-musculus')),
    v = c.f(begin(c)),
    [M, B] = v;
  const near = (a, b) => assert.ok(Math.abs(a / b - 1) < 1e-9, `${a}, not ${b}`);
  near(v[2], B / M);
  near(v[3], (3.9e6 * M) / B / 86400);
  near(v[4], B / (0.8 * Math.cbrt(M * M)));
  near(v[5], 20 / v[4]);
});
test('every heart goes by the calmest state it was measured in, and the law, the beats and the joule are what its rows give', () => {
  const near = (a, b, e = 1e-9, m = '') => assert.ok(Math.abs(a / b - 1) < e, `${m}: ${a}, not ${b}`),
    gm = L => Math.exp(L.reduce((a, x) => a + Math.log(x), 0) / L.length),
    lg = Math.log10;
  const birds = HB.filter(s => s.bird);
  assert.deepEqual([HB.length, birds.length], [126, 32]);
  for (const s of HB) {
    const S = Math.min(...s.of.map(o => o[2])),
      L = s.of.filter(o => o[2] === S);
    assert.equal(s.s, S, s.id);
    near(s.M, gm(L.map(o => o[0])), 1e-3, s.id);
    near(s.f, gm(L.map(o => o[1])), 1e-3, s.id);
    assert.ok(!s.beats || !s.young, s.id);
  }
  const A = HB.filter(s => s.s < 2 && !s.young && !s.bird),
    fit = (L, y) => {
      const X = L.map(s => lg(s.M)),
        Y = L.map(s => lg(y(s))),
        m = a => a.reduce((p, q) => p + q, 0) / a.length,
        [mx, my] = [m(X), m(Y)];
      return X.reduce((p, x, i) => p + (x - mx) * (Y[i] - my), 0) / X.reduce((p, x) => p + (x - mx) ** 2, 0);
    },
    lived = A.filter(s => s.beats),
    fire = A.filter(s => s.B);
  for (const [k, L, y] of [
    ['rate', A, s => s.f],
    ['life', lived, s => s.beats],
    ['joule', fire, s => s.B / (s.f / 60)],
  ]) {
    assert.equal(FB[k].n, L.length, k);
    assert.ok(Math.abs(fit(L, y) - FB[k].power) < 0.002, `${k}: ${fit(L, y)}`);
  }
  // what the page says in words: −¼ is within what was found, a beat brings a kilogram the same at every weight, most have half to twice the beats
  assert.ok(
    Math.abs(FB.rate.power + 0.25) < FB.rate.sure &&
      Math.abs(FB.joule.power - 1) < FB.joule.sure &&
      Math.abs(FB.blood.power - 1) < FB.blood.sure,
  );
  near(lived.filter(s => s.beats > LIFE / 2 && s.beats < 2 * LIFE).length / lived.length, FB.life.near, 0.02);
  assert.ok(HB.find(s => s.id === 'homo-sapiens').beats > 4 * LIFE);
  // a second hand works out the human: 60 ÷ 69.65 s, 1.096 mL × 72.5 kg, and 122.5 years
  const c = beatChain(HB.find(s => s.id === 'homo-sapiens')),
    v = c.f(begin(c));
  near(v[1], 69.65);
  near(v[2], 60 / 69.65);
  near(v[3], 1.096 * 72.5);
  near(v[5], 122.5);
  // the birds, held against their own middle: −¼ is within what was found, they beat less often than a mammal of their weight, and only the
  // six whose fire was measured say what a beat brings
  const FL = FB.bird,
    old = birds.filter(s => s.beats),
    hot = birds.filter(s => s.B);
  for (const [k, L, y] of [
    ['rate', birds, s => s.f],
    ['life', old, s => s.beats],
    ['joule', hot, s => s.B / (s.f / 60)],
  ]) {
    assert.equal(FL[k].n, L.length, k);
    assert.ok(Math.abs(fit(L, y) - FL[k].power) < 0.002, `${k} of birds: ${fit(L, y)}`);
  }
  near(FL.rate.at, gm(birds.map(s => s.pace)), 1e-3);
  assert.ok(Math.abs(FL.rate.power + 0.25) < FL.rate.sure && FL.rate.at < 0.75 * FB.rate.at && FL.life.at > 1.5 * LIFE);
  near(old.filter(s => s.beats > FL.life.at / 2 && s.beats < 2 * FL.life.at).length / old.length, FL.life.near, 0.02);
  // each has a source to go to and says what the bird was doing; what was not measured on it carries a ≈
  for (const s of birds) {
    assert.ok(srcOf(s).every(q => /^https:/.test(q[1])) && doing(s) && s.its.n === 'bird', s.id);
    const d = beatChain(s).d.map(q => q[2](1));
    assert.deepEqual(
      [3, 4, 5].map(i => d[i].includes('≈')),
      [!s.v, !s.B, !s.beats],
      s.id,
    );
  }
  for (const s of HB) assert.ok(beatLike(s, 4).length === 4 && beatLike(s, 4).every(b => b !== s && b.beats), s.id);
  assert.ok(HBPICK.length >= 8 && HBPICK.every(p => HB.includes(p.s)));
});
test('the weight on a string swings in time with the heart, and one beat lifts as high as its energy allows', () => {
  for (const s of HB) {
    const c = beatChain(s),
      p = begin(c),
      v = c.f(p),
      at = n => c.d.findIndex(d => d[0] === n),
      svg = n => planOf(c, at(n))(c, at(n), v, p, 560, 300).svg(),
      metres = t => {
        const [, x, u] = t.match(/([\d.,]+) ?(km|m|cm|mm|µm)$/);
        return +x.replace(',', '') * { km: 1e3, m: 1, cm: 0.01, mm: 1e-3, µm: 1e-6 }[u];
      },
      said = n => [...svg(n).matchAll(/>([\d.,]+ (?:km|m|cm|mm|µm))</g)].map(m => metres(m[1])),
      g = svg('gap'),
      T = +g.match(/--t:([\d.]+)s/)[1];
    assert.ok(Math.abs(T / (60 / s.f) - 1) < 2e-3, s.id);
    assert.ok(Math.abs(said('gap')[0] / (9.81 * (T / 2 / Math.PI) ** 2) - 1) < 0.06, `${s.id}: ${said('gap')}`);
    assert.ok(Math.abs((said('joule')[0] * 9.81) / v[4] - 1) < 0.06, `${s.id}: ${said('joule')}`);
    assert.match(svg('rate'), /class="run"/);
  }
});
test('every breath goes by the calmest state it was counted in, the young do not count, and land and sea are two lines of one slope', () => {
  const near = (a, b, e = 1e-9, m = '') => assert.ok(Math.abs(a / b - 1) < e, `${m}: ${a}, not ${b}`),
    gm = L => Math.exp(L.reduce((a, x) => a + Math.log(x), 0) / L.length),
    mid = L => [...L].sort((a, b) => a - b)[L.length >> 1],
    lg = Math.log10,
    fit = (L, y) => {
      const X = L.map(s => lg(s.M)),
        Y = L.map(s => lg(y(s))),
        [mx, my] = [X, Y].map(a => a.reduce((p, q) => p + q, 0) / a.length);
      return X.reduce((p, x, i) => p + (x - mx) * (Y[i] - my), 0) / X.reduce((p, x) => p + (x - mx) ** 2, 0);
    };
  const birds = LU.filter(s => s.bird);
  assert.deepEqual([LU.length, birds.length], [126, 29]);
  for (const s of LU) {
    const S = Math.min(...s.of.map(o => o[2])),
      L = s.of.filter(o => o[2] === S);
    assert.ok(s.s === S && S < 2, s.id);
    near(s.M, gm(L.map(o => o[0])), 1e-3, s.id);
    near(s.f, gm(L.map(o => o[1])), 1e-3, s.id);
    assert.ok(airOf(s).length && airOf(s).every(a => /^https:\/\/(doi\.org\/10\.\d+\/|the-eis\.com\/)\S+$/.test(a[1])), s.id);
    assert.doesNotMatch(JSON.stringify(breathField(s, { wt: String, rate: String })), /undefined|NaN/, s.id);
    const [, L4] = breathLike(s, 4);
    assert.ok(L4.length >= 2 && !L4.includes(s), s.id);
  }
  const land = LU.filter(s => !s.sea && !s.bird),
    sea = LU.filter(s => s.sea);
  for (const [k, L] of [
    ['land', land],
    ['sea', sea],
  ]) {
    assert.equal(FA[k].n, L.length);
    assert.ok(Math.abs(fit(L, s => s.f) - FA[k].power) < 0.002, k);
    // what the pages say: −¼ is within what was found
    assert.ok(Math.abs(FA[k].power + 0.25) < FA[k].sure, k);
    near(gm(L.map(s => s.f * s.M ** 0.25)), FA[k].at, 2e-3, k);
  }
  // a seventh as often, three times as deep, about four heartbeats and about thirty
  assert.equal(Math.round(LAND / SEA), 7);
  assert.equal(Math.round(DEEP / SHALLOW), 3);
  const beats = L => mid(L.filter(s => s.h).map(s => s.h / s.f));
  assert.equal(Math.round(FA.beats.at), 4);
  assert.ok(Math.abs(beats(land) - FA.beats.at) < 0.6 && Math.abs(beats(sea) - FA.dive.at) < 3 && Math.abs(FA.dive.at - 30) < 2);
  for (const k of ['beats', 'dive']) assert.ok(Math.abs(FA[k].power) < FA[k].sure, k);
  for (const k of ['air', 'deep']) assert.ok(Math.abs(FA[k].power - 1) < FA[k].sure, k);
  // the birds, held against their own middle. The rule does not hold for them, and the pages say so: they slow down by more than −¼, and a big
  // one has more beats in a breath. At one kilogram a third of the breaths of a land mammal, twice as deep
  const B = FA.bird,
    aired = birds.filter(s => s.v),
    timed = birds.filter(s => s.h);
  assert.deepEqual([B.rate.n, B.air.n, B.beats.n], [birds.length, aired.length, timed.length]);
  assert.ok(Math.abs(fit(birds, s => s.f) - B.rate.power) < 0.002 && Math.abs(fit(timed, s => s.h / s.f) - B.beats.power) < 0.002);
  assert.ok(B.rate.power + B.rate.sure < -0.25 && B.beats.power > B.beats.sure && Math.abs(B.air.power - 1) < B.air.sure);
  near(gm(birds.map(s => s.f * s.M ** 0.25)), B.rate.at, 2e-3);
  assert.ok(Math.abs(B.rate.at / LAND - 1 / 3) < 0.04 && Math.abs(B.air.at / SHALLOW - 2) < 0.15);
  for (const s of birds) {
    assert.ok(s.its === WORLD.bird && !s.sea, s.id);
    assert.match(breathChain(s).l[0].assume, /In birds we do not find it/);
    const d = breathChain(s).d.map(q => q[2](1));
    assert.deepEqual([d[2].includes('≈'), d[4].includes('≈')], [!s.v, !s.h], s.id);
  }
  // the little penguin was asked what it keeps of the oxygen, 53 in a hundred, and the sum meets it; the middle bird keeps a sixth
  const kept = s => breathChain(s).f(begin(breathChain(s)))[5];
  assert.ok(Math.abs(kept(birds.find(s => s.id === 'eudyptula-minor')) - 53.2) < 5);
  // the Adélie penguin is less lucky: 0.0112 mL of oxygen for each gram a minute, out of 7.8 breaths of 96.3 mL, is 29 in a hundred; the sum says 38
  const adelie = (100 * 0.0112 * 4007) / (7.8 * 96.3 * 0.2095);
  assert.ok(Math.round(adelie) === 29 && Math.round(kept(birds.find(s => s.id === 'pygoscelis-adeliae'))) === 38);
  assert.ok(Math.abs(mid(birds.map(kept)) - 100 / 6) < 1.7, 'kept ' + mid(birds.map(kept)));
  // a second hand works out the human: 15 breaths of 500 mL, and what is kept of the oxygen in 7.5 litres
  const c = breathChain(LU.find(s => s.id === 'homo-sapiens')),
    p = begin(c),
    v = c.f(p);
  near(v[1], 15, 1e-3);
  near(v[2], 500, 1e-3);
  near(v[3], 7500, 1e-3);
  near(v[4], (69.65 * (72.5 / 70) ** 0.25) / 15, 1e-3);
  near(v[5], (100 * (p.w * 70 ** 0.75 * 60)) / (7500 * 0.2095 * 20.1), 1e-3);
  // nobody that was measured keeps more than there is
  for (const s of LU) {
    const c = breathChain(s);
    assert.ok(!c.lim[0][1](c.f(begin(c))), s.id);
  }
  assert.ok(LUPICK.length >= 8 && LUPICK.every(p => LU.includes(p.s)));
});
test('the pump is as wide as one breath asks, and moves in time with the chest', () => {
  for (const s of LU) {
    const c = breathChain(s),
      p = begin(c),
      v = c.f(p),
      svg = planOf(c, 2)(c, 2, v, p, 560, 300).svg(),
      T = +svg.match(/class="pump" style="--t:([\d.]+)s/)[1],
      [, x, u] = svg.match(/>([\d.]+) (m|cm|mm)</),
      D = x * { m: 1, cm: 0.01, mm: 1e-3 }[u];
    assert.ok(Math.abs(T / (60 / s.f) - 1) < 2e-3, s.id);
    assert.ok(Math.abs((Math.PI * D ** 3) / 4 / (v[2] * 1e-6) - 1) < 0.18, `${s.id}: ${D} m for ${v[2]} mL`);
  }
});
test('fire, heart and breath are one body: what the lungs take, what the blood gives and what the fire uses are the same oxygen', () => {
  const near = (a, b, e = 1e-9, m = '') => assert.ok(Math.abs(a / b - 1) < e, `${m}: ${a}, not ${b}`),
    mid = L => [...L].sort((a, b) => a - b)[L.length >> 1];
  assert.deepEqual([OB.length, OB.filter(s => s.bird).length], [51, 8]);
  const S = OB.map(s => {
    const c = oneChain(s),
      p = begin(c),
      v = c.f(p);
    // from the counted pulse and breaths, by hand
    const air = p.v * s.M * s.f * 0.2095 * (v[2] / 100),
      blood = ((p.sv * s.M * s.h) / 1000) * v[3];
    near(air, v[1], 1e-9, s.id);
    near(blood, v[1], 1e-9, s.id);
    near((v[1] * 20.1) / 60, p.w * s.M ** 0.75, 1e-9, s.id);
    near(v[4], 60 / s.f, 1e-9, s.id);
    // nobody needs more than there is
    for (const l of c.lim) assert.ok(!l[1](v), `${s.id} ${l[2]}`);
    assert.ok(v[5] > 1, s.id);
    // at any other weight only the pace is another one
    for (const z of [1 / 16, 16]) {
      const w = c.f({ ...p, M: p.M * z });
      for (const i of [2, 3, 5]) near(w[i], v[i], 1e-9, `${s.id} ${i}`);
      near(w[4], v[4] * z ** 0.25, 1e-9, s.id);
    }
    assert.ok(oneLike(s, 4).length === 4 && !oneLike(s, 4).includes(s), s.id);
    return { s, v };
  });
  // a human: about 250 mL a minute, and a quarter of what the blood holds, as doctors find
  const you = S.find(a => a.s.id === 'homo-sapiens').v;
  assert.ok(Math.abs(you[1] - 250) < 20 && Math.abs(you[3] / CARRY - 0.25) < 0.03, you.join());
  // what the pages say of the middle ones: a twelfth on land, a fifth at sea
  const kept = f => mid(S.filter(a => f(a.s)).map(a => a.v[2]));
  assert.ok(Math.abs(kept(s => !s.sea && !s.bird) - 100 / 12) < 1.2, 'land ' + kept(s => !s.sea && !s.bird));
  assert.ok(Math.abs(kept(s => s.sea) - 20) < 3, 'sea ' + kept(s => s.sea));
  assert.ok(OBPICK.length >= 8 && OBPICK.every(q => OB.includes(q.s)));
});
test('how long a breath lasts comes from the measured numbers, and where a seal was tested the sum meets the test', () => {
  const near = (a, b, e = 1e-9, m = '') => assert.ok(Math.abs(a / b - 1) < e, `${m}: ${a}, not ${b}`),
    lg = Math.log10;
  assert.equal(DV.length, 23);
  // the table again, by hand: what a kind lacks is named, and nothing else
  const rows = readFileSync('data/divers.csv', 'utf8')
    .trim()
    .split('\n')
    .slice(1)
    .map(l => l.split(','));
  assert.equal(rows.length, DV.length);
  for (const [n, kg, b, hb, mb, ms, air, long, more, by, dive] of rows) {
    const s = DV.find(s => s.n === n);
    if (kg) near(s.M, +kg, 1e-3, n);
    assert.equal(s.w, +!kg, n);
    assert.equal(s.no, (b ? '' : 'b') + (ms ? '' : 'm') + (air ? '' : 'a'), n);
    for (const [x, k] of [
      [b, 'b'],
      [hb, 'hb'],
      [mb, 'mb'],
      [ms, 'ms'],
      [air, 'air'],
      [long, 'long'],
    ])
      if (x) near(s[k], +x, 1e-9, n + k);
    assert.ok(s.long === (+long || 0) && s.more === +(more === '1'), n);
    for (const k of [...by.split('; '), ...(dive ? [dive] : [])]) assert.ok(LINK[k], k);
    const c = diveChain(s),
      v = c.f(begin(c)),
      all = ((s.b / 1e3) * s.hb * 1.34 + s.mb * s.ms * 1.34 + s.air * 0.15) * s.M;
    near(v[3], all, 1e-9, n);
    near(v[4], all / ((60 * s.fire * s.M ** 0.75) / 20.1), 1e-9, n);
    near(s.last, v[4], 1e-9, n);
    near(holds(s), s.hb * 1.34, 1e-9, n);
    assert.doesNotMatch(JSON.stringify(diveField(s, { wt: String, timed: String })), /undefined|NaN/, n);
    assert.ok(diveLike(s, 4).length === 4 && !diveLike(s, 4).includes(s), n);
  }
  // acid begins to rise after 20 minutes in a Weddell seal (Ponganis 1993)
  assert.ok(Math.abs(byDive['leptonychotes-weddellii'].last - 20) < 1.5);
  // what the pages say: sea lions and fur seals come up in time; the rule's ¼ is too low for the longest dives
  for (const s of DV.filter(s => s.fam === 'Otariidae')) assert.ok(s.times < 1, s.n);
  assert.ok(FD.long.power - FD.long.sure > 0.25);
  const L = DV.filter(s => s.long),
    [mx, my] = [L.map(s => lg(s.M)), L.map(s => lg(s.long))].map(a => a.reduce((p, q) => p + q, 0) / a.length);
  near(L.reduce((p, s) => p + (lg(s.M) - mx) * (lg(s.long) - my), 0) / L.reduce((p, s) => p + (lg(s.M) - mx) ** 2, 0), FD.long.power, 3e-3);
  assert.equal(L.length, FD.long.n);
  assert.ok(DVPICK.length >= 6 && DVPICK.every(q => q.s.long));
});
test('a night comes back from the page as it was measured, and the page says who measured it and where', () => {
  const near = (a, b, e, m) => assert.ok(Math.abs(a / b - 1) < e, `${m}: ${a}, not ${b}`),
    lg = Math.log10,
    rows = readFileSync('data/sleeps.csv', 'utf8')
      .trim()
      .split('\n')
      .slice(1)
      .map(l => l.split(','));
  assert.equal(new Set(rows.map(r => r[0])).size, SL.length);
  assert.equal(
    rows.length,
    SL.reduce((a, s) => a + s.of.length, 0),
  );
  for (const s of SL) {
    const R = rows.filter(r => r[0] === s.n),
      // the wild first, then a paper of its own, then the table
      best = R.find(r => r[3] === 'wild') || R.find(r => r[7] !== 'Savage 2007') || R[0],
      c = sleepChain(s),
      v = c.f(begin(c));
    near(v[3], +best[2], 1e-3, s.n);
    near(v[2] / 60, v[3] / (24 - v[3]), 1e-9, s.n);
    if (s.brain) near(v[1], s.brain, 1e-9, s.n);
    if (s.y) near(v[4], (s.y * s.h) / 24, 1e-9, s.n);
    assert.equal(v.length, c.d.length, s.n);
    assert.equal(c.l.length, c.d.length - 1, s.n);
    if (best[6]) assert.ok(PAPER[best[6].replace(' and others', '')], best[6]);
    const f = JSON.stringify(sleepField(s, { wt: String, slept: String, brainwt: String, years: String }));
    assert.doesNotMatch(f, /undefined|NaN/, s.n);
    assert.equal(/in the wild|without electric/.test(f), best[3] === 'wild', s.n);
    assert.ok(sleepLike(s, 4).length === 4 && !sleepLike(s, 4).includes(s), s.n);
  }
  for (const [id, n] of Object.entries(NOTES)) assert.ok(bySleep[id] && n[1].every(l => l[1].startsWith('https://')), id);
  // the slope again, by a second hand: the rule of the brain lies within it, and that of the whole body does not
  const [mx, my] = [s => lg(s.M), s => lg(s.cost)].map(f => SL.reduce((a, s) => a + f(s), 0) / SL.length),
    b = SL.reduce((a, s) => a + (lg(s.M) - mx) * (lg(s.cost) - my), 0) / SL.reduce((a, s) => a + (lg(s.M) - mx) ** 2, 0);
  near(b, FS.all.power, 5e-3, 'slope');
  assert.ok(Math.abs(b + 3 / 16) < FS.all.sure && Math.abs(b + 1 / 4) > FS.all.sure);
  assert.ok(Math.abs(FS.brain.power + 1 / 4) < FS.brain.sure && Math.abs(FS.size.power - 3 / 4) < FS.size.sure);
  assert.ok(asleep(1) === 12 && asleep(1e9) < 24);
  assert.equal(paperOf('Gravett 2017')[1], 'https://doi.org/10.1371/journal.pone.0171903');
  assert.ok(SLPICK.length >= 8 && SLPICK.every(q => SL.includes(q.s)));
});
test('an eye comes back from the page as sharp as it was measured, and the page says whether the animal was asked', () => {
  const near = (a, b, e, m) => assert.ok(Math.abs(a / b - 1) < e, `${m}: ${a}, not ${b}`),
    lg = Math.log10,
    rows = readFileSync('data/eyes.csv', 'utf8')
      .trim()
      .split('\n')
      .slice(1)
      .map(l => l.split(','));
  assert.equal(rows.length, EY.length);
  assert.equal(new Set(rows.map(r => r[0])).size, EY.length);
  for (const [n, g, cpd, how, mm, , , lens, turn, where] of rows) {
    const s = EY.find(s => s.n === n),
      c = eyeChain(s),
      p = begin(c),
      v = c.f(p);
    assert.equal(s.g, g, n);
    if (g === 'insect') {
      near(v[2], +turn, 1e-3, n);
      near(p.D, +lens, 1e-9, n);
      // no lens is finer than light allows, by more than the rounding of the table
      assert.ok(v[1] <= p.D * 1.02, `${n}: light allows ${v[1]}, it has ${p.D}`);
      assert.equal(s.where, where);
    } else {
      near(v[3], +cpd, 1e-9, n);
      near(v[0], +mm, 1e-9, n);
    }
    // the finest stripe, the other way round
    near(v[4], 2000 * Math.tan((v[2] * Math.PI) / 180), 4e-3, n);
    const f = JSON.stringify(eyeField(s, { wt: String, long: String, ball: String, um: String, stripes: String }));
    assert.doesNotMatch(f, /undefined|NaN/, n);
    // two rows came without a word on how; the titles of their papers say it
    if (how) assert.equal(/ asked/.test(f), how === 'seen', n);
    assert.ok(eyeLike(s, 4).length === 4 && !eyeLike(s, 4).includes(s), n);
    assert.ok(
      EYETABLE(s).every(l => l[1].startsWith('https://doi.org/')),
      n,
    );
  }
  // the slopes again, by a second hand
  const slope = L => {
    const [mx, my] = [s => lg(s.A), s => lg(s.v)].map(f => L.reduce((a, s) => a + f(s), 0) / L.length);
    return L.reduce((a, s) => a + (lg(s.A) - mx) * (lg(s.v) - my), 0) / L.reduce((a, s) => a + (lg(s.A) - mx) ** 2, 0);
  };
  for (const [g, f] of [
    ['mammal', FE.mammals],
    ['bird', FE.birds],
    ['insect', FE.bugs],
  ])
    near(slope(EY.filter(s => s.g === g)), f.power, 5e-3, g);
  // the best lens is the one that the first law names, and nothing beats it
  for (const R of [0.2, 1, 15]) {
    const l = finest(R);
    // the half wave in Lean's sum is half of the wave that the page names
    near(l, Math.sqrt((LIGHT / 2) * 1e3 * R), 1e-12, 'lens');
    for (const k of [0.5, 0.9, 1.1, 2]) assert.ok(least(R, l * k) > least(R, l));
  }
  assert.ok(likeFly(byEye['homo-sapiens'].v) > 12 && likeFly(byEye['homo-sapiens'].v) < 15);
  assert.ok(EYPICK.length >= 8 && EYPICK.every(q => EY.includes(q.s)));
});
test('every number that an eye’s page says Lean worked out has its place in Lean’s table', () => {
  const t = [...readFileSync('proofs/numbers/Eyes.lean', 'utf8').matchAll(/^⟨([\d,]+)⟩/gm)].map(m => m[1].split(',').map(Number));
  assert.equal(t.length, EY.length);
  EY.forEach((s, i) => {
    const c = eyeChain(s),
      v = c.f(begin(c)),
      [many, , , dLo, dHi, , aLo, aHi, pLo, pHi, sLo, sHi] = t[i],
      inside = (x, a, b, m) => assert.ok(x >= a * (1 - 1e-4) && x <= b * (1 + 1e-4) && b < a * 1.2, `${s.n}, ${m}: ${x} from ${a} to ${b}`);
    assert.equal(many, +s.many);
    inside(v[1] * (s.many ? 1e3 : 1e6), dLo, dHi, 'depth or lens');
    inside(v[2] * 1e9, aLo, aHi, 'angle');
    inside(v[3] * 1e6, pLo, pHi, 'pairs');
    inside(v[4] * 1e9, sLo, sHi, 'stripe');
  });
});
test('a page never says awake where a source also counted sleep', () => {
  const dog = LU.find(s => s.id === 'canis-familiaris'),
    all = LU.filter(s => s.of.some(o => o[6]));
  assert.deepEqual(all, [dog]);
  const f = JSON.stringify(breathField(dog, { wt: String, rate: String }));
  assert.match(f, /some were asleep/);
  assert.doesNotMatch(f, /awake/);
});
test('in the drawing of one body every breath and every beat pushes in its own time, and the pipes stay when only the weight is pulled', () => {
  const pipes = t => t.replace(/<text.*?<\/text>|<g class="pull.*?<\/g>|style="[^"]*"|<rect class="(bk|hit)[^>]*>|k\d+_/g, '');
  for (const s of OB) {
    const c = oneChain(s),
      p = begin(c),
      at = q => planOf(c, 0)(c, 0, c.f(q), q, 560, 300).svg(),
      [a, b] = [at(p), at({ ...p, M: p.M * 16 })],
      t = x => [...x.matchAll(/class="step " d="[^"]*" style="--t:([\d.]+)s/g)].map(m => +m[1]);
    assert.ok(Math.abs(t(a)[0] / (60 / s.f) - 1) < 1e-2 && Math.abs(t(a)[1] / (60 / s.h) - 1) < 1e-2, s.id);
    t(a).forEach((x, i) => assert.ok(Math.abs(t(b)[i] / x - 2) < 0.01, s.id));
    assert.equal(pipes(a), pipes(b), s.id);
  }
});
test('every heart has a drawing at any weight, and a whale is as heavy as it says', () => {
  for (const s of HB)
    for (const M of [s.M, s.M / 1e4, s.M * 1e7]) {
      const o = seen(s, M);
      assert.ok(K[o.k], `${s.id}: ${o.k}`);
      assert.ok(o.q > 0 && [...o.s.P, ...o.s.Q, ...o.s.X].every(Number.isFinite), s.id);
      if (o.k !== 'whale') continue;
      // round slices along the outline that src/draw/beasts.js draws, each a little narrower than deep
      const [a, b] = o.s.P,
        blunt = 2 + 1.2 * o.s.Q[2],
        N = 4000;
      let V = 0;
      for (let i = 0; i < N; i++) {
        const u = -1 + (2 * (i + 0.5)) / N,
          t = Math.max(0, (u + 0.35) / 1.35),
          f = u < -0.35 ? Math.sqrt(1 - ((u + 0.35) / -0.65) ** blunt) : 1 - 0.9 * (1 - (1 - t ** 1.5) ** 1.25),
          x = Math.min(1, Math.max(0, (u - 0.3) / 0.7));
        V += (Math.PI * (f * b) ** 2 * ((2 * a) / N)) / (1.04 + 0.26 * x * x * (3 - 2 * x));
      }
      assert.ok(Math.abs((V / o.q ** 3 / M) * 1000 - 1) < 0.08, `${s.id}: ${((V / o.q ** 3) * 1000) / M} of its weight`);
    }
});
test('every animal at rest has a drawing, at any weight it can be given', () => {
  for (const s of BU)
    for (const M of [s.M, s.M / 1e3, s.M * 1e6]) {
      const o = look(s, M);
      assert.ok(K[o.k], `${s.id}: ${o.k}`);
      assert.ok(o.q > 0 && [...(o.s.P || []), ...(o.s.Q || [])].every(Number.isFinite), s.id);
    }
});
test('where a tail, an ear or an arm was measured, the drawing is as long as it says', () => {
  const near = (a, b, m) => assert.ok(Math.abs(a / b - 1) < 1e-9, `${m}: ${a}, not ${b}`),
    has = {};
  let bound = 0;
  for (const s of BU)
    for (const [part, x, kin, who, src] of parts(s)) {
      const o = look(s, s.M),
        big = look(s, 8 * s.M),
        { P, X } = o.s;
      has[part + kin] = (has[part + kin] || 0) + 1;
      assert.ok(x > 0 && who && src.length, s.id);
      if (part === 'Tail') near(Math.abs(X[1]) / o.q, x, s.id);
      if (part === 'Ears') near((1.12 * Math.abs(X[0])) / o.q, x, s.id);
      if (part === 'Legs') {
        // from the shoulder to the ground: the folded arm of one that crouches, the nearly straight arm of one that stands
        const st = Math.floor(P[3]),
          pt = [0, 0.06, , 0.2, , , 0.2, 0.5][st],
          tall = (0.6 * P[0] * Math.sin(pt) - 0.3 * P[1] * Math.cos(pt) + 0.5 * P[1] + P[2]) / o.q,
          [arm, hand] = sizesOf(s).A,
          by = [0, 0.12, 0.75, 0.95].map(k => 0.92 * arm + k * hand);
        // seldom held back by the bounds of its family
        if (!(st === 1 ? [0.4 * arm] : by).some(h => Math.abs(tall / h - 1) < 1e-9)) bound++;
      }
      // twice as long all over, at eight times the weight
      if (part !== 'Forearm' && s.ord !== 'Chiroptera') near(big.s.P[2] / big.q, (2 * P[2]) / o.q, s.id);
    }
  assert.ok(has.Legs0 > 40 && has.Tail0 > 25 && has.Ears0 > 15 && has.Forearm0 === 78, JSON.stringify(has));
  assert.ok(bound < 0.12 * (has.Legs0 + has.Legs1 + has.Legs2), `${bound} legs are not what was measured`);
});
test('a rod that is drawn thicker than it is says so, and no other does', () => {
  const says = SM.filter(s => /times thicker/.test(smallChain(s).thick()));
  assert.deepEqual(
    says,
    SM.filter(s => fat(s) > 1.15),
  );
  // these are the long thin ones, few among thousands
  assert.ok(says.length && says.length < 100 && says.every(s => s.l / s.w > 30), String(says.length));
});
test('addresses are not shared', () => {
  for (const L of [SP, AN, BD, FI, SM, BU, HB]) assert.equal(new Set(L.map(s => s.id)).size, L.length);
});
test('a law is judged the same way on its page as in a second sum, written apart', () => {
  const near = (a, b, m, e = 1e-9) => assert.ok(Math.abs(a / b - 1) < e, m);
  const at = c => c.f(begin(c));
  for (const c of chains) {
    const v = c.soft && at(c);
    if (c.tree) near(v[4], (0.792 ** 3 * (1.05e5 / 6.18e-4 / 100) * c.tree.D ** 2) / c.tree.H ** 3, c.id);
    if (c.one) near(v[3], ((c.one.M * 9.81) / c.one.legs / (Math.PI * 0.16 * c.one.D ** 2) / 205e6) * 100, c.id);
    if (c.fish) near(v[3], (100 * Math.cbrt(c.fish.E) * (1 + 1.5 * c.fish.E ** -1.5 + 7 * c.fish.E ** -3)) / 2.03424, c.id, 1e-5);
    if (c.diver) near(v[4] * c.diver.fire * c.diver.M ** 0.75 * 60, 20.1 * c.diver.store * c.diver.M, c.id);
    if (c.small) near(v[1], c.small.w ** 2 / 4 / 6 / 2e-9, c.id);
    if (c.bird) near(v[2] ** 2, (2 * c.bird.M * 9.81) / (1.96 * c.bird.S1 * ((Math.PI / 2 - 2) * c.bird.WL + c.bird.WS)), c.id);
  }
});
test('what people make is judged as in a second sum, written apart', () => {
  const v = Object.fromEntries(MADE.map(m => [m.id, madeChain(m).f(m.from)])),
    near = (a, b, m) => assert.ok(Math.abs(a / b - 1) < 0.006, `${m}: ${a}, not ${b}`);
  // a mast: Greenhill's number 7.8373 (the page rounds as McMahon did), with the bending and the weight of a round rod
  near(v.mast[2], Math.cbrt((7.8373 * 2.64e9 * Math.PI * 0.005 ** 4) / 4 / (1170 * 9.81 * Math.PI * 0.005 ** 2)), 'mast');
  near(v.table[2], (Math.PI ** 3 * 8.5e9 * 0.02 ** 4) / 16 / 0.72 ** 2 / 9.81, 'table');
  // a shelf: 5 w L⁴ ÷ 384 E I, the load for each metre; a lamp arm: W L³ ÷ 3 E I
  near(v.shelf[2], (5 * ((30 * 9.81) / 0.8) * 0.8 ** 4) / (384 * 8.5e9 * ((0.25 * 0.018 ** 3) / 12)), 'shelf');
  near(v.lamp[2], (9.81 * 0.6 ** 3) / (3 * 70e9 * ((0.02 ** 4 - 0.016 ** 4) / 12)), 'lamp');
  // a drone: weight to the power 1.5, the way the paper writes it
  for (const m of MADE.filter(m => m.k === KINDS.drone)) {
    const { Ms, nr, Rd, eb } = m.from,
      P = (Ms * 9.81) ** 1.5 / Math.sqrt(2 * 1.225 * nr * Math.PI * (Rd / 2) ** 2) / 0.45;
    near(v[m.id][3], (eb * Ms * 3600) / P, m.id);
  }
});
test('six real drones stay up about as long as their makers and the paper say', () => {
  for (const m of MADE.filter(m => m.spec)) {
    const t = madeChain(m).f(m.from)[3] / 60;
    assert.ok(Math.abs(t / m.spec - 1) < 0.25, `${m.c}: ${t} min, its maker says ${m.spec}`);
    assert.ok(Math.abs(t / m.own - 1) < 0.1, `${m.c}: ${t} min, the paper says ${m.own}`);
  }
});
test('each way out makes a thing as much stronger as the page says, by the sums on its own page', () => {
  for (const m of MADE)
    for (const w of waysOf(m.k, m.from)) {
      const now = madeChain(m).f(m.from)[4];
      // a whole number of posts, legs or rotors: at least as strong as asked, and exactly so where it comes out even
      for (const c of [1.5, 2, 4, 8, 27].filter(c => c <= w.max(m.from))) {
        const r = madeChain(m).f({ ...m.from, ...w.set(m.from, c) })[4] / now;
        assert.ok(w.parts ? r > c * (1 - 1e-9) : Math.abs(r / c - 1) < 1e-9, `${m.id}, ${w.n}: ${r}, not ${c}`);
        assert.doesNotMatch(w.say(c, m.from), /NaN|undefined/);
      }
      if (!w.no) assert.ok(w.max(m.from) > 1e3, `${m.id}, ${w.n} has an end and does not say why`);
    }
  // more stuff is counted as it is: the same rod in a tube needs no more, a thicker leg does
  const area = (p, k) => (k === KINDS.reach ? p.bw * p.tk : p.Dw ** 2 * (p.nl || 1)) * (1 - p.hl ** 2);
  for (const m of MADE.filter(m => m.k !== KINDS.drone))
    for (const w of waysOf(m.k, m.from).filter(w => w.max(m.from) >= 4))
      assert.ok(
        Math.abs(area({ ...m.from, ...w.set(m.from, 4) }, m.k) / area(m.from, m.k) / w.cost(4, m.from) - 1) < 1e-9,
        `${m.id}, ${w.n}`,
      );
});
test('what fits is found by a rule: it can do it, and nothing that can needs less', () => {
  for (const m of MADE)
    for (const c of [2, 10, 100]) {
      const F = fitting(m.k, m.from, c),
        can = F.filter(a => a.can);
      assert.ok(can.length && F[0].can, m.id);
      for (const a of can) assert.ok(F[0].a <= a.a * (1 + 1e-9), `${m.id} at ${c}: ${a.w.n}`);
    }
});
test('one that is too weak already is told how to hold, at its own size', () => {
  const { m, p } = readCode('shelf~x~Lg=1.2,Ms=45'),
    use = p => m.k.u(madeChain(m).f(p)),
    c = mustBe(use(p), 1);
  assert.ok(use(p) > 1);
  for (const { w, can } of fitting(m.k, p, c)) {
    const u = use({ ...p, ...w.set(p, c) });
    if (can) assert.ok(w.parts ? u <= 0.5 : Math.abs(u - 0.5) < 1e-9, `${w.n}: ${u}`);
  }
});
test('anybody’s own thing comes back whole from its address, and a broken one does no harm', () => {
  for (const m of MADE) {
    const p = { ...m.from };
    for (const k of madeChain(m).k) p[k.id] = k.int ? Math.min(k.b, p[k.id] + 1) : p[k.id] * 1.37 || 0.4;
    if (p.hl) p.hl = Math.min(0.95, p.hl);
    if (p.ef) p.ef = Math.min(0.8, p.ef);
    const o = readCode(codeOf(m, 'A ~ name / of # mine', p));
    assert.ok(o.m === m && !/[~/#]/.test(o.n));
    for (const k in p) assert.ok(Math.abs(o.p[k] - p[k]) <= 1e-4 * Math.abs(p[k]), `${m.id}: ${k} ${p[k]} came back as ${o.p[k]}`);
  }
  assert.equal(readCode('nothing~x~y=1'), null);
  const bad = readCode('shelf~x~tk=-4,Lg=1e99,np=700,zz=3,Ms=abc');
  assert.ok(madeChain(bad.m).f(bad.p).every(isFinite) && bad.p.np === 9 && !('zz' in bad.p));
  for (const g of built([{ m: bad.m, p: bad.p, c: 'x', id: 'x', mine: 1 }])) assert.ok(g.X.every(x => x > 0) && g.U.every(isFinite));
});
test('a size is read the way people write it', () => {
  const k = Object.fromEntries(MADE.flatMap(m => madeChain(m).k).map(k => [k.id, k]));
  for (const [id, t, x, was] of [
    ['Lg', '80 cm', 0.8],
    ['Lg', '1.2m', 1.2],
    ['Lg', '1,2 m', 1.2],
    ['Lg', '90', 0.9, '80 cm long'],
    ['Lg', '3 ft', 0.9144],
    ['Ms', '1,500 kg', 1500],
    ['Ms', '2 t', 2000],
    ['Ms', '250 g', 0.25],
    ['hl', '45%', 0.45],
    ['sg', '1 in 300', 300],
    ['nl', '6', 6],
    ['nl', '99', 16],
    ['Lg', 'long', null],
  ])
    assert.ok(x === null ? typed(k[id], t, was) === null : Math.abs(typed(k[id], t, was) / x - 1) < 1e-9, `${t}: ${typed(k[id], t, was)}`);
});
test('a water lily pushes back as hard as it was measured to', () => {
  const c = reachChain(REACH[0]),
    v = c.f(begin(c));
  // Box 2022: 690.8 N/m, give or take 17.3; pressed flat it would be 0.47 cm thick
  assert.ok(Math.abs(v[3] / 690.8 - 1) < 0.03, `${v[3]} N/m`);
  assert.ok(Math.abs(v[1] - 0.0047) < 5e-5, `${v[1]} m`);
});
test('every one of the thousands has something to say for itself on the left', () => {
  const words = h => h.replace(/<[^>]*>/g, ' ');
  for (const s of BD) assert.doesNotMatch(words(birdField(s, BD.slice(0, 9))), /undefined|NaN/, s.id);
  for (const s of SP) assert.doesNotMatch(words(treeField(s, String)), /undefined|NaN/, s.id);
  for (const s of AN) assert.doesNotMatch(words(animalField(s, AN, String, String)), /undefined|NaN/, s.id);
  for (const s of FI) assert.doesNotMatch(words(fishField(s, FI.slice(0, 9))), /undefined|NaN|null/, s.id);
  for (const s of SM) assert.doesNotMatch(words(smallField(s, SM.slice(0, 9), String)), /undefined|NaN|null/, s.id);
  for (const s of BU) assert.doesNotMatch(words(burnField(s, String, String)), /undefined|NaN|null/, s.id);
  for (const s of HB) assert.doesNotMatch(words(beatField(s, { wt: String, bpm: String, years: String })), /undefined|NaN|null/, s.id);
  assert.ok(BD.filter(s => s.life[2]).length > 10900 && SP.filter(s => s.at[0].length).length > 400);
  const j = BD.find(s => s.n === 'Jacana jacana');
  assert.match(birdField(j, BD), /wetland/);
});
test('a ladder keeps its pictures in order and on the sheet', () => {
  for (const ws of [[2e-9, 4e-7, 8e-4, 0.1, 2], [0.3, 0.31, 0.32, 0.33], [1]]) {
    const g = ladder(ws, 440, 70);
    g.at.forEach((a, i) => assert.ok(a.x >= 35 - 1e-6 && a.x <= 405 + 1e-6 && (!i || a.x > g.at[i - 1].x)));
  }
});
// every first life, and one in so many of the thousands
const drawnOnes = () => {
  const n = {};
  return chains.filter(c => {
    if (c.j || !planned(c)) return false;
    const g = c.id.split('/')[0],
      k = { tree: 20, animal: 20, bird: 400, fish: 400, small: 400 }[g];
    n[g] = (n[g] || 0) + 1;
    return !k || n[g] % k === 1;
  });
};
test('every life, and every thing we build, has a working drawing for every step', () => {
  for (const c of chains) if (!c.j) assert.ok(planned(c), c.id);
});
test('a working drawing is made from the numbers: it has a size on it, and it changes when a handle is pulled', () => {
  for (const C of drawnOnes()) {
    const p0 = begin(C),
      at = (i, p) => planOf(C, i)(C, i, C.f(p), p, 600, 300).svg();
    C.d.forEach((d, i) => {
      const a = at(i, p0);
      assert.match(a, /<text/, `${C.id} ${d[1]}: no size on it`);
      let moves = 0;
      for (const k of C.k)
        for (const x of [k.a, k.b]) {
          const b = at(i, { ...p0, [k.id]: x });
          assert.doesNotMatch(b, /NaN|undefined|Infinity/, `${C.id} ${d[1]}, ${k.id} = ${x}`);
          moves += b !== a;
        }
      assert.ok(moves, `${C.id} ${d[1]}: a picture that never changes`);
    });
  }
});
test('a blue bone is drawn to size: as wide and as hollow as its numbers, on as many legs, and too thin a line says so', () => {
  const C = chains.filter(c => c.kd === 'bones');
  for (const c of C)
    for (const k of ['Dw', 'kv', 'lg', 'Ms'])
      for (const t of [0, 0.3, 0.7, 1]) {
        const q = c.k.find(q => q.id === k),
          x = q.log ? q.a * (q.b / q.a) ** t : q.a + (q.b - q.a) * t,
          p = { ...begin(c), [k]: q.int ? Math.round(x) : x },
          v = c.f(p),
          at = i => planOf(c, i)(c, i, v, p, 644, 342),
          cut = at(2),
          R = [...cut.svg().matchAll(/<circle class="ob"[^>]* r="([\d.]+)"/g)].map(m => +m[1]);
        assert.ok(Math.abs((2 * R[0]) / cut.s / p.Dw - 1) < 0.01, `${c.id}: the cut is ${(2 * R[0]) / cut.s} m wide, not ${p.Dw}`);
        if (p.kv > 0.05) assert.ok(Math.abs(R[1] / R[0] - p.kv) < 0.01, `${c.id}: hollow for ${R[1] / R[0]}, not ${p.kv}`);
        assert.equal(
          [
            ...at(1)
              .svg()
              .matchAll(/class="di out"/g),
          ].length,
          p.lg,
          `${c.id}: legs`,
        );
        const g = at(4),
          thin = p.Dw * Math.min(1, v[4]) * g.s;
        assert.equal(/thicker</.test(g.svg()), thin < 1.6 * 0.9, `${c.id}: a line ${thin} dots wide`);
      }
});
test('pulling a bird’s weight leaves its wings, beak and legs as long as they were, and all of it grows with the whole bird', () => {
  for (const c of chains.filter(c => c.kd === 'bird')) {
    const s = c.bird,
      size = p => {
        const v = c.f(p),
          f = c.frame(0, p, v).s,
          m = c.d[0][3](v, p) / (8.46 / 1.12);
        return s.stub ? [f.Q[0] * m] : [f.Q[0] * m, f.Q[1] * m, f.P[2] * m];
      },
      p = begin(c),
      // a flipper is drawn half as long as the span
      real = s.stub ? [s.TA] : [s.TA, s.fm > 7 ? Math.max(s.WL, 0.52 * s.WS) : s.WL, s.BL],
      near = (got, z, how) =>
        got.forEach((x, i) => assert.ok(Math.abs(x / real[i] / z - 1) < 1e-6, `${c.id} ${how}: ${x} m, not ${real[i] * z}`));
    near(size(p), 1, 'as it is');
    near(size({ ...p, Ms: p.Ms * 8 }), 1, 'eight times as heavy');
    near(size(grown(begin(c), 'bird', 3)), 3, 'three times as large');
  }
});
// about how much room each word takes, wherever it was moved to
const room = s => {
  const B = [],
    at = (t, k) => (t.match(new RegExp(k + '\\(([-\\d.]+) ?([-\\d.]+)?')) || [0, 0, 0]).slice(1).map(Number);
  for (const m of s.matchAll(
    /<g class="(?:pull)?"[^>]*?><rect class="bk" x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"[^>]*\/><text class="nu [^"]*"[^>]*>([^<]*)/g,
  )) {
    const [x, y, w, h] = m.slice(1, 5).map(Number),
      [dx, dy] = at(m[0], 'translate'),
      r = (Math.abs(at(m[0], 'rotate')[0]) * Math.PI) / 180,
      W = w * Math.cos(r) + h * Math.sin(r),
      H = w * Math.sin(r) + h * Math.cos(r);
    B.push([x + dx + w / 2 - W / 2, y + dy + h / 2 - H / 2, W, H, m[5]]);
  }
  for (const m of s.matchAll(/<text class="la" x="([-\d.]+)" y="([-\d.]+)" text-anchor="(\w+)"[^>]*>([^<]*)/g)) {
    const w = m[4].length * 6.4,
      [dx, dy] = at(m[0], 'translate');
    B.push([+m[1] + dx - { middle: w / 2, end: w, start: 0 }[m[3]], +m[2] + dy - 13, w, 16, m[4]]);
  }
  return B;
};
const tidy = (s, w, h, say) => {
  const B = room(s);
  B.forEach((b, j) => {
    assert.ok(b[0] > -5 && b[1] > -4 && b[0] + b[2] < w + 5 && b[1] + b[3] < h + 5, `${say}: “${b[4]}” leaves the sheet`);
    for (const q of B.slice(j + 1)) {
      const x = Math.min(b[0] + b[2], q[0] + q[2]) - Math.max(b[0], q[0]),
        y = Math.min(b[1] + b[3], q[1] + q[3]) - Math.max(b[1], q[1]);
      assert.ok(x < 3 || y < 4, `${say}: “${b[4]}” lies on “${q[4]}”`);
    }
  });
};
test('on a working drawing no words lie on other words, and none leave the sheet, wide, narrow or on a phone', () => {
  for (const C of drawnOnes()) {
    const p = begin(C),
      v = C.f(p);
    C.d.forEach((d, i) => {
      for (const [w, h] of [
        [644, 342],
        [514, 226],
        [374, 232],
        [344, 208],
      ]) {
        tidy(planOf(C, i)(C, i, v, p, w, h).svg(), w, h, `${C.id} ${d[1]}`);
      }
    });
  }
});
const bodies = Object.keys(BODY).map(id => [id, bodyOf(id)]),
  // how much room an outline takes
  area = P => Math.abs(P.reduce((s, a, i) => s + a[0] * P[(i + 1) % P.length][1] - P[(i + 1) % P.length][0] * a[1], 0)) / 2;
test('a whole body is drawn from sizes that somebody measured, and says which ones nobody did', () => {
  for (const [id, b] of bodies) {
    assert.ok(b.src.length && b.src.every(s => /^https:/.test(s[1])) && b.who.endsWith('.'), id);
    for (const k of b.k) assert.ok(Number.isFinite(k.s) && k.a <= k.s && k.s <= k.b && k.a < k.b, `${id} ${k.id}`);
    for (const n of b.no) assert.ok(b.q[n] != null, `${id}: ${n} is no size of it`);
    // a guess anywhere is said in words, and stands on the drawing with its sign
    if (b.no.length) assert.match(b.who, /≈/, id);
    const s = bodyPlan({ b, k: b.k }, b.q, 644, 342).svg();
    assert.equal(/≈/.test(s), b.no.length > 0 || b.kind === 'fish', id);
  }
});
test('close kin are told apart by their sizes: each outline differs from every other of its kind', () => {
  const far = (a, b) => Math.max(...b.k.filter(k => k.id !== 'L').map(k => Math.abs(Math.log(like(b, a.id, b.q)[k.id] / b.q[k.id]))));
  for (const [, a] of bodies) for (const i of a.kin) assert.ok(far(bodyOf(i), a) > 0.15, `${a.id} and ${i}`);
});
test('the wings have the area that was measured on them', () => {
  const mm2 = P => area(P) * 1e6,
    c = BODY['bumps/cicada'].q,
    m = BODY['wings/monarch'].q;
  // one front wing and one hind wing of the cicada; one front wing of the monarch, in the middle of what was seen
  assert.ok(Math.abs(mm2(SHAPE.forewing(c)) / 326 - 1) < 0.06, String(mm2(SHAPE.forewing(c))));
  assert.ok(Math.abs(mm2(SHAPE.hindwing(c)) / 165 - 1) < 0.06, String(mm2(SHAPE.hindwing(c))));
  assert.ok(Math.abs(mm2(SHAPE.forewing(m)) / 831 - 1) < 0.06, String(mm2(SHAPE.forewing(m))));
});
test('every size of a body moves its drawing, as far as it can be pulled, and no words lie on others, also as its kin', () => {
  for (const [id, b] of bodies) {
    const at = (q, w = 644, h = 342) => bodyPlan({ b, k: b.k }, q, w, h).svg(),
      own = at(b.q);
    for (const k of b.k)
      for (const x of [k.a, k.b]) {
        const s = at({ ...b.q, [k.id]: x });
        assert.doesNotMatch(s, /NaN|undefined|Infinity/, `${id} ${k.id} = ${x}`);
        if (Math.abs(x / k.s - 1) > 0.02) assert.notEqual(s, own, `${id} ${k.id}`);
      }
    const all = [b.q, ...(b.also ? [{ ...b.q, ...b.also.q }] : []), ...b.kin.map(i => like(b, i, b.q))];
    for (const [j, q] of all.entries())
      for (const [w, h] of [
        [644, 342],
        [560, 230],
        [514, 226],
        [374, 232],
        [344, 208],
      ])
        tidy(at(q, w, h), w, h, `${id}, ${j}, ${w} wide`);
  }
});
test('a thing that takes a living trick is drawn with it, over how it was, and no words lie on others', () => {
  for (const m of MADE)
    for (const z of [1, 4])
      for (const w of waysOf(m.k, m.from)) {
        const C = madeChain(m),
          from = { ...m.from };
        // longer and heavier than it can bear: the page then offers what holds it
        for (const k of ['Lg', 'Ht', 'Rd']) if (from[k]) from[k] *= z ** (k === 'Rd' ? -0.5 : 0.5);
        const u = m.k.u(C.f(from)),
          c = mustBe(u, u > 1 ? 1 : 10);
        if (c > w.max(from)) continue;
        const p = { ...from, ...w.set(from, c) },
          v = C.f(p);
        C.was = from;
        let old = 0;
        C.d.forEach((d, i) => {
          for (const [a, b] of [
            [644, 342],
            [514, 226],
            [374, 232],
            [344, 208],
          ]) {
            const s = planOf(C, i)(C, i, v, p, a, b).svg();
            assert.doesNotMatch(s, /NaN|undefined|Infinity/, `${m.id}, ${w.n}: ${d[1]}`);
            tidy(s, a, b, `${m.id}, ${w.n}, ${z}: ${d[1]}`);
            old += /as it was|before/.test(s);
          }
        });
        assert.ok(old || m.k === KINDS.table, `${m.id}, ${w.n}: it does not show how it was`);
      }
});
test('ribs are the same stuff, only deeper: twice as deep is four times as stiff, up to where they would fold over', () => {
  for (const m of MADE.filter(m => m.k === KINDS.reach && m.from.np > 1)) {
    const C = madeChain(m),
      at = rb => C.f({ ...m.from, rb })[1];
    assert.ok(near(at(2), 4 * at(1)), m.id);
    const w = waysOf(m.k, m.from).find(w => w.n === 'deep ribs'),
      p = { ...m.from, ...w.set(m.from, w.max(m.from)) },
      folds = q => C.lim.some(l => l[0] === 0 && l[1](C.f(q), q));
    assert.ok(!folds(p) && folds({ ...p, rb: p.rb * 1.1 }), m.id);
  }
});
test('of two lives joined, the taker is drawn with its new sizes, and a size that is given cannot be pulled there', () => {
  let given = 0;
  for (const C of chains.filter(c => c.j)) {
    assert.ok(joinable(C), C.id);
    const p = begin(C),
      v = C.f(p),
      st = stopAt(C, v, p);
    for (let j = C.cut + 1; j < C.d.length && !(st && j > st[0]); j++)
      for (const [w, h] of [
        [644, 270],
        [514, 200],
        [374, 232],
      ]) {
        const s = takerPlan(C, j, v, p, w, h);
        assert.doesNotMatch(s, /NaN|undefined|Infinity/, `${C.id} ${C.d[j][1]}`);
        tidy(s, w, h, `${C.id} ${C.d[j][1]}`);
        for (const m of s.matchAll(/data-k="([^"]+)"/g))
          assert.ok(
            C.k.some(q => q.id === m[1] && !q.hid),
            `${C.id}: ${m[1]}`,
          );
        given += (s.match(/<g class="">/g) || []).length;
      }
  }
  assert.ok(given > 0);
});
test('every picture of a proof has a theorem behind it, and no limit is crossed', () => {
  assert.ok(CL.L.length > 100);
  for (const o of CL.L) {
    assert.ok(LEAN[o.lean], o.lean);
    if (o.s === 'x') assert.ok(Number.isFinite(o.e), o.say);
    if (o.s === 'lim') for (const r of o.c) if (r != null) assert.ok(o.o > 0 ? r >= 1 - 1e-9 : r <= 1 + 1e-9, `${o.say} ${r}`);
  }
});
test('every one of the first lives says where it is at home', () => {
  for (const id of ORDER) assert.ok(HOMES[id] || REACH.some(r => id.endsWith(r.id)) || !id.includes('/'), id);
});
test('nothing comes from a source that may not be used for every purpose, and the page asks nobody else for anything', () => {
  const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  for (const f of ['data/homes.json', 'data/make/homes.py', 'src/lives.js', 'src/data/homes.json'])
    assert.doesNotMatch(read(f), /fishbase|sealifebase|iucnredlist|birdlife\.org|ebird\.org/i, f);
  for (const f of ['src/page.html', 'src/page.css'])
    assert.doesNotMatch(read(f), /googleapis|gstatic|<script[^>]*src=|<link[^>]*stylesheet/i, f);
});
test('the book says whose work it is: every row has a drawing, a source and its terms', () => {
  const c = credits(readFileSync('CREDITS.md', 'utf8'), 'https://x.y/z');
  assert.ok(c.rows.length >= 16 && c.notes.length === 6 && c.lead.endsWith('.'));
  for (const [what, from, terms] of c.rows)
    assert.ok(faceFor(what) && terms && (from.includes('<a href="https://') || from.startsWith('the sources named')), what);
  // no sign of Markdown is left on the page, and the text of the licence is really there
  for (const s of [...c.rows.flat(), ...c.notes.flat(), c.lead]) assert.ok(!/[`|*]|\]\(/.test(s), s);
  assert.match(readFileSync('licenses/GPL-3.0.txt', 'utf8'), /GNU GENERAL PUBLIC LICENSE\s+Version 3/);
});
test('what is said of the proofs is what was proved', () => {
  const t = readFileSync('README.md', 'utf8');
  assert.ok(t.includes(`makes ${CL.L.length} statements`) && t.includes(`rest on ${new Set(CL.L.map(o => o.lean)).size} proofs`));
  // and the table beneath them, shape by shape
  for (const [k, n] of [
    ['x', 'So many times more'],
    ['lim', 'Never past this'],
    ['until', 'It holds until here'],
    ['add', 'The parts make the whole'],
  ])
    assert.match(t, new RegExp(`\\| ${n} +\\| ${CL.L.filter(o => o.s === k).length} `), n);
});
test('the lives and joins are as many as the first lines say', () => {
  const t = readFileSync('README.md', 'utf8'),
    n = x => x.toLocaleString('en-US'),
    ends = EV.filter(([id]) => {
      const c = chains.find(c => c.id === id),
        p = begin(c);
      return stopAt(c, c.f(p), p);
    }).length;
  assert.ok(
    t.includes(`${ORDER.length} lives followed step by step, and ${n(EV.length)} ways to join them`),
    `${ORDER.length} ${EV.length}`,
  );
  assert.ok(t.includes(`All ${n(EV.length)} are calculated, none is built, and ${ends} of them stop`), String(ends));
});
test('every living trick a thing can take leads to a page', () => {
  const to = [...readFileSync('src/laws/made.js', 'utf8').matchAll(/\bto: '([^']+)'/g)].map(m => m[1]);
  assert.ok(to.length > 5);
  for (const a of to) {
    const [k, ...r] = a.split('/'),
      id = r.join('/');
    assert.ok({ life: ORDER.includes(id), reach: REACH.some(q => q.id === id), law: ['stand', 'carry', 'fly'].includes(id) }[k], a);
  }
});
test('a beetle nobody fitted comes out right, dry and wet', () => {
  const c = chains.find(c => c.id === 'layers/longhorn'),
    at = wet => c.f({ ...begin(c), wet })[2],
    dry = [600, 578.3],
    soaked = [662, 632.6]; /* Liu 2009; Seo & Lee 2017 */
  for (const [v, m] of [
    [at(0), dry],
    [at(100), soaked],
  ])
    for (const x of m) assert.ok(Math.abs(v / x - 1) < 0.05, `${v} nm against ${x} measured`);
  assert.ok(Math.abs(at(100) - 2 * (105 * 2 + 15 * 1.333 + 70 * 1.44)) < 1e-9);
});
/* these two print a measured number, not a sum of ours */
const TYPED = ['weight ÷ wing area', 'radius ÷ wall'];
test('the page does what Lean proved, at its start and at the ends of its handles', () => {
  const PLAIN = /^(twice|twice_below|twice_as_big|twice_as_big_presses|half_below|only_adds)$/,
    used = new Set();
  for (const c of chains.filter(c => !c.j))
    c.l.forEach((l, i) => {
      const k = Object.keys(PULL)
        .filter(k => l.eq.startsWith(k))
        .sort((a, b) => b.length - a.length)[0];
      if (!k) return assert.ok(!PLAIN.test(l.lean) || TYPED.includes(l.eq), `${c.id}: nothing tries ${l.eq}`);
      used.add(k);
      // a stuff picked by name has no such handle to pull
      if (Object.keys(PULL[k][0](begin(c), c.f)).some(h => !(h in begin(c)))) return;
      const [go, must] = PULL[k],
        q0 = begin(c),
        starts = [
          q0,
          ...c.k.filter(h => h.id !== 'wet' && !go(q0).hasOwnProperty(h.id)).flatMap(h => [h.a, h.b].map(x => ({ ...q0, [h.id]: x }))),
        ];
      for (const q of starts) {
        const p = { ...q, ...go(q) },
          w = c.f(q),
          v = c.f(p);
        if (!isFinite(w[i + 1]) || !isFinite(v[i + 1])) continue;
        const ok = typeof must === 'number' ? near(v[i + 1], must * w[i + 1]) : must(v, w, p, q, c.f);
        const odd = Object.keys(q).filter(h => q[h] !== q0[h]);
        assert.ok(ok, `${c.id}: ${l.eq} says “${l.proves}” but gives ${w[i + 1]} then ${v[i + 1]} (${odd.map(h => h + ' at ' + q[h])})`);
      }
    });
  assert.deepEqual(
    Object.keys(PULL).filter(k => !used.has(k)),
    [],
    'no law is written like this any more',
  );
});
test('a join does what Lean proved, and so does the law it feeds', () => {
  const J = Object.fromEntries(BR.map(b => [b.id, b])),
    lone = id => chains.find(c => c.id === id),
    joins = (id, to, a, more = {}) => {
      const b = J[id],
        B = lone(to),
        pb = begin(B),
        h = b.t[B.k0] || Object.values(b.t).find(t => t[0] in pb);
      const q = Object.fromEntries((b.k(B, B) || []).map(k => [k.id, k.s]));
      return b.f(a, h ? pb[h[0]] : undefined, { ...q, ...more }, B, pb, B.f(pb), B);
    },
    pull = (to, h, x, i) => {
      const B = lone(to),
        p = begin(B);
      return B.f({ ...p, [h]: x * p[h] })[i] / B.f(p)[i];
    },
    twice = (id, to, a) => assert.ok(near(joins(id, to, 2 * a), 2 * joins(id, to, a)), id);
  twice('pump', 'branches/oak', 10);
  twice('push', 'tubes/bamboo', 3);
  twice('hold', 'suckers/octopus', 3);
  twice('ride', 'suckers/octopus', 3);
  twice('cling', 'hairs/gecko', 3);
  twice('draw', 'suckers/octopus', 3000);
  twice('weave', 'twist/mantis', 300);
  assert.ok(near(joins('mould', 'tubes/deer', 800), 8 * joins('mould', 'tubes/deer', 100)));
  assert.ok(near(joins('load', 'tubes/deer', 5, { arm: 80 }), joins('load', 'tubes/deer', 10, { arm: 40 })));
  for (const a of [1, 50, 89]) assert.ok(joins('tilt', 'layers/morpho', a) <= a && joins('tilt', 'bumps/lotus', a) <= a);
  for (const a of [0, 5, 20]) assert.ok(joins('thin', 'branches/oak', a) >= begin(lone('branches/oak')).rt);
  for (const a of [0, 1e3, 1e9]) assert.ok(joins('suck', 'hairs/gecko', a) >= 0);
  for (const a of [0, 40, 100]) assert.ok(joins('sun', 'movers/cone', a) <= begin(lone('movers/cone')).h);
  const wide = lone('branches/pig'),
    pw = begin(wide),
    push = r => J.repel.f(150, 0, {}, wide, { ...pw, r }, wide.f(pw), wide);
  assert.ok(near(push(pw.r / 2), 2 * push(pw.r)));
  assert.ok(near(pull('tubes/bamboo', 'F', 2, 4), 2), 'the pole');
  assert.ok(near(pull('suckers/octopus', 'M', 2, 4), 1 / 2), 'the load');
  assert.ok(near(pull('suckers/octopus', 'P', 2, 3), 2), 'the cup');
  assert.ok(near(pull('tubes/deer', 'sg', 8, 2), 1 / 2), 'the wall');
  assert.ok(near(pull('twist/mantis', 'G0', 2, 3), 2), 'the sheets');
});
test('nothing here points at one machine', () => {
  for (const f of src) assert.doesNotMatch(readFileSync(f, 'utf8'), /\/home\/|\/tmp\//, f);
});
test('a copy z times bigger uses z times more of its limit, by the sums on its own page', () => {
  const share = {
      stand: v => (v[3] / 100) ** 3,
      bones: v => v[3] / 100,
      bird: v => 1 / v[3],
      mast: v => 1 / v[4],
      table: v => 1 / v[4],
      drone: v => 1 / v[4],
      burn: v => 1 / v[5],
    },
    long = {
      stand: ['Dw', 'Ht'],
      bones: ['Dw'],
      bird: ['b', 'L', 'c'],
      mast: ['Dw', 'Ht'],
      table: ['Dw', 'Lg'],
      reach: ['tk', 'bw', 'Lg'],
      drone: ['Rd'],
      burn: [],
    },
    heavy = { stand: [], bones: ['Ms'], bird: ['Ms'], mast: [], table: ['Ms'], reach: ['Ms'], drone: ['Ms'], burn: ['M'] };
  for (const c of chains.filter(c => share[c.kd]))
    for (const z of [2, 10]) {
      const p = begin(c),
        q = { ...p };
      for (const k of long[c.kd]) q[k] *= z;
      for (const k of heavy[c.kd]) q[k] *= z ** 3;
      // a copy burns as hard in every gram; the law would have it burn more slowly
      if (c.kd === 'burn') q.c *= z ** 0.75;
      const r = share[c.kd](c.f(q)) / share[c.kd](c.f(p));
      assert.ok(Math.abs(r / z - 1) < 1e-9, `${c.id}: ${z} times bigger uses ${r} times more`);
    }
});
test('how far each group takes back the climb, with relatives counted as relatives', () => {
  const back = { tree: [0.64, 0.42, 0.86], animal: [0.82, 0.59, 0.99], bird: [0.14, 0.03, 0.24] };
  for (const g of GROUPS.filter(g => g.points)) {
    const P = g.points(),
      k = KIN[g.id],
      [x, y] = [0, 1].map(j => P.map(a => Math.log10(a[j]))),
      mean = v => v.reduce((a, b) => a + b, 0) / v.length,
      dot = (a, b) => mean(a.map((v, i) => (v - mean(a)) * (b[i] - mean(b)))),
      plain = [dot(x, y) / dot(x, x), Math.sqrt(dot(y, y) / dot(x, x))];
    // the family tree was fitted to these very points: if they change, data/make/kin.py must run again
    assert.equal(P.length, k.n, `${g.id}: run data/make/kin.py again`);
    plain.forEach((b, i) => assert.ok(Math.abs(b - k.strangers[i]) < 1e-4, `${g.id}: run data/make/kin.py again`));
    [g.back.reduce((a, b) => a + b.v, 0), ...g.span].forEach((v, i) => assert.ok(Math.abs(v - back[g.id][i]) < 0.006, `${g.id}: ${v}`));
  }
  // the heat: fire as weight^b over skin as weight^⅔, for the b of data/make/burn.py
  const heat = GROUPS.find(g => g.id === 'burn'),
    [lo, hi] = FITS.mammals.kin;
  [heat.back[0].v, ...heat.span].forEach((v, i) => assert.ok(Math.abs(v - [3 - 1.5 * (lo + hi), 3 - 3 * hi, 3 - 3 * lo][i]) < 1e-12));
  assert.equal(Math.round(100 * heat.back[0].v), 75);
  // the share of its limit is the one on its own page
  heat.U.forEach((u, i) => {
    const c = burnChain(heat.s(i)),
      p = begin(c);
    if (p.Ta === 20) assert.ok(Math.abs(u * c.f(p)[5] - 1) < 1e-9, c.id);
  });
  // the three nearest to the line live in cold water, as the page says of the seals
  assert.deepEqual(
    [...heat.U.keys()]
      .sort((a, b) => heat.U[b] - heat.U[a])
      .slice(0, 3)
      .map(i => heat.s(i).c),
    ['Weddell Seal', 'Spotted Seal', 'Sea Otter'],
  );
  // the rule on the page is the one its own 12 animals give, and the bar stands inside what they allow
  assert.ok(Math.abs(KIN.legs.strangers[0] - LEG) < 0.005 && KIN.legs.sure[0] < LEG && LEG < KIN.legs.sure[1]);
  const run = n => GROUPS[1].U[[...GROUPS[1].U.keys()].find(i => GROUPS[1].s(i).c === n)];
  for (const [n, u] of [
    ['African elephant', 0.79],
    ['European rabbit', 0.34],
    ['Hippopotamus', 0.69],
  ])
    assert.ok(Math.abs(run(n) - u) < 0.006, `${n}: ${run(n)}`);
});
test('no mammal here runs, and no bird flies, past the line', () => {
  for (const g of GROUPS.slice(1)) assert.ok(Math.max(...g.U) < 1, g.id);
  assert.ok(WALKERS.length === 52 && WALKERS.some(w => w.u > 1));
  for (const g of GROUPS) assert.ok(g.U[middle(g)] < 1 && g.real(g.max * 9) === g.real(g.max), g.id);
});

test('gas in a stiff box: narrow tubes come near what was measured over all widths, and one is a miss that is told', () => {
  const at = (l, q = {}) => {
    const c = chains.find(c => c.id === 'floats/' + l);
    return c.f({ ...begin(c), ...q });
  };
  // Bright & Walsby 1999: 461 d^-1.53 MPa, for tubes 48 to 107 nm wide
  for (const d of [48, 60, 75, 90, 107]) assert.ok(Math.abs(at('anabaena', { d })[1] / (461e6 * d ** -1.53) - 1) < 0.3, String(d));
  assert.ok(Math.abs(at('nautilus')[2] / 785 - 1) < 0.05);
  const salt = at('salt')[1] / 59e3;
  assert.ok(salt > 1.5 && /[Mm]easured 59 kPa/.test(JSON.stringify(forms.floats.l.salt)), String(salt));
});
test('a frog that jumps needs more power than its muscle has, a toad that hops does not', () => {
  // the watts of the jump against what the muscle can give, both for a kg of muscle (Roberts 2011)
  for (const [l, spring] of [
    ['treefrog', true],
    ['leopard', true],
    ['canetoad', false],
  ]) {
    const n = [...forms.jumpers.l[l].s.matchAll(/([\d,]+) watts for each kg of muscle[^\d]*([\d,]+)/g)][0]
      .slice(1)
      .map(x => +x.replace(',', ''));
    assert.equal(n[0] > n[1], spring, l);
  }
});
test('what is thrown stops where it was seen to stop, and glue holds harder than any suction in the air', () => {
  const end = l => {
    const c = chains.find(c => c.id === 'jumpers/' + l);
    return c.f(begin(c))[4];
  };
  assert.ok(end('hatthrower') <= 2.5 && end('hatthrower') > 1.8);
  assert.ok(end('dungcannon') <= 0.3 && end('dungcannon') > 0.15);
  const c = chains.find(c => c.id === 'suckers/starfish');
  assert.ok(c.f(begin(c))[1] < 0);
});
test('every law stands under one question, and each of its lives has the drawing that shows it, without words', () => {
  // the first laws are data; the ones with many lives, and the reach, are named in the page
  const many = [...readFileSync('src/app.js', 'utf8').matchAll(/\{ id: '(\w+)', n: '[^\n]*?(?:many: '(\w+)'|reach: 1)/g)].map(m => [
      m[1],
      m[2] || 'reach',
    ]),
    ids = [...new Set([...LAWS.map(q => q.id), ...many.map(m => m[0])])];
  assert.equal(many.length, 15);
  assert.deepEqual(ASKS.flatMap(a => a.L).sort(), ids.sort());
  assert.equal(new Set(ASKS.map(a => a.id)).size, ASKS.length);
  for (const a of ASKS) assert.ok(a.q.endsWith('?') && a.L.length <= 9 && a.L.every(l => askOf(l) === a), a.id);
  const by = Object.fromEntries(chains.map(c => [c.id, c])),
    group = Object.fromEntries(many.map(([l, g]) => [g, l])),
    look = (l, c) => {
      assert.ok(stepOf(l, c) >= 0, `${l}: ${c.id} has no such step`);
      const s = plate(l, c);
      assert.ok(/<path/.test(s) && !/<text|data-k|undefined|NaN/.test(s), `${l}: ${c.id}`);
    };
  for (const q of LAWS) if (q.id !== 'stand') for (const a of q.L) look(q.id, by[a.i]);
  const seen = {};
  for (const c of chains) {
    const g = group[c.id.split('/')[0]];
    if (g && (seen[g] = (seen[g] || 0) + 1) < 40) look(g, c);
  }
  assert.equal(Object.keys(seen).length, many.length);
});
test('on the first page no picture and no name lies on another, however wide the page', () => {
  for (const [w, h] of [
    [620, 640],
    [560, 520],
    [500, 560],
    [760, 760],
    [900, 700],
  ]) {
    const { ends } = shape(w, h, Math.min(70, h * 0.11), b => NAMES[b].length * 7.6 + 34);
    ends.forEach((a, i) =>
      ends.slice(i + 1).forEach(b => {
        const wa = Math.max(a.s, NAMES[a.id].length * 7.6 + 34),
          wb = Math.max(b.s, NAMES[b.id].length * 7.6 + 34),
          x = (wa + wb) / 2 - Math.abs(a.x - b.x),
          y = (a.s + b.s) / 2 + 18 - Math.abs(a.y - b.y);
        assert.ok(x < 6 || y < 6, `${a.id} on ${b.id} at ${w} by ${h}: ${x.toFixed(0)} ${y.toFixed(0)}`);
      }),
    );
  }
});
// the insects: all but the moths, which have a drawing of their own
const SIX = [...BU.filter(s => s.g === 'insect'), ...EY.filter(s => s.many)].filter(s => s.ord !== 'Lepidoptera');
test('every insect is drawn by its own plan, in ink and from above, as long as its page says', () => {
  const plans = new Set();
  for (const s of SIX) {
    const M = s.M || 1e-4,
      f = look(s, M),
      I = insectAt(s, s.M);
    assert.ok(K[f.k] && f.k !== 'bug' && [...f.s.P, ...f.s.Q, ...f.s.X].every(Number.isFinite), `${s.id}: ${f.k}`);
    plans.add(f.k);
    if (!I) {
      assert.ok(!s.M, s.id);
      continue;
    }
    const X = [...I.A.body, ...I.A.side].flat().map(q => q[0]),
      long = Math.max(...X) - Math.min(...X);
    // a snout counts in no length
    assert.ok(Math.abs(long / I.L - 1) < 0.08 || (s.fam === 'Curculionidae' && long < 1.3 * I.L), `${s.id}: ${long / I.L}`);
    assert.ok(span(I.A).every(Number.isFinite) && I.A.wings.every(w => w.out.flat().every(Number.isFinite)), s.id);
    for (const w of I.A.wings.filter(w => w.tip)) {
      const r = Math.max(...w.out.map(q => Math.hypot(q[0] - w.root[0], q[1] - w.root[1])));
      assert.ok(r < 1.03 * I.F && r > 0.5 * I.F, `${s.id}: ${r / I.F}`);
    }
  }
  assert.deepEqual([...plans].sort(), ['ant', 'beak', 'bee', 'beetle', 'dragon', 'fly', 'hopper', 'mantis', 'roach', 'winged']);
});
test('a wing on blueprint is as wide as it was measured, for the ink reads the same rows', () => {
  for (const [i, k] of SHAPE.WINGS.entries()) {
    let w = 0;
    for (let t = 0; t <= 1; t += 0.001) w = Math.max(w, k.m * t ** k.p * Math.max(0, 1 - t ** k.q) ** k.r * (k.c[0] + k.c[1] * t));
    assert.ok(Math.abs(w - 1) < 0.02, `${i}: ${w}`);
  }
});
test('what is said of the size of an insect was measured, and by a paper that is named', () => {
  const by = new Set(INSECTS.flatMap(d => d.by));
  assert.deepEqual([...by].sort(), Object.keys(INSECTPAPER).sort());
  const credits = readFileSync('CREDITS.md', 'utf8');
  for (const k of by) assert.ok(credits.includes(INSECTPAPER[k]), k);
  // one that was weighed and measured is drawn that long at that weight
  for (const d of INSECTS.filter(d => d.M && INSECTS.filter(e => e.n === d.n).length === 1)) {
    const I = insect({ ...d, M: d.M / 1e6 });
    if (I) assert.ok(Math.abs((I.long(d.M / 1e6) * 1e3) / d.L - 1) < 1e-6, d.n);
  }
  const own = SIX.filter(s => parts(s).some(q => !q[2])),
    kin = SIX.filter(s => !own.includes(s) && s.fam !== 'Cicadidae' && Object.keys(insect(s).from).length),
    n = L => new Set(L.map(s => s.n)).size,
    t = readFileSync('README.md', 'utf8');
  assert.ok(
    t.includes(
      `Of the ${n(SIX)} insects that are no moths, ${n(own)} are drawn by sizes of their very kind and ${n(kin)} by those of their kin`,
    ),
    `${n(SIX)} ${n(own)} ${n(kin)}`,
  );
});
test('an ear comes back from the page as high as it was measured, and only the three in tunnels hear no wave that fits', () => {
  const near = (a, b, e, m) => assert.ok(Math.abs(a / b - 1) < e, `${m}: ${a}, not ${b}`),
    lg = Math.log10,
    rows = readFileSync('data/ears.csv', 'utf8')
      .trim()
      .split('\n')
      .slice(1)
      .map(l => l.split(','));
  assert.equal(rows.length, EA.length);
  for (const [n, med, us, hi, lo] of rows) {
    const s = EA.find(s => s.n === n),
      c = earChain(s),
      p = begin(c),
      v = c.f(p);
    near(v[1], +us, 1e-9, n);
    near(p.f, +hi, 1e-3, n);
    assert.equal(s.lo, +lo, n);
    assert.equal(!!s.sea, med === 'water', n);
    // the waves, counted two ways; and the wave that fits is as long as the way
    near(v[4], v[0] / v[3], 1e-9, n);
    near((p.c / (v[2] * 1e3)) * 1, v[0], 1e-9, n);
    assert.ok(s.dig ? v[4] < 1 : v[4] > 3, `${n}: ${v[4]}`);
    // half the head and twice the tone: as many waves
    near(c.f({ ...p, d: p.d / 2, f: p.f * 2 })[4], v[4], 1e-9, n);
    assert.doesNotMatch(
      JSON.stringify(earField(s, { wt: String, way: String, tone: String, late: String, waves: String })),
      /undefined|NaN/,
      n,
    );
    assert.ok(earLike(s, 4).length === 4 && !earLike(s, 4).includes(s), n);
    assert.ok(
      EARS(s).every(l => l[1].startsWith('https://doi.org/')),
      n,
    );
  }
  assert.equal(EA.filter(s => s.dig).length, 3);
  // the slope again, by a second hand
  const L = EA.filter(s => !s.dig),
    [mx, my] = [s => lg(s.t), s => lg(s.f)].map(f => L.reduce((a, s) => a + f(s), 0) / L.length),
    k = L.reduce((a, s) => a + (lg(s.t) - mx) * (lg(s.f) - my), 0) / L.reduce((a, s) => a + (lg(s.t) - mx) ** 2, 0);
  near(k, FH.up.power, 5e-3, 'slope');
  near(lg(usualTone(1000) / usualTone(100)), FH.up.power, 1e-6, 'line');
  assert.ok(EAPICK.length >= 8 && EAPICK.every(q => EA.includes(q.s)));
});
test('sound goes round a hard ball as physics says: none goes in, a long wave does not notice it, and the numbers of another program agree', () => {
  const T = [0, 0.7, 1.9, Math.PI];
  for (const k of [0.4, 2, 9, 32]) {
    // at the skin of a hard ball the air cannot move in or out, so the pressure does not change along the way out
    const e = 1e-4,
      [a, b] = round(k, [1, 1 + e], T);
    a.forEach(([x, y], i) => assert.ok(Math.hypot(b[i][0] - x, b[i][1] - y) / e / k < 0.02 + 3 * e * k, `${k} ${T[i]}`));
  }
  for (const [x, y] of round(0.01, [1, 3], T).flat()) assert.ok(Math.abs(Math.hypot(x, y) - 1) < 0.03);
  // worked out apart, with SciPy
  for (const [n, q] of [
    [0.5, 0.672],
    [1, 0.485],
    [10, 0.221],
    [16, 0.178],
  ])
    assert.ok(Math.abs(faint(n) - q) < 1.5e-3, `${n}: ${faint(n)}`);
});
// one animal whole
test('a nose comes back from the page as fine as it was measured, and the metres are what a second sum gives', () => {
  const near = (a, b, e, m) => assert.ok(Math.abs(a / b - 1) < e, `${m}: ${a}, not ${b}`),
    // names with a comma stand in quotes
    rows = readFileSync('data/noses.csv', 'utf8')
      .trim()
      .split('\n')
      .slice(1)
      .map(l => [...l.matchAll(/(?:^|,)(?:"([^"]*)"|([^,]*))/g)].map(m => m[1] ?? m[2])),
    // cm³ of a mole of air at 25 °C, from the gas law
    MOLE = ((8.31446 * 298.15) / 101325) * 1e6,
    NA = 6.02214076e23,
    to = { 'log ppm': v => (10 ** v * 1e-6 * NA) / MOLE, 'log mol/L': v => (10 ** v * NA) / 1000, 'molecules/cm3': v => v };
  assert.equal(rows.length, FN.tests);
  assert.equal(
    NO.reduce((t, s) => t + s.all.length, 0),
    rows.length,
  );
  const names = JSON.parse(readFileSync('src/data/nose.json', 'utf8')).scents;
  assert.equal(names.length, 13);
  for (const s of NO) {
    const mine = rows.filter(r => r[0] === s.n),
      own = mine.find(r => r[1] === 'butanoic acid');
    near(to[own[3]](+own[2]), s.K, 6e-3, s.n);
    for (const [, K] of s.all)
      assert.ok(
        mine.some(r => Math.abs(to[r[3]](+r[2]) / K - 1) < 6e-3),
        `${s.n} ${K}`,
      );
    const c = smellChain(s),
      p = begin(c),
      v = c.f(p);
    // the plume as engineers write it: C = Q ÷ (π u σy σz) on the ground, straight behind the source, in grams in a cubic metre
    const x = v[3],
      C = 1e-6 / (Math.PI * 3 * (0.08 * x) * (0.06 * x));
    near((C / 88.11) * NA * 1e-6, s.K, 1e-3, s.n);
    near(v[4] * 3, x, 1e-9, s.n);
    near(v[2], (Math.PI * WIDE * x * TALL * x) / 2, 1e-9, s.n);
    near(reach(s.K), x, 1e-9, s.n);
    // the whole rule, with its bend, moves none of them by more than 3 in a hundred
    const bent = y => (Math.PI * 0.08 * 0.06 * y * y) / Math.sqrt((1 + 1e-4 * y) * (1 + 1.5e-3 * y));
    assert.ok(bent(x * 1.03) > v[2] && bent(x) <= v[2], s.n);
    for (const i of c.d.keys())
      for (const k of c.k)
        for (const z of [k.a, k.b]) {
          const q = { ...p, [k.id]: z },
            u = c.f(q);
          assert.ok(u.every(Number.isFinite), s.id);
          for (const [w, h] of [
            [644, 342],
            [344, 208],
          ])
            assert.doesNotMatch(planOf(c, i)(c, i, u, q, w, h).svg(), /NaN|undefined|Infinity/, `${s.id} ${i} ${k.id}`);
        }
    assert.doesNotMatch(JSON.stringify(noseField(s, { wt: String, count, far, reach, SCENTS, OURS })), /undefined|NaN|null/, s.id);
    assert.ok(
      NOSES(s).every(l => l[1].startsWith('https://')),
      s.id,
    );
    assert.equal(smellLike(s, 4).length, 4);
  }
  const K = NO.map(s => s.K);
  near(Math.max(...K) / Math.min(...K), FN.finer, 1e-2, 'finest and dullest');
  // the finest smells it as many times farther as the root of that
  near(Math.max(...NO.map(s => s.r)) / Math.min(...NO.map(s => s.r)), Math.sqrt(FN.finer), 1e-2, 'reach');
  assert.equal(NOPICK.length, NO.length);
  const of = n => Object.fromEntries(NO.find(s => s.n === n).all),
    [m, h] = [of('Mus musculus'), of('Homo sapiens')],
    both = Object.keys(m).filter(i => h[i]);
  assert.deepEqual([both.length, both.filter(i => h[i] < m[i]).length], [FN.both, FN.people]);
  near(thin(1), NA / MOLE, 1e-3, 'air');
});
test('an animal stands whole when two laws or more were measured on its kind, and every part lies on its picture', () => {
  assert.ok(WH.length > 500 && WH[0].laws.length >= 6);
  assert.equal(new Set(WH.map(w => w.id)).size, WH.length);
  let bare = 0;
  for (const w of WH) {
    assert.ok(w.laws.length > 1 && w.c && w.lo > 0 && w.M >= w.lo, w.n);
    // from each of its pages one comes to the whole
    for (const g of w.laws) assert.equal(byWhole[wholeId(w.by[g])], w, `${g}/${w.id}`);
    const at = where(seen(w.s, w.M));
    if (!at) bare++;
    else
      for (const g of w.laws)
        assert.ok(
          at[PART[g].part].every(x => x > 0.03 && x < 0.97),
          `${w.c}: ${PART[g].part}`,
        );
  }
  assert.ok(bare < 5, `${bare} without places`);
});
test('made bigger, every law of a whole animal still answers, and the first limit is the lowest one', () => {
  const chain = {
    see: eyeChain,
    hear: earChain,
    smell: smellChain,
    sleep: sleepChain,
    beat: beatChain,
    breath: breathChain,
    dive: diveChain,
    burn: burnChain,
    bird: birdChain,
    walk: walkChain,
    animal: boneChain,
  };
  assert.deepEqual(Object.keys(chain), Object.keys(PART));
  const past = [];
  for (const w of WH) {
    const C = Object.fromEntries(w.laws.map(g => [g, chain[g](w.by[g])])),
      end = firstEnd(C);
    for (const [g, c] of Object.entries(C)) {
      const p = Object.fromEntries(c.k.map(k => [k.id, k.s])),
        // the number that is told, and the drawing beside it
        i = c.d.findIndex(d => d[0] === PART[g].tell),
        j = PART[g].draw ? c.d.findIndex(d => d[0] === PART[g].draw) : i;
      assert.ok(i >= 0 && j >= 0, `${g}: no such step`);
      for (const z of [1, 2, 20]) {
        const q = grown(p, c.kd, z);
        assert.ok(c.f(q).every(Number.isFinite), `${g}/${w.id} at ${z}`);
        assert.doesNotMatch(plate(PART[g].law, c, q, j) + c.d[i][2](c.f(q)[i], q), /NaN|undefined|Infinity/, `${g}/${w.id} at ${z}`);
      }
      // at its limit a copy has just reached it: bone and strength, wing and weight, fire and skin
      if (PART[g].ends) assert.ok(end.z <= c.f(p)[c.d.findIndex(d => d[0] === 'grown')], `${g}/${w.id}`);
    }
    if (!w.laws.some(g => PART[g].ends)) assert.equal(end, null);
    // the ones past a limit as they live: birds that do not fly, and hummingbirds that our guess of the skin would cook
    else if (end.z < 1) (past.push(w.c), assert.ok(end.past, w.c));
  }
  assert.equal(past.length, 23);
  for (const c of past)
    assert.match(c, /Rhea|Cassowary|Penguin|Kiwi|Ostrich|Emu|Streamertail|Hummingbird|Emerald|Sapphire|Woodstar|Racket-tail|Jacobin/);
});
// what sets a family apart
test('every beast that walks has the marks of its family, and no mark is kept for a family that is not here', () => {
  const all = [WH, BU, HB, BR, DV, SL, EY, EA, NO, WA].flat().map(s => s.s || s),
    names = new Set(all.filter(s => s.fam && !s.bird).flatMap(s => [s.n, s.n.replace(' ', '_'), s.n.split(' ')[0], s.fam, s.ord]));
  // the few that are like nothing else have a drawing of their own already
  const own = /^(Pilosa|Cingulata|Pholidota|Monotremata|Tubulidentata)$/;
  for (const s of all) {
    if (!s.fam || s.bird) continue;
    const f = seen(s, s.M);
    if (f.k !== 'walk' || /^(Squamata|Testudines|Crocodylia)$/.test(s.ord)) continue;
    const Y = f.s.Y;
    assert.ok(Y.every(Number.isFinite), s.n);
    assert.ok(own.test(s.ord) || Y[0] > 0, `${s.n} (${s.fam}, ${s.ord}) has no marks`);
  }
  for (const [n, m] of Object.entries(MARKS)) assert.ok(m.length === 4 && EYE[m[0]] && m[1] < 7 && m[2] < 4 && m[3] < 5, n);
  // the drawing knows every head that the table names
  assert.equal(EYE.length, 1 + Math.max(...Object.values(MARKS).map(m => m[0])));
  assert.match(INKS.walk.src, /own4\.x/);
  const unused = [...Object.keys(MARKS), ...Object.keys(COAT)].filter(n => n && !names.has(n));
  assert.deepEqual(unused, []);
});

test('a walker comes back from the page as it was filmed, and its leg as it was measured', () => {
  const near = (a, b, e, m) => assert.ok(Math.abs(a / b - 1) < e, `${m}: ${a}, not ${b}`),
    read = f =>
      readFileSync(f, 'utf8')
        .trim()
        .split('\n')
        .slice(1)
        .map(l => l.split(',')),
    gm = a => Math.exp(a.reduce((t, x) => t + Math.log(x), 0) / a.length),
    films = read('data/walks.csv'),
    all = read('data/legs.csv').filter(r => r[3]),
    hung = all.filter(r => r[4]);
  assert.equal(films.length - 1, FW.films + FW.bird.films);
  assert.equal(
    FW.films,
    WA.filter(s => !s.bird).reduce((t, s) => t + s.k, -1),
  );
  // each film in itself: both times together are one stride
  for (const r of films) assert.ok(Math.abs((+r[4] + +r[5]) * r[2] - 1) < 0.05, r.join());
  assert.equal(hung.length, FW.legs);
  near(hung.reduce((t, r) => t + (9.80665 * (r[4] / 2 / Math.PI) ** 2) / (r[3] / 100), 0) / hung.length, SHARE, 6e-3, 'share');
  for (const s of WA) {
    const mine = films.filter(r => r[0] === s.n),
      c = walkChain(s),
      p = begin(c),
      v = c.f(p);
    assert.equal(mine.length, s.k, s.n);
    near(gm(mine.map(r => 1 / r[2])), s.T, 6e-3, s.n);
    near(mine.reduce((t, r) => t + +r[3], 0) / mine.length, s.d, 2e-3, s.n);
    near(v[4], s.T, 1e-9, s.n);
    near(v[3], s.T * (1 - s.d), 1e-9, s.n);
    const own = all.filter(r => r[0] === s.n && (r[1] || s.bird));
    if (own.length) (near(gm(own.map(r => (r[3] / 100) * (r[1] ? Math.cbrt(s.M / r[1]) : 1))), s.L, 6e-3, s.n), assert.equal(s.lv, 0));
    else if (s.bird) assert.ok(s.lv === 6 || s.fam === 'Spheniscidae', s.n);
    for (const i of c.d.keys())
      for (const k of c.k)
        for (const z of [k.a, k.b]) {
          const q = { ...p, [k.id]: z },
            u = c.f(q);
          assert.ok(u.every(Number.isFinite), s.id);
          for (const [w, h] of [
            [644, 342],
            [344, 208],
          ])
            assert.doesNotMatch(planOf(c, i)(c, i, u, q, w, h).svg(), /NaN|undefined|Infinity/, `${s.id} ${i} ${k.id}`);
        }
    assert.doesNotMatch(JSON.stringify(walkField(s, { wt: String, legs, time, pace, down })), /undefined|NaN|null/, s.id);
    assert.ok(FILMS(s).every(l => l[1].startsWith('https://')));
    assert.equal(walkLike(s, 4).length, 4);
  }
  assert.equal(WAPICK.length, 12);
  // the power of the leg, by hand
  const m = a => a.reduce((t, x) => t + x, 0) / a.length,
    both = (S, k, F) => {
      const X = S.map(s => Math.log(s[k])),
        Y = S.map(s => Math.log(s.T)),
        sum = (A, B) => A.reduce((t, x, i) => t + (x - m(A)) * (B[i] - m(B)), 0);
      return F(sum(X, Y), sum(X, X), sum(Y, Y));
    },
    power = (xy, xx) => xy / xx,
    tells = (xy, xx, yy) => xy ** 2 / xx / yy,
    beasts = WA.filter(s => !s.bird),
    birds = WA.filter(s => s.bird),
    B = FW.bird;
  near(both(beasts, 'L', power), FW.byleg[0], 0.01, 'power');
  near(both(birds, 'L', power), B.byleg[0], 0.012, 'power of the birds');
  near(
    both(
      birds.filter(s => !s.lv),
      'L',
      power,
    ),
    B.own[1],
    0.012,
    'of their own legs',
  );
  // in birds the leg tells more than twice as much as the weight
  near(both(birds, 'L', tells), B.tells[0], 0.012, 'leg');
  near(both(birds, 'M', tells), B.tells[1], 0.02, 'weight');
  assert.ok(B.tells[0] > 2 * B.tells[1]);
  // what the page says of two of them: as heavy, the leg less than half as long, and two strides for one
  const [pen, emu] = [byWalk['aptenodytes-forsteri'], byWalk['dromaius-novaehollandiae']];
  assert.ok(pen.M > emu.M && pen.L < emu.L / 2 && emu.T / pen.T > 2 && emu.T / pen.T < 2.3);
  // a leg cut up and weighed, and put together again: an emu's
  let [at, turn, pull] = [0, 0, 0];
  for (const [kg, l, c, i] of [
    [2.7, 0.25, 0.33, 0.0166],
    [3, 0.42, 0.29, 0.0306],
    [0.7, 0.41, 0.38, 0.0093],
  ])
    ((turn += kg * (at + c * l) ** 2 + i), (pull += kg * (at + c * l)), (at += l));
  near((turn + 0.3 * at * at) / (pull + 0.3 * at) / at, B.cut[0], 0.01, 'emu');
  near((B.cut[0] + B.cut[1]) / 2, B.share, 0.011, 'share of the birds');
  near(usual(4) / usual(1), 2, 1e-9, 'line');
  near(loose(1), Math.PI * Math.sqrt(0.48 / 9.80665), 1e-9, 'swing');
});
test('a foot that carries does not slip, and each animal steps in its own time', () => {
  for (const d of [0.5, 0.57, 0.66, 0.75, 0.9]) {
    // on the ground it goes back as evenly as the ground does, and stays down
    for (let u = 0; u < d - 0.01; u += 0.01) {
      const [a, b] = [foot(u, d), foot(u + 0.005, d)];
      assert.ok(Math.abs((b[0] - a[0]) / 0.005 - 2 / d) < 1e-6);
      assert.equal(a[1], 0);
    }
    // it leaves and lands without a jump, and is in the air for the rest
    for (const u of [0, d]) assert.ok(Math.hypot(...foot(u - 1e-7, d).map((x, i) => x - foot(u + 1e-7, d)[i])) < 1e-4, `${d} ${u}`);
    for (let u = d + 0.01; u < 0.995; u += 0.01) assert.ok(foot(u, d)[1] > 0 && foot(u, d)[1] <= LIFT);
  }
  for (const s of WA) assert.equal(gaitOf(s, s.M).T, s.T);
  // one that nobody filmed: by its weight, and eight times the weight, √2 times as long
  const mouse = { n: 'Mus musculus', ord: 'Rodentia', M: 0.02 };
  assert.ok(Math.abs(gaitOf(mouse, 0.16).T / gaitOf(mouse, 0.02).T - Math.SQRT2) < 1e-9);
  // the one mouse that was filmed elsewhere took 0.3 s ≈
  assert.ok(Math.abs(gaitOf(mouse, 0.02).T - 0.3) < 0.08);
});

test('a bird walks only if its family was seen to, each foot half a stride after the other, and none sinks into the ground', () => {
  const on = (s, M = s.M) => look({ bird: s }, M);
  for (const n of FW.bird.fams)
    assert.ok(
      WA.some(s => s.bird && s.fam === n),
      n,
    );
  for (const s of BD) {
    const g = on(s).gait;
    assert.equal(!!g, FW.bird.fams.includes(s.fam), s.n);
    if (!g) continue;
    assert.ok(g.T > 0.2 && g.T < 2.5 && g.lag === 0.5 && g.leg > 0.2, `${s.n} ${g.T}`);
    // eight times the weight, √2 times as long
    assert.ok(Math.abs(on(s, 8 * s.M).gait.T / g.T - Math.SQRT2) < 1e-9, s.n);
  }
  assert.equal(on(byBird['passer-domesticus']).gait, undefined);
  for (const s of BD) {
    const { P, Q } = on(s).s;
    assert.ok(-standsAt(P[0], P[1], Q[0]) > P[0] * Math.hypot(2 * Math.sin(P[1]), Math.cos(P[1])), s.n);
  }
});

test('the README counts the mammals that are drawn on legs, their families and their coats as they are', () => {
  const on = new Map(
    [BU, HB, LU, DV, SL, EY, EA, NO, WA]
      .flat()
      .filter(s => s.g === 'mammal' && s.M && look(s.kin || s, s.M).k === 'walk')
      .map(s => [s.n, s]),
  );
  const a = [...on.values()],
    t = readFileSync('README.md', 'utf8');
  assert.ok(t.includes(`${a.length} kinds of mammal in ${new Set(a.map(s => s.fam)).size} families are drawn`), `${a.length}`);
  assert.ok(t.includes(`${a.filter(s => COAT[s.n] || COAT[s.n.split(' ')[0]]).length} of them also have their coat`));
  // and what it says of the walkers
  const [n, p, lo, hi] = FW.own;
  assert.equal(n, WA.filter(s => !s.bird && !s.lv).length);
  assert.ok(t.includes(`the ${n} kinds whose own leg was measured give only ${p}, between ${lo} and ${hi}`));
  assert.ok(t.includes(`for ${WA.filter(s => s.lv > 2).length} of the ${WA.length} the length of the leg`));
  const B = FW.bird;
  assert.ok(t.includes(`in birds as leg^${B.byleg[0]}, between ${B.byleg[1].toFixed(2)} and ${B.byleg[2]}`));
  assert.ok(t.includes(`${WA.length} timed as they walk`) && t.includes(`${WH.length} kinds were measured for two laws or more`));
  const q = WA.filter(s => !s.bird).map(s => s.q);
  assert.ok(Math.abs(Math.min(...q) - FW.ends[0]) < 6e-3 && Math.abs(Math.max(...q) - FW.ends[1]) < 1.1e-2);
});
