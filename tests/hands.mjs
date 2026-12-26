// The page, used by hand in a real browser: npm run build && npm run hands
import { browser } from '../tools/browser.mjs';
const { q, at, errors, close } = await browser(1100, 700);
let bad = 0;
const ok = (n, c, x = '') => (c || bad++, console.log(c ? 'ok   ' : 'FAIL ', n, x)),
  T = s => q.innerText(s),
  J = (f, a) => q.evaluate(f, a),
  W = ms => q.waitForTimeout(ms);
const go = async (h, ms = 1800) => (await J(h => void (location.hash = h), h), await W(ms));
await q.goto(at);
await W(1500);
await q.click('.bk-r li:nth-child(8) a');
await W(900);
ok('a law opens', (await T('.lw-l h1')) === 'Bend with damp');
// a narrow window still shows one sheet above the other, with every step in a row
await q.setViewportSize({ width: 800, height: 900 });
await go('life/suckers/octopus', 4000);
ok('a life opens', (await T('.wl h1')) === 'Octopus');
ok('the left sheet says how large it is drawn', /life/.test(await T('#lk')), await T('#lk'));
await q.locator('.lad button').first().dispatchEvent('click');
await W(900);
ok('the smallest can be looked at closer', /times larger/.test(await T('#lk')) && (await J(() => __b.step)) === 0, await T('#lk'));
await go('bird/jacana-jacana', 1500);
ok(
  'a bird has a home, food and a place on the map',
  (await T('.fct dd')) === 'wetland' && (await J(() => !!document.querySelector('.map .ra'))),
);
await go('reach/lily', 2000);
ok('a water lily reaches wide', (await T('.wl h1')) === 'Giant water lily' && /measured/.test(await T('.stp[data-i="3"] .rl')));
await go('life/suckers/octopus', 2000);
const drawn = await q
  .waitForFunction(
    () =>
      [...document.querySelectorAll('.pic canvas')].every(c => {
        const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
        let n = 0;
        for (let i = 3; i < d.length; i += 4) if (d[i] > 40) n++;
        return n > 200;
      }),
    null,
    { timeout: 90000 },
  )
  .then(
    () => true,
    () => false,
  );
ok('every step has its own picture', drawn);
const last = () => T('.nm >> nth=4'),
  a = await last();
await q.locator('#chain input').first().fill('900');
await W(500);
ok('a handle moves the numbers after it', (await last()) !== a, `${a} to ${await last()}`);
await q.locator('#rs').dispatchEvent('click');
await W(300);
ok('it can be put back', (await last()) === a);
await q.locator('.bx').nth(1).dispatchEvent('click');
await W(400);
ok('a law opens with its proof', (await T('#low')).includes('Proved by Lean') && (await T('#low pre')).includes('theorem'));
await q.keyboard.press('Escape');
await W(300);
ok('escape closes the law first', await q.isVisible('#pl'));
await q.locator('#pl').scrollIntoViewIfNeeded();
const b = await q.locator('#pl').boundingBox();
await q.mouse.move(b.x + b.width / 2, b.y + 60);
await q.mouse.down();
await q.mouse.move(b.x + b.width * 0.8, b.y + 60, { steps: 3 });
await q.mouse.up();
await W(300);
ok('the curve can be pulled', await q.isVisible('#rs'));
ok('it can be reported, with its address', (await q.getAttribute('.rv a', 'href')).includes('where=%23life%2Fsuckers%2Foctopus'));
await J(() => document.querySelectorAll('.gv a')[1].click());
await W(4000);
ok('it hands on to another life', (await J(() => __b.view().v)) === 'join', await T('.wl h1'));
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
ok('one is pulled and all three grow', /times bigger/.test(await size()) && (await J(() => __b.trio.z)) > 2, await size());
ok('to the right, it grows as a plain copy', (await J(() => __b.trio.c.join())) === '1,1,1');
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
ok('every copy ends at the line', (await J(() => document.querySelectorAll('#ink .life3.ov').length)) === 3);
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
  ])
    for (const id of L) {
      location.hash = pre + id;
      await wait(4);
      const C = __b.C || __b.spread.C,
        two = !__b.C,
        look = t => {
          n++;
          const m = document.body.innerText.match(/.{0,30}(NaN|undefined|Infinity|\bnull\b).{0,20}/);
          if (m) bad.push(`${id} ${t}: ${m[0]}`);
        };
      for (const k of C.k) for (const x of [0, 1]) (two ? __b.spread.set(k.id, x) : __b.setK(k.id, x), look(k.id + x));
      if (two && C.j) {
        C.d.forEach((_, i) => (__b.spread.go(i), look('step ' + i)));
        C.l.forEach((_, i) => (__b.spread.show(i), look('law ' + i)));
      } else if (two) {
        C.d.forEach((_, i) => (__b.spread.go(i), look('step ' + i)));
        __b.spread.show(true);
        C.d.forEach((_, i) => (__b.spread.go(i), look('law ' + i)));
        __b.spread.bigger(1000);
        look('a thousand times');
      } else {
        C.l.forEach((_, i) => (__b.law(i), look('law ' + i)));
        __b.law(null);
      }
      for (const e of document.querySelectorAll('.nm,.ps span'))
        if (e.getBoundingClientRect().width > e.closest('.stp,.law').getBoundingClientRect().width + 8)
          bad.push(`${id} too wide: ${e.textContent}`);
    }
  return { n, bad: bad.slice(0, 10) };
});
ok(`${sweep.n.toLocaleString('en-US')} views, nothing missing`, !sweep.bad.length, sweep.bad.join(' | '));
ok('no errors', !errors.length, errors.join(' | '));
await close();
process.exitCode = bad ? 1 : 0;
