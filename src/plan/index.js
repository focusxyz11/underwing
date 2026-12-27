// Which drawing belongs to which step. A life gets the two-sheet spread when every one of its steps has one.
import { PLAN as movers } from './movers.js';
import { layers, twist, glare } from './light.js';
import { dry, swim, hairs, suckers } from './grip.js';
import { cells, vessels, sap, shakers } from './flow.js';
import { tubes, bamboo, bricks, wings, jumpers } from './frame.js';
import { lily, fig } from './wide.js';
import { tree, animal, bird, fish, small } from './many.js';
import * as built from './built.js';
const of = { movers, layers, twist, hairs, suckers, cells, shakers, bricks, wings, jumpers, tree, animal, bird, fish, small },
  own = {
    'bumps/shark': swim,
    'bumps/moth': glare,
    'bumps/glasswing': glare,
    'bumps/cicada': glare,
    'branches/oak': sap,
    'tubes/bamboo': bamboo,
    'reach/lily': lily,
    'reach/fig': fig,
  },
  rest = { bumps: dry, branches: vessels, tubes };
export function planOf(C, i) {
  if (C.j) return null;
  const g = C.id.split('/')[0];
  if (C.made) return built[C.kd][C.d[i][0]];
  return (own[C.id] || of[g] || rest[g])?.[C.d[i][0]] || null;
}
export const planned = C => !C.j && C.d.every((_, i) => planOf(C, i));
