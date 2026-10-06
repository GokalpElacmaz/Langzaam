import { C, p, c, e, r, g, at, shadow, glow, marks, man, woman, stand, bust, hand } from './lib.mjs';

const desk = () => g('', r(0, 0, 400, 300, '#ece7dc', 0, { stroke: 'none' }), r(0, 230, 400, 70, C.tan3, 0, { stroke: 'none' }), p('M0 230H400', 'none', 2.4));
const sheet = (x, y, s = 1, rot = 0) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, r(-50, -66, 100, 132, C.white, 2.2), marks('M-36 -44H30M-36 -28H36M-36 -12H26M-36 4H36M-36 20H20', C.grey, 2));
const folder = (x, y, s = 1, fill = C.blue) => at(x, y, s, p('M-80 -50H-20L-10 -60H80V60H-80Z', fill, 2.4), p('M-80 -40H80', 'none', 1.6));
const binder = (x, y, s = 1, fill = C.brick) => at(x, y, s, r(-30, -90, 60, 180, fill, 2.4, { rx: 4 }), c(0, 50, 12, C.white, 1.8), r(-18, -70, 36, 40, C.white, 1.6));
const pen = (x, y, rot = 0, s = 1, fill = C.blue2) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, r(-7, -70, 14, 110, fill, 2, { rx: 6 }), p('M-7 40L0 60 7 40Z', C.grey2, 1.6), p('M4 -60V-20', 'none', 3, { stroke: C.grey2 }));
const key = (x, y, rot = 0) => g(`translate(${x} ${y}) rotate(${rot})`, c(0, 0, 10, 'none', 4, { stroke: C.yellow }), p('M10 0H50M40 0V10M48 0V8', 'none', 4, { stroke: C.yellow }));

export default [
  { word: 'map', alt: 'a blue paper folder with documents sticking out', art: g('', desk(), shadow(200, 252, 120), sheet(190, 140, 0.8, -6), folder(200, 170, 1.3)) },
  { word: 'dossier', alt: 'a thick file of papers held together with a label', art: g('', desk(), shadow(200, 252, 120), ...[0, 1, 2, 3, 4].map((i) => r(120 - i * 2, 120 + i * 18, 170, 16, i % 2 ? C.white : C.cream, 1.8)), r(130, 90, 150, 40, C.yellow2, 2.2), marks('M146 110H260', C.dark, 2.4)) },
  { word: 'nietmachine', alt: 'a stapler on a desk', art: g('', desk(), shadow(200, 240, 120), p('M100 200H300Q312 200 312 212V226H100Z', C.dark, 2.4), p('M110 196L290 170Q306 168 306 182V190L110 200Z', C.brick, 2.4), c(120, 196, 8, C.grey2, 1.6)) },
  { word: 'nietje', alt: 'staples holding two sheets of paper together, one staple enlarged', art: g('', desk(), shadow(200, 252, 120), sheet(160, 150, 1, -4), sheet(176, 146, 1, 4), p('M140 92H180', 'none', 3, { stroke: C.grey }),
    p('M260 120V100H330V120', 'none', 5, { stroke: C.grey }), c(240, 150, 0, 'none', 0)) },
  { word: 'paperclip', alt: 'a large metal paperclip on a sheet of paper', art: g('', desk(), shadow(200, 252, 120), sheet(200, 150, 1.2),
    p('M230 60V150Q230 172 210 172Q190 172 190 150V80Q190 66 202 66Q214 66 214 80V140', 'none', 5, { stroke: C.grey })) },
  { word: 'memo', alt: 'a short yellow note stuck on a computer screen', art: g('', desk(), r(100, 50, 200, 140, C.dark, 2.6, { rx: 6 }), r(112, 62, 176, 116, C.water, 1.6), r(180, 200, 40, 30, C.grey2, 2),
    r(230, 40, 80, 70, C.yellow2, 2, { transform: 'rotate(8 270 75)' }), marks('M244 64H294M244 78H290M244 92H280', C.dark, 1.8)) },
  { word: 'archief', alt: 'rows of folders and boxes on shelves in an archive room', art: g('', r(0, 0, 400, 300, '#e3dccb', 0, { stroke: 'none' }), ...[40, 120, 200].map((y) => g('', r(30, y + 66, 340, 8, C.tan2, 1.6), ...Array.from({ length: 10 }, (_, i) => r(40 + i * 33, y, 26, 66, [C.blue, C.brick, C.green3, C.cream, C.yellow2][(i + y / 40) % 5], 1.6))))) },
  { word: 'kopie', alt: 'an original page and an identical copy next to it', art: g('', desk(), shadow(200, 252, 150), sheet(130, 150, 1.1, 0), sheet(270, 150, 1.1, 0), p('M190 150H210', 'none', 4, { stroke: C.brick }), p('M204 142L214 150 204 158Z', C.brick, 1.6)) },
  { word: 'sleutelbos', alt: 'a bunch of keys on a ring', art: g('', desk(), shadow(200, 252, 100), c(200, 110, 26, 'none', 5, { stroke: C.grey }), key(214, 130, 40), key(190, 134, 100), key(222, 116, 0), key(180, 118, 150)) },
  { word: 'naamkaartje', alt: 'a name badge with a photo and a name on a lanyard', art: g('', desk(), p('M150 20L200 120M250 20L200 120', 'none', 4, { stroke: C.blue }), r(140, 120, 120, 90, C.white, 2.4, { rx: 8 }),
    r(152, 132, 40, 50, C.water, 1.6), c(172, 150, 10, C.skin2, 1.4), marks('M204 144H246M204 160H236M204 176H242', C.dark, 2)) },
  { word: 'bureaulamp', alt: 'a desk lamp shining on a desk', art: g('', desk(), shadow(200, 240, 110), r(110, 220, 80, 12, C.dark, 2), p('M150 220L190 110L250 90', 'none', 6), p('M240 70L290 90L270 130Z', C.green3, 2.2), p('M270 130L330 230H210Z', C.glow, 0, { stroke: 'none', opacity: '.4' })) },
  { word: 'prikbord', alt: 'a cork noticeboard with notes pinned on it', art: g('', r(0, 0, 400, 300, '#ece7dc', 0, { stroke: 'none' }), r(60, 40, 280, 200, '#c79a62', 3, { stroke: C.tan2 }),
    ...[[100, 70, C.white], [190, 90, C.yellow2], [270, 64, C.pink], [140, 150, C.water], [240, 150, C.white]].map(([x, y, f]) => g('', r(x - 30, y, 60, 50, f, 1.6), c(x, y + 4, 4, C.brick, 1)))) },
  { word: 'punaise', alt: 'a few drawing pins, one pinning a note', art: g('', desk(), shadow(200, 252, 100), r(160, 110, 90, 80, C.yellow2, 1.8), c(205, 116, 10, C.brick, 1.8), ...[[110, 210], [290, 210], [320, 180]].map(([x, y]) => g('', c(x, y, 14, C.blue, 1.8), p(`M${x} ${y + 14}V${y + 30}`, 'none', 2, { stroke: C.grey })))) },
  { word: 'perforator', alt: 'a hole punch and a sheet of paper with two holes', art: g('', desk(), shadow(200, 240, 140), p('M80 220V190Q80 176 94 176H200Q214 176 214 190V220Z', C.grey3, 2.4), p('M90 176L110 150H190L206 176', C.dark, 2.2),
    sheet(290, 140, 0.9, 6), c(254, 108, 6, '#ece7dc', 1.6), c(250, 170, 6, '#ece7dc', 1.6)) },
  { word: 'notitieblok', alt: 'a spiral notepad with a short list', art: g('', desk(), shadow(200, 252, 100), r(130, 50, 140, 190, C.white, 2.4), ...Array.from({ length: 7 }, (_, i) => c(146 + i * 18, 50, 6, 'none', 2)), marks('M150 90H250M150 110H240M150 130H250M150 150H220', C.grey, 2)) },
  { word: 'balpen', alt: 'a blue ballpoint pen', art: g('', desk(), shadow(200, 252, 90), pen(200, 140, 40, 1.4)) },
  { word: 'vulpen', alt: 'a fountain pen with ink writing on paper', art: g('', desk(), sheet(170, 160, 1.1, -6), p('M140 180Q160 160 170 178T200 172', 'none', 2.4, { stroke: C.blue2 }), g('rotate(35 240 120)', r(230, 40, 20, 100, C.dark, 2.2, { rx: 8 }), p('M230 140L240 172 250 140Z', C.yellow, 1.8))) },
  { word: 'ordner', alt: 'a row of ring binders on a shelf', art: g('', r(0, 0, 400, 300, '#ece7dc', 0, { stroke: 'none' }), r(40, 240, 320, 10, C.tan2, 1.8), binder(110, 148, 1, C.brick), binder(180, 148, 1, C.blue), binder(250, 148, 1, C.green3), binder(320, 148, 1, C.yellow2)) },
  { word: 'typen', alt: 'hands typing on a keyboard', art: g('', desk(), r(70, 140, 260, 80, C.grey3, 2.4, { rx: 8 }), ...[0, 1, 2].flatMap((row) => Array.from({ length: 10 }, (_, i) => r(84 + i * 24, 152 + row * 20, 18, 14, C.white, 1))),
    hand(150, 150, -10), hand(250, 150, 10)) },
  { word: 'scannen', alt: 'a scanner with a light passing under a page', art: g('', desk(), shadow(200, 240, 140), r(80, 170, 240, 50, C.grey2, 2.4), r(90, 150, 220, 22, C.grey3, 2.2), p('M100 190H300', 'none', 6, { stroke: C.glow }), sheet(200, 110, 0.6, 0)) },
];
