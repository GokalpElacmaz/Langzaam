import { C, p, c, e, r, g, at, shadow, glow, marks, man, woman, stand, bust, hand } from './lib.mjs';

const dark = () => r(0, 0, 400, 300, '#4a5550', 0, { stroke: 'none' });
const stage = (y = 220) => g('', r(0, y, 400, 300 - y, C.tan2, 0, { stroke: 'none' }), p(`M0 ${y}H400`, 'none', 3));
const curtains = () => g('', p('M0 0H70Q60 120 80 300H0Z', C.brick2, 2.4), p('M400 0H330Q340 120 320 300H400Z', C.brick2, 2.4), p('M0 0H400V30H0Z', C.brick, 2.4), marks('M20 40V280M44 40V280M356 40V280M380 40V280', '#7a4636', 2));
const spot = (x) => p(`M${x - 30} 0L${x - 90} 230H${x + 90}L${x + 30} 0Z`, C.glow, 0, { stroke: 'none', opacity: '.25' });
const note = (x, y, s = 1) => at(x, y, s, e(0, 0, 9, 7, C.cream, 1.4, { transform: 'rotate(-20)' }), p('M8 -2V-34L22 -28', 'none', 2.4, { stroke: C.cream }));
const clap = (x, y) => g('', hand(x - 8, y, 30), hand(x + 8, y, -30), marks(`M${x - 22} ${y - 26}L${x - 30} ${y - 34}M${x} ${y - 30}V${y - 42}M${x + 22} ${y - 26}L${x + 30} ${y - 34}`, C.yellow2, 2.4));
const seats = (y, n = 6, fill = C.brick) => g('', ...Array.from({ length: n }, (_, i) => r(30 + i * 60, y, 50, 40, fill, 2, { rx: 8 })));
const ticket = (x, y, s = 1, rot = 0) => g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`, p('M-80 -40H80V-14Q66 -14 66 0Q66 14 80 14V40H-80V14Q-66 14 -66 0Q-66 -14 -80 -14Z', C.yellow2, 2.4), p('M40 -40V40', 'none', 1.6, { strokeDasharray: '4 4' }), marks('M-60 -16H20M-60 0H10M-60 16H24', C.dark, 2));

export default [
  { word: 'tentoonstelling', alt: 'visitors looking at paintings on the walls of a gallery', art: g('', r(0, 0, 400, 300, '#f1ede4', 0, { stroke: 'none' }), r(0, 240, 400, 60, '#d9cfb4', 0, { stroke: 'none' }),
    r(40, 50, 90, 70, C.water, 3, { stroke: C.tan2 }), r(160, 40, 80, 100, C.yellow2, 3, { stroke: C.tan2 }), r(270, 60, 90, 60, C.pink, 3, { stroke: C.tan2 }), c(200, 80, 16, C.brick, 0, { stroke: 'none' }),
    stand(120, 272, 0.6, man()), stand(300, 272, 0.6, woman())) },
  { word: 'beeld', alt: 'a stone statue of a person on a pedestal', art: g('', r(0, 0, 400, 300, '#f1ede4', 0, { stroke: 'none' }), shadow(200, 262, 90),
    r(150, 200, 100, 60, C.grey2, 2.4), g('', stand(200, 202, 0.6, man({ jacket: C.grey3, sleeve: C.grey3, trousers: C.grey3, hair: C.grey3, skin: C.grey2, shoes: C.grey3 })))) },
  { word: 'toneelstuk', alt: 'two actors performing a play on a stage with red curtains', art: g('', dark(), spot(200), stage(), curtains(), stand(160, 232, 0.6, man({ jacket: C.purple, sleeve: C.purple })), stand(250, 232, 0.6, woman({ top: C.yellow2 }))) },
  { word: 'acteur', alt: 'an actor on stage in a spotlight, arm raised', art: g('', dark(), spot(200), stage(), stand(200, 236, 0.7, man({ jacket: C.green3, sleeve: C.green3 })), hand(236, 120, 20)) },
  { word: 'actrice', alt: 'an actress in a long dress taking a bow on stage', art: g('', dark(), spot(200), stage(), stand(200, 236, 0.7, woman({ top: C.purple, skirt: C.purple })), p('M160 236L170 150H230L240 236Z', C.purple, 2.2)) },
  { word: 'voorstelling', alt: 'an audience in rows of seats watching a show on a lit stage', art: g('', dark(), r(60, 30, 280, 130, C.glow, 2.4, { opacity: '.6' }), stand(160, 150, 0.4, man()), stand(240, 150, 0.4, woman()),
    seats(190, 6), seats(240, 6, C.brick2), ...[60, 180, 300].map((x) => c(x + 25, 186, 14, C.dark, 1.4))) },
  { word: 'applaus', alt: 'many hands clapping', art: g('', r(0, 0, 400, 300, '#f1ede4', 0, { stroke: 'none' }), clap(100, 200), clap(200, 160), clap(300, 200), clap(150, 260), clap(250, 260)) },
  { word: 'kaartje', alt: 'a yellow theatre ticket', art: g('', r(0, 0, 400, 300, '#f1ede4', 0, { stroke: 'none' }), shadow(200, 230, 110), ticket(200, 150, 1.3, -6)) },
  { word: 'podium', alt: 'an empty stage with a microphone and lights', art: g('', dark(), spot(200), stage(200), r(60, 200, 280, 20, C.tan2, 2.4), p('M200 200V110', 'none', 3, { stroke: C.grey2 }), r(192, 96, 16, 22, C.dark, 1.6, { rx: 8 }), p('M180 200H220', 'none', 4, { stroke: C.grey2 })) },
  { word: 'zaal', alt: 'a large empty hall with rows of red seats', art: g('', r(0, 0, 400, 300, '#e6dfcc', 0, { stroke: 'none' }), r(40, 20, 320, 60, C.tan2, 2.4), seats(110, 6), seats(160, 6, C.brick2), seats(210, 6), seats(260, 6, C.brick2)) },
  { word: 'orkest', alt: 'an orchestra with violins and a drum on a stage', art: g('', dark(), stage(200),
    ...[80, 150, 220, 290].map((x, i) => g('', at(x, 260, 0.7, bust({ shirt: C.dark, style: i % 2 ? 'bun' : 'short', mouth: 'small', eyes: 'closed' })), p(`M${x - 20} ${190}L${x + 20} ${170}`, 'none', 3, { stroke: C.tan2 }), e(x - 6, 190, 12, 8, C.brown, 1.6))),
    c(350, 200, 30, C.brick, 2.2), note(110, 70), note(250, 60, 0.8)) },
  { word: 'dirigent', alt: 'a conductor with a baton, seen from behind, arms raised', art: g('', dark(), spot(200), stage(), stand(200, 236, 0.7, man({ jacket: C.dark, sleeve: C.dark, trousers: C.dark })),
    p('M240 120L290 70', 'none', 3, { stroke: C.white }), note(90, 80), note(320, 120, 0.8)) },
  { word: 'zanger', alt: 'a man singing into a microphone', art: g('', dark(), spot(200), at(200, 300, 1.05, bust({ shirt: C.blue2, mouth: 'o', eyes: 'closed', brows: 'raised' })), r(234, 196, 12, 30, C.grey2, 1.6, { rx: 6 }), note(100, 90), note(310, 80, 0.9)) },
  { word: 'zangeres', alt: 'a woman singing on stage', art: g('', dark(), spot(200), at(200, 300, 1.05, bust({ style: 'long', hair: C.tan2, shirt: C.purple, mouth: 'o', eyes: 'closed', brows: 'raised' })), note(100, 90), note(310, 80, 0.9)) },
  { word: 'optreden', alt: 'a band playing a live concert under bright lights', art: g('', dark(), spot(120), spot(280), stage(), stand(120, 232, 0.55, man({ jacket: C.brick, sleeve: C.brick })), stand(280, 232, 0.55, woman({ top: C.yellow2 })),
    e(150, 160, 18, 12, C.tan2, 1.8), p('M150 160L190 130', 'none', 3), note(200, 70)) },
  { word: 'repetitie', alt: 'two actors reading their scripts at a rehearsal', art: g('', r(0, 0, 400, 300, '#e6dfcc', 0, { stroke: 'none' }), shadow(200, 272, 150), stand(130, 272, 0.75, man()), stand(270, 272, 0.75, woman()),
    r(150, 140, 30, 40, C.white, 1.6), r(222, 140, 30, 40, C.white, 1.6), marks('M154 150H176M154 158H172M226 150H248M226 158H244', C.grey, 1.4)) },
  { word: 'regisseur', alt: 'a director with a megaphone sitting in a folding chair', art: g('', r(0, 0, 400, 300, '#e6dfcc', 0, { stroke: 'none' }), shadow(200, 270, 120),
    p('M150 200H250V214H150ZM160 214L240 266M240 214L160 266', C.dark, 2.4), r(150, 130, 100, 50, C.dark, 2), at(200, 210, 0.8, bust({ shirt: C.rust, mouth: 'o', brows: 'raised' })), p('M240 100L300 80V140L240 120Z', C.yellow2, 2.2)) },
  { word: 'decor', alt: 'painted stage scenery of a house and a tree', art: g('', dark(), stage(), r(60, 60, 280, 160, C.water, 2.4), p('M90 220V140L150 100L210 140V220Z', C.tan3, 2.2), r(130, 170, 30, 50, C.brown, 1.6),
    p('M280 220V160', 'none', 8, { stroke: C.brown }), c(280, 140, 34, C.green3, 2.2)) },
  { word: 'kostuum', alt: 'a fancy costume with a hat hanging on a rail', art: g('', r(0, 0, 400, 300, '#e6dfcc', 0, { stroke: 'none' }), p('M80 50H320', 'none', 5), p('M200 50V70', 'none', 3),
    p('M160 80L130 110 150 250H250L270 110 240 80Q200 100 160 80Z', C.purple, 2.4), p('M150 160H250', 'none', 6, { stroke: C.yellow2 }), e(200, 70, 50, 10, C.dark, 2), p('M168 70Q170 30 200 30Q230 30 232 70', C.dark, 2), p('M226 40L250 10', 'none', 3, { stroke: C.yellow2 })) },
  { word: 'klappen', alt: 'Bram clapping his hands and smiling', art: g('', r(0, 0, 400, 300, '#f1ede4', 0, { stroke: 'none' }), at(200, 280, 0.95, bust({ shirt: C.rust, mouth: 'grin', eyes: 'happy' })), clap(200, 268)) },
];
