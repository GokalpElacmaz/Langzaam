import { C, p, c, e, r, g, at, marks, bust, limb } from './lib.mjs';
import { arrow, bubble } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const SHEET = '#fbfaf5';
const RED = '#c8302a';
const GREEN = '#4f8a3a';
const fmt = (n) => n.toFixed(1);
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const desk = () => r(0, 230, 400, 70, '#c99a5c', 0, { stroke: 'none' });
/** A sheet of paper with ruled lines, top-left at (x, y). */
const sheet = (x, y, w = 160, h = 200, lines = 6, rot = 0) => g(rot ? `rotate(${rot} ${x + w / 2} ${y + h / 2})` : '', r(x, y, w, h, SHEET, 2.4), ...Array.from({ length: lines }, (_, i) => marks(`M${x + 16} ${y + 40 + i * ((h - 60) / Math.max(lines - 1, 1))}H${x + w - 16}`, '#c9c9bd', 2)));
const tick = (x, y, s = 1, color = GREEN) => at(x, y, s, marks('M-12 0L-4 10 14 -12', color, 5));
const cross = (x, y, s = 1, color = RED) => at(x, y, s, marks('M-10 -10L10 10M10 -10L-10 10', color, 5));
const score = (x, y, text, color = RED, rad = 36) => g('', c(x, y, rad, 'none', 3.4, { stroke: color }), T(x, y + 8, text, 22, color));
const card = (x, y, front, rot = 0) => g(`rotate(${rot} ${x + 50} ${y + 32})`, r(x, y, 100, 64, '#f6f0d8', 2), T(x + 50, y + 40, front, 18));

export default [
  { word: 'oefentoets', alt: 'a practice test marked “oefening”, with some answers already ticked', art: g('', bg(), desk(), sheet(120, 40, 160, 200, 6), T(200, 66, 'OEFENING', 18, '#3f77b8'), tick(256, 92), tick(256, 120), cross(256, 148), tick(256, 176)) },
  { word: 'herhalingsoefening', alt: 'revision exercises: a page of numbered exercises at the end of the book, with a circular arrow for “again”', art: g('', bg(), desk(),
    r(70, 40, 260, 190, SHEET, 2.4), marks('M200 40V230', '#c9c9bd', 2), ...[0, 1, 2, 3].map((i) => g('', T(92, 82 + i * 38, `${i + 1}.`, 16, C.dark, 'start'), marks(`M114 ${78 + i * 38}H186`, '#c9c9bd', 2))),
    p('M290 110A34 34 0 1 1 256 76', 'none', 4, { stroke: '#3f77b8' }), arrow(250, 80, 262, 76, '#3f77b8', 4)) },
  { word: 'instuderen', alt: 'studying hard: a student at a desk with books, notes and a lamp late in the evening', art: g('', bg('#2f3746'), r(0, 230, 400, 70, '#8a6a4a', 0, { stroke: 'none' }),
    p('M310 230V120L290 100H350L330 120V230', 'none', 4, { stroke: '#7a8088' }), p('M276 100H364L344 70H296Z', '#e8c040', 2), p('M240 230L290 110H350L400 230Z', '#f6e6a0', 0, { stroke: 'none', opacity: '.25' }),
    at(160, 260, 0.9, bust({ shirt: '#5f8fc8', eyes: 'down', brows: 'stern', mouth: 'flat' })), r(60, 216, 70, 14, '#c9604a', 1.6), r(64, 204, 62, 12, '#3f77b8', 1.6), r(180, 214, 90, 16, SHEET, 1.6)) },
  { word: 'memoriseren', alt: 'memorising: a pile of flashcards with formulas, and a student repeating them in her head', art: g('', bg(), desk(),
    card(40, 150, 'E = mc²', -8), card(60, 120, 'F = m · a', 4), card(80, 90, 'v = s / t', -3),
    at(300, 260, 0.85, bust({ style: 'long', hair: '#3a2a20', shirt: '#c9708a', eyes: 'closed', mouth: 'small' })), bubble(210, 20, 170, 54, '#fbfaf5', 1), T(295, 54, 'F = m · a …', 18)) },
  { word: 'studiemethode', alt: 'a study method: a plan with steps — read, make a summary, practise, test yourself', art: g('', bg(),
    ...[['1', 'lezen', 60], ['2', 'samenvatten', 120], ['3', 'oefenen', 180], ['4', 'toets', 240]].map(([n, t, y]) => g('', c(80, y, 18, '#3f77b8', 2), T(80, y + 7, n, 18, SHEET), T(116, y + 7, t, 20, C.dark, 'start'), tick(320, y, 0.9))),
    marks('M80 78V102M80 138V162M80 198V222', '#3f77b8', 3)) },
  { word: 'spieken', alt: 'cheating: during a test a pupil looks sideways at his neighbour’s paper', art: g('', bg(), desk(),
    at(110, 240, 0.8, bust({ shirt: '#e8b23a', eyes: 'side', brows: 'raised', mouth: 'small' })), at(300, 240, 0.8, bust({ style: 'long', hair: '#8a5a3a', shirt: '#7c947e', eyes: 'down', mouth: 'flat' })),
    g('rotate(-6 120 250)', r(80, 236, 80, 40, SHEET, 1.6)), g('rotate(6 290 250)', r(250, 236, 80, 40, SHEET, 1.6)), p('M128 140Q200 150 270 236', 'none', 2, { stroke: RED, 'stroke-dasharray': '5 6' }), arrow(262, 226, 272, 240, RED, 2)) },
  { word: 'spiekbriefje', alt: 'a crib note: a tiny piece of paper full of very small writing, hidden in an open hand', art: g('', bg(),
    r(150, 230, 100, 70, '#5f8fc8', 2.4),
    p('M140 240Q130 180 140 130Q142 116 154 118Q164 120 164 134V170V100Q164 86 176 86Q188 86 188 100V166V90Q188 76 200 76Q212 76 212 90V166V100Q212 88 224 88Q236 88 236 102V180L254 146Q262 132 274 138Q284 146 278 160L256 220Q248 244 226 250H170Q146 252 140 240Z', '#dfa98b', 2.6),
    marks('M164 170V196M188 166V196M212 166V196', '#c98a6a', 1.6),
    g('rotate(-10 196 206)', r(166, 186, 62, 42, SHEET, 2), ...Array.from({ length: 6 }, (_, k) => marks(`M172 ${194 + k * 5.5}H${220 - (k % 3) * 8}`, '#3a3f46', 1)))) },
  { word: 'strikvraag', alt: 'a trick question: “What is heavier: one kilo of iron or one kilo of feathers?” — they weigh the same', art: g('', bg(),
    r(30, 40, 340, 90, SHEET, 2.4), T(200, 76, 'Wat is zwaarder: 1 kg ijzer', 18), T(200, 104, 'of 1 kg veren?', 18),
    r(70, 200, 60, 36, '#8a8f96', 2), T(100, 224, '1 kg', 14, SHEET), e(290, 214, 40, 22, SHEET, 2), ...[[270, 206], [292, 220], [308, 204]].map(([x, y]) => marks(`M${x - 12} ${y}Q${x} ${y - 8} ${x + 12} ${y}`, '#9a9d92', 1.6)), T(290, 220, '1 kg', 14),
    T(200, 226, '=', 34, GREEN)) },
  { word: 'bonusvraag', alt: 'a bonus question at the bottom of a test, marked with a star and worth two extra points', art: g('', bg(), desk(), sheet(110, 30, 180, 200, 4),
    p('M150 186L158 170L176 168L163 156L167 138L150 147L133 138L137 156L124 168L142 170Z', '#e8c040', 2), T(250, 168, '+2', 22, GREEN), T(200, 212, 'BONUS', 15, '#c9a020')) },
  { word: 'verbetersleutel', alt: 'an answer key: a sheet with the correct answers that the teacher uses to mark the tests', art: g('', bg(), desk(), sheet(50, 40, 140, 190, 0), T(120, 66, 'SLEUTEL', 15, '#3f77b8'),
    ...['a', 'c', 'b', 'd', 'a'].map((l, i) => g('', T(74, 100 + i * 28, `${i + 1}.`, 16, C.dark, 'start'), T(130, 100 + i * 28, l, 18, GREEN))),
    g('', c(300, 120, 26, 'none', 7, { stroke: '#c9a020' }), r(296, 144, 8, 70, '#c9a020', 1.6), r(304, 180, 16, 8, '#c9a020', 1.6), r(304, 196, 12, 8, '#c9a020', 1.6))) },
  { word: 'puntentabel', alt: 'a points table: each question with the number of points it is worth, and the total out of twenty', art: g('', bg(), r(80, 30, 240, 240, SHEET, 2.4),
    ...[['vraag', 'punten'], ['1', '4'], ['2', '6'], ['3', '5'], ['4', '5']].map(([a, b], i) => g('', T(140, 70 + i * 38, a, 18, i ? C.dark : '#3f77b8'), T(260, 70 + i * 38, b, 18, i ? C.dark : '#3f77b8'), marks(`M90 ${80 + i * 38}H310`, '#c9c9bd', 1.6))),
    marks('M200 44V236', '#c9c9bd', 1.6), T(200, 258, 'totaal: 20', 18, RED)) },
  { word: 'beoordelen', alt: 'marking: a teacher with a red pen marks a test and writes the score', art: g('', bg(), desk(), sheet(170, 30, 170, 200, 6), T(255, 64, '15/20', 22, RED), tick(316, 100), cross(316, 132), tick(316, 164),
    at(80, 300, 0.85, bust({ style: 'bun', hair: '#5a3a28', shirt: '#7c947e', glasses: true, eyes: 'down', mouth: 'flat' })), limb('M116 266Q150 250 180 226', 11, '#7c947e'), e(186, 222, 11, 9, '#dfa98b', 2), p('M188 218L214 186', 'none', 5, { stroke: RED })) },
  { word: 'feedback', alt: 'feedback: notes written in the margin of a pupil’s work — what is good, and how to do better', art: g('', bg(), sheet(40, 40, 200, 220, 8),
    p('M250 70H380V120H250L240 96Z', '#e8f4dc', 2), T(314, 102, 'Goed!', 18, GREEN), p('M250 160H390V230H250L240 190Z', '#fbe6dc', 2), T(320, 190, 'Toon je', 16, RED), T(320, 214, 'berekening.', 16, RED)) },
  { word: 'voldoende', alt: 'a pass mark: a test marked twelve out of twenty, with a green tick', art: g('', bg(), desk(), sheet(120, 40, 160, 190, 5), score(200, 190, '12/20', GREEN, 0), marks('M150 186H250', GREEN, 0), tick(310, 80, 1.6)) },
  { word: 'onvoldoende', alt: 'a fail mark: a test marked eight out of twenty, in red', art: g('', bg(), desk(), sheet(120, 40, 160, 190, 5), score(200, 190, '8/20', RED, 0), cross(310, 80, 1.6)) },
  { word: 'gebuisd', alt: 'failed: a sad pupil looks at a report with a red fail mark for maths', art: g('', bg(), desk(), at(110, 270, 0.95, bust({ shirt: '#5f8fc8', eyes: 'down', brows: 'sad', mouth: 'frown' })),
    g('rotate(6 270 160)', r(200, 60, 150, 190, SHEET, 2.4), T(240, 100, 'wiskunde', 15, C.dark, 'start'), T(330, 100, '8', 20, RED), marks('M216 116H334', '#c9c9bd', 1.6), T(240, 136, 'Frans', 15, C.dark, 'start'), T(330, 136, '14', 18, C.dark))) },
  { word: 'herkansing', alt: 'a resit: a calendar for August with one day circled for the second exam', art: g('', bg(), r(70, 30, 260, 240, SHEET, 2.4), r(70, 30, 260, 44, '#c8302a', 2.4), T(200, 60, 'AUGUSTUS', 20, SHEET),
    ...Array.from({ length: 28 }, (_, i) => T(98 + (i % 7) * 34, 104 + Math.floor(i / 7) * 40, String(i + 1), 15, C.dark)), c(200, 178, 17, 'none', 3, { stroke: RED })) },
  { word: 'rapportcijfer', alt: 'report marks: a school report with a mark for each subject', art: g('', bg(), r(80, 20, 240, 260, SHEET, 2.4), T(200, 52, 'RAPPORT', 20, '#3f77b8'), marks('M100 64H300', '#3f77b8', 2),
    ...[['Nederlands', '16'], ['wiskunde', '15'], ['natuurkunde', '17'], ['Frans', '12'], ['sport', '18']].map(([vak, cijfer], i) => g('', T(110, 100 + i * 36, vak, 16, C.dark, 'start'), T(286, 100 + i * 36, cijfer, 18, C.dark, 'end'), marks(`M100 ${110 + i * 36}H300`, '#e3e3dc', 1.4)))) },
  { word: 'slaagpercentage', alt: 'a pass rate: a pie chart where three quarters of the pupils passed and one quarter failed', art: g('', bg(),
    p('M200 150L200 50A100 100 0 1 1 100 150Z', '#7cb86a', 2.4), p('M200 150L100 150A100 100 0 0 1 200 50Z', '#e88a7a', 2.4), T(240, 190, '75 %', 28, SHEET), T(160, 120, '25 %', 18, SHEET), tick(340, 230, 1.2), T(372, 238, '', 1)) },
  { word: 'studiekeuze', alt: 'choosing what to study: a student stands at a sign with different directions — maths, medicine, languages', art: g('', bg('#e3ecdf'), r(0, 240, 400, 60, '#a9c98a', 0, { stroke: 'none' }),
    marks('M240 250V60', '#7a5a3a', 6), p('M246 70H360L376 84L360 98H246Z', '#f6f0e0', 2), T(306, 90, 'wiskunde', 14), p('M234 110H120L104 124L120 138H234Z', '#f6f0e0', 2), T(172, 130, 'geneeskunde', 14), p('M246 150H350L366 164L350 178H246Z', '#f6f0e0', 2), T(300, 170, 'talen', 14),
    at(110, 300, 0.8, bust({ style: 'long', hair: '#8a5a3a', shirt: '#c9708a', eyes: 'side', brows: 'raised', mouth: 'small' })), T(60, 60, '?', 40, '#3f77b8')) },
];
