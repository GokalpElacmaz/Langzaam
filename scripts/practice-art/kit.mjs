/** Shared props for the later B2 sheets: rooms, paperwork, screens, money and signs. */
import { C, p, c, e, r, g, at, marks, limb, hand, shoulder } from './lib.mjs';

export const room = (fill = '#efe9dc', floor = '#d9cfb8') => g('', r(0, 0, 400, 300, fill, 0, { stroke: 'none' }), r(0, 240, 400, 60, floor, 0, { stroke: 'none' }));
export const night = (fill = '#2f3746') => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
export const desk = (x = 60, y = 210, w = 280) => g('', r(x, y, w, 14, C.brown2, 2.4), r(x + 10, y + 14, 10, 300 - y - 14, C.brown2, 2), r(x + w - 20, y + 14, 10, 300 - y - 14, C.brown2, 2));
/** A sheet of paper with text lines; lines = number of lines. */
export const paper = (x, y, w = 80, h = 100, lines = 4, fill = C.white) => g('', r(x, y, w, h, fill, 2), ...Array.from({ length: lines }, (_, i) => marks(`M${x + 10} ${y + 16 + i * (h - 26) / Math.max(lines - 1, 1)}H${x + w - 10 - (i % 2) * 14}`, C.grey, 2)));
export const signature = (x, y) => marks(`M${x} ${y}q8 -16 14 0t14 0q6 -10 12 -2`, C.blue2, 2.2);
export const pen = (x, y, rot = -40) => g(`translate(${x} ${y}) rotate(${rot})`, r(-4, -40, 8, 40, C.blue2, 1.6), p('M-4 0L0 10 4 0Z', C.dark, 1.2));
export const laptop = (x, y, s = 1, screen = C.water) => at(x, y, s, r(-50, -70, 100, 66, C.dark, 2.2), r(-44, -64, 88, 54, screen, 1.4), p('M-62 -4H62L54 6H-54Z', C.grey3, 2));
export const phone = (x, y, s = 1, screen = C.water) => at(x, y, s, r(-16, -30, 32, 60, C.dark, 2, { rx: 5 }), r(-12, -24, 24, 46, screen, 1.2));
export const screen = (x, y, w, h, fill = C.water) => g('', r(x, y, w, h, C.dark, 2.4, { rx: 4 }), r(x + 6, y + 6, w - 12, h - 12, fill, 1.4));
export const coin = (x, y, rad = 14) => g('', c(x, y, rad, C.yellow2, 2), c(x, y, rad - 5, 'none', 1.4));
export const coins = (x, y, n = 4) => g('', ...Array.from({ length: n }, (_, i) => e(x, y - i * 7, 20, 7, C.yellow2, 1.8)));
export const note = (x, y, w = 60, h = 32, fill = C.green3) => g('', r(x, y, w, h, fill, 2), c(x + w / 2, y + h / 2, 8, 'none', 1.6));
export const euro = (x, y, s = 1, color = C.dark) => at(x, y, s, marks('M10 -12Q-4 -18 -10 -4Q-14 10 0 14Q6 16 10 12M-16 -4H4M-16 4H2', color, 3));
export const clock = (x, y, rad = 26, h = -60, m = 90) => {
  const hx = Math.cos((h * Math.PI) / 180) * rad * 0.5; const hy = Math.sin((h * Math.PI) / 180) * rad * 0.5;
  const mx = Math.cos((m * Math.PI) / 180) * rad * 0.75; const my = Math.sin((m * Math.PI) / 180) * rad * 0.75;
  return g('', c(x, y, rad, C.white, 2.4), marks(`M${x} ${y}l${hx.toFixed(1)} ${hy.toFixed(1)}M${x} ${y}l${mx.toFixed(1)} ${my.toFixed(1)}`, C.dark, 2.6));
};
export const calendar = (x, y, w = 80, h = 70, mark = -1) => g('', r(x, y, w, h, C.white, 2), r(x, y, w, 16, C.brick, 2),
  ...Array.from({ length: 12 }, (_, i) => r(x + 6 + (i % 4) * ((w - 12) / 4), y + 22 + Math.floor(i / 4) * ((h - 28) / 3), (w - 12) / 4 - 4, (h - 28) / 3 - 4, i === mark ? C.yellow2 : C.cream, 1)));
export const bubble = (x, y, w = 120, h = 60, fill = C.white, tail = -1) => g('', r(x, y, w, h, fill, 2.2, { rx: 16 }), p(`M${x + w / 2 + tail * 10} ${y + h - 1}l${tail * 18} 20l${-tail * 4} -20`, fill, 2.2));
export const thought = (x, y, s = 1, inside = '') => at(x, y, s, c(-60, 60, 6, C.white, 1.6), c(-44, 44, 9, C.white, 1.6), e(0, 0, 60, 40, C.white, 2.2), inside);
export const bulb = (x, y, s = 1) => at(x, y, s, c(0, 0, 22, C.yellow2, 2), r(-9, 20, 18, 14, C.grey, 1.6), marks('M-34 -24l-10 -10M34 -24l10 -10M0 -34v-14', C.yellow, 3));
export const check = (x, y, s = 1, color = C.green4) => at(x, y, s, marks('M-14 0L-4 12 16 -14', color, 6));
export const cross = (x, y, s = 1, color = C.brick) => at(x, y, s, marks('M-12 -12L12 12M12 -12L-12 12', color, 6));
export const star = (x, y, rad = 14, fill = C.yellow2) => p(Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5; const rr = i % 2 ? rad * 0.45 : rad;
  return `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`;
}).join('') + 'Z', fill, 1.8);
export const arrow = (x1, y1, x2, y2, color = C.dark, sw = 4) => {
  const a = Math.atan2(y2 - y1, x2 - x1); const l = 12;
  const ax = (k) => (x2 - Math.cos(a + k) * l).toFixed(1); const ay = (k) => (y2 - Math.sin(a + k) * l).toFixed(1);
  return marks(`M${x1} ${y1}L${x2} ${y2}M${ax(0.5)} ${ay(0.5)}L${x2} ${y2}L${ax(-0.5)} ${ay(-0.5)}`, color, sw);
};
/** A bar chart; values 0..1. */
export const bars = (x, y, values, w = 22, h = 100, fill = C.blue2) => g('', marks(`M${x} ${y - h - 6}V${y}H${x + values.length * (w + 8) + 8}`, C.dark, 2.4), ...values.map((v, i) => r(x + 8 + i * (w + 8), y - v * h, w, v * h, Array.isArray(fill) ? fill[i] : fill, 1.8)));
export const building = (x, y, w = 120, h = 160, fill = C.grey2, rows = 4, cols = 3) => g('', r(x, y - h, w, h, fill, 2.4), ...Array.from({ length: rows * cols }, (_, i) => r(x + 12 + (i % cols) * ((w - 24) / cols), y - h + 14 + Math.floor(i / cols) * ((h - 40) / rows), (w - 24) / cols - 10, (h - 40) / rows - 10, C.water, 1.4)));
export const door = (x, y, w = 60, h = 110, fill = C.brown2) => g('', r(x, y - h, w, h, fill, 2.4), c(x + w - 12, y - h / 2, 4, C.yellow2, 1.4));
export const box = (x, y, w = 70, h = 50, fill = C.tan2) => g('', r(x, y, w, h, fill, 2.2), marks(`M${x} ${y + 12}H${x + w}M${x + w / 2} ${y}V${y + 12}`, C.brown, 1.8));
export const badge = (x, y, text = '', fill = C.white) => g('', r(x, y, 50, 30, fill, 1.8, { rx: 4 }), marks(`M${x + 8} ${y + 12}H${x + 42}M${x + 8} ${y + 20}H${x + 32}`, C.grey, 2));
export const scale2 = (x, y, s = 1) => at(x, y, s, marks('M0 -80V0M-50 -70H50', C.dark, 4), p('M-70 -30L-50 -70 -30 -30Z', 'none', 2), p('M30 -30L50 -70 70 -30Z', 'none', 2), e(-50, -30, 22, 6, C.yellow2, 2), e(50, -30, 22, 6, C.yellow2, 2), r(-24, 0, 48, 10, C.brown2, 2));
export const magnifier = (x, y, s = 1) => at(x, y, s, c(0, 0, 26, C.water, 3, { fillOpacity: '.5' }), marks('M18 18L44 44', C.brown2, 9));
export const heart = (x, y, s = 1, fill = C.brick) => at(x, y, s, p('M0 14Q-30 -6 -22 -20Q-14 -32 0 -18Q14 -32 22 -20Q30 -6 0 14Z', fill, 2));
/** A side-view bike facing right with an optional rider; wheels touch y. */
export const cyclist = (x, y, s = 1, { frame = C.brick, top = C.green3, trousers = C.blue2, skin = C.skin2, hair = C.brown2, rider = true, helmet = null } = {}) => at(x, y - 26 * s, s,
  c(-44, 0, 26, 'none', 3.4), c(44, 0, 26, 'none', 3.4), c(-44, 0, 4, C.dark, 0), c(44, 0, 4, C.dark, 0),
  p('M-44 0L-12 -40H30L44 0M-12 -40L0 0H-44M0 0L30 -40M-18 -48H-4M30 -40L26 -56H40', 'none', 3.6, { stroke: frame }),
  rider ? g('',
    limb('M-10 -52L8 -26L2 2', 9, trousers),
    limb('M-10 -52Q0 -80 12 -98', 15, top),
    limb('M12 -94Q24 -76 36 -56', 7, top), c(37, -55, 5, skin, 1.6),
    c(20, -116, 15, skin, 2.2), p('M6 -120Q6 -134 20 -134Q34 -134 34 -122Q26 -128 20 -126Q12 -128 6 -120Z', hair, 1.8),
    helmet ? p('M3 -118Q4 -138 20 -138Q38 -138 38 -118Z', helmet, 2) : '',
    c(26, -116, 2, C.line, 0)) : '');
/** A small standing child (toddler) facing the viewer, feet on y. */
export const toddler = (x, y, s = 1, { top = C.yellow2, trousers = C.blue, hair = C.brown2, skin = C.skin2, armsUp = false, arms = armsUp ? 'up' : 'down' } = {}) => at(x, y, s,
  limb('M-10 -50V-4', 12, trousers), limb('M10 -50V-4', 12, trousers),
  e(-12, 0, 11, 6, C.dark, 1.4), e(12, 0, 11, 6, C.dark, 1.4),
  arms === 'up' ? limb('M-22 -86L-44 -120', 9, top) + limb('M22 -86L44 -120', 9, top) + c(-46, -124, 6, skin, 1.6) + c(46, -124, 6, skin, 1.6)
    : arms === 'reach' ? limb('M-22 -86L-36 -58', 9, top) + c(-37, -55, 6, skin, 1.6) + limb('M22 -86L58 -126', 9, top) + c(61, -130, 6, skin, 1.6)
    : limb('M-22 -86L-36 -58', 9, top) + limb('M22 -86L36 -58', 9, top) + c(-37, -55, 6, skin, 1.6) + c(37, -55, 6, skin, 1.6),
  p('M-26 -96Q-30 -46 0 -44Q30 -46 26 -96Q0 -104 -26 -96Z', top, 2.2),
  c(0, -124, 26, skin, 2.2),
  p('M-26 -128Q-26 -152 0 -152Q26 -152 26 -128Q16 -140 0 -138Q-14 -142 -26 -128Z', hair, 1.8),
  c(-9, -124, 2.6, C.line, 0), c(9, -124, 2.6, C.line, 0), p('M-7 -112Q0 -106 7 -112', 'none', 1.8));
/** A sitting dog facing the viewer, base on y. */
export const sitDog = (x, y, s = 1, fill = C.tan2) => at(x, y, s,
  p('M30 -10Q60 -14 56 -40', 'none', 7, { stroke: C.line }), p('M30 -10Q60 -14 56 -40', 'none', 4, { stroke: fill }),
  e(0, -36, 36, 36, fill, 2.4), e(-14, -4, 10, 7, fill, 1.8), e(14, -4, 10, 7, fill, 1.8),
  c(0, -92, 28, fill, 2.4),
  e(-28, -86, 9, 20, C.brown2, 2, { transform: 'rotate(20 -28 -86)' }), e(28, -86, 9, 20, C.brown2, 2, { transform: 'rotate(-20 28 -86)' }),
  e(0, -80, 13, 10, C.cream, 1.6), e(0, -86, 6, 4, C.dark, 0),
  c(-10, -98, 3, C.line, 0), c(10, -98, 3, C.line, 0), p('M-5 -74Q0 -70 5 -74', 'none', 1.4),
  r(-18, -68, 36, 7, C.brick, 1.4, { rx: 3 }));
/** A playground slide with a ladder, foot of the chute at (x, y). */
export const slide = (x, y, s = 1, chute = C.yellow2) => at(x, y, s,
  marks('M90 0V-120M120 0V-120', C.grey, 4), ...[0, 1, 2, 3, 4].map((i) => marks(`M90 ${-20 - i * 22}H120`, C.grey, 3)),
  p('M0 0Q20 -10 40 -50L80 -120H96L58 -48Q38 -8 4 4Z', chute, 2.2), r(84, -126, 40, 8, C.brick, 1.8));
/**
 * A reaching arm for a standing figure drawn with man({ hide }) / woman({ hide }):
 * from the figure's shoulder to `to`, with a hand at the end. `bend` pushes the elbow sideways.
 */
export const reach = (x, y, s, who, side, to, sleeve, { skin = C.skin2, bend = 0 } = {}) => {
  const [sx, sy] = shoulder(x, y, s, who, side);
  const [tx, ty] = to;
  const mx = (sx + tx) / 2 + bend; const my = (sy + ty) / 2 + Math.abs(bend) * 0.4;
  const angle = (Math.atan2(ty - my, tx - mx) * 180) / Math.PI + 90;
  const hs = Math.min(1, s * 1.2);
  return limb(`M${sx.toFixed(1)} ${sy.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${tx} ${ty}`, 13 * s, sleeve) + g(`translate(${tx} ${ty}) scale(${hs.toFixed(2)})`, hand(0, 0, angle, skin));
};
/** A side-view standing dog facing right, paws on y. */
export const dogSide = (x, y, s = 1, { fill = C.tan2, mouth = 'closed', collar = C.brick, harness = false } = {}) => at(x, y, s,
  p('M-56 -52Q-84 -70 -78 -100', 'none', 7, { stroke: C.line }), p('M-56 -52Q-84 -70 -78 -100', 'none', 4, { stroke: fill }),
  ...[-40, -20, 22, 40].map((lx) => r(lx - 6, -30, 12, 30, fill, 2, { rx: 4 })),
  e(0, -44, 60, 28, fill, 2.4),
  harness ? r(-10, -72, 30, 50, C.white, 1.8, { rx: 4 }) + marks('M5 -72V-104H-10', C.dark, 3) : '',
  r(34, -74, 18, 26, fill, 0, { stroke: 'none' }), c(52, -78, 24, fill, 2.4),
  e(74, -70, 16, 11, fill, 2.2), e(88, -73, 5, 4, C.dark, 0),
  mouth === 'open' ? p('M70 -62Q84 -50 92 -62Z', C.brick2, 1.6) : p('M74 -62Q80 -58 86 -62', 'none', 1.6),
  c(58, -84, 3, C.line, 0), e(40, -74, 9, 18, C.brown2, 2, { transform: 'rotate(15 40 -74)' }),
  collar ? r(26, -70, 9, 24, collar, 1.4, { rx: 3, transform: 'rotate(-25 30 -58)' }) : '');
/** A side-view wheelchair facing right; seat front edge near x, wheels on y. Handles at about (x - 60s, y - 130s). */
export const wheelchair = (x, y, s = 1, fill = C.blue2) => at(x, y, s,
  c(-30, -40, 40, 'none', 4, { stroke: C.dark }), c(-30, -40, 34, 'none', 1.4, { stroke: C.grey }), c(-30, -40, 4, C.dark, 0),
  c(30, -10, 10, C.dark, 1.6), marks('M30 -10V-50M-60 -130L-56 -60H30M-60 -130H-72', C.grey, 4),
  r(-56, -70, 80, 12, fill, 2), r(-60, -124, 12, 60, fill, 2), marks('M24 -58L36 -40', C.grey, 3));
/** A side-view rollator facing right; wheels on y, handles at about (x - 30s, y - 118s). */
export const rollator = (x, y, s = 1, fill = C.brick) => at(x, y, s,
  marks('M-30 -112L-24 -10M30 -112L36 -10M-28 -80H32', fill, 5), r(-38, -122, 22, 12, C.dark, 1.4, { rx: 5 }),
  r(-24, -64, 56, 8, C.dark, 1.4), c(-24, -8, 10, C.dark, 1.6), c(36, -8, 10, C.dark, 1.6));
/** Mirror the children left-to-right around the vertical line x (to make a figure face left). */
export const mirror = (x, ...children) => g(`translate(${2 * x} 0) scale(-1 1)`, ...children);
/** A suitcase with a handle. */
export const suitcase = (x, y, w = 50, h = 40, fill = C.brick) => g('', r(x, y, w, h, fill, 2.2, { rx: 5 }), p(`M${x + w / 2 - 10} ${y}V${y - 8}H${x + w / 2 + 10}V${y}`, 'none', 2.4), marks(`M${x + 8} ${y + 4}V${y + h - 4}M${x + w - 8} ${y + 4}V${y + h - 4}`, C.brick2, 1.4));
/** A person taking a bow, facing right, feet on y. */
export const bowing = (x, y, s = 1, { top = C.green3, trousers = C.dark, hair = C.brown2, skin = C.skin2, skirt = null } = {}) => at(x, y, s,
  limb('M-6 -96L-8 -4', 14, trousers), limb('M8 -96L10 -4', 14, trousers),
  e(-8, 0, 12, 6, C.dark, 1.4), e(12, 0, 12, 6, C.dark, 1.4),
  skirt ? p('M-22 -60L-14 -104H18L26 -60Z', skirt, 2) : '',
  limb('M0 -100Q20 -128 50 -138', 26, top),
  limb('M44 -136Q56 -110 54 -82', 10, top), c(54, -78, 7, skin, 1.6),
  c(72, -132, 18, skin, 2.2), p('M58 -146Q66 -158 82 -150Q92 -142 88 -128Q80 -140 70 -140Q62 -138 58 -146Z', hair, 1.8));
