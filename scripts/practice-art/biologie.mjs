import { C, p, c, e, r, g, at, marks, flip, sun, tree, bust } from './lib.mjs';
import { arrow, sitDog } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const CELL = '#f2dfc8';
const PLANT = '#cfe3b8';
const NUC = '#a88bc0';
const GREEN = '#5a9a4a';
// Base pairs: A–T (red–blue) and G–C (yellow–green); each rung is two bases that meet in the middle.
const PAIRS = [['#d9572f', '#3f77b8'], ['#e8b23a', '#5a9a4a'], ['#3f77b8', '#d9572f'], ['#5a9a4a', '#e8b23a']];
const ORDER = [0, 1, 1, 3, 2, 0, 3, 1, 2, 2, 0, 3, 1, 0, 2, 3, 1, 3, 0, 2, 1];
const fmt = (n) => n.toFixed(1);
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
/** A DNA double helix from x0 to x1 around y. pair(k) may override the colours of rung k. */
const helix = (x0, x1, y, amp = 40, turns = 2, pair = null, wide = -1) => {
  const n = 60; const pts1 = []; const pts2 = []; const rungs = [];
  for (let i = 0; i <= n; i += 1) {
    const x = x0 + ((x1 - x0) * i) / n; const a = (i / n) * turns * Math.PI * 2;
    const ya = y + Math.sin(a) * amp; const yb = y - Math.sin(a) * amp;
    pts1.push(`${i ? 'L' : 'M'}${fmt(x)} ${fmt(ya)}`); pts2.push(`${i ? 'L' : 'M'}${fmt(x)} ${fmt(yb)}`);
    if (i % 3 === 1) {
      const k = (i - 1) / 3; const [top, bottom] = (pair && pair(k)) || PAIRS[ORDER[k % ORDER.length]];
      const w = k === wide ? 6.5 : 4;
      rungs.push(marks(`M${fmt(x)} ${fmt(ya)}L${fmt(x)} ${fmt(y)}`, top, w), marks(`M${fmt(x)} ${fmt(y)}L${fmt(x)} ${fmt(yb)}`, bottom, w));
    }
  }
  return g('', ...rungs, p(pts1.join(''), 'none', 4, { stroke: C.dark }), p(pts2.join(''), 'none', 4, { stroke: '#5f7f96' }));
};
const chromatin = (x, y, s) => at(x, y, s, marks('M-14 -6q6 -10 12 0t12 0M-12 8q6 -8 10 0t12 -2M-4 -14q4 6 10 2', '#5a3f78', 2));
const animalCell = (x, y, rad = 90) => g('', p(`M${x - rad} ${y}Q${x - rad} ${y - rad * 0.9} ${x} ${y - rad * 0.85}Q${x + rad} ${y - rad * 0.8} ${x + rad * 0.95} ${y + 6}Q${x + rad * 0.9} ${y + rad * 0.85} ${x} ${y + rad * 0.8}Q${x - rad * 0.95} ${y + rad * 0.8} ${x - rad} ${y}Z`, CELL, 2.4), c(x - 6, y - 4, rad * 0.32, NUC, 2), chromatin(x - 6, y - 4, rad / 90), ...[[0.5, -0.4], [-0.5, 0.45], [0.45, 0.45]].map(([dx, dy]) => e(x + dx * rad, y + dy * rad, 12 * rad / 90, 6 * rad / 90, '#e3a88a', 1.2)));
const chloroplast = (x, y, rot = 0, s = 1) => g(`rotate(${rot} ${x} ${y})`, e(x, y, 11 * s, 6 * s, '#4f9a3c', 1.2), marks(`M${x - 6 * s} ${y}H${x + 6 * s}M${x - 4 * s} ${y - 2.6 * s}H${x + 4 * s}M${x - 4 * s} ${y + 2.6 * s}H${x + 4 * s}`, '#2f6a24', 1));
const plantCell = (x, y, w = 150, h = 110, wall = 8, nuc = [0.3, -0.25], many = false) => {
  const iw = w - wall * 2; const ih = h - wall * 2; const spots = many
    ? [[-0.4, -0.38, 10], [-0.12, -0.42, -8], [0.18, -0.4, 20], [-0.42, 0, 80], [-0.42, 0.34, -20], [-0.1, 0.4, 6], [0.2, 0.4, -14], [0.42, 0.3, 70], [0.42, -0.05, 90]]
    : [[-0.38, 0.3, 0], [-0.38, -0.3, 0], [0.32, 0.3, 0], [0, 0.36, 0]];
  return g('', r(x - w / 2, y - h / 2, w, h, '#8fb36a', 2.4, { rx: 6 }), r(x - iw / 2, y - ih / 2, iw, ih, PLANT, 1.6, { rx: 4 }), r(x - iw * 0.26, y - ih * 0.22, iw * 0.5, ih * 0.44, '#dfeef2', 1.2, { rx: 10 }), c(x + nuc[0] * iw, y + nuc[1] * ih, many ? 9 : 12, NUC, 1.6), ...spots.map(([dx, dy, rot]) => chloroplast(x + dx * iw, y + dy * ih, rot, many ? 0.8 : 1)));
};
const chromosome = (x, y, s = 1, fill = '#7a6ab0') => at(x, y, s, g('rotate(20)', r(-6, -40, 12, 80, fill, 1.6, { rx: 6 })), g('rotate(-20)', r(-6, -40, 12, 80, fill, 1.6, { rx: 6 })), c(0, 0, 5, C.dark, 0));
const rabbit = (s = 1) => g(`scale(${s})`, e(0, 0, 30, 20, '#c9b8a0', 2), e(20, -40, 4, 16, '#c9b8a0', 1.6), e(30, -40, 4, 16, '#c9b8a0', 1.6), c(26, -14, 12, '#c9b8a0', 2), c(30, -16, 1.8, C.dark, 0), c(37, -11, 2, '#c96a6a', 0), c(-30, -4, 6, C.white, 1.4), marks('M-14 18V22M16 18V22', C.dark, 3));
const FOX = '#d9762f';
const fox = (s = 1) => g(`scale(${s})`,
  p('M-38 -6Q-66 -34 -94 -12Q-74 6 -38 6Z', FOX, 2), p('M-82 -20Q-96 -16 -94 -12Q-86 -4 -78 -6Q-84 -12 -82 -20Z', C.white, 1.4),
  marks('M-26 12V40M-12 12V40M18 12V40M30 12V40', '#5a3a22', 4.4),
  e(0, 0, 42, 18, FOX, 2),
  p('M38 -40L42 -20L52 -28Z', FOX, 1.6), p('M50 -42L52 -22L60 -28Z', FOX, 1.6), c(48, -14, 15, FOX, 2), p('M58 -20L82 -10L58 -2Z', FOX, 2), p('M60 -6L80 -10L62 -2Z', C.white, 0, { stroke: 'none' }),
  c(82, -10, 2.6, C.dark, 0), c(54, -17, 2, C.dark, 0));
const moth = (x, y, s, fill, line = C.dark) => at(x, y, s,
  marks('M-2 -10Q-8 -22 -14 -24M2 -10Q8 -22 14 -24', line, 1.4),
  p('M0 -8L-30 10Q-24 18 -2 12Z', fill, 1.4, { stroke: line }), p('M0 -8L30 10Q24 18 2 12Z', fill, 1.4, { stroke: line }), e(0, 2, 3.4, 12, line, 0));
const bird = (x, y, s = 1) => at(x, y, s,
  p('M24 -2L48 -12L46 8Z', '#7a7a76', 2), e(0, 0, 28, 14, '#9a9a94', 2), p('M-4 -6Q4 -40 26 -46Q22 -20 22 -4Z', '#7a7a76', 2),
  c(-26, -8, 11, '#9a9a94', 2), p('M-35 -12L-52 -6L-35 -3Z', '#e8b23a', 1.6), c(-28, -11, 2, C.dark, 0));
const polarBear = (x, y, s = 1) => at(x, y, s,
  ...[-44, -20, 22, 44].map((dx) => r(dx - 9, 6, 18, 40, '#f6f6f2', 2, { rx: 7 })),
  e(0, 0, 62, 32, '#f6f6f2', 2), c(52, -30, 7, '#f6f6f2', 2), e(66, -14, 24, 18, '#f6f6f2', 2), e(86, -8, 12, 9, '#f6f6f2', 2),
  c(96, -10, 3.6, C.dark, 0), c(72, -20, 2.2, C.dark, 0));
const duck = (x, y, s = 1, fill = '#d8c08a') => at(x, y, s, e(0, 0, 30, 18, fill, 2), c(24, -18, 12, fill, 2), p('M34 -18L48 -14L34 -12Z', '#e8892f', 1.4), c(28, -20, 1.8, C.dark, 0));
const face = (x, y, s, eye, hair, style = 'short', shirt = C.grey2) => at(x, y, s, bust({ shirt, hair, style }), c(-16, -122, 6, eye, 0), c(16, -122, 6, eye, 0));
/** The two tangent lines from point (px, py) to the circle around (cx, cy). */
const zoomLines = (px, py, cx, cy, rad) => {
  const d = Math.hypot(px - cx, py - cy); const base = Math.atan2(py - cy, px - cx); const off = Math.acos(rad / d);
  return [base - off, base + off].map((a) => marks(`M${px} ${py}L${fmt(cx + Math.cos(a) * rad)} ${fmt(cy + Math.sin(a) * rad)}`, C.dark, 1.6)).join('');
};
const flea = (x, y, s = 1) => at(x, y, s,
  marks('M-18 16L-42 40L-24 60M-24 60H-12', '#4a2a14', 5), marks('M2 22L-2 46L-10 58M18 18L26 40L22 54', '#4a2a14', 3.4),
  g('rotate(-12)', e(0, 0, 40, 25, '#8a5430', 2.4), marks('M-24 -22Q-18 0 -24 22M-8 -25Q-2 0 -8 25M8 -24Q14 0 8 24', '#5a3418', 1.6)),
  e(40, -2, 13, 12, '#8a5430', 2), c(44, -6, 2.2, C.dark, 0), marks('M50 4L54 20', '#4a2a14', 2.4),
  marks('M-20 -24l-4 -8M-4 -27l-2 -8M12 -27l2 -8M26 -22l4 -8', '#4a2a14', 1.6));

const LEAF = 'M0 0Q40 -46 120 -40Q96 26 0 0Z';

export default [
  { word: 'DNA', alt: 'DNA: a double helix, two strands twisted around each other and joined by pairs of bases', art: g('', bg(), helix(30, 370, 150, 70, 2)) },
  { word: 'gen', alt: 'a gene: one stretch of the DNA, marked in the middle of the strand', art: g('', bg(), r(150, 70, 110, 160, '#f3e2a6', 0, { stroke: 'none', opacity: '.8' }), helix(30, 370, 150, 60, 2.5), marks('M150 244V254H260V244', '#a8302a', 3)) },
  { word: 'chromosoom', alt: 'chromosomes: X-shaped bundles of DNA in pairs, one from the mother and one from the father, each pair a different size', art: g('', bg(), ...[[60, 1.1], [110, 1.1], [180, 0.9], [220, 0.9], [290, 0.7], [326, 0.7]].map(([x, s], i) => chromosome(x, 140, s, i % 2 ? '#7a6ab0' : '#c9708a')), T(200, 250, '23 × 2 = 46', 18, C.dark)) },
  { word: 'celkern', alt: 'an animal cell with its nucleus, the round part in the middle that holds the DNA', art: g('', bg(), animalCell(190, 150, 120), arrow(366, 146, 226, 146, '#a8302a', 3.4)) },
  { word: 'celdeling', alt: 'cell division: one cell pinches in the middle and becomes two cells, each with its own nucleus', art: g('', bg(), c(70, 150, 44, CELL, 2.4), c(70, 150, 16, NUC, 1.6), arrow(122, 150, 150, 150, C.dark, 2.4), p('M160 150Q160 110 200 108Q214 108 220 124Q226 108 240 108Q280 110 280 150Q280 190 240 192Q226 192 220 176Q214 192 200 192Q160 190 160 150Z', CELL, 2.4), c(196, 150, 12, NUC, 1.6), c(244, 150, 12, NUC, 1.6), arrow(290, 150, 312, 150, C.dark, 2.4), c(346, 112, 30, CELL, 2.4), c(346, 112, 11, NUC, 1.6), c(346, 190, 30, CELL, 2.4), c(346, 190, 11, NUC, 1.6)) },
  { word: 'celwand', alt: 'a plant cell has a firm cell wall around its membrane; the animal cell next to it has no wall', art: g('', bg(), plantCell(130, 150, 180, 140, 14), arrow(130, 30, 130, 76, '#a8302a', 3.4), animalCell(320, 150, 62)) },
  { word: 'membraan', alt: 'the cell membrane: a thin skin around the cell that lets small things like water through but stops large particles', art: g('', bg(), c(220, 150, 110, CELL, 0, { stroke: 'none' }), c(220, 150, 110, 'none', 5, { stroke: '#c46a3a' }), c(220, 150, 34, NUC, 1.6), chromatin(220, 150, 1.1), ...[-0.5, 0, 0.5].map((a) => arrow(fmt(220 + Math.cos(a) * 158), fmt(150 + Math.sin(a) * 158), fmt(220 + Math.cos(a) * 82), fmt(150 + Math.sin(a) * 82), '#3f77b8', 3.4)), ...[-0.5, 0, 0.5].map((a) => c(fmt(220 + Math.cos(a) * 166), fmt(150 + Math.sin(a) * 166), 5, '#9fc3e0', 1.4)), r(28, 40, 40, 40, '#a88a6a', 2.4, { rx: 6 }), arrow(72, 84, 128, 108, C.dark, 2.6), marks('M124 92L148 116M148 92L124 116', '#a8302a', 5)) },
  { word: 'enzym', alt: 'an enzyme works like a lock and key: a molecule fits into it and is cut into two parts, and the enzyme itself stays the same', art: g('', bg(),
    p('M30 230V160H80V190H120V160H170V230Z', '#7fb0c8', 2.4), r(80, 140, 20, 50, '#e8b23a', 2), r(100, 140, 20, 50, '#e8892f', 2),
    arrow(186, 190, 218, 190, C.dark, 3),
    p('M230 230V160H280V190H320V160H370V230Z', '#7fb0c8', 2.4), g('rotate(-24 262 90)', r(252, 64, 20, 50, '#e8b23a', 2)), g('rotate(20 338 86)', r(328, 60, 20, 50, '#e8892f', 2))) },
  { word: 'organisme', alt: 'organisms: a bacterium under a magnifying glass, a tree and a dog are all living things made of cells', art: g('', bg(), marks('M104 186L130 218', '#6a5a4a', 9), c(70, 140, 50, '#eef3e8', 4), r(46, 132, 48, 16, '#9ac08a', 1.6, { rx: 8 }), marks('M46 140q-8 -4 -14 2', C.dark, 1.4), tree(205, 250, 1.1), sitDog(325, 250, 0.9)) },
  { word: 'eencellig', alt: 'single-celled organisms under a microscope: rod-shaped bacteria and round yeast cells, each one only a single cell', art: g('', bg('#2f3746'), c(200, 150, 130, '#eef3e8', 3), ...[[150, 110, 20], [190, 90, -30], [240, 130, 60], [140, 180, 10], [260, 200, -10]].map(([x, y, rot]) => g(`rotate(${rot} ${x} ${y})`, r(x - 20, y - 7, 40, 14, '#9ac08a', 1.6, { rx: 7 }))), ...[[200, 190, 12], [221, 198, 8], [180, 140, 12]].map(([x, y, rad]) => c(x, y, rad, '#e8d8a8', 1.6))) },
  { word: 'fotosynthese', alt: 'photosynthesis: a leaf uses sunlight, water from the roots and carbon dioxide from the air to make sugar, and gives off oxygen', art: g('', bg(),
    sun(52, 50, 22), arrow(86, 76, 222, 116, '#d9a21b', 4),
    p('M200 300Q196 220 172 170', 'none', 5, { stroke: '#4f7a3a' }), at(170, 172, 1.4, g('rotate(-16)', p(LEAF, GREEN, 2.4), marks('M4 -2Q60 -20 116 -38', '#3f6a2a', 2))),
    g('rotate(-16 254 150)', T(254, 150, 'suiker', 15, '#fff6dc')),
    arrow(226, 292, 210, 228, '#3f77b8', 3.4), T(232, 290, 'water', 15, '#3f77b8', 'start'),
    arrow(24, 168, 198, 142, C.grey, 3.4), T(28, 200, 'CO₂', 18, C.dark, 'start'),
    arrow(300, 104, 350, 60, '#3f77b8', 3.4), T(362, 50, 'O₂', 18, '#3f77b8')) },
  { word: 'bladgroen', alt: 'chlorophyll: under the microscope the cells of a leaf are full of small green parts that catch the sunlight', art: g('', bg(), ...[[0, 0, [0.3, -0.2]], [1, 0, [-0.25, 0.22]], [2, 0, [0.28, 0.24]], [0, 1, [-0.2, -0.24]], [1, 1, [0.3, 0.18]], [2, 1, [-0.26, -0.2]]].map(([i, j, nuc]) => plantCell(76 + i * 124, 84 + j * 132, 120, 128, 7, nuc, true))) },
  { word: 'voedselketen', alt: 'a food chain: grass is eaten by a rabbit, and the rabbit is eaten by a fox', art: g('', bg(), r(0, 236, 400, 64, '#c8d3b4', 0, { stroke: 'none' }), ...Array.from({ length: 10 }, (_, i) => marks(`M${22 + i * 7} 236q-3 -24 2 -40`, GREEN, 3)), arrow(98, 210, 128, 210, C.dark, 3), at(178, 214, 1, flip(rabbit(0.9))), arrow(226, 210, 254, 210, C.dark, 3), at(326, 196, 1, flip(fox(0.74)))) },
  { word: 'evolutie', alt: 'evolution as a branching tree: from one old species, new species split off over millions of years', art: g('', bg(), p('M200 280V200M200 200Q200 160 120 130M200 200Q200 150 280 120M120 130Q120 90 70 60M120 130Q130 90 160 50M280 120Q290 80 330 50', 'none', 5, { stroke: '#8a6a4a' }), ...[[70, 50], [160, 40], [330, 40]].map(([x, y], i) => c(x, y, 14, ['#c9708a', '#7fb0c8', '#e8b23a'][i], 2)), c(200, 280, 10, C.grey, 2), arrow(30, 280, 30, 60, C.dark, 2.4), T(46, 180, 'tijd', 16, C.dark, 'start')) },
  { word: 'mutatie', alt: 'a mutation: in the DNA one base pair has changed, shown circled', art: g('', bg(), helix(30, 370, 150, 70, 2, (k) => (k === 7 ? ['#d02a8a', '#8a3ac0'] : null), 7), c(fmt(30 + (340 * 22) / 60), 150, 34, 'none', 3.4, { stroke: '#d02a8a' })) },
  { word: 'selectie', alt: 'natural selection: on dark tree bark the light moth is easy to see and a bird catches it, while the dark moths survive', art: g('', r(0, 0, 400, 300, '#4a4038', 0, { stroke: 'none' }), ...Array.from({ length: 9 }, (_, i) => marks(`M${14 + i * 46} 0q8 80 -2 150t4 150`, '#3a302a', 5)), moth(120, 170, 1.5, '#ece6d6'), moth(270, 230, 1.5, '#3e3934', '#2a2522'), moth(334, 150, 1.5, '#3e3934', '#2a2522'), bird(214, 104, 1.2)) },
  { word: 'aanpassing', alt: 'an adaptation: the white fur of a polar bear makes it hard to see in the snow', art: g('', r(0, 0, 400, 300, '#dbe7ef', 0, { stroke: 'none' }), r(0, 176, 400, 124, '#f6f8f8', 0, { stroke: 'none' }), marks('M0 176H400', '#c8d6de', 2), polarBear(180, 196, 1.3)) },
  { word: 'voortplanting', alt: 'reproduction: a duck with her ducklings', art: g('', r(0, 0, 400, 300, '#e3ecdf', 0, { stroke: 'none' }), r(0, 200, 400, 100, '#9fc3e0', 0, { stroke: 'none' }), duck(140, 200, 1.6), ...[230, 280, 330].map((x) => duck(x, 214, 0.6, '#e8d184'))) },
  { word: 'erfelijkheid', alt: 'heredity: a child gets half of its genes from the mother and half from the father; this child has the mother’s blue eyes', art: g('', bg(), face(100, 140, 0.6, '#3f77b8', '#8a5a3a', 'long', '#c9708a'), face(300, 140, 0.6, '#6a4a2a', C.dark), face(200, 290, 0.52, '#3f77b8', C.dark, 'short', C.green3), arrow(130, 150, 176, 196, C.dark, 2.6), arrow(270, 150, 224, 196, C.dark, 2.6)) },
  { word: 'parasiet', alt: 'a parasite: a flea, shown large in a magnifying circle, living in the fur of a dog', art: g('', bg(), zoomLines(118, 226, 286, 120, 92), sitDog(100, 270, 1.1), c(118, 226, 3.4, '#4a2a14', 0), c(286, 120, 92, '#f6f3ea', 3), flea(276, 112, 1.2)) },
];
