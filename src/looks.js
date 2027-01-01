// How to draw an animal of which only the weight is known, and sometimes the length: its family says how it is built ≈.
// Everything is a share of half the depth of its trunk (legs, neck, head …) or of half its length (insects and their kin).
import './draw/beasts.js';
import './draw/birds.js';
import { stand } from './laws/birds.js';
import { winged, BODY } from './bodies.js';
import { insect, inkOf } from './insects.js';
import BUILD from './data/build.json';
import { gaitOf } from './gait.js';
const PI43 = (4 / 3) * Math.PI,
  SEAROUND = 3.1; // the volume of a whale: this × half its length³ × (depth ÷ length)², measured on its drawing
// stance (0 on its toes, 1 crouched, 2 upright, 3 long arms, 4 legs out to the side, 5 fins, 6 hanging, 7 on its knuckles), length of the trunk, legs, neck, how
// steep the neck is, head, snout, ears (below 0: pointed), tail (below 0: carried up), how thick, coat (0 hair, 0.2 hair and a hump, 1 short, 2 spines, 3 bands, 4 scales), how much larger the hind end
const MOUSE = [1, 1.35, 0.34, 0.12, 0.15, 0.62, 0.5, 0.5, 2.9, 0.07, 0, 0.5],
  VOLE = [1, 1.45, 0.3, 0.08, 0.1, 0.64, 0.32, 0.2, 0.9, 0.07, 0, 0.4],
  DIG = [1, 1.55, 0.2, 0.05, 0.05, 0.74, 0.3, 0, 0.45, 0.1, 0, 0.2],
  DOG = [0, 1.55, 1.75, 0.75, 0.75, 0.6, 0.72, -0.46, 1.9, 0.17, 0, 0.1],
  CAT = [0, 1.75, 1.4, 0.5, 0.6, 0.64, 0.24, -0.33, 2.3, 0.17, 0, 0.2],
  WEASEL = [0, 2.7, 0.75, 0.85, 0.3, 0.62, 0.34, 0.26, 1.7, 0.22, 0, 0.2],
  CIVET = [0, 2.2, 0.95, 0.6, 0.35, 0.54, 0.5, 0.3, 2.7, 0.2, 0, 0.2],
  DEER = [0, 1.35, 2.3, 1.25, 1.0, 0.48, 0.72, -0.52, 0.5, 0.1, 1, 0.1],
  MONKEY = [3, 1.35, 1.3, 0.2, 0.7, 0.72, 0.2, 0.24, 3.2, 0.11, 0, 0.1],
  LEMUR = [3, 1.35, 1.15, 0.2, 0.6, 0.66, 0.4, 0.42, 3.3, 0.17, 0, 0.3],
  POSSUM = [1, 1.45, 0.55, 0.15, 0.3, 0.64, 0.42, 0.5, 2.7, 0.18, 0, 0.3],
  ROO = [2, 1.7, 1.6, 0.5, 1.1, 0.46, 0.55, 0.85, 3.0, 0.27, 0, 0.8],
  JERBOA = [2, 1.25, 1.1, 0.15, 0.9, 0.62, 0.4, 0.55, 3.8, 0.08, 0, 0.7],
  LIZARD = [4, 2.0, 0.8, 0.3, 0.15, 0.56, 0.36, 0, 4.4, 0.36, 1, 0.1];
const by = (row, o) => row.map((x, i) => o[i] ?? x);
const FAMILY = {
  Canidae: DOG,
  Hyaenidae: by(DOG, { 1: 1.45, 6: 0.55, 8: 1.1 }),
  Felidae: CAT,
  Ursidae: [0, 1.35, 1.0, 0.45, 0.15, 0.62, 0.5, 0.32, 0.15, 0.1, 0, 0.1],
  Procyonidae: [0, 1.4, 0.95, 0.3, 0.3, 0.55, 0.42, 0.35, 1.9, 0.28, 0, 0.3],
  Ailuridae: [0, 1.5, 0.95, 0.3, 0.3, 0.64, 0.25, 0.5, 2.4, 0.32, 0, 0.3],
  Mephitidae: by(WEASEL, { 1: 1.7, 8: -1.9, 9: 0.4 }),
  Phocidae: [5, 2.2, 0, 0.3, 0.15, 0.58, 0.2, 0, 0, 0.1, 1, 0],
  Otariidae: [5, 2.1, 0, 1.0, 0.7, 0.5, 0.26, 0.1, 0, 0.1, 1, 0],
  Odobenidae: [5, 1.9, 0, 0.55, 0.45, 0.42, 0.24, 0, 0, 0.1, 10, 0],
  Elephantidae: [0, 1.25, 1.45, 0.2, 0.35, 0.62, 0.1, 0, 0.9, 0.05, 5, 0.1],
  Rhinocerotidae: [0, 1.55, 0.95, 0.5, 0.0, 0.46, 0.62, 0.3, 0.7, 0.06, 6, 0.1],
  Hippopotamidae: [0, 1.75, 0.7, 0.3, 0.05, 0.62, 0.72, 0.13, 0.35, 0.09, 1, 0],
  Tapiridae: [0, 1.5, 1.1, 0.4, 0.2, 0.48, 0.66, 0.28, 0, 0.1, 1, 0.3],
  Suidae: [0, 1.55, 1.0, 0.3, 0.0, 0.58, 0.85, -0.5, 0.8, 0.06, 1, 0],
  Giraffidae: by(DEER, { 1: 1.2, 2: 2.6, 3: 1.6, 4: 0.95, 8: 1.1, 9: 0.06 }),
  Bovidae: by(DEER, { 3: 1.1, 10: 7.42 }),
  Castoridae: [1, 1.5, 0.35, 0.1, 0.1, 0.56, 0.36, 0.16, 1.2, 0.36, 0, 0.5],
  Herpestidae: by(CIVET, { 1: 2.4, 2: 0.75, 7: 0.17, 8: 2.4, 9: 0.18 }),
  Camelidae: [0, 1.3, 1.95, 1.9, 0.85, 0.4, 0.62, -0.32, 0.8, 0.12, 0, 0],
  Equidae: [0, 1.4, 1.8, 1.35, 0.85, 0.5, 0.78, -0.46, 1.8, 0.14, 1, 0.1],
  Tragulidae: by(DEER, { 2: 1.5, 3: 0.5, 7: 0.5, 11: 0.4 }),
  Cricetidae: by(MOUSE, { 7: 0.42, 8: 2.0 }),
  Sciuridae: [1, 1.45, 0.45, 0.2, 0.35, 0.58, 0.3, 0.34, -2.4, 0.32, 0, 0.5],
  Gliridae: by(MOUSE, { 8: 2.1, 9: 0.24 }),
  Dipodidae: JERBOA,
  Pedetidae: by(JERBOA, { 7: 0.9, 8: 3.2, 9: 0.26 }),
  Bathyergidae: DIG,
  Geomyidae: DIG,
  Spalacidae: DIG,
  Ctenomyidae: by(DIG, { 8: 0.8 }),
  Aplodontiidae: by(DIG, { 7: 0.16, 8: 0.2 }),
  Talpidae: by(DIG, { 6: 0.75 }),
  Chrysochloridae: by(DIG, { 8: 0 }),
  Notoryctidae: by(DIG, { 8: 0.3 }),
  Caviidae: [1, 1.4, 0.6, 0.2, 0.3, 0.6, 0.22, 0.3, 0, 0.1, 0, 0.3],
  Cuniculidae: [0, 1.45, 0.75, 0.2, 0.2, 0.52, 0.5, 0.28, 0, 0.1, 1, 0.5],
  Dasyproctidae: [0, 1.5, 1.05, 0.3, 0.4, 0.46, 0.55, 0.36, 0, 0.1, 1, 0.6],
  Chinchillidae: by(MOUSE, { 7: 0.75, 8: 1.4, 9: 0.2 }),
  Erethizontidae: [1, 1.35, 0.5, 0.1, 0.1, 0.5, 0.4, 0.1, 1.3, 0.24, 2, 0.3],
  Hystricidae: [1, 1.3, 0.55, 0.15, 0.1, 0.52, 0.45, 0.2, 0.4, 0.2, 2, 0.4],
  Leporidae: [1, 1.4, 0.55, 0.2, 0.7, 0.55, 0.28, -1.5, 0.35, 0.26, 0, 0.7],
  Ochotonidae: [1, 1.3, 0.3, 0.05, 0.2, 0.62, 0.3, 0.4, 0, 0.1, 0, 0.3],
  Soricidae: by(MOUSE, { 1: 1.5, 5: 0.5, 6: 0.85, 7: 0.18, 8: 1.8, 11: 0.2 }),
  Erinaceidae: [1, 1.25, 0.28, 0.1, 0, 0.52, 0.6, 0.28, 0.1, 0.06, 2, 0.1],
  Tenrecidae: [1, 1.35, 0.3, 0.1, 0, 0.52, 0.72, 0.26, 0.1, 0.06, 2, 0.1],
  Macroscelididae: by(MOUSE, { 2: 0.75, 5: 0.52, 6: 1.15, 7: 0.62, 8: 2.7 }),
  Didelphidae: by(POSSUM, { 5: 0.56, 6: 0.85, 9: 0.12 }),
  Dasyuridae: by(MOUSE, { 6: 0.72, 7: 0.62, 8: 2.1, 9: 0.13, 11: 0.2 }),
  Myrmecobiidae: by(CIVET, { 6: 0.7, 7: 0.34, 9: 0.3 }),
  Macropodidae: ROO,
  Potoroidae: by(ROO, { 1: 1.45, 2: 1.0, 7: 0.42, 8: 2.4, 9: 0.18 }),
  Phascolarctidae: [3, 1.2, 0.95, 0.1, 0.5, 0.8, 0.22, 0.62, 0, 0.1, 0, 0.1],
  Vombatidae: [0, 1.35, 0.6, 0.1, 0.1, 0.72, 0.3, 0.26, 0, 0.1, 0, 0.1],
  Peramelidae: by(MOUSE, { 2: 0.5, 6: 1.05, 7: 0.42, 8: 1.3, 11: 0.6 }),
  Thylacomyidae: by(MOUSE, { 2: 0.6, 6: 1.0, 7: 1.45, 8: 2.0, 11: 0.6 }),
  Procaviidae: [1, 1.35, 0.55, 0.2, 0.3, 0.58, 0.4, 0.24, 0, 0.1, 0, 0.2],
  Dasypodidae: [1, 1.4, 0.45, 0.1, -0.2, 0.44, 0.85, 0.5, 1.5, 0.17, 3, 0.1],
  Manidae: [0, 1.9, 0.6, 0.35, -0.15, 0.4, 0.8, 0, 3.0, 0.46, 4, 0.1],
  Bradypodidae: [6, 1.35, 1.35, 0.25, 0.6, 0.52, 0.14, 0, 0, 0.1, 0, 0],
  Megalonychidae: [6, 1.35, 1.25, 0.25, 0.6, 0.55, 0.26, 0, 0, 0.1, 0, 0],
  Myrmecophagidae: [0, 1.6, 0.95, 0.5, 0.0, 0.4, 1.7, 0.2, 2.4, 0.5, 0, 0],
  Cyclopedidae: by(POSSUM, { 6: 0.5, 7: 0.1, 8: 3.0 }),
  Orycteropodidae: [0, 1.4, 0.9, 0.4, 0.0, 0.42, 1.25, 0.85, 1.8, 0.34, 1, 0.3],
  Tachyglossidae: [1, 1.3, 0.28, 0.05, -0.1, 0.4, 1.0, 0, 0.1, 0.1, 2, 0.1],
  Ornithorhynchidae: [1, 1.7, 0.2, 0.1, 0.0, 0.52, 0.85, 0, 1.3, 0.38, 0, 0.1],
  Hominidae: by(MONKEY, { 0: 7, 1: 1.5, 2: 1.6, 3: 0.1, 4: 0.35, 5: 0.62, 6: 0.26, 7: 0.3, 8: 0, 11: 0 }),
  Lorisidae: by(LEMUR, { 6: 0.3, 7: 0.3, 8: 0.2 }),
  Galagidae: by(LEMUR, { 6: 0.34, 7: 0.85, 8: 4.0, 11: 0.6 }),
  Tarsiidae: by(LEMUR, { 5: 0.82, 6: 0.14, 7: 0.6, 8: 4.4, 9: 0.06, 11: 0.6 }),
  Cercopithecidae: by(MONKEY, { 6: 0.5, 8: 2.0 }),
  Varanidae: by(LIZARD, { 1: 2.4, 3: 1.0, 4: 0.3, 5: 0.48, 6: 0.62, 8: 5.0 }),
  Scincidae: by(LIZARD, { 2: 0.55, 5: 0.72, 8: 1.2, 9: 0.6, 10: 4 }),
  Agamidae: by(LIZARD, { 1: 1.7, 5: 0.66 }),
  Iguanidae: by(LIZARD, { 1: 1.7, 8: 2.8 }),
  Dactyloidae: by(LIZARD, { 2: 1.25, 5: 0.68, 6: 0.55, 8: 5.2, 9: 0.2 }),
};
for (const f of ['Gekkonidae', 'Eublepharidae', 'Phyllodactylidae', 'Sphaerodactylidae'])
  FAMILY[f] = by(LIZARD, { 1: 1.8, 5: 0.74, 6: 0.28, 8: 3.0 });
const ORDER = {
  Rodentia: MOUSE,
  Carnivora: CIVET,
  Primates: LEMUR,
  Artiodactyla: DEER,
  Diprotodontia: POSSUM,
  Scandentia: by(POSSUM, { 6: 0.75, 7: 0.26, 9: 0.26 }),
  Squamata: LIZARD,
};
FAMILY.Mustelidae = WEASEL;
FAMILY.Cebidae = FAMILY.Atelidae = FAMILY.Aotidae = MONKEY;
// where one family holds two builds, the genus says which
const GENUS = {
  ...Object.fromEntries(
    'Microtus Myodes Clethrionomys Lemmus Dicrostonyx Synaptomys Phenacomys Arborimus Lagurus Lemmiscus Myopus Arvicola Ellobius Alticola Neofiber Ondatra Alexandromys Stenocranius Chionomys Craseomys'
      .split(' ')
      .map(g => [g, VOLE]),
  ),
  ...Object.fromEntries('Dipodomys Microdipodops Notomys Jaculus Dipus Salpingotus'.split(' ').map(g => [g, JERBOA])),
  ...Object.fromEntries(
    'Marmota Cynomys Spermophilus Urocitellus Ictidomys Xerospermophilus Poliocitellus Otospermophilus Xerus Ammospermophilus Geosciurus'
      .split(' ')
      .map(g => [g, by(FAMILY.Sciuridae, { 7: 0.16, 8: 1.1, 9: 0.18 })]),
  ),
  Vulpes: by(DOG, { 2: 1.45, 6: 0.62, 8: 2.2, 9: 0.27 }),
  Papio: by(MONKEY, { 6: 1.0, 8: 2.0 }),
  Panthera: by(CAT, { 7: 0.3 }),
  ...Object.fromEntries('Mesocricetus Cricetulus Phodopus Cricetus'.split(' ').map(g => [g, by(MOUSE, { 6: 0.26, 7: 0.4, 8: 0.3 })])),
  Lynx: by(CAT, { 7: -0.46, 8: 0.4 }),
  Camelus: by(FAMILY.Camelidae, { 10: 0.2 }),
  Zapus: JERBOA,
  Napaeozapus: JERBOA,
  Echinosorex: by(MOUSE, { 6: 0.95, 7: 0.3, 8: 2.0 }),
  Hylomys: by(MOUSE, { 6: 0.95, 7: 0.3, 8: 0.5 }),
  Geogale: by(MOUSE, { 6: 0.85, 7: 0.4, 8: 1.4 }),
  Microgale: by(MOUSE, { 6: 0.85, 7: 0.34, 8: 2.4 }),
  Limnogale: by(MOUSE, { 6: 0.7, 7: 0.2, 8: 2.2 }),
  Dolichotis: by(DEER, { 2: 1.5, 3: 0.4, 6: 0.55, 8: 0 }),
  Hydrochoerus: by(FAMILY.Caviidae, { 6: 0.62, 7: 0.16 }),
  Enhydra: by(WEASEL, { 1: 2.2, 2: 0.4 }),
  Taxidea: by(WEASEL, { 1: 1.7, 2: 0.55, 8: 0.7 }),
  Meles: by(WEASEL, { 1: 1.7, 2: 0.6, 8: 0.7 }),
  Gulo: by(WEASEL, { 1: 1.6, 2: 0.9 }),
  Giraffa: [0, 1.15, 3.3, 3.5, 1.05, 0.42, 0.8, -0.4, 1.2, 0.05, 11, 0],
  Ovis: by(DEER, { 1: 1.5, 2: 1.5, 3: 0.8, 4: 0.7, 7: -0.36, 8: 0.4, 10: 0 }),
  Capra: by(DEER, { 1: 1.5, 2: 1.6, 3: 0.85, 4: 0.8, 7: -0.4, 8: -0.3, 10: 7.45 }),
  Oreamnos: by(DEER, { 1: 1.5, 2: 1.4, 3: 0.7, 4: 0.7, 7: -0.36, 10: 7.35 }),
  Gazella: by(DEER, { 3: 1.35, 10: 7.42 }),
  Bos: [0, 1.45, 1.5, 0.6, 0.35, 0.56, 0.7, 0.4, 1.5, 0.07, 8.45, 0],
  Ovibos: [0, 1.4, 0.95, 0.4, 0.0, 0.52, 0.6, 0.2, 0, 0.1, 12.3, 0],
};
// a kind that is not built like the rest of its genus
const KIND = {
  'Equus asinus': by(FAMILY.Equidae, { 7: -0.8, 8: 1.5 }),
  'Vulpes zerda': by(DOG, { 2: 1.45, 6: 0.55, 7: -1.05, 8: 2.2, 9: 0.27 }),
  'Ovis canadensis': by(DEER, { 1: 1.45, 2: 1.7, 3: 0.8, 4: 0.7, 7: -0.3, 8: 0.3, 10: 9.5 }),
  'Capra ibex': by(DEER, { 1: 1.5, 2: 1.5, 3: 0.8, 4: 0.75, 7: -0.36, 8: 0.3, 10: 7.92 }),
  'Bos grunniens': [0, 1.45, 1.1, 0.5, 0.1, 0.5, 0.66, 0.3, 1.4, 0.2, 12.5, 0],
  'Bubalus bubalis': [0, 1.5, 1.35, 0.6, 0.25, 0.5, 0.75, 0.4, 1.4, 0.07, 8.8, 0],
};
// what sets a family apart whatever its size ≈: [head, feet, neck, tail]; what each number means stands beside K.walk (src/draw/beasts.js).
// The genus is asked first, then the family, then the order
export const MARKS = Object.fromEntries(
  Object.entries({
    // one hoof, a mane and a tail of long hair; two hooves; cattle with a dewlap and a tuft
    '1 2 1 1': 'Equidae',
    '1 2 1 2': 'Equus_asinus',
    '1 1 0 0': 'Artiodactyla',
    '1 1 2 2': 'Bos Bubalus Ovibos',
    '1 1 0 2': 'Camelus Giraffidae Connochaetes',
    '8 1 0 2': 'Suidae',
    '1 3 0 0': 'Tapiridae',
    '0 5 0 2': 'Elephantidae Rhinocerotidae',
    '9 5 0 0': 'Hippopotamidae',
    // a short face and hidden claws; a long one with a ruff; all other beasts of prey walk on their palms
    '2 3 0 0': 'Felidae',
    '7 3 3 0': 'Canidae Hyaenidae',
    '7 3 3 3': 'Vulpes',
    '7 0 0 0': 'Carnivora Didelphimorphia Dasyuromorphia Scandentia',
    '2 0 0 0': 'Phocidae Otariidae Odobenidae',
    // a naked face that looks ahead, and hands; the others have a wet nose and the eyes of the night
    '3 4 0 0': 'Cercopithecidae Cebidae Atelidae Aotidae Hominidae',
    '4 4 0 0': 'Primates',
    '4 0 0 0': 'Diprotodontia',
    '7 4 0 0': 'Phascolarctidae',
    '1 0 0 0': 'Macropodidae Potoroidae',
    // teeth that gnaw; a plume, a tuft, a paddle; spades to dig with
    '5 0 0 0':
      'Rodentia Lagomorpha Hyracoidea Vombatidae Marmota Cynomys Urocitellus Ictidomys Xerospermophilus Otospermophilus Ammospermophilus',
    '5 0 0 3': 'Sciuridae Gliridae Chinchillidae',
    '5 0 0 2': 'Dipodidae Pedetidae Dipodomys Microdipodops Notomys',
    '5 0 0 4': 'Castoridae',
    '5 6 0 0': 'Geomyidae Bathyergidae Spalacidae Ctenomyidae Aplodontiidae',
    // a long nose that smells its way, and small eyes
    '6 0 0 0': 'Soricomorpha Afrosoricida Erinaceomorpha Eulipotyphla Macroscelidea Peramelemorphia',
    '6 6 0 0': 'Talpidae Chrysochloridae Notoryctidae',
  }).flatMap(([k, w]) => w.split(' ').map(n => [n, k.split(' ').map(Number)])),
);
const PLAIN = [0, 0, 0, 0];
// coats by which everybody knows an animal, drawn as shade: 1 stripes, 2 a mask and a ringed tail, 3 a white back, 4 a striped face, 5 spots, 6 a ringed tail
export const COAT = Object.fromEntries(
  [
    '',
    'Panthera tigris,Hyaena hyaena',
    'Procyon',
    'Mephitis,Spilogale',
    'Meles,Taxidea',
    'Panthera onca,Acinonyx,Leopardus,Genetta,Crocuta',
    'Lemur,Bassariscus,Ailurus',
  ].flatMap((w, i) => w.split(',').map(n => [n, i])),
);
export const marks = s => MARKS[s.n.replace(' ', '_')] || MARKS[s.n.split(' ')[0]] || MARKS[s.fam] || MARKS[s.ord] || PLAIN;
// whales, dolphins and sea cows: depth, beak, fin on the back and where, flipper, how blunt the head, half the tail (shares of half the length); grooves, baleen, paddle ≈
const DOLPHIN = [0.2, 0.17, 0.2, 0.0, 0.26, 0.6, 0.27, 0, 0, 0],
  SEA = {
    Delphinidae: DOLPHIN,
    Phocoenidae: [0.25, 0, 0.12, 0.05, 0.2, 0.6, 0.23, 0, 0, 0],
    Physeteridae: [0.21, 0, 0.04, 0.25, 0.14, 1, 0.27, 0, 0, 0],
    Ziphiidae: [0.19, 0.11, 0.08, 0.35, 0.14, 0.45, 0.24, 0, 0, 0],
    Monodontidae: [0.23, 0.02, 0, 0, 0.2, 1, 0.24, 0, 0, 0],
    Balaenopteridae: [0.15, 0, 0.05, 0.5, 0.27, 0.1, 0.27, 1, 1, 0],
    Eschrichtiidae: [0.17, 0, 0, 0, 0.3, 0, 0.25, 0, 1, 0],
    Trichechidae: [0.27, 0, 0, 0, 0.26, 0.9, 0.42, 0, 0, 1],
    Dugongidae: [0.24, 0, 0, 0, 0.24, 0.9, 0.3, 0, 0, 0],
  },
  SEAGENUS = {
    Orcinus: [0.25, 0, 0.3, -0.05, 0.3, 0.7, 0.28, 0, 0, 0],
    Pseudorca: [0.18, 0, 0.15, 0.0, 0.22, 0.75, 0.22, 0, 0, 0],
    Globicephala: [0.21, 0, 0.15, -0.15, 0.34, 1, 0.24, 0, 0, 0],
    Megaptera: [0.19, 0, 0.05, 0.35, 0.62, 0.15, 0.32, 1, 1, 0],
  };
// ticks, mites, a woodlouse, a centipede and a whip spider: kind, then half the width, half the height, legs, feelers, wings or horn, head, all for half the length
const BUG = {
  Ixodida: [6, 0.76, 0.4, 1.15, 0, 0, 0.1],
  Mesostigmata: [6, 0.66, 0.42, 1.1, 0, 0, 0.1],
  Isopoda: [7, 0.52, 0.32, 0.5, 0.6, 0, 0.1],
  Scolopendromorpha: [8, 0.085, 0.06, 0.17, 0.5, 0, 0.1],
  Amblypygi: [10, 0.5, 0.25, 1.9, 2.4, 0, 0.1],
};
Object.assign(BUG, { Sarcoptiformes: BUG.Mesostigmata, Trombidiformes: BUG.Mesostigmata });
const LEGLESS = { Colubridae: 26, Elapidae: 27, Pythonidae: 19, Acrochordidae: 16, Anguidae: 24, Anniellidae: 22, Trogonophidae: 17 };
// what was measured of a kind or of its nearest relatives (data/make/build.py): A arm bones and hand, T tail, E ears, F the forearm of a bat
export const sizesOf = s => BUILD.s[s.n] || {};
// on the tips of its toes, on its toes, or on its palms: how much of the hand lifts it
const TIPS = /^(Artio|Perisso)dactyla$/,
  TOES = /^(Canidae|Felidae|Hyaenidae|Dasyproctidae|Orycteropodidae)$/,
  lift = s => (TIPS.test(s.ord) ? 0.95 : TOES.test(s.fam) ? 0.75 : 0.12);
const row = s => KIND[s.n] || GENUS[s.n.split(' ')[0]] || FAMILY[s.fam] || ORDER[s.ord] || MOUSE,
  onLegs = st => st < 2 || st === 3 || st > 5,
  // one that crouches keeps its arm folded, to about this share of its length ≈
  FOLD = 0.4;
// the parts of its drawing that somebody measured: [part, metres, how near the one measured is (0 itself, 1 its genus, 2 its family), who or how many, sources]
const SAID = { L: 'Length', W: 'Width', F: 'Front wing', H: 'Hind wing', l3: 'Hind leg', an: 'Feelers' };
// the build of the one cicada that was measured, larger or smaller; it fills a little less than half of its box ≈
export const cicada = M => {
  const c = BODY['bumps/cicada'].q,
    r = Math.cbrt(M / 1000 / (0.45 * c.L * c.W * 0.9 * c.W));
  return Object.fromEntries(Object.entries(c).map(([k, v]) => [k, k === 'sort' ? v : v * r]));
};
export function parts(s) {
  const I = s.fam !== 'Cicadidae' && insect(s);
  if (I)
    return Object.keys(SAID).flatMap(k => {
      const f = I.from[k];
      if (!f || (f.lv && !I.long(s.M))) return [];
      const N = [...new Set(f.a.map(d => d.n))],
        x = f.lv ? (k === 'L' ? 1 : I.z[k]) * I.long(s.M) : f.a.reduce((t, d) => t + d[k], 0) / f.a.length / 1e3;
      // the one that was measured may have been heavier or lighter than the one that was weighed for this book
      const m = f.lv || !s.M || f.a.some(d => !d.M) ? 0 : f.a.reduce((t, d) => t + d.M, 0) / f.a.length / 1e6,
        far = m && Math.abs(Math.log(m / s.M)) > 0.15 ? m : 0;
      return [[SAID[k], x, f.lv, N.length > 1 ? N.length : N[0], [...new Set(f.a.flatMap(d => d.by))], far]];
    });
  const m = sizesOf(s),
    L = [];
  if (s.warm && !s.bird && s.ord !== 'Chiroptera' && m.A && onLegs(row(s)[0]))
    L.push(['Legs', m.A[0] + m.A[1], m.A[2], m.A[3], m.A[4] & 2 ? ['limb', 'bone'] : ['limb']]);
  if (m.T) L.push(['Tail', m.T[0], m.T[1], m.T[2], [m.T[3] ? 'south' : 'neon']]);
  if (m.E) L.push(['Ears', m.E[0], m.E[1], m.E[2], ['neon']]);
  if (m.F) L.push(['Forearm', m.F, 0, s.n, ['pan']]);
  return L;
}
const fit = (w, h) => Math.min(5.75 / w, 5.2 / h),
  // a drawing of the whole: q says how many units of it one metre fills
  done = (k, q, P, Q, X, o, zoom = 1.12) => ({
    k,
    q,
    // how it steps, and how long its legs are on the drawing
    ...(o.gait ? { gait: { ...o.gait[0], leg: o.gait[1] } } : {}),
    s: {
      P,
      Q: Q || [0, 0, 0, 0],
      X: X || [0, 0, 0, 0],
      zoom: zoom * (o.zoom || 1),
      seed: (o.seed || 3) % 97,
      ...(o.cam ? { cam: o.cam } : {}),
      ...(o.Y ? { Y: o.Y } : {}),
    },
  });
// s: a kind (n, fam, ord, g, L where its length is known, bird where its sizes are); M: what it weighs now, in kg
export function look(s, M, o = {}) {
  const V = M / 1000;
  if (s.bird) return stand(s.bird, { M, zoom: o.zoom && 1.12 * o.zoom, cam: o.cam, air: 1 });
  if (s.ord === 'Chiroptera') {
    // the body half as wide as long; the wing from the weight, as the middle bat has it ≈ (Norberg & Rayner 1987)
    const b = Math.cbrt(V / (PI43 * 1.75 * 1.25)),
      H = 0.5 * 1.2 * M ** 0.32 * (sizesOf(s).F ? sizesOf(s).F / (BUILD.bat * Math.cbrt(s.M)) : 1), // longer in the arm, wider in the wing
      A = 0.2 * M ** 0.64,
      q = Math.min(3.25 / H, 2.7 / (4.2 * b)),
      fruit = s.fam === 'Pteropodidae';
    return done(
      'bat',
      q,
      [1.75 * b * q, b * q, H * q, (A / H / 2) * 1.25 * q],
      [
        (fruit ? 0.6 : s.fam === 'Megadermatidae' ? 2 : 0.95) * b * q,
        (fruit ? 0.55 : 0.2) * b * q,
        /Phyllo|Hippo|Mega/.test(s.fam) ? 1 : 0,
        (fruit ? 0 : 1.3) * b * q,
      ],
      0,
      o,
    );
  }
  if (s.ord === 'Testudines') {
    const a = Math.cbrt(V / (PI43 * 0.78 * 0.42 * 0.72)),
      q = fit(3.1 * a, 1.4 * a);
    return done('turtle', q, [a * q, 0.78 * a * q, 0.5 * a * q, 0.3 * a * q], 0, 0, o);
  }
  const sea = SEAGENUS[s.n.split(' ')[0]] || SEA[s.fam];
  if (sea) {
    const [k, beak, fin, at, flip, blunt, tail, groove, baleen, paddle] = sea,
      a = Math.cbrt(V / (SEAROUND * k * k)),
      q = fit(2 * a * (1.0 + beak / 2), 2.6 * a * Math.max(k, 0.3)) * 1.08;
    return done(
      'whale',
      q,
      [a * q, k * a * q, beak * a * q, fin * a * q],
      [at, flip * a * q, blunt, tail * a * q],
      [groove, baleen, paddle, 0],
      o,
    );
  }
  if (s.fam === 'Hominidae' && s.n.startsWith('Homo ')) {
    // as tall as the middle person of its weight, 22 kg for each m²; made bigger, it keeps its shape
    const H = Math.sqrt(s.M / 22) * Math.cbrt(M / s.M),
      q = 5 / H;
    return done('person', q, [5, 0, 0, 0], 0, 0, { ...o, gait: [gaitOf(s, M), 0.47 * 5] });
  }
  const slim = LEGLESS[s.fam];
  if (slim) {
    // a rod that thins towards both ends, laid in curves: 11.5 units of it
    const D = Math.cbrt(V / ((Math.PI / 4) * slim * 0.66)),
      q = 11.5 / (slim * D);
    return done(
      'snake',
      q,
      [(D / 2) * q, 11.5, (D / 2) * q * (s.fam === 'Pythonidae' ? 0.95 : 0.8), /Python|Elap|Acro/.test(s.fam) ? 1 : 0],
      0,
      0,
      o,
    );
  }
  if (s.ord === 'Araneae') {
    // three spiders are drawn already: one that jumps, a tarantula, and one with thin legs
    const [k, n] = s.fam === 'Salticidae' ? ['jumper', 3.6] : s.fam === 'Theraphosidae' ? ['tarantula', 3.6] : ['spider', 3.1];
    return done(k, n / Math.cbrt(V / 0.16), [0, 0, 0, 0], 0, 0, o, 1);
  }
  if (s.fam === 'Cicadidae') {
    const z = cicada(M),
      q = 1 / winged(z).q;
    return done('winged', q, [z.sort, z.L * q, z.W * q, 0], [z.F * q, z.f * q, z.H * q, z.h * q], 0, o);
  }
  if (s.ord === 'Lepidoptera') {
    // the build of a measured hawkmoth, or of a broader moth ≈
    const hawk = s.fam === 'Sphingidae',
      L = Math.cbrt(V / 0.0212),
      z = {
        sort: hawk ? 1 : 0,
        L,
        F: 1.14 * L * (hawk ? 1 : 1.12),
        f: (hawk ? 0.48 : 0.62) * L,
        H: (hawk ? 0.61 : 0.85) * L,
        h: (hawk ? 0.39 : 0.6) * L,
        W: 0.278 * L,
      },
      q = 1 / winged(z).q;
    return done('winged', q, [z.sort, L * q, z.W * q, 0], [z.F * q, z.f * q, z.H * q, z.h * q], 0, o);
  }
  const I = insect(s);
  if (I) {
    const { k, a, P, Q, X } = inkOf(I);
    return done(k, (2 * a) / I.long(M), P, Q, X, o, 1);
  }
  const B = BUG[s.ord];
  if (B) {
    const [k, w, h, leg, feel, wing, head] = B,
      a = Math.cbrt(V / (PI43 * w * h * (k === 8 ? 1.4 : 0.8))),
      q = Math.min(5.4 / (2 * a * (1 + 0.42 * Math.min(1, feel))), 2.75 / ((leg * 1.02 + 0.65 * w) * a), 4.6 / (2 * a));
    return done('bug', q, [a * q, w * a * q, h * a * q, k], [leg * a * q, feel * a * q, wing * a * q, head * a * q], 0, o);
  }
  const [st, e0, g0, n, na, r, sn, ear0, T0, tt, co, hb] = row(s),
    own = e => Math.cbrt(V / (PI43 * e * (st === 4 ? 0.9 : 0.84) * 1.22)),
    long = e => own(e) * (1.8 * e + Math.cos(na) * (n + 0.55 * r) + 1.1 * r + sn);
  let e = e0;
  if (s.L) {
    // as long as it was measured, for its weight; they are measured stretched out, and stand about a sixth shorter ≈
    const L = 0.84 * s.L * Math.cbrt(M / s.M);
    let [lo, hi] = [0.8 * e0, 1.3 * e0];
    for (let i = 0; i < 40; i++) {
      e = (lo + hi) / 2;
      if (long(e) < L) lo = e;
      else hi = e;
    }
  }
  const b = own(e),
    m = sizesOf(s),
    Y = marks(s),
    z = Math.cbrt(M / s.M),
    a = e * b,
    pt = st === 2 ? -0.92 : st === 7 ? -0.5 : st === 3 || st === 6 ? -0.2 : st === 1 ? -0.06 : 0,
    up = [-Math.sin(pt), Math.cos(pt)],
    fw = [-Math.cos(pt), -Math.sin(pt)],
    // it stands as high as its arm is long, nearly straight, from the shoulder to the ground
    arm = m.A && onLegs(st) && z * (st === 1 ? FOLD * m.A[0] : 0.92 * m.A[0] + lift(s) * m.A[1]),
    g = arm ? Math.max(0.5 * g0, Math.min(2 * g0, (arm - 0.6 * a * fw[1] + 0.3 * b * up[1]) / b - 0.5)) : g0,
    T = m.T ? (z * m.T[0]) / b : Math.abs(T0),
    ear = m.E ? (z * m.E[0]) / 1.12 / b : Math.abs(ear0),
    at = [0, 1].map(i => fw[i] * 0.8 * a + up[i] * 0.22 * b),
    hc = [at[0] - Math.cos(na) * (n + r * 0.55) * b, at[1] + Math.sin(na) * (n + r * 0.55) * b],
    foot = st === 5 ? -1.05 * b : st === 4 ? -0.95 * b : -(0.5 + g) * b - (st === 2 ? 0.62 * a : 0),
    tail = [0, 1].map(i => -fw[i] * 0.9 * a + up[i] * (Y[1] === 1 || Y[1] === 2 ? 0.42 : 0.12) * b),
    x0 = hc[0] - Math.max(r * 1.1 + sn, Math.floor(co) === 5 ? 1.95 * r : 0) * b, // as far as its nose, or its tusks
    x1 = Math.max(tail[0] + (T0 < 0 ? 0.42 : Y[3] === 1 || Y[3] === 2 ? 0.25 : st === 2 ? 0.8 : 0.92) * T * b, a),
    horn = [0, 0, 2.76, 1.4][Math.max(0, Math.floor(co) - 5)] || 0,
    y1 = Math.max(b, hc[1] + (0.9 * r + ear * 0.9) * b, hc[1] + (0.72 + horn * (co % 1)) * r * b, T0 < 0 ? tail[1] + 0.92 * T * b : 0),
    q = fit(x1 - x0, y1 - foot);
  return done(
    'walk',
    q,
    [a * q, b * q, g * b * q, st + Math.min(0.49, hb / 2)],
    [n * b * q, na, r * b * q, sn * b * q],
    [Math.sign(ear0 || 1) * ear * b * q, Math.sign(T0 || 1) * T * b * q, tt * b * q, co],
    {
      ...(st === 4 ? { cam: [-0.5, 0.62, 11] } : {}),
      // what hops, swims, hangs or crawls does not walk like this
      ...(s.warm !== false && (st < 2 || st === 3 || st > 6)
        ? { gait: [gaitOf(s, M), (fw[1] * 0.6 * a - up[1] * 0.3 * b - foot) * q] }
        : {}),
      ...o,
      Y: [
        Y[0] + 10 * Y[1] + 100 * Y[2] + 1000 * Y[3],
        ((x0 + x1) / 2) * q,
        ((foot + y1) / 2) * q,
        COAT[s.n] || COAT[s.n.split(' ')[0]] || 0,
      ],
    },
  );
}
