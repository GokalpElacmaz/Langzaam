import { C, p, c, e, r, g, at, marks, bust, hand, limb, sun } from './lib.mjs';
import { arrow, check } from './kit.mjs';

const T = (x, y, text, size = 20, fill = C.dark, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f6f3ea';
const NIGHT = '#2f3746';
const RAY = '#d9a21b';
const LASER = '#d8402f';
const GLASS = '#cfe3ea';
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const fmt = (n) => n.toFixed(1);
/** A light ray from (x1, y1) to (x2, y2) with an arrowhead halfway. */
const ray = (x1, y1, x2, y2, color = RAY, sw = 2.6, dash = null) => {
  const a = Math.atan2(y2 - y1, x2 - x1); const mx = (x1 + x2) / 2; const my = (y1 + y2) / 2; const l = 10;
  const head = `M${fmt(mx - Math.cos(a - 0.45) * l)} ${fmt(my - Math.sin(a - 0.45) * l)}L${fmt(mx)} ${fmt(my)}L${fmt(mx - Math.cos(a + 0.45) * l)} ${fmt(my - Math.sin(a + 0.45) * l)}`;
  return g('', marks(`M${fmt(x1)} ${fmt(y1)}L${fmt(x2)} ${fmt(y2)}`, color, sw, dash ? { strokeDasharray: dash } : {}), dash ? '' : marks(head, color, sw));
};
const line = (x1, y1, x2, y2, color = RAY, sw = 2.6, dash = null) => marks(`M${fmt(x1)} ${fmt(y1)}L${fmt(x2)} ${fmt(y2)}`, color, sw, dash ? { strokeDasharray: dash } : {});
/** A converging (bolle) lens centred on (x, cy), half-height h, bulge b. */
const convex = (x, cy, h, b = 18) => p(`M${x} ${cy - h}Q${x + b * 2} ${cy} ${x} ${cy + h}Q${x - b * 2} ${cy} ${x} ${cy - h}Z`, GLASS, 2.2);
/** A diverging (holle) lens. */
const concave = (x, cy, h, b = 12) => p(`M${x - b} ${cy - h}H${x + b}Q${x + 2} ${cy} ${x + b} ${cy + h}H${x - b}Q${x - 2} ${cy} ${x - b} ${cy - h}Z`, GLASS, 2.2);
const axis = (y, x1 = 10, x2 = 390) => marks(`M${x1} ${y}H${x2}`, C.grey, 1.4, { strokeDasharray: '8 6' });
const bulb = (x, y, s = 1, glow = true) => at(x, y, s, glow ? c(0, 0, 40, '#f6e3a0', 0, { stroke: 'none', opacity: '.7' }) : '', c(0, 0, 22, glow ? C.yellow2 : '#d8d4c4', 2.2), r(-10, 20, 20, 16, C.grey, 1.8), ...(glow ? Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return marks(`M${fmt(Math.cos(a) * 30)} ${fmt(Math.sin(a) * 30)}L${fmt(Math.cos(a) * 46)} ${fmt(Math.sin(a) * 46)}`, RAY, 3); }) : []));
const eyeShape = (x, y, s, pupilR) => at(x, y, s, p('M-60 0Q0 -44 60 0Q0 44 -60 0Z', C.white, 2.6), c(0, 0, 26, '#6f8f6a', 2), c(0, 0, pupilR, C.dark, 0), c(-8, -8, 4, C.white, 0));
const moonLit = (x, y, rad, litLeft = true) => g('', c(x, y, rad, '#6c6f78', 2), p(`M${x} ${y - rad}A${rad} ${rad} 0 0 ${litLeft ? 0 : 1} ${x} ${y + rad}Z`, '#f2ecd2', 0, { stroke: 'none' }), c(x, y, rad, 'none', 2));
const hatch = (x1, x2, y, down = true) => g('', marks(`M${x1} ${y}H${x2}`, C.dark, 4), ...Array.from({ length: Math.floor((x2 - x1) / 14) }, (_, i) => marks(`M${x1 + 6 + i * 14} ${y + 2}l-10 ${down ? 12 : -12}`, C.dark, 1.4)));

/** Eclipse: sun, moon and earth with the moon's umbra (kernschaduw) and penumbra (halfschaduw), from exact tangent lines. */
const eclipse = (focus) => {
  const y = 150; const x1 = -30; const R1 = 90; const x2 = 190; const R2 = 30;
  const apex = x2 + (x2 - x1) * R2 / (R1 - R2); // where the outer tangents meet
  const phi = Math.asin(R2 / (apex - x2));
  const tu = [x2 + R2 * Math.sin(phi), R2 * Math.cos(phi)];
  const xi = x1 + (x2 - x1) * R1 / (R1 + R2); // where the inner tangents cross
  const psi = Math.asin(R2 / (x2 - xi));
  const tp = [x2 - R2 * Math.sin(psi), R2 * Math.cos(psi)];
  const end = 400; const ype = (end - xi) * Math.tan(psi);
  const earthX = apex + 60; const earthR = 70;
  const umbra = p(`M${fmt(tu[0])} ${fmt(y - tu[1])}L${fmt(apex)} ${y}L${fmt(tu[0])} ${fmt(y + tu[1])}Z`, '#141820', 0, { stroke: 'none' });
  const pen = p(`M${fmt(tp[0])} ${fmt(y - tp[1])}L${end} ${fmt(y - ype)}V${fmt(y + ype)}L${fmt(tp[0])} ${fmt(y + tp[1])}Z`, '#1f2530', 0, { stroke: 'none', opacity: '.45' });
  return g('', r(0, 0, 400, 300, '#2b3140', 0, { stroke: 'none' }), c(earthX, y, earthR, '#6f9fb5', 2.4), p(`M${fmt(earthX - 50)} ${y - 40}q20 -10 30 6t26 -4M${fmt(earthX - 40)} ${y + 30}q14 8 30 0`, 'none', 3, { stroke: '#7fa36a' }), pen, umbra,
    line(x1 + R1 * Math.sin(phi), y - R1 * Math.cos(phi), apex, y, '#f2d36b', 1.2), line(x1 + R1 * Math.sin(phi), y + R1 * Math.cos(phi), apex, y, '#f2d36b', 1.2),
    line(x1 - R1 * Math.sin(psi), y + R1 * Math.cos(psi), end, y - ype, '#f2d36b', 1.2, '5 5'), line(x1 - R1 * Math.sin(psi), y - R1 * Math.cos(psi), end, y + ype, '#f2d36b', 1.2, '5 5'),
    c(x1, y, R1, C.yellow2, 2.4), moonLit(x2, y, R2, true));
};

/** Two lamps, a ball and a screen: exact tangent rays give the full and half shadow on the screen. */
const twoLamps = (focus) => {
  const lamps = [[40, 100], [40, 200]]; const [bx, by, R] = [250, 150, 30]; const sx = 350;
  const tangents = ([x0, y0]) => { const th = Math.atan2(by - y0, bx - x0); const d = Math.hypot(bx - x0, by - y0); const al = Math.asin(R / d); return [th - al, th + al].map((a) => y0 + (sx - x0) * Math.tan(a)); };
  const [s1, s2] = lamps.map(tangents);
  const lo = Math.max(s1[0], s2[0]); const hi = Math.min(s1[1], s2[1]);
  const top = Math.min(s1[0], s2[0]); const bot = Math.max(s1[1], s2[1]);
  return g('', bg(), r(sx, 20, 18, 260, C.white, 2), r(sx, top, 18, bot - top, focus === 'half' ? '#9aa0a8' : '#b9bdc2', 1.4), r(sx, lo, 18, hi - lo, '#2f3440', 1.4),
    ...lamps.flatMap(([x0, y0], i) => (i ? s2 : s1).map((ys) => line(x0, y0, sx, ys, '#e3b93a', 1.4, '6 5'))),
    c(bx, by, R, C.brick, 2.4), ...lamps.map(([x0, y0]) => bulb(x0, y0, 0.55)),
    focus === 'half' ? g('', arrow(300, 40, sx - 4, top + 8, C.dark, 2.4), T(260, 36, 'halfschaduw', 18)) : g('', arrow(300, 262, sx - 4, (lo + hi) / 2, C.dark, 2.4), T(256, 284, 'kernschaduw', 18)));
};

/** Eye in cross-section: object arrow, rays through the lens centre, inverted image on the retina. */
const retina = () => {
  const [cx, cy, R] = [255, 150, 92]; const lens = [175, 150];
  const hit = ([x0, y0]) => { const dx = lens[0] - x0; const dy = lens[1] - y0; const L = Math.hypot(dx, dy); const ux = dx / L; const uy = dy / L; const fx = lens[0] - cx; const fy = lens[1] - cy; const b = fx * ux + fy * uy; const cc = fx * fx + fy * fy - R * R; const t = -b + Math.sqrt(b * b - cc); return [lens[0] + ux * t, lens[1] + uy * t]; };
  const topObj = [40, 104]; const botObj = [40, 196];
  const ht = hit(topObj); const hb = hit(botObj);
  return g('', bg(), c(cx, cy, R, C.white, 2.6), p(`M${fmt(cx + R * Math.cos(-1.1))} ${fmt(cy + R * Math.sin(-1.1))}A${R} ${R} 0 0 1 ${fmt(cx + R * Math.cos(1.1))} ${fmt(cy + R * Math.sin(1.1))}`, 'none', 7, { stroke: '#c9705c' }),
    e(175, 150, 14, 40, GLASS, 2.2), marks('M163 106V122M163 178V194', '#6f8f6a', 6),
    ray(topObj[0], topObj[1], lens[0], lens[1], RAY, 2.2), line(lens[0], lens[1], ht[0], ht[1], RAY, 2.2), ray(botObj[0], botObj[1], lens[0], lens[1], '#d27a3a', 2.2), line(lens[0], lens[1], hb[0], hb[1], '#d27a3a', 2.2),
    arrow(botObj[0], botObj[1], topObj[0], topObj[1], C.green4, 5), arrow(hb[0] - 6, hb[1], ht[0] - 6, ht[1], C.green4, 5), T(330, 278, 'netvlies', 18, '#a8503c'));
};

export default [
  { word: 'lichtbron', alt: 'the sun is a light source; the moon only reflects its light, so the half facing the sun is lit', art: g('', r(0, 0, 400, 300, NIGHT, 0, { stroke: 'none' }), sun(70, 150, 44), moonLit(300, 150, 40, true), arrow(130, 150, 248, 150, '#f2d36b', 3), check(70, 260, 1.4, '#9fd18a'), T(300, 260, 'geen lichtbron', 16, '#e3e6ee')) },
  { word: 'lichtbundel', alt: 'a laser makes a narrow, straight beam of light that ends as a red dot on the wall', art: g('', bg(), r(20, 128, 90, 44, C.dark, 2.4, { rx: 6 }), r(110, 142, 14, 16, C.grey, 1.8), r(354, 30, 30, 240, '#e6dfcf', 2), r(124, 147, 230, 6, LASER, 0, { stroke: 'none', opacity: '.85' }), c(354, 150, 8, LASER, 0), c(354, 150, 14, LASER, 0, { stroke: 'none', opacity: '.3' })) },
  { word: 'zonlicht', alt: 'white sunlight goes through a prism and comes out as the colours of the rainbow, red at the top and violet at the bottom', art: g('', bg(), sun(46, 70, 26), p('M200 60L130 200H270Z', GLASS, 2.6, { opacity: '.95' }), line(64, 96, 170, 120, C.white, 7), line(64, 96, 170, 120, C.grey, 1), line(170, 120, 232, 124, '#f3eee2', 5), ...['#d8402f', '#e8892f', '#e8cf3a', '#5aa04f', '#3f77b8', '#7a4fa8'].map((col, i) => line(232, 124, 380, 172 + i * 12, col, 4)), r(380, 150, 12, 120, C.white, 1.6)) },
  { word: 'ondoorzichtig', alt: 'through a glass pane you can see the flower behind it, but a wooden board is opaque and hides it', art: g('', bg(), ...[100, 300].map((x) => g('', marks(`M${x} 250V170`, C.green4, 4), c(x, 160, 16, C.brick, 2), c(x, 160, 6, C.yellow2, 1.4))), r(40, 110, 120, 150, GLASS, 2.4, { opacity: '.55' }), marks('M60 130L90 160M70 128L130 188', C.white, 3), r(240, 110, 120, 150, '#a8794a', 2.4), marks('M240 150H360M240 190H360M240 230H360', '#8b6239', 1.6), marks('M0 260H400', C.dark, 2), T(100, 290, 'doorzichtig', 18, C.green4), T(300, 290, 'ondoorzichtig', 18, C.brick)) },
  { word: 'kernschaduw', alt: 'a solar eclipse: behind the moon there is a dark cone of full shadow, and where it touches the earth the sun is completely hidden', art: g('', eclipse('kern'), arrow(270, 252, 284, 160, '#e3e6ee', 2.4), T(250, 280, 'kernschaduw', 18, '#e3e6ee')) },
  { word: 'halfschaduw', alt: 'two lamps and a ball: on the screen there is a dark full shadow, with a grey half shadow above and below it where only one lamp shines', art: twoLamps('half') },
  { word: 'terugkaatsen', alt: 'a ray of light falls on a flat mirror and is reflected at the same angle on the other side of the normal', art: g('', bg(), hatch(60, 340, 230), line(200, 230, 200, 70, C.grey, 1.6, '6 5'), ray(114, 107, 200, 230, RAY, 3), ray(200, 230, 286, 107, RAY, 3), p('M181 203A33 33 0 0 1 200 197', 'none', 2.2, { stroke: C.brick }), p('M200 197A33 33 0 0 1 219 203', 'none', 2.2, { stroke: C.brick }), T(176, 186, 'α', 20, C.brick), T(224, 186, 'α', 20, C.brick)) },
  { word: 'invalshoek', alt: 'the angle of incidence: the angle of 30 degrees between the incoming ray and the normal on the mirror', art: g('', bg(), hatch(60, 340, 230), line(200, 230, 200, 60, C.dark, 2, '6 5'), T(206, 54, 'normaal', 16, C.dark, 'start'), p('M200 230L200 170A60 60 0 0 0 170 178Z', '#f3d38a', 0, { stroke: 'none', opacity: '.8' }), ray(125, 100, 200, 230, RAY, 3.4), p('M200 170A60 60 0 0 0 170 178', 'none', 2.4, { stroke: C.brick }), T(176, 160, '30°', 20, C.brick)) },
  { word: 'spiegelbeeld', alt: 'a flat mirror: the mirror image of the arrow is as far behind the mirror as the arrow is in front of it', art: g('', bg(), marks('M200 40V260', C.dark, 4), ...Array.from({ length: 15 }, (_, i) => marks(`M202 ${48 + i * 14}l12 -10`, C.dark, 1.4)), arrow(110, 230, 110, 150, C.green4, 5), arrow(290, 230, 290, 150, C.green4, 3), r(278, 140, 24, 96, PAPER, 0, { stroke: 'none', opacity: '.45' }), ray(110, 150, 200, 135.6, RAY, 2.4), ray(200, 135.6, 40, 110, RAY, 2.4), line(200, 135.6, 290, 150, RAY, 2, '5 5'), e(40, 110, 12, 8, C.white, 2), c(38, 110, 4, C.dark, 0), marks('M110 262H196M204 262H290', C.dark, 1.6), T(155, 286, 'd', 20, C.dark), T(245, 286, 'd', 20, C.dark)) },
  { word: 'brandpunt', alt: 'parallel rays of light go through a converging lens and meet in one point behind it: the focal point F', art: g('', bg(), axis(150), ...[90, 120, 180, 210].map((y) => g('', ray(20, y, 170, y, RAY, 2.4), line(170, y, 380, y + (150 - y) * 1.75, RAY, 2.4))), ray(20, 150, 170, 150, RAY, 2.4), line(170, 150, 380, 150, RAY, 2.4), convex(170, 150, 90), c(290, 150, 7, C.brick, 2), T(290, 186, 'F', 24, C.brick)) },
  { word: 'brandpuntsafstand', alt: 'the focal length f: a strong, curved lens has a short focal length; a flatter lens has a long one', art: g('', bg(), axis(80), ...[50, 110].map((y) => g('', line(10, y, 80, y, RAY, 2), line(80, y, 140 + (140 - 80) * 0, 80, RAY, 2))), convex(80, 80, 44, 22), c(140, 80, 5, C.brick, 0), marks('M80 128H140', C.dark, 2), T(110, 148, 'f', 20, C.dark), axis(220), ...[190, 250].map((y) => g('', line(10, y, 80, y, RAY, 2), line(80, y, 320, 220, RAY, 2))), convex(80, 220, 44, 8), c(320, 220, 5, C.brick, 0), marks('M80 272H320', C.dark, 2), T(200, 292, 'f', 20, C.dark), marks('M80 266v12M320 266v12M80 122v12M140 122v12', C.dark, 2)) },
  { word: 'hol', alt: 'a concave lens spreads parallel rays apart; a concave mirror brings them together in its focal point', art: g('', bg(), axis(150, 10, 200), concave(80, 150, 70), ...[110, 150, 190].map((y) => g('', ray(10, y, 80, y, RAY, 2.2), line(80, y, 190, y + (y - 150) * (110 / 60), RAY, 2.2), y === 150 ? '' : line(20, 150, 80, y, RAY, 1.4, '4 5'))), c(20, 150, 4, C.brick, 0), T(100, 270, 'holle lens', 17, C.dark), marks('M205 20V280', C.grey2, 1.4), axis(150, 210, 390), p('M347.7 70A144 144 0 0 1 347.7 230', 'none', 5, { stroke: C.dark }), ray(214, 110, 366.3, 110, RAY, 2.2), line(366.3, 110, 266.8, 170.0, RAY, 2.2), ray(214, 190, 366.3, 190, RAY, 2.2), line(366.3, 190, 266.8, 130.0, RAY, 2.2), ray(214, 150, 370, 150, RAY, 2.2), c(300, 150, 5, C.brick, 0), T(300, 186, 'F', 20, C.brick), T(300, 270, 'holle spiegel', 17, C.dark)) },
  { word: 'vergroten', alt: 'a microscope magnifies a tiny drop on the slide: in the view you see the cells many times larger', art: g('', bg(), r(40, 250, 120, 16, C.dark, 2, { rx: 4 }), p('M130 250Q150 150 110 90', 'none', 14, { stroke: C.dark }), g('rotate(-20 90 110)', r(76, 50, 30, 110, C.grey3, 2.2), r(70, 40, 42, 16, C.dark, 2)), r(50, 190, 100, 10, C.grey2, 2), r(80, 186, 40, 4, GLASS, 1.2), c(300, 140, 90, '#eef3e8', 3), ...[[270, 110], [320, 105], [300, 160], [250, 165], [345, 160]].map(([x, y]) => g('', e(x, y, 26, 20, '#cfe3c0', 2), c(x + 4, y, 7, '#7a9a6a', 1.4))), arrow(140, 180, 200, 150, C.dark, 3)) },
  { word: 'vergrootglas', alt: 'a magnifying glass over a page: the small letters look much bigger through the lens', art: g('', bg(), r(40, 30, 320, 240, C.white, 2.4), ...Array.from({ length: 9 }, (_, i) => marks(`M60 ${60 + i * 22}H340`, C.grey2, 5)), c(210, 140, 74, PAPER, 0, { stroke: 'none' }), T(210, 154, 'licht', 44, C.dark), c(210, 140, 74, GLASS, 5, { stroke: C.dark, fillOpacity: '.35' }), marks('M262 192L330 262', C.brown2, 14)) },
  { word: 'pupil', alt: 'in bright sunlight the pupil is small; in the dark it becomes large', art: g('', r(0, 0, 200, 300, '#f3ecd6', 0, { stroke: 'none' }), r(200, 0, 200, 300, NIGHT, 0, { stroke: 'none' }), sun(100, 60, 22), eyeShape(100, 180, 1.2, 7), c(300, 60, 20, '#e8e2c6', 2), c(310, 54, 18, NIGHT, 0, { stroke: 'none' }), eyeShape(300, 180, 1.2, 20)) },
  { word: 'netvlies', alt: 'the eye: rays from the object cross in the lens, and the image on the retina at the back of the eye is upside down', art: retina() },
  { word: 'verblinden', alt: 'a man is dazzled by the bright headlights of a car at night and holds his hand in front of his eyes', art: g('', r(0, 0, 400, 300, NIGHT, 0, { stroke: 'none' }), p('M40 200L260 120V250Z', '#f2e3a0', 0, { stroke: 'none', opacity: '.35' }), p('M40 200L240 150V230Z', '#f6ecbf', 0, { stroke: 'none', opacity: '.5' }), r(0, 170, 60, 70, C.brick, 2.4, { rx: 10 }), c(40, 200, 12, '#fff6cf', 2), at(310, 312, 0.95, bust({ eyes: 'closed', brows: 'sad', mouth: 'frown', shirt: C.blue2 })), limb('M244 300L254 204', 15, C.blue2), hand(258, 186, -6)) },
  { word: 'weerspiegelen', alt: 'a still lake reflects the mountains: their mirror image lies upside down in the water', art: g('', r(0, 0, 400, 160, '#dfe8ee', 0, { stroke: 'none' }), r(0, 160, 400, 140, '#8fb3c2', 0, { stroke: 'none' }), p('M0 160L90 60L170 160ZM120 160L230 40L340 160ZM280 160L350 90L420 160Z', '#8a9a8a', 2.2), p('M196 76L230 40L264 76Q246 70 230 80Q214 70 196 76Z', C.white, 1.6), g('', p('M0 160L90 260L170 160ZM120 160L230 280L340 160ZM280 160L350 230L420 160Z', '#6f8a8a', 0, { stroke: 'none', opacity: '.75' }), p('M196 244L230 280L264 244Q246 250 230 240Q214 250 196 244Z', '#d8e6ea', 0, { stroke: 'none', opacity: '.8' })), marks('M30 200h40M160 230h60M280 210h50M90 270h40', C.white, 2, { opacity: '.6' }), marks('M0 160H400', C.dark, 1.6)) },
  { word: 'glasvezel', alt: 'inside a glass fibre the light is reflected again and again by the wall, so it stays in the fibre', art: g('', bg(), r(10, 110, 380, 80, '#e6eef0', 2.4, { rx: 40 }), r(10, 126, 380, 48, GLASS, 1.6), ...Array.from({ length: 6 }, (_, i) => { const x1 = 20 + i * 62; const y1 = i % 2 ? 126 : 174; const y2 = i % 2 ? 174 : 126; return ray(x1, y1, x1 + 62, y2, LASER, 2.6); }), T(200, 240, 'glasvezel', 20, C.dark)) },
  { word: 'fel', alt: 'two lamps: a dim one and a very bright one', art: g('', bg(NIGHT), bulb(110, 150, 1.1, false), c(110, 150, 30, '#d8d4c4', 0, { stroke: 'none', opacity: '.2' }), at(290, 150, 1.5, c(0, 0, 70, '#f6e3a0', 0, { stroke: 'none', opacity: '.25' })), bulb(290, 150, 1.4, true), T(290, 280, 'fel', 26, '#f2d36b')) },
];
