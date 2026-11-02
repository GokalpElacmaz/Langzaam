import { C, p, c, e, r, g, at, marks } from './lib.mjs';
import { arrow } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, italic = false, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" ${italic ? 'font-style="italic" ' : ''}fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const SPACE = '#1f2433';
const CH = '#f1efe6';
const YEL = '#f0cf6a';
const RED = '#c8302a';
const BLUE = '#3f77b8';
const fmt = (n) => n.toFixed(1);
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const board = () => g('', r(0, 0, 400, 300, '#2f4a3c', 0, { stroke: 'none' }), r(0, 280, 400, 20, C.brown2, 0, { stroke: 'none' }));
const stars = (n, seed = 1) => g('', ...Array.from({ length: n }, (_, i) => c(fmt((i * 97 * seed + 31) % 400), fmt((i * 61 * seed + 17) % 300), (i % 3) * 0.6 + 0.8, '#e8e6f0', 0)));
const curve = (fn, x0, x1, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${fmt(x)} ${fmt(fn(x))}`; }).join('');
const photon = (x0, y0, x1, y1, color = YEL, waves = 5, amp = 7) => {
  const L = Math.hypot(x1 - x0, y1 - y0); const ux = (x1 - x0) / L; const uy = (y1 - y0) / L;
  const d = Array.from({ length: 81 }, (_, i) => { const t = (L * i) / 80; const s = amp * Math.sin((t / L) * waves * 2 * Math.PI); return `${i ? 'L' : 'M'}${fmt(x0 + ux * t - uy * s)} ${fmt(y0 + uy * t + ux * s)}`; }).join('');
  return g('', p(d, 'none', 3, { stroke: color }), arrow(fmt(x1 - ux * 4), fmt(y1 - uy * 4), fmt(x1 + ux * 8), fmt(y1 + uy * 8), color, 3));
};
const mirror = (x, y, w = 60) => r(x - w / 2, y - 4, w, 8, '#c9d6e8', 2);
const spiral = (cx, cy, s = 1) => g('', ...[0, 1].map((k) => p(Array.from({ length: 80 }, (_, i) => { const t = i / 79 * 6; const rad = 10 * Math.exp(0.4 * t) * s; const a = t + k * Math.PI; return `${i ? 'L' : 'M'}${fmt(cx + rad * Math.cos(a))} ${fmt(cy + rad * Math.sin(a) * 0.55)}`; }).join(''), 'none', 9 * s, { stroke: '#8a9ad8', opacity: '.55', 'stroke-linecap': 'round' })),
  ...Array.from({ length: 60 }, (_, i) => { const t = (i / 59) * 6; const k = i % 2; const rad = 10 * Math.exp(0.4 * t) * s; const a = t + k * Math.PI; return c(fmt(cx + rad * Math.cos(a) + ((i * 7) % 9) - 4), fmt(cy + rad * Math.sin(a) * 0.55 + ((i * 5) % 7) - 3), 1.6, '#f6f2ff', 0); }),
  e(cx, cy, 20 * s, 12 * s, '#f6e6b0', 0, { stroke: 'none' }), e(cx, cy, 10 * s, 6 * s, '#fffaf0', 0, { stroke: 'none' }));
const balloon = (cx, cy, rad, dots) => g('', c(cx, cy, rad, '#e86a5a', 2.4), p(`M${cx - 6} ${cy + rad}L${cx} ${cy + rad + 10}L${cx + 6} ${cy + rad}Z`, '#c8503a', 1.6), marks(`M${cx} ${cy + rad + 10}q-8 20 4 40`, C.dark, 1.6),
  ...dots.map(([dx, dy]) => c(fmt(cx + dx * rad), fmt(cy + dy * rad), 3.4, '#fbfaf5', 1.2)), e(cx - rad * 0.4, cy - rad * 0.45, rad * 0.18, rad * 0.1, '#f6b0a0', 0, { stroke: 'none' }));

export default [
  { word: 'kwantummechanica', alt: 'quantum mechanics: an electron falls from one energy level to a lower one and sends out a photon of light', art: g('', bg(),
    ...[1, 2, 3].map((n) => { const y = 270 - 240 * (1 - 1 / (n * n)); return g('', marks(`M70 ${fmt(y)}H250`, C.dark, 3), T(44, fmt(y + 6), `n=${n}`, 15, C.grey, true)); }),
    c(150, fmt(270 - 240 * (8 / 9)), 9, BLUE, 2), arrow(150, fmt(270 - 240 * (8 / 9) + 11), 150, fmt(270 - 240 * 0.75 - 3), RED, 3), photon(176, 80, 370, 40, '#d9962a', 6, 8)) },
  { word: 'relativiteitstheorie', alt: 'the theory of relativity: Einstein’s famous formula E = mc² on a board', art: g('', board(), T(200, 180, 'E = mc²', 80, YEL, true)) },
  { word: 'tijdsdilatatie', alt: 'time dilation: in a moving light clock the light travels a longer, slanted path, so the moving clock ticks more slowly', art: g('', bg(),
    mirror(70, 60), mirror(70, 230), p('M70 66V224', 'none', 3, { stroke: '#d9962a' }), arrow(70, 120, 70, 100, '#d9962a', 2.4), arrow(70, 170, 70, 190, '#d9962a', 2.4),
    ...[0, 1, 2, 3, 4].map((i) => g('', mirror(170 + i * 45, 60, 34), mirror(170 + i * 45, 230, 34))), p('M170 224L215 66L260 224L305 66L350 224', 'none', 3, { stroke: '#d9962a' }), arrow(240, 270, 330, 270, RED, 3), T(350, 276, 'v', 20, RED, true)) },
  { word: 'ruimtetijd', alt: 'spacetime: a heavy star makes a dip in the grid of spacetime, and a planet moves around it', art: (() => {
    const dip = (x, z) => 40 * Math.exp(-(((x - 200) / 70) ** 2 + ((z - 150) / 45) ** 2) * 1.2);
    const rows = [90, 110, 130, 150, 170, 190, 210].map((z) => p(curve((x) => z + dip(x, z), 30, 370), 'none', 1.6, { stroke: '#7fa0d8' }));
    const cols = Array.from({ length: 11 }, (_, i) => { const x = 50 + i * 30; return p(Array.from({ length: 31 }, (_, j) => { const z = 90 + (120 * j) / 30; return `${j ? 'L' : 'M'}${fmt(x)} ${fmt(z + dip(x, z))}`; }).join(''), 'none', 1.6, { stroke: '#7fa0d8' }); });
    return g('', bg(SPACE), stars(30), ...rows, ...cols, c(200, 166, 22, '#f0c040', 2), c(300, 136, 9, '#5fa0d8', 1.6), p('M120 196Q200 230 300 146', 'none', 2, { stroke: '#c9d6e8', 'stroke-dasharray': '6 6' })); })() },
  { word: 'zwaartekrachtgolf', alt: 'gravitational waves: two black holes circle each other and send out ripples in spacetime', art: g('', bg(SPACE), stars(24, 3),
    ...[40, 70, 100, 130, 160].map((rad, i) => e(200, 150, rad, rad * 0.75, 'none', 2, { stroke: '#7fa0d8', opacity: String(1 - i * 0.16) })),
    c(176, 150, 14, '#0a0a10', 2.4, { stroke: '#f0a040' }), c(224, 150, 14, '#0a0a10', 2.4, { stroke: '#f0a040' }), p('M176 126A30 30 0 0 1 224 126', 'none', 2, { stroke: '#c9d6e8' }), p('M224 174A30 30 0 0 1 176 174', 'none', 2, { stroke: '#c9d6e8' })) },
  { word: 'golffunctie', alt: 'a wave function: a wave packet ψ that is biggest where the particle is most likely to be', art: g('', bg(), arrow(20, 160, 384, 160, C.dark, 2.4), arrow(40, 280, 40, 30, C.dark, 2.4), T(30, 30, 'ψ', 26, C.dark, true), T(372, 186, 'x', 22, C.dark, true),
    p(curve((x) => 160 - 100 * Math.exp(-(((x - 210) / 60) ** 2)), 60, 370), 'none', 1.8, { stroke: C.grey, 'stroke-dasharray': '6 6' }), p(curve((x) => 160 + 100 * Math.exp(-(((x - 210) / 60) ** 2)), 60, 370), 'none', 1.8, { stroke: C.grey, 'stroke-dasharray': '6 6' }),
    p(curve((x) => 160 - 100 * Math.exp(-(((x - 210) / 60) ** 2)) * Math.cos((x - 210) / 9), 60, 370, 240), 'none', 3.4, { stroke: BLUE })) },
  { word: 'superpositie', alt: 'superposition: two waves are added together, and the sum is a new wave', art: g('', bg(),
    p(curve((x) => 60 - 22 * Math.sin((x - 40) / 18), 40, 360), 'none', 3, { stroke: BLUE }), T(20, 112, '+', 26, C.dark),
    p(curve((x) => 126 - 18 * Math.sin((x - 40) / 31), 40, 360), 'none', 3, { stroke: '#d9762f' }), T(20, 186, '=', 26, C.dark), marks('M40 162H360', C.grey2, 1.6),
    p(curve((x) => 226 - 22 * Math.sin((x - 40) / 18) - 18 * Math.sin((x - 40) / 31), 40, 360), 'none', 3.4, { stroke: RED })) },
  { word: 'verstrengeling', alt: 'entanglement: two particles far apart belong together; if one spins up, the other spins down', art: g('', bg(SPACE), stars(20, 5),
    p(curve((x) => 150 + 10 * Math.sin(x / 10), 80, 320), 'none', 2, { stroke: '#c9a0f0', 'stroke-dasharray': '6 6' }),
    c(60, 150, 24, '#8a6ad8', 2.4), arrow(60, 176, 60, 116, YEL, 4), c(340, 150, 24, '#8a6ad8', 2.4), arrow(340, 124, 340, 184, YEL, 4)) },
  { word: 'tunneleffect', alt: 'the tunnel effect: a wave hits a wall, gets weaker inside it, and a smaller wave still comes out on the other side', art: (() => {
    const k = 1 / 10; const x1 = 170; const x2 = 230; const A = 60; const B = 14; const kap = Math.log(A / B) / (x2 - x1);
    return g('', bg(), marks('M20 160H380', C.grey2, 1.6), r(x1, 60, x2 - x1, 200, '#c9b8a0', 2.4),
      p(curve((x) => 160 - A * Math.cos(k * (x - x1)), 20, x1), 'none', 3.4, { stroke: BLUE }),
      p(curve((x) => 160 - A * Math.exp(-kap * (x - x1)), x1, x2, 30), 'none', 3.4, { stroke: BLUE, 'stroke-dasharray': '7 5' }),
      p(curve((x) => 160 - B * Math.cos(k * (x - x2)), x2, 380), 'none', 3.4, { stroke: BLUE })); })() },
  { word: 'halfgeleider', alt: 'a semiconductor: a round wafer of silicon full of chips, and one chip cut out', art: g('', bg(),
    p('M150 40A110 110 0 1 0 192 42L176 54Z', '#b8c4d8', 2.6), ...Array.from({ length: 7 }, (_, i) => Array.from({ length: 7 }, (_, j) => { const x = 74 + i * 26; const y = 74 + j * 26; return Math.hypot(x + 12 - 160, y + 12 - 150) < 96 ? r(x, y, 22, 22, '#8a9ab8', 1, { stroke: '#6a7a98' }) : ''; })).flat(),
    r(300, 120, 60, 60, '#2f2f34', 2.4), ...Array.from({ length: 5 }, (_, i) => marks(`M${308 + i * 11} 120V110M${308 + i * 11} 180V190M300 ${128 + i * 11}H290M360 ${128 + i * 11}H370`, STEELC(), 2.4))) },
  { word: 'supergeleider', alt: 'a superconductor: cooled with very cold liquid, it makes a magnet float above it', art: g('', bg(), e(200, 230, 120, 26, '#3a3f46', 2.6), e(200, 222, 110, 20, '#1f2a36', 2), ...[[120, 208], [170, 200], [240, 204], [280, 212]].map(([x, y]) => p(`M${x} ${y}q-6 -16 4 -26`, 'none', 4, { stroke: '#e8f2f8', opacity: '.8' })),
    p('M160 140H240V170H160Z', '#b8bec4', 2.4), p('M160 140L176 126H256L240 140Z', '#d6dce2', 2), p('M240 140L256 126V156L240 170Z', '#9aa2aa', 2), marks('M200 180V196', C.grey, 1.6, { 'stroke-dasharray': '3 4' })) },
  { word: 'neutrino', alt: 'a neutrino from the sun flies straight through the whole earth without stopping', art: g('', bg(SPACE), stars(20, 7), c(30, 150, 50, '#f0c040', 0), c(220, 150, 80, '#3f77b8', 2), p('M170 110Q200 90 240 110Q250 150 210 160Q190 190 170 170Z', '#5a9a4a', 1.6),
    marks('M70 150H380', '#f6e6b0', 2, { 'stroke-dasharray': '8 6' }), c(110, 150, 4, '#f6e6b0', 0), arrow(350, 150, 384, 150, '#f6e6b0', 2.6)) },
  { word: 'quark', alt: 'quarks: a proton is made of three quarks, two up quarks and one down quark', art: g('', bg(), c(200, 150, 110, '#f6e6d8', 3), c(160, 120, 28, '#d9572f', 2), c(240, 120, 28, '#5a9a4a', 2), c(200, 195, 28, '#3f77b8', 2),
    T(160, 128, 'u', 24, CH, true), T(240, 128, 'u', 24, CH, true), T(200, 203, 'd', 24, CH, true), marks('M176 140L186 180M224 140L214 180M188 120H212', C.grey, 2, { 'stroke-dasharray': '4 4' })) },
  { word: 'interferentie', alt: 'interference: light goes through two narrow slits and makes light and dark stripes on a screen', art: g('', bg(SPACE),
    ...[30, 50, 70, 90].map((x) => marks(`M${x} 60V240`, '#f0cf6a', 2)), r(120, 40, 10, 84, '#9aa2aa', 0, { stroke: 'none' }), r(120, 136, 10, 28, '#9aa2aa', 0, { stroke: 'none' }), r(120, 176, 10, 84, '#9aa2aa', 0, { stroke: 'none' }),
    ...[30, 60, 90, 120, 150].map((rad) => g('', p(`M${130} ${130 - rad}A${rad} ${rad} 0 0 1 130 ${130 + rad}`, 'none', 1.6, { stroke: '#f0cf6a', opacity: '.6' }), p(`M${130} ${170 - rad}A${rad} ${rad} 0 0 1 130 ${170 + rad}`, 'none', 1.6, { stroke: '#f0cf6a', opacity: '.6' }))),
    r(340, 30, 14, 240, '#2f3446', 1.6), ...Array.from({ length: 9 }, (_, i) => { const y = 150 + (i - 4) * 26; return r(340, y - 8, 14, 16, '#f6e6a0', 0, { stroke: 'none', opacity: String(1 - Math.abs(i - 4) * 0.2) }); })) },
  { word: 'waarnemer', alt: 'an observer looks through a telescope at the stars', art: g('', bg(SPACE), stars(40, 2), r(0, 250, 400, 50, '#2a2f3a', 0, { stroke: 'none' }),
    marks('M237 104L206 250M237 104L268 250M237 104V250', '#9aa2aa', 3), g('rotate(-30 172 138)', r(172, 126, 150, 24, '#d6dce2', 2.4, { rx: 6 }), r(310, 120, 18, 36, '#b8bec4', 2)),
    at(140, 250, 1, p('M-30 0V-60Q-30 -90 0 -90Q30 -90 30 -60V0Z', '#5f7f96', 2), c(0, -112, 24, '#dfa98b', 2), p('M-24 -118Q-20 -140 0 -140Q22 -140 24 -118Q12 -128 -24 -118Z', '#77533e', 2)), c(156, 136, 3, C.dark, 0)) },
  { word: 'referentiestelsel', alt: 'two frames of reference: axes on the ground and axes that move along with a train', art: g('', bg(), r(0, 240, 400, 60, '#c8d3b4', 0, { stroke: 'none' }), marks('M0 240H400', '#7a6a5a', 4),
    arrow(30, 280, 130, 280, C.dark, 2.4), arrow(30, 280, 30, 180, C.dark, 2.4), T(136, 296, 'x', 18, C.dark, true), T(18, 186, 'y', 18, C.dark, true),
    r(150, 120, 200, 100, '#c8302a', 2.6, { rx: 10 }), ...[180, 240, 300].map((x) => r(x - 20, 136, 40, 30, '#dcebf3', 2)), c(190, 226, 14, '#3a3f46', 2), c(310, 226, 14, '#3a3f46', 2),
    arrow(170, 200, 240, 200, '#f6f4ee', 2.4), arrow(170, 200, 170, 176, '#f6f4ee', 2.4), T(250, 206, "x'", 16, '#f6f4ee', true), T(160, 176, "y'", 16, '#f6f4ee', true), arrow(260, 96, 340, 96, BLUE, 3), T(352, 102, 'v', 20, BLUE, true)) },
  { word: 'oerknal', alt: 'the Big Bang: from one very hot, small beginning the universe grows bigger over time', art: g('', bg(SPACE), stars(16, 9),
    p('M40 150L380 30V270Z', '#3a4a7a', 0, { stroke: 'none', opacity: '.6' }), marks('M40 150L380 30M40 150L380 270', '#8aa0e0', 2), c(40, 150, 14, '#fff2c0', 0), c(40, 150, 24, '#f0c040', 0, { stroke: 'none', opacity: '.5' }),
    ...[[120, 150, 0.4], [200, 120, 0.6], [210, 180, 0.5], [290, 110, 0.8], [300, 200, 0.7], [340, 150, 0.9]].map(([x, y, s]) => e(x, y, 10 * s + 4, 5 * s + 2, '#c8b8f0', 0, { stroke: 'none' })),
    arrow(60, 286, 360, 286, '#c9d6e8', 2), T(200, 278, 'tijd', 14, '#c9d6e8')) },
  { word: 'uitdijen', alt: 'expanding: like dots on a balloon that is blown up, galaxies move further away from each other', art: g('', bg(),
    balloon(100, 130, 46, [[-0.4, -0.2], [0.3, -0.4], [0.1, 0.3], [-0.3, 0.45], [0.5, 0.15]]), arrow(160, 140, 196, 140, RED, 3),
    balloon(290, 130, 90, [[-0.4, -0.2], [0.3, -0.4], [0.1, 0.3], [-0.3, 0.45], [0.5, 0.15]])) },
  { word: 'sterrenstelsel', alt: 'a spiral galaxy with a bright centre and arms full of stars', art: g('', bg(SPACE), stars(30, 11), spiral(200, 150, 1.2)) },
  { word: 'antimaterie', alt: 'antimatter: an electron and a positron meet and turn into two photons of light that fly off in opposite directions', art: g('', bg(SPACE), stars(16, 13),
    c(60, 150, 16, BLUE, 2), T(60, 157, 'e⁻', 16, CH, true), arrow(80, 150, 170, 150, BLUE, 3), c(340, 150, 16, RED, 2), T(340, 157, 'e⁺', 16, CH, true), arrow(320, 150, 230, 150, RED, 3),
    c(200, 150, 16, '#fff2c0', 0), photon(200, 136, 200, 40, YEL, 4, 7), photon(200, 164, 200, 260, YEL, 4, 7), T(228, 50, 'γ', 22, YEL, true), T(228, 262, 'γ', 22, YEL, true)) },
];

function STEELC() { return '#a9b2bb'; }
