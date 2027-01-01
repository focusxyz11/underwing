// One animal and all the laws that it was measured for: every kind that stands in two of the large groups or more.
import { AN } from './bones.js';
import { BD } from './birds.js';
import { BU } from './burn.js';
import { HB } from './beat.js';
import { LU } from './breath.js';
import { DV } from './dive.js';
import { SL } from './sleep.js';
import { EY } from './see.js';
import { EA } from './hear.js';
import { NO } from './smell.js';
import { WA } from './walk.js';
/* the law, the part of the body that it is about, the step whose number says it best, and the one whose drawing does, if it is another.
   ends: what happens to a copy that is too large by this law; past: what to say of an animal that is past it as it lives */
export const PART = {
  see: { law: 'see', part: 'eye', tell: 'sharp' },
  hear: { law: 'hear', part: 'ear', tell: 'count' },
  smell: { law: 'smell', part: 'nose', tell: 'reach' },
  sleep: { law: 'sleep', part: 'brain', tell: 'day' },
  beat: { law: 'beat', part: 'heart', tell: 'rate' },
  breath: { law: 'breath', part: 'lungs', tell: 'rate' },
  dive: { law: 'dive', part: 'blood', tell: 'last' },
  burn: {
    law: 'burn',
    part: 'fire',
    tell: 'fire',
    ends: 'its fire would cook it',
    past: 'By this law its fire would cook it as it is ≈, and it lives. So our guess of its skin or of the air is wrong for it.',
  },
  bird: {
    law: 'fly',
    part: 'wing',
    tell: 'slow',
    draw: 'wing',
    ends: 'it would be too heavy to fly',
    past: 'On these wings it is too heavy to fly as it is ≈, and it does not fly.',
  },
  walk: { law: 'walk', part: 'hip', tell: 'stride' },
  animal: { law: 'carry', part: 'leg', tell: 'share', draw: 'limb', ends: 'its bones would break under it' },
};
const G = { see: EY, hear: EA, smell: NO, sleep: SL, beat: HB, breath: LU, dive: DV, burn: BU, bird: BD, walk: WA, animal: AN },
  // the names that the later lists give are the ones that people use
  CALL = ['hear', 'smell', 'see', 'sleep', 'beat', 'breath', 'dive', 'burn', 'walk', 'bird', 'animal'],
  M = new Map();
for (const [g, S] of Object.entries(G))
  for (const s of S) {
    // the book's list of birds has some under another name
    const id = (g !== 'bird' && s.bird?.id) || s.id;
    if (!M.has(id)) M.set(id, { id, by: {} });
    M.get(id).by[g] = s;
  }
export const WH = [...M.values()]
  .filter(w => Object.keys(w.by).length > 1)
  .map(w => {
    const s = CALL.map(g => w.by[g]).find(Boolean),
      m = CALL.map(g => w.by[g]).find(s => s?.M),
      kg = Object.values(w.by)
        .map(s => s.M)
        .filter(Boolean);
    // each law was measured on other animals of this kind, some of them young: from lo to M kilograms, and the heaviest is drawn
    return { ...w, n: s.n, c: s.c, s: m || s, lo: Math.min(...kg), M: Math.max(...kg), laws: Object.keys(G).filter(g => w.by[g]) };
  })
  // the ones with the most laws come first
  .sort((a, b) => b.laws.length - a.laws.length || a.c.localeCompare(b.c));
WH.forEach((w, i) => (w.i = i));
export const byWhole = Object.fromEntries(WH.map(w => [w.id, w]));
export const wholeId = s => (byWhole[s.bird?.id] ? s.bird.id : byWhole[s.id] ? s.id : null);
// the size at which a plain copy fails first: how many times as long, and why
export function firstEnd(chains) {
  let z = Infinity,
    by;
  for (const [g, C] of Object.entries(chains)) {
    if (!PART[g].ends) continue;
    const i = C.d.findIndex(d => d[0] === 'grown'),
      x = C.f(Object.fromEntries(C.k.map(k => [k.id, k.s])))[i];
    if (x < z) [z, by] = [x, PART[g]];
  }
  return z < Infinity ? { z, why: by.ends, past: by.past } : null;
}
