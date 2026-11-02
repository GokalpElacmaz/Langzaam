import { C, p, c, e, r, g, at, marks, bust } from './lib.mjs';
import { arrow } from './kit.mjs';

const T = (x, y, text, size = 24, fill = C.dark, italic = false, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" ${italic ? 'font-style="italic" ' : ''}fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const CH = '#f1efe6';
const YEL = '#f0cf6a';
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const board = () => g('', r(0, 0, 400, 300, '#2f4a3c', 0, { stroke: 'none' }), r(0, 280, 400, 20, C.brown2, 0, { stroke: 'none' }));
const A = '#7fb0c8';
const B = '#e8b23a';
/** Two overlapping sets; mode picks what is shaded: 'none', 'both' (intersection) or 'all' (union). */
const venn = (mode) => {
  const L = [150, 150]; const R = [250, 150]; const rad = 90;
  const lens = 'M200 76.4A90 90 0 0 1 200 223.6A90 90 0 0 1 200 76.4Z';
  return g('', r(30, 40, 340, 220, 'none', 2, { stroke: C.grey, rx: 8 }),
    mode === 'all' ? g('', c(...L, rad, '#e9a46a', 0, { stroke: 'none' }), c(...R, rad, '#e9a46a', 0, { stroke: 'none' })) : '',
    mode === 'both' ? p(lens, '#e9a46a', 0, { stroke: 'none' }) : '',
    c(...L, rad, 'none', 3, { stroke: '#3f77b8' }), c(...R, rad, 'none', 3, { stroke: '#a8302a' }),
    T(70, 76, 'A', 28, '#3f77b8', true), T(330, 76, 'B', 28, '#a8302a', true));
};
/** A number line from x 40 to 360 for values lo..hi. */
const line = (y, lo, hi, ticks) => {
  const X = (v) => 40 + ((v - lo) / (hi - lo)) * 320;
  return { X, art: g('', arrow(30, y, 372, y, C.dark, 2.6), ...ticks.map((v) => g('', marks(`M${X(v)} ${y - 8}V${y + 8}`, C.dark, 2.4), T(X(v), y + 32, String(v), 20, C.dark)))) };
};
const swan = (x, y, s = 1, body = '#f8f8f4', beak = '#e8892f') => at(x, y, s,
  e(6, 0, 34, 15, body, 2), p('M18 -10Q34 -20 22 -20', 'none', 0, { stroke: 'none' }),
  p('M-20 -4Q-30 -26 -22 -44Q-16 -54 -8 -50', 'none', 7, { stroke: C.dark }), p('M-20 -4Q-30 -26 -22 -44Q-16 -54 -8 -50', 'none', 4.4, { stroke: body }),
  c(-12, -50, 7, body, 2), p('M-17 -53L-31 -48L-18 -45Z', beak, 1.4), c(-11, -52, 1.6, body === '#f8f8f4' ? C.dark : '#d0d0d0', 0),
  p('M20 -6Q40 -16 42 -2', 'none', 2, { stroke: body === '#f8f8f4' ? '#c8c8c0' : '#555' }));
const domino = (x, y, rot, label) => g(`rotate(${rot} ${x + 14} ${y})`, r(x, y - 64, 14, 64, '#f6f4ee', 2.2, { rx: 2 }), marks(`M${x + 2} ${y - 32}H${x + 12}`, C.dark, 1.4), c(x + 7, y - 48, 2.2, C.dark, 0), c(x + 7, y - 16, 2.2, C.dark, 0)) + (label ? T(x + 7, y + 26, label, 18, C.dark) : '');
const ball = (x, y, n, fill) => g('', c(x, y, 17, fill, 2), c(x, y, 9, '#fbfaf5', 0, { stroke: 'none' }), T(x, y + 5, String(n), 12, C.dark));
const cloud = (x, y, s = 1) => at(x, y, s, p('M-50 10Q-62 -10 -40 -18Q-36 -42 -10 -38Q6 -56 28 -40Q52 -44 54 -20Q70 -8 56 10Z', '#c8ced6', 2.2));

export default [
  { word: 'logica', alt: 'logic: a truth table for “p and q” on a board — only when p and q are both 1 is “p and q” also 1', art: g('', board(),
    marks('M70 96H330M150 50V250M230 50V250', CH, 2.4),
    T(110, 84, 'p', 28, YEL, true), T(190, 84, 'q', 28, YEL, true), T(282, 84, 'p ∧ q', 26, YEL, true),
    ...[[1, 1, 1], [1, 0, 0], [0, 1, 0], [0, 0, 0]].map((row, j) => g('', ...row.map((v, i) => T([110, 190, 282][i], 136 + j * 40, String(v), 26, i === 2 && v === 1 ? '#9fe08a' : CH))))) },
  { word: 'axioma', alt: 'an axiom: through two points A and B goes exactly one straight line', art: g('', bg(), marks('M20 236L380 64', '#3f77b8', 3.4), c(110, 193, 8, C.dark, 0), c(290, 107, 8, C.dark, 0), T(104, 230, 'A', 26, C.dark, true), T(296, 92, 'B', 26, C.dark, true)) },
  { word: 'aanname', alt: 'an assumption: a board that starts with “Stel: n is even” — suppose that n is even', art: g('', board(), T(40, 100, 'Stel:', 34, YEL, false, 'start'), T(150, 100, 'n is even', 34, CH, false, 'start'), marks('M40 150H300M40 196H250M40 242H200', '#7f9a8c', 3, { 'stroke-dasharray': '10 8' })) },
  { word: 'bewering', alt: 'a claim: a man says “Every prime number is odd”', art: g('', bg(), at(100, 296, 0.9, bust({ shirt: C.blue2, mouth: 'open' })), p('M170 40H384V156H220L190 190L198 156H170Z', '#fbfaf5', 2.4), T(277, 88, 'Elk priemgetal', 20, C.dark), T(277, 120, 'is oneven.', 20, C.dark)) },
  { word: 'redenering', alt: 'reasoning: from a = b and b = c follows a = c, step by step with arrows', art: g('', board(),
    ...[['a = b', 20], ['b = c', 152], ['a = c', 284]].map(([t, x], i) => g('', r(x, 110, 96, 64, 'none', 2.4, { stroke: i === 2 ? YEL : CH, rx: 8 }), T(x + 48, 152, t, 26, i === 2 ? YEL : CH, true))),
    arrow(120, 142, 148, 142, CH, 3), arrow(252, 142, 280, 142, CH, 3)) },
  { word: 'aantonen', alt: 'proving something: a worked proof on the board that (a + b)² equals a² + 2ab + b², ending with a square to say it is done', art: g('', board(),
    T(40, 76, '(a + b)²', 30, CH, true, 'start'), T(40, 136, '= (a + b)(a + b)', 30, CH, true, 'start'), T(40, 196, '= a² + 2ab + b²', 30, CH, true, 'start'), r(330, 172, 26, 26, 'none', 3, { stroke: YEL })) },
  { word: 'afleiden', alt: 'deriving: from the formula F = m · a you derive a = F / m', art: g('', bg(), r(110, 40, 180, 70, '#fbfaf5', 2.4, { rx: 10 }), T(200, 88, 'F = m · a', 34, C.dark, true), arrow(200, 120, 200, 180, '#a8302a', 4), r(110, 190, 180, 70, '#fbfaf5', 2.4, { rx: 10 }), T(200, 238, 'a = F / m', 34, '#a8302a', true)) },
  { word: 'tegenvoorbeeld', alt: 'a counterexample: among white swans there is one black swan, so “all swans are white” is not true', art: g('', r(0, 0, 400, 300, '#e3ecdf', 0, { stroke: 'none' }), r(0, 170, 400, 130, '#9fc3e0', 0, { stroke: 'none' }), swan(70, 196, 1), swan(160, 226, 1), swan(250, 196, 1), swan(340, 236, 1, '#2f2f34', '#d0402a')) },
  { word: 'tegenspraak', alt: 'a contradiction: no number is both bigger than 3 and smaller than 2 — the two parts of the number line do not overlap', art: (() => { const L = line(170, 0, 5, [0, 1, 2, 3, 4, 5]); return g('', bg(), L.art,
    marks(`M${L.X(3)} 130H372`, '#3f77b8', 6), c(L.X(3), 130, 7, PAPER, 3, { stroke: '#3f77b8' }), T(L.X(4), 116, 'x &gt; 3', 22, '#3f77b8', true),
    marks(`M${L.X(2)} 100H30`, '#a8302a', 6), c(L.X(2), 100, 7, PAPER, 3, { stroke: '#a8302a' }), T(L.X(1), 86, 'x &lt; 2', 22, '#a8302a', true),
    marks('M180 236L220 276M220 236L180 276', '#a8302a', 6)); })() },
  { word: 'implicatie', alt: 'an implication: if it rains, then the street gets wet', art: g('', bg(), cloud(90, 90, 1), ...[60, 80, 100, 120].map((x, i) => marks(`M${x} ${118 + (i % 2) * 8}l-6 18M${x + 6} ${150 + (i % 2) * 8}l-6 18`, '#3f77b8', 2.6)), T(196, 160, '⇒', 56, C.dark), p('M244 300L322 120H346L396 300Z', '#7d828a', 2), marks('M334 132V150M334 172V196M334 222V256M334 282V300', '#e8e4d8', 3), e(300, 270, 26, 7, '#9fc3e0', 1.6), e(362, 236, 18, 5, '#9fc3e0', 1.4), e(326, 180, 10, 3, '#9fc3e0', 1.2), e(356, 286, 12, 4, '#9fc3e0', 1.2)) },
  { word: 'equivalent', alt: 'equivalent: 2x = 6 holds exactly when x = 3, shown with a double arrow', art: g('', board(), T(100, 166, '2x = 6', 40, CH, true), T(200, 166, '⇔', 50, YEL), T(304, 166, 'x = 3', 40, CH, true)) },
  { word: 'inductie', alt: 'induction as a row of dominoes: the first one falls, and each falling domino knocks over the next, so they all fall', art: g('', bg(), r(0, 230, 400, 70, '#e3dccd', 0, { stroke: 'none' }),
    domino(30, 230, 24, '1'), ...[1, 2, 3, 4, 5, 6].map((i) => domino(30 + i * 46, 230, 0, String(i + 1))), T(368, 256, '…', 22, C.dark), arrow(14, 150, 40, 168, '#a8302a', 3)) },
  { word: 'willekeurig', alt: 'random: one numbered ball is taken without looking from a glass bowl full of numbered balls', art: g('', bg(),
    p('M110 130Q90 200 130 250Q200 290 270 250Q310 200 290 130Z', '#e6f0f4', 2.4), e(200, 130, 90, 14, '#f4f8fa', 2.4),
    ...[[150, 230, 3, A], [190, 238, 7, B], [230, 232, 12, '#c9708a'], [270, 220, 5, A], [130, 200, 9, B], [170, 202, 1, '#c9708a'], [210, 200, 4, A], [250, 192, 15, B], [160, 168, 8, A], [235, 162, 11, '#c9708a']].map(([x, y, n, f]) => ball(x, y, n, f)),
    ball(200, 60, '?', B), marks('M184 86l-6 12M200 90v12M216 86l6 12', C.grey, 2)) },
  { word: 'verzameling', alt: 'a set: the even numbers 2, 4, 6 and 8 inside one closed line, also written as {2, 4, 6, 8}', art: g('', bg(), e(200, 120, 150, 80, '#eaf2f6', 3, { stroke: '#3f77b8' }), ...[[120, 110, 2], [180, 150, 4], [230, 96, 6], [290, 136, 8]].map(([x, y, n]) => g('', c(x - 14, y - 8, 4, C.dark, 0), T(x + 6, y, String(n), 30, C.dark))), T(200, 262, '{2, 4, 6, 8}', 32, '#3f77b8')) },
  { word: 'deelverzameling', alt: 'a subset: the set A lies completely inside the set B', art: g('', bg(), e(200, 150, 170, 120, '#f6ebcf', 3, { stroke: '#a8302a' }), e(176, 160, 80, 56, '#dcebf3', 3, { stroke: '#3f77b8' }), T(176, 170, 'A', 34, '#3f77b8', true), T(330, 90, 'B', 34, '#a8302a', true)) },
  { word: 'doorsnede', alt: 'the intersection of A and B: only the part where the two circles overlap is coloured', art: g('', bg(), venn('both')) },
  { word: 'unie', alt: 'the union of A and B: everything inside either circle is coloured', art: g('', bg(), venn('all')) },
  { word: 'domein', alt: 'the domain of the square root: the graph of y = √x only exists for x zero and bigger, marked on the x-axis', art: (() => {
    const O = [140, 230]; const k = 40; const pts = Array.from({ length: 41 }, (_, i) => { const x = (i / 40) * 5.5; return `${i ? 'L' : 'M'}${(O[0] + x * k).toFixed(1)} ${(O[1] - Math.sqrt(x) * k).toFixed(1)}`; }).join('');
    return g('', bg(), arrow(20, O[1], 384, O[1], C.dark, 2.4), arrow(O[0], 280, O[0], 30, C.dark, 2.4), marks(`M${O[0]} ${O[1]}H376`, '#d9572f', 8, { 'stroke-linecap': 'round', opacity: '.75' }), p(pts, 'none', 4, { stroke: '#3f77b8' }), c(O[0], O[1], 6, '#d9572f', 0), T(300, 110, 'y = √x', 26, '#3f77b8', true), T(372, 260, 'x', 22, C.dark, true), T(O[0], 262, '0', 20, C.dark)); })() },
  { word: 'ongelijkheid', alt: 'an inequality: x > 2 on a number line, an open circle at 2 and everything to the right of it', art: (() => { const L = line(200, -1, 5, [-1, 0, 1, 2, 3, 4, 5]); return g('', bg(), L.art, marks(`M${L.X(2)} 160H366`, '#3f77b8', 6), arrow(340, 160, 374, 160, '#3f77b8', 6), c(L.X(2), 160, 8, PAPER, 3.4, { stroke: '#3f77b8' }), T(200, 100, 'x &gt; 2', 40, '#3f77b8', true)); })() },
  { word: 'irrationaal', alt: 'an irrational number: the diagonal of a square with sides 1 is √2 = 1,41421356…, whose digits never end or repeat', art: g('', bg(), r(60, 60, 140, 140, '#eaf2f6', 2.6), marks('M60 200L200 60', '#a8302a', 4), T(130, 224, '1', 22, C.dark, true), T(44, 138, '1', 22, C.dark, true), T(150, 150, '√2', 24, '#a8302a', true), T(300, 140, '√2 =', 28, '#a8302a', true), T(300, 180, '1,41421356…', 26, C.dark)) },
];
