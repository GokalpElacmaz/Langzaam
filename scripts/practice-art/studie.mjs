import { C, p, c, e, r, g, at, shadow, glow, marks, man, woman, stand, bust, hand, tree } from './lib.mjs';

const room = (fill = '#efe9db') => g('', r(0, 0, 400, 300, fill, 0, { stroke: 'none' }), r(0, 250, 400, 50, '#d9cfb4', 0, { stroke: 'none' }));
const board = (x, y, w, h) => g('', r(x, y, w, h, '#3f5a4b', 3, { stroke: C.tan2 }), marks(`M${x + 20} ${y + 24}H${x + w - 60}M${x + 20} ${y + 44}H${x + w - 40}M${x + 20} ${y + 64}H${x + w - 80}`, C.white, 2.4));
const desk = (x, y, w = 90) => g('', r(x, y, w, 10, C.tan3, 2), p(`M${x + 8} ${y + 10}V${y + 50}M${x + w - 8} ${y + 10}V${y + 50}`, 'none', 4));
const book = (x, y, s = 1, fill = C.blue) => at(x, y, s, r(-40, -54, 80, 108, fill, 2.4, { rx: 4 }), r(-30, -40, 60, 18, C.cream, 1.6), p('M-40 -54V54', 'none', 6, { stroke: C.dark, opacity: '.3' }));
const pencil = (x, y, rot = 0, s = 1, fill = C.yellow) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, r(-6, -60, 12, 100, fill, 1.8), p('M-6 40L0 56 6 40Z', C.sand, 1.6), r(-6, -72, 12, 12, C.pink, 1.6));

export default [
  { word: 'lokaal', alt: 'an empty classroom with desks and a blackboard', art: g('', room(), board(110, 30, 180, 90), desk(40, 190), desk(160, 190), desk(280, 190), ...[60, 180, 300].map((x) => r(x + 20, 160, 30, 30, C.tan2, 1.8))) },
  { word: 'semester', alt: 'a calendar with five months marked as one study period', art: g('', room(), shadow(200, 252, 150),
    ...[0, 1, 2, 3, 4, 5].map((i) => g('', r(40 + i * 54, 90, 48, 60, C.white, 2), r(40 + i * 54, 90, 48, 14, i < 5 ? C.green3 : C.grey2, 2))), p('M44 170H300', 'none', 4, { stroke: C.brick }), p('M44 160V180M300 160V180', 'none', 4, { stroke: C.brick })) },
  { word: 'cijfer', alt: 'a test paper with a big red mark circled at the bottom', art: g('', room(), shadow(200, 252, 110), r(120, 40, 160, 200, C.white, 2.4), marks('M140 80H220M140 100H240M140 120H210M140 140H240M140 160H200', C.grey, 2),
    c(240, 190, 34, 'none', 3, { stroke: C.brick }), p('M226 176Q232 166 240 168Q250 172 244 182Q236 190 226 200Q240 214 252 204', 'none', 3, { stroke: C.brick })) },
  { word: 'slagen', alt: 'Lotte jumping for joy with her exam result in her hand', art: g('', room('#eef0e4'), shadow(200, 272, 90), stand(200, 262, 0.82, woman()), r(232, 88, 34, 44, C.white, 1.8), p('M238 112L246 120 260 102', 'none', 3, { stroke: C.green3 }),
    marks('M120 80L132 92M126 60V48M270 60L282 48', C.tan2, 2.4)) },
  { word: 'docent', alt: 'a teacher pointing at the blackboard', art: g('', room(), board(170, 30, 210, 120), shadow(130, 272, 90), stand(120, 272, 0.82, man({ jacket: C.purple, sleeve: C.purple, hair: C.grey3 })), p('M160 140L200 90', 'none', 3, { stroke: C.brown })) },
  { word: 'campus', alt: 'university buildings around a green lawn with students walking', art: g('', r(0, 0, 400, 300, '#e3ebe0', 0, { stroke: 'none' }), r(0, 200, 400, 100, C.green2, 0, { stroke: 'none' }),
    r(30, 90, 120, 110, C.tan3, 2.4), r(250, 70, 120, 130, C.rust, 2.4), ...[50, 90, 270, 310].map((x) => r(x, 110, 20, 26, C.cream, 1.4)), tree(200, 200, 0.7), stand(150, 270, 0.4, woman()), stand(250, 270, 0.4, man())) },
  { word: 'studentenkamer', alt: 'a small student room with a bed, a desk and a bookshelf', art: g('', room('#ede5d3'), r(30, 170, 150, 50, C.blue, 2.2), r(30, 150, 30, 80, C.tan3, 2.2), desk(220, 170, 140), r(250, 130, 60, 40, C.dark, 2), r(256, 136, 48, 28, C.water, 1.4),
    r(300, 40, 80, 100, C.tan3, 2.2), ...[0, 1, 2, 3].map((i) => r(308 + i * 16, 52, 12, 34, [C.brick, C.yellow2, C.green3, C.purple][i], 1.2))) },
  { word: 'rekenmachine', alt: 'a calculator with buttons and a display', art: g('', room(), shadow(200, 252, 90), r(140, 40, 120, 200, C.dark, 2.6, { rx: 12 }), r(156, 56, 88, 36, C.water, 1.6),
    ...[0, 1, 2, 3].flatMap((row) => [0, 1, 2].map((col) => r(158 + col * 30, 108 + row * 30, 22, 22, col === 2 && row > 1 ? C.orange : C.grey2, 1.4, { rx: 4 })))) },
  { word: 'liniaal', alt: 'a long ruler with centimetre marks', art: g('', room(), shadow(200, 222, 150), g('rotate(-8 200 160)', r(40, 140, 320, 40, C.yellow2, 2.4), marks(Array.from({ length: 31 }, (_, i) => `M${50 + i * 10} 140v${i % 5 ? 8 : 16}`).join(''), C.dark, 1.4))) },
  { word: 'gom', alt: 'an eraser rubbing out a pencil line', art: g('', room(), shadow(200, 252, 120), r(80, 150, 240, 80, C.white, 2), marks('M100 190H180', C.grey, 3), marks('M220 190H300', C.grey, 1, ), r(170, 160, 70, 40, C.pink, 2.4, { rx: 6, transform: 'rotate(-14 205 180)' }), marks('M190 214L194 222M206 214L210 222', C.grey, 2)) },
  { word: 'markeerstift', alt: 'a yellow highlighter marking a line of text', art: g('', room(), shadow(200, 252, 120), r(70, 120, 260, 120, C.white, 2), marks('M90 150H310M90 180H300M90 210H280', C.grey, 2.4), glow('M90 180H250', 16),
    g('rotate(40 260 150)', r(240, 70, 34, 110, C.yellow, 2.4, { rx: 8 }), p('M244 180H270L262 200H252Z', C.yellow, 2))) },
  { word: 'bijles', alt: 'Lotte helping Noor with her homework at a table', art: g('', room(), r(60, 190, 280, 12, C.tan3, 2), at(140, 200, 0.85, bust({ style: 'bun', shirt: C.green3 })), at(260, 200, 0.7, bust({ style: 'child', hair: C.tan2, shirt: C.yellow, eyes: 'down' })),
    r(190, 172, 60, 18, C.white, 1.6), pencil(250, 160, 30, 0.4)) },
  { word: 'werkgroep', alt: 'four students working together around a table with laptops', art: g('', room(), r(70, 190, 260, 12, C.tan3, 2),
    ...[[110, 'short', C.blue2], [170, 'bun', C.rust], [230, 'long', C.purple], [290, 'short', C.green3]].map(([x, st, sh]) => at(x, 196, 0.62, bust({ style: st, shirt: sh, hair: st === 'long' ? C.tan2 : C.brown2 }))),
    r(150, 166, 40, 24, C.dark, 1.6), r(230, 166, 40, 24, C.dark, 1.6)) },
  { word: 'kopiëren', alt: 'a copying machine printing copies of a page', art: g('', room(), shadow(200, 262, 130), r(110, 120, 180, 130, C.grey2, 2.6), r(120, 100, 160, 24, C.grey3, 2.2), r(160, 140, 80, 10, C.dark, 1.6),
    r(290, 170, 70, 50, C.white, 2), marks('M298 184H350M298 196H340', C.grey, 1.6), r(300, 160, 70, 50, C.white, 2), marks('M308 174H360M308 186H350', C.grey, 1.6)) },
  { word: 'onthouden', alt: 'Lotte with her eyes closed, a list of words in a thought bubble', art: g('', room(), at(140, 300, 1, bust({ style: 'bun', shirt: C.green3, eyes: 'closed', mouth: 'small' })), c(220, 120, 6, C.white, 1.6), c(240, 96, 9, C.white, 1.6),
    p('M260 30H370V120H260Z', C.white, 2.2, { rx: 16 }), marks('M276 54H350M276 74H340M276 94H356', C.grey, 2.4)) },
  { word: 'laboratorium', alt: 'a laboratory bench with test tubes, flasks and a microscope', art: g('', room('#e7eeec'), r(30, 190, 340, 14, C.white, 2), p('M40 204V250M360 204V250', 'none', 5),
    p('M80 190L100 140V110H120V140L140 190Z', C.water, 2), r(100, 102, 20, 10, C.grey2, 1.4), ...[180, 200, 220].map((x, i) => r(x, 130, 12, 60, [C.pink, C.green3, C.yellow2][i], 1.6, { rx: 6 })), r(270, 120, 60, 70, C.grey3, 2)) },
  { word: 'microscoop', alt: 'a microscope on a table', art: g('', room('#e7eeec'), shadow(200, 252, 100),
    r(140, 220, 120, 24, C.dark, 2.4), p('M230 220V110Q230 90 210 80L170 60', 'none', 16, { stroke: C.dark }), r(150, 40, 30, 60, C.grey2, 2.2, { transform: 'rotate(-30 165 70)' }), r(160, 160, 80, 10, C.grey2, 2), r(176, 130, 20, 34, C.grey3, 1.8)) },
  { word: 'schoolbord', alt: 'a green blackboard with sums written in chalk', art: g('', room(), board(50, 40, 300, 170), marks('M80 160L94 140M100 160H120M140 150H160M140 156H160M180 140V170', C.white, 3), r(80, 210, 240, 8, C.tan2, 1.6)) },
  { word: 'woordenboek', alt: 'a thick open dictionary', art: g('', room(), shadow(200, 252, 140), p('M60 90L200 110 340 90V220L200 240 60 220Z', C.white, 2.4), p('M200 110V240', 'none', 2),
    marks('M76 120H180M76 136H170M76 152H186M76 168H160M76 184H180M216 120H324M216 136H310M216 152H320M216 168H300', C.grey, 1.8), p('M60 220V236L200 256 340 236V220', C.brick, 2)) },
  { word: 'woord', alt: 'a speech bubble with one word in it, and the same word highlighted in a dictionary', art: g('', room(), shadow(200, 252, 140),
    p('M60 40H220Q236 40 236 56V110Q236 126 220 126H110L84 150 90 126H60Q44 126 44 110V56Q44 40 60 40Z', C.white, 2.4), r(80, 72, 120, 22, C.yellow2, 1.6, { rx: 4 }),
    p('M180 160L280 176 380 160V250L280 266 180 250Z', C.white, 2.2), p('M280 176V266', 'none', 1.8), marks('M196 186H266M196 214H262M296 186H366M296 200H360M296 214H366', C.grey, 1.8), glow('M196 200H262', 14)) },
];
