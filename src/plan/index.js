// Which drawing belongs to which step. A life gets the two-sheet spread when every one of its steps has one.
import { PLAN as movers } from './movers.js';
import { layers, twist, glare } from './light.js';
import { dry, swim, hairs, suckers } from './grip.js';
import { cells, vessels, sap, shakers } from './flow.js';
import { tubes, bamboo, bricks, wings, jumpers } from './frame.js';
import { lily, fig } from './wide.js';
import { tree, animal, bird, fish, small } from './many.js';
import { floats, shots, stings, frogs, glued } from './float.js';
import { burn } from './heat.js';
import { beat } from './pulse.js';
import { breath } from './lungs.js';
import { one } from './one.js';
import { dive } from './dive.js';
import { sleep } from './sleep.js';
import { see } from './see.js';
import { hear } from './hear.js';
import { smell } from './smell.js';
import { walk } from './walk.js';
import * as built from './built.js';
import { forms } from '../lives.js';
const of = {
    floats,
    movers,
    layers,
    twist,
    hairs,
    suckers,
    cells,
    shakers,
    bricks,
    wings,
    jumpers,
    tree,
    animal,
    bird,
    fish,
    small,
    burn,
    beat,
    breath,
    one,
    dive,
    sleep,
    see,
    hear,
    smell,
    walk,
  },
  own = {
    'branches/oak': sap,
    'tubes/bamboo': bamboo,
    'reach/lily': lily,
    'reach/fig': fig,
  },
  // bumps do one of three jobs, and each life says which
  jobs = { shark: swim, glare },
  // and so may a spring or a sucker
  odd = { shot: shots, sting: stings, frog: frogs, glue: glued },
  rest = { bumps: dry, branches: vessels, tubes };
export function planOf(C, i) {
  if (C.j) return null;
  const g = C.id.split('/')[0];
  if (C.made) return built[C.kd][C.d[i][0]];
  return (
    (own[C.id] || (g === 'bumps' && jobs[forms.bumps.l[C.id.slice(6)].as]) || odd[forms[g]?.l[C.l0]?.as] || of[g] || rest[g])?.[
      C.d[i][0]
    ] || null
  );
}
export const planned = C => !C.j && C.d.every((_, i) => planOf(C, i));
