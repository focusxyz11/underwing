// Every way to join two lives, and how much the joined number can still be moved: src/data/joins.json
import { every } from '../../src/chains/splice.js';
import { writeFileSync } from 'node:fs';
const all = every();
writeFileSync('src/data/joins.json', JSON.stringify(all.map(e => [e.id, e.kind, +Math.min(e.r, 1e6).toPrecision(3), e.h])));
console.log('joins', all.length);
