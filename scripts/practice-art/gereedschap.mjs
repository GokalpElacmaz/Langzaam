import { C, p, c, e, r, g, at, shadow, glow, marks, man, woman, stand, hand } from './lib.mjs';

const wall = (fill = '#ece6d8') => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const hammer = (x, y, s = 1, rot = 0) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, r(-8, -10, 16, 130, C.tan2, 2.2, { rx: 4 }), p('M-50 -34H40Q52 -34 52 -22V-8Q52 4 40 4H-50Q-58 -14 -50 -34Z', C.grey, 2.4));
const screw = (x, y, s = 1) => at(x, y, s, p('M-20 -40H20L12 -30H-12Z', C.grey2, 2), p('M-8 -30H8L4 60 0 70 -4 60Z', C.grey2, 2), marks('M-8 -18L8 -12M-7 -4L7 2M-6 10L6 16M-5 24L5 30M-4 38L4 44', C.dark, 1.6), p('M-10 -36H10', 'none', 2));
const nail = (x, y, s = 1) => at(x, y, s, e(0, -60, 18, 5, C.grey2, 2), p('M-4 -56H4V50L0 62 -4 50Z', C.grey2, 2));
const brush = (x, y, s = 1, paint = C.blue) => at(x, y, s, r(-8, -110, 16, 70, C.tan2, 2.2, { rx: 4 }), r(-14, -42, 28, 14, C.grey2, 2), p('M-18 -28H18V20Q0 30 -18 20Z', C.brown, 2), p('M-18 6H18V20Q0 30 -18 20Z', paint, 1.6));
const can = (x, y, s = 1, paint = C.blue) => at(x, y, s, r(-50, -70, 100, 90, C.grey2, 2.4), e(0, -70, 50, 12, paint, 2.2), p('M-50 -40H50', 'none', 1.6), r(-30, -30, 60, 30, C.white, 1.6), p('M-50 -64Q0 -130 50 -64', 'none', 2.4));

export default [
  { word: 'hamer', alt: 'a hammer with a wooden handle', art: g('', wall(), shadow(200, 262, 100), hammer(200, 120, 1.2, -30)) },
  { word: 'spijker', alt: 'a few metal nails, one half in a piece of wood', art: g('', wall(), shadow(200, 262, 140), r(60, 200, 280, 50, C.tan3, 2.4), nail(120, 150, 1.1), nail(200, 196, 1, ), g('rotate(80 290 150)', nail(290, 150, 0.9))) },
  { word: 'schroef', alt: 'a large screw with a spiral thread', art: g('', wall(), shadow(200, 262, 70), screw(200, 150, 1.8)) },
  { word: 'schroevendraaier', alt: 'a screwdriver with a red handle turning a screw', art: g('', wall(), shadow(200, 262, 140),
    g('rotate(-30 200 150)', r(180, 40, 40, 100, C.brick, 2.4, { rx: 14 }), r(194, 140, 12, 110, C.grey2, 2), p('M194 250L200 262 206 250Z', C.grey, 1.6)), screw(300, 230, 0.5)) },
  { word: 'boor', alt: 'an electric drill', art: g('', wall(), shadow(200, 262, 120),
    p('M110 100H260Q280 100 280 120V150Q280 170 260 170H200L210 250H160L150 170H110Z', C.yellow, 2.6), r(280, 122, 40, 26, C.dark, 2), p('M320 135H370', 'none', 6, { stroke: C.grey }), marks('M330 128L338 142M346 128L354 142M362 128L370 142', C.dark, 1.6), r(196, 170, 20, 30, C.dark, 2)) },
  { word: 'zaag', alt: 'a handsaw cutting a plank', art: g('', wall(), shadow(200, 262, 150), r(40, 200, 320, 34, C.tan3, 2.4),
    g('rotate(20 200 150)', p('M120 110H330L330 150H120Z', C.grey2, 2.4), marks(Array.from({ length: 21 }, (_, i) => `M${122 + i * 10} 150l5 8l5 -8`).join(''), C.dark, 1.4), r(60, 100, 66, 56, C.brick, 2.4, { rx: 12 }), r(78, 116, 30, 24, '#ece6d8', 1.6, { rx: 6 }))) },
  { word: 'ladder', alt: 'a wooden ladder leaning against a wall', art: g('', wall(), r(0, 250, 400, 50, '#d9cfb4', 0, { stroke: 'none' }), shadow(200, 256, 110),
    p('M150 252L200 30M250 252L290 30', 'none', 8, { stroke: C.tan2 }), ...[220, 180, 140, 100, 60].map((y, i) => p(`M${157 + i * 9.2} ${y}H${257 + i * 7.4}`, 'none', 6, { stroke: C.tan2 }))) },
  { word: 'verf', alt: 'an open tin of blue paint', art: g('', wall(), shadow(200, 262, 110), can(200, 230, 1.6), p('M150 200Q140 230 150 256', 'none', 8, { stroke: C.blue })) },
  { word: 'kwast', alt: 'a paintbrush with yellow paint on it', art: g('', wall(), shadow(200, 262, 90), g('rotate(25 200 150)', brush(200, 210, 1.5, C.yellow)), p('M70 240Q120 220 170 244', 'none', 12, { stroke: C.yellow })) },
  { word: 'lijm', alt: 'a tube of glue sticking two pieces of paper together', art: g('', wall(), shadow(200, 262, 140),
    p('M80 160L180 120 200 140 100 190Z', C.white, 2.4), r(60, 150, 50, 50, C.blue, 2.2, { transform: 'rotate(-20 85 175)' }), p('M200 140L214 150', 'none', 4),
    r(220, 170, 120, 70, C.white, 2.2, { transform: 'rotate(8 280 205)' }), r(236, 150, 110, 70, C.cream, 2.2, { transform: 'rotate(-6 290 185)' }), e(250, 196, 12, 6, C.white, 1.4, { opacity: '.8' })) },
  { word: 'tang', alt: 'a pair of pliers', art: g('', wall(), shadow(200, 262, 110),
    p('M200 140L120 250', 'none', 18, { stroke: C.brick }), p('M200 140L280 250', 'none', 18, { stroke: C.brick }), p('M200 140L180 60M200 140L220 60', 'none', 12, { stroke: C.grey }), c(200, 140, 9, C.grey2, 2)) },
  { word: 'meetlint', alt: 'a tape measure pulled out along a table', art: g('', wall(), shadow(200, 262, 150), r(40, 200, 330, 16, C.tan3, 2),
    r(60, 140, 70, 70, C.yellow, 2.6, { rx: 12 }), c(95, 175, 14, C.dark, 2), r(130, 190, 220, 14, C.yellow2, 2), marks(Array.from({ length: 22 }, (_, i) => `M${136 + i * 10} 190v${i % 5 ? 5 : 10}`).join(''), C.dark, 1.4)) },
  { word: 'gereedschap', alt: 'an open toolbox with a hammer, a screwdriver and pliers', art: g('', wall(), shadow(200, 262, 140),
    r(90, 160, 220, 90, C.brick, 2.6), p('M90 160L120 130H280L310 160', C.brick2, 2.2), p('M170 130V110H230V130', 'none', 6),
    hammer(150, 150, 0.6, -60), g('rotate(20 230 120)', r(220, 70, 20, 50, C.yellow, 2, { rx: 8 }), r(226, 120, 8, 40, C.grey2, 1.6)), p('M270 150L250 90M280 150L290 90', 'none', 8, { stroke: C.blue })) },
  { word: 'boren', alt: 'Bram drilling a hole in the wall', art: g('', r(260, 0, 140, 300, '#e3dccb', 2.2), shadow(170, 270, 110),
    stand(150, 272, 0.8, man({ jacket: C.blue2, sleeve: C.blue2 })), p('M190 120H240V140H190Z', C.yellow, 2), p('M240 130H262', 'none', 4, { stroke: C.grey }), marks('M266 120L276 112M266 140L276 148M270 130H282', C.grey, 1.8)) },
  { word: 'schilderen', alt: 'Lotte painting a wall blue with a roller', art: g('', r(220, 0, 180, 300, '#ece6d8', 0, { stroke: 'none' }), r(240, 0, 160, 230, C.blue, 0, { stroke: 'none', opacity: '.7' }), shadow(160, 270, 110),
    stand(140, 272, 0.8, woman({ top: C.white })), p('M184 130L230 100', 'none', 4), r(222, 70, 22, 60, C.blue, 2, { rx: 8 }), can(330, 270, 0.6)) },
  { word: 'timmeren', alt: 'Bram hammering a nail into a plank', art: g('', shadow(200, 270, 160), stand(130, 272, 0.8, man()),
    r(200, 200, 170, 20, C.tan3, 2.2), nail(290, 196, 0.5), hammer(250, 140, 0.6, 50), marks('M276 166L286 156M300 166L292 156', C.dark, 2)) },
  { word: 'gat', alt: 'a round hole in a white wall', art: g('', r(0, 0, 400, 300, '#e3dccb', 0, { stroke: 'none' }), c(200, 150, 50, C.dark, 3), c(200, 150, 50, 'none', 8, { stroke: '#c9c0a8' }), marks('M130 220L150 210M250 220L270 230M140 90L160 96', C.grey, 2)) },
  { word: 'plakband', alt: 'a roll of sticky tape', art: g('', wall(), shadow(200, 262, 100), c(200, 150, 70, C.yellow2, 2.6, { fillOpacity: '.6' }), c(200, 150, 38, '#ece6d8', 2.2),
    p('M200 220H320V240H200Z', C.yellow2, 2, { fillOpacity: '.6' })) },
  { word: 'schaar', alt: 'a pair of scissors', art: g('', wall(), shadow(200, 262, 90),
    p('M200 150L320 60', 'none', 8, { stroke: C.grey }), p('M200 150L320 240', 'none', 8, { stroke: C.grey }), c(130, 110, 30, 'none', 10, { stroke: C.brick }), c(130, 190, 30, 'none', 10, { stroke: C.brick }),
    p('M156 126L200 150 156 174', 'none', 10, { stroke: C.brick }), c(200, 150, 5, C.dark, 1)) },
  { word: 'meten', alt: 'Lotte measuring a wall with a tape measure', art: g('', r(220, 0, 180, 300, '#e3dccb', 0, { stroke: 'none' }), shadow(160, 270, 110),
    stand(140, 272, 0.8, woman()), r(230, 60, 16, 190, C.yellow2, 1.8), marks(Array.from({ length: 19 }, (_, i) => `M230 ${64 + i * 10}h${i % 5 ? 6 : 12}`).join(''), C.dark, 1.4), r(220, 230, 34, 30, C.yellow, 2.2, { rx: 6 })) },
];
