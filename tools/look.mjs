// Pictures of pages, to be looked at: node tools/look.mjs [width] [height] [address ...]   They go to look/.
import { mkdirSync } from 'node:fs';
import { browser } from './browser.mjs';
const [w = '1440', h = '900', ...pages] = process.argv.slice(2),
  { q, at, errors, close } = await browser(+w, +h);
mkdirSync('look', { recursive: true });
await q.goto(at);
for (const p of pages.length
  ? pages
  : ['', 'law/fly', 'life/hairs/gecko', 'tree/pinus-sylvestris', 'animal/canis-lupus', 'bird/falco-peregrinus', 'proofs']) {
  await q.evaluate(h => (location.hash = h), p);
  await q.waitForTimeout(4500);
  const f = `look/${p.replace(/[^\w-]+/g, '_') || 'book'}-${w}.png`;
  await q.screenshot({ path: f });
  console.log(f);
}
await close();
if (errors.length) (console.log(errors), (process.exitCode = 1));
