// The words of each proof, taken from the Lean files, so that a page shows what Lean really read: src/data/proofs.json
import { readFileSync, writeFileSync } from 'node:fs';
const read = f => readFileSync('proofs/' + f, 'utf8'),
  P = {};
const END = '(?=\\n(?:/--|theorem|/-!|end\\b|#print|section|def|variable|inductive|structure)|$)';
const take = (s, kind, only) => {
  for (const m of s.matchAll(new RegExp(`((?:/--(?:(?!-/)[\\s\\S])*-/\\n)?)${kind} (\\w+)([\\s\\S]*?)${END}`, 'g')))
    if (!only || only.includes(m[2])) P[m[2]] = (m[1] + kind + ' ' + m[2] + m[3]).trim();
};
for (const f of ['Laws', 'Joins', 'ValuesFit', 'Growing']) take(read(f + '.lean'), 'theorem');
for (const f of [
  'Trees',
  'Bones',
  'Birds',
  'Fish',
  'Small',
  'Burn',
  'Beat',
  'Breath',
  'Body',
  'Dive',
  'Sleep',
  'Eyes',
  'Ears',
  'Noses',
  'Walks',
]) {
  const s = read(`numbers/${f}.lean`),
    n = +s.match(/theorem how_many[^=]*= (\d+)/)[1];
  P['num_' + f] =
    s.slice(s.indexOf('structure Row'), s.indexOf('def t0')).trim() +
    `\n\n-- then ${n.toLocaleString('en-US')} rows, one for each kind, all checked at once:\ntheorem ok0 : t0.all Row.ok = true := by decide +kernel`;
}
writeFileSync('src/data/proofs.json', JSON.stringify(P));
console.log('proofs', Object.keys(P).length);
