import { forms } from '../lives.js';
import { BODY } from '../bodies.js';
// The branches of life in this book, and how they fork: the nearest kin share the last fork. Only the order is real, not the lengths.
export const TREE = [
  'bacteria',
  [
    'archaea',
    [
      'plants',
      [
        'fungi',
        [
          'sponges',
          [
            'jellyfish',
            [
              ['molluscs', ['spiders', ['crabs', 'insects']]],
              ['starfish', ['sharks', ['fish', ['frogs', ['mammals', ['reptiles', 'birds']]]]]],
            ],
          ],
        ],
      ],
    ],
  ],
];
export const NAMES = {
  bacteria: 'Bacteria',
  archaea: 'Archaea',
  plants: 'Plants',
  fungi: 'Fungi',
  sponges: 'Sponges',
  jellyfish: 'Jellyfish and kin',
  starfish: 'Starfish and kin',
  frogs: 'Frogs and toads',
  molluscs: 'Molluscs',
  spiders: 'Spiders and kin',
  crabs: 'Crabs and kin',
  insects: 'Insects and kin',
  sharks: 'Sharks and kin',
  fish: 'Fish',
  mammals: 'Mammals',
  reptiles: 'Reptiles',
  birds: 'Birds',
};
// the branch of each life in the large groups; the first lives have theirs in data/homes.json
export const kinds = {
  tree: () => 'plants',
  animal: s => ('rdb'.includes(s.g) ? 'reptiles' : 'mammals'),
  bird: () => 'birds',
  fish: () => 'fish',
  burn: s =>
    ({ mammal: 'mammals', bird: 'birds', reptile: 'reptiles', insect: 'insects', spider: 'spiders' })[s.g] ||
    (s.ord === 'Isopoda' ? 'crabs' : 'insects'),
  beat: () => 'mammals',
  breath: () => 'mammals',
  one: () => 'mammals',
  dive: () => 'mammals',
  sleep: () => 'mammals',
  hear: () => 'mammals',
  smell: () => 'mammals',
  walk: () => 'mammals',
  see: s => ({ mammal: 'mammals', bird: 'birds', insect: 'insects' })[s.g],
  small: s => (s.g === 'spore' ? 'fungi' : s.g === 'egg' ? 'insects' : s.kind === 'an archaeon' ? 'archaea' : 'bacteria'),
};
// the first lives that have a drawing of the whole living thing: these are drawn whole by their own chain, the rest say so themselves
const all = Object.entries(forms).flatMap(([k, f]) => Object.entries(f.l).map(([l, a]) => [k + '/' + l, a]));
export const WHOLES = [
  'layers/morpho',
  'layers/longhorn',
  'twist/pollia',
  'twist/jewel',
  'bumps/glasswing',
  'movers/cone',
  'jumpers/froghopper',
  'jumpers/lantern',
  'jumpers/leaproach',
  'jumpers/stickhopper',
  'shakers/mouse',
  'shakers/rat',
  'shakers/dog',
  'shakers/bear',
  'bricks/abalone',
  'bricks/oyster',
  'bricks/topshell',
  ...all.filter(([, a]) => a.body).map(([i]) => i),
  ...Object.keys(BODY),
];
