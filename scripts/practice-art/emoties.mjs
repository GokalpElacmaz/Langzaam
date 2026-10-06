import { C, p, c, e, r, g, at, shadow, glow, marks, man, woman, stand, bust, hand, cloud, sun } from './lib.mjs';

const wall = (fill = '#efe9e0') => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const face = (x, y, s, opts) => at(x, y, s, bust(opts));
const clock = (x, y, rad = 30) => g('', c(x, y, rad, C.white, 2.4), p(`M${x} ${y}V${y - rad * 0.7}M${x} ${y}L${x + rad * 0.5} ${y + rad * 0.2}`, 'none', 3));
const steam = (x, y) => p(`M${x} ${y}Q${x - 10} ${y - 16} ${x} ${y - 30}Q${x + 10} ${y - 44} ${x} ${y - 58}`, 'none', 4, { stroke: C.grey2 });
const heart = (x, y, s = 1, fill = C.brick) => at(x, y, s, p('M0 12Q-30 -8 -16 -22Q-6 -30 0 -18Q6 -30 16 -22Q30 -8 0 12Z', fill, 2));

export default [
  { word: 'emotie', alt: 'four small faces: happy, sad, angry and surprised', art: g('', wall(), ...[
    [100, 150, { mouth: 'laugh', eyes: 'happy' }], [300, 150, { mouth: 'frown', brows: 'sad', tear: true }], [100, 290, { mouth: 'frown', brows: 'stern', shirt: C.brick }], [300, 290, { mouth: 'o', brows: 'raised', eyes: 'wide', shirt: C.purple }],
  ].map(([x, y, o]) => face(x, y, 0.62, o))) },
  { word: 'angst', alt: 'a frightened man with wide eyes and a big dark shadow behind him', art: g('', wall('#e3e3ea'), p('M240 300Q250 120 320 60Q370 40 400 80V300Z', C.dark, 0, { stroke: 'none', opacity: '.5' }), face(170, 300, 1.15, { mouth: 'o', brows: 'raised', eyes: 'wide', sweat: true, shirt: C.blue2 })) },
  { word: 'woede', alt: 'a red-faced man with angry brows and steam coming out of his head', art: g('', wall('#f0dcd2'), face(200, 300, 1.15, { skin: '#d9876a', mouth: 'frown', brows: 'stern', shirt: C.brick }), steam(130, 110), steam(270, 110)) },
  { word: 'vreugde', alt: 'a woman laughing with joy under falling confetti', art: g('', wall('#f3ecd6'), face(200, 300, 1.15, { style: 'long', hair: C.tan2, mouth: 'laugh', eyes: 'happy', shirt: C.yellow2 }),
    ...[[60, 50, C.brick], [120, 30, C.blue], [300, 40, C.green3], [340, 90, C.purple], [80, 110, C.yellow], [320, 150, C.pink]].map(([x, y, f]) => r(x, y, 14, 8, f, 1.2, { transform: `rotate(${x % 60} ${x} ${y})` }))) },
  { word: 'verdriet', alt: 'a sad woman crying under a small rain cloud', art: g('', wall('#e1e6ea'), cloud(200, 50, 0.9), marks('M170 80L164 96M200 80L194 96M230 80L224 96', C.water, 3), face(200, 300, 1.1, { style: 'bun', mouth: 'frown', brows: 'sad', eyes: 'down', tear: true, shirt: C.blue2 })) },
  { word: 'schaamte', alt: 'a blushing man looking down with his hand on his face', art: g('', wall(), face(200, 300, 1.15, { mouth: 'wobbly', eyes: 'down', brows: 'sad', blush: true, shirt: C.green3 }), hand(250, 190, -20)) },
  { word: 'jaloezie', alt: 'a jealous man looking sideways at a happy couple with a heart', art: g('', wall(), face(110, 300, 1, { mouth: 'flat', brows: 'stern', eyes: 'side', shirt: C.green2 }), stand(270, 272, 0.6, man({ jacket: C.blue2, sleeve: C.blue2 })), stand(330, 272, 0.6, woman({ top: C.pink })), heart(300, 70, 1.2)) },
  { word: 'stress', alt: 'a sweating woman at a desk with piles of paper, a ringing phone and a clock', art: g('', wall('#ece7dc'), r(0, 230, 400, 70, C.tan3, 2), face(200, 250, 0.9, { style: 'bun', mouth: 'wobbly', eyes: 'wide', sweat: true, shirt: C.purple }),
    ...[0, 1, 2, 3].map((i) => r(40, 200 - i * 16, 70, 16, C.white, 1.6)), r(300, 200, 50, 30, C.dark, 1.8), marks('M300 186L292 176M325 184V172M350 186L358 176', C.brick, 2.4), clock(330, 60)) },
  { word: 'paniek', alt: 'a man in panic with both hands up, wide eyes and an open mouth', art: g('', wall('#f0e3d8'), face(200, 300, 1.1, { mouth: 'o', brows: 'raised', eyes: 'wide', sweat: true, shirt: C.orange }), hand(90, 130, -20), hand(310, 130, 20), marks('M60 60L80 80M340 60L320 80M200 20V40', C.brick, 4)) },
  { word: 'geduld', alt: 'a calm man waiting on a bench, smiling, under a big clock', art: g('', wall('#e6ebe2'), clock(200, 60, 36), r(70, 230, 260, 16, C.tan2, 2), stand(200, 272, 0.75, man({ jacket: C.green3, sleeve: C.green3 })), p('M188 96Q200 104 212 96', 'none', 0)) },
  { word: 'traan', alt: 'a close-up of an eye with one big tear rolling down', art: g('', wall('#e1e6ea'), e(200, 110, 90, 46, C.white, 2.6), c(200, 110, 30, C.brown2, 2), c(200, 110, 12, C.dark, 0, { stroke: 'none' }), p('M110 80Q200 40 290 80', 'none', 3),
    p('M200 170Q174 210 180 230Q190 250 210 240Q224 228 200 170Z', C.water, 2.4)) },
  { word: 'humeur', alt: 'a man with a little sun and a little rain cloud above his head, a dial between them', art: g('', wall(), face(200, 300, 1, { mouth: 'flat', brows: 'normal', shirt: C.blue }), sun(90, 70, 15), cloud(310, 70, 0.6), p('M140 60H260', 'none', 3, { strokeDasharray: '6 6' }), p('M200 50V70', 'none', 4, { stroke: C.brick })) },
  { word: 'opgelucht', alt: 'a relieved woman with closed eyes and a hand on her chest, breathing out', art: g('', wall('#e6ebe2'), face(190, 300, 1.15, { style: 'long', hair: C.dark, mouth: 'smile', eyes: 'closed', brows: 'soft', shirt: C.green3 }), hand(200, 260, 0), p('M250 170Q280 160 300 170Q320 180 340 170', 'none', 3, { stroke: C.grey2 })) },
  { word: 'woedend', alt: 'a furious man shouting, red-faced, with clenched fists', art: g('', wall('#f0d2c6'), face(200, 300, 1.1, { skin: '#d9876a', mouth: 'laugh', brows: 'stern', shirt: C.brick }), hand(80, 230, -10), hand(320, 230, 10), steam(120, 100), steam(280, 100), marks('M60 70L90 90M340 70L310 90', C.brick, 4)) },
  { word: 'gestrest', alt: 'a stressed man holding his head, with a calendar full of red marks behind him', art: g('', wall('#ece7dc'), r(250, 30, 120, 110, C.white, 2.2), ...Array.from({ length: 12 }, (_, i) => r(258 + (i % 4) * 28, 50 + Math.floor(i / 4) * 28, 22, 22, i % 3 ? C.brick : C.white, 1.2)),
    face(160, 300, 1.05, { mouth: 'wobbly', eyes: 'wide', brows: 'sad', sweat: true, shirt: C.blue2 }), hand(96, 170, -30), hand(224, 170, 30)) },
  { word: 'ongeduldig', alt: 'an impatient woman looking at her watch with a frown', art: g('', wall(), face(200, 300, 1.1, { style: 'bun', mouth: 'flat', brows: 'stern', eyes: 'down', shirt: C.purple }), r(250, 240, 50, 20, C.purple, 2), c(276, 236, 14, C.white, 2), p('M276 236V228M276 236L282 238', 'none', 1.8), clock(70, 60, 26)) },
  { word: 'kalm', alt: 'a calm woman sitting with closed eyes by quiet water', art: g('', r(0, 0, 400, 300, '#e3ebee', 0, { stroke: 'none' }), r(0, 200, 400, 100, C.water, 0, { stroke: 'none' }), marks('M40 240H100M160 260H240M280 236H360', C.white, 3),
    face(200, 250, 0.95, { style: 'long', hair: C.tan2, mouth: 'smile', eyes: 'closed', brows: 'soft', shirt: C.green2 })) },
  { word: 'schamen', alt: 'a boy covering his face with both hands, red cheeks, next to a broken vase', art: g('', wall(), face(170, 300, 1.05, { style: 'child', hair: C.tan2, mouth: 'wobbly', eyes: 'down', brows: 'sad', blush: true, shirt: C.yellow }), hand(140, 196, -10), hand(200, 196, 10),
    p('M300 250L290 210H340L330 250Z', C.blue, 2), p('M296 230L310 220 320 236 334 226', 'none', 2.4)) },
  { word: 'troosten', alt: 'a woman with her arm around a crying friend', art: g('', wall('#efe4dc'), face(260, 300, 0.95, { style: 'long', hair: C.brown2, mouth: 'frown', brows: 'sad', eyes: 'down', tear: true, shirt: C.blue2 }),
    face(130, 300, 0.95, { style: 'bun', hair: C.dark, mouth: 'smile', brows: 'soft', shirt: C.rust }), p('M170 250Q220 220 260 240', 'none', 16, { stroke: C.rust }), hand(262, 236, 60)) },
  { word: 'schreeuwen', alt: 'a man shouting with his mouth wide open and big sound lines', art: g('', wall(), face(150, 300, 1.1, { mouth: 'o', brows: 'stern', eyes: 'open', shirt: C.green3 }), marks('M240 140L320 100M250 180H340M240 220L320 260', C.brick, 6)) },
];
