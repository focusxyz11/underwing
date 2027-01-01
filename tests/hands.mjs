// The page, used by hand in a real browser: npm run build && npm run hands
import { browser } from '../tools/browser.mjs';
import { shark, fish, forewing } from '../src/shape.js';
const { q, at, errors, close } = await browser(1100, 700);
let bad = 0;
const ok = (n, c, x = '') => (c || bad++, console.log(c ? 'ok   ' : 'FAIL ', n, x)),
  T = s => q.innerText(s),
  J = (f, a) => q.evaluate(f, a),
  W = ms => q.waitForTimeout(ms);
const go = async (h, ms = 1800) => (await J(h => void (location.hash = h), h), await W(ms));
await q.goto(at);
await W(1500);
// a pen that does not draw leaves an empty sheet and says nothing, so each one is tried
const broken = await J(() => __b.broken());
ok('every pen draws', !broken.length, broken.join(' | '));
// the cover: where to begin, and a name under every drawing, with room for both on a computer and on a phone
const cover = () =>
  J(() => {
    const ph = innerWidth < 820,
      r = e => e.getBoundingClientRect(),
      A = [...document.querySelectorAll('.br[data-b]')],
      paper = r(document.querySelector('#ink')),
      bad = A.filter((a, i) => {
        const b = r(a.querySelector('.nm')),
          m = r(a.querySelector('.pc'));
        return (
          !b.width ||
          b.left < 0 ||
          b.right > paper.right + 1 ||
          b.bottom > paper.bottom + 1 ||
          m.width < 34 ||
          b.top < m.top + m.height * 0.8 ||
          // no name lies on another
          A.some(
            (o, j) =>
              j > i &&
              (o => o.left < b.right - 4 && o.right > b.left + 4 && o.top < b.bottom - 4 && o.bottom > b.top + 4)(
                r(o.querySelector('.nm')),
              ),
          )
        );
      }).map(a => a.innerText),
      s = r(document.querySelector('.start')),
      p = r(document.querySelector('.tol'));
    return {
      n: A.length,
      bad,
      start: s.height > 0 && s.bottom <= p.top + 1,
      im: Math.round(r(A[0].querySelector('.pc')).width),
      drawn: A.every(a => a.querySelector('.pc').firstChild),
      last: ph || r([...document.querySelectorAll('.bk-r li')].pop()).bottom <= innerHeight,
      list: Math.round(r(document.querySelector('.bk-r ol')).top - r(document.querySelector('.bk-r .bj')).bottom),
    };
  });
for (const [width, height] of [
  [1440, 900],
  [1100, 700],
  [390, 844],
  [390, 664],
]) {
  await q.setViewportSize({ width, height });
  await W(900);
  const c = await cover();
  ok(
    `the cover says where to begin and names its drawings at ${width} by ${height}`,
    c.n === 17 && c.drawn && !c.bad.length && c.start && c.last && c.list >= 0,
    JSON.stringify(c),
  );
}
await q.setViewportSize({ width: 1100, height: 700 });
await W(600);
// the tree: a law lights its branches and shows the trick in each; a branch lights its laws, and they name its lives
await q.hover('li[data-l="hairs"] a');
await W(900);
ok(
  'a law lights the branches that use it, and a thread runs to each',
  await J(() => {
    const lit = [...document.querySelectorAll('.br.lit')].map(b => b.dataset.b).sort();
    return (
      lit.join() === 'insects,reptiles,spiders' &&
      document.querySelectorAll('#ink .ths path').length === 3 &&
      document.querySelector('.br[data-b="reptiles"] .nm').innerText === 'Gecko'
    );
  }),
);
await q.click('.br[data-b="insects"] .nm');
await W(500);
await q.hover('li[data-g="light"] h3 a');
await W(100);
await q.hover('li[data-l="jump"] .who a');
await W(500);
ok(
  'a branch keeps its laws lit on the way to them',
  await J(
    () =>
      document.querySelector('.br[data-b="insects"]').classList.contains('lit') &&
      document.querySelectorAll('.bk-r li[data-l].lit').length > 6,
  ),
);
await q.click('li[data-l="jump"] .who a');
await W(1500);
ok('from a branch, through a law, to a life', /#life\/jumpers\//.test(q.url()), q.url());
await go('');
await q.click('.start a');
await W(2500);
ok('it begins with the gecko', (await T('.sp.l h1')) === 'Gecko');
await go('credits');
ok(
  'the book says whose work it is',
  (await T('.crd h1')) === 'Whose work this is' &&
    (await J(() => document.querySelectorAll('.crd li').length)) >= 16 &&
    /GPL/.test(await T('.crn')),
);
await go('');
await q.click('li[data-l="damp"] a');
await W(900);
ok('a law opens', (await T('.lw-l h1')) === 'Bend with damp');
// the questions: one lights every branch that any of its laws reaches, and its page pairs a drawing with a life
await go('');
await q.hover('li[data-g="hold"] h3 a');
await W(900);
ok(
  'a question lights the branches of all its laws, and its drawing is there',
  await J(
    () =>
      document.querySelectorAll('.br.lit').length > 6 &&
      document.querySelectorAll('li[data-g="hold"] li.lit').length === 4 &&
      document.querySelectorAll('li[data-g="move"] li.lit').length === 0 &&
      [...document.querySelectorAll('.dr svg')].length === document.querySelectorAll('.ask').length,
  ),
);
await q.hover('li[data-l="dry"] a');
await W(300);
ok(
  'the drawing beside a question is that of the law that is touched',
  (await J(() => document.querySelector('li[data-g="hold"] .dr').dataset.l)) === 'dry',
);
await q.click('li[data-g="live"] h3 a');
await W(1500);
const pairs = () =>
  J(() => {
    const [A, B] = ['#ink', '#blue'].map(s => [...document.querySelectorAll(s + ' .qt')]),
      top = e => e.querySelector('.qp').getBoundingClientRect();
    return {
      h: document.querySelector('.ask h1').innerText,
      n: [A.length, B.length],
      level: A.every((a, i) => Math.abs(top(a).top - top(B[i]).top) < 2 && a.dataset.l === B[i].dataset.l),
      in: [...A, ...B].every(e => e.getBoundingClientRect().bottom <= innerHeight + 1),
      drawn: B.every(e => e.querySelectorAll('svg path').length > 2 && !e.querySelector('svg text')),
    };
  });
let two = await pairs();
ok(
  'a question opens: a life on paper for each drawing on blueprint, side by side',
  two.h === 'How does it keep going?' && two.n[0] === 7 && two.n[1] === 7 && two.level && two.in && two.drawn,
  JSON.stringify(two),
);
await q.click('#blue .qt[data-l="sleep"]');
await W(1500);
ok('and from its drawing to the law, which says where it stands', /How does it keep going\?/.test(await T('.crumb')), await T('.crumb'));
// a phone: paper above, blueprint beneath, and a fold that can be pulled
await q.setViewportSize({ width: 390, height: 664 });
await go('life/suckers/octopus', 3000);
const box = s => J(s => (r => [r.left, r.top, r.right, r.bottom].map(Math.round))(document.querySelector(s).getBoundingClientRect()), s),
  // where the fold is, once it has come to rest
  fold = async () => {
    for (let was = -1, y; ; was = y)
      if ((y = (await box('#ink'))[3]) === was) return y;
      else await W(300);
  };
await fold();
ok(
  'a life opens on a phone',
  (await T('.sp.l h1')) === 'Octopus' && (await box('.sp.r .stage'))[3] < 664,
  String(await box('.sp.r .stage')),
);
ok('both sheets meet at the fold', (await fold()) === (await box('#blue'))[1] && (await fold()) < 300, String(await fold()));
ok(
  'the drawing fills the phone, and nothing sticks out at its side',
  await J(
    () => document.querySelector('#blue').scrollWidth <= 390 && document.querySelector('.sp.r .wd').getBoundingClientRect().width > 340,
  ),
);
{
  const k = await box('#seam'),
    y = (k[1] + k[3]) / 2,
    pull = async to => {
      const c = await box('#seam');
      await q.mouse.move((c[0] + c[2]) / 2, (c[1] + c[3]) / 2);
      await q.mouse.down();
      await q.mouse.move((c[0] + c[2]) / 2, to, { steps: 4 });
      await q.mouse.up();
      await W(1500);
    };
  await pull(600);
  ok(
    'the fold is pulled down: all paper, and it scrolls',
    (await fold()) === 664 && (await J(() => document.querySelector('#ink').scrollHeight)) > 664,
  );
  await pull(y);
  ok('and it comes back', Math.abs((await fold()) - y) < 12, String(await fold()));
}
await J(() => __b.spread.go(5));
await W(900);
ok(
  'the chosen step stays in view',
  await J(() => (r => r.left >= 0 && r.right <= 391)(document.querySelector('.sp .st [aria-pressed="true"]').getBoundingClientRect())),
);
await q.locator('.sp.r > .hs input').first().fill('900');
await W(300);
ok('a handle can be pulled, and put back with the thumb', await q.isVisible('.back'));
await q.locator('.back').click();
await W(200);
ok('it is put back', !(await q.isVisible('.back')));
await q.locator('.sp.r header .eq').click();
await W(1200);
ok(
  'its law opens where one can read it',
  (await T('.sp .opn')).includes('Proved by Lean') && (await box('.sp .opn'))[1] < 500,
  String(await box('.sp .opn')),
);
await q.keyboard.press('Escape');
await W(200);
ok('escape closes the law first', (await q.isVisible('.sp .pf')) && (await J(() => location.hash)).includes('octopus'));
await go('join/hairs/gecko>load.4>tubes/deer', 2500);
ok(
  'what passes lies on the fold itself',
  Math.abs(((await box('#blue .pass'))[1] + (await box('#blue .pass'))[3]) / 2 - (await fold())) < 3 && !(await q.isVisible('#ink .pass')),
);
await go('made/shelf', 2500);
await J(() => __b.fold(1));
await W(1500);
await q.locator('.tk button').first().click();
await W(400);
ok('a thing takes a living trick on a phone too', /My pine shelf/.test(await J(() => document.querySelector('#mn').value)));
await q.locator('.back').click();
await J(() => (__b.spread.go(1), __b.spread.set('tk', 0.9)));
const thick = await T('.sp.r h1');
await q.setViewportSize({ width: 740, height: 360 });
await W(1500);
ok('turned on its side, it keeps what was pulled', (await T('.sp.r h1')) === thick && !thick.includes('1,030'), thick);
ok(
  'a phone on its side: the sheets lie next to each other',
  (await box('#ink'))[2] === (await box('#blue'))[0] && (await box('#blue'))[0] < 400,
);
await q.locator('.back').click();
await W(300);
await q.setViewportSize({ width: 1100, height: 700 });
await go('life/suckers/octopus', 2500);
// the page turns and the window changes its size in the same moment
await go('life/hairs/gecko', 2000);
const other = await J(() => {
  const own = Object.getOwnPropertyDescriptor(window, 'innerHeight');
  __b.spread.set(__b.spread.C.k[0].id, 1);
  Object.defineProperty(window, 'innerHeight', { value: innerHeight - 40, configurable: true });
  location.hash = 'life/suckers/octopus';
  dispatchEvent(new Event('resize'));
  Object.defineProperty(window, 'innerHeight', own);
  const { C, p } = __b.spread;
  return [C.k.map(k => k.id).join() === Object.keys(p).join(), C.k.every(k => p[k.id] === k.s)];
});
ok('a page that opens while the window changes has its own numbers', other.every(Boolean), String(other));
await W(1500);
ok(
  'it can be reported, with its address',
  (await q.getAttribute('.sp .src a[href*="issues/new"]', 'href')).includes('where=%23life%2Fsuckers%2Foctopus'),
);
await q.keyboard.press('ArrowDown');
await W(300);
ok('the arrows go from step to step', (await J(() => __b.spread.step)) > 0);
await J(() => document.querySelectorAll('.sp .ft a')[1].click());
await W(3000);
ok('it hands on to another life', await J(() => !!__b.view().join), await T('.sp.l h1'));
await q.setViewportSize({ width: 1100, height: 700 });
await W(600);
await go('bigger', 3000);
ok('one question opens for all of them', (await T('.lw-l h1')) === 'What happens when it gets bigger?');
const size = () => T('#zb + output'),
  m = await J(() => __b.trio.at[2]);
await q.mouse.move(m[0], m[1]);
await q.mouse.down();
await q.mouse.move(m[0] + 110, m[1] - 10, { steps: 4 });
await q.mouse.up();
await W(700);
const was0 = await size();
ok('one is pulled and all four grow', /times bigger/.test(await size()) && (await J(() => __b.trio.z)) > 2, await size());
ok('to the right, it grows as a plain copy', (await J(() => __b.trio.c.join())) === '1,1,1,1');
const m2 = await J(() => __b.trio.at[2]);
await q.mouse.move(m2[0], m2[1]);
await q.mouse.down();
await q.mouse.move(m2[0], m2[1] + 60, { steps: 4 });
await q.mouse.up();
await W(700);
ok('pulled down, it changes its shape', /wider/.test(await T('#ink .life3[data-j="2"] i')), await T('#ink .life3[data-j="2"] i'));
ok('and it does not grow', (await size()) === was0, await size());
await q.locator('#zb').fill('700');
await q.locator('#zc').fill('1000');
await W(500);
ok(
  'as real ones do, none ends at the line',
  (await J(() => document.querySelectorAll('#ink .life3.ov').length)) === 0 && /straight/.test(await T('#ink .life3[data-j="1"] i')),
);
await q.locator('#zc').fill('0');
await q.locator('#zb').fill('1000');
await W(900);
ok('every copy ends at the line', (await J(() => document.querySelectorAll('#ink .life3.ov').length)) === 4);
ok(
  'the mouse is too hot, and more heat leaves its skin',
  /too hot/.test(await T('#ink .life3[data-j="3"] i')) &&
    (await J(() => {
      const long = () => document.querySelector('#ink .ht').getTotalLength(),
        a = long();
      __b.grow(1);
      const b = long();
      __b.grow(1e9);
      return a > 3 * b;
    })),
);
const dot = await J(() => {
  const p = __b.cloud.px,
    i = [...Array(195).keys()].map(k => k + 11400).sort((a, b) => p[a * 2] - p[b * 2])[3];
  return [__b.cloud.px[i * 2], __b.cloud.px[i * 2 + 1]];
});
const was = await T('#ink .life3[data-j="1"] b');
await J(() => __b.grow(1));
await q.mouse.click(dot[0], dot[1]);
await W(500);
ok('another life can be chosen', (await T('#ink .life3[data-j="1"] b')) !== was, await T('#ink .life3[data-j="1"] b'));
await go('bigger/made', 2500);
ok('things we build stand in the same picture', (await T('#ink .life3[data-j="1"] b')) === 'Pine table');
await q.locator('.ways button[data-w="more legs"]').click();
await W(900);
ok('another way out can be chosen', /legs/.test(await T('#ink .life3[data-j="1"] i')), await T('#ink .life3[data-j="1"] i'));
const sq = await J(() => (a => [a.x, a.y])(__b.cloud.things.find(t => t.t.id === 'shelf')));
await q.mouse.click(sq[0], sq[1]);
await W(500);
ok('a square can be touched', (await T('#ink .life3[data-j="1"] b')) === 'Pine shelf');
await q.locator('#blue .ways a').nth(1).click();
await W(2500);
ok(
  'a thing we build fills both sheets',
  (await T('.sp.l h1')) === 'Pine shelf' && (await T('.sp.r h1')).includes('1.9 mm'),
  await T('.sp.r h1'),
);
await q.locator('.tk button').first().click();
await W(400);
ok(
  'it takes a living trick, and is drawn over how it was',
  /Deep ribs/.test(await T('.tk [aria-pressed="true"]')) &&
    (await T('.sp.r h1')).includes('0.19 mm') &&
    (await q.locator('.sp.r .wd .gh').count()) > 0,
  await T('.sp.r h1'),
);
await q.locator('.tk button').first().click();
await W(400);
ok('and gives it back', (await T('.sp.r h1')).includes('1.9 mm') && (await T('.sp.l h1')) === 'Pine shelf');
await q.locator('.sp .hs .ty').first().click();
await q.keyboard.type('1.5 m');
await q.keyboard.press('Enter');
await W(700);
ok(
  'a size is typed, and it is yours',
  (await J(() => document.querySelector('#mn').value)) === 'My pine shelf' && /1.5 m/.test(await T('.sp .hs .ty')),
);
ok(
  'too weak, it says so, and says what would hold it',
  /too weak/.test(await T('.low h3')) && /sags too far/.test(await T('.sp.r header p .no')),
);
await q.locator('#mn').fill('Cat shelf');
// a slow machine writes the address a little later
await q.waitForFunction(() => /Cat/.test(location.hash), null, { timeout: 20000 }).catch(() => {});
ok('its address holds it', /shelf~Cat%20shelf~Lg%3D1.5/.test(await J(() => location.hash)), await J(() => location.hash));
await q.locator('#ma').click();
await W(2500);
ok('it stands among the others', (await T('#ink .life3[data-j="1"] b')) === 'Cat shelf');
ok(
  'too weak, it stands above the line',
  (await J(() => __b.trio.at[1][1] < __b.trio.sy(1))) && /sags/.test(await T('#ink .life3[data-j="1"] i')),
);
await q.locator('#zc').fill('1000');
await W(500);
ok('changed in shape, it holds', await J(() => __b.trio.at[1][1] > __b.trio.sy(1)), await T('#ink .life3[data-j="1"] i'));
await q.reload();
await W(2500);
await go('made', 1500);
ok('it is kept', (await T('.mts .my b')) === 'Cat shelf');
await q.locator('.mts .my').click();
await W(2000);
await q.locator('.back').click();
await W(500);
ok('put back, it is gone', (await T('.sp.l h1')) === 'Pine shelf' && (await J(() => localStorage.getItem('underwing.mine'))) === '[]');
await go('proofs', 700);
ok('what is proved is four pictures', (await q.locator('.pv4 figure').count()) === 4 && (await q.locator('.pv4 .hit').count()) > 150);
await J(() => document.querySelector('.pv4 [data-e="2"]').dispatchEvent(new MouseEvent('click', { bubbles: true })));
await W(300);
ok('a slope says who shares it', (await T('.pvl h1')) === 'Twice as much in, 4 times out.' && (await q.locator('.pvl li').count()) > 5);
await q.click('#cd');
ok('what Lean reads can be seen', (await T('.pvl code')).includes('theorem'));
await go('life/movers/cone', 2500);
ok('a pine cone fills both sheets', (await T('.sp.l h1')) === 'Pine cone' && (await T('.sp.r h1')).includes('6.6 mm'), await T('.sp.r h1'));
await q.locator('.sp .st button[data-i]').nth(3).click();
await W(300);
ok(
  'one step is chosen on both sheets',
  (await q.getAttribute('.sp .lad [data-i="3"]', 'aria-pressed')) === 'true' && (await T('.sp.r h1')).includes('54°'),
);
{
  const g = await q.locator('.sp .pull').first().boundingBox();
  await q.mouse.move(g.x + g.width / 2, g.y + g.height / 2);
  await q.mouse.down();
  await q.mouse.move(g.x + 60, g.y + 10, { steps: 3 });
  await q.mouse.up();
  await W(400);
  ok('a size on the drawing can be pulled', !(await T('.sp.r h1')).includes('54°'), await T('.sp.r h1'));
}
await q.click('.back');
await W(200);
ok('the drawing goes back', (await T('.sp.r h1')).includes('54°'));
await J(() => (__b.spread.set('h', 0.95), __b.spread.go(5)));
ok('a cone too damp never opens', (await T('.sp.r h1')).includes('never'), await T('.sp.r h1'));
await go('life/hairs/gecko', 2000);
ok(
  'a measured number stands beside the calculated one',
  (await (async () => (await J(() => __b.spread.go(4)), T('.sp.r header p')))()).includes('Measured 20.1 N'),
);
await q.locator('.sp .pf a').first().click();
await W(300);
ok(
  'its law opens, with today’s sum and the proof',
  (await T('.sp .opn #ln')).includes('=') && (await T('.sp .opn pre')).includes('theorem'),
);
await q.click('.sp .opn #cl');
await go('join/hairs/gecko>load.4>tubes/deer', 2500);
const pill = () => q.locator('#blue .pass').innerText();
ok(
  'two lives joined: one on each sheet',
  /Gecko gives a pull/.test(await T('.sp.l header p')) && (await T('.sp.r header p')).includes('On its own: 169 g'),
);
ok('what passes lies across the fold', (await pill()) === '19.0 N' && (await q.locator('#ink .pass').innerText()) === '19.0 N');
const wide = await T('.sp.r h1');
await q.locator('.sp.l > .hs input').first().fill('800');
await W(300);
ok(
  'a handle of the one moves the other',
  (await pill()) !== '19.0 N' && (await T('.sp.r h1')) !== wide,
  `${wide} to ${await T('.sp.r h1')}`,
);
await q.click('.back');
await q.locator('.wire .jh input').first().fill('700');
await W(300);
ok('so does the handle between them', (await pill()) === '19.0 N' && (await T('.sp.r h1')) !== wide);
await q.locator('.wire .lw').click();
await W(200);
ok(
  'the law between them opens, with whether the values fit',
  /Do the values fit/.test(await T('.sp .opn')) && (await T('.sp .opn pre')).includes('theorem'),
);
await go('tree/pinus-sylvestris', 2000);
await J(() => __b.spread.go(3));
ok('a tree stands among all that were measured', (await q.locator('.sp .wd .ob').first().getAttribute('d')).split('M').length > 200);
await q.locator('.sp .big').fill('300');
await W(300);
ok('a tree made bigger falls, and the page says why', /buckles/.test(await T('.sp.r header p .no')), await T('.sp.r header p'));
await q.click('.back');
await W(200);
ok('it is life size again', (await T('.sp .ft b')) === 'life size');
for (const [law, word, name] of [
  ['stand', 'Scots pine', 'Scots pine'],
  ['carry', 'rex', 'Tyrannosaurus rex'],
  ['fly', 'peregrine', 'Peregrine Falcon'],
]) {
  await go('law/' + law, 2500);
  await q.fill('#fd', word);
  await W(400);
  await q.keyboard.press('Enter');
  await W(1800);
  ok('it can be found: ' + word, (await T('.sp.l h1')) === name);
}
// fire, heart and breath in one body: pulled sixteen times heavier, both pumps take twice as long and nothing else moves
await go('bigger', 2000);
await q.click('.sw a[href="#law/one"]');
await W(2500);
ok('one body opens beside the question of size', (await T('.lw-l h1')) === 'One body');
await go('one/homo-sapiens', 2500);
const pumps = () => J(() => [...document.querySelectorAll('.sp .wd .step')].map(e => parseFloat(e.style.getPropertyValue('--t')))),
  steps = () => J(() => [...document.querySelectorAll('.sp.r .wd .step')].map(e => e.getAttribute('d')).join('|')),
  [t0, d0] = [await pumps(), await steps()];
await q.keyboard.press('Tab');
await J(() => __b.spread.set('M', 0.5 + Math.log(16) / Math.log(1e8)));
await W(400);
const t1 = await pumps();
ok(
  'a body 16 times heavier breathes and beats exactly half as fast',
  t0.length === 2 && t1.every((x, i) => Math.abs(x / t0[i] - 2) < 0.02),
  `${t0} to ${t1}`,
);
ok('and its pipes stay as wide', (await steps()) === d0);
// a seal holds its breath: its page opens on the store running dry, and half the fire lasts twice as long
await go('law/dive', 2500);
await q.fill('#fd', 'weddell');
await W(400);
await q.keyboard.press('Enter');
await W(1800);
const wd = () => J(() => document.querySelector('.sp.r .wd')?.textContent);
const lasts = async () => parseFloat((await T('.sp.r h1')).match(/([\d.]+) min/)?.[1]);
ok(
  'a diver can be found, and its breath lasts twenty minutes',
  (await T('.sp.l h1')) === 'Weddell Seal' && (await lasts()) === 20,
  await T('.sp.r h1'),
);
ok('and its longest dive is drawn over it', /its longest dive: 96 minutes/.test(await wd()), await wd());
await J(() => {
  const k = __b.spread.C.k.find(k => k.id === 'w');
  __b.spread.set('w', Math.log(k.s / 2 / k.a) / Math.log(k.b / k.a));
});
await W(400);
ok('half the fire lasts twice as long', Math.abs((await lasts()) / 2 / 20.35 - 1) < 0.03, await T('.sp.r h1'));
// a night: found by its name, and with twice the need it grows, but not to twice as long
await go('law/sleep', 2500);
await q.fill('#fd', 'lion');
await W(400);
await q.keyboard.press('Enter');
await W(1800);
const night = async () => parseFloat((await T('.sp.r h1')).match(/([\d.]+) hours/)?.[1]);
ok('a sleeper can be found, and its day is drawn', (await T('.sp.l h1')) === 'Lion' && (await night()) === 13.5, await T('.sp.r h1'));
await J(() => {
  const k = __b.spread.C.k.find(k => k.id === 'k');
  __b.spread.set('k', Math.log((2 * k.s) / k.a) / Math.log(k.b / k.a));
});
await W(400);
ok('twice the need is a longer night, but never the whole day', (await night()) > 16.5 && (await night()) < 18, await T('.sp.r h1'));
// an eye: the moth on paper is in dots, a cat has fewer of them than we do, and from half as far it sees stripes half as wide
await go('law/see', 2500);
await q.fill('#fd', 'cat');
await W(400);
ok('an eye can be found', /Cat/.test(await T('.hv')), await T('.hv'));
await go('see/felis-catus', 2500);
const stripe = async () => parseFloat((await T('.sp.r h1')).match(/([\d.]+) mm/)?.[1]),
  // how much of the picture is ink at full strength: lines have grey edges, dots hardly any
  solid = () =>
    J(() => {
      const c = document.querySelector('.sp.l .stage canvas'),
        d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      let a = 0,
        b = 0;
      for (let i = 3; i < d.length; i += 4) ((a += d[i] > 250), (b += d[i] > 5));
      return a / b;
    });
const s0 = await stripe(),
  dotted = await solid();
await J(() => __b.spread.put('x', 0.02));
await W(700);
ok('the moth is in dots from afar, and whole from near by', dotted > (await solid()) * 1.15, dotted);
await J(() => __b.spread.put('x', 1));
await W(400);
ok('from half as far, the finest stripe is half as wide', Math.abs((await stripe()) / s0 - 0.5) < 0.03, await T('.sp.r h1'));
await go('see/apis-mellifera', 2000);
await J(() => __b.spread.put('D', 3));
await W(400);
ok(
  'lenses too small for light see less, not more',
  parseFloat((await T('.sp.r .st li:nth-child(4)')).match(/0\.\d+/)) < 0.3,
  await T('.sp.r .st'),
);
// an ear: a mouse is found; with half the head, twice the tone is needed for as many waves; under water the sound is sooner there
// one animal whole: a part on paper is its law on blueprint, and one pull makes all of it bigger
await go('hear/felis-catus', 2500);
await q.click('.sp .all a');
await W(1500);
ok(
  'from one law to the whole animal',
  (await T('.bk-l h1')) === 'Cat' && (await J(() => document.querySelectorAll('.qt[data-g]').length)) === 6,
);
const partsLie = () =>
  J(() => {
    const c = document.querySelector('canvas.big'),
      x = c.getContext('2d');
    return [...document.querySelectorAll('.prt')].every(e => {
      const r = c.width * 0.02,
        d = x.getImageData(
          (parseFloat(e.style.left) / 100) * c.width - r,
          (parseFloat(e.style.top) / 100) * c.height - r,
          2 * r,
          2 * r,
        ).data;
      return d.some((v, i) => i % 4 === 3 && v > 60);
    });
  });
ok('every part of it lies on its ink', await partsLie());
ok(
  'its eye is dark, and lies where the page says',
  await J(() => {
    const c = document.querySelector('canvas.big'),
      e = document.querySelector('.prt[data-g="see"]'),
      r = c.width * 0.004,
      d = c
        .getContext('2d')
        .getImageData((parseFloat(e.style.left) / 100) * c.width - r, (parseFloat(e.style.top) / 100) * c.height - r, 2 * r, 2 * r).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 4) n += d[i] / 255;
    return n / (d.length / 4) > 0.7;
  }),
);
await q.hover('.prt[data-g="beat"] span');
ok('a part answers on the blueprint', await J(() => document.querySelector('.qt.on')?.dataset.g === 'beat'));
const heart = () => T('.qt[data-g="beat"] b'),
  h0 = await heart();
await q.fill('.zz input', '500');
await W(300);
ok(
  'a bigger copy has a slower heart',
  parseFloat(await heart()) < parseFloat(h0) && !(await J(() => document.querySelector('canvas.wee').hidden)),
);
await q.fill('#wf', 'burrowing owl');
await q.keyboard.press('Enter');
await W(1500);
await q.fill('.zz input', '900');
await W(300);
ok('an owl made too big says so', /Too big/.test(await T('.fail')) && (await J(() => document.querySelectorAll('.qt.bad').length)) === 1);
await go('law/hear', 2500);
await q.fill('#fd', 'house mouse');
await W(400);
ok('an ear can be found', /House Mouse/.test(await T('.hv')), await T('.hv'));
await go('hear/felis-catus', 2500);
const fit = async () => parseFloat((await T('.sp.r .st li:last-child')).match(/([\d.]+) wave/)?.[1]),
  w0 = await fit(),
  lines = () => J(() => document.querySelector('.sp.r .stage svg').innerHTML.length);
await J(() => __b.spread.put('d', __b.spread.C.k[0].s / 2));
await W(400);
ok('round half the head fit half as many waves', Math.abs((await fit()) / w0 - 0.5) < 0.03, await fit());
await J(() => __b.spread.put('f', __b.spread.C.k[2].s * 2));
await W(400);
ok('and with twice the tone as many as before', (await fit()) === w0, await fit());
const l0 = await lines();
await J(() => __b.spread.put('f', __b.spread.C.k[2].s / 12));
await W(400);
ok('the waves round the head are drawn anew', l0 > 1.5 * (await lines()), l0);
// a nose: found by name; a hundred times finer smells the drop ten times as far; four times the wind, half as far; and a dog is asked whole
await go('law/smell', 2500);
await q.fill('#fd', 'dog');
await W(400);
ok('a nose can be found', /Dog/.test(await T('.hv')), await T('.hv'));
await go('smell/canis-familiaris', 2500);
const metres = async () => {
    const [, x, u] = (await T('.sp.r .st li:nth-child(4) b')).match(/([\d.]+) (km|m|cm)/);
    return x * { km: 1e3, m: 1, cm: 0.01 }[u];
  },
  m0 = await metres();
await J(() => __b.spread.put('K', __b.spread.C.k[0].s / 100));
await W(400);
ok('a nose a hundred times finer smells it ten times as far', Math.abs((await metres()) / m0 / 10 - 1) < 0.03, await metres());
await J(() => (__b.spread.put('K', __b.spread.C.k[0].s), __b.spread.put('u', 12)));
await W(400);
ok('in four times the wind it smells it half as far', Math.abs((await metres()) / m0 / 0.5 - 1) < 0.03, await metres());
await q.click('.sp .all a');
await W(1500);
ok(
  'its nose lies at the front of its head',
  await J(() => {
    const at = g => parseFloat(document.querySelector(`.prt[data-g="${g}"]`).style.left);
    return at('smell') < at('hear');
  }),
);
{
  const off = [];
  for (const id of await J(() => __b.MANY.smell.S.map(s => s.id))) {
    await go('whole/' + id, 1500);
    if (!(await partsLie())) off.push(id);
  }
  ok('every nose lies on its face', !off.length, off.join(' '));
}
// a walk: found by name; four times the leg, twice the stride; on paper the animal walks by the same number, until it is touched
await go('law/walk', 2500);
await q.fill('#fd', 'giraffe');
await W(400);
ok('a walker can be found', /Giraffe/.test(await T('.hv')), await T('.hv'));
await go('walk/equus-quagga', 2500);
const strideNow = async () => parseFloat(await T('.sp.r .st li:nth-child(5) b')),
  pace0 = await strideNow();
await J(() => __b.spread.put('L', __b.spread.C.k[0].s * 4));
await W(400);
ok('with a leg four times as long a stride lasts twice as long', Math.abs((await strideNow()) / pace0 / 2 - 1) < 0.06, await strideNow());
await J(() => (__b.spread.put('L', __b.spread.C.k[0].s), __b.spread.put('g', 1.62)));
await W(400);
const moon = await strideNow();
await q.click('.sp.r .st li:nth-child(3) button');
await W(400);
ok('on the Moon it strolls', /on the Moon/.test(await T('.sp.r')) && Math.abs(moon / pace0 / Math.sqrt(9.80665 / 1.62) - 1) < 0.06, moon);
// this screen is too slow to let it walk by itself, so the test is patient
const inkNow = () =>
    J(
      () =>
        document.querySelector('.sp.l .stage canvas').toDataURL().length +
        '|' +
        document.querySelector('.sp.l .stage canvas').toDataURL().slice(20000, 20400),
    ),
  atRest = (await J(() => __b.amble.stop(true)), await W(600), await inkNow());
await J(() => (__b.amble.patient = true));
await q.click('.sp.l .stage canvas');
await W(4000);
const walks = await J(() => __b.amble.on && { T: __b.amble.on.f.gait.T, t: __b.amble.on.t });
ok(
  'touched, it walks, as slowly as the page says',
  walks && Math.abs(walks.T / (await strideNow()) - 1) < 0.06 && (await inkNow()) !== atRest,
  JSON.stringify(walks),
);
await q.click('.sp.l .stage canvas');
await W(900);
ok(
  'touched again, it stands',
  !(await J(() => !!__b.amble.on)) &&
    (await J(() => document.querySelector('.sp.l .stage canvas').getAttribute('aria-pressed'))) === 'false',
);
// a bird walks on two legs, and its chart has a line for each
await go('walk/aptenodytes-forsteri', 1500);
await J(() => __b.amble.on || document.querySelector('.sp.l .stage canvas').click());
await W(2500);
const waddle = await J(() => __b.amble.on && { k: __b.amble.on.f.k, lag: __b.amble.on.f.gait.lag, T: __b.amble.on.f.gait.T });
ok(
  'a penguin walks on two legs, in its own time',
  waddle && waddle.k === 'birdAir' && waddle.lag === 0.5 && waddle.T === 0.869 && /left foot/.test(await T('.sp.r')),
  JSON.stringify(waddle),
);
await J(() => __b.amble.stop(true));
await go('walk/equus-quagga', 1500);
await J(() => (__b.amble.patient = false));
await q.click('.sp .all a');
await W(1500);
ok(
  'its hip lies on its ink, behind its heart',
  (await partsLie()) && (await J(() => parseFloat(document.querySelector('.prt[data-g="walk"]').style.left) > 50)),
);
// every life, and some of the thousands: nothing missing, nothing off the page
const sweep = await J(async () => {
  window.__hold = 1;
  const wait = ms => new Promise(r => setTimeout(r, ms)),
    bad = [],
    some = (L, n) => L.filter((_, i) => i % n === 0).map(s => s.id);
  let n = 0;
  for (const [pre, L] of [
    ['life/', __b.ORDER],
    ['reach/', ['lily', 'fig']],
    ['made/', ['mast', 'lamppost', 'table', 'shelf', 'lamp', 'bridge', 'drone', 'm600', 'anafi', 'mavic2', 'skydio', 'm200']],
    ['join/', __b.EV.filter((_, i) => i % 9 === 0).map(e => e[0])],
    ['tree/', some(__b.trees, 5)],
    ['animal/', some(__b.animals, 5)],
    ['bird/', some(__b.birds, 111)],
    ['fish/', some(__b.MANY.fish.S, 111)],
    ['small/', some(__b.MANY.small.S, 131)],
    ['burn/', some(__b.MANY.burn.S, 13)],
    ['beat/', some(__b.MANY.beat.S, 4)],
    ['breath/', some(__b.MANY.breath.S, 4)],
    ['one/', some(__b.MANY.one.S, 4)],
    ['dive/', some(__b.MANY.dive.S, 2)],
    ['sleep/', some(__b.MANY.sleep.S, 4)],
    ['see/', some(__b.MANY.see.S, 7)],
    ['hear/', some(__b.MANY.hear.S, 3)],
    ['smell/', some(__b.MANY.smell.S, 1)],
    ['walk/', some(__b.MANY.walk.S, 12)],
  ])
    for (const id of L) {
      location.hash = pre + id;
      await wait(4);
      const C = __b.spread.C,
        look = t => {
          n++;
          const m = document.body.innerText.match(/.{0,30}(NaN|undefined|Infinity|\bnull\b).{0,20}/);
          if (m) bad.push(`${id} ${t}: ${m[0]}`);
        };
      // a page that opens on the whole body: its own sizes first, then the handles of its steps
      if (__b.spread.body) {
        for (const k of __b.spread.body.k) for (const x of [0, 1]) (__b.spread.set(k.id, x), look('body ' + k.id + x));
        __b.spread.go(0);
      }
      for (const k of C.k) for (const x of [0, 1]) (__b.spread.set(k.id, x), look(k.id + x));
      if (C.j) {
        C.d.forEach((_, i) => (__b.spread.go(i), look('step ' + i)));
        C.l.forEach((_, i) => (__b.spread.show(i), look('law ' + i)));
      } else {
        C.d.forEach((_, i) => (__b.spread.go(i), look('step ' + i)));
        __b.spread.show(true);
        C.d.forEach((_, i) => (__b.spread.go(i), look('law ' + i)));
        __b.spread.bigger(1000);
        look('a thousand times');
      }
    }
  return { n, bad: bad.slice(0, 10) };
});
ok(`${sweep.n.toLocaleString('en-US')} views, nothing missing`, !sweep.bad.length, sweep.bad.join(' | '));
// a bone on paper is as wide and as long as its number says: measured in the picture itself, against its own scale
const ruler = await J(() => {
  const e = document.createElement('canvas');
  e.style.cssText = 'position:fixed;left:0;top:0;width:480px;height:480px';
  document.body.append(e);
  // how wide the thing is in every row of the picture, as a share of the frame; of two things, the left one
  window.__rows = f => {
    __b.mini(e, f, 1);
    const n = e.width,
      d = e.getContext('2d').getImageData(0, 0, n, n).data,
      seen = new Uint8Array(n * n),
      on = i => i >= 0 && i < n * n && !seen[i] && d[i * 4 + 3] > 40;
    // what hangs together is one thing; of the large ones, the one furthest left
    let best = null;
    for (let i = 0; i < n * n; i++) {
      if (!on(i)) continue;
      const rows = new Map(),
        todo = [i];
      seen[i] = 1;
      while (todo.length) {
        const k = todo.pop(),
          x = k % n,
          y = (k - x) / n,
          r = rows.get(y);
        r ? ((r[0] = Math.min(r[0], x)), (r[1] = Math.max(r[1], x))) : rows.set(y, [x, x]);
        for (const j of [x && k - 1, x < n - 1 ? k + 1 : -1, k - n, k + n]) if (on(j)) ((seen[j] = 1), todo.push(j));
      }
      const R = [...rows].sort((a, b) => a[0] - b[0]).map(a => a[1]);
      if (R.length > n * 0.3 && (!best || R[0][0] < best[0][0])) best = R;
    }
    // where the ground fills the picture: the dark lines of what stands on it
    const dark = [];
    for (let y = Math.round(n * 0.6); y < n * 0.73; y++) {
      const X = [];
      for (let x = Math.round(n * 0.25); x < n * 0.75; x++) if (d[(y * n + x) * 4 + 3] > 128 && d[(y * n + x) * 4] < 110) X.push(x);
      if (X.length) dark.push((X.at(-1) - X[0] + 0.5) / n);
    }
    dark.sort((a, b) => a - b);
    return { R: best.map(r => (r[1] - r[0] + 0.5) / n), n, dark: dark[dark.length >> 2] };
  };
  return typeof __b.mini === 'function';
});
ok('the ruler works', ruler);
// lie: draw as if the scale were wrong by this much. The check must see it
const inked = (id, by, lie = 1) =>
  J(
    ([id, by, lie]) => {
      const c = __b.view().C,
        p = { ...Object.fromEntries(c.k.map(q => [q.id, q.s])), ...c.also };
      p.Dw *= by;
      const v = c.f(p),
        got = i => {
          const { R, n, dark } = __rows(__b.pic(c, i, p, v)),
            w = c.d[i][3](v, p) * lie,
            mid = R.slice(Math.floor(R.length * 0.25), Math.ceil(R.length * 0.8));
          return { w, wide: Math.max(...R) * w, thin: Math.min(...mid) * w, long: (R.length / n) * w, dark: dark * w };
        },
        a = got(0),
        b = got(2),
        g = got(4);
      return {
        id,
        by,
        shaft: a.thin / p.Dw,
        length: a.long / p.Lb,
        cut: b.wide / p.Dw,
        under: g.dark / p.Dw / v[4],
        dot: a.w / p.Dw / 336,
      };
    },
    [id, by, lie],
  );
// length and cut to 3%; the shaft to 8%, for a bone is no pipe, and give or take a dot at each edge
const off = r => ['length', 'cut', 'shaft', 'under'].filter((k, i) => !(Math.abs(r[k] - 1) <= (i < 2 ? 0.03 : 0.08 + r.dot)));
for (const id of ['loxodonta-africana', 'tyrannosaurus-rex', 'alligator-mississippiensis', 'priodontes-maximus', 'lepus-californicus']) {
  await go('animal/' + id, 2500);
  const tell = r =>
    Object.entries(r)
      .map(([k, x]) => k + ' ' + (typeof x === 'number' ? +x.toFixed(3) : x))
      .join(', ');
  for (const by of [1, 2, 0.5]) {
    const r = await inked(id, by);
    ok(`the bone is drawn as large as its number says, at ${by} times its width`, !off(r).length, tell(r));
  }
  ok(
    'and a scale that is a sixth wrong, as it was here, is seen',
    off(await inked(id, 1, 1.169))
      .slice(0, 2)
      .join() === 'length,cut',
  );
}
// a tree and a bird, against the same ruler. The ground is left out, and a thin trunk is measured on a large sheet
await J(() => {
  const e = document.createElement('canvas');
  document.body.append(e);
  window.__at = (f, size) => {
    e.style.cssText = `position:fixed;left:0;top:0;width:${size}px;height:${size}px`;
    __b.mini(e, f, 1);
    const n = e.width,
      d = e.getContext('2d').getImageData(0, 0, n, n).data,
      // from the first dot to the last in a row, between two edges
      row = (y, l, r) => {
        let a = -1,
          b = -1;
        for (let x = Math.round(n * l); x < n * r; x++) if (d[(y * n + x) * 4 + 3] > 40) ((b = x), a < 0 && (a = x));
        return a < 0 ? 0 : (b - a + 1) / n;
      },
      tall = (l, r) => {
        let a = -1,
          b = -1;
        for (let y = 0; y < n; y++) if (row(y, l, r)) ((b = y), a < 0 && (a = y));
        return { h: a < 0 ? 0 : (b - a + 1) / n, foot: b / n };
      };
    // where the ground fills the picture: from the first dark line to the last
    const dark = (from, to) => {
      const R = [];
      for (let y = Math.round(n * from); y < n * to; y++) {
        const X = [];
        for (let x = Math.round(n * 0.12); x < n * 0.88; x++) if (d[(y * n + x) * 4 + 3] > 128 && d[(y * n + x) * 4] < 120) X.push(x);
        if (X.length) R.push((X.at(-1) - X[0] + 1) / n);
      }
      return R.sort((a, b) => a - b)[R.length >> 1];
    };
    // the whole of it, from the dot furthest left to the one furthest right
    const wide = () => {
      let a = n,
        b = -1;
      for (let i = 0; i < n * n; i++) if (d[i * 4 + 3] > 40) ((a = Math.min(a, i % n)), (b = Math.max(b, i % n)));
      return (b - a + 1) / n;
    };
    return { n, row, tall, dark, wide };
  };
});
const treeAt = lie =>
  J(lie => {
    const c = __b.view().C,
      s = c.tree,
      p = { ...Object.fromEntries(c.k.map(q => [q.id, q.s])), ...c.also },
      v = c.f(p),
      deep = 0.2 / (22 / 2.6 / 1.14), // the trunk goes this far below the ground
      bare = i => {
        const f = c.frame(i, p, v);
        return { ...f, s: { ...f.s, Q: f.s.Q.map((x, j) => (j === 2 ? 2 : x)) } };
      },
      w = c.d[2][3](v, p) * lie,
      m = __at(bare(2), 1400),
      t = m.tall(0.2, 0.8),
      up = s.base ? 0.03 * v[2] : Math.min(1.3, 0.1 * v[2]),
      y = Math.round((t.foot - deep - up / w) * m.n),
      near = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(j => m.row(y + j, 0.35, 0.65)).sort((a, b) => a - b)[4],
      share = __at(bare(3), 480),
      foot = __at(c.frame(1, p, v), 480).dark(0.2, 0.4);
    return {
      id: s.id,
      tall: ((t.h - deep) * w) / v[2],
      pole: (share.tall(0.05, 0.3).h * c.d[3][3](v, p) * lie) / v[2],
      trunk: (near * w) / p.Dw,
      foot: (foot * c.d[1][3](v, p) * lie) / p.Dw,
      says: c.fat(2, p, v).fat,
      dot: w / m.n / p.Dw,
    };
  }, lie);
for (const id of [
  'pinus-sylvestris',
  'quercus-rubra',
  'fraxinus-americana',
  'vouacapoua-americana',
  'abies-balsamea',
  'euterpe-precatoria',
]) {
  await go('tree/' + id, 2500);
  const r = await treeAt(1),
    fine = r =>
      Math.abs(r.tall - 1) < 0.05 &&
      Math.abs(r.pole - 1) < 0.03 &&
      Math.abs(r.foot - 1) < 0.06 &&
      Math.abs(r.trunk / Math.max(1, r.says) - 1) < 0.12 + r.dot * 2;
  ok(
    'a tree stands as tall as its number says, and its trunk is as thick, or says how much thicker it is drawn',
    fine(r),
    JSON.stringify(r),
  );
  if (id === 'pinus-sylvestris') ok('and a scale that is a sixth wrong is seen', !fine(await treeAt(1.169)));
}
// a fish without its side fins, from above: its body is as wide as the width is pulled. From the side it is as deep as before.
// Not from the front: there the bend of its swimming makes it look wider
for (const id of ['perca-fluviatilis', 'esox-lucius', 'cyprinus-carpio']) {
  await go('fish/' + id, 2500);
  const r = await J(() => {
    const c = __b.view().C,
      p = { ...Object.fromEntries(c.k.map(q => [q.id, q.s])), ...c.also },
      see = r => {
        const f = c.frame(0, { ...p, r }, c.f({ ...p, r })),
          X = [...f.s.X];
        X[1] = 0;
        const at = cam => __at({ ...f, s: { ...f.s, X, zoom: 1.2, cam } }, 900).tall(0.42, 0.44).h;
        return [at([0, 1.5, 11]), at([0, 0, 11])];
      },
      [one, half, more] = [1, 0.5, 1.5].map(see);
    return { half: half[0] / one[0], more: more[0] / one[0], deep: half[1] / one[1], shape: one[0] / one[1] };
  });
  ok(
    'a fish gets as much wider or narrower on paper as its width is pulled',
    // the rim of the pen stays as it is, and counts for more on a thin fish
    Math.abs(r.half - 0.5) < 0.09 && Math.abs(r.more - 1.5) < 0.09 && Math.abs(r.deep - 1) < 0.03,
    id + ' ' + JSON.stringify(r),
  );
}
// a germ from the side, without its tails: as thick as its number, or the page says how much thicker it is drawn
for (const id of ['aquimarina-longa', 'escherichia-coli']) {
  await go('small/' + id, 2500);
  const r = await J(() => {
    const c = __b.view().C,
      p = { ...Object.fromEntries(c.k.map(q => [q.id, q.s])), ...c.also },
      v = c.f(p),
      f = c.frame(0, p, v),
      m = __at({ ...f, s: { ...f.s, Q: [f.s.Q[0], 0, 0, 0], cam: [0, 0, 11] } }, 1400);
    return {
      drawn: (m.tall(0.46, 0.54).h * c.d[0][3](v, p)) / p.w,
      dot: c.d[0][3](v, p) / m.n / p.w,
      says: +(c.thick().match(/([\d.]+) times/)?.[1] || 1),
      page: document.querySelector('.cap').textContent,
    };
  });
  ok(
    'a germ is as thick on paper as its number says, or the page says how much thicker it is drawn',
    Math.abs(r.drawn / r.says - 1) < 0.15 + r.dot * 2 && r.page.includes('thicker') === r.says > 1,
    id + ' ' + JSON.stringify(r),
  );
}
for (const id of ['diomedea-exulans', 'cinclodes-olrogi', 'abeillia-abeillei']) {
  await go('bird/' + id, 2500);
  const r = await J(() => {
    const c = __b.view().C,
      p = { ...Object.fromEntries(c.k.map(q => [q.id, q.s])), ...c.also },
      v = c.f(p),
      wide = i => __at(c.frame(i, p, v), 480).wide() * c.d[i][3](v, p);
    return { above: wide(1) / p.b, copy: wide(3) / p.b / v[3] };
  });
  ok(
    'a bird’s wings are as wide on paper as its number says',
    Math.abs(r.above - 1) < 0.06 && Math.abs(r.copy - 1) < 0.06,
    id + ' ' + JSON.stringify(r),
  );
}
// a whole body: as long, or as wide across its wings, in ink as its working drawing says, seen a little from the front
await go('life/bumps/mako', 2500);
const bodies = await J(() =>
  Object.keys(__b.BODY).map(id => {
    const b = __b.bodyOf(id);
    return { id, kind: b.kind, q: b.q, ink: __at(b.frame(), 480).wide() * b.wide(b.q) };
  }),
);
for (const { id, kind, q, ink } of bodies) {
  const end = kind === 'shark' ? shark(q) : kind === 'fish' ? fish(q) : 0,
    turned = Math.cos(0.3),
    says =
      kind === 'shark'
        ? Math.max(end.U[0], end.Lo[0]) * q.L * turned
        : kind === 'fish'
          ? ((1 + Math.max(1, ...end.tail.map(a => a[0]))) / 2) * q.L * turned
          : kind === 'winged'
            ? 2 * (q.W * 0.4 + Math.max(...forewing(q).map(a => a[0])))
            : 0;
  // a chin and whiskers reach further than the body; a bird’s wings have a test of their own
  if (says && !['cells/elephant', 'cells/catfish'].includes(id))
    ok('a body is as large in ink as its sizes say', Math.abs(ink / says - 1) < 0.05, `${id} ${(ink / says).toFixed(3)}`);
}
// it turns into its kin and back, and one pull reaches both sheets
const inBlue = () =>
  J(() => [
    document.querySelector('.sp.r h1').innerText,
    document.querySelector('.sp.r .wd').innerHTML.length,
    document.querySelector('.sp.r .wd').innerHTML.replace(/k\d+_\d+/g, 'k'),
  ]);
const first = await inBlue();
await q.click('.into [data-t="bumps/dogfish"]');
await W(1800);
const asKin = await inBlue();
ok('a mako turns into a dogfish, over how it was', asKin[2] !== first[2] && /gh/.test(asKin[2]) && asKin[0] === first[0], asKin[0]);
await q.click('.crumb .back');
await W(1800);
ok('and is put back', (await inBlue())[2] === first[2]);
await q.evaluate(() => {
  const e = document.querySelector('.sp.r .hs input');
  e.value = +e.max;
  e.dispatchEvent(new Event('input', { bubbles: true }));
});
await W(900);
ok('a fin that is pulled is drawn as pulled', (await inBlue())[2] !== first[2]);
ok('no errors', !errors.length, errors.join(' | '));
await close();
process.exitCode = bad ? 1 : 0;
