import { C, p, c, e, r, g, at, marks, limb } from './lib.mjs';
import { arrow } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const SKY = '#dbe7ef';
const SOIL = '#7a5a3a';
const SOIL2 = '#5a3f28';
const LEAF = '#5a9a4a';
const fmt = (n) => n.toFixed(1);
const sky = () => r(0, 0, 400, 300, SKY, 0, { stroke: 'none' });
const PAPER = '#f4f2ea';
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const soil = (y = 220, fill = SOIL) => r(0, y, 400, 300 - y, fill, 0, { stroke: 'none' });
const cabbage = (x, y, s = 1) => at(x, y, s, c(0, -14, 18, '#8ac06a', 2), p('M-16 -10Q0 -30 16 -10M-10 -4Q0 -22 10 -4', 'none', 1.6, { stroke: '#4f8a3a' }));
const carrotTop = (x, y) => marks(`M${x} ${y}l-6 -18M${x} ${y}l0 -22M${x} ${y}l6 -18`, LEAF, 3);
const tomatoPlant = (x, y, s = 1) => at(x, y, s, marks('M14 0V-90', '#a8784a', 3), marks('M0 0Q4 -40 0 -80', '#4f8a3a', 3), ...[[-14, -30], [14, -50], [-12, -64], [10, -78]].map(([dx, dy]) => e(dx, dy, 10, 5, LEAF, 1.4)), ...[[8, -40], [-6, -56]].map(([dx, dy]) => c(dx, dy, 7, '#d9372a', 1.6)));
const flower = (x, y, s = 1, petal = '#e86a8a', center = '#f0c040') => at(x, y, s, ...Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3; return e(fmt(Math.cos(a) * 16), fmt(Math.sin(a) * 16), 13, 8, petal, 1.6, { transform: `rotate(${i * 60} ${fmt(Math.cos(a) * 16)} ${fmt(Math.sin(a) * 16)})` }); }), c(0, 0, 10, center, 1.6));
const worm = (d, w = 9) => g('', p(d, 'none', w + 3, { stroke: '#7a4a3a', 'stroke-linecap': 'round' }), p(d, 'none', w, { stroke: '#d8907a', 'stroke-linecap': 'round' }));
const insect = (x, y, s = 1, rot = 0) => at(x, y, s, g(`rotate(${rot})`, e(0, 0, 16, 10, '#e8b23a', 1.8), marks('M-6 -9V9M2 -10V10', '#2f2f34', 3), e(-6, -14, 10, 7, '#e8f2f8', 1.4, { opacity: '.9' }), e(6, -14, 10, 7, '#e8f2f8', 1.4, { opacity: '.9' }), c(17, 0, 6, '#2f2f34', 0)));

export default [
  { word: 'moestuin', alt: 'a vegetable garden with rows of cabbages, carrots and tomato plants', art: g('', sky(), soil(160, '#8a6a4a'),
    ...[0, 1, 2].map((k) => r(20, 176 + k * 40, 360, 26, SOIL, 0, { stroke: 'none' })), ...[60, 120, 180, 240, 300, 350].map((x) => cabbage(x, 196)), ...[50, 80, 110, 140, 170, 200, 230, 260, 290, 320, 350].map((x) => carrotTop(x, 236)),
    ...[60, 150, 240, 330].map((x) => tomatoPlant(x, 282, 0.8))) },
  { word: 'volkstuin', alt: 'allotments: a row of small numbered garden plots, each with a little shed', art: g('', sky(), r(0, 130, 400, 170, '#a9c98a', 0, { stroke: 'none' }),
    ...[0, 1, 2].map((k) => { const x = 20 + k * 128; return g('', r(x, 150, 116, 130, '#9a7a52', 2), ...[0, 1, 2].map((j) => marks(`M${x + 10} ${200 + j * 26}H${x + 106}`, LEAF, 5)), p(`M${x + 70} 150V118L${x + 90} 104L${x + 110} 118V150Z`, ['#c9604a', '#5f8fc8', '#e8b23a'][k], 2), r(x + 6, 156, 30, 26, '#f6f4ee', 1.6), T(x + 21, 175, String(k + 1), 16)); })) },
  { word: 'schoffel', alt: 'a hoe: a long handle with a flat metal blade that cuts the weeds just under the surface', art: g('', sky(), soil(210),
    p('M90 40L250 214', 'none', 8, { stroke: '#a8784a' }), p('M234 200L280 214L272 226L226 210Z', '#8a9098', 2), ...[[300, 210], [320, 208], [180, 212], [150, 208]].map(([x, y]) => marks(`M${x} ${y}l-6 -14M${x} ${y}l6 -12M${x} ${y}l0 -16`, '#6a9a3a', 2.4)), marks('M270 230l14 -6', '#c8302a', 2)) },
  { word: 'spade', alt: 'a spade stuck in the earth, with a wooden handle', art: g('', sky(), soil(214),
    r(190, 20, 20, 120, '#a8784a', 2, { rx: 4 }), p('M176 20H224V36H176Z', '#a8784a', 2), r(194, 134, 12, 14, '#8a9098', 2), p('M168 146H232V236Q200 254 168 236Z', '#9aa2aa', 2.4), marks('M168 146H232', '#5f6a74', 4), r(160, 214, 80, 46, SOIL, 0, { stroke: 'none' }), marks('M0 214H400', SOIL2, 2)) },
  { word: 'wieden', alt: 'weeding: a hand pulls a weed with its roots out of the vegetable bed', art: g('', sky(), soil(200),
    limb('M360 20Q300 60 250 110', 18, '#5f8fc8'), e(244, 118, 20, 16, '#dfa98b', 2.2), marks('M240 128V200', '#4f8a3a', 3), ...[[-14, 150], [12, 160], [-10, 176]].map(([dx, y]) => e(240 + dx, y, 12, 6, '#6a9a3a', 1.4)),
    marks('M240 200l-8 14M240 200l4 18M240 200l10 10', '#c8b090', 2), ...[[60, 200], [110, 200]].map(([x, y]) => cabbage(x, y))) },
  { word: 'kweken', alt: 'growing: a young tomato plant tied to a stick grows in a pot on a balcony', art: g('', sky(), r(0, 230, 400, 70, '#c9c4b8', 0, { stroke: 'none' }), ...Array.from({ length: 9 }, (_, i) => marks(`M${20 + i * 45} 180V230`, '#7a8088', 4)), marks('M0 180H400', '#7a8088', 5),
    p('M150 200H250L240 262H160Z', '#c86a3a', 2.4), tomatoPlant(200, 200, 1.3)) },
  { word: 'kiemen', alt: 'sprouting: under the ground a seed opens; a small root grows down and a green shoot grows up', art: g('', sky(), soil(140),
    e(200, 200, 22, 14, '#d8b070', 2), p('M200 214Q196 240 204 270', 'none', 3, { stroke: '#f0e0c0' }), marks('M204 250l-10 6M202 236l10 6', '#f0e0c0', 2),
    p('M200 186Q206 160 200 128', 'none', 4, { stroke: '#6ab04a' }), e(188, 122, 12, 6, '#6ab04a', 1.4, { transform: 'rotate(-20 188 122)' }), e(212, 122, 12, 6, '#6ab04a', 1.4, { transform: 'rotate(20 212 122)' })) },
  { word: 'stek', alt: 'a cutting: a piece of a plant in a glass of water that has grown small white roots', art: g('', bg(), r(0, 262, 400, 38, '#d8cfb8', 0, { stroke: 'none' }),
    p('M160 130H240L232 262H168Z', '#e8f2f8', 2.4, { opacity: '.9' }), r(162, 160, 76, 102, '#bcd6e8', 0, { stroke: 'none', opacity: '.7' }),
    marks('M200 250V60', '#4f8a3a', 4), ...[[-20, 80], [18, 96], [-18, 112]].map(([dx, y]) => e(200 + dx, y, 18, 8, LEAF, 1.6)), marks('M200 250l-14 8M200 244l12 10M200 236l-10 10M200 228l14 6', '#f6f0e0', 2)) },
  { word: 'plantenbak', alt: 'a planter full of herbs on the railing of a balcony', art: g('', sky(), ...Array.from({ length: 9 }, (_, i) => marks(`M${20 + i * 45} 200V300`, '#7a8088', 4)), marks('M0 200H400', '#7a8088', 6),
    p('M80 150H320L310 210H90Z', '#a86a3a', 2.4), ...Array.from({ length: 12 }, (_, i) => e(96 + i * 19, 146 - (i % 3) * 8, 12, 9, ['#5a9a4a', '#6ab04a', '#4f8a3a'][i % 3], 1.4))) },
  { word: 'potgrond', alt: 'potting soil: an open bag of dark soil with a small garden trowel', art: g('', bg(), r(0, 262, 400, 38, '#d8cfb8', 0, { stroke: 'none' }),
    p('M100 100H260L270 262H90Z', '#4f8a3a', 2.6), p('M100 100Q180 70 260 100Q180 120 100 100Z', SOIL2, 2), r(130, 160, 100, 60, '#f6f0e0', 1.6), marks('M150 176H210M150 192H200', '#4f8a3a', 3), c(180, 206, 8, LEAF, 0),
    p('M290 240L340 200', 'none', 6, { stroke: '#a8784a' }), p('M330 206Q360 170 380 184Q370 214 340 214Z', '#8a9098', 2), c(300, 256, 10, SOIL2, 0)) },
  { word: 'composthoop', alt: 'a compost heap in a wooden bin, full of peelings and leaves turning into compost', art: g('', sky(), r(0, 240, 400, 60, '#a9c98a', 0, { stroke: 'none' }),
    ...Array.from({ length: 5 }, (_, i) => r(90, 140 + i * 22, 220, 18, '#a8784a', 1.6)), p('M96 140Q140 110 200 118Q260 108 304 140Z', SOIL2, 2),
    ...[[130, 128, '#e8892f'], [170, 120, '#6ab04a'], [220, 124, '#e8c040'], [260, 128, '#c8302a'], [200, 132, '#a8784a']].map(([x, y, f]) => e(x, y, 12, 6, f, 1.2)), marks('M150 108q-6 -12 2 -24M250 106q-6 -12 2 -24', '#b8bec4', 2)) },
  { word: 'sproeier', alt: 'a sprinkler on the lawn sprays arcs of water over the grass', art: g('', sky(), r(0, 210, 400, 90, '#8ac06a', 0, { stroke: 'none' }),
    r(186, 210, 28, 16, '#c8302a', 2, { rx: 4 }), marks('M200 210V196', '#7a8088', 4), ...[-1, 1].map((d) => p(`M200 196Q${200 + d * 90} 60 ${200 + d * 170} 200`, 'none', 2, { stroke: '#7fb0d8', 'stroke-dasharray': '3 7' })),
    ...[-1, 1].map((d) => p(`M200 196Q${200 + d * 60} 90 ${200 + d * 110} 206`, 'none', 2, { stroke: '#7fb0d8', 'stroke-dasharray': '3 7' })), marks('M214 220Q300 240 400 230', '#3f6a8a', 4)) },
  { word: 'kas', alt: 'a greenhouse made of glass with young plants growing inside', art: g('', sky(), r(0, 250, 400, 50, '#a9c98a', 0, { stroke: 'none' }),
    p('M70 250V140L200 80L330 140V250Z', '#e8f2f8', 3, { opacity: '.85' }), marks('M70 140H330M115 119V250M157 100V250M200 80V250M243 100V250M285 119V250', '#9ab0c0', 2),
    ...[100, 140, 180, 220, 260, 300].map((x) => tomatoPlant(x, 250, 0.5))) },
  { word: 'knop', alt: 'buds: a rose stem with closed green buds that have not opened yet', art: g('', bg('#eef2e6'),
    marks('M200 290Q196 200 206 120', '#4f8a3a', 4), marks('M202 220Q240 200 256 160M200 180Q160 170 150 130', '#4f8a3a', 3),
    ...[[206, 108, 0], [258, 148, 20], [148, 118, -20]].map(([x, y, rot]) => g(`rotate(${rot} ${x} ${y})`, p(`M${x} ${y - 22}Q${x + 14} ${y - 6} ${x} ${y + 10}Q${x - 14} ${y - 6} ${x} ${y - 22}Z`, '#c8406a', 1.6), p(`M${x - 12} ${y + 2}Q${x} ${y - 4} ${x + 12} ${y + 2}L${x} ${y + 14}Z`, '#4f8a3a', 1.6))),
    ...[[184, 240, -30], [222, 200, 30]].map(([x, y, rot]) => e(x, y, 16, 8, LEAF, 1.4, { transform: `rotate(${rot} ${x} ${y})` }))) },
  { word: 'bloeien', alt: 'blooming: an apple branch covered in open white and pink blossom', art: g('', sky(), p('M20 260Q140 180 380 120', 'none', 10, { stroke: '#7a5a3a' }), marks('M140 200Q160 150 200 130M260 160Q280 120 320 110', '#7a5a3a', 5),
    ...[[90, 220], [150, 190], [200, 126], [180, 160], [250, 154], [300, 108], [330, 130], [230, 180], [120, 206]].map(([x, y], i) => flower(x, y, 0.8, i % 2 ? '#fbe6ee' : '#f6c6d6', '#f0c040'))) },
  { word: 'verwelken', alt: 'wilting: a flower in a vase hangs its head and drops its petals', art: g('', bg(), r(0, 262, 400, 38, '#d8cfb8', 0, { stroke: 'none' }),
    p('M170 170Q160 210 176 262H224Q240 210 230 170Z', '#7fb0c8', 2.4), marks('M200 172Q206 110 240 100Q262 104 266 130', '#7a8a4a', 4),
    at(266, 142, 0.9, g('rotate(160)', ...[0, 1, 2, 3].map((i) => e(fmt(Math.cos(i * 1.2) * 12), fmt(Math.sin(i * 1.2) * 12), 12, 6, '#b8707a', 1.4)), c(0, 0, 8, '#a88a3a', 1.4))),
    ...[[250, 258], [290, 262], [140, 260]].map(([x, y]) => e(x, y, 12, 5, '#b8707a', 1.4)), e(210, 200, 14, 6, '#8a8a4a', 1.2, { transform: 'rotate(40 210 200)' })) },
  { word: 'bestuiven', alt: 'pollination: an insect visits a flower and carries yellow pollen to the next flower', art: g('', sky(), r(0, 240, 400, 60, '#8ac06a', 0, { stroke: 'none' }),
    marks('M110 290V160M300 290V180', '#4f8a3a', 4), flower(110, 150, 1.3, '#f6a0b0'), flower(300, 170, 1.1, '#f6a0b0'),
    insect(196, 110, 1.6, -10), ...[[180, 128], [190, 132], [206, 126], [214, 130]].map(([x, y]) => c(x, y, 2.4, '#f0c040', 0)), p('M120 130Q160 70 186 100', 'none', 2, { stroke: '#7a8088', 'stroke-dasharray': '4 6' }), p('M222 120Q270 140 292 154', 'none', 2, { stroke: '#7a8088', 'stroke-dasharray': '4 6' })) },
  { word: 'bladluis', alt: 'aphids: many tiny green insects on a rose stem, and a ladybird that eats them', art: g('', bg('#eef2e6'),
    marks('M200 290Q194 180 210 60', '#4f8a3a', 8), ...Array.from({ length: 16 }, (_, i) => e(fmt(204 + Math.sin(i) * 6), 90 + i * 9, 5, 3.4, '#9ad06a', 1, { transform: `rotate(${(i * 40) % 180} ${fmt(204 + Math.sin(i) * 6)} ${90 + i * 9})` })),
    at(250, 150, 1.2, c(0, 0, 16, '#d9372a', 2), marks('M0 -16V16', '#2f2f34', 1.6), ...[[-7, -6], [7, -6], [-7, 6], [7, 6]].map(([x, y]) => c(x, y, 3, '#2f2f34', 0)), c(0, -18, 7, '#2f2f34', 1.4))) },
  { word: 'regenworm', alt: 'an earthworm in the soil, with the tunnels it makes so that water and air reach the roots', art: g('', sky(), r(0, 70, 400, 230, SOIL, 0, { stroke: 'none' }), r(0, 60, 400, 14, '#8ac06a', 0, { stroke: 'none' }),
    ...[[60, 140], [150, 240], [330, 200]].map(([x, y]) => p(`M${x} 74Q${x + 20} ${y - 40} ${x - 10} ${y}`, 'none', 12, { stroke: SOIL2, 'stroke-linecap': 'round' })),
    worm('M180 160Q220 130 250 160T310 160', 10), marks('M120 74V110M126 90l-8 10M280 74V100', '#e8d8b0', 2)) },
  { word: 'vruchtbaar', alt: 'fertile soil: in dark, rich soil a big plant grows; in poor, dry sand only a tiny one', art: g('', sky(), r(0, 200, 200, 100, '#3a2a1a', 0, { stroke: 'none' }), r(200, 200, 200, 100, '#d8c890', 0, { stroke: 'none' }), marks('M200 120V300', '#f6f4ee', 2, { 'stroke-dasharray': '6 6' }),
    marks('M100 200V80', '#4f8a3a', 5), ...[[-30, 170], [30, 150], [-30, 120], [26, 100]].map(([dx, y]) => e(100 + dx, y, 28, 12, LEAF, 1.6)), worm('M60 250Q80 236 100 250', 7),
    marks('M300 200V176', '#8a9a4a', 3), e(292, 180, 8, 4, '#a8b86a', 1.2), marks('M260 230l20 -4M320 244l16 4', '#b8a870', 2), marks('M120 40L132 54 156 22', '#4f8a3a', 5)) },
];
