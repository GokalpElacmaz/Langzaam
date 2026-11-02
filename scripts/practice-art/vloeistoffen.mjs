import { C, p, c, e, r, g, at, marks } from './lib.mjs';
import { arrow } from './kit.mjs';

const T = (x, y, text, size = 18, fill = C.dark, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="${anchor}" stroke="none">${text}</text>`;
const PAPER = '#f4f2ea';
const WATER = '#9fc3e0';
const DEEP = '#6f9fc8';
const STEEL = '#a9b2bb';
const OIL = '#e2b65a';
const fmt = (n) => n.toFixed(1);
const bg = (fill = PAPER) => r(0, 0, 400, 300, fill, 0, { stroke: 'none' });
/** A glass tank from x0 to x1, top y0, bottom y1, filled with water from level down. Extra art goes between the water and the glass. */
const tank = (x0, x1, y0, y1, level, inside = '') => g('', r(x0, level, x1 - x0, y1 - level, WATER, 0, { stroke: 'none', opacity: '.85' }), inside, marks(`M${x0} ${level}H${x1}`, DEEP, 2), p(`M${x0} ${y0}V${y1}H${x1}V${y0}`, 'none', 3, { stroke: '#5f7f96' }));
const bubbles = (pts) => g('', ...pts.map(([x, y, rad]) => c(x, y, rad, '#e8f2f8', 1.2)));

/** Water jets from holes in a tank on a stand: range x = 2·√(depth·height), drop y = x² / (4·depth). */
const jets = () => {
  const floor = 270; const surface = 70; const wall = 120;
  return g('', r(0, floor, 400, 30, '#d8d0c0', 0, { stroke: 'none' }), r(36, 222, 92, 48, '#b89a72', 2),
    r(40, surface, 80, 152, WATER, 0, { stroke: 'none', opacity: '.85' }), marks(`M40 ${surface}H120`, DEEP, 2), p(`M40 40V222H120V40`, 'none', 3, { stroke: '#5f7f96' }),
    ...[100, 140, 180].map((yh) => {
      const d = yh - surface; const h = floor - yh; const range = 2 * Math.sqrt(d * h);
      const pts = Array.from({ length: 31 }, (_, i) => { const x = (range * i) / 30; return `${i ? 'L' : 'M'}${fmt(wall + x)} ${fmt(yh + (x * x) / (4 * d))}`; }).join('');
      return g('', p(pts, 'none', 5, { stroke: DEEP, 'stroke-linecap': 'round' }), c(wall, yh, 4, '#2f4a5c', 0), e(wall + range, floor + 4, 12, 3, WATER, 0, { stroke: 'none' }));
    }));
};
const wheel = (x, y, rad) => g('', c(x, y, rad, 'none', 10, { stroke: '#2f3236' }), c(x, y, rad - 7, 'none', 2, { stroke: STEEL }), ...Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return marks(`M${x} ${y}L${fmt(x + Math.cos(a) * (rad - 8))} ${fmt(y + Math.sin(a) * (rad - 8))}`, STEEL, 1.2); }), c(x, y, 6, STEEL, 1.6));
const gauge = (x, y, rad, value, max) => {
  const a = Math.PI * (0.75 + 1.5 * (value / max));
  return g('', c(x, y, rad, '#fbfaf5', 3), ...Array.from({ length: max + 1 }, (_, i) => { const t = Math.PI * (0.75 + 1.5 * (i / max)); return g('', marks(`M${fmt(x + Math.cos(t) * (rad - 4))} ${fmt(y + Math.sin(t) * (rad - 4))}L${fmt(x + Math.cos(t) * (rad - 11))} ${fmt(y + Math.sin(t) * (rad - 11))}`, C.dark, 2), T(fmt(x + Math.cos(t) * (rad - 20)), fmt(y + Math.sin(t) * (rad - 20) + 5), String(i), 12, C.dark)); }),
    marks(`M${x} ${y}L${fmt(x + Math.cos(a) * (rad - 24))} ${fmt(y + Math.sin(a) * (rad - 24))}`, '#a8302a', 3), c(x, y, 3.4, C.dark, 0), T(x, y + rad - 8, 'bar', 12, C.grey));
};
const coin = (x, y, o = 1) => e(x, y, 9, 4, '#e8b23a', 1.6, { opacity: String(o) });
const feather = (x, y, o = 1) => g(`rotate(-14 ${x} ${y})`, p(`M${x - 16} ${y}Q${x} ${y - 9} ${x + 16} ${y}Q${x} ${y + 7} ${x - 16} ${y}Z`, '#f6f4ee', 1.4, { opacity: String(o) }), marks(`M${x - 20} ${y + 1}H${x + 14}`, '#8a8a86', 1.2, { opacity: String(o) }));
const car = (x, y, s = 1, fill = '#c9604a') => at(x, y, s, p('M-60 0V-22Q-58 -30 -44 -32L-28 -50H24L42 -32Q60 -30 60 -20V0Z', fill, 2.2), p('M-22 -46H-2V-32H-34Z', '#dcebf3', 1.4), p('M4 -46H22L34 -32H4Z', '#dcebf3', 1.4), c(-34, 0, 12, '#2f3236', 2), c(34, 0, 12, '#2f3236', 2), c(-34, 0, 4, STEEL, 0), c(34, 0, 4, STEEL, 0));
const syringe = (y, push, fill, dots, label) => g('',
  r(80, y - 22, 220, 44, '#f6fafc', 2.4, { rx: 4 }), r(300, y - 6, 26, 12, STEEL, 2), r(326, y - 9, 12, 18, '#5f6a74', 2, { rx: 3 }),
  r(80 + push, y - 22, 300 - 80 - push, 44, fill, 0, { stroke: 'none', opacity: '.8' }), ...dots,
  r(80 + push - 10, y - 20, 10, 40, '#4a4f56', 0, { stroke: 'none' }), r(10 + push, y - 4, 60, 8, '#7a8088', 1.6), r(4 + push, y - 18, 8, 36, '#7a8088', 1.6),
  T(190, y - 32, label, 18, C.dark));
const dotsIn = (x0, x1, y, n, rad = 3) => Array.from({ length: n }, (_, i) => { const x = x0 + ((i * 37) % 100) / 100 * (x1 - x0); const yy = y - 15 + ((i * 53) % 100) / 100 * 30; return c(fmt(x), fmt(yy), rad, '#5f7f96', 0); });

export default [
  { word: 'drijven', alt: 'floating: a wooden block floats in a tank of water, partly under the water surface', art: g('', bg(), r(150, 126, 100, 60, '#c99a5c', 2.4), marks('M156 140H244M156 160H244', '#a8783e', 1.4), r(70, 150, 260, 110, '#78a9d6', 0, { stroke: 'none', opacity: '.6' }), marks('M70 150H150M250 150H330', DEEP, 2), p('M70 50V260H330V50', 'none', 3, { stroke: '#5f7f96' })) },
  { word: 'zinken', alt: 'sinking: a stone goes down through the water and lies on the bottom of the tank', art: g('', bg(), tank(70, 330, 50, 260, 110, g('', marks('M200 112V214', C.grey, 2, { 'stroke-dasharray': '6 8' }), arrow(200, 170, 200, 214, C.grey, 2.4), p('M168 258Q164 232 186 226Q214 220 230 234Q240 248 234 258Z', '#8a8680', 2.4), bubbles([[216, 150, 3], [210, 128, 2.4]])))) },
  { word: 'waterdruk', alt: 'water pressure: water spurts from three holes in a tank; the deeper the hole, the faster the water comes out', art: g('', bg(), jets()) },
  { word: 'overdruk', alt: 'overpressure: a pump with a gauge shows that the pressure in a bicycle tyre is three bar above the outside pressure', art: g('', bg(), wheel(110, 160, 86), p('M168 96Q210 60 236 120Q246 150 266 150', 'none', 4, { stroke: '#2f3236' }), r(266, 120, 26, 140, '#3f77b8', 2.4, { rx: 6 }), marks('M279 120V70M250 70H308', '#5f6a74', 6), r(250, 260, 60, 12, '#2f3236', 2), marks('M292 236H310', '#5f6a74', 5), gauge(346, 222, 42, 3, 6)) },
  { word: 'onderdruk', alt: 'low pressure: a vacuum cleaner sucks dust into its nozzle because the pressure inside is lower than outside', art: g('', bg(), r(0, 256, 400, 44, '#e3dccd', 0, { stroke: 'none' }),
    p('M40 250Q30 200 70 190H150Q180 200 176 250Z', '#c9604a', 2.4), c(70, 252, 12, '#2f3236', 2), c(150, 252, 12, '#2f3236', 2), r(86, 170, 50, 24, '#2f3236', 2, { rx: 8 }),
    p('M170 210Q240 160 270 200L284 236', 'none', 9, { stroke: '#4a4f56' }), r(264, 236, 90, 16, '#4a4f56', 2, { rx: 4 }),
    ...[[372, 248], [384, 242], [366, 238], [390, 252]].map(([x, y]) => c(x, y, 2.4, '#7a6a5a', 0)), arrow(396, 228, 360, 238, C.grey, 2)) },
  { word: 'vacuüm', alt: 'a vacuum: in the tube with air the feather falls slower than the coin; in the tube with no gas, pumped empty, they fall equally fast', art: g('', bg(),
    ...[110, 270].map((x) => r(x - 40, 30, 80, 250, '#f6fafc', 2.6, { rx: 10 })),
    ...[0, 1, 2, 3].map((t) => { const o = t === 3 ? 1 : 0.4; const yc = 54 + 18 * t * t; return g('', coin(96, yc, o), feather(126, 54 + [0, 9, 24, 42][t], o), coin(256, yc, o), feather(286, yc, o)); }),
    p('M270 30V14H340V60', 'none', 5, { stroke: '#4a4f56' }), r(318, 60, 44, 40, '#7a8088', 2, { rx: 4 }), T(110, 296, '', 1)) },
  { word: 'pomp', alt: 'a pump: with a hand pump you bring water up from under the ground, and it pours into a bucket', art: g('', bg(), r(0, 250, 400, 50, '#c8d3b4', 0, { stroke: 'none' }),
    r(150, 90, 40, 170, '#4f7a5a', 2.4, { rx: 4 }), p('M190 120H240V134H204V140H190Z', '#4f7a5a', 2.4), p('M150 96L80 60', 'none', 7, { stroke: '#2f3236' }), c(170, 92, 6, '#2f3236', 0),
    marks('M232 136V214', DEEP, 7), p('M210 214H260L254 256H216Z', STEEL, 2.4), e(235, 216, 25, 5, WATER, 1.4)) },
  { word: 'buis', alt: 'pipes: a long metal pipe with a bend; at the open end you can see that it is hollow', art: g('', bg(),
    p('M20 190H250Q290 190 290 150V60', 'none', 40, { stroke: '#5f6a74' }), p('M20 190H250Q290 190 290 150V60', 'none', 34, { stroke: STEEL }), marks('M20 178H250', '#d6dce2', 3),
    e(290, 60, 17, 7, '#3a3f46', 2), e(290, 60, 12, 4.4, DEEP, 0, { stroke: 'none' }), r(236, 168, 14, 44, '#8a9098', 2), r(270, 96, 40, 14, '#8a9098', 2)) },
  { word: 'debiet', alt: 'flow rate: water from a tap fills a measuring jug with ten litres in one minute', art: g('', bg(), p('M60 40H170V60H140V84H120V60H60Z', STEEL, 2.4), r(96, 24, 30, 16, '#5f6a74', 2),
    marks('M130 86V200', DEEP, 7), p('M90 200H170L164 280H96Z', '#f6fafc', 2.4), p('M92.5 220H167.5L164 280H96Z', WATER, 0, { stroke: 'none', opacity: '.9' }), marks('M170 220H180', C.dark, 2), T(206, 226, '10 L', 18, C.dark),
    c(310, 150, 50, '#fbfaf5', 3), r(302, 88, 16, 14, '#5f6a74', 2), marks('M310 150V112', '#a8302a', 3), c(310, 150, 3, C.dark, 0), T(310, 186, '1 min', 16, C.dark)) },
  { word: 'stroming', alt: 'a current: seen from above, the river water flows fastest in the middle and carries a leaf with it', art: g('', r(0, 0, 400, 300, '#a9c98a', 0, { stroke: 'none' }), p('M0 60Q200 40 400 70V240Q200 260 0 230Z', WATER, 2),
    ...[[90, 30], [150, 60], [200, 80], [150, 60], [90, 30]].map(([y, len], i) => { const yy = 100 + i * 32; return g('', arrow(60, yy, 60 + len * 2, yy, DEEP, 2.6), arrow(240, yy, 240 + len * 2, yy, DEEP, 2.6)); }),
    g('rotate(10 300 162)', p('M280 162Q300 146 322 162Q300 176 280 162Z', '#6a9a3a', 1.6))) },
  { word: 'turbulent', alt: 'turbulent flow: the smoke above a candle first rises in a smooth thin line, then becomes wild and whirling', art: g('', bg('#e9e7df'),
    r(180, 220, 40, 70, '#f3ead8', 2.4), marks('M200 220V208', C.dark, 2), p('M200 186Q192 200 200 210Q208 200 200 186Z', '#f0b13a', 1.6),
    marks('M200 182V120', '#8a8f96', 3), p('M200 120Q186 106 204 94Q224 84 206 70Q186 58 208 46Q232 40 214 24M204 94Q176 88 182 70Q190 56 172 46M206 70Q236 70 238 52Q240 36 258 30', 'none', 3, { stroke: '#8a8f96' })) },
  { word: 'viscositeit', alt: 'viscosity: thick honey flows slowly from a spoon and folds onto itself, while thin water falls fast and splashes', art: g('', bg(),
    p('M40 60H130Q150 60 150 74', 'none', 7, { stroke: STEEL }), e(150, 80, 14, 8, STEEL, 2), marks('M150 88V210', '#d9962a', 9), p('M126 250Q120 226 150 220Q182 214 176 236Q172 256 150 252Q130 248 138 232Q146 222 162 232', 'none', 7, { stroke: '#d9962a' }), e(150, 262, 50, 10, '#e8b23a', 2),
    p('M250 60H340Q360 60 360 74', 'none', 7, { stroke: STEEL }), e(360, 80, 14, 8, STEEL, 2), marks('M360 88V248', DEEP, 2.4), e(360, 262, 40, 8, WATER, 1.6), ...[[336, 240], [384, 238], [346, 230], [376, 228]].map(([x, y]) => c(x, y, 2.6, DEEP, 0))) },
  { word: 'oppervlaktespanning', alt: 'surface tension: a water strider stands on the water; its feet only make small dents in the surface', art: g('', bg('#e3ecdf'),
    p('M0 170H70Q80 182 90 170H150Q160 180 170 170H230Q240 180 250 170H310Q320 182 330 170H400V300H0Z', WATER, 2),
    e(200, 132, 34, 7, '#5a4a3a', 2), c(240, 130, 6, '#5a4a3a', 2),
    marks('M220 134L246 150L250 172M184 134L160 150L160 172M206 138L190 150Q120 160 80 172M196 138L220 148Q280 158 320 172', '#5a4a3a', 2.4)) },
  { word: 'hydraulisch', alt: 'a hydraulic lift: pushing on a small piston with a small force raises a car on a large piston, because the oil passes the pressure on', art: g('', bg(),
    p('M50 120V250H330V140H230V230H90V120Z', OIL, 2.6), r(50, 120, 40, 14, '#5f6a74', 2), marks('M70 120V60', '#5f6a74', 6), arrow(30, 40, 30, 110, '#a8302a', 3.4),
    r(230, 126, 100, 14, '#5f6a74', 2), car(280, 126, 0.75), arrow(380, 150, 380, 100, '#a8302a', 4)) },
  { word: 'zuiger', alt: 'a piston: inside the cylinder of an engine the piston moves up and down and turns the crankshaft with a rod', art: g('', bg(),
    p('M130 30V200M270 30V200', 'none', 12, { stroke: '#7a8088' }), r(124, 20, 152, 20, '#7a8088', 2),
    r(136, 100, 128, 60, STEEL, 2.4, { rx: 4 }), marks('M136 112H264M136 122H264', '#5f6a74', 2), c(200, 140, 8, '#5f6a74', 2),
    p('M200 140L230 238', 'none', 12, { stroke: '#5f6a74' }), c(200, 250, 40, 'none', 3, { stroke: '#8a9098' }), c(230, 238, 9, '#5f6a74', 2), c(200, 250, 8, '#3a3f46', 0)) },
  { word: 'klep', alt: 'a valve: inside the pipe a flap opens when the water flows to the right, and closes if the water tries to flow back', art: g('', bg(),
    r(20, 110, 360, 80, WATER, 0, { stroke: 'none' }), marks('M20 110H380M20 190H380', '#5f6a74', 8), r(186, 110, 12, 30, '#5f6a74', 0, { stroke: 'none' }), r(186, 160, 12, 30, '#5f6a74', 0, { stroke: 'none' }),
    c(198, 116, 4, C.dark, 0), g('rotate(-58 198 116)', r(196, 116, 8, 70, '#c9604a', 2, { rx: 3 })),
    arrow(40, 150, 140, 150, DEEP, 4), arrow(250, 160, 360, 160, DEEP, 4)) },
  { word: 'samendrukbaar', alt: 'compressible: in a closed syringe the gas can be pushed together, but the water cannot', art: g('', bg(),
    syringe(90, 120, '#eef3f6', dotsIn(204, 296, 90, 22), 'gas'), syringe(210, 30, WATER, [], 'water'), marks('M20 190L52 230M52 190L20 230', '#a8302a', 5)) },
  { word: 'turbine', alt: 'a turbine: the wind turns the three blades of a wind turbine', art: g('', r(0, 0, 400, 300, '#dbe7ef', 0, { stroke: 'none' }), r(0, 260, 400, 40, '#a9c98a', 0, { stroke: 'none' }),
    p('M194 270L198 110H206L210 270Z', '#f6f6f2', 2), r(190, 98, 34, 18, '#f6f6f2', 2, { rx: 6 }),
    ...[-90, 30, 150].map((a) => g(`rotate(${a} 196 107)`, p('M196 103Q260 98 300 104Q262 114 196 111Z', '#f6f6f2', 2))), c(196, 107, 8, '#e0e0da', 2),
    ...[[40, 60], [60, 90], [30, 110]].map(([x, y]) => marks(`M${x} ${y}h40`, '#9ab0c0', 2))) },
  { word: 'sluis', alt: 'a lock: the boat is in the lock between two gates; water flows in from the high side, so the boat rises to the higher level', art: g('', bg(),
    r(0, 120, 120, 150, WATER, 0, { stroke: 'none' }), r(126, 190, 148, 80, WATER, 0, { stroke: 'none' }), r(280, 200, 120, 70, WATER, 0, { stroke: 'none' }),
    r(0, 270, 400, 30, '#a89a86', 0, { stroke: 'none' }), r(120, 100, 8, 170, '#5a4a3a', 2), r(274, 100, 8, 170, '#5a4a3a', 2),
    arrow(110, 258, 150, 258, DEEP, 3), p('M150 190H250L238 210H162Z', '#c9604a', 2), r(176, 172, 30, 18, '#f6f4ee', 2), arrow(212, 160, 212, 130, '#a8302a', 3)) },
  { word: 'onderzeeër', alt: 'a submarine under water, with a tower, a periscope and a propeller', art: g('', r(0, 0, 400, 300, DEEP, 0, { stroke: 'none' }), r(0, 0, 400, 40, '#dbe7ef', 0, { stroke: 'none' }), p('M0 40Q25 32 50 40T100 40T150 40T200 40T250 40T300 40T350 40T400 40', 'none', 2, { stroke: '#e8f2f8' }),
    p('M70 180Q70 150 120 150H300Q340 150 340 180Q340 210 300 210H120Q70 210 70 180Z', '#4a4f56', 2.4), p('M180 150V122Q180 116 186 116H226Q232 116 232 122V150Z', '#4a4f56', 2.4), marks('M206 116V60H222', '#4a4f56', 4),
    ...[120, 160, 260, 300].map((x) => c(x, 180, 6, '#e8d8a8', 1.6)), p('M340 172L358 160V200L340 188Z', '#8a9098', 2), bubbles([[372, 170, 4], [386, 156, 3], [380, 136, 2.4]])) },
];
