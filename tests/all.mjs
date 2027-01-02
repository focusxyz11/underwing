// Every chain in the book, for the tests.
import { IDS, lone, open, begin, stopAt, BR } from '../src/chains/splice.js';
import { SP, treeChain } from '../src/laws/trees.js';
import { AN, boneChain } from '../src/laws/bones.js';
import { BD, byBird, birdChain } from '../src/laws/birds.js';
import { grown } from '../src/facts.js';
import { FI, fishChain, within, BEST, cost } from '../src/laws/fish.js';
import { BU, BUPICK, burnChain, FITS, MAMMAL, COLD } from '../src/laws/burn.js';
import { HB, HBPICK, FB, LIFE, PACE, beatChain, beatLike, seen, srcOf, doing } from '../src/laws/beat.js';
import { DV, DVPICK, FD, byDive, diveChain, diveLike, lasts, LINK } from '../src/laws/dive.js';
import { SL, SLPICK, FS, bySleep, sleepChain, sleepLike, asleep, PAPER, paperOf, NOTES } from '../src/laws/sleep.js';
import {
  EY,
  EYPICK,
  FE,
  WAVE,
  byEye,
  eyeChain,
  eyeLike,
  eyeSeen,
  finest,
  least,
  likeFly,
  mothSeen,
  TABLE as EYETABLE,
} from '../src/laws/see.js';
import { OB, OBPICK, byOne, oneChain, oneLike, holds, CARRY } from '../src/laws/one.js';
import { LU, LUPICK, FA, LAND, SEA, WORLD, SHALLOW, DEEP, breathChain, breathLike, airOf } from '../src/laws/breath.js';
import { look, parts, sizesOf } from '../src/looks.js';
import { SM, smallChain, fat } from '../src/laws/small.js';
import { GROUPS, LEG, WALKERS, middle } from '../src/laws/bigger.js';
import { MADE, KINDS, STUFF, built, madeChain, codeOf, readCode, typed, fitting, waysOf, mustBe } from '../src/laws/made.js';
import { REACH, reachChain } from '../src/laws/reach.js';
import {
  birdField,
  treeField,
  animalField,
  fishField,
  smallField,
  burnField,
  beatField,
  breathField,
  diveField,
  sleepField,
  eyeField,
  ladder,
} from '../src/field.js';
import { PULL, near } from '../src/laws/claims.js';
import { planOf, planned } from '../src/plan/index.js';
import CL from '../src/data/claims.json';
import HOMES from '../src/data/homes.json';
import ROWS from '../data/homes.json';
import { TREE, NAMES, WHOLES, kinds } from '../src/laws/kin.js';
import { forms } from '../src/lives.js';
import { K } from '../src/draw/sem.js';
import '../src/draw/scales.js';
import '../src/draw/kin.js';
import { EA, earChain, earLike, EARS, FA as FH, usualTone, EAPICK } from '../src/laws/hear.js';
import { round, faint } from '../src/laws/round.js';
import { earField, noseField, walkField } from '../src/field.js';
import { WA, WAPICK, FK as FW, SHARE, FILMS, loose, usual, legs, time, pace, down, walkChain, walkLike } from '../src/laws/walk.js';
import { gaitOf, foot, LIFT } from '../src/gait.js';
import {
  NO,
  NOPICK,
  FA as FN,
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
} from '../src/laws/smell.js';
import { INSECTS, insect, PAPER as INSECTPAPER } from '../src/insects.js';
import { insectAt, span } from '../src/plan/insects.js';
import KIN from '../src/data/kin.json';
import LEAN from '../src/data/proofs.json';
import FIT from '../src/data/contracts.json';
import EV from '../src/data/joins.json';
import D from '../src/data/laws.json';
export function* all() {
  for (const id of IDS) yield lone(id);
  for (const [id] of EV) yield open(id);
  for (const s of SP) yield treeChain(s);
  for (const s of AN) yield boneChain(s);
  for (const s of BD) yield birdChain(s);
  for (const s of FI) yield fishChain(s);
  for (const s of SM) yield smallChain(s);
  for (const s of BU) yield burnChain(s);
  for (const s of HB) yield beatChain(s);
  for (const s of LU) yield breathChain(s);
  for (const s of OB) yield oneChain(s);
  for (const s of DV) yield diveChain(s);
  for (const s of SL) yield sleepChain(s);
  for (const s of EY) yield eyeChain(s);
  for (const s of EA) yield earChain(s);
  for (const s of NO) yield smellChain(s);
  for (const s of WA) yield walkChain(s);
  for (const m of MADE) yield madeChain(m);
  for (const r of REACH) yield reachChain(r);
}
export const LAWS = D.laws,
  ORDER = LAWS.flatMap(q => q.L.map(a => a.i));
export { NO, NOPICK, FN, NOSES, SCENTS, OURS, FILL, WIDE, TALL, reach, thin, count, far, smellChain, smellLike, noseField };
export { EA, earChain, earField, earLike, EARS, FH, round, faint, usualTone, EAPICK };
export { INSECTS, insect, INSECTPAPER, insectAt, span };
export {
  grown,
  forms,
  K,
  planOf,
  planned,
  CL,
  HOMES,
  PULL,
  near,
  REACH,
  reachChain,
  birdField,
  treeField,
  animalField,
  fishField,
  smallField,
  ROWS,
  TREE,
  NAMES,
  WHOLES,
  kinds,
  ladder,
  mustBe,
  MADE,
  KINDS,
  STUFF,
  built,
  madeChain,
  codeOf,
  readCode,
  typed,
  fitting,
  waysOf,
  GROUPS,
  KIN,
  LEG,
  WALKERS,
  middle,
  IDS,
  SP,
  AN,
  BD,
  FI,
  SM,
  BU,
  BUPICK,
  burnChain,
  FITS,
  MAMMAL,
  COLD,
  look,
  parts,
  sizesOf,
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
  airOf,
  breathField,
  OB,
  OBPICK,
  byOne,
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
  lasts,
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
  eyeSeen,
  least,
  finest,
  WAVE as LIGHT,
  likeFly,
  mothSeen,
  EYETABLE,
  fishChain,
  smallChain,
  fat,
  within,
  BEST,
  cost,
  BR,
  LEAN,
  FIT,
  EV,
  begin,
  stopAt,
};
export { credits, faceFor } from '../src/credits.js';
export { takerPlan, aloneAt, joinable } from '../src/joined.js';
export { shape } from '../src/cover.js';
export { ASKS, askOf, inOrder, stepOf, plate } from '../src/asks.js';
export { BODY, bodyOf, like } from '../src/bodies.js';
export { bodyPlan } from '../src/plan/bodies.js';
export * as SHAPE from '../src/shape.js';
export { WH, byWhole, wholeId, firstEnd, PART } from '../src/laws/whole.js';
export { where } from '../src/draw/where.js';
export { boneChain } from '../src/laws/bones.js';
export { birdChain } from '../src/laws/birds.js';
export { MARKS, COAT, marks } from '../src/looks.js';
export { byBird };
export { standsAt } from '../src/draw/birds.js';
export { byWalk } from '../src/laws/walk.js';
export { EYE } from '../src/draw/where.js';
export { K as INKS } from '../src/draw/sem.js';
export { WA, WAPICK, FW, SHARE, FILMS, loose, usual, legs, time, pace, down, walkChain, walkLike, walkField, gaitOf, foot, LIFT };
