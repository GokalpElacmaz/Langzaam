import { C, p, c, e, r, g, at, marks } from './lib.mjs';
import { arrow } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const STEEL = '#a9b2bb';
const IRON = '#3a3f46';
const BROTH = '#e8c46a';
const fmt = (n) => n.toFixed(1);
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const counter = () => r(0, 262, 400, 38, '#b8a888', 0, { stroke: 'none' });
/** A gas burner with a flame of the given size (0 = off). */
const burner = (x, y, size = 1) => g('', r(x - 70, y, 140, 12, '#2f2f34', 2, { rx: 3 }), ...(size ? [-36, -18, 0, 18, 36].map((dx) => p(`M${x + dx - 5 * size} ${y}Q${x + dx} ${y - 22 * size} ${x + dx + 5 * size} ${y}Z`, '#5f8fe8', 1.2, { stroke: '#3f6ac8' })) : []));
const steam = (x, y, n = 3, h = 50) => g('', ...Array.from({ length: n }, (_, i) => p(`M${x + i * 24} ${y}q-10 -${h / 4} 0 -${h / 2}t0 -${h / 2}`, 'none', 2.6, { stroke: '#b8bec4' })));
/** A pot seen from the side with its top rim at y; fill shows the liquid level. */
const pot = (x, y, w = 160, h = 90, color = '#7a8088', level = null, liquid = BROTH) => g('', marks(`M${x - w / 2 - 14} ${y + 14}H${x - w / 2}M${x + w / 2} ${y + 14}H${x + w / 2 + 14}`, IRON, 6),
  p(`M${x - w / 2} ${y}V${y + h - 10}Q${x - w / 2} ${y + h} ${x - w / 2 + 10} ${y + h}H${x + w / 2 - 10}Q${x + w / 2} ${y + h} ${x + w / 2} ${y + h - 10}V${y}Z`, color, 2.6),
  level !== null ? e(x, y + level, w / 2 - 3, 8, liquid, 1.6) : '', e(x, y, w / 2, 10, 'none', 2.6, { stroke: C.line }));
const bean = (x, y, rot) => g(`rotate(${rot} ${x} ${y})`, r(x - 16, y - 4, 32, 8, '#4f9a3c', 1.4, { rx: 4 }));
const potatoStick = (x, y, rot, fill = '#e8c46a') => g(`rotate(${rot} ${x} ${y})`, r(x - 4, y - 22, 8, 44, fill, 1.4, { rx: 2 }));
const herbSprig = (x, y, s = 1, color = '#4f8a3a') => at(x, y, s, marks('M0 0Q4 -30 0 -60', '#3f6a2a', 2.4), ...[-50, -38, -26, -14].map((dy, i) => e(i % 2 ? 9 : -9, dy, 8, 4.4, color, 1.2)));

export default [
  { word: 'aanbraden', alt: 'searing: pieces of meat turn brown in a hot pan', art: g('', bg(), counter(), burner(170, 250, 1),
    e(170, 222, 100, 28, IRON, 2.6), e(170, 216, 88, 22, '#4a4f56', 1.6), p('M270 222L370 200', 'none', 12, { stroke: IRON }),
    ...[[130, 214], [168, 222], [206, 212], [150, 206], [192, 204]].map(([x, y]) => p(`M${x - 16} ${y}Q${x - 14} ${y - 10} ${x} ${y - 10}Q${x + 16} ${y - 8} ${x + 16} ${y + 2}Q${x} ${y + 8} ${x - 16} ${y}Z`, '#8a4a2a', 1.6)),
    ...[[120, 180], [170, 170], [220, 178]].map(([x, y]) => marks(`M${x} ${y}l-4 -10M${x + 8} ${y}l4 -10`, '#b8bec4', 2))) },
  { word: 'stoven', alt: 'stewing: meat cooks slowly for hours in a heavy pot with beer, the lid a little open', art: g('', bg(), counter(), burner(170, 250, 0.5), pot(170, 136, 170, 100, '#a8402a'),
    g('rotate(-8 170 126)', e(170, 126, 90, 14, '#8a3020', 2.4), r(160, 106, 20, 12, '#5a2015', 2, { rx: 4 })), steam(200, 106, 2, 50),
    r(306, 170, 34, 70, '#7a4a1a', 2, { rx: 6 }), r(316, 140, 14, 32, '#7a4a1a', 2), r(310, 190, 26, 26, '#e8d6a0', 1.4)) },
  { word: 'sudderen', alt: 'simmering: a sauce cooks very gently on a small flame, with only a few small bubbles', art: g('', bg(), counter(), burner(200, 250, 0.45), pot(200, 136, 180, 100, '#7a8088', 6, '#c8602a'),
    ...[[170, 142, 3], [220, 140, 2.4], [240, 144, 2]].map(([x, y, rad]) => c(x, y, rad, '#f0a070', 1.2))) },
  { word: 'pocheren', alt: 'poaching: an egg without its shell cooks in hot water that hardly moves', art: g('', bg(), counter(), burner(200, 250, 0.5), pot(200, 136, 220, 100, '#7a8088', 6, '#bcd6e8'),
    p('M168 142Q176 132 200 132Q228 132 234 142Q228 152 200 152Q172 152 168 142Z', '#fbfaf5', 1.6), e(202, 140, 12, 7, '#f0b030', 1.4), p('M150 142q10 -6 20 0M236 144q10 -6 18 0', 'none', 1.6, { stroke: '#8ab0c8' })) },
  { word: 'blancheren', alt: 'blanching: beans go briefly into boiling water and then straight into ice water', art: g('', bg(), counter(), burner(100, 250, 1), pot(100, 160, 150, 90, '#7a8088', 6, '#bcd6e8'),
    ...[[80, 166, 20], [112, 162, -15], [98, 170, 5]].map(([x, y, a]) => bean(x, y, a)), ...[[70, 150], [130, 148]].map(([x, y]) => c(x, y, 4, '#e8f2f8', 1.2)), steam(78, 130, 2, 40),
    arrow(184, 170, 228, 170, '#c8302a', 3), p('M240 180H380L366 254H254Z', '#e8f2f8', 2.4), e(310, 180, 70, 10, '#bcd6e8', 2),
    ...[[280, 178], [334, 182]].map(([x, y]) => r(x - 8, y - 8, 16, 14, '#f6fbfe', 1.4, { rx: 3 })), ...[[300, 184, 10], [326, 178, -20]].map(([x, y, a]) => bean(x, y, a))) },
  { word: 'frituren', alt: 'deep-frying: potato sticks bubble in hot oil in a frying basket', art: g('', bg(), counter(),
    p('M90 140H310V250H90Z', '#a9b2bb', 2.6), e(200, 150, 104, 12, '#d9a830', 2), p('M120 120H280L270 176H130Z', 'none', 2.4, { stroke: '#7a8088' }), marks('M120 120L60 90', '#2f2f34', 7),
    ...Array.from({ length: 9 }, (_, i) => potatoStick(140 + i * 15, 150, (i % 3 - 1) * 12)), ...[[130, 146], [170, 140], [220, 144], [256, 140], [196, 136]].map(([x, y]) => c(x, y, 3, '#f6e08a', 1.2))) },
  { word: 'roosteren', alt: 'toasting: two golden slices of bread pop up out of a toaster', art: g('', bg(), counter(),
    ...[150, 230].map((x) => g('', p(`M${x - 34} 150Q${x - 40} 110 ${x - 20} 100Q${x} 90 ${x + 20} 100Q${x + 40} 110 ${x + 34} 150Z`, '#d9a04a', 2.4), p(`M${x - 26} 146Q${x - 30} 116 ${x - 14} 108Q${x} 100 ${x + 14} 108Q${x + 30} 116 ${x + 26} 146Z`, '#f0d090', 0, { stroke: 'none' }))),
    r(100, 140, 180, 120, '#c9d0d6', 2.6, { rx: 24 }), r(120, 140, 60, 10, '#3a3f46', 0, { stroke: 'none' }), r(200, 140, 60, 10, '#3a3f46', 0, { stroke: 'none' }), r(280, 190, 16, 30, '#3a3f46', 2, { rx: 3 }),
    marks('M150 86l-4 -12M230 86l4 -12', '#c8a04a', 2)) },
  { word: 'gratineren', alt: 'gratinating: in the oven the cheese on top of the dish melts and turns golden brown', art: g('', bg(),
    r(50, 40, 300, 220, '#3a3f46', 2.6, { rx: 10 }), r(70, 60, 260, 170, '#2f2f34', 2), marks('M90 76H310', '#e8402a', 6), marks('M90 76H310', '#f6a070', 2),
    p('M110 200H290L280 222H120Z', '#e8e0d0', 2.4), p('M114 200Q130 182 150 192Q170 178 190 190Q212 176 232 190Q254 180 272 192Q284 186 290 200Z', '#d9a04a', 2),
    ...[[150, 194], [200, 186], [250, 190]].map(([x, y]) => c(x, y, 5, '#a8702a', 0))) },
  { word: 'inkoken', alt: 'reducing: the sauce boils down, water escapes as steam, and the level drops from the dashed line', art: g('', bg(), counter(), burner(200, 250, 1),
    p('M120 110V230Q120 240 130 240H270Q280 240 280 230V110', '#f6f4ee', 2.6), r(122, 186, 156, 52, '#a8502a', 0, { stroke: 'none' }), marks('M122 186H278', '#7a3018', 2.4),
    marks('M122 136H278', '#c8302a', 2.4, { 'stroke-dasharray': '8 6' }), arrow(300, 136, 300, 186, '#c8302a', 2.6), steam(160, 100, 3, 60)) },
  { word: 'afgieten', alt: 'draining: pasta is poured from the pot into a colander, and the water runs out through the holes', art: g('', bg(), r(0, 230, 400, 70, '#c9d0d6', 0, { stroke: 'none' }),
    g('rotate(-50 150 100)', pot(150, 60, 140, 80, '#7a8088')), p('M196 100Q206 130 212 160', 'none', 10, { stroke: '#e8d080' }),
    p('M150 170H290Q290 240 220 240Q150 240 150 170Z', '#c8302a', 2.6), e(220, 170, 70, 10, '#e8d080', 2), ...Array.from({ length: 10 }, (_, i) => c(170 + (i % 5) * 26, 200 + Math.floor(i / 5) * 18, 3, '#7a1a10', 0)),
    ...[180, 210, 240, 260].map((x) => marks(`M${x} 246V${262 + (x % 3) * 6}`, '#8ab0c8', 2.6)), steam(200, 70, 2, 40)) },
  { word: 'snipperen', alt: 'finely chopping: an onion is cut into very small pieces on a cutting board', art: g('', bg(), counter(), r(40, 170, 320, 80, '#c99a5c', 2.4, { rx: 10 }),
    e(100, 200, 34, 26, '#f3ead8', 2), p('M100 174V226', 'none', 1.4, { stroke: '#d8c8a8' }), p('M80 180Q74 200 80 220M120 180Q126 200 120 220', 'none', 1.4, { stroke: '#d8c8a8' }),
    ...Array.from({ length: 30 }, (_, i) => r(170 + (i * 37) % 110, 186 + (i * 53) % 46, 8, 6, '#f3ead8', 1, { transform: `rotate(${(i * 29) % 60} ${174 + (i * 37) % 110} ${189 + (i * 53) % 46})` })),
    p('M240 120L360 150L356 160L236 132Z', '#d8dde2', 2), r(350, 146, 40, 14, '#2f2f34', 2, { rx: 4, transform: 'rotate(14 370 153)' })) },
  { word: 'pureren', alt: 'puréeing: a hand blender in a pot makes the soup completely smooth', art: g('', bg(), counter(), pot(200, 160, 200, 100, '#7a8088', 8, '#e8902a'),
    r(186, 30, 32, 80, '#f6f6f2', 2.4, { rx: 10 }), r(196, 108, 12, 50, STEEL, 2), p('M184 158H220L214 172H190Z', STEEL, 2), c(202, 60, 6, '#c8302a', 1.6), p('M150 168q20 -8 40 0t40 0', 'none', 2, { stroke: '#f6b060' })) },
  { word: 'marineren', alt: 'marinating: pieces of chicken lie in a bowl with oil, lemon and herbs', art: g('', bg(), counter(), p('M80 170H320Q310 250 200 254Q90 250 80 170Z', '#e8e0d0', 2.6), e(200, 172, 118, 18, '#d9b04a', 2),
    ...[[150, 170], [200, 166], [250, 172], [176, 178], [228, 180]].map(([x, y]) => e(x, y, 22, 10, '#e8b48a', 1.6)), c(140, 160, 14, '#f0d040', 2), c(140, 160, 9, '#f6ea90', 1.2), herbSprig(270, 170, 0.7), herbSprig(110, 176, 0.6),
    r(300, 110, 30, 70, '#d9b04a', 2, { rx: 6, opacity: '.9' }), r(306, 90, 18, 22, '#3a3f46', 2)) },
  { word: 'bouillon', alt: 'stock: a pot of clear golden broth with vegetables, and a ladle', art: g('', bg(), counter(), burner(200, 250, 0.6), pot(200, 136, 200, 100, '#7a8088', 6, BROTH),
    ...[[160, 142], [210, 138], [240, 144]].map(([x, y]) => e(x, y, 9, 4, '#e8892f', 1.2)), r(176, 136, 22, 6, '#9ac08a', 1.2, { rx: 3 }), p('M250 56L230 136', 'none', 6, { stroke: STEEL }), steam(170, 106, 2, 40)) },
  { word: 'kruiden', alt: 'herbs: a pot of basil, a bunch of parsley and some rosemary', art: g('', bg(), counter(),
    p('M70 200H150L142 260H78Z', '#c86a3a', 2.4), ...[[90, 170], [110, 150], [130, 170], [100, 186], [124, 188], [110, 172]].map(([x, y]) => e(x, y, 14, 10, '#5a9a3a', 1.6)),
    ...[200, 214, 228].map((x, i) => herbSprig(x, 258, 1.4, '#6aa84a')), marks('M196 230H232', '#c8302a', 4),
    ...[290, 310, 330].map((x) => g(`rotate(${(x - 310) / 2} ${x} 258)`, marks(`M${x} 258V170`, '#5a4a2a', 2), ...Array.from({ length: 10 }, (_, i) => marks(`M${x} ${250 - i * 8}l-8 -6M${x} ${250 - i * 8}l8 -6`, '#3f6a4a', 2))))) },
  { word: 'gaar', alt: 'cooked: a thermometer in a chicken leg shows 75 °C, so the meat is done and safe to eat', art: g('', bg(), counter(), e(200, 250, 140, 18, '#f6f4ee', 2),
    p('M100 236Q90 196 140 180Q200 166 240 196L290 226Q310 244 290 248H130Q104 248 100 236Z', '#c8803a', 2.4), p('M286 226L320 240Q332 244 330 232Q328 222 316 224Z', '#f3ead8', 2),
    marks('M180 200L150 110', STEEL, 4), c(146, 96, 26, '#fbfaf5', 2.4), T(146, 102, '75 °C', 14, '#c8302a'), g('', marks('M300 110L312 124 336 92', '#4f8a3a', 6))) },
  { word: 'rauw', alt: 'raw: a red, uncooked steak and a whole carrot on a cutting board', art: g('', bg(), counter(), r(30, 180, 340, 70, '#c99a5c', 2.4, { rx: 10 }),
    p('M70 214Q66 186 110 184Q170 180 196 196Q214 214 190 232Q150 244 100 238Q72 232 70 214Z', '#c8403a', 2.4), p('M100 200Q130 212 170 204M110 222Q140 226 170 220', 'none', 1.6, { stroke: '#f0c0b0' }),
    p('M226 222L350 202Q358 210 352 220L230 232Z', '#e8892f', 2), marks('M260 220l4 -6M290 216l4 -6M320 212l4 -6', '#c86a1a', 1.6), marks('M352 208l14 -10M352 210l16 -2M352 212l12 8', '#4f8a3a', 3)) },
  { word: 'knapperig', alt: 'crispy: a loaf of crusty bread is broken open, with crumbs flying off', art: g('', bg(), counter(),
    p('M60 230Q50 180 110 170Q170 164 190 190L180 236Z', '#c8883a', 2.4), p('M180 236L190 190Q182 220 186 236Z', '#f6e8c8', 1.6), p('M210 236L218 190Q240 166 300 172Q350 180 340 230Z', '#c8883a', 2.4), p('M210 236L218 190Q222 220 214 236Z', '#f6e8c8', 1.6),
    marks('M90 190Q110 180 130 186M250 186Q270 180 300 188', '#a86a2a', 2), ...[[200, 160], [192, 140], [212, 146], [206, 124]].map(([x, y]) => c(x, y, 3, '#d8a050', 1)), marks('M180 120l-10 -12M220 116l10 -12M200 110v-14', C.dark, 2.4)) },
  { word: 'aangebrand', alt: 'burnt: the food in the pan has turned black and smoke rises from it', art: g('', bg(), counter(), burner(170, 250, 1), e(170, 222, 100, 28, IRON, 2.6), e(170, 216, 88, 22, '#4a4f56', 1.6), p('M270 222L370 200', 'none', 12, { stroke: IRON }),
    p('M110 216Q130 200 170 204Q214 200 226 214Q200 228 160 226Q120 228 110 216Z', '#1f1f22', 1.6), p('M140 196q-20 -30 6 -50q-16 -30 14 -50M180 194q-14 -26 10 -46q-12 -28 12 -46M214 196q-10 -20 8 -38', 'none', 10, { stroke: '#7a7f86', opacity: '.75' })) },
  { word: 'invriezen', alt: 'freezing: boxes of soup and bags of food lie frozen in a freezer drawer covered in frost', art: g('', bg(),
    r(60, 40, 280, 220, '#e8eef2', 2.6, { rx: 10 }), r(80, 120, 240, 120, '#d6e4ec', 2.4, { rx: 6 }), r(170, 104, 60, 14, '#a9b2bb', 2, { rx: 6 }),
    r(100, 150, 70, 50, '#f6fbfe', 2, { rx: 6 }), r(100, 150, 70, 14, '#5f8fc8', 1.6, { rx: 6 }), r(184, 140, 60, 60, '#f6fbfe', 2, { rx: 6 }), r(184, 140, 60, 14, '#c8302a', 1.6, { rx: 6 }), p('M256 154H300L296 216H260Z', '#bcd6e8', 2, { opacity: '.9' }),
    ...[[120, 70], [200, 60], [280, 76], [140, 226], [250, 230]].map(([x, y]) => marks(`M${x - 8} ${y}H${x + 8}M${x} ${y - 8}V${y + 8}M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}`, '#7fb0c8', 2))) },
];
