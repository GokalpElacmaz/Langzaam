import { C, p, c, e, r, g, at, marks, bust, limb, hand } from './lib.mjs';
import { bubble } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, anchor = 'middle', italic = false) => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" ${italic ? 'font-style="italic" ' : ''}fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const fmt = (n) => n.toFixed(1);
/** Sound arcs fanning out from (x, y) towards angle a (degrees). */
const sound = (x, y, a = 0, n = 3, color = C.dark, start = 14, step = 12) => g('', ...Array.from({ length: n }, (_, i) => {
  const rad = start + i * step; const a0 = ((a - 35) * Math.PI) / 180; const a1 = ((a + 35) * Math.PI) / 180;
  return p(`M${fmt(x + rad * Math.cos(a0))} ${fmt(y + rad * Math.sin(a0))}A${rad} ${rad} 0 0 1 ${fmt(x + rad * Math.cos(a1))} ${fmt(y + rad * Math.sin(a1))}`, 'none', 2.6, { stroke: color });
}));
const shake = (x, y, h = 40, color = C.dark) => marks(`M${x} ${y}l-6 ${h / 4}l6 ${h / 4}l-6 ${h / 4}l6 ${h / 4}`, color, 2.4);
const pointing = (x, y, rot = 0, fill = C.skin2) => g(`translate(${x} ${y}) rotate(${rot})`, p('M-14 -10Q-18 8 -6 12H6Q12 10 12 2V-6Q8 -12 -2 -12Z', fill, 2), p('M10 -8H34Q40 -6 34 -2H10', fill, 2));
const mouse = (x, y, s = 1, flipX = false) => at(x, y, s, g(flipX ? 'scale(-1 1)' : '', p('M-30 10Q-60 14 -70 -6', 'none', 2.4, { stroke: '#8a7a6a' }), e(0, 0, 30, 18, '#a89a8a', 2.2), c(22, -16, 9, '#d8a8a0', 2), c(10, -18, 9, '#d8a8a0', 2), p('M24 -6L40 2L24 8Z', '#a89a8a', 2), c(26, -4, 2, C.dark, 0), c(40, 2, 2.4, '#c96a6a', 0)));
const alarm = (x, y, s = 1) => at(x, y, s, c(-30, -52, 16, '#c8a83a', 2.2), c(30, -52, 16, '#c8a83a', 2.2), marks('M-22 34L-32 50M22 34L32 50', C.dark, 4), c(0, 0, 50, '#e8c84a', 3), c(0, 0, 40, '#fbfaf5', 2),
  ...Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return marks(`M${fmt(Math.cos(a) * 34)} ${fmt(Math.sin(a) * 34)}L${fmt(Math.cos(a) * 38)} ${fmt(Math.sin(a) * 38)}`, C.dark, 2); }),
  marks('M0 0V-26M0 0L18 8', C.dark, 3), c(0, 0, 3, C.dark, 0));
const flame = (x, y, s = 1) => at(x, y, s, p('M0 0Q-34 -20 -16 -60Q-12 -40 -4 -44Q-10 -80 14 -100Q8 -70 24 -56Q30 -70 26 -84Q50 -50 30 -10Q20 4 0 0Z', '#e8892f', 2), p('M2 -4Q-14 -20 -4 -40Q4 -28 10 -36Q8 -56 20 -60Q30 -36 18 -12Q12 -2 2 -4Z', '#f6d06a', 0, { stroke: 'none' }));

export default [
  { word: 'gebaar', alt: 'a gesture: a woman puts a finger to her lips to ask for silence', art: g('', bg(), at(200, 300, 1, bust({ style: 'bun', hair: '#5a3a28', shirt: '#c9708a', brows: 'raised', mouth: 'flat' })), limb('M262 300Q256 260 220 240', 12, '#c9708a'), e(208, 236, 17, 14, C.skin2, 2), r(195, 186, 10, 44, C.skin2, 2, { rx: 5 })) },
  { word: 'knikken', alt: 'nodding: a man moves his head down and up to say yes', art: g('', bg(), at(200, 300, 1, bust({ shirt: C.green3, eyes: 'happy', mouth: 'smile' })),
    p('M120 130Q100 160 120 190', 'none', 3, { stroke: '#c8302a' }), p('M114 180L120 192L128 182', 'none', 3, { stroke: '#c8302a' }), p('M280 190Q300 160 280 130', 'none', 3, { stroke: '#c8302a' }), p('M274 140L280 128L288 138', 'none', 3, { stroke: '#c8302a' })) },
  { word: 'fronsen', alt: 'frowning: a man pulls his eyebrows together because he does not understand', art: g('', bg(), at(200, 300, 1, bust({ shirt: C.blue2, brows: 'stern', mouth: 'flat' })), marks('M196 152V164M204 152V164', C.line, 2), T(300, 90, '?', 50, '#c8302a')) },
  { word: 'knipogen', alt: 'winking: a man closes one eye and smiles', art: g('', bg(), at(200, 300, 1, bust({ shirt: C.rust, eyes: 'wink', mouth: 'smile', brows: 'raised' })), marks('M246 160l14 -8M248 172h16M246 184l14 8', '#e8b23a', 3)) },
  { word: 'zwaaien', alt: 'waving: a girl waves goodbye with her hand', art: g('', bg(), at(170, 300, 1, bust({ style: 'long', hair: '#8a5a3a', shirt: '#5f8fc8', mouth: 'smile', eyes: 'happy' })), limb('M226 270Q262 220 262 140', 12, '#5f8fc8'), hand(262, 126, 10),
    p('M290 100Q304 120 296 144M306 92Q324 120 314 152', 'none', 2.6, { stroke: C.dark }), p('M236 100Q222 120 230 144', 'none', 2.6, { stroke: C.dark })) },
  { word: 'wijzen', alt: 'pointing: a man points with his finger at a map on the wall', art: g('', bg(), r(250, 50, 130, 110, '#e8e0c8', 2.4), p('M262 70Q300 60 320 90Q340 120 370 110M270 130Q300 120 330 140', 'none', 3, { stroke: '#7fb0c8' }), c(318, 98, 6, '#c8302a', 0),
    at(120, 300, 1, bust({ shirt: '#7c947e', eyes: 'side', mouth: 'small' })), limb('M170 250Q200 200 226 150', 12, '#7c947e'), pointing(236, 140, -50)) },
  { word: 'grijnzen', alt: 'grinning: a man grins from ear to ear', art: g('', bg(), at(200, 300, 1, bust({ shirt: '#c9604a', mouth: 'grin', eyes: 'side', brows: 'raised' }))) },
  { word: 'blozen', alt: 'blushing: a woman’s cheeks turn red because she feels shy', art: g('', bg(), at(200, 300, 1, bust({ style: 'long', hair: '#3a2a20', shirt: '#7c947e', mouth: 'small', eyes: 'down', brows: 'soft' })), e(172, 196, 16, 10, '#e06a6a', 0, { stroke: 'none', opacity: '.65' }), e(228, 196, 16, 10, '#e06a6a', 0, { stroke: 'none', opacity: '.65' })) },
  { word: 'rillen', alt: 'shivering: a man in the snow trembles with cold', art: g('', bg('#dbe7ef'), ...[[40, 40], [90, 120], [330, 60], [360, 150], [60, 220], [300, 30]].map(([x, y]) => g('', marks(`M${x - 6} ${y}H${x + 6}M${x} ${y - 6}V${y + 6}M${x - 4} ${y - 4}L${x + 4} ${y + 4}M${x + 4} ${y - 4}L${x - 4} ${y + 4}`, '#ffffff', 2))),
    at(200, 300, 1, bust({ shirt: '#5f8fc8', brows: 'sad', mouth: 'wobbly', eyes: 'wide' })), r(140, 236, 120, 22, '#c8302a', 2, { rx: 8 }), shake(134, 120, 60), shake(274, 120, 60)) },
  { word: 'zuchten', alt: 'sighing: a man looks at the rain through the window and lets out a long breath', art: g('', bg(), r(250, 30, 130, 120, '#c9d6e8', 3), marks('M315 30V150M250 90H380', C.line, 3), ...[[270, 50], [300, 70], [340, 46], [360, 100], [280, 110], [330, 120]].map(([x, y]) => marks(`M${x} ${y}l-4 12`, '#5f7fb0', 2)),
    at(150, 300, 1, bust({ shirt: '#9a9d92', eyes: 'closed', mouth: 'o', brows: 'sad' })), p('M164 212Q190 206 196 218Q212 212 220 226Q206 238 190 230Q176 236 166 226Z', '#f6f6f2', 1.6, { opacity: '.9' })) },
  { word: 'mompelen', alt: 'mumbling: a man says something so softly that his words are hard to understand', art: g('', bg(), at(130, 300, 1, bust({ shirt: '#7c947e', eyes: 'down', mouth: 'small' })), bubble(200, 50, 170, 70, C.white, -1), T(285, 94, 'mm… hm… mm…', 18, '#9a9d92', 'middle', true)) },
  { word: 'stamelen', alt: 'stammering: a nervous man says “I… ik… eh…” and cannot get his words out', art: g('', bg(), at(130, 300, 1, bust({ shirt: C.blue2, eyes: 'wide', mouth: 'wobbly', brows: 'raised', sweat: true })), bubble(200, 50, 170, 70, C.white, -1), T(285, 94, 'I-i-ik… eh…', 20, C.dark)) },
  { word: 'gillen', alt: 'screaming: a woman screams when she sees a mouse on the floor', art: g('', bg(), r(0, 260, 400, 40, '#d8cfb8', 0, { stroke: 'none' }), at(170, 300, 1, bust({ style: 'bun', hair: '#8a5a3a', shirt: '#c9708a', eyes: 'wide', mouth: 'o', brows: 'raised' })),
    marks('M100 110l-16 -10M96 140h-20M104 166l-16 10M240 110l16 -10M244 140h20M236 166l16 10', '#c8302a', 3), mouse(330, 262, 0.8, true)) },
  { word: 'snikken', alt: 'sobbing: a child cries with many tears and shaking shoulders', art: g('', bg(), at(200, 300, 1, bust({ style: 'child', shirt: '#e8b23a', eyes: 'closed', mouth: 'wobbly', brows: 'sad', tear: true })),
    p('M222 188Q228 200 224 204Q218 204 220 196Z', C.water, 1.4), p('M174 210Q168 222 172 226Q178 226 176 218Z', C.water, 1.4), shake(120, 230, 48), shake(286, 230, 48)) },
  { word: 'piepen', alt: 'squeaking: a little mouse squeaks', art: g('', bg(), r(0, 230, 400, 70, '#d8cfb8', 0, { stroke: 'none' }), mouse(180, 210, 2), sound(276, 198, -20, 3, C.dark, 16, 14)) },
  { word: 'kraken', alt: 'creaking: an old wooden staircase creaks when someone steps on it', art: g('', bg(),
    ...Array.from({ length: 6 }, (_, i) => r(40 + i * 50, 250 - (i + 1) * 36, 360 - i * 50, 36, ['#a8784a', '#9a6c42'][i % 2], 2)),
    r(220, 0, 32, 122, '#4f6a8a', 2), p('M190 142Q188 122 214 120L250 118Q264 122 262 142Z', '#3a3f46', 2), marks('M200 160l10 8l-6 6l12 8M246 160l-8 10l8 4l-6 10', '#c8302a', 2.6), T(110, 80, '', 1)) },
  { word: 'rinkelen', alt: 'ringing: an old telephone rings and shakes on the table', art: g('', bg(), r(60, 230, 280, 20, '#8a5a3a', 2),
    p('M130 230L150 150H250L270 230Z', '#c8302a', 2.4), c(200, 194, 24, '#f6f6f2', 2), c(200, 194, 8, '#c8302a', 1.6), p('M110 140Q110 112 140 112H260Q290 112 290 140Q290 156 270 152V136H130V152Q110 156 110 140Z', '#3a3f46', 2.4),
    sound(300, 130, -20, 3, C.dark, 14, 12), sound(100, 130, 200, 3, C.dark, 14, 12)) },
  { word: 'knetteren', alt: 'crackling: a campfire crackles and sparks fly up', art: g('', bg('#2f3746'), r(0, 250, 400, 50, '#3a3a34', 0, { stroke: 'none' }),
    g('rotate(-14 200 250)', r(130, 240, 140, 20, '#7a4a2a', 2, { rx: 8 })), g('rotate(14 200 250)', r(130, 240, 140, 20, '#8a5a3a', 2, { rx: 8 })), flame(196, 248, 1.4),
    ...[[160, 90, 3], [236, 70, 2.4], [190, 50, 2], [260, 110, 3], [140, 130, 2.4], [220, 30, 2]].map(([x, y, rad]) => c(x, y, rad, '#f6d06a', 0))) },
  { word: 'sissen', alt: 'hissing: a snake lifts its head, sticks out its tongue and hisses', art: g('', bg('#e3ecdf'),
    p('M60 250Q120 210 200 240Q280 270 320 230Q340 200 300 180Q260 170 240 140Q230 110 250 90', 'none', 24, { stroke: '#4f7a3a' }), p('M60 250Q120 210 200 240Q280 270 320 230Q340 200 300 180Q260 170 240 140Q230 110 250 90', 'none', 16, { stroke: '#7aaa5a' }),
    e(262, 82, 22, 14, '#7aaa5a', 2.4), c(266, 76, 2.6, C.dark, 0), marks('M282 86L300 88M300 88l6 -5M300 88l6 5', '#c8302a', 2.4), T(340, 70, 'sss', 26, C.dark, 'middle', true)) },
  { word: 'tikken', alt: 'ticking: an alarm clock ticks on the night table', art: g('', bg(), r(80, 240, 240, 20, '#8a5a3a', 2), alarm(200, 170, 1.3), marks('M98 120l-14 -6M92 150h-16M98 180l-14 6M302 120l14 -6M308 150h16M302 180l14 6', C.dark, 2.6)) },
];
