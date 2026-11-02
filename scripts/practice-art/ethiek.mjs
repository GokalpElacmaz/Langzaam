import { C, p, c, e, r, g, at, marks, bust, bram, limb, hand } from './lib.mjs';
import { bubble, thought, scale2, heart, phone, coins, cross } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const Q = (x, y, size = 40, fill = C.dark) => T(x, y, '?', size, fill);
const book = (x, y, w, h, fill) => g('', r(x, y, w, h, fill, 2.2, { rx: 3 }), marks(`M${x + 6} ${y + h / 2}H${x + w - 6}`, '#f3ead8', 2));
const owl = (x, y, s = 1) => at(x, y, s,
  p('M-34 -10Q-40 -70 0 -76Q40 -70 34 -10Q30 20 0 22Q-30 20 -34 -10Z', '#a8845c', 2.4), p('M-30 -70L-24 -92L-12 -74M30 -70L24 -92L12 -74', '#a8845c', 2),
  c(-14, -50, 14, '#f6eed8', 2), c(14, -50, 14, '#f6eed8', 2), c(-14, -50, 6, C.dark, 0), c(14, -50, 6, C.dark, 0), p('M-5 -38L0 -28L5 -38Z', '#e8b23a', 1.4),
  p('M-18 -16Q0 -6 18 -16M-14 -4Q0 6 14 -4', 'none', 1.6, { stroke: '#7a5a3a' }), marks('M-10 22V30M10 22V30', '#e8b23a', 3));
const beard = (x, y, s, fill = C.grey2) => at(x, y, s, p('M-40 -112Q-44 -60 0 -46Q44 -60 40 -112Q30 -84 0 -84Q-30 -84 -40 -112Z', fill, 2.2), p('M-14 -96Q0 -90 14 -96', 'none', 2));
const wallet = (x, y) => g('', r(x, y, 46, 30, '#7a4a2a', 2.2, { rx: 4 }), marks(`M${x} ${y + 10}H${x + 46}`, '#5a3418', 1.6), c(x + 38, y + 18, 3, '#e8b23a', 0));
const plate = (x, y, rx = 60) => g('', e(x, y, rx, rx * 0.32, '#fbfaf5', 2.2), e(x, y, rx * 0.7, rx * 0.2, 'none', 1.2, { stroke: C.grey2 }));
const slice = (x, y, deg, rad = 44) => { const a = (deg * Math.PI) / 180; return g('', p(`M${x} ${y}L${x + rad} ${y}A${rad} ${rad * 0.42} 0 ${deg > 180 ? 1 : 0} 0 ${(x + rad * Math.cos(a)).toFixed(1)} ${(y - rad * 0.42 * Math.sin(a)).toFixed(1)}Z`, '#e8c48a', 2), p(`M${x} ${y}L${x + rad} ${y}V${y + 12}L${x} ${y + 12}Z`, '#c98a5a', 0, { stroke: 'none', opacity: '.6' })); };
const envelope = (x, y) => g('', r(x, y, 70, 44, '#f3ead8', 2.2), p(`M${x} ${y}L${x + 35} ${y + 22}L${x + 70} ${y}`, 'none', 1.6), r(x + 10, y - 14, 50, 18, '#9ac08a', 1.6), r(x + 16, y - 20, 50, 18, '#8ab07a', 1.6));
const lockIcon = (x, y, s = 1, open = false) => at(x, y, s, p(open ? 'M-10 -6V-18Q-10 -30 2 -30Q14 -30 14 -20' : 'M-10 -6V-18Q-10 -30 0 -30Q10 -30 10 -18V-6', 'none', 4, { stroke: '#7a8088' }), r(-16, -8, 32, 26, '#e8b23a', 2, { rx: 4 }), c(0, 4, 3.4, C.dark, 0));
const flowers = (x, y) => g('', ...[[-12, -40], [0, -48], [12, -38]].map(([dx, dy], i) => g('', marks(`M${x} ${y}L${x + dx} ${y + dy}`, '#4f7a3a', 2.4), c(x + dx, y + dy, 8, ['#d9572f', '#e8b23a', '#c9708a'][i], 1.6))), p(`M${x - 10} ${y - 6}L${x + 10} ${y - 6}L${x + 4} ${y + 12}H${x - 4}Z`, '#f3ead8', 1.6));

export default [
  { word: 'filosofie', alt: 'philosophy: an owl, the old sign of wisdom, sits on a pile of old books and thinks about a big question', art: g('', bg(),
    book(110, 236, 180, 30, '#7a4a2a'), book(124, 206, 150, 30, '#4f6a8a'), book(116, 176, 166, 30, '#8a3a3a'), owl(200, 168, 1.1), thought(320, 70, 0.8, Q(0, 14, 44))) },
  { word: 'filosoof', alt: 'a philosopher from long ago: an old man with a white beard and a toga, deep in thought', art: g('', bg('#efe9dc'),
    at(170, 300, 1, bust({ style: 'grey', shirt: '#f2efe6', brows: 'soft', mouth: 'flat', skin: C.skin2 })), beard(170, 300, 1), p('M110 300Q140 250 196 236L230 244Q190 270 180 300Z', '#e2ddcf', 2), thought(320, 70, 0.8, Q(0, 14, 44))) },
  { word: 'ethiek', alt: 'ethics in a hospital: a doctor weighs what is good and what is bad', art: g('', bg(),
    at(120, 300, 0.95, bust({ style: 'short', shirt: '#fbfaf5', brows: 'soft', mouth: 'flat', glasses: true })), p('M96 238Q100 280 120 282Q140 280 144 238', 'none', 3, { stroke: '#5f6a74' }), c(120, 284, 6, '#7a8088', 2),
    thought(300, 100, 1.1, g('', scale2(0, 34, 0.5), check(-26, -12, 0.6), cross(26, -12, 0.6)))) },
  { word: 'moreel', alt: 'doing the moral thing: a man gives a lost wallet back to its happy owner', art: g('', bg(),
    at(100, 300, 0.85, bust({ shirt: C.blue2, mouth: 'smile' })), at(300, 300, 0.85, bust({ style: 'long', hair: '#3a2a20', shirt: C.rust, mouth: 'grin', brows: 'raised' })),
    limb('M150 270Q180 240 196 214', 11, C.blue2), hand(196, 210, 40), wallet(186, 184)) },
  { word: 'dilemma', alt: 'a dilemma: a man stands where the road splits in two and does not know which way to go', art: g('', bg('#e3ecdf'),
    p('M180 300L196 200L120 120H150L204 182L258 120H288L212 200L228 300Z', '#d8cfb8', 0, { stroke: 'none' }),
    marks('M120 150V90M288 150V90', '#7a5a3a', 4), p('M92 82H140L150 92L140 102H92Z', '#f3ead8', 2), p('M316 82H268L258 92L268 102H316Z', '#f3ead8', 2),
    bram(204, 290, 0.62), thought(330, 210, 0.6, Q(0, 14, 48))) },
  { word: 'principe', alt: 'on principle: a plate of vegetables, and the meat is crossed out because she eats no meat', art: g('', bg(), plate(200, 200, 150),
    p('M90 196Q84 170 116 166Q150 164 160 182Q166 204 134 210Q104 214 90 196Z', '#a8503a', 2.2), p('M104 186Q124 180 146 188', 'none', 2, { stroke: '#f3d8c8' }), cross(126, 188, 2.2, '#c8302a'),
    ...[[240, 196], [268, 184], [292, 200]].map(([x, y]) => g('', marks(`M${x} ${y + 16}V${y + 4}`, '#4f7a3a', 4), c(x - 6, y, 9, '#5a9a4a', 1.6), c(x + 6, y, 9, '#5a9a4a', 1.6), c(x, y - 7, 9, '#5a9a4a', 1.6))),
    ...[[226, 222, 20], [262, 226, -10], [300, 222, 15]].map(([x, y, a]) => g(`rotate(${a} ${x} ${y})`, p(`M${x - 18} ${y}L${x + 18} ${y - 4}L${x + 18} ${y + 4}Z`, '#e8892f', 1.6)))) },
  { word: 'rechtvaardig', alt: 'just: the scales of justice hang perfectly level, next to a judge’s hammer', art: g('', bg(), scale2(170, 250, 2), r(270, 236, 90, 18, '#7a4a2a', 2, { rx: 4 }), g('rotate(-30 320 200)', r(290, 186, 60, 26, '#8a5a3a', 2.2, { rx: 6 }), r(316, 212, 8, 50, '#8a5a3a', 2))) },
  { word: 'onrecht', alt: 'an injustice: an innocent man sits sadly behind bars and says “I am innocent!”', art: g('', bg('#c9c5bb'),
    r(70, 90, 260, 210, '#5a5f66', 0, { stroke: 'none' }), at(200, 300, 0.95, bust({ shirt: '#e8a050', brows: 'sad', mouth: 'frown', tear: true })),
    ...[96, 140, 184, 228, 272, 316].map((x) => r(x - 4, 90, 8, 210, '#7a8088', 1.6)), r(66, 84, 268, 12, '#7a8088', 1.6),
    bubble(206, 14, 186, 50, C.white, -1), T(299, 46, 'Ik ben onschuldig!', 15)) },
  { word: 'integriteit', alt: 'integrity: someone offers an envelope full of money, and the woman refuses it with her hand', art: g('', bg(),
    limb('M0 210Q50 200 92 200', 14, '#3a3f46'), hand(98, 200, 90), envelope(96, 176),
    at(280, 300, 0.95, bust({ style: 'bun', hair: '#5a3a28', shirt: '#5f7d8a', brows: 'stern', mouth: 'flat' })), limb('M240 270Q214 230 214 176', 11, '#5f7d8a'), hand(214, 164, 0)) },
  { word: 'eerlijkheid', alt: 'honesty: a child stands next to a broken vase, raises a hand and says “It was me.”', art: g('', bg(),
    r(0, 270, 400, 30, '#d8cfb8', 0, { stroke: 'none' }), at(150, 300, 0.85, bust({ style: 'child', shirt: '#e8b23a', brows: 'sad', mouth: 'wobbly', blush: true })),
    limb('M196 252Q226 216 224 160', 10, '#e8b23a'), hand(224, 150, 0),
    p('M286 274L300 246L318 260L312 276Z', '#5f8fc8', 2), p('M326 276L334 252L352 254L350 276Z', '#5f8fc8', 2), p('M300 286L320 270L338 286Z', '#4a7ab0', 2),
    bubble(234, 24, 144, 50, C.white, -1), T(306, 56, 'Ik was het.', 17)) },
  { word: 'oneerlijk', alt: 'unfair: one child gets almost the whole cake and is happy, the other gets a tiny piece and is sad', art: g('', bg(),
    at(100, 210, 0.62, bust({ style: 'child', shirt: '#c9604a', mouth: 'grin', eyes: 'happy' })), at(300, 210, 0.62, bust({ style: 'child', hair: '#3a2a20', shirt: '#5f8fc8', mouth: 'frown', brows: 'sad' })),
    plate(100, 254, 80), slice(70, 254, 300, 56), plate(300, 254, 80), slice(296, 254, 22, 40)) },
  { word: 'hebzucht', alt: 'greed: a man hugs a big pile of gold coins and grabs for even more', art: g('', bg(),
    at(200, 230, 0.75, bust({ shirt: '#3a3f46', mouth: 'grin', eyes: 'side', brows: 'stern' })),
    coins(150, 290, 8), coins(200, 296, 10), coins(250, 290, 8), coins(110, 290, 5), coins(290, 290, 5),
    limb('M150 200Q104 220 104 250', 11, '#3a3f46'), hand(104, 258, 180), limb('M250 200Q300 220 312 246', 11, '#3a3f46'), hand(316, 254, 160), coins(330, 290, 3)) },
  { word: 'egoïstisch', alt: 'selfish: one man eats a whole cake by himself while his two friends sit with empty plates', art: g('', bg(),
    at(70, 260, 0.55, bust({ style: 'long', hair: '#3a2a20', shirt: C.green3, mouth: 'frown', brows: 'sad' })), at(330, 260, 0.55, bust({ shirt: '#5f8fc8', mouth: 'frown', brows: 'sad' })),
    at(200, 250, 0.75, bust({ shirt: C.rust, mouth: 'grin', eyes: 'happy' })),
    plate(70, 276, 44), plate(330, 276, 44), plate(200, 270, 76), p('M146 266V236Q200 222 254 236V266Q200 280 146 266Z', '#e8c48a', 2.2), e(200, 236, 54, 12, '#f6ead0', 2), ...[176, 200, 224].map((x) => c(x, 232, 4, '#c8302a', 0))) },
  { word: 'empathie', alt: 'empathy: a woman puts her hand on the shoulder of her crying friend and feels her sadness too', art: g('', bg(),
    at(140, 300, 0.92, bust({ style: 'long', hair: '#8a5a3a', shirt: '#c9708a', brows: 'sad', mouth: 'frown', tear: true, eyes: 'down' })),
    at(290, 300, 0.92, bust({ style: 'bun', hair: '#3a2a20', shirt: '#5f8fc8', brows: 'sad', mouth: 'small' })),
    limb('M236 262Q214 250 198 248', 12, '#5f8fc8'), hand(192, 246, -100)) },
  { word: 'menselijkheid', alt: 'humanity: a hand reaches down from the edge and pulls up someone who has fallen', art: g('', bg('#e9e4d6'),
    p('M0 0H400V60Q300 70 240 96Q220 104 200 100V0Z', '#a89a86', 2), limb('M300 70Q260 100 212 132', 18, '#5f8fc8'), limb('M60 300Q120 230 190 160', 18, '#c9604a'),
    e(204, 144, 18, 14, C.skin2, 2.2), e(196, 152, 16, 13, C.skin3, 2.2), marks('M190 142Q196 148 206 146M188 152Q196 158 206 156', C.line, 1.6)) },
  { word: 'belofte', alt: 'a promise: two people shake hands and one says “I promise!”', art: g('', bg(),
    limb('M0 200Q100 196 180 182', 20, '#5f8fc8'), limb('M400 200Q300 196 220 182', 20, '#c9604a'),
    e(192, 182, 22, 15, C.skin2, 2.2), e(208, 180, 22, 15, C.skin3, 2.2), marks('M196 172Q206 176 214 172M194 182Q204 186 214 182M196 192Q206 194 212 190', C.line, 1.6),
    bubble(110, 40, 180, 54, C.white, 1), T(200, 74, 'Ik beloof het!', 18)) },
  { word: 'leugen', alt: 'a lie: like in the old story, the boy’s nose grows long when he tells a lie', art: g('', bg(),
    at(150, 300, 1, bust({ style: 'child', shirt: '#e8b23a', eyes: 'side', mouth: 'smile', blush: true })), p('M154 186L300 176L156 196Z', C.skin2, 2.2), p('M240 180Q250 166 262 170Q252 178 246 182Z', '#5a9a4a', 1.6)) },
  { word: 'liegen', alt: 'lying: a man tells his boss on the phone “I am sick”, but he is thinking of the beach', art: g('', bg(),
    at(110, 300, 0.85, bust({ shirt: C.green3, eyes: 'side', mouth: 'small', blush: true })), phone(156, 196, 0.8),
    bubble(170, 160, 120, 46, C.white, -1), T(230, 190, 'Ik ben ziek.', 16),
    thought(290, 72, 1.15, g('', r(-50, 8, 100, 22, '#e8d6a0', 0, { stroke: 'none' }), r(-50, -6, 100, 14, '#9fc3e0', 0, { stroke: 'none' }), c(-30, -18, 9, '#f0cf6a', 1.4), marks('M18 22L24 -24', '#7a5a3a', 2.4), p('M0 -22Q24 -40 48 -22Z', '#d9572f', 1.6)))) },
  { word: 'verraad', alt: 'betrayal: a woman tells her friend a secret, and then the friend tells the secret to everyone', art: g('', bg(), marks('M200 20V280', C.grey2, 2, { 'stroke-dasharray': '8 8' }),
    at(60, 300, 0.6, bust({ style: 'long', hair: '#8a5a3a', shirt: '#c9708a', mouth: 'small' })), at(150, 300, 0.6, bust({ style: 'bun', hair: '#3a2a20', shirt: '#5f8fc8', mouth: 'smile' })),
    bubble(40, 100, 90, 60, C.white, -1), lockIcon(85, 140, 0.9),
    at(240, 300, 0.6, bust({ style: 'bun', hair: '#3a2a20', shirt: '#5f8fc8', mouth: 'grin', eyes: 'side' })), ...[[318, 262], [380, 262], [349, 300]].map(([x, y]) => at(x, y, 0.36, bust({ shirt: C.grey2, mouth: 'o', brows: 'raised' }))),
    bubble(236, 70, 120, 64, C.white, -1), lockIcon(296, 116, 0.9, true)) },
  { word: 'vergeving', alt: 'forgiveness: a man says sorry and gives flowers, and his friend forgives him', art: g('', bg(),
    at(110, 300, 0.9, bust({ shirt: C.blue2, brows: 'sad', mouth: 'small' })), at(300, 300, 0.9, bust({ style: 'long', hair: '#5a3a28', shirt: '#7c947e', brows: 'soft', mouth: 'smile' })),
    flowers(200, 250), bubble(40, 40, 120, 46, C.white, 1), T(100, 70, 'Sorry.', 18), heart(300, 70, 1.2, '#c9604a')) },
];

function check(x, y, s) { return at(x, y, s, marks('M-14 0L-4 12 16 -14', '#4f8a3a', 6)); }
