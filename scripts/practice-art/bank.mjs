import { C, p, c, e, r, g, at, shadow, glow, marks, man, woman, stand, bust, hand } from './lib.mjs';

const wall = (fill = '#ece6d8') => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const card = (x, y, s = 1, fill = C.blue2, rot = 0) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, r(-80, -50, 160, 100, fill, 2.4, { rx: 10 }), r(-60, -20, 30, 22, C.yellow2, 1.6, { rx: 3 }), marks('M-60 24H20M30 24H60', C.white, 3));
const coin = (x, y, rad = 22, fill = C.yellow) => g('', c(x, y, rad, fill, 2.2), c(x, y, rad * 0.7, 'none', 1.4), p(`M${x - 4} ${y - 6}V${y + 6}M${x + 4} ${y - 6}V${y + 6}`, 'none', 1.6));
const note = (x, y, s = 1, rot = 0, fill = C.green3) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, r(-70, -36, 140, 72, fill, 2.2, { rx: 4 }), c(0, 0, 20, C.cream, 1.6), marks('M-58 -24H-36M36 24H58', C.cream, 3));
const paper = (x, y, s = 1, rot = 0) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, r(-60, -80, 120, 160, C.white, 2.2), marks('M-44 -56H20M-44 -40H44M-44 -24H44M-44 -8H30M-44 8H44M-44 24H44', C.grey, 2), p('M10 50H44', 'none', 3));
const atm = (x, y, s = 1) => at(x, y, s, r(-70, -200, 140, 200, C.grey2, 2.6), r(-50, -180, 100, 70, C.water, 2), r(-44, -96, 60, 50, C.grey3, 1.8),
  ...[0, 1, 2].flatMap((row) => [0, 1, 2].map((col) => r(-40 + col * 18, -92 + row * 15, 12, 10, C.white, 1))), r(26, -96, 24, 8, C.dark, 1.6), r(-40, -30, 80, 8, C.dark, 1.6));
const piggy = (x, y, s = 1) => at(x, y, s, e(0, 0, 80, 56, C.pink, 2.6), c(70, -6, 22, C.pink, 2.4), e(84, -4, 8, 10, C.pink2, 1.6), c(60, -16, 3, C.dark, 0, { stroke: 'none' }),
  p('M-30 -50L-20 -70 -6 -54', C.pink2, 2), p('M-50 46V64M-20 50V68M20 50V68M50 46V64', 'none', 7, { stroke: C.pink2 }), r(-14, -60, 28, 6, C.dark, 1.4), p('M-80 -4Q-98 -10 -94 -26', 'none', 2.4));
const percent = (x, y, s = 1) => at(x, y, s, c(-20, -20, 12, 'none', 4), c(20, 20, 12, 'none', 4), p('M28 -34L-28 34', 'none', 5));

export default [
  { word: 'bankkaart', alt: 'a blue bank card with a chip', art: g('', wall(), shadow(200, 252, 120), card(200, 150, 1.4)) },
  { word: 'pincode', alt: 'a hand covering a keypad while typing a secret code', art: g('', wall(), r(100, 50, 200, 200, C.grey3, 2.4, { rx: 12 }),
    ...[0, 1, 2, 3].flatMap((row) => [0, 1, 2].map((col) => r(124 + col * 54, 70 + row * 44, 44, 34, C.white, 1.8, { rx: 6 }))), marks('M150 30H170M190 30H210M230 30H250', C.dark, 0), ...[150, 180, 210, 240].map((x) => c(x, 30, 6, C.dark, 0, { stroke: 'none' })), hand(250, 220, -20)) },
  { word: 'geldautomaat', alt: 'a cash machine in a wall with a screen and a keypad', art: g('', wall('#e3dccb'), shadow(200, 268, 100), atm(200, 262, 1.2)) },
  { word: 'overschrijving', alt: 'money moving from one bank account to another along an arrow', art: g('', wall(), card(100, 150, 0.7), card(300, 150, 0.7, C.green3),
    p('M160 150H240', 'none', 5, { stroke: C.brick }), p('M232 138L254 150 232 162Z', C.brick, 2), coin(200, 110, 16)) },
  { word: 'lening', alt: 'a bank employee handing a pile of banknotes to a customer across a desk', art: g('', wall(), shadow(200, 270, 160),
    stand(110, 272, 0.78, woman({ top: C.dark })), stand(300, 272, 0.78, man({ jacket: C.rust, sleeve: C.rust })), r(150, 170, 110, 12, C.tan3, 2), note(206, 150, 0.4, -6)) },
  { word: 'rente', alt: 'a large percent sign next to a growing pile of coins', art: g('', wall(), shadow(200, 260, 140), percent(120, 140, 2),
    coin(260, 236, 24), coin(300, 236, 24), coin(280, 206, 24), coin(260, 176, 24), p('M330 180L350 140L370 180', 'none', 4, { stroke: C.green3 })) },
  { word: 'schuld', alt: 'Bram looking worried at a long bill with a red total', art: g('', wall(), at(150, 300, 1.05, bust({ shirt: C.blue2, mouth: 'frown', brows: 'sad', sweat: true })), paper(290, 150, 0.9, 6), r(254, 196, 70, 14, C.brick, 0, { stroke: 'none', transform: 'rotate(6 290 203)' })) },
  { word: 'spaarrekening', alt: 'a bank book showing savings growing, with a small green arrow', art: g('', wall(), shadow(200, 252, 110), paper(200, 150, 1.2),
    p('M150 180L190 150 220 166 260 120', 'none', 4, { stroke: C.green3 }), p('M248 118L264 116 262 132Z', C.green3, 2)) },
  { word: 'saldo', alt: 'a phone screen showing the balance of a bank account', art: g('', wall(), shadow(200, 270, 80), r(150, 40, 100, 200, C.dark, 2.4, { rx: 12 }), r(160, 56, 80, 160, C.white, 1.6, { rx: 4 }),
    marks('M170 80H230', C.grey, 2), r(170, 104, 60, 30, C.green3, 1.6, { rx: 4 }), marks('M178 119H222', C.white, 3), marks('M170 160H220M170 176H210M170 192H224', C.grey, 2)) },
  { word: 'factuur', alt: 'an invoice with a list of items and a total amount', art: g('', wall(), shadow(200, 262, 110), paper(200, 150, 1.4), r(170, 176, 70, 18, C.yellow2, 1.6)) },
  { word: 'betaling', alt: 'a bank card held against a payment terminal with a green tick', art: g('', wall(), shadow(200, 262, 100),
    r(150, 80, 100, 170, C.dark, 2.4, { rx: 12 }), r(164, 96, 72, 50, C.water, 1.6), p('M182 122L196 134 220 108', 'none', 5, { stroke: C.green3 }), card(250, 210, 0.45, C.blue2, -20)) },
  { word: 'afrekenen', alt: 'Lotte paying at the till in a shop', art: g('', wall(), shadow(200, 270, 160), stand(110, 272, 0.78, woman()),
    r(170, 170, 200, 100, C.tan3, 2.4), r(250, 120, 80, 50, C.dark, 2), r(258, 126, 64, 24, C.water, 1.4), note(200, 160, 0.3, -10)) },
  { word: 'storten', alt: 'banknotes being put into the slot of a cash machine', art: g('', wall('#e3dccb'), shadow(200, 268, 100), atm(200, 262, 1.2), note(200, 210, 0.42, 0, C.green3),
    p('M200 170V190', 'none', 4, { stroke: C.brick }), p('M190 184L200 196 210 184Z', C.brick, 2)) },
  { word: 'munt', alt: 'a few shiny coins', art: g('', wall(), shadow(200, 252, 120), coin(150, 200, 34), coin(230, 210, 30, C.grey2), coin(200, 140, 40), coin(270, 150, 26)) },
  { word: 'biljet', alt: 'a few banknotes fanned out', art: g('', wall(), shadow(200, 252, 120), note(180, 170, 1.2, -14, C.blue), note(210, 160, 1.2, -2, C.green3), note(230, 150, 1.2, 10, C.brick)) },
  { word: 'wisselgeld', alt: 'coins being handed back into an open hand', art: g('', wall(),
    p('M100 300Q110 220 140 200Q180 180 260 196Q290 204 284 220Q260 224 220 218Q260 240 300 238V300Z', C.skin2, 2.4), coin(200, 186, 16), coin(230, 182, 14, C.grey2), coin(180, 150, 14), coin(214, 130, 14, C.grey2), marks('M196 104V116M176 112L180 124', C.grey, 2)) },
  { word: 'spaarpot', alt: 'a pink piggy bank with a coin going in', art: g('', wall(), shadow(200, 262, 110), piggy(190, 180, 1.2), coin(190, 90, 18)) },
  { word: 'kredietkaart', alt: 'a golden credit card', art: g('', wall(), shadow(200, 252, 120), card(200, 150, 1.4, C.yellow, -8), marks('M120 190H200', C.dark, 2)) },
  { word: 'bankier', alt: 'a banker in a suit behind a desk with a computer', art: g('', wall(), shadow(200, 270, 140),
    stand(170, 272, 0.82, man({ jacket: C.dark, sleeve: C.dark, trousers: C.dark })), r(120, 170, 240, 100, C.tan3, 2.4), r(270, 110, 70, 50, C.dark, 2), r(276, 116, 58, 38, C.water, 1.4), p('M196 96L204 104 212 96 204 110Z', C.brick, 1.6)) },
  { word: 'afschrift', alt: 'a bank statement on paper with a list of payments', art: g('', wall(), shadow(200, 262, 110), paper(200, 150, 1.4, -4),
    marks('M232 92H260M232 108H258M232 124H262M232 140H256', C.brick, 2.4)) },
];
