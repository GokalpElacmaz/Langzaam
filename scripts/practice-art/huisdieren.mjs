import { C, p, c, e, r, g, at, marks, man, woman, stand, bust, hand, limb } from './lib.mjs';
import { room, check, cross, arrow, heart, building, door } from './kit.mjs';

/** A side-view dog facing right, paws on y. */
const dog = (x, y, s = 1, { fill = C.tan2, mouth = 'closed', tailUp = true, collar = C.brick } = {}) => at(x, y, s,
  tailUp ? p('M-56 -52Q-84 -70 -78 -100', 'none', 7, { stroke: C.line }) + p('M-56 -52Q-84 -70 -78 -100', 'none', 4, { stroke: fill }) : '',
  ...[-40, -20, 22, 40].map((lx) => r(lx - 6, -30, 12, 30, fill, 2, { rx: 4 })),
  e(0, -44, 60, 28, fill, 2.4),
  r(34, -74, 18, 26, fill, 0, { stroke: 'none' }),
  c(52, -78, 24, fill, 2.4),
  e(74, -70, 16, 11, fill, 2.2), e(88, -73, 5, 4, C.dark, 0),
  mouth === 'open' ? p('M70 -62Q84 -50 92 -62Z', C.brick2, 1.6) : p('M74 -62Q80 -58 86 -62', 'none', 1.6),
  c(58, -84, 3, C.line, 0),
  e(40, -74, 9, 18, C.brown2, 2, { transform: 'rotate(15 40 -74)' }),
  collar ? r(26, -70, 9, 24, collar, 1.4, { rx: 3, transform: 'rotate(-25 30 -58)' }) : '');
/** A sitting cat facing right, base on y. */
const cat = (x, y, s = 1, fill = C.grey, { mouth = 'closed' } = {}) => at(x, y, s,
  p('M-40 -12Q-86 -4 -78 -60', 'none', 8, { stroke: C.line }), p('M-40 -12Q-86 -4 -78 -60', 'none', 5, { stroke: fill }),
  e(-6, -38, 40, 38, fill, 2.4), e(20, -6, 12, 7, fill, 1.8),
  c(26, -84, 26, fill, 2.4),
  p('M8 -104L10 -128L26 -110ZM34 -110L48 -126L48 -100Z', fill, 2),
  e(18, -88, 3, 4, C.line, 0), e(36, -88, 3, 4, C.line, 0),
  p('M27 -79L24 -75H30Z', C.pink2, 1),
  mouth === 'open' ? e(27, -68, 6, 7, C.brick2, 1.6) : p('M22 -72Q27 -68 32 -72', 'none', 1.4),
  marks('M38 -76l18 -4M38 -72l18 2M16 -76l-18 -4M16 -72l-18 2', C.dark, 1.1));
/** A small round rodent facing right (hamster / guinea pig). */
const smallPet = (x, y, s = 1, fill = C.tan3, { belly = C.cream, cheeks = false } = {}) => at(x, y, s,
  e(0, -26, 44, 28, fill, 2.2), e(8, -16, 30, 14, belly, 0, { stroke: 'none' }),
  c(34, -36, 20, fill, 2.2), cheeks ? e(44, -27, 8, 7, belly, 1.2) : '',
  c(26, -54, 7, C.pink, 1.6), c(40, -52, 6, C.pink, 1.6),
  c(40, -40, 3, C.line, 0), e(54, -34, 3, 2.4, C.dark, 0),
  marks('M-20 -2v4M14 -2v4', C.pink2, 4));
const fish = (x, y, s = 1, fill = C.orange) => at(x, y, s, e(0, 0, 26, 14, fill, 2), p('M24 0L42 -12V12Z', fill, 1.8), c(-12, -3, 2.5, C.line, 0));
const bowl = (x, y, fill = C.brick, food = C.brown) => g('', p(`M${x - 50} ${y - 20}H${x + 50}L${x + 40} ${y}H${x - 40}Z`, fill, 2.2), food ? e(x, y - 20, 46, 8, food, 1.4) : '');

export default [
  { word: 'huisdier', alt: 'a family with a dog, a cat and a goldfish at home', art: g('', room('#f1ede4'), dog(110, 262, 0.85), cat(250, 262, 0.85, C.grey), r(300, 170, 80, 10, C.brown2, 2), c(340, 140, 30, C.water, 2.2, { fillOpacity: '.6' }), fish(338, 142, 0.5), heart(200, 60, 0.9)) },
  { word: 'hamster', alt: 'a round hamster with full cheeks in a cage', art: g('', room('#efe9dc'), marks('M60 260V80H340V260', C.grey, 2), ...Array.from({ length: 13 }, (_, i) => marks(`M${80 + i * 20} 80V260`, C.grey, 1.4)), smallPet(190, 250, 2.2, C.orange, { cheeks: true })) },
  { word: 'cavia', alt: 'a guinea pig eating a carrot and lettuce', art: g('', room('#eef0e4'), smallPet(170, 250, 2.4, C.brown2, { belly: C.white }), p('M286 246L342 214 350 224 296 252Z', C.orange, 1.8), marks('M346 216l12 -14M348 220l16 -6', C.green3, 3), p('M60 248Q50 220 70 214Q80 230 90 214Q110 222 96 248Z', C.green2, 1.8)) },
  { word: 'halsband', alt: 'a red dog collar with a name tag', art: g('', room('#e6e3dc'), e(200, 140, 110, 70, 'none', 16, { stroke: C.brick }), e(200, 140, 110, 70, 'none', 2, { stroke: C.line }), r(186, 196, 28, 12, C.grey, 1.6), c(200, 228, 18, C.yellow2, 2)) },
  { word: 'vaccinatie', alt: 'a vet giving a dog an injection', art: g('', room('#e3ebee'), at(280, 214, 0.8, bust({ style: 'bun', hair: C.brown2, mouth: 'smile', glasses: true, shirt: C.white })), r(30, 210, 340, 14, C.grey2, 2), marks('M50 224V280M350 224V280', C.grey, 5), dog(110, 210, 0.85), limb('M236 176Q204 120 170 112', 13, C.white), limb('M152 120L126 144', 7, C.white), marks('M126 144L116 154', C.grey, 1.6), marks('M152 120l8 -8', C.dark, 2.4), hand(160, 114, -60)) },
  { word: 'vlo', alt: 'a magnified flea jumping off a scratching dog', art: g('', room('#efe9dc'), dog(130, 270, 0.9), ...[[150, 196], [110, 206], [176, 212]].map(([x, y]) => c(x, y, 3, C.brown, 0)), c(300, 110, 56, C.white, 4, { stroke: C.grey }), marks('M260 150L222 196', C.grey, 10), at(300, 110, 1.6, e(0, 0, 16, 12, C.brown, 1.8), c(14, -6, 6, C.brown, 1.4), marks('M-8 8l-10 14M2 10l0 14M10 8l14 16M-12 -6l-12 -10', C.brown, 2))) },
  { word: 'chip', alt: 'a tiny microchip and a scanner reading it in a dog’s neck', art: g('', room('#e3ebee'), dog(160, 270, 0.9), r(250, 70, 70, 100, C.dark, 2.4, { rx: 10 }), r(260, 80, 50, 34, C.green3, 1.4), marks('M262 92h30M262 102h20', C.white, 2), marks('M250 160L220 190', C.dark, 3), r(212, 186, 14, 6, C.grey, 1), limb('M400 120Q360 125 324 128', 13, C.blue2), hand(318, 128, -90)) },
  { word: 'castreren', alt: 'a cat with a cone collar after an operation', art: g('', room('#e3ebee'), cat(190, 262, 1.3, C.orange), c(224, 150, 62, C.white, 2.4, { fillOpacity: '.45' }), c(224, 166, 26, 'none', 1.8), ...Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return marks(`M${(224 + Math.cos(a) * 28).toFixed(1)} ${(162 + Math.sin(a) * 28).toFixed(1)}L${(224 + Math.cos(a) * 60).toFixed(1)} ${(150 + Math.sin(a) * 60).toFixed(1)}`, C.grey3, 1.2); })) },
  { word: 'dierenasiel', alt: 'an animal shelter with dogs and cats waiting behind the fence', art: g('', r(0, 0, 400, 300, '#e3ebee', 0, { stroke: 'none' }), r(0, 240, 400, 60, '#d6dec9', 0, { stroke: 'none' }), building(40, 200, 320, 120, C.cream, 2, 4), dog(110, 270, 0.6), cat(270, 270, 0.6, C.dark), ...Array.from({ length: 14 }, (_, i) => marks(`M${20 + i * 28} 200V260`, C.grey, 2)), heart(200, 50, 0.7)) },
  { word: 'kattenbak', alt: 'a cat stepping into a litter tray', art: g('', room('#efe9dc'), r(200, 200, 140, 46, C.blue2, 2.4, { rx: 6 }), r(206, 196, 128, 10, C.grey2, 1.4), ...Array.from({ length: 12 }, (_, i) => c(214 + (i * 11) % 116, 200, 2, C.grey, 0)), cat(120, 252, 0.9, C.grey), p('M350 160L330 196H346L360 166Z', C.yellow2, 1.6)) },
  { word: 'voerbak', alt: 'a dog waiting next to an empty food bowl', art: g('', room('#f1ede4'), dog(140, 270, 0.9), bowl(300, 266, C.brick, null), marks('M290 230q0 -14 10 -14q10 0 8 10q-2 6 -8 8v6M300 244v2', C.dark, 2.4)) },
  { word: 'aquarium', alt: 'a glass fish tank with fish and plants', art: g('', room('#e3ebee'), r(70, 70, 260, 170, C.water, 3, { fillOpacity: '.6' }), r(70, 230, 260, 10, C.sand, 1.6), marks('M110 230Q100 180 120 150M120 230Q130 190 110 160M290 230Q300 190 280 160', C.green4, 4), fish(180, 130, 0.9), fish(240, 180, 0.8, C.yellow2), ...[[200, 100], [210, 86]].map(([x, y]) => c(x, y, 4, C.white, 1.2))) },
  { word: 'goudvis', alt: 'an orange goldfish in a round bowl', art: g('', room('#eef0e4'), c(200, 160, 90, C.water, 3, { fillOpacity: '.5' }), r(140, 72, 120, 10, C.water2, 1.6), fish(200, 160, 2)) },
  { word: 'schildpad', alt: 'a tortoise walking slowly across the grass', art: g('', r(0, 0, 400, 300, '#e3ebee', 0, { stroke: 'none' }), r(0, 230, 400, 70, '#d6dec9', 0, { stroke: 'none' }), at(190, 240, 1.4, p('M66 -16Q84 -20 84 -32', 'none', 12, { stroke: C.green2 }), ...[-48, -24, 26, 50].map((dx) => p(`M${dx - 9} -14V2Q${dx - 9} 8 ${dx - 3} 8H${dx + 7}Q${dx + 11} 8 ${dx + 9} 0V-14Z`, C.green2, 2)), p('M-70 -10L-82 -4', 'none', 6, { stroke: C.green2 }), p('M-70 -10Q-70 -80 0 -80Q70 -80 70 -10Z', C.green4, 2.6), marks('M-74 -10H74', C.green3, 5), ...[[-30, -40], [0, -56], [30, -40]].map(([dx, dy]) => p(`M${dx - 14} ${dy}l14 -10l14 10l-6 14h-16Z`, C.green3, 1.4)), c(86, -34, 14, C.green2, 2), c(92, -38, 2, C.line, 0), marks('M90 -27q4 2 8 0', C.line, 1.4))) },
  { word: 'konijnenhok', alt: 'a wooden rabbit hutch in the garden with a rabbit', art: g('', r(0, 0, 400, 300, '#e3ebee', 0, { stroke: 'none' }), r(0, 240, 400, 60, '#d6dec9', 0, { stroke: 'none' }), r(90, 100, 220, 120, C.tan2, 2.6), p('M80 100L200 50 320 100Z', C.brick, 2.4), r(200, 120, 90, 80, 'none', 2), ...Array.from({ length: 6 }, (_, i) => marks(`M${210 + i * 14} 120V200`, C.grey, 1.4)), smallPet(140, 200, 1, C.white), marks('M120 240V220M280 240V220', C.brown2, 6)) },
  { word: 'brokjes', alt: 'a bowl full of dry pet food and the bag', art: g('', room('#f1ede4'), bowl(170, 250, C.blue2, C.brown), ...Array.from({ length: 12 }, (_, i) => c(140 + (i * 13) % 60, 222 + (i % 3) * 3, 5, C.brown2, 1)), p('M260 260V120L280 100H340L360 120V260Z', C.yellow2, 2.4), cat(310, 210, 0.3, C.dark)) },
  { word: 'aaien', alt: 'a hand gently stroking a happy cat', art: g('', room('#efe9dc'), cat(230, 268, 1.3, C.orange), limb('M0 150Q80 150 140 170', 15, C.blue2), limb('M140 170Q170 180 188 186', 13, C.skin2), hand(194, 186, 110), marks('M150 210q20 10 40 0M156 222q20 10 40 0', C.dark, 1.6), heart(330, 60, 0.8)) },
  { word: 'blaffen', alt: 'a dog barking loudly at the door', art: g('', room('#e6e3dc'), door(300, 260, 70, 200, C.brown2), dog(130, 260, 1, { mouth: 'open' }), marks('M236 170l22 -12M240 186h26M236 202l22 12', C.dark, 3)) },
  { word: 'miauwen', alt: 'a cat with its mouth open miaowing for food', art: g('', room('#f1ede4'), cat(170, 270, 1.3, C.grey, { mouth: 'open' }), marks('M250 160q14 -10 0 -24M270 166q24 -20 0 -44', C.dark, 2.4), bowl(320, 268, C.brick, null)) },
  { word: 'kwispelen', alt: 'a happy dog wagging its tail', art: g('', room('#eef0e4'), ...[[-20, '.35'], [20, '.35']].map(([rot, op]) => g(`rotate(${rot} 144 218)`, p('M144 218Q116 200 122 170', 'none', 5, { stroke: C.tan2, opacity: op }))), dog(200, 270, 1.05), marks('M96 170q-12 12 0 28M80 164q-20 20 0 44', C.dark, 2.2), heart(320, 80, 0.7)) },
];
