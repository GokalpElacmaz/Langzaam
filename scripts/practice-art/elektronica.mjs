import { C, p, c, e, r, g, marks } from './lib.mjs';
import { arrow } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, anchor = 'middle', italic = false) => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" ${italic ? 'font-style="italic" ' : ''}fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const INK = '#2f3a40';
const STEEL = '#a9b2bb';
const COPPER = '#c98a4a';
const PCB = '#3f7a4a';
const fmt = (n) => n.toFixed(1);
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
const W = (d) => marks(d, INK, 3);
/** A cell drawn on a vertical wire at (x, y): long thin plate (+) and short thick plate (−). */
const cellV = (x, y, plusTop = true) => {
  const [pY, mY] = plusTop ? [y - 7, y + 7] : [y + 7, y - 7];
  return g('', marks(`M${x - 22} ${pY}H${x + 22}`, INK, 3), marks(`M${x - 11} ${mY}H${x + 11}`, INK, 7), T(x - 34, pY + 6, '+', 18, '#c8302a'), T(x - 34, mY + 6, '–', 18, INK));
};
const lamp = (x, y, glow = false) => g('', glow ? c(x, y, 26, '#f6e08a', 0, { stroke: 'none', opacity: '.7' }) : '', c(x, y, 16, PAPER, 3, { stroke: INK }), marks(`M${x - 11} ${y - 11}L${x + 11} ${y + 11}M${x + 11} ${y - 11}L${x - 11} ${y + 11}`, INK, 2.4));
const resistor = (x, y) => r(x - 24, y - 9, 48, 18, PAPER, 3, { stroke: INK });
const ledSym = (x, y, lit) => g('', lit ? c(x, y, 26, '#f6e08a', 0, { stroke: 'none', opacity: '.8' }) : '', p(`M${x - 12} ${y - 14}L${x + 12} ${y}L${x - 12} ${y + 14}Z`, lit ? '#e8b23a' : '#c9c9bd', 2.4, { stroke: INK }), marks(`M${x + 12} ${y - 14}V${y + 14}`, INK, 3),
  lit ? g('', arrow(x + 4, y - 18, x + 16, y - 34, '#d9962a', 2), arrow(x + 14, y - 14, x + 26, y - 30, '#d9962a', 2)) : '');
const meter = (x, y, letter) => g('', c(x, y, 17, PAPER, 3, { stroke: INK }), T(x, y + 7, letter, 18, INK));
/** A rectangular loop with a cell on the left side; gaps are left for the parts listed in `top` (x values) and `right` (y values). */
const loop = (x0, x1, y0, y1, top = [], right = [], gap = 18) => {
  const ym = (y0 + y1) / 2; const segs = [];
  segs.push(`M${x0} ${ym - 7}V${y0}`);
  let x = x0; for (const t of [...top].sort((a, b) => a - b)) { segs.push(`M${x} ${y0}H${t - gap}`); x = t + gap; } segs.push(`M${x} ${y0}H${x1}`);
  let y = y0; for (const t of [...right].sort((a, b) => a - b)) { segs.push(`M${x1} ${y}V${t - gap}`); y = t + gap; } segs.push(`M${x1} ${y}V${y1}`);
  segs.push(`M${x1} ${y1}H${x0}V${ym + 7}`);
  return W(segs.join(''));
};
const sine = (x0, x1, y, amp, period) => p(Array.from({ length: 81 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / 80; return `${i ? 'L' : 'M'}${fmt(x)} ${fmt(y - amp * Math.sin(((x - x0) / period) * 2 * Math.PI))}`; }).join(''), 'none', 3.4, { stroke: '#3f77b8' });
const resistorPart = (x, y, rot = 0) => g(`rotate(${rot} ${x} ${y})`, marks(`M${x - 30} ${y}H${x + 30}`, STEEL, 2), r(x - 16, y - 6, 32, 12, '#e3cf9e', 1.6, { rx: 5 }), ...[-8, -2, 4].map((dx, i) => r(x + dx, y - 6, 3, 12, ['#8a4a2a', '#2f2f34', '#d9572f'][i], 0, { stroke: 'none' })));
const aa = (hl) => g('', r(100, 120, 200, 60, '#3a3f46', 2.4, { rx: 6 }), r(250, 120, 50, 60, COPPER, 2.4, { rx: 4 }), r(300, 138, 12, 24, STEEL, 2, { rx: 3 }), r(92, 126, 10, 48, STEEL, 2, { rx: 2 }),
  marks('M266 150H284M275 141V159', PAPER, 3.4), marks('M118 150H136', PAPER, 3.4),
  hl === '+' ? g('', marks('M312 150Q352 150 360 210', '#c8302a', 6), c(306, 150, 26, 'none', 4, { stroke: '#c8302a' }), arrow(330, 70, 312, 116, '#c8302a', 3.4)) : '',
  hl === '-' ? g('', marks('M92 150Q52 150 44 210', '#2f2f34', 6), c(96, 150, 30, 'none', 4, { stroke: '#2f2f34' }), arrow(70, 70, 90, 112, '#2f2f34', 3.4)) : '');
const fuse = (y, blown) => g('', r(110, y - 20, 180, 40, '#dcebf3', 2.4, { rx: 6, opacity: '.95' }), r(90, y - 22, 34, 44, STEEL, 2.4, { rx: 4 }), r(276, y - 22, 34, 44, STEEL, 2.4, { rx: 4 }),
  blown ? g('', e(200, y, 34, 14, '#5a5048', 0, { stroke: 'none', opacity: '.45' }), marks(`M124 ${y}H188M212 ${y}H276`, '#7a6a5a', 2), c(188, y, 2.4, '#7a6a5a', 0), c(212, y, 2.4, '#7a6a5a', 0)) : marks(`M124 ${y}H276`, '#7a6a5a', 2));

export default [
  { word: 'schakeling', alt: 'a circuit diagram: a battery, a resistor and a lamp in one closed loop', art: g('', bg(), loop(80, 320, 80, 230, [200], [155]), cellV(80, 155), resistor(200, 80), lamp(320, 155, true)) },
  { word: 'printplaat', alt: 'a green circuit board with copper lines, resistors, a chip and other small parts', art: g('', bg(),
    r(40, 50, 320, 200, PCB, 2.6, { rx: 8 }), ...[[56, 66], [344, 66], [56, 234], [344, 234]].map(([x, y]) => c(x, y, 6, PAPER, 1.6)),
    marks('M90 100H170V160H240M90 200H150V180M260 100V140H320M300 200H220V230', '#d9b06a', 3), ...[[90, 100], [170, 100], [240, 160], [90, 200], [150, 180], [260, 100], [320, 140], [300, 200], [220, 230]].map(([x, y]) => c(x, y, 5, '#e8c88a', 1.2)),
    r(170, 96, 70, 40, '#2f2f34', 2), ...Array.from({ length: 6 }, (_, i) => g('', marks(`M${178 + i * 11} 96V88M${178 + i * 11} 136V144`, STEEL, 2.4))),
    resistorPart(120, 150), resistorPart(300, 112, 90), c(300, 180, 16, '#4f6a9a', 2), marks('M290 172L300 180', '#c9d6e8', 3), c(110, 228, 8, '#d9572f', 1.6)) },
  { word: 'solderen', alt: 'soldering: the hot tip of the iron and a silver wire of solder meet at a leg of a part on the circuit board', art: g('', bg(),
    r(0, 210, 400, 90, PCB, 2.4), e(200, 214, 34, 8, '#d9b06a', 2), p('M184 214Q200 190 216 214Z', '#d8dde2', 2), marks('M200 214V150', STEEL, 3), r(186, 112, 28, 38, '#2f5a8a', 2, { rx: 4 }),
    p('M360 40L240 168L230 180L238 168L350 30Z', STEEL, 2.4), p('M360 40L400 0', 'none', 18, { stroke: '#2f3f6a' }),
    p('M40 100Q120 120 170 196', 'none', 4.4, { stroke: '#c8ccd0' }), p('M232 170Q226 150 238 136Q248 120 238 104', 'none', 2, { stroke: '#9a9d92' })) },
  { word: 'soldeerbout', alt: 'a soldering iron with a blue handle and a thin metal tip, resting in the coil of its stand', art: g('', bg(),
    r(200, 220, 160, 26, '#7a8088', 2.4, { rx: 4 }), marks('M236 220V150M300 220V110', '#7a8088', 4),
    p('M90 250L196 172', 'none', 26, { stroke: '#2f3f6a' }), ...[0, 1, 2].map((i) => marks(`M${120 + i * 16} ${236 - i * 12}l-8 -10`, '#5f7fb0', 2)), p('M196 172L322 92', 'none', 10, { stroke: STEEL }), p('M322 92L350 76', 'none', 4, { stroke: '#7a8088' }), ...Array.from({ length: 6 }, (_, i) => { const x = 232 + i * 13; const y = 172 - (x - 196) * 0.635; return e(x, fmt(y), 7, 17, 'none', 2.6, { stroke: '#8a9098', transform: `rotate(-32 ${x} ${fmt(y)})` }); }), p('M90 250Q40 280 10 270', 'none', 4, { stroke: '#2f2f34' })) },
  { word: 'condensator', alt: 'a capacitor: a blue cylinder with two legs, and its symbol of two plates', art: g('', bg(),
    r(110, 70, 100, 150, '#3f6aa8', 2.6, { rx: 10 }), r(110, 70, 26, 150, '#c9d6e8', 0, { stroke: 'none' }), ...[100, 140, 180].map((y) => marks(`M118 ${y}H128`, '#3f6aa8', 3)), e(160, 70, 50, 10, '#c9d6e8', 2), marks('M144 70L176 70M160 62V78', '#7a8088', 2),
    marks('M140 220V256M180 220V282', STEEL, 3), marks('M250 150H296M314 150H360M296 112V188M314 112V188', INK, 4), T(282, 112, '+', 20, '#c8302a')) },
  { word: 'diode', alt: 'a diode with a grey band at one end, and its symbol: the current can only go in the direction of the arrow', art: g('', bg(),
    marks('M40 110H360', STEEL, 3), r(130, 92, 140, 36, '#2f2f34', 2.4, { rx: 8 }), r(236, 92, 16, 36, '#c9c9bd', 0, { stroke: 'none' }),
    W('M80 220H186M214 220H320'), p('M186 202L214 220L186 238Z', INK, 2), marks('M214 200V240', INK, 4), arrow(150, 268, 250, 268, '#c8302a', 3), T(200, 182, 'I', 20, '#c8302a', 'middle', true)) },
  { word: 'led', alt: 'a red LED that gives light; its long leg goes to plus and its short leg to minus', art: g('', bg('#e6e3da'),
    c(200, 110, 70, '#f6c0a0', 0, { stroke: 'none', opacity: '.55' }), p('M168 160V100Q168 64 200 64Q232 64 232 100V160Z', '#e8503a', 2.6), r(160, 160, 80, 12, '#d0402a', 2.4), marks('M232 160V172', PAPER, 4),
    marks('M186 172V286M214 172V246', STEEL, 3.4), T(166, 286, '+', 22, '#c8302a'), T(236, 254, '–', 26, INK)) },
  { word: 'multimeter', alt: 'a multimeter measures a battery: the screen shows 9,00 volt', art: g('', bg(),
    r(110, 40, 120, 230, '#e8b23a', 2.6, { rx: 14 }), r(126, 58, 88, 50, '#bcc8b0', 2.2, { rx: 4 }), T(170, 96, '9,00', 26, '#2f3a40'), T(206, 76, 'V', 12, '#2f3a40'),
    c(170, 166, 32, '#3a3f46', 2.4), marks('M170 166L188 140', PAPER, 4), ...[0, 1, 2, 3, 4, 5].map((i) => { const a = Math.PI * (1.1 + i * 0.16); return c(fmt(170 + Math.cos(a) * 42), fmt(166 + Math.sin(a) * 42), 2.4, '#3a3f46', 0); }),
    c(150, 240, 8, '#c8302a', 2), c(190, 240, 8, '#2f2f34', 2),
    r(290, 160, 70, 100, '#3a3f46', 2.4, { rx: 6 }), T(325, 220, '9 V', 18, PAPER), r(300, 146, 16, 14, STEEL, 2), r(334, 146, 16, 14, STEEL, 2), T(308, 136, '+', 16, '#c8302a'), T(342, 136, '–', 18, INK),
    p('M150 248Q220 300 300 200Q310 170 308 150', 'none', 4, { stroke: '#c8302a' }), p('M190 248Q260 290 330 220Q346 180 342 150', 'none', 4, { stroke: '#2f2f34' })) },
  { word: 'oscilloscoop', alt: 'an oscilloscope: on its screen with a grid you see a voltage that goes up and down as a wave', art: g('', bg(),
    r(30, 50, 340, 200, '#9aa3ac', 2.6, { rx: 10 }), r(50, 70, 210, 160, '#1f2f2a', 2.4),
    ...Array.from({ length: 9 }, (_, i) => marks(`M${50 + i * 26.25} 70V230`, '#3a5a4a', 1)), ...Array.from({ length: 7 }, (_, i) => marks(`M50 ${70 + i * 26.67}H260`, '#3a5a4a', 1)),
    p(Array.from({ length: 81 }, (_, i) => { const x = 50 + (210 * i) / 80; return `${i ? 'L' : 'M'}${fmt(x)} ${fmt(150 - 50 * Math.sin(((x - 50) / 105) * 2 * Math.PI))}`; }).join(''), 'none', 3, { stroke: '#b8f08a' }),
    ...[[300, 100], [340, 100], [300, 150], [340, 150]].map(([x, y]) => g('', c(x, y, 14, '#3a3f46', 2), marks(`M${x} ${y}V${y - 10}`, PAPER, 2.4))), c(300, 206, 7, '#c8302a', 2), c(340, 206, 7, '#2f2f34', 2)) },
  { word: 'aarding', alt: 'earthing: a yellow-green wire connects the metal of a washing machine to the earth symbol', art: g('', bg(),
    r(50, 80, 130, 170, '#f6f6f2', 2.6, { rx: 8 }), r(50, 80, 130, 30, '#e3e3dc', 2), c(115, 175, 46, '#c9d6e8', 3), c(115, 175, 32, '#dcebf3', 2), c(160, 95, 6, '#7a8088', 1.6),
    p('M180 200Q250 200 280 160H320V210', 'none', 8, { stroke: '#4f9a3c' }), p('M180 200Q250 200 280 160H320V210', 'none', 8, { stroke: '#e8c83a', 'stroke-dasharray': '10 10' }),
    marks('M320 210V226M296 226H344M304 238H336M312 250H328', INK, 4)) },
  { word: 'zekering', alt: 'two fuses: in the good one the thin wire is whole; in the blown one the wire has melted and broken', art: g('', bg(), fuse(100, false), fuse(210, true)) },
  { word: 'serie', alt: 'two lamps in series: there is only one path, so the same current goes through both lamps', art: g('', bg(), loop(80, 320, 80, 230, [170, 250]), cellV(80, 155), lamp(170, 80, true), lamp(250, 80, true), arrow(240, 230, 160, 230, '#c8302a', 3), T(200, 262, 'I', 20, '#c8302a', 'middle', true)) },
  { word: 'parallel', alt: 'two lamps in parallel: each lamp has its own branch and gets the full voltage of the battery', art: g('', bg(),
    W('M80 148V80H320V139M320 171V230H80V162M200 80V139M200 171V230'), cellV(80, 155), lamp(200, 155, true), lamp(320, 155, true), c(200, 80, 4.4, INK, 0), c(200, 230, 4.4, INK, 0)) },
  { word: 'spanningsbron', alt: 'a power source for the lab: the screen shows 12,0 volt, with a red plus and a black minus connection', art: g('', bg(),
    r(50, 60, 300, 180, '#6f8fa8', 2.6, { rx: 10 }), r(70, 80, 150, 60, '#1f2a24', 2.4, { rx: 4 }), T(140, 124, '12,0 V', 30, '#e8503a'),
    c(270, 110, 24, '#3a3f46', 2.4), marks('M270 110L284 92', PAPER, 4), c(120, 196, 16, '#c8302a', 2.4), c(180, 196, 16, '#2f2f34', 2.4), T(120, 232, '+', 20, PAPER), T(180, 232, '–', 22, PAPER)) },
  { word: 'stroomsterkte', alt: 'current: an ammeter in the circuit shows that a current of 0,5 ampere flows', art: g('', bg(), loop(80, 320, 80, 230, [200], [155]), cellV(80, 155), lamp(200, 80, true), meter(320, 155, 'A'), arrow(250, 230, 170, 230, '#c8302a', 3), T(200, 280, 'I = 0,5 A', 22, '#c8302a', 'middle', true)) },
  { word: 'pluspool', alt: 'the positive pole of a battery: the end with the small button, where the red wire is attached', art: g('', bg(), aa('+')) },
  { word: 'minpool', alt: 'the negative pole of a battery: the flat end, where the black wire is attached', art: g('', bg(), aa('-')) },
  { word: 'versterker', alt: 'an amplifier: a small wave goes in and a bigger wave with the same frequency comes out', art: g('', bg(),
    sine(20, 140, 150, 12, 40), p('M150 80L250 150L150 220Z', '#e8d184', 3, { stroke: INK }), sine(260, 390, 150, 56, 40)) },
  { word: 'ontladen', alt: 'discharging: the voltage over a capacitor falls quickly at first and then more and more slowly', art: g('', bg(),
    arrow(60, 260, 380, 260, INK, 2.6), arrow(60, 260, 60, 30, INK, 2.6), T(40, 50, 'U', 22, INK, 'middle', true), T(370, 286, 't', 22, INK, 'middle', true),
    p(Array.from({ length: 61 }, (_, i) => { const t = (300 * i) / 60; return `${i ? 'L' : 'M'}${fmt(60 + t)} ${fmt(260 - 190 * Math.exp(-t / 70))}`; }).join(''), 'none', 4, { stroke: '#3f77b8' }),
    marks('M280 70H300M280 84H300M290 50V70M290 84V104', INK, 3), r(320, 66, 14, 34, PAPER, 2.4, { stroke: INK }), W('M290 50H327V66M290 104H327V100')) },
  { word: 'polariteit', alt: 'polarity: with the battery the right way round the LED lights up; turned the other way, it stays dark', art: g('', bg(),
    loop(40, 170, 90, 220, [105]), cellV(40, 155, true), ledSym(105, 90, true), loop(240, 370, 90, 220, [305]), cellV(240, 155, false), ledSym(305, 90, false),
    g('', marks('M90 262L100 274 122 248', '#4f8a3a', 6)), marks('M294 250L318 274M318 250L294 274', '#c8302a', 6)) },
];
