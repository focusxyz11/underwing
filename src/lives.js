export const N = (v, d = 0) => v.toLocaleString('en', { minimumFractionDigits: d, maximumFractionDigits: d });
const P = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC';
export const um = v => (v < 0.9995 ? N(v * 1000) + ' nm' : v < 10 ? N(v, 1) + ' µm' : N(v) + ' µm');
export const hue = l =>
  l < 380
    ? 'too short for our eyes'
    : l < 425
      ? 'violet'
      : l < 490
        ? 'blue'
        : l < 505
          ? 'blue-green'
          : l < 565
            ? 'green'
            : l < 590
              ? 'yellow'
              : l < 625
                ? 'orange'
                : l <= 700
                  ? 'red'
                  : 'too long for our eyes';
export const sci = v => (v >= 1e6 ? N(v / 1e6, 1) + ' million' : v >= 1e3 ? N(Math.round(v / 100) * 100) : N(v));
export const mass = k =>
  k < 1e-5
    ? N(k * 1e6, k < 1e-5 ? 1 : 0) + ' mg'
    : k < 1e-3
      ? N(k * 1e6) + ' mg'
      : k < 1
        ? N(k * 1000, k < 0.01 ? 1 : 0) + ' g'
        : N(k, 1) + ' kg';
// group: P plant, I insects and kin, C crab kin, F fish, R reptiles and birds, M mammals, O sponge
export const groups = {
  P: 'Plants',
  I: 'Insects and kin',
  C: 'Crabs and kin',
  F: 'Fish',
  R: 'Birds and reptiles',
  M: 'Mammals',
  S: 'Shells and octopuses',
  O: 'Sponges',
};
// where each one lives in the picture: name, group, x, y, size, mirrored
export const life = {
  oak: ['Oak leaf', 'P', 150, 118, 0.42],
  maple: ['Maple seed', 'P', 262, 150, 0.4],
  cone: ['Pine cone', 'P', 62, 196, 0.4],
  pod: ['Bauhinia pod', 'P', 190, 222, 0.42],
  gecko: ['Gecko', 'R', 98, 322, 0.46],
  spider: ['Wandering spider', 'I', 206, 316, 0.34],
  cicada: ['Cicada', 'I', 330, 235, 0.34],
  humming: ['Hummingbird', 'R', 408, 190, 0.42],
  bamboo: ['Bamboo', 'P', 300, 350, 0.62],
  person: ['You', 'M', 384, 352, 0.56],
  deer: ['Land mammals', 'M', 470, 342, 0.6],
  ptero: ['Pterosaur, extinct', 'R', 566, 200, 0.56],
  morpho: ['Morpho butterfly', 'I', 466, 262, 0.32],
  peacock: ['Peacock', 'R', 590, 322, 0.66],
  monarch: ['Monarch butterfly', 'I', 690, 206, 0.34],
  wheat: ['Wild wheat', 'P', 704, 352, 0.5],
  moth: ['Hawkmoth', 'I', 782, 196, 0.38],
  glasswing: ['Glasswing butterfly', 'I', 752, 286, 0.32],
  hoverfly: ['Hoverfly', 'I', 842, 262, 0.3],
  rose: ['Rose', 'P', 762, 372, 0.42],
  stork: ['Stork’s bill', 'P', 812, 380, 0.4],
  dandelion: ['Dandelion', 'P', 864, 358, 0.46],
  pansy: ['Wild pansy', 'P', 914, 374, 0.4],
  pollia: ['Marble berry', 'P', 962, 356, 0.46],
  skimmer: ['Red dragonfly', 'I', 936, 206, 0.38],
  begonia: ['Begonia', 'P', 1010, 350, 0.42],
  jewel: ['Jewel scarab', 'I', 432, 418, 0.27],
  leafbeetle: ['Leaf beetle', 'I', 538, 420, 0.25],
  hopper: ['Insects’ air pipes', 'I', 655, 416, 0.3],
  springtail: ['Springtail', 'I', 814, 420, 0.26],
  lotus: ['Lotus', 'P', 1090, 262, 0.48],
  tetra: ['Neon tetra', 'F', 1098, 338, 0.34],
  arapaima: ['Arapaima', 'F', 1236, 322, 0.6],
  elephant: ['Elephantnose fish', 'F', 1112, 400, 0.36],
  eel: ['Electric eel', 'F', 1236, 396, 0.5],
  catfish: ['Electric catfish', 'F', 1352, 372, 0.4],
  shark: ['White shark', 'F', 1424, 306, 0.72],
  ray: ['Electric ray', 'F', 1508, 392, 0.4, 1],
  scorpion: ['Scorpion', 'I', 1322, 418, 0.34],
  mantis: ['Mantis shrimp', 'C', 1450, 420, 0.4],
  sponge: ['Sponge', 'O', 1566, 352, 0.5],
  mouse: ['House mouse', 'M', 0, 0, 0.3],
  rat: ['Rat', 'M', 0, 0, 0.3],
  dog: ['Labrador', 'M', 0, 0, 0.4],
  bear: ['Brown bear', 'M', 0, 0, 0.6],
  froghopper: ['Froghopper', 'I', 0, 0, 0.3],
  planthopper: ['Planthopper', 'I', 0, 0, 0.3],
  lantern: ['Lantern bug', 'I', 0, 0, 0.3],
  leaproach: ['Jumping cockroach', 'I', 0, 0, 0.3],
  stickhopper: ['False stick insect', 'I', 0, 0, 0.3],
  octopus: ['Octopus', 'S', 0, 0, 0.4],
  clingfish: ['Clingfish', 'F', 0, 0, 0.3],
  remora: ['Remora', 'F', 0, 0, 0.4],
  midge: ['Net-winged midge', 'I', 0, 0, 0.3],
  abalone: ['Red abalone', 'S', 0, 0, 0.4],
  oyster: ['Pearl oyster', 'S', 0, 0, 0.4],
  topshell: ['Top shell', 'S', 0, 0, 0.4],
  taro: ['Taro', 'P', 0, 0, 0.4],
  earleaf: ['Elephant’s ear', 'P', 0, 0, 0.4],
  mahogany: ['Mahogany seed', 'P', 0, 0, 0.4],
  buddha: ['Buddha coconut seed', 'P', 0, 0, 0.4],
  lungs: ['Lungs', 'M', 0, 0, 0.4],
  pig: ['Pig’s heart', 'M', 0, 0, 0.4],
  bluecrab: ['Blue crab’s leg', 'C', 0, 0, 0.4],
  locust: ['Locust’s leg', 'I', 0, 0, 0.4],
  longhorn: ['Longhorn beetle', 'I', 0, 0, 0.3],
  vulture: ['Bird with air in its bones', 'R', 0, 0, 0.4],
};
/* Each structure: where it sits (its real size sets the depth), what can be moved, its law, and the lives that use it.
   life rows: at x, own k, measured y, range, flags: g = worked backwards or guessed, r = passages of the paper read, never the whole paper; yg = a colour placed by its name; test = nothing here was worked back from the answer */
export const forms = {
  layers: {
    n: 'Thin layers',
    at: [742, 908],
    h: 'Colour with no dye.',
    p: 'Thin layers send back only the light whose waves line up. A bird, a fish, a leaf and a butterfly all do it.',
    x: [100, 240, 150],
    xn: 'one layer to the next',
    xf: v => N(v) + ' nm',
    ticks: [100, 140, 180, 220],
    k: [1.1, 1.8, 1.5],
    kn: 'what fills them',
    kf: k => (k < 1.25 ? 'mostly air' : k < 1.45 ? 'watery' : k < 1.62 ? 'solid' : 'dense'),
    y: [340, 720],
    yn: 'the colour sent back',
    yf: v => N(v) + ' nm',
    yt: [400, 500, 600, 700],
    f: (x, k) => 2 * k * x,
    law: 'colour = 2 × filling × spacing',
    say: (x, k) => [
      hue(2 * k * x)[0].toUpperCase() + hue(2 * k * x).slice(1) + '.',
      'Layers ' +
        N(x) +
        ' nm apart, ' +
        (k < 1.25 ? 'mostly air' : k < 1.45 ? 'watery' : k < 1.62 ? 'solid' : 'dense') +
        ' between: the waves that line up are ' +
        N(2 * k * x) +
        ' nm long.',
    ],
    l: {
      peacock: {
        x: 150,
        k: 1.55,
        y: 530,
        yg: 1,
        t: 'Its green feathers.',
        s: 'Rods 150 nm apart give green, 140 give blue, 165 give yellow. Our simple law gets the order right, but says too blue. The paper’s colours are placed by name ≈.',
        u: ['Zi 2003', P + '240659'],
        dots: [
          [140, 460],
          [165, 580],
        ],
      },
      tetra: {
        x: 163,
        k: 1.5,
        y: 490,
        g: 1,
        t: 'A stripe that changes at night.',
        s: 'About 490 nm by day, 400 nm in the dark. We worked its spacing backwards from the colour.',
        u: ['Gur 2015', 'https://weizmann.ac.il/molgen/gur/sites/molgen.gur/files/2024-10/Gur%20et%20al%202015B.pdf'],
        dots: [[133, 400]],
      },
      begonia: {
        x: 170,
        k: 1.4,
        y: 470,
        yg: 1,
        t: 'A leaf that shines blue in the shade.',
        s: 'The layers inside its green cells are 170 nm apart, give or take 20. Its blue is placed by name ≈.',
        u: ['Jacobs 2016', 'https://repository.essex.ac.uk/18303/'],
      },
      morpho: {
        x: 203,
        k: 1.18,
        y: 480,
        g: 1,
        t: 'Wide gaps, still blue.',
        s: 'Its gaps are air, not solid, so wider ones give the same blue. The filling matters as much as the spacing.',
        u: ['Vukusic 1999', P + '1690093'],
      },
      longhorn: {
        x: 175,
        k: 1.68,
        y: 600,
        test: 1,
        r: 1,
        t: 'Gold when dry, red when wet.',
        s: 'Its layers were measured, so the law can be wrong here. It says 588 nm dry and 662 soaked. One team measured 600 and 662, another 578 and 633. How strongly each layer bends light is from the paper, not measured in the beetle ≈.',
        u: ['Liu 2009', 'https://doi.org/10.1364/oe.17.016183'],
        u2: ['Seo & Lee 2017', P + '5359605'],
        dots: [[190, 662]],
      },
    },
    deep: 'butterfly',
  },
  twist: {
    n: 'Twisted stacks',
    at: [1424, 902],
    h: 'Small twist, colour. Big twist, armour.',
    p: 'Sheets of fibre, each turned a little from the last. One berry, a beetle, a scorpion, a shrimp and a fish.',
    x: [0.1, 200, 0.17],
    log: 1,
    xn: 'height of half a turn',
    xf: um,
    ticks: [0.1, 1, 10, 100],
    zones: [
      [0.123, 0.226, 'shines'],
      [2, 200, 'stops cracks'],
    ],
    say: x =>
      x < 0.123
        ? ['Too tight to see.', 'Half a turn in ' + um(x) + ' sends back light too short for our eyes.']
        : x <= 0.226
          ? [
              hue(3.1 * x * 1000)[0].toUpperCase() + hue(3.1 * x * 1000).slice(1) + '.',
              'Half a turn in ' + um(x) + ' sends back light about ' + N(3.1 * x * 1000) + ' nm long ≈.',
            ]
          : x < 2
            ? ['Nobody here yet.', 'At ' + um(x) + ' it is too big for colour. None of our lives sits here.']
            : ['A crack has to turn.', 'Each sheet points a new way, so a crack must twist as it goes. Half a turn here is ' + um(x) + '.'],
    l: {
      pollia: {
        x: 0.1435,
        g: 1,
        t: 'Blue without a dye.',
        s: 'Its walls send back blue, 445 nm by calculation, with no blue dye. The authors say animals and plants reached this separately.',
        u: ['Vignolini 2012', P + '3465391'],
      },
      jewel: {
        x: 0.171,
        g: 1,
        t: 'Green, but only one way round.',
        s: 'It sends back 530 and 580 nm light that turns in one direction, as its layers do.',
        u: ['Sharma 2009', 'https://hg.gatech.edu/node/46258'],
        dots: [[0.187]],
      },
      scorpion: {
        x: 5,
        rg: [3, 8],
        t: 'The same twist, thirty times bigger.',
        s: 'The layers of its claw go from about 8 µm outside to 3 µm inside. Crabs and lobsters have the same twist.',
        u: ['Greenfeld 2020', 'https://doi.org/10.1038/s41467-019-13978-6'],
      },
      mantis: {
        x: 75,
        rg: [10, 140],
        r: 1,
        t: 'A hammer that doesn’t shatter.',
        s: 'Half a turn is 140 µm where it strikes, and under 10 µm at the back of the club.',
        u: ['Guarín-Zapata 2015', 'https://arxiv.org/abs/1505.04203'],
      },
      arapaima: {
        x: 30,
        g: 2,
        t: 'Scales that hold off piranhas.',
        s: 'Its sheets turn as it stretches, so the scale gives instead of tearing. We have no size yet: this place is a guess.',
        u: ['Zimmermann 2013', 'https://doi.org/10.1038/ncomms3634'],
      },
    },
  },
  bumps: {
    n: 'Rows of bumps',
    at: [1096, 824],
    h: 'One shape, three jobs.',
    p: 'Tiny, they stop glare. Bigger, they keep water off. Bigger still, they help a shark slip through it.',
    x: [0.1, 400, 0.166],
    log: 1,
    xn: 'one bump to the next',
    xf: um,
    ticks: [0.1, 1, 10, 100],
    zones: [
      [0.1, 0.256, 'no glare'],
      [0.27, 60, 'stays dry'],
      [70, 300, 'slips through water'],
    ],
    say: x =>
      x <= 0.256
        ? [
            'Light doesn’t notice it.',
            'Bumps ' + um(x) + ' apart are finer than any colour of light. Glare fades and the surface goes dark.',
          ]
        : x < 0.6
          ? ['Light starts to notice.', 'Above about 256 nm ≈ violet begins to scatter. Now the job is water.']
          : x < 60
            ? ['Water stands on the tips.', 'Bumps ' + um(x) + ' apart hold air below the drop.']
            : x <= 300
              ? ['Bumps become ribs.', um(x) + ' apart, and long. They keep small swirls off the skin.']
              : ['Too coarse.', 'Ribs this wide stir the water up at a shark’s speed.'],
    l: {
      moth: {
        x: 0.166,
        r: 1,
        t: 'Eyes that don’t shine back.',
        s: 'The bumps on this hawkmoth’s eyes are 166 nm apart, under the limit of about 256 ≈. A butterfly’s reach 260, just past it.',
        u: ['ACS Omega 2020', P + '7512438'],
        dots: [[0.204], [0.26]],
      },
      glasswing: {
        x: 0.174,
        r: 1,
        t: 'Wings you can hardly see.',
        s: 'Wax pillars of mixed height, 174 nm apart.',
        u: ['Pomerantz 2021', P + '8340268'],
      },
      cicada: {
        x: 0.193,
        rg: [0.121, 0.265],
        g: 1,
        t: 'One wing, three jobs.',
        s: 'Across 32 species the bumps cut glare, and on some they shed water. On one, they also tear bacteria open. We added gap and width to get the spacing.',
        u: ['Sun 2011', 'https://scispace.com/papers/a-study-of-the-anti-reflection-efficiency-of-natural-nano-5ds2kxlw1c'],
        u2: ['bacteria', P + '3576530'],
      },
      springtail: {
        x: 0.8,
        g: 1,
        r: 1,
        t: 'Dry even in some oils.',
        s: 'It breathes through its skin, so it must never get wet. Its grains are 200 to 300 nm across, and larger drops stand on them at more than 160°. We chose the spacing to give that.',
        u: ['Helbig 2011', P + '3184130'],
      },
      lotus: {
        x: 22.6,
        r: 1,
        t: 'The famous one.',
        s: 'Bumps 22.6 µm apart, covered in wax tubes. Water beads at 162° and rolls away.',
        u: ['Ensikat 2011', 'https://doi.org/10.3762/bjnano.2.19'],
      },
      pansy: {
        x: 24.9,
        r: 1,
        t: 'As dry as a lotus, with no wax tubes.',
        s: 'Tall, sharp bumps with fine folds. Water beads at 169° and rolls off below 5°.',
        u: ['Schulte 2011', 'https://doi.org/10.3762/bjnano.2.27'],
      },
      rose: {
        x: 31.1,
        r: 1,
        t: 'Almost the same, but it holds the drop.',
        s: 'Its bumps are lower and wider apart. Water beads, yet the petal must tilt 44° before it goes.',
        u: ['Schulte 2011', 'https://doi.org/10.3762/bjnano.2.27'],
      },
      taro: {
        x: 20.8,
        g: 1,
        t: 'As dry as a lotus, with fewer bumps.',
        s: '2,662 bumps on each mm², so about 20.8 µm apart. Water beads at 165°. A drop pulls about three times harder than on a lotus.',
        u: ['Ensikat 2011', 'https://doi.org/10.3762/bjnano.2.19'],
      },
      earleaf: {
        x: 24,
        g: 1,
        t: 'Bumps alone are not enough.',
        s: '2,002 bumps on each mm², but folds and a film instead of wax tubes. Water beads at 157°, yet a drop clings about eight times harder than on a lotus.',
        u: ['Ensikat 2011', 'https://doi.org/10.3762/bjnano.2.19'],
      },
      shark: {
        x: 180,
        rg: [77, 204],
        r: 0,
        t: 'Two rib sizes for two speeds.',
        s: 'The ribs were measured: narrow ones 77 to 102 µm apart, wide ones about twice that. The speeds were worked out from them: the wide suit cruising at 2.3 m/s, the narrow a 5.1 m/s chase.',
        u: ['Sayama 2024', P + '11296518'],
      },
    },
    deep: 'lotus',
    deep2: 'shark',
  },
  hairs: {
    n: 'Split hairs',
    at: [214, 852],
    h: 'Heavier animals, finer hairs.',
    p: 'A fly, a beetle, a spider and a gecko all walk on ceilings. The heavier the animal, the more its hairs split.',
    x: [1e-6, 0.1, 8e-5],
    log: 1,
    xn: 'body weight',
    xf: mass,
    ticks: [1e-6, 1e-4, 1e-2],
    y: [2e3, 3e7],
    ylog: 1,
    yn: 'hair tips on each mm²',
    yf: sci,
    yt: [1e4, 1e5, 1e6, 1e7],
    f: x => 10 ** (13.8 + 0.699 * Math.log10(x)) / 1e6,
    law: 'tips = 10^13.8 × weight^0.7',
    say: x => [
      sci(10 ** (13.8 + 0.699 * Math.log10(x)) / 1e6) + ' tips on each mm².',
      'That is what the measured line gives for ' + mass(x) + '. Fewer are drawn here.',
    ],
    l: {
      hoverfly: { x: 8e-5, t: '80 mg, on big soft tips.', s: 'Fly tips are about 1.6 µm in radius.', u: ['Arzt 2003', P + '196850'] },
      leafbeetle: {
        x: 1e-5,
        g: 1,
        t: 'Small beetle, coarse hairs.',
        s: 'Beetles sit on the same line as geckos. Its weight is our estimate.',
        u: ['Arzt 2003', P + '196850'],
      },
      spider: {
        x: 0.003,
        g: 1,
        t: 'Spiders fit too.',
        s: 'Eight legs, the same rule. Its weight is our estimate.',
        u: ['Arzt 2003', P + '196850'],
      },
      gecko: {
        x: 0.05,
        g: 1,
        t: 'The heaviest, and the finest.',
        s: 'Lizard tips are only about 0.3 µm. But two geckos 1,000 times apart in weight differed just twofold, so inside one family the rule is weaker.',
        u: ['Arzt 2003', P + '196850'],
        u2: ['the exception', P + '2141822'],
      },
    },
    deep: 'gecko',
  },
  movers: {
    n: 'Damp movers',
    at: [470, 748],
    h: 'They move when they are dead.',
    p: 'Stiff fibres swell sideways, not along. The way they lean decides the motion: bend, coil or twist.',
    x: [0, 45, 0],
    xn: 'how far the fibres lean',
    xf: v => N(v) + '°',
    ticks: [0, 15, 30, 45],
    k: [0, 1, 0.8],
    kn: 'dryness',
    kf: k => (k < 0.2 ? 'wet' : k < 0.6 ? 'drying' : 'dry'),
    free: 1,
    zones: [
      [0, 6, 'bends'],
      [7, 36, 'coils'],
      [37, 45, 'twists'],
    ],
    say: (x, k) =>
      x < 6.5
        ? ['It bends.', 'Fibres straight along: ' + (k < 0.2 ? 'wet, it lies flat.' : 'drying curls it like a page.')]
        : x < 36.5
          ? ['It coils.', 'Fibres leaning ' + N(x) + '°: ' + (k < 0.2 ? 'wet, it straightens.' : 'drying winds it like a spring.')]
          : ['It twists.', 'Fibres crossing near 45°: ' + (k < 0.2 ? 'wet, it lies flat.' : 'drying turns it like a ribbon.')],
    l: {
      cone: {
        x: 0,
        t: 'Scales that open in dry air.',
        s: 'The outer side shrinks more than the inner, so each scale bends out and lets the seeds go.',
        u: ['Dawson 1997', 'https://www.nature.com/articles/37745.pdf'],
      },
      dandelion: {
        x: 0,
        t: 'Closed in fog, open in sun.',
        s: 'The base of the fluff swells in damp air and folds it shut.',
        u: ['Seale 2022', 'https://elifesciences.org/articles/81962'],
      },
      wheat: {
        x: 0,
        t: 'A seed that pushes into soil.',
        s: 'Its two long bristles bend apart by day and close by night.',
        u: ['review', 'https://www.doi.org/10.1038/S41578-020-00251-2'],
      },
      stork: {
        x: 18,
        g: 1,
        t: 'It drills itself into the ground.',
        s: 'One layer of leaning fibres winds into a spring. The 18° here is a guess.',
        u: ['Abraham 2012', P + '3284132'],
      },
      pod: {
        x: 45,
        t: 'It twists until it bursts.',
        s: 'Two layers of fibres nearly cross. As the pod dries, the halves wrench apart.',
        u: ['Armon 2011', 'https://doi.org/10.1126/science.1203874'],
      },
    },
    deep: 'cone',
  },
  cells: {
    n: 'Cells in a row',
    at: [1372, 706],
    h: 'Weak cells, stacked.',
    p: 'One cell gives about an eighth of a volt. Fish from separate families each found this; Darwin already puzzled over it.',
    x: [4, 12000, 6825],
    log: 1,
    xn: 'cells in a row',
    xf: v => N(v),
    ticks: [10, 100, 1000, 10000],
    k: [0.05, 0.15, 0.126],
    kn: 'each cell',
    kf: k => N(k * 1000) + ' mV',
    y: [0.4, 1800],
    ylog: 1,
    yn: 'volts',
    yf: v => N(v, v < 10 ? 1 : 0) + ' V',
    yt: [1, 10, 100, 1000],
    f: (x, k) => x * k,
    law: 'volts = cells × one cell',
    say: (x, k) => [
      N(x * k, x * k < 10 ? 1 : 0) + ' volts.',
      N(x) + ' cells of ' + N(k * 1000) + ' mV each, one behind the other. Fewer are drawn here.',
    ],
    l: {
      eel: {
        x: 6825,
        y: 860,
        g: 1,
        t: '860 volts.',
        s: 'The strongest measured. We worked every fish’s count of cells backwards from its volts.',
        u: ['phys.org 2019', 'https://phys.org/news/2019-09-species-electric-eel-highest-voltage.pdf'],
      },
      catfish: {
        x: 2778,
        y: 350,
        g: 1,
        t: '350 volts, on the other side of the world.',
        s: 'An African fish, no close cousin of the eel.',
        u: ['Wikipedia', 'https://www.wikipedia.org/wiki/Malapteruridae'],
      },
      ray: {
        x: 437,
        y: 55,
        g: 1,
        t: 'Low volts, in salt water.',
        s: 'It usually gives 50 to 60 V, though 220 V has been measured. Salt water carries current well, so it can do with far fewer cells in a row than an eel.',
        u: ['Guinness World Records', 'https://www.guinnessworldrecords.com/world-records/112208-most-powerful-electric-marine-fish'],
      },
      elephant: {
        x: 8,
        y: 1,
        g: 1,
        t: 'For seeing, not stunning.',
        s: 'A volt or so ≈, to feel its way in muddy water.',
        u: ['Wikipedia', 'https://en.wikipedia.org/wiki/Electrocyte'],
      },
    },
    deep: 'eel',
  },
  wings: {
    n: 'Spinning wings',
    at: [716, 560],
    h: 'A seed, an insect and a bird spin alike.',
    p: 'Drop a maple seed, or a wing with no owner, and it starts to turn by itself. Spinning slows the fall.',
    x: [0.07, 45, 2.09],
    log: 1,
    xn: 'weight on each m² of wing',
    xf: v => N(v, v < 10 ? 2 : 1) + ' N',
    ticks: [0.1, 1, 10],
    k: [0.4, 1.6, 0.761],
    kn: 'how well it brakes',
    kf: k => N(k, 2),
    y: [0.2, 6],
    ylog: 1,
    yn: 'falling speed',
    yf: v => N(v, v < 1 ? 2 : 1) + ' m/s',
    yt: [0.3, 1, 3],
    f: (x, k) => k * Math.sqrt(x),
    fit: x => 0.9345 * x ** 0.2717,
    law: 'speed = brake × √load',
    say: (x, k) => [
      'Falling at ' + N(k * Math.sqrt(x), 2) + ' m/s.',
      'That is the maple seed’s rule at ' + N(x, 2) + ' N. The dotted line is what the measured wings really do.',
    ],
    l: {
      maple: {
        x: 2.09,
        y: 1.1,
        t: 'The one the rule was set from.',
        s: 'It matches because we made it match. The others are the test.',
        u: ['animal wings study', 'https://escholarship.org/uc/item/17h2f1f7'],
      },
      humming: {
        x: 1.0,
        y: 1.2,
        t: 'A feathered wing spins too.',
        s: 'It fell at 1.2 m/s; the maple’s rule says 0.76. With weight added, it fell slower than the rule.',
        u: ['animal wings study', 'https://escholarship.org/uc/item/17h2f1f7'],
        dots: [
          [16, 2],
          [33.5, 2.4],
        ],
      },
      mahogany: {
        x: 2.8,
        y: 1.0,
        rough: [0.9, 1.2],
        t: 'A heavier seed on a longer wing.',
        s: 'Three seeds weighed 0.39 to 0.54 g on wings 8 to 9 cm long. Read by eye from a graph, they fell at about 0.9 to 1.2 m/s ≈; the rule says 1.27.',
        u: ['Seeds, 2026', 'https://arxiv.org/abs/2603.08746'],
      },
      buddha: {
        x: 4.49,
        y: 1.5,
        rough: [1.3, 1.7],
        t: 'The heaviest load of the seeds here.',
        s: 'Three seeds weighed 0.76 to 0.87 g on wings about 7.7 cm long. Read by eye from a graph, they fell at about 1.3 to 1.7 m/s ≈; the rule says 1.61.',
        u: ['Seeds, 2026', 'https://arxiv.org/abs/2603.08746'],
      },
      monarch: {
        x: 0.4,
        y: 0.5,
        t: 'The best match.',
        s: 'It fell at 0.5 m/s, and the rule says 0.48.',
        u: ['animal wings study', 'https://escholarship.org/uc/item/17h2f1f7'],
      },
      skimmer: {
        x: 0.2,
        y: 0.6,
        t: 'Light wings fall too fast.',
        s: 'It fell at 0.6 m/s; the rule says 0.34. Something else matters for very light wings.',
        u: ['animal wings study', 'https://escholarship.org/uc/item/17h2f1f7'],
        dots: [
          [0.2, 0.6],
          [0.1, 0.6],
          [0.1, 0.5],
          [0.3, 0.6],
          [0.5, 0.8],
          [0.6, 0.8],
        ],
      },
      moth: {
        x: 1.0,
        y: 0.6,
        t: 'Slower than the rule.',
        s: 'It fell at 0.6 m/s; the rule says 0.76.',
        u: ['animal wings study', 'https://escholarship.org/uc/item/17h2f1f7'],
      },
      hoverfly: {
        x: 0.9,
        y: 1.5,
        t: 'Twice as fast as the rule.',
        s: 'It fell at 1.5 m/s; the rule says 0.72. The bluet damselfly misses by more: 0.6 against 0.24.',
        u: ['animal wings study', 'https://escholarship.org/uc/item/17h2f1f7'],
      },
    },
    deep: 'maple',
  },
  branches: {
    n: 'Branching pipes',
    at: [1076, 628],
    h: 'How thin is each new branch?',
    p: 'Blood, air, sap and seawater all travel in pipes that split. A rule from 1926 says the cheapest number is 3.',
    x: [1.9, 3.1, 2.42],
    xn: 'branching number',
    xf: v => N(v, 2),
    ticks: [2, 2.5, 3],
    y: [66, 84],
    yn: 'width of each branch',
    yf: v => N(v) + '%',
    yt: [70, 75, 80],
    f: x => 100 * 2 ** (-1 / x),
    law: 'widthⁿ is shared between branches',
    say: x => [
      'Each branch keeps ' + N(100 * 2 ** (-1 / x)) + '% of the width.',
      x > 2.94
        ? 'At 3, pushing the flow costs least.'
        : x < 2.06
          ? 'At 2, the pipes together stay equally wide.'
          : 'Between the two rules: equal width at 2, cheapest flow at 3.',
    ],
    l: {
      sponge: {
        x: 2,
        g: 1,
        t: 'Water canals.',
        s: 'About 2, so the canals together never narrow.',
        u: ['compiled 2026', 'https://arxiv.org/abs/2604.10476'],
      },
      hopper: {
        x: 2.25,
        g: 1,
        t: 'Air pipes, not blood.',
        s: 'Insects breathe through branching tubes, about 2.25.',
        u: ['compiled 2026', 'https://arxiv.org/abs/2604.10476'],
      },
      lungs: {
        x: 2.85,
        t: 'Close to the cheapest number.',
        s: 'The airways measure 2.85, near the ideal 3. Among our lives, only this one comes so close.',
        u: ['compiled 2026', 'https://arxiv.org/abs/2604.10476'],
      },
      pig: {
        x: 2.7,
        rg: [2.5, 2.9],
        t: 'Another heart, another number.',
        s: 'Its arteries measure 2.70, give or take 0.20. People’s measure 2.42.',
        u: ['compiled 2026', 'https://arxiv.org/abs/2604.10476'],
      },
      person: {
        x: 2.42,
        rg: [2.17, 2.67],
        t: 'The arteries on your own heart.',
        s: 'Nine studies of people come to 2.42, clearly below 3. Brain arteries come closer, at 2.9, but vary widely.',
        u: ['coronary study', P + '11380967'],
        dots: [[2.9]],
      },
      oak: {
        x: 2.25,
        rg: [2, 2.5],
        g: 1,
        off: 1,
        t: 'Leaf veins.',
        s: '2.0 to 2.5. The pipes in wood run from 2.2 to 3.0. The leaf drawn is any leaf.',
        u: ['compiled 2026', 'https://arxiv.org/abs/2604.10476'],
      },
    },
    deep: 'leaf',
  },
  tubes: {
    n: 'Hollow tubes',
    at: [272, 570],
    h: 'Hollow, but not too hollow.',
    p: 'For the same strength, a wider, thinner tube weighs less. Fill it with marrow, and there is a best thickness.',
    x: [1, 20, 2],
    log: 1,
    xn: 'radius ÷ wall',
    xf: v => N(v, 1),
    ticks: [1, 2, 5, 10, 20],
    k: [0, 0.6, 0.5],
    kn: 'inside it',
    kf: k => (k < 0.08 ? 'air' : k < 0.4 ? 'light marrow' : 'marrow'),
    y: [0.22, 1.35],
    yn: 'weight, against a solid rod',
    yf: v => N(100 * v) + '%',
    yt: [0.5, 1],
    f: (x, k) => {
      const q = 1 - 1 / x;
      return (1 - q * q + k * q * q) / (1 - q ** 4) ** (2 / 3);
    },
    law: 'the lightest tube of equal strength',
    say: (x, k) => {
      const q = 1 - 1 / x,
        w = (100 * (1 - q * q + k * q * q)) / (1 - q ** 4) ** (2 / 3);
      return [
        N(w) + '% of a solid rod.',
        k < 0.08
          ? 'With only air inside, thinner always wins, until the wall buckles.'
          : w > 100
            ? 'So much marrow that a solid rod would be lighter.'
            : 'With marrow inside, the lightest is near 2.7 ≈.',
      ];
    },
    l: {
      deer: {
        x: 2,
        rg: [1, 3.7],
        k: 0.5,
        t: 'Marrow inside, thick walls.',
        s: '228 bones from 56 species: most sit near 2. Our sum, which used none of them, says 2.7.',
        u: ['Alexander 1992', 'https://biblio.naturalsciences.be/associated_publications/bjz/122-1/bjz_122_mcneill_alexander_23-29.pdf'],
      },
      ptero: {
        x: 8,
        rg: [3, 20],
        k: 0,
        g: 1,
        r: 1,
        t: 'Air inside, walls like paper.',
        s: 'Wing bones run from 3 to 10, some to 20. With no marrow to carry, thinner keeps paying.',
        u: ['Jiang 2023', P + '10709016'],
      },
      bluecrab: {
        x: 8.3,
        k: 0.5,
        t: 'A skeleton worn outside.',
        s: 'Its leg measures 8.3, between the best for bending, 10, and the best for a straight push, 4.3.',
        u: ['Taylor & Dirks 2012', P + '3481597'],
      },
      locust: {
        x: 11.04,
        k: 0.5,
        t: 'The thinnest wall for its width.',
        s: 'The shin of its jumping leg measures 11. The best for bending would be 7.2.',
        u: ['Taylor & Dirks 2012', P + '3481597'],
      },
      vulture: {
        x: 5,
        k: 0,
        t: 'Hollow, and full of air.',
        s: 'In bird bones filled with air, the hole takes about 80% of the width. In those with marrow it takes 65%.',
        u: ['Meyers group', 'https://meyersgroup.ucsd.edu/papers/journals/Meyers%20444.pdf'],
      },
      bamboo: {
        x: 2.67,
        k: 0,
        g: 1,
        t: 'A plant that found the tube.',
        s: 'Air inside and a strong rind. The width and wall here are our own example.',
        u: ['Dixon 2014', P + '4233722'],
      },
    },
    deep: 'bamboo',
  },
  shakers: {
    n: 'Wet shakers',
    at: [0, 0],
    h: 'Small bodies must shake faster.',
    p: 'A wet animal can lose its warmth. So it whips its loose skin round until the water flies off.',
    x: [3, 40, 4.6],
    log: 1,
    xn: 'shakes a second',
    xf: v => N(v, v < 10 ? 1 : 0) + ' shakes a second',
    l: {
      mouse: {
        x: 29,
        t: '29 shakes a second.',
        s: 'Its body is so small that it has to shake six times as fast as a dog.',
        u: ['Dickerson 2012', P + '3481573'],
      },
      rat: {
        x: 17.9,
        t: 'The one they dried and weighed.',
        s: 'Ten live rats kept 31% of their water after shaking, give or take 12. Our sum says 33%.',
        u: ['Dickerson 2012', P + '3481573'],
      },
      dog: {
        x: 4.6,
        t: 'The shake we all know.',
        s: 'About 70% of the water is gone in seconds. Drying by warmth alone would cost a fifth of a day’s food.',
        u: ['Dickerson 2012', P + '3481573'],
      },
      bear: {
        x: 4,
        t: 'Slow, wide and just as good.',
        s: 'Ten thousand times heavier than the mouse, with about a third of its whip.',
        u: ['Dickerson 2012', P + '3481573'],
      },
    },
  },
  jumpers: {
    n: 'Spring legs',
    at: [0, 0],
    h: 'Wind it slowly, let it go at once.',
    p: 'Muscle is too slow for a jump like this. So the body bends a spring first, and the spring does the jumping.',
    x: [5, 800, 547],
    log: 1,
    xn: 'pull at take-off',
    xf: v => N(v) + '× gravity',
    l: {
      froghopper: {
        x: 547,
        t: 'It leaves the ground in under a thousandth of a second.',
        s: 'It weighs 12 mg and jumps 70 cm high, 115 times its length.',
        u: ['Burrows 2006', 'https://doi.org/10.1242/jeb.02539'],
      },
      planthopper: {
        x: 719,
        t: 'The hardest kick here.',
        s: 'It feels 719 times its own weight and lands 1.1 m away.',
        u: ['Burrows 2009', 'https://doi.org/10.1242/jeb.032326'],
      },
      lantern: {
        x: 77,
        t: 'Far heavier, just as fast.',
        s: 'It is about 36 times heavier than a froghopper, and leaves the ground at the same speed.',
        u: ['Burrows 2021', P + '8714067'],
      },
      leaproach: {
        x: 23,
        t: 'A cockroach that learned to jump.',
        s: 'It weighs 17 mg by its energy and speed, and leaps 48 times its length.',
        u: ['Picker 2012', P + '3367741'],
      },
      stickhopper: {
        x: 16.8,
        t: 'The slowest take-off of the five.',
        s: 'A 0.28 g male takes 30 ms to leave the ground and lands 90 cm away.',
        u: ['Burrows & Wolf 2002', 'https://doi.org/10.1242/jeb.205.11.1519'],
      },
    },
  },
  suckers: {
    n: 'Suckers',
    at: [0, 0],
    h: 'It is the sea that pushes.',
    p: 'A sucker does not pull. It lowers the pressure inside, and the water outside presses it on.',
    x: [10, 300, 40],
    log: 1,
    xn: 'pressure drop',
    xf: v => N(v) + ' kPa',
    l: {
      octopus: {
        x: 121,
        t: 'More than the whole weight of the air.',
        s: 'Its suckers drop the pressure by 121 kPa on average, and one got to 271 on glass. That is past empty: the water itself is being stretched.',
        u: ['Smith 1996', 'https://cob.silverchair.com/jeb/article-pdf/199/4/949/3390371/jexbio_199_4_949.pdf'],
      },
      clingfish: {
        x: 35,
        rg: [20, 50],
        t: 'It holds on to rough, slimy rock.',
        s: 'It holds with 80 to 230 times its weight. Fine hairs at the rim, 0.2 µm thick, seal the cracks.',
        u: ['Wainwright 2013', P + '3645053'],
      },
      remora: {
        x: 20,
        t: 'A back fin turned into a disc.',
        s: 'It rides sharks and whales. Its disc holds with 10 to 20 N, even though the pressure drop is small.',
        u: ['Fish 2007', 'https://health-sciences.wcupa.edu/sciences-mathematics/biology/fFish/documents/2007MMSRemoraRemoval.pdf'],
      },
      midge: {
        x: 40.5,
        rg: [13, 68],
        t: 'Six suckers in a waterfall.',
        s: 'This insect grub lives in streams of 3 m/s. Each sucker is a quarter of a millimetre wide and holds 1.9 mN.',
        u: ['Kang 2021', 'https://elifesciences.org/articles/63250'],
      },
    },
  },
  bricks: {
    n: 'Brick walls',
    at: [0, 0],
    h: 'Chalk that bends.',
    p: 'Mother of pearl is 95% chalk. But its plates can slide, so a crack has to pull thousands of them out.',
    x: [0.2, 0.9, 0.5],
    xn: 'plate thickness',
    xf: v => N(v, 1) + ' µm',
    l: {
      abalone: {
        x: 0.5,
        rg: [0.2, 0.9],
        g: 1,
        t: 'A thousand times tougher than its chalk.',
        s: 'Plates about 7 µm long and 0.2 to 0.9 µm thick, with a glue layer of 20 to 30 nm.',
        u: ['Barthelat & Espinosa 2007', 'https://www.colorado.edu/lab/barthelat/sites/default/files/attached-files/nacreem2007_0.pdf'],
      },
      oyster: {
        x: 0.5,
        rg: [0.2, 0.9],
        g: 1,
        t: 'Its joints are six times tougher.',
        s: 'Pulling its plates apart takes 69 J/m². For the abalone it takes 11. The glue alone takes about 1 at most in both: the rest is plates rubbing past each other. We borrow the abalone’s plate sizes.',
        u: ['Khayer Dastjerdi 2013', 'https://www.colorado.edu/lab/barthelat/sites/default/files/attached-files/jmbbm2012.pdf'],
      },
      topshell: {
        x: 0.5,
        rg: [0.2, 0.9],
        g: 1,
        t: 'The toughest joints of the three.',
        s: 'Pulling its plates apart takes 205 J/m², and breaking through takes about 700. We borrow the abalone’s plate sizes.',
        u: ['Khayer Dastjerdi 2013', 'https://www.colorado.edu/lab/barthelat/sites/default/files/attached-files/jmbbm2012.pdf'],
      },
    },
  },
};
export const order = ['tubes', 'wings', 'branches', 'cells', 'movers', 'hairs', 'bumps', 'twist', 'layers'];
// designs that join two structures: shown as dashed lines, opened in the numbers view
export const crosses = [
  ['movers', 'layers', 'damp', 'A sign that shows damp'],
  ['movers', 'wings', 'flyer', 'A flyer that waits for dry air'],
  ['cells', 'bumps', 'eeldrop', 'Drops moved by a tiny eel'],
];
