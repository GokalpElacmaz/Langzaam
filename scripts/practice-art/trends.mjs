import { C, p, c, e, r, g, marks } from './lib.mjs';
import { arrow } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const RED = '#c8302a';
const BLUE = '#3f77b8';
const GREEN = '#4f8a3a';
const fmt = (n) => n.toFixed(1);
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const axes = () => g('', arrow(50, 250, 380, 250, C.dark, 2.4), arrow(50, 250, 50, 30, C.dark, 2.4));
/** A line chart through values 0–1 (0 at the bottom) over the chart area. */
const series = (vals, color = BLUE, w = 4, dashed = false) => p(vals.map((v, i) => `${i ? 'L' : 'M'}${fmt(70 + (i * 290) / (vals.length - 1))} ${fmt(240 - v * 190)}`).join(''), 'none', w, { stroke: color, 'stroke-linejoin': 'round', ...(dashed ? { 'stroke-dasharray': '8 6' } : {}) });
const pt = (vals, i) => [70 + (i * 290) / (vals.length - 1), 240 - vals[i] * 190];
const bar = (x, h, fill = BLUE, w = 60) => r(x, 250 - h, w, h, fill, 2.2);
const coinStack = (x, n) => g('', ...Array.from({ length: n }, (_, i) => e(x, 240 - i * 12, 26, 9, '#e8c04a', 1.8)));
const priceTag = (x, y, text, fill = '#f6f0e0', strike = false) => g('', p(`M${x} ${y}H${x + 120}V${y + 56}H${x}L${x - 22} ${y + 28}Z`, fill, 2.4), c(x - 6, y + 28, 5, PAPER, 1.4), T(x + 60, y + 38, text, 24), strike ? marks(`M${x + 8} ${y + 42}L${x + 112} ${y + 16}`, RED, 4) : '');

const DOWN = [0.9, 0.82, 0.86, 0.7, 0.62, 0.5, 0.45, 0.3, 0.22, 0.12];
const WAVE = [0.5, 0.75, 0.35, 0.7, 0.3, 0.8, 0.4, 0.65, 0.35, 0.6];
const PEAK = [0.2, 0.25, 0.3, 0.42, 0.6, 0.9, 0.55, 0.4, 0.32, 0.28];
const LOW = [0.75, 0.65, 0.5, 0.35, 0.12, 0.25, 0.4, 0.5, 0.58, 0.62];
const NOISY = [0.2, 0.32, 0.22, 0.4, 0.35, 0.5, 0.42, 0.6, 0.55, 0.72, 0.66, 0.82];
const FEVER = [0.3, 0.55, 0.85, 0.9, 0.7, 0.5, 0.35, 0.3];
const PAST = [0.3, 0.35, 0.33, 0.42, 0.45, 0.5];
const FLAT = [0.5, 0.51, 0.49, 0.5, 0.5, 0.51, 0.5, 0.49, 0.5, 0.5];
const PLATEAU = [0.05, 0.2, 0.36, 0.5, 0.6, 0.66, 0.68, 0.69, 0.69, 0.69];
const GENTLE = [0.1, 0.17, 0.24, 0.31, 0.38, 0.45, 0.52, 0.59, 0.66, 0.73];

export default [
  { word: 'verdubbelen', alt: 'doubling: a bar becomes twice as tall', art: g('', bg(), axes(), bar(110, 80), bar(230, 160, '#5aa0c0'), arrow(180, 200, 222, 160, RED, 3), T(200, 150, '× 2', 26, RED)) },
  { word: 'halveren', alt: 'halving: a cake is cut into two equal halves', art: g('', bg(), r(0, 230, 400, 70, '#c99a5c', 0, { stroke: 'none' }),
    p('M120 160A70 24 0 0 0 190 184V214A70 24 0 0 1 120 190Z', '#e8b880', 2.4), p('M120 160A70 24 0 0 1 190 136V184Z', '#f6e6c8', 2.4), p('M190 136V184', 'none', 2),
    p('M290 160A70 24 0 0 1 220 184V214A70 24 0 0 0 290 190Z', '#e8b880', 2.4), p('M290 160A70 24 0 0 0 220 136V184Z', '#f6e6c8', 2.4), marks('M205 90V120', '#8a9098', 4), T(205, 76, '÷ 2', 24, RED)) },
  { word: 'verdrievoudigen', alt: 'tripling: one stack of coins becomes three times as high', art: g('', bg(), r(0, 250, 400, 50, '#d8cfb8', 0, { stroke: 'none' }), coinStack(110, 4), arrow(160, 200, 220, 200, RED, 3), T(190, 186, '× 3', 24, RED), coinStack(290, 12)) },
  { word: 'daling', alt: 'a fall: a line on a graph that goes down', art: g('', bg(), axes(), series(DOWN, RED), arrow(fmt(pt(DOWN, 8)[0]), fmt(pt(DOWN, 8)[1]), fmt(pt(DOWN, 9)[0] + 6), fmt(pt(DOWN, 9)[1] + 6), RED, 4)) },
  { word: 'schommelen', alt: 'fluctuating: a line on a graph that goes up and down again and again', art: g('', bg(), axes(), marks('M60 145H370', C.grey2, 1.6, { 'stroke-dasharray': '6 6' }), series(WAVE)) },
  { word: 'piek', alt: 'a peak: the highest point on a graph, circled', art: g('', bg(), axes(), series(PEAK), c(fmt(pt(PEAK, 5)[0]), fmt(pt(PEAK, 5)[1]), 16, 'none', 3, { stroke: RED }), marks(`M${fmt(pt(PEAK, 5)[0])} ${fmt(pt(PEAK, 5)[1] + 16)}V250`, RED, 1.6, { 'stroke-dasharray': '5 5' })) },
  { word: 'dieptepunt', alt: 'a low point: the lowest point on a graph, circled', art: g('', bg(), axes(), series(LOW), c(fmt(pt(LOW, 4)[0]), fmt(pt(LOW, 4)[1]), 16, 'none', 3, { stroke: RED }), arrow(fmt(pt(LOW, 4)[0]), 60, fmt(pt(LOW, 4)[0]), fmt(pt(LOW, 4)[1] - 20), RED, 3)) },
  { word: 'trend', alt: 'a trend: scattered points that go up and down, but a dashed line shows they go up overall', art: g('', bg(), axes(), ...NOISY.map((v, i) => c(fmt(70 + (i * 290) / 11), fmt(240 - v * 190), 6, BLUE, 1.6)), p('M70 213L360 92', 'none', 3, { stroke: RED, 'stroke-dasharray': '10 7' }), arrow(330, 104, 366, 90, RED, 3)) },
  { word: 'verloop', alt: 'the course of a fever over a week: it goes up, reaches a high point and goes down again', art: g('', bg(), axes(), series(FEVER, '#d9762f'), ...FEVER.map((v, i) => c(fmt(pt(FEVER, i)[0]), fmt(pt(FEVER, i)[1]), 4.4, '#d9762f', 0)),
    ...['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo', ''].map((d, i) => T(fmt(pt(FEVER, i)[0]), 272, d, 13, C.grey)), marks('M60 183H370', RED, 1.4, { 'stroke-dasharray': '4 6' })) },
  { word: 'verhoging', alt: 'an increase: the price on a tag goes up from 2,00 to 2,50 euro', art: g('', bg(), priceTag(70, 70, '€ 2,00'), arrow(200, 180, 230, 150, RED, 3), priceTag(250, 110, '€ 2,50', '#f6d6d0')) },
  { word: 'verlaging', alt: 'a reduction: the old price on a tag is crossed out and a lower price is written under it', art: g('', bg(), priceTag(150, 60, '€ 40', '#f6f0e0', true), priceTag(150, 160, '€ 25', '#d6ecd0'), arrow(200, 124, 200, 154, GREEN, 3)) },
  { word: 'raming', alt: 'an estimate: the plan of a bridge with a rough price of about ten million euro', art: g('', bg('#e8eef2'), r(30, 40, 340, 220, '#3f6a9a', 2.6), ...Array.from({ length: 10 }, (_, i) => marks(`M${30 + i * 34} 40V260`, '#5a84b0', 1)), ...Array.from({ length: 7 }, (_, i) => marks(`M30 ${40 + i * 34}H370`, '#5a84b0', 1)),
    p('M60 180Q200 90 340 180', 'none', 3, { stroke: '#e8f2f8' }), marks('M60 180H340M100 180V160M140 180V138M200 180V128M260 180V138M300 180V160', '#e8f2f8', 2.4), T(200, 232, '≈ € 10 000 000', 24, '#f6e6a0')) },
  { word: 'prognose', alt: 'a forecast: the line of the past continues as a dashed line into the future, with a widening band of uncertainty', art: g('', bg(), axes(),
    p(`M270 ${fmt(240 - 0.5 * 190)}L360 ${fmt(240 - 0.85 * 190)}V${fmt(240 - 0.45 * 190)}Z`, '#f6d6b0', 0, { stroke: 'none', opacity: '.8' }),
    p(PAST.map((v, i) => `${i ? 'L' : 'M'}${fmt(70 + i * 40)} ${fmt(240 - v * 190)}`).join(''), 'none', 4, { stroke: BLUE }), p(`M270 ${fmt(240 - 0.5 * 190)}L360 ${fmt(240 - 0.65 * 190)}`, 'none', 4, { stroke: '#d9762f', 'stroke-dasharray': '8 6' }), marks('M270 40V250', C.grey, 1.6, { 'stroke-dasharray': '4 6' })) },
  { word: 'stabiel', alt: 'stable: a line on a graph that stays at the same level', art: g('', bg(), axes(), series(FLAT, GREEN)) },
  { word: 'stagneren', alt: 'stagnating: a line goes up at first and then stops growing and stays flat', art: g('', bg(), axes(), series(PLATEAU), marks(`M${fmt(pt(PLATEAU, 5)[0])} ${fmt(240 - 0.69 * 190 - 12)}H360`, RED, 2, { 'stroke-dasharray': '6 6' })) },
  { word: 'geleidelijk', alt: 'gradual: a line that rises slowly and evenly, a little bit at every step', art: g('', bg(), axes(), ...GENTLE.map((v, i) => i ? marks(`M${fmt(pt(GENTLE, i - 1)[0])} ${fmt(pt(GENTLE, i - 1)[1])}H${fmt(pt(GENTLE, i)[0])}V${fmt(pt(GENTLE, i)[1])}`, BLUE, 4) : '')) },
  { word: 'aanzienlijk', alt: 'considerable: the second bar is much taller than the first; the difference is big', art: g('', bg(), axes(), bar(110, 60), bar(240, 190, '#5aa0c0'), marks('M180 190H236M180 60H236', C.grey, 1.6, { 'stroke-dasharray': '4 4' }), p('M200 186Q192 186 192 176V130Q192 125 186 125Q192 125 192 120V74Q192 64 200 64', 'none', 3, { stroke: RED })) },
  { word: 'verwaarloosbaar', alt: 'negligible: two bars that are almost the same height; the difference is so small you hardly see it', art: g('', bg(), axes(), bar(110, 150), bar(230, 151.5, '#5aa0c0'), c(260, 98, 24, 'none', 2.4, { stroke: RED }), arrow(276, 82, 330, 50, RED, 2.4), T(352, 46, '+0,01', 18, RED)) },
  { word: 'horizontaal', alt: 'horizontal: a spirit level lies on a shelf, and the bubble is exactly in the middle', art: g('', bg(), r(40, 200, 320, 16, '#c99a5c', 2), r(80, 160, 240, 40, '#e8b23a', 2.6, { rx: 6 }), r(170, 168, 60, 24, '#c8e8a0', 2, { rx: 10 }), e(200, 180, 12, 8, '#f6fbe6', 1.4), marks('M184 168V192M216 168V192', C.dark, 2), arrow(20, 100, 380, 100, BLUE, 3), arrow(380, 100, 20, 100, BLUE, 3)) },
  { word: 'verticaal', alt: 'vertical: a plumb line hangs straight down from a hook on the ceiling', art: g('', bg(), r(0, 0, 400, 30, '#c9c4b8', 0, { stroke: 'none' }), c(200, 36, 6, '#7a8088', 2), marks('M200 42V220', C.dark, 1.8), p('M188 220H212L200 256Z', '#b8862a', 2.2), arrow(120, 40, 120, 260, BLUE, 3), arrow(120, 260, 120, 40, BLUE, 3)) },
];
