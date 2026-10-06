import { C, p, c, e, r, g, at, shadow, glow, marks, man, woman, stand, bust, hand } from './lib.mjs';

const envelope = (x, y, s = 1, fill = C.white) => at(x, y, s, r(-80, -50, 160, 100, fill, 2.4), p('M-80 -50L0 10 80 -50', 'none', 2.2), p('M-80 50L-20 0M80 50L20 0', 'none', 1.6));
const stamp = (x, y, s = 1, fill = C.brick) => at(x, y, s, r(-22, -28, 44, 56, C.white, 2, { strokeDasharray: '4 3' }), r(-15, -21, 30, 42, fill, 1.6), c(0, -4, 8, C.yellow2, 1.4));
const phone = (x, y, s = 1, screen = C.water) => at(x, y, s, r(-34, -66, 68, 132, C.dark, 2.4, { rx: 10 }), r(-26, -54, 52, 98, screen, 1.6, { rx: 4 }), c(0, 54, 5, C.grey2, 1.4));
const bubble = (x, y, w = 120, h = 54, fill = C.white) => g('', p(`M${x} ${y}H${x + w}Q${x + w + 8} ${y} ${x + w + 8} ${y + 8}V${y + h}Q${x + w + 8} ${y + h + 8} ${x + w} ${y + h + 8}H${x + 30}L${x + 14} ${y + h + 22} ${x + 18} ${y + h + 8}H${x}Q${x - 8} ${y + h + 8} ${x - 8} ${y + h}V${y + 8}Q${x - 8} ${y} ${x} ${y}Z`, fill, 2));
const box = (x, y, s = 1) => at(x, y, s, p('M-70 -20L0 -50 70 -20V50L0 80 -70 50Z', C.tan3, 2.4), p('M-70 -20L0 10 70 -20M0 10V80', 'none', 2.2), p('M-36 -36L36 -4', 'none', 8, { stroke: C.sand }));
const postbox = (x, y, s = 1) => at(x, y, s, r(-36, -120, 72, 120, C.brick, 2.4, { rx: 8 }), r(-22, -96, 44, 8, C.dark, 1.6), p('M-6 0V30H6V0', C.dark, 1.6));
const lines = (x, y, n = 3, w = 80) => marks(Array.from({ length: n }, (_, i) => `M${x} ${y + i * 12}H${x + w - (i % 2) * 20}`).join(''), C.grey, 2);
const postman = man({ jacket: C.brick, sleeve: C.brick, trousers: C.blue2 });

export default [
  { word: 'post', alt: 'a pile of letters and a small parcel falling through the letterbox in a front door', art: g('', r(110, 20, 180, 260, C.tan3, 2.6), r(150, 120, 100, 18, C.dark, 2), shadow(200, 268, 120),
    envelope(170, 230, 0.45), envelope(230, 222, 0.42, C.cream), envelope(200, 172, 0.4), marks('M200 140V150M190 142L184 150M210 142L216 150', C.grey, 2)) },
  { word: 'postzegel', alt: 'a postage stamp with a perforated edge', art: g('', stamp(200, 150, 3)) },
  { word: 'envelop', alt: 'a white envelope with an address written on it', art: g('', shadow(200, 230, 110), envelope(200, 150, 1.3), lines(160, 160, 3, 90), stamp(272, 104, 0.6)) },
  { word: 'pakje', alt: 'a small brown parcel tied with string and a label', art: g('', shadow(200, 252, 110), box(200, 160, 1.2), r(150, 150, 46, 28, C.white, 1.8, { transform: 'rotate(18 173 164)' })) },
  { word: 'briefkaart', alt: 'a postcard showing the sea, with a short message on the back', art: g('', shadow(200, 252, 140),
    g('rotate(-6 140 150)', r(60, 90, 160, 110, C.water, 2.4), p('M60 160Q100 140 140 160T220 160V200H60Z', C.water2, 1.8), c(180, 120, 14, C.yellow2, 1.6)),
    g('rotate(5 270 160)', r(200, 104, 150, 104, C.white, 2.4), lines(212, 128, 4, 70), stamp(320, 132, 0.45), p('M290 120V196', 'none', 1.4))) },
  { word: 'afzender', alt: 'an envelope with the sender’s name highlighted in the top left corner', art: g('', shadow(200, 230, 110), envelope(200, 150, 1.3), glow('M112 98H176', 20), marks('M112 98H176M112 110H160', C.dark, 2.4), stamp(272, 104, 0.6)) },
  { word: 'ontvanger', alt: 'Lotte smiling as she receives a letter from the postman', art: g('', shadow(200, 272, 160),
    stand(120, 272, 0.78, postman), stand(280, 272, 0.78, woman()), envelope(205, 150, 0.35), hand(186, 156, -70), hand(226, 156, 70)) },
  { word: 'telefoontje', alt: 'Bram on the phone, smiling, with sound waves', art: g('', at(200, 300, 1.15, bust({ shirt: C.rust, mouth: 'smile' })), phone(250, 160, 0.45), marks('M290 116Q300 126 290 136M302 106Q318 126 302 146', C.dark, 2.4)) },
  { word: 'gsm', alt: 'a mobile phone with apps on its screen', art: g('', shadow(200, 270, 80), phone(200, 160, 1.4),
    ...[0, 1, 2, 3, 4, 5].map((i) => r(170 + (i % 3) * 22, 100 + Math.floor(i / 3) * 26, 16, 16, [C.brick, C.yellow2, C.green3, C.blue, C.pink, C.purple][i], 1.2, { rx: 4 }))) },
  { word: 'sms', alt: 'a phone screen with short text message bubbles', art: g('', shadow(200, 270, 80), phone(200, 160, 1.4, C.white),
    r(166, 100, 50, 20, C.green3, 1.4, { rx: 8 }), r(186, 130, 50, 20, C.blue, 1.4, { rx: 8 }), r(166, 160, 40, 20, C.green3, 1.4, { rx: 8 })) },
  { word: 'voicemail', alt: 'a phone showing a recorded voice message with a play button and a sound wave', art: g('', shadow(200, 270, 80), phone(200, 160, 1.4, C.white),
    c(178, 140, 12, C.green3, 1.6), p('M174 133L186 140 174 147Z', C.white, 0, { stroke: 'none' }), marks('M196 140V140M202 132V148M208 126V154M214 134V146M220 128V152M226 136V144', C.dark, 2.4)) },
  { word: 'terugbellen', alt: 'Bram calling someone back, with a curved arrow returning to the phone', art: g('', at(160, 300, 1.05, bust({ shirt: C.blue2, mouth: 'smile' })), phone(220, 170, 0.42),
    p('M260 120Q330 60 340 140', 'none', 4, { stroke: C.green3 }), p('M330 132L340 146 350 130Z', C.green3, 2)) },
  { word: 'beantwoorden', alt: 'Lotte writing an answer to a letter at a table', art: g('', shadow(200, 270, 140),
    stand(120, 272, 0.8, woman()), r(150, 180, 210, 12, C.tan3, 2), p('M166 192V262M344 192V262', 'none', 6),
    r(190, 150, 70, 30, C.white, 1.8), lines(198, 158, 2, 50), r(272, 150, 70, 30, C.cream, 1.8), lines(280, 158, 2, 50), p('M270 120L300 152', 'none', 4, { stroke: C.dark })) },
  { word: 'versturen', alt: 'a letter going into a red postbox, with motion lines', art: g('', shadow(200, 270, 90), postbox(200, 270, 1.3), envelope(200, 82, 0.4), marks('M150 60L170 70M250 60L230 70M200 30V44', C.grey, 2.4)) },
  { word: 'doorsturen', alt: 'a message moving from one phone to another phone along an arrow', art: g('', phone(110, 160, 0.9), phone(290, 160, 0.9), envelope(200, 110, 0.32),
    p('M150 150H250', 'none', 4, { stroke: C.green3 }), p('M244 140L262 150 244 160Z', C.green3, 2)) },
  { word: 'opnemen', alt: 'a hand picking up a ringing phone', art: g('', marks('M130 90L144 104M270 90L256 104M200 60V78', C.dark, 2.6), phone(200, 160, 1.1), hand(240, 220, -30)) },
  { word: 'aangetekend', alt: 'a registered letter with a special label and a signature', art: g('', shadow(200, 230, 110), envelope(200, 150, 1.3), r(120, 92, 70, 28, C.yellow2, 1.8), marks('M128 104H180M128 112H164', C.dark, 1.8),
    p('M210 176Q230 160 240 176T270 172', 'none', 2.4), stamp(272, 104, 0.6)) },
  { word: 'bezorgen', alt: 'the postman bringing a parcel to the door', art: g('', shadow(200, 272, 160), r(270, 40, 110, 232, C.tan3, 2.4), c(290, 160, 4, C.dark, 1),
    stand(170, 272, 0.82, postman), box(230, 176, 0.42)) },
  { word: 'stempel', alt: 'a rubber stamp and the round postmark it leaves on an envelope', art: g('', shadow(200, 252, 120), envelope(230, 180, 0.9),
    c(250, 170, 28, 'none', 3, { stroke: C.blue2 }), marks('M232 166H268M232 176H268', C.blue2, 2.2),
    r(96, 110, 46, 30, C.brown2, 2.2), r(110, 70, 18, 40, C.brown, 2), c(119, 64, 14, C.brown2, 2), r(90, 140, 58, 12, C.dark, 2)) },
  { word: 'adresboek', alt: 'a small open address book with names and numbers', art: g('', shadow(200, 252, 130),
    p('M80 80L200 96 320 80V220L200 236 80 220Z', C.white, 2.4), p('M200 96V236', 'none', 2), lines(96, 112, 6, 90), lines(214, 112, 6, 90),
    ...[0, 1, 2, 3].map((i) => r(320, 92 + i * 30, 14, 22, [C.brick, C.yellow2, C.green3, C.blue][i], 1.4))) },
];
