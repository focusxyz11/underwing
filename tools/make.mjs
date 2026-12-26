// Everything that is worked out rather than written, worked out again, in the order that it depends on.
import { load } from './run.mjs';
for (const f of ['joins', 'laws', 'fits', 'numbers', 'proofs', 'claims']) await load(`tools/make/${f}.mjs`);
