import { C, p, c, e, r, g, at, marks, limb } from './lib.mjs';
import { arrow } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const fmt = (n) => n.toFixed(1);
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const floor = () => r(0, 262, 400, 38, '#d8cfb8', 0, { stroke: 'none' });
/** A shirt with a collar, centred at (x, y) with half-width w. */
const shirt = (x, y, s = 1, fill = '#fbfaf5', extra = '') => at(x, y, s, p('M-40 -60L-14 -70Q0 -60 14 -70L40 -60L70 -30L52 -12L40 -24V60H-40V-24L-52 -12L-70 -30Z', fill, 2.4), p('M-14 -70L0 -50L14 -70', 'none', 2), marks('M0 -50V56', '#c9c9bd', 1.4), ...[-30, -10, 10, 30].map((dy) => c(4, dy, 2.2, '#c9c9bd', 0)), extra);
const machine = (x, y, s = 1, inside = '') => at(x, y, s, r(-80, -100, 160, 200, '#f6f6f2', 2.6, { rx: 10 }), r(-80, -100, 160, 34, '#e3e3dc', 2), c(50, -83, 9, '#a9b2bb', 1.6), r(-66, -90, 50, 14, '#3a5a4a', 1.4, { rx: 3 }), c(0, 20, 58, '#9aa2aa', 2.4), c(0, 20, 46, '#dcebf3', 2), inside);
const towel = (x, y, w, fill) => g('', r(x, y, w, 18, fill, 2, { rx: 3 }), marks(`M${x + 6} ${y + 14}H${x + w - 6}`, '#ffffff', 1.4, { opacity: '.6' }));
const peg = (x, y) => r(x - 3, y - 8, 6, 16, '#c99a5c', 1.4, { rx: 2 });
const hangerShape = (x, y, s = 1) => at(x, y, s, p('M0 -30Q0 -44 10 -44Q20 -44 18 -34', 'none', 3, { stroke: '#7a8088' }), p('M0 -30L-70 6H70Z', 'none', 4, { stroke: '#8a5a3a', 'stroke-linejoin': 'round' }));
const careSymbol = (x, y, kind) => {
  if (kind === 'wash') return g('', p(`M${x - 22} ${y - 14}L${x - 16} ${y + 14}H${x + 16}L${x + 22} ${y - 14}`, 'none', 2.6), p(`M${x - 22} ${y - 14}q5 -6 11 0t11 0t11 0t11 0`, 'none', 2.6), T(x, y + 8, '30', 13));
  if (kind === 'bleach') return g('', p(`M${x} ${y - 18}L${x + 22} ${y + 16}H${x - 22}Z`, 'none', 2.6), marks(`M${x - 20} ${y - 14}L${x + 20} ${y + 18}M${x + 20} ${y - 14}L${x - 20} ${y + 18}`, '#c8302a', 2.6));
  if (kind === 'iron') return g('', p(`M${x - 22} ${y + 14}Q${x - 22} ${y - 10} ${x} ${y - 10}H${x + 14}L${x + 22} ${y + 14}Z`, 'none', 2.6), p(`M${x - 4} ${y - 10}Q${x - 6} ${y - 20} ${x + 8} ${y - 20}`, 'none', 2.4), c(x, y + 4, 2.4, C.dark, 0));
  if (kind === 'dry') return g('', r(x - 20, y - 18, 40, 36, 'none', 2.6), c(x, y, 12, 'none', 2.6), marks(`M${x - 20} ${y - 18}L${x + 20} ${y + 18}M${x + 20} ${y - 18}L${x - 20} ${y + 18}`, '#c8302a', 2.6));
  return g('', c(x, y, 16, 'none', 2.6), T(x, y + 6, 'P', 16));
};

export default [
  { word: 'wasmand', alt: 'a laundry basket full of dirty clothes', art: g('', bg(), floor(),
    p('M110 130H290L274 262H126Z', '#d8b880', 2.6), ...Array.from({ length: 6 }, (_, i) => marks(`M${116 + i * 2} ${150 + i * 20}H${284 - i * 2}`, '#b8986a', 2)), ...Array.from({ length: 7 }, (_, i) => marks(`M${136 + i * 22} 130V262`, '#c8a870', 1.6)),
    p('M120 132Q140 96 170 112Q190 86 220 104Q250 84 268 110Q290 104 286 132Z', '#7fb0c8', 2), p('M160 112Q170 90 196 100L190 124Z', '#c9604a', 1.6), p('M236 104Q256 92 262 116L240 122Z', '#f6f6f2', 1.6), marks('M110 130H290', '#a8885a', 4)) },
  { word: 'wasmiddel', alt: 'a box of washing powder with a scoop full of powder', art: g('', bg(), floor(),
    r(100, 90, 120, 172, '#3f77b8', 2.6, { rx: 6 }), r(100, 90, 120, 30, '#2f5a8a', 2, { rx: 4 }), c(160, 180, 34, '#f6f6f2', 2), marks('M144 172q16 -14 32 0M144 188q16 -14 32 0', '#7fb0c8', 3),
    p('M250 220H320L314 262H256Z', '#e8e0d0', 2.4), e(285, 220, 35, 8, '#f6f6f2', 2), ...Array.from({ length: 14 }, (_, i) => c(262 + (i * 7) % 46, 214 - (i * 3) % 8, 2, '#c9d6e8', 0))) },
  { word: 'wasverzachter', alt: 'fabric softener: a pink bottle next to a pile of soft, fluffy towels', art: g('', bg(), floor(),
    p('M90 110Q90 90 110 90H150V70H170V90Q190 92 190 120V262H90Z', '#e890b0', 2.6), r(150, 60, 20, 14, '#c86a90', 2), e(140, 180, 30, 24, '#f6d6e0', 2), p('M128 182q12 -18 24 0', 'none', 2.4, { stroke: '#c86a90' }),
    towel(220, 244, 140, '#e8c0d0'), towel(226, 226, 128, '#c9d6e8'), towel(220, 208, 140, '#f6f0e0'), p('M300 180Q330 150 350 170Q330 176 300 180Z', '#fbfaf5', 1.6), marks('M300 180L352 168', '#c9c9bd', 1.2)) },
  { word: 'vlekkenmiddel', alt: 'stain remover: a spray bottle sprays onto a stain on a white shirt', art: g('', bg(), shirt(250, 160, 1.4, '#fbfaf5', e(-14, 20, 14, 10, '#a8703a', 0, { stroke: 'none', opacity: '.7' })),
    p('M50 150H100V262H50Z', '#5aa0c0', 2.6), p('M60 150V120H100L126 132L100 140V150Z', '#f6f6f2', 2), marks('M88 140V162', '#3a3f46', 4), ...Array.from({ length: 10 }, (_, i) => c(140 + i * 8, fmt(134 + Math.sin(i) * 6 + i * 4), 1.8, '#7fb0c8', 0))) },
  { word: 'wasprogramma', alt: 'the dial of a washing machine with wash programmes at 30, 40, 60 and 90 degrees, set to 40', art: g('', bg('#e8e6e0'), r(40, 40, 320, 220, '#f6f6f2', 2.6, { rx: 12 }),
    c(200, 150, 60, '#e3e3dc', 3), ...[[30, -150], [40, -110], [60, -70], [90, -30]].map(([t, a]) => { const rad = (a * Math.PI) / 180; return g('', marks(`M${fmt(200 + Math.cos(rad) * 64)} ${fmt(150 + Math.sin(rad) * 64)}L${fmt(200 + Math.cos(rad) * 72)} ${fmt(150 + Math.sin(rad) * 72)}`, C.dark, 2.4), T(fmt(200 + Math.cos(rad) * 92), fmt(150 + Math.sin(rad) * 92 + 6), `${t}°`, 16)); }),
    marks(`M200 150L${fmt(200 + Math.cos((-110 * Math.PI) / 180) * 48)} ${fmt(150 + Math.sin((-110 * Math.PI) / 180) * 48)}`, '#c8302a', 5), c(200, 150, 8, C.dark, 0), r(150, 220, 100, 28, '#2f3a34', 2, { rx: 4 }), T(200, 241, '1:30', 18, '#9fe08a')) },
  { word: 'wasvoorschrift', alt: 'care instructions on a label: wash at 30 degrees, no bleach, iron on low, no tumble dryer, can be dry-cleaned', art: g('', bg(),
    r(60, 60, 280, 180, '#fbfaf5', 2.6, { rx: 6 }), marks('M60 90H340', '#c9c9bd', 2), T(200, 82, '100% katoen', 15, C.grey),
    careSymbol(100, 140, 'wash'), careSymbol(160, 140, 'bleach'), careSymbol(220, 140, 'iron'), careSymbol(280, 140, 'dry'), careSymbol(200, 200, 'clean')) },
  { word: 'handwas', alt: 'hand washing: two hands wash a woollen jumper in a basin of soapy water', art: g('', bg(), p('M70 150H330L310 250H90Z', '#c9d6e8', 2.6), e(200, 150, 130, 18, '#e8f2f8', 2),
    p('M130 150Q150 120 200 126Q250 120 270 150Z', '#c9708a', 2), marks('M150 140Q200 132 250 140', '#a8506a', 1.6), ...[[110, 140], [300, 142], [96, 150], [312, 152], [286, 136]].map(([x, y]) => c(x, y, 7, '#fbfaf5', 1.4)),
    limb('M40 30Q100 70 150 126', 18, '#5f8fc8'), limb('M360 30Q300 70 250 126', 18, '#5f8fc8'), e(156, 132, 18, 13, '#dfa98b', 2.2), e(244, 132, 18, 13, '#dfa98b', 2.2)) },
  { word: 'centrifugeren', alt: 'spinning: the drum of the washing machine turns very fast and the water is thrown out of the clothes', art: g('', bg(), floor(), machine(200, 162, 1, g('', p('M-30 0Q-10 -36 24 -20Q40 10 10 34Q-26 40 -30 0Z', '#7fb0c8', 1.6, { opacity: '.8' }), p('M-20 20Q0 0 20 10', 'none', 2, { stroke: '#c9604a' }))),
    p('M140 110A70 70 0 0 1 270 150', 'none', 3, { stroke: '#c8302a' }), arrow(266, 140, 270, 156, '#c8302a', 3), p('M260 230A70 70 0 0 1 130 190', 'none', 3, { stroke: '#c8302a' }), arrow(134, 200, 130, 184, '#c8302a', 3)) },
  { word: 'droogkast', alt: 'a tumble dryer with warm air drying the clothes inside', art: g('', bg(), floor(), at(200, 162, 1, r(-80, -100, 160, 200, '#f6f6f2', 2.6, { rx: 10 }), r(-80, -100, 160, 34, '#e3e3dc', 2), c(-50, -83, 9, '#a9b2bb', 1.6), c(0, 20, 58, '#9aa2aa', 2.4), c(0, 20, 46, '#3a3f46', 2),
    p('M-24 30Q-10 0 20 10Q30 30 6 44Q-20 48 -24 30Z', '#e8b23a', 1.6), p('M-30 -10Q-20 -30 0 -24L-6 -4Z', '#7fb0c8', 1.4)), ...[160, 200, 240].map((x) => p(`M${x} 50q-10 -10 0 -20t0 -20`, 'none', 3, { stroke: '#e8902a' }))) },
  { word: 'droogrek', alt: 'a drying rack with towels and a shirt hanging on it to dry', art: g('', bg(), floor(), marks('M80 262L140 120M320 262L260 120M80 120L140 262M320 120L260 262', '#a9b2bb', 4),
    ...[120, 140, 160].map((y) => marks(`M70 ${y}H330`, '#a9b2bb', 3)), r(90, 120, 70, 80, '#7fb0c8', 2, { rx: 3 }), r(176, 140, 60, 70, '#e8b23a', 2, { rx: 3 }), r(250, 120, 64, 90, '#c9708a', 2, { rx: 3 })) },
  { word: 'waslijn', alt: 'a washing line in the garden with sheets and shirts held by pegs, drying in the sun and wind', art: g('', r(0, 0, 400, 300, '#dbe7ef', 0, { stroke: 'none' }), r(0, 240, 400, 60, '#a9c98a', 0, { stroke: 'none' }), c(350, 50, 22, '#f0cf6a', 0),
    marks('M30 250V80M370 250V80', '#8a6a4a', 6), p('M30 90Q200 120 370 90', 'none', 2, { stroke: C.dark }),
    p('M70 97Q110 106 150 108V210Q110 216 70 204Z', '#fbfaf5', 2), p('M180 110Q210 112 240 110L246 180H174Z', '#7fb0c8', 2), p('M270 106Q300 102 330 98V170Q300 176 270 176Z', '#e8b23a', 2),
    ...[70, 150, 180, 240, 270, 330].map((x) => peg(x, x < 200 ? 97 + ((x - 30) / 340) * 20 : 110 - ((x - 200) / 170) * 18)), marks('M40 40q20 -6 40 0M60 60q20 -6 40 0', '#9ab0c0', 2)) },
  { word: 'kleerhanger', alt: 'a shirt on a wooden coat hanger', art: g('', bg(), marks('M0 40H400', '#a9b2bb', 5), hangerShape(200, 96, 1.2), shirt(200, 186, 1.2, '#c9d6e8')) },
  { word: 'opvouwen', alt: 'folding up the laundry: a neat pile of folded towels and shirts, and hands folding one more towel', art: g('', bg(), r(0, 230, 400, 70, '#c99a5c', 0, { stroke: 'none' }),
    towel(60, 212, 120, '#7fb0c8'), towel(64, 194, 112, '#f6f0e0'), towel(60, 176, 120, '#c9708a'), towel(64, 158, 112, '#e8b23a'),
    p('M220 170H360V214H220Z', '#9ac08a', 2), p('M220 170L290 150L360 170', '#b8d8a8', 2), e(230, 180, 14, 10, '#dfa98b', 2), e(350, 180, 14, 10, '#dfa98b', 2), arrow(290, 120, 290, 146, '#c8302a', 2.6)) },
  { word: 'vlek', alt: 'a stain: a white shirt with a big brown coffee stain', art: g('', bg(), shirt(200, 160, 1.6, '#fbfaf5', p('M-30 0Q-36 -18 -18 -22Q-4 -32 6 -18Q22 -14 16 2Q14 20 -6 18Q-26 22 -30 0Z', '#a8703a', 0, { stroke: 'none', opacity: '.75' }))) },
  { word: 'kreuken', alt: 'creasing: a cotton shirt full of wrinkles and creases', art: g('', bg(), shirt(200, 160, 1.6, '#e8eef6', g('', marks('M-34 -30l16 10l-8 6l20 12M10 -20l18 14l-10 4l14 12M-30 20l20 6l-6 8l18 4M8 30l14 -6l4 10l12 -4', '#9aa8b8', 2)))) },
  { word: 'verkleuren', alt: 'colours running: one red sock in the white wash has turned a white shirt pink', art: g('', bg(), shirt(170, 160, 1.4, '#f4b8c4'),
    p('M300 120V200Q300 220 320 222H350Q362 220 360 208Q358 196 340 196H326V120Z', '#c8302a', 2.4), marks('M300 136H326', '#a8201a', 3), arrow(286, 170, 256, 170, '#c8302a', 3)) },
  { word: 'kleurecht', alt: 'colourfast: a striped red and blue shirt is washed, and the water stays clear', art: g('', bg(), p('M80 150H320L300 260H100Z', '#dcebf3', 2.6, { opacity: '.9' }), e(200, 150, 120, 16, '#e8f2f8', 2),
    shirt(200, 150, 1, '#fbfaf5', g('', ...[-40, -16, 8, 32].map((dy) => r(-40, dy, 80, 10, dy % 2 ? '#c8302a' : '#3f77b8', 0, { stroke: 'none' })))), marks('M300 70L314 86 342 52', '#4f8a3a', 6)) },
  { word: 'pluizen', alt: 'pilling: a woollen jumper is covered in small balls of fluff', art: g('', bg(), at(200, 160, 1.6, p('M-40 -60L-14 -68Q0 -58 14 -68L40 -60L70 -24L54 -8L40 -24V60H-40V-24L-54 -8L-70 -24Z', '#9a8ac0', 2.4), marks('M-14 -68Q0 -54 14 -68', '#7a6aa0', 3),
    ...[[-30, -36], [-12, -44], [18, -40], [30, -20], [-24, -14], [4, -18], [-34, 8], [-8, 4], [22, 2], [34, 22], [-20, 26], [8, 30], [-30, 44], [20, 44], [-4, 50], [-54, -20], [56, -18], [36, 40]].map(([x, y]) => c(x, y, 3.2, '#c8bce0', 1)), marks('M-40 52H40', '#7a6aa0', 3))) },
  { word: 'slijten', alt: 'worn out: a pair of jeans where the fabric at the knee has worn thin and is almost a hole', art: g('', bg(),
    p('M130 40H270L280 260H214L200 120L186 260H120Z', '#4f6a9a', 2.6), marks('M130 56H270', '#3f5a8a', 3), marks('M200 56V120', '#3f5a8a', 2),
    e(160, 180, 22, 14, '#a8b8d8', 0, { stroke: 'none' }), e(160, 180, 12, 6, '#f6f6f2', 1, { stroke: '#a8b8d8' }), ...Array.from({ length: 6 }, (_, i) => marks(`M${144 + i * 6} 174h6`, '#e8eef6', 1.2))) },
  { word: 'stomerij', alt: 'a dry cleaner’s: clean suits hang in plastic covers on a rail behind the counter', art: g('', bg('#e8e6e0'), marks('M30 60H370', '#7a8088', 4),
    ...[80, 150, 220, 290].map((x, i) => g('', hangerShape(x, 82, 0.6), p(`M${x - 34} 86H${x + 34}V220H${x - 34}Z`, ['#3a3f46', '#5f6a8a', '#7a4a3a', '#2f4a3c'][i], 2), p(`M${x - 38} 76H${x + 38}V226H${x - 38}Z`, '#e8f2f8', 1.6, { opacity: '.45' }))),
    r(0, 230, 400, 70, '#c99a5c', 2.4), r(300, 210, 60, 20, '#3a3f46', 2, { rx: 3 })) },
];
