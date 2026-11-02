import { C, p, c, e, r, g, at, marks, limb } from './lib.mjs';
import { arrow } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, italic = false, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" ${italic ? 'font-style="italic" ' : ''}fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const STEEL = '#a9b2bb';
const RED = '#c8302a';
const BLUE = '#3f77b8';
const fmt = (n) => n.toFixed(1);
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const floor = () => r(0, 262, 400, 38, '#d8cfb8', 0, { stroke: 'none' });
/** Stress–strain axes with the curve; part = 'elastic' or 'plastic' for the highlight. */
const stress = (part) => {
  const lin = 'M60 250L130 110'; const pl = 'M130 110Q170 84 220 76Q280 72 320 92'; const X = [326, 96];
  return g('', arrow(60, 250, 380, 250, C.dark, 2.4), arrow(60, 250, 60, 30, C.dark, 2.4), T(44, 44, 'σ', 24, C.dark, true), T(370, 276, 'ε', 24, C.dark, true),
    p(lin, 'none', part === 'elastic' ? 7 : 3, { stroke: part === 'elastic' ? BLUE : C.grey }), p(pl, 'none', part === 'plastic' ? 7 : 3, { stroke: part === 'plastic' ? '#d9762f' : C.grey }),
    marks(`M${X[0] - 8} ${X[1] - 8}L${X[0] + 8} ${X[1] + 8}M${X[0] + 8} ${X[1] - 8}L${X[0] - 8} ${X[1] + 8}`, RED, 3),
    part === 'elastic' ? g('', arrow(110, 160, 82, 214, BLUE, 3)) : g('', marks('M220 76L307 250', '#d9762f', 2.6, { 'stroke-dasharray': '8 6' }), arrow(276, 188, 300, 236, '#d9762f', 2.6), c(307, 250, 6, '#d9762f', 0)));
};
const elementTile = (x, y, sym, num, color) => g('', r(x, y, 120, 130, color, 3, { rx: 8 }), T(x + 18, y + 30, String(num), 20, C.dark, false, 'start'), T(x + 60, y + 96, sym, 56, C.dark));
const hammer = (x, y, rot) => g(`rotate(${rot} ${x} ${y})`, r(x - 8, y, 16, 110, '#8a5a3a', 2, { rx: 4 }), r(x - 34, y - 26, 68, 30, '#5f6a74', 2.4, { rx: 4 }));

export default [
  { word: 'elasticiteit', alt: 'elasticity: in the straight first part of the graph the metal goes back to its old length when you let go', art: g('', bg(), stress('elastic')) },
  { word: 'plastisch', alt: 'plastic deformation: after the bend in the graph the metal does not return to zero when you let go; it stays longer', art: g('', bg(), stress('plastic')) },
  { word: 'vervormen', alt: 'deforming: a metal can that has been crushed out of shape', art: g('', bg(), floor(),
    p('M150 100Q140 60 170 56H230Q260 60 250 100L262 130L240 150L262 180L246 210L256 250Q250 262 200 262Q150 262 144 250L156 214L136 186L160 156L138 128Z', '#c9d0d6', 2.6),
    e(200, 58, 30, 8, '#e3e7ea', 2), marks('M152 128L184 140L160 156M246 128L216 144L240 150M156 214L190 200L136 186M246 210L210 196L262 180', '#8a9098', 2), r(170, 160, 60, 40, '#c8302a', 0, { stroke: 'none', opacity: '.8', transform: 'rotate(-6 200 180)' })) },
  { word: 'buigen', alt: 'bending: two hands bend a metal rod into a curve', art: g('', bg(), p('M70 210Q200 70 330 210', 'none', 14, { stroke: '#7a8088' }), p('M70 210Q200 70 330 210', 'none', 8, { stroke: STEEL }),
    limb('M20 280Q50 250 70 214', 16, '#5f8fc8'), limb('M380 280Q350 250 330 214', 16, '#5f8fc8'), e(70, 210, 18, 14, C.skin2, 2.2), e(330, 210, 18, 14, C.skin2, 2.2), arrow(110, 90, 140, 112, RED, 2.6), arrow(290, 90, 260, 112, RED, 2.6)) },
  { word: 'doorbuigen', alt: 'sagging: a shelf resting on two supports bends down in the middle under heavy books', art: g('', bg(), r(40, 160, 20, 100, '#8a6a4a', 2), r(340, 160, 20, 100, '#8a6a4a', 2),
    marks('M50 152H350', C.grey, 1.6, { 'stroke-dasharray': '6 6' }), p('M44 152Q200 196 356 152V164Q200 208 44 164Z', '#c99a5c', 2.4),
    ...[[120, 0], [146, 0], [172, 0], [198, 0], [224, 0], [250, 0], [276, 0]].map(([x], i) => { const yb = 152 + 44 * (1 - ((x - 200) / 156) ** 2) - 2; return r(x - 12, fmt(yb - 60), 22, 60, ['#c9604a', '#5f8fc8', '#e8b23a', '#7c947e', '#8a5a7a', '#c9604a', '#5f8fc8'][i], 1.6, { transform: `rotate(${fmt((x - 200) / 9)} ${x} ${fmt(yb)})` }); }),
    arrow(200, 70, 200, 100, RED, 3)) },
  { word: 'torsie', alt: 'torsion: one end of a shaft is fixed to a wall and the other end is twisted, so the lines on it turn into a spiral', art: g('', bg(), r(20, 80, 30, 140, '#c9c0b0', 2), ...Array.from({ length: 8 }, (_, i) => marks(`M20 ${92 + i * 16}l-12 10`, C.grey, 1.6)),
    r(50, 128, 290, 44, STEEL, 2.6), e(340, 150, 10, 22, '#c9d0d6', 2.4), ...[0, 1, 2, 3].map((k) => p(`M${60 + k * 60} 128Q${100 + k * 60} 150 ${120 + k * 60} 172`, 'none', 1.8, { stroke: '#5f6a74' })),
    p('M350 110A40 40 0 0 1 350 190', 'none', 3.4, { stroke: RED }), arrow(352, 186, 340, 192, RED, 3.4)) },
  { word: 'barsten', alt: 'cracking: a window pane has cracked, with lines spreading from the point where it was hit', art: g('', bg(), r(60, 30, 280, 240, '#c9a878', 3), r(76, 46, 248, 208, '#dcebf3', 2),
    marks('M220 120L250 60M220 120L310 100M220 120L300 170M220 120L240 240M220 120L150 200M220 120L100 120M220 120L150 60', '#5f7f96', 2), marks('M236 90L262 96M260 140L276 120M200 160L230 170', '#5f7f96', 1.4), c(220, 120, 5, '#5f7f96', 0)) },
  { word: 'vermoeiing', alt: 'fatigue: a metal strip that is bent back and forth again and again gets a crack and finally breaks', art: g('', bg(), r(150, 230, 100, 30, '#7a8088', 2), r(192, 110, 16, 122, STEEL, 2),
    marks('M192 200L202 196L196 206', RED, 2.4), p('M150 80Q200 50 250 80', 'none', 3, { stroke: RED }), arrow(160, 76, 146, 86, RED, 3), arrow(240, 76, 254, 86, RED, 3), T(200, 40, '× 1000', 20, RED)) },
  { word: 'hardheid', alt: 'measuring hardness: a hard diamond point is pushed into a metal block and leaves a small square mark', art: g('', bg(), r(60, 180, 280, 80, '#a9b2bb', 2.6), r(60, 180, 280, 10, '#c9d0d6', 0, { stroke: 'none' }),
    r(184, 40, 32, 70, '#5f6a74', 2), p('M184 110H216L200 150Z', '#e8f2f8', 2.4), arrow(200, 20, 200, 38, RED, 3), p('M186 180L200 192L214 180Z', '#5f6a74', 1.6),
    p('M260 220L290 206L320 220L290 234Z', 'none', 2, { stroke: '#5f6a74' }), marks('M260 220L320 220M290 206L290 234', '#5f6a74', 1.2), marks('M214 186L258 214', C.grey, 1.4, { 'stroke-dasharray': '4 4' })) },
  { word: 'bros', alt: 'brittle: a ceramic plate has fallen and broken into sharp pieces without bending first', art: g('', bg(), floor(), g('translate(0 12)',
    p('M60 240L110 196L136 214L120 246Z', '#f6f4ee', 2.4), marks('M66 236L108 202', '#5f8fc8', 3),
    p('M150 200L200 178L214 206L184 232L160 220Z', '#f6f4ee', 2.4), marks('M156 198L198 182', '#5f8fc8', 3),
    p('M230 196L290 190L300 222L262 236L244 214Z', '#f6f4ee', 2.4), marks('M236 196L288 192', '#5f8fc8', 3),
    p('M300 236L340 210L370 238L330 254Z', '#f6f4ee', 2.4), marks('M306 234L338 214', '#5f8fc8', 3),
    ...[[120, 170], [250, 160], [330, 180], [200, 240]].map(([x, y]) => marks(`M${x} ${y}l6 -10M${x + 8} ${y}l8 -6`, C.grey, 2)))) },
  { word: 'taai', alt: 'tough: a hammer hits a steel plate, which gets a dent but does not break', art: g('', bg(), floor(), p('M80 220H180Q200 236 220 220H320V250H80Z', '#a9b2bb', 2.6), hammer(230, 120, -40),
    ...[[176, 206], [200, 196], [224, 206]].map(([x, y]) => marks(`M${x} ${y}l-6 -10`, C.dark, 2)), marks('M330 120L342 134 366 104', '#4f8a3a', 6)) },
  { word: 'corrosie', alt: 'corrosion: an iron bolt and nut covered in orange-brown rust', art: g('', bg(),
    r(120, 90, 160, 40, '#8a8f96', 2.6), r(176, 130, 48, 140, '#8a8f96', 2.6), ...Array.from({ length: 9 }, (_, i) => marks(`M176 ${142 + i * 14}L224 ${150 + i * 14}`, '#6a6f76', 2)),
    ...[[140, 104, 16, 10], [250, 112, 18, 9], [196, 160, 14, 20], [210, 220, 12, 16], [186, 250, 10, 10], [160, 100, 8, 8]].map(([x, y, rx, ry]) => e(x, y, rx, ry, '#b8642a', 0, { stroke: 'none', opacity: '.85' })),
    ...[[232, 182], [168, 206], [240, 240]].map(([x, y]) => c(x, y, 3, '#9a4a1a', 0))) },
  { word: 'legering', alt: 'an alloy: in the grid of metal atoms some atoms of another metal take their place', art: g('', bg(),
    ...Array.from({ length: 6 }, (_, j) => Array.from({ length: 8 }, (_, i) => { const other = [[2, 1], [5, 2], [1, 4], [6, 4], [3, 3], [4, 0]].some(([a, b]) => a === i && b === j); return c(70 + i * 38, 60 + j * 38, other ? 17 : 14, other ? '#e8b23a' : '#a9b2bb', 2); })).flat()) },
  { word: 'brons', alt: 'bronze: a bronze medal for third place on a red and white ribbon', art: g('', bg(), p('M170 30L200 140L230 30Z', '#c8302a', 2), p('M184 30L200 90L216 30Z', '#f6f4ee', 0, { stroke: 'none' }),
    c(200, 190, 66, '#b87a3a', 3), c(200, 190, 50, '#c88a4a', 2), T(200, 214, '3', 64, '#7a4a1a')) },
  { word: 'aluminium', alt: 'aluminium: element 13, Al, and a drink can made of aluminium', art: g('', bg(), elementTile(50, 80, 'Al', 13, '#d6dce2'),
    p('M240 90H330V250H240Z', '#c9d0d6', 2.6), e(285, 90, 45, 10, '#e3e7ea', 2), e(285, 250, 45, 10, '#a9b2bb', 2), r(240, 140, 90, 60, '#5f8fc8', 0, { stroke: 'none' }), marks('M268 86q8 -6 18 0', '#7a8088', 2.4)) },
  { word: 'titanium', alt: 'titanium: element 22, Ti, a strong and light metal that does not rust', art: g('', bg(), elementTile(50, 80, 'Ti', 22, '#c9c4d8'),
    c(232, 222, 34, 'none', 4, { stroke: '#3a3f46' }), c(358, 222, 34, 'none', 4, { stroke: '#3a3f46' }), marks('M232 222L286 222L272 150L232 222M272 150H340M286 222L344 168M340 150L358 222', '#8a8aa0', 6), marks('M262 142H284M336 140l10 -8', '#3a3f46', 5), marks('M272 150L268 140M340 150L338 140', '#8a8aa0', 4)) },
  { word: 'kunststof', alt: 'plastics: a plastic bucket, a bottle and toy bricks', art: g('', bg(), floor(),
    p('M60 140H160L150 262H70Z', '#5f8fc8', 2.4), p('M60 140Q110 90 160 140', 'none', 3, { stroke: '#3f6aa8' }), p('M190 120Q190 100 205 96V80H225V96Q240 100 240 120V262H190Z', '#bcd8e8', 2.4, { opacity: '.9' }), r(203, 70, 24, 12, '#c8302a', 2),
    r(270, 222, 50, 40, '#e8b23a', 2), r(320, 222, 50, 40, '#c8302a', 2), r(290, 182, 50, 40, '#4f9a3c', 2), ...[[285, 222], [305, 222], [335, 222], [355, 222], [305, 182], [325, 182]].map(([x, y]) => r(x - 6, y - 6, 12, 6, '#f6f4ee', 1, { rx: 2, opacity: '.5' }))) },
  { word: 'composiet', alt: 'a composite: layers of strong fibres held together in a hard material, seen from the side', art: g('', bg(),
    ...[0, 1, 2, 3].map((k) => g('', r(60, 70 + k * 42, 280, 42, k % 2 ? '#e8d8a8' : '#d8c890', 2), k % 2 ? g('', ...Array.from({ length: 14 }, (_, i) => c(76 + i * 20, 91 + k * 42, 5, '#3a3f46', 0))) : g('', ...Array.from({ length: 3 }, (_, i) => marks(`M64 ${82 + k * 42 + i * 9}H336`, '#3a3f46', 2.4)))))) },
  { word: 'koolstofvezel', alt: 'carbon fibre: a black woven sheet of carbon fibres', art: g('', bg(), r(70, 40, 260, 220, '#2a2a2e', 2.6),
    ...Array.from({ length: 9 }, (_, i) => Array.from({ length: 8 }, (_, j) => { const x = 74 + i * 28.5; const y = 44 + j * 27; return (i + j) % 2 ? r(x, y, 26, 24, '#3a3a40', 0, { stroke: 'none' }) : r(x, y, 26, 24, '#4a4a52', 0, { stroke: 'none' }); })).flat(),
    ...Array.from({ length: 9 }, (_, i) => Array.from({ length: 8 }, (_, j) => marks(`M${78 + i * 28.5} ${(i + j) % 2 ? 48 + j * 27 : 56 + j * 27}h18`, '#6a6a76', 1.4))).flat()) },
  { word: 'keramiek', alt: 'ceramics: a pottery vase and a plate made from baked clay', art: g('', bg(), floor(),
    p('M150 90Q140 120 120 140Q100 180 120 220Q140 262 200 262Q260 262 280 220Q300 180 280 140Q260 120 250 90Z', '#c8703a', 2.6), e(200, 90, 50, 10, '#a85a2a', 2.4), marks('M120 180Q200 200 280 180M126 210Q200 228 274 210', '#f0d0a0', 4),
    e(330, 252, 50, 10, '#e8e0d0', 2.4), e(330, 250, 34, 6, '#5f8fc8', 0, { stroke: 'none', opacity: '.5' })) },
];
