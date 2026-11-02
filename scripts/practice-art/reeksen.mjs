import { C, p, c, e, r, g, marks } from './lib.mjs';
import { arrow } from './kit.mjs';

const T = (x, y, text, size = 24, fill = C.dark, italic = false, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" ${italic ? 'font-style="italic" ' : ''}fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const CH = '#f1efe6';
const YEL = '#f0cf6a';
const RED = '#c8302a';
const BLUE = '#3f77b8';
const fmt = (n) => n.toFixed(1);
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const board = () => g('', r(0, 0, 400, 300, '#2f4a3c', 0, { stroke: 'none' }), r(0, 280, 400, 20, C.brown2, 0, { stroke: 'none' }));
/** Numbers in a row with curved arrows between them carrying a label. */
const steps = (nums, label, color = YEL) => { const xs = nums.map((_, i) => 60 + i * 90); return g('', ...nums.map((n, i) => T(xs[i], 190, String(n), 40, CH)),
  ...xs.slice(0, -1).map((x, i) => g('', p(`M${x + 6} 140Q${x + 45} 100 ${x + 84} 140`, 'none', 3, { stroke: color }), p(`M${x + 76} 132L${x + 84} 140L${x + 74} 144`, 'none', 3, { stroke: color }), T(x + 45, 106, label, 22, color)))); };
const ball = (x, y, fill, rad = 13) => c(x, y, rad, fill, 2);
const COLS = ['#c8302a', '#3f77b8', '#e8b23a'];
/** Axes for a complex plane with the origin at (ox, oy) and unit u. */
const plane = (ox, oy, u) => g('', arrow(20, oy, 384, oy, C.dark, 2.4), arrow(ox, 286, ox, 16, C.dark, 2.4), T(372, oy + 26, 'Re', 18, C.dark, true), T(ox - 24, 30, 'Im', 18, C.dark, true),
  ...[1, 2, 3, 4, 5].filter((k) => ox + k * u < 370).map((k) => g('', marks(`M${ox + k * u} ${oy - 5}V${oy + 5}`, C.dark, 2), T(ox + k * u, oy + 24, String(k), 14, C.grey))),
  ...[1, 2, 3, 4, 5].filter((k) => oy - k * u > 30).map((k) => g('', marks(`M${ox - 5} ${oy - k * u}H${ox + 5}`, C.dark, 2), T(ox - 16, oy - k * u + 5, k === 1 ? "i" : `${k}i`, 14, C.grey, true))));

export default [
  { word: 'reeks', alt: 'a series: the sum 1 + 2 + 3 + … + 100 = 5050 written on a board', art: g('', board(), T(200, 140, '1 + 2 + 3 + … + 100', 34, CH, true), T(200, 210, '= 5050', 40, YEL)) },
  { word: 'term', alt: 'a term: in the sequence 3, 7, 11, 15 the third term, 11, is circled', art: g('', board(), ...[3, 7, 11, 15].map((n, i) => T(60 + i * 90, 160, String(n) + (i < 3 ? ',' : ''), 40, CH)), T(380, 160, '…', 40, CH), c(240, 146, 34, 'none', 3, { stroke: YEL }), T(240, 230, 't₃', 30, YEL, true)) },
  { word: 'beginterm', alt: 'the first term: in the sequence 5, 10, 20, 40 the first number, 5, is circled', art: g('', board(), ...[5, 10, 20, 40].map((n, i) => T(60 + i * 90, 160, String(n) + (i < 3 ? ',' : ''), 40, CH)), T(380, 160, '…', 40, CH), c(58, 146, 34, 'none', 3, { stroke: YEL }), T(60, 230, 't₁', 30, YEL, true)) },
  { word: 'rekenkundig', alt: 'an arithmetic sequence: 2, 5, 8, 11 — each time plus three', art: g('', board(), steps([2, 5, 8, 11], '+3')) },
  { word: 'meetkundig', alt: 'a geometric sequence: 3, 6, 12, 24 — each time times two', art: g('', board(), steps([3, 6, 12, 24], '×2')) },
  { word: 'groeifactor', alt: 'a growth factor of two: one bacterium becomes 2, then 4, then 8', art: g('', bg(),
    ...[1, 2, 4, 8].map((n, k) => { const cx = 50 + k * 100; return g('', ...Array.from({ length: n }, (_, i) => { const col = i % 2; const row = Math.floor(i / 2); return g(`rotate(${(i * 37) % 60 - 30} ${cx - 14 + col * 28} ${110 + row * 34})`, r(cx - 26 + col * 28, 102 + row * 34, 24, 14, '#9ac08a', 1.6, { rx: 7 })); }), T(cx, 270, String(n), 26, C.dark)); }),
    ...[0, 1, 2].map((k) => g('', arrow(84 + k * 100, 230, 116 + k * 100, 230, RED, 2.6), T(100 + k * 100, 220, '×2', 16, RED)))) },
  { word: 'quotiënt', alt: 'a quotient: 12 divided by 4 is 3, and the answer 3 is circled', art: g('', board(), T(170, 170, '12 : 4 =', 46, CH), T(320, 170, '3', 50, YEL), c(320, 154, 36, 'none', 3, { stroke: YEL })) },
  { word: 'somformule', alt: 'a sum formula: 1 + 2 + … + n is n times (n + 1), divided by 2', art: g('', board(), T(200, 100, '1 + 2 + … + n =', 34, CH, true), T(200, 170, 'n (n + 1)', 38, YEL, true), marks('M120 186H280', YEL, 3), T(200, 236, '2', 38, YEL)) },
  { word: 'convergent', alt: 'a convergent sequence: the points come closer and closer to one number, the limit, shown as a dashed line', art: g('', bg(),
    arrow(40, 260, 380, 260, C.dark, 2.4), arrow(40, 260, 40, 20, C.dark, 2.4), marks('M40 140H380', RED, 2.4, { 'stroke-dasharray': '10 8' }), T(372, 130, 'L', 22, RED, true),
    ...Array.from({ length: 12 }, (_, n) => c(70 + n * 26, fmt(140 - 100 * (-0.6) ** n), 6, BLUE, 1.6))) },
  { word: 'divergent', alt: 'a divergent sequence: the points grow faster and faster and never come to one number', art: g('', bg(),
    arrow(40, 260, 380, 260, C.dark, 2.4), arrow(40, 260, 40, 20, C.dark, 2.4),
    ...Array.from({ length: 8 }, (_, n) => c(70 + n * 34, fmt(250 - 3 * 2 ** n), 6, BLUE, 1.6)), arrow(320, 70, 340, 24, RED, 3)) },
  { word: 'recursief', alt: 'a recursive sequence: in the Fibonacci sequence 1, 1, 2, 3, 5, 8, 13 each number is the sum of the two before it', art: g('', board(),
    ...[1, 1, 2, 3, 5, 8, 13].map((n, i) => T(40 + i * 54, 190, String(n), 34, i === 4 ? YEL : CH)),
    p('M154 160Q190 110 252 160', 'none', 3, { stroke: YEL }), p('M208 162Q228 130 252 160', 'none', 3, { stroke: YEL }), p('M244 154L252 162L240 164', 'none', 3, { stroke: YEL }), T(230, 110, '3 + 2', 22, YEL)) },
  { word: 'volgorde', alt: 'order: the cards 4, 1, 5, 2, 3 are put in the right order 1, 2, 3, 4, 5', art: g('', bg(),
    ...[4, 1, 5, 2, 3].map((n, i) => g(`rotate(${[-8, 6, -4, 8, -6][i]} ${80 + i * 60} 80)`, r(56 + i * 60, 46, 48, 66, '#fbfaf5', 2.2, { rx: 6 }), T(80 + i * 60, 92, String(n), 30, C.dark))),
    arrow(200, 130, 200, 172, RED, 3),
    ...[1, 2, 3, 4, 5].map((n, i) => g('', r(56 + i * 60, 190, 48, 66, '#fbfaf5', 2.2, { rx: 6 }), T(80 + i * 60, 236, String(n), 30, BLUE)))) },
  { word: 'permutatie', alt: 'permutations: three coloured balls can be put in a row in six different orders', art: g('', bg(),
    ...[[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map((perm, k) => { const x0 = k < 3 ? 70 : 250; const y = 70 + (k % 3) * 80; return g('', r(x0 - 24, y - 24, 128, 48, '#fbfaf5', 1.6, { rx: 10 }), ...perm.map((ci, j) => ball(x0 + j * 40, y, COLS[ci]))); })) },
  { word: 'combinatie', alt: 'combinations: from four kinds of fruit you can choose six different pairs', art: g('', bg(),
    ...['#c8302a', '#9ac03a', '#e8c83a', '#e8892f'].map((f, i) => c(110 + i * 60, 46, 18, f, 2)),
    ...[[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].map(([a, b], k) => { const x = 70 + (k % 3) * 110; const y = 140 + Math.floor(k / 3) * 90; const F = ['#c8302a', '#9ac03a', '#e8c83a', '#e8892f']; return g('', r(x - 34, y - 28, 92, 56, '#fbfaf5', 1.6, { rx: 10 }), c(x - 4, y, 16, F[a], 2), c(x + 30, y, 16, F[b], 2)); })) },
  { word: 'boomdiagram', alt: 'a tree diagram for throwing a coin twice: heads or tails, then again heads or tails, four outcomes', art: g('', bg(),
    c(40, 150, 6, C.dark, 0), marks('M40 150L160 80M40 150L160 220', C.dark, 2.6), ...[[160, 80, 'K'], [160, 220, 'M']].map(([x, y, t]) => g('', c(x + 14, y, 16, '#fbfaf5', 2), T(x + 14, y + 7, t, 18, C.dark), marks(`M${x + 30} ${y}L300 ${y - 34}M${x + 30} ${y}L300 ${y + 34}`, C.dark, 2.6))),
    ...[[46, 'K'], [114, 'M'], [186, 'K'], [254, 'M']].map(([y, t]) => g('', c(316, y, 16, '#fbfaf5', 2), T(316, y + 7, t, 18, C.dark))), T(270, 290, '', 1)) },
  { word: 'complex', alt: 'a complex number: the point 3 + 2i in the plane, with a real and an imaginary part', art: (() => { const ox = 80; const oy = 230; const u = 50; return g('', bg(), plane(ox, oy, u), marks(`M${ox + 3 * u} ${oy}V${oy - 2 * u}M${ox} ${oy - 2 * u}H${ox + 3 * u}`, C.grey, 2, { 'stroke-dasharray': '6 6' }), c(ox + 3 * u, oy - 2 * u, 8, RED, 2), T(ox + 3 * u + 50, oy - 2 * u - 14, '3 + 2i', 24, RED, true)); })() },
  { word: 'imaginair', alt: 'imaginary: on the board, i squared is minus one', art: g('', board(), T(200, 180, 'i² = –1', 72, YEL, true)) },
  { word: 'reëel', alt: 'real numbers: on a number line you find −2, 0, ½, √2 and π', art: g('', bg(), arrow(20, 170, 384, 170, C.dark, 2.6),
    ...[[-2, '–2'], [0, '0'], [0.5, '½'], [Math.SQRT2, '√2'], [Math.PI, 'π']].map(([v, t]) => { const x = 140 + v * 60; return g('', c(fmt(x), 170, 6, BLUE, 1.6), T(fmt(x), 210, t, 22, C.dark, false)); }),
    ...[-2, -1, 0, 1, 2, 3, 4].map((v) => marks(`M${140 + v * 60} 162V178`, C.dark, 2))) },
  { word: 'modulus', alt: 'the modulus: the distance from 0 to the point 3 + 4i is 5, found with Pythagoras', art: (() => { const ox = 80; const oy = 250; const u = 46; const px = ox + 3 * u; const py = oy - 4 * u; return g('', bg(), plane(ox, oy, u),
    p(`M${ox} ${oy}L${px} ${py}`, 'none', 4, { stroke: RED }), marks(`M${px} ${oy}V${py}`, C.grey, 2, { 'stroke-dasharray': '6 6' }), r(px - 12, oy - 12, 12, 12, 'none', 1.6, { stroke: C.grey }), c(px, py, 7, RED, 2),
    T(ox + 1.5 * u - 26, oy - 2 * u - 14, '5', 26, RED), T(px + 70, py + 6, '|z| = 5', 24, RED, true)); })() },
  { word: 'eenheidscirkel', alt: 'the unit circle: radius 1; a point at angle θ has coordinates cos θ and sin θ', art: (() => { const ox = 180; const oy = 160; const R = 110; const a = (40 * Math.PI) / 180; const px = ox + R * Math.cos(a); const py = oy - R * Math.sin(a);
    return g('', bg(), arrow(40, oy, 340, oy, C.dark, 2.2), arrow(ox, 290, ox, 20, C.dark, 2.2), c(ox, oy, R, 'none', 3, { stroke: BLUE }),
      p(`M${ox} ${oy}L${fmt(px)} ${fmt(py)}`, 'none', 3, { stroke: RED }), marks(`M${fmt(px)} ${fmt(py)}V${oy}`, C.grey, 2, { 'stroke-dasharray': '6 6' }), c(fmt(px), fmt(py), 6, RED, 1.6),
      p(`M${ox + 30} ${oy}A30 30 0 0 0 ${fmt(ox + 30 * Math.cos(a))} ${fmt(oy - 30 * Math.sin(a))}`, 'none', 2, { stroke: C.dark }), T(ox + 44, oy - 10, 'θ', 18, C.dark, true),
      T(fmt((ox + px) / 2 - 14), fmt((oy + py) / 2 - 8), '1', 20, RED), T(fmt(px + 10), fmt(py - 14), '(cos θ, sin θ)', 16, RED, true, 'start'), T(ox + R + 6, oy + 22, '1', 16, C.grey)); })() },
];
