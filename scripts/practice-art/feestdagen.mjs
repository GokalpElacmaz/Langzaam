import { C, p, c, e, r, g, at, shadow, glow, marks, man, woman, stand, bust, hand, tree, ground } from './lib.mjs';

const night = () => r(0, 0, 400, 300, '#37443f', 0, { stroke: 'none' });
const room = () => g('', r(0, 0, 400, 300, '#efe6d6', 0, { stroke: 'none' }), r(0, 250, 400, 50, '#d9cfb4', 0, { stroke: 'none' }));
const fir = (x, y, s = 1) => at(x, y, s, p('M0 -200L-50 -120H-24L-70 -50H-36L-90 20H90L36 -50H70L24 -120H50Z', C.green4, 2.4), r(-12, 20, 24, 30, C.brown, 2));
const bauble = (x, y, rad = 9, fill = C.brick) => g('', c(x, y, rad, fill, 1.6), r(x - 3, y - rad - 4, 6, 5, C.yellow2, 1));
const star = (x, y, s = 1, fill = C.yellow) => at(x, y, s, p('M0 -20L6 -6 20 -6 9 3 13 18 0 9 -13 18 -9 3 -20 -6 -6 -6Z', fill, 1.6));
const burst = (x, y, rad, color) => g('', ...Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return p(`M${(x + Math.cos(a) * rad * 0.3).toFixed(1)} ${(y + Math.sin(a) * rad * 0.3).toFixed(1)}L${(x + Math.cos(a) * rad).toFixed(1)} ${(y + Math.sin(a) * rad).toFixed(1)}`, 'none', 3, { stroke: color }); }), c(x, y, 4, color, 0, { stroke: 'none' }));
const egg = (x, y, s = 1, fill = C.yellow2, band = C.brick) => at(x, y, s, e(0, 0, 26, 34, fill, 2.2), p('M-24 -4Q0 6 24 -4', 'none', 5, { stroke: band }), marks('M-14 14L-6 20M6 20L14 14', C.white, 2));
const santa = (x, y, s = 1) => stand(x, y, s, man({ jacket: C.brick, sleeve: C.brick, trousers: C.brick, hair: C.white, shoes: C.dark }));
const mask = (x, y, s = 1, fill = C.purple) => at(x, y, s, p('M-70 -20Q-60 -40 -30 -36Q0 -24 30 -36Q60 -40 70 -20Q72 10 40 14Q10 10 0 0Q-10 10 -40 14Q-72 10 -70 -20Z', fill, 2.4), e(-34, -14, 14, 9, '#efe6d6', 1.8), e(34, -14, 14, 9, '#efe6d6', 1.8), p('M70 -20Q90 -50 80 -70', 'none', 3, { stroke: C.yellow }));
const mitre = (x, y, s = 1) => at(x, y, s, p('M-26 0L-30 -40Q-30 -80 0 -96Q30 -80 30 -40L26 0Z', C.brick, 2.2), p('M0 -90V0M-14 -46H14', 'none', 4, { stroke: C.yellow }));

export default [
  { word: 'kerstmis', alt: 'a cosy room at Christmas with a decorated tree and presents', art: g('', room(), shadow(200, 262, 140), fir(160, 230, 0.9), bauble(140, 140), bauble(180, 170, 9, C.blue), bauble(130, 200, 9, C.yellow2), star(160, 46, 1.2),
    r(250, 210, 50, 40, C.brick, 2), r(304, 220, 44, 30, C.green3, 2), p('M275 210V250M250 230H300', 'none', 3, { stroke: C.yellow2 })) },
  { word: 'kerstboom', alt: 'a tall Christmas tree with baubles and a star', art: g('', room(), shadow(200, 262, 110), fir(200, 220, 1.05),
    ...[[170, 120, C.brick], [228, 130, C.blue], [150, 180, C.yellow2], [200, 170, C.purple], [250, 190, C.brick], [190, 210, C.blue]].map(([x, y, f]) => bauble(x, y, 9, f)), star(200, 14, 1.2)) },
  { word: 'kerstavond', alt: 'the family eating together by candlelight on Christmas Eve, snow outside the window', art: g('', room(), r(260, 30, 110, 90, '#37443f', 2.4), marks('M280 50h2M300 70h2M330 46h2M350 84h2M290 96h2', C.white, 3),
    r(40, 180, 320, 14, C.tan3, 2), p('M60 194V250M340 194V250', 'none', 6), at(120, 180, 0.6, bust({ shirt: C.rust })), at(200, 180, 0.6, bust({ style: 'bun', shirt: C.green3 })), at(280, 180, 0.6, bust({ style: 'greyBun', shirt: C.purple, glasses: true }))) },
  { word: 'kerstman', alt: 'Father Christmas in a red suit with a white beard and a sack', art: g('', room(), shadow(200, 262, 110), santa(190, 272, 0.85),
    p('M168 90Q190 130 212 90', C.white, 2), p('M160 60L190 30 220 60Z', C.brick, 2), c(190, 28, 6, C.white, 1.4), p('M250 150Q300 120 320 200Q300 250 250 240Z', C.tan3, 2.2)) },
  { word: 'kerstbal', alt: 'one shiny red Christmas bauble hanging from a branch', art: g('', room(), p('M60 40Q200 70 340 40', 'none', 10, { stroke: C.green4 }), p('M200 56V100', 'none', 2), r(190, 96, 20, 14, C.yellow2, 1.6), c(200, 160, 56, C.brick, 2.6), p('M170 130Q180 116 196 116', 'none', 6, { stroke: C.white, opacity: '.6' })) },
  { word: 'kerstkaart', alt: 'a Christmas card with a little tree on it', art: g('', room(), shadow(200, 252, 110), p('M110 70L200 90V240L110 220Z', C.white, 2.4), p('M200 90L290 70V220L200 240Z', C.cream, 2.4), fir(155, 196, 0.42), marks('M220 120H270M220 136H262M220 152H270', C.grey, 2)) },
  { word: 'Pasen', alt: 'Easter: a basket of painted eggs on the grass with spring flowers', art: g('', r(0, 0, 400, 300, '#e9efdf', 0, { stroke: 'none' }), ground(240, C.green2), shadow(200, 252, 120),
    p('M120 180H280L260 250H140Z', C.tan3, 2.4), p('M130 180Q200 90 270 180', 'none', 5, { stroke: C.tan2 }), egg(160, 176, 0.7), egg(200, 170, 0.7, C.pink, C.blue), egg(240, 176, 0.7, C.water, C.yellow), c(60, 230, 10, C.yellow2, 1.6), c(340, 226, 10, C.pink, 1.6)) },
  { word: 'paasei', alt: 'one painted Easter egg with stripes', art: g('', r(0, 0, 400, 300, '#e9efdf', 0, { stroke: 'none' }), shadow(200, 252, 80), egg(200, 160, 2.3, C.water, C.brick)) },
  { word: 'carnaval', alt: 'people in colourful costumes and masks dancing with confetti', art: g('', r(0, 0, 400, 300, '#efe6d6', 0, { stroke: 'none' }), shadow(200, 272, 160),
    stand(130, 272, 0.75, man({ jacket: C.yellow2, sleeve: C.purple, trousers: C.brick })), stand(270, 272, 0.75, woman({ top: C.blue, skirt: C.yellow2 })), mask(130, 104, 0.32), mask(270, 102, 0.32, C.brick),
    ...[[60, 60, C.pink], [100, 140, C.yellow2], [200, 40, C.blue], [320, 150, C.green3], [350, 50, C.purple], [210, 120, C.brick]].map(([x, y, f]) => r(x, y, 8, 5, f, 0, { stroke: 'none', transform: `rotate(30 ${x} ${y})` }))) },
  { word: 'masker', alt: 'a purple carnival mask with a feather', art: g('', r(0, 0, 400, 300, '#efe6d6', 0, { stroke: 'none' }), mask(200, 160, 2)) },
  { word: 'optocht', alt: 'a parade with a decorated float, a drum and people walking behind it', art: g('', r(0, 0, 400, 300, '#efe6d6', 0, { stroke: 'none' }), r(0, 240, 400, 60, C.grey2, 0, { stroke: 'none' }),
    p('M30 230H230V150Q130 110 30 150Z', C.yellow2, 2.4), c(70, 236, 16, C.dark, 2), c(190, 236, 16, C.dark, 2), mask(130, 150, 0.5, C.brick),
    stand(290, 270, 0.55, man({ jacket: C.blue2, sleeve: C.blue2 })), c(320, 200, 18, C.brick, 2), stand(360, 270, 0.55, woman({ top: C.purple }))) },
  { word: 'verkleden', alt: 'Noor dressing up as a cat in front of a mirror, with cat ears', art: g('', room(), shadow(160, 270, 90), r(250, 40, 110, 210, C.water, 3, { stroke: C.tan2 }),
    at(160, 292, 0.95, bust({ style: 'child', hair: C.tan2, shirt: C.pink, mouth: 'grin', eyes: 'happy' })), p('M128 120L136 84 156 108ZM192 120L184 84 164 108Z', C.dark, 2), at(305, 230, 0.5, bust({ style: 'child', hair: C.tan2, shirt: C.pink, mouth: 'grin', eyes: 'happy' }))) },
  { word: 'vuurwerk', alt: 'colourful fireworks in the night sky over the roofs', art: g('', night(), burst(110, 90, 50, C.yellow), burst(270, 70, 60, C.brick), burst(200, 150, 40, C.blue), burst(320, 160, 34, C.green3),
    p('M0 300V250L40 220L80 250V230L130 200L180 230V300Z', '#25302c', 0, { stroke: 'none' }), p('M220 300V240L270 210L320 240L360 220L400 240V300Z', '#25302c', 0, { stroke: 'none' })) },
  { word: 'oudejaarsavond', alt: 'friends raising glasses at midnight with a clock showing twelve', art: g('', night(), c(200, 80, 50, C.white, 2.4), p('M200 80V40', 'none', 4), marks('M200 34V40', C.dark, 0),
    ...Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return c(200 + Math.cos(a) * 42, 80 + Math.sin(a) * 42, 2, C.line, 0, { stroke: 'none' }); }),
    ...[110, 200, 290].map((x, i) => g('', at(x, 300, 0.7, bust({ style: ['short', 'bun', 'long'][i], hair: [C.brown, C.brown2, C.tan2][i], shirt: [C.rust, C.green3, C.purple][i], mouth: 'grin', eyes: 'happy' })), p(`M${x + 24} 200L${x + 30} 170H${x + 44}L${x + 50} 200Z`, C.yellow2, 1.6)))) },
  { word: 'nieuwjaar', alt: 'a calendar page showing the first of January with a small firework', art: g('', room(), shadow(200, 252, 100), r(130, 60, 140, 170, C.white, 2.4), r(130, 60, 140, 40, C.brick, 2.4), c(160, 60, 6, C.dark, 1.4), c(240, 60, 6, C.dark, 1.4),
    p('M182 140L200 126V200M182 200H218', 'none', 6), burst(300, 80, 30, C.yellow)) },
  { word: 'Sinterklaas', alt: 'Saint Nicholas with his tall red mitre, white beard and long staff', art: g('', room(), shadow(200, 262, 110), stand(200, 272, 0.85, man({ jacket: C.brick, sleeve: C.brick, trousers: C.white, hair: C.white })),
    p('M178 90Q200 140 222 90', C.white, 2), mitre(200, 52, 0.6), p('M250 40V260', 'none', 5, { stroke: C.yellow }), p('M250 40Q276 30 268 60', 'none', 5, { stroke: C.yellow })) },
  { word: 'versieren', alt: 'Lotte hanging decorations in the room', art: g('', room(), shadow(160, 270, 90), stand(150, 272, 0.8, woman()),
    p('M190 100Q260 140 380 90', 'none', 2.4), ...[220, 260, 300, 340].map((x, i) => p(`M${x} ${118 - i * 4}L${x - 12} ${146 - i * 4}H${x + 12}Z`, [C.brick, C.yellow2, C.blue, C.green3][i], 1.6)), hand(196, 104, 30)) },
  { word: 'sneeuwpop', alt: 'a snowman with a carrot nose, a scarf and a hat', art: g('', r(0, 0, 400, 300, '#dfe7ea', 0, { stroke: 'none' }), r(0, 240, 400, 60, C.white, 0, { stroke: 'none' }), shadow(200, 254, 90),
    c(200, 200, 56, C.white, 2.4), c(200, 116, 40, C.white, 2.4), c(186, 108, 4, C.dark, 0, { stroke: 'none' }), c(214, 108, 4, C.dark, 0, { stroke: 'none' }), p('M200 118L232 124 200 128Z', C.orange, 1.6),
    p('M164 146Q200 160 236 146V160Q200 170 164 160Z', C.brick, 2), r(176, 56, 48, 26, C.dark, 2), r(166, 78, 68, 8, C.dark, 2)) },
  { word: 'kalkoen', alt: 'a roast turkey on a big plate', art: g('', room(), shadow(200, 252, 130), e(200, 210, 130, 28, C.white, 2.4), e(200, 170, 90, 50, C.tan2, 2.6), p('M120 170Q80 150 90 130Q104 126 112 150', C.tan2, 2), p('M280 170Q320 150 310 130Q296 126 288 150', C.tan2, 2),
    c(90, 128, 7, C.white, 1.6), c(310, 128, 7, C.white, 1.6), marks('M170 150Q200 140 230 150', '#a8784a', 2.4), c(110, 220, 8, C.green3, 1.2), c(290, 220, 8, C.brick, 1.2)) },
  { word: 'feestdag', alt: 'a calendar with one day circled in red and a small flag', art: g('', room(), shadow(200, 252, 120), r(100, 50, 200, 190, C.white, 2.4), r(100, 50, 200, 34, C.blue2, 2.4),
    ...[0, 1, 2, 3].flatMap((row) => [0, 1, 2, 3, 4].map((col) => r(114 + col * 36, 96 + row * 34, 26, 24, C.cream, 1))), c(203, 142, 18, 'none', 3.4, { stroke: C.brick }), p('M300 30V90M300 30H340L330 44 340 58H300', C.yellow2, 2)) },
];
