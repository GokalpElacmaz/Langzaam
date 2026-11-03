// Lesson 20 · A1 · a1-spullen — Vier borden en twee kommen
// Reading part: a note Lotte leaves on the kitchen table for Bram, with a short shopping list at the end. Flemish setting (Leuven).
export default {
  reading: {
    type: 'reading', title: 'Een briefje op de tafel',
    instruction: 'Exam style, A1: a note Lotte leaves on the kitchen table for Bram, with a short shopping list at the end. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the numbers and the colours. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Bram, ik ben in de stad. Het pakket is in de keuken, op de tafel. De doos is vol: er zijn vier borden, vier koppen en twee kommen in de doos. De borden zijn wit, de koppen zijn blauw en de kommen zijn groen.', en: 'Bram, I am in town. The parcel is in the kitchen, on the table. The box is full: there are four plates, four cups and two bowls in the box. The plates are white, the cups are blue and the bowls are green.' },
      { nl: 'Het mes, de vorken en de lepels zijn in de kast. De pan is op het fornuis. De pan is vuil! De schone handdoeken zijn in de badkamer, in de mand.', en: 'The knife, the forks and the spoons are in the cupboard. The pan is on the cooker. The pan is dirty! The clean towels are in the bathroom, in the basket.' },
      { nl: 'Winkel: zeep, melk, boter, kaas en brood. Wij hebben geen zeep en geen melk. Lotte', en: 'Shop: soap, milk, butter, cheese and bread. We have no soap and no milk. Lotte' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief', 'een boek', 'een krant'], answer: 'een brief' },
      { paragraph: 0, nl: 'Waar is het pakket?', answer: 'Het pakket is in de keuken, op de tafel.', accept: ['In de keuken.', 'Op de tafel.', 'In de keuken, op de tafel.', 'Het pakket is in de keuken.', 'Het pakket is op de tafel.', 'Het is in de keuken.', 'Het is op de tafel.'] },
      { paragraph: 0, nl: 'Hoeveel kommen zijn er in de doos?', choices: ['twee', 'vier', 'één'], answer: 'twee' },
      { paragraph: 1, nl: 'Is de pan schoon?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 1, nl: 'Waar zijn de handdoeken?', answer: 'De handdoeken zijn in de badkamer, in de mand.', accept: ['In de badkamer.', 'In de mand.', 'In de badkamer, in de mand.', 'De handdoeken zijn in de badkamer.', 'De handdoeken zijn in de mand.', 'Ze zijn in de badkamer.', 'Ze zijn in de mand.'] },
      { paragraph: 2, nl: 'Hebben Bram en Lotte melk?', answer: 'Nee, zij hebben geen melk.', accept: ['Nee.', 'Nee', 'Zij hebben geen melk.', 'Nee, ze hebben geen melk.', 'Nee, wij hebben geen melk.', 'Nee, er is geen melk.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Lotte’s note with a full Dutch sentence.',
      items: [
        { nl: 'Zijn de borden blauw?', answer: 'Nee, de borden zijn wit.', accept: ['De borden zijn wit.', 'Nee, de borden zijn niet blauw.', 'Nee, ze zijn wit.', 'Nee, de borden zijn wit'] },
        { nl: 'Waar is de pan?', answer: 'De pan is op het fornuis.', accept: ['Op het fornuis.', 'De pan is op het fornuis', 'Hij is op het fornuis.'] },
        { nl: 'Is de doos leeg?', answer: 'Nee, de doos is vol.', accept: ['De doos is vol.', 'Nee, de doos is niet leeg.', 'Nee, hij is vol.', 'Nee, de doos is vol'] },
        { nl: 'Hoeveel borden zijn er in de doos?', answer: 'Er zijn vier borden in de doos.', accept: ['Vier borden.', 'Vier.', 'Er zijn vier borden.', 'In de doos zijn vier borden.', 'Er zijn vier borden in de doos'] },
        { nl: 'Waar is Lotte?', answer: 'Lotte is in de stad.', accept: ['In de stad.', 'Zij is in de stad.', 'Ze is in de stad.', 'Lotte is in de stad'] },
        { nl: 'Hebben Bram en Lotte zeep?', answer: 'Nee, zij hebben geen zeep.', accept: ['Nee.', 'Zij hebben geen zeep.', 'Ze hebben geen zeep.', 'Nee, ze hebben geen zeep.', 'Nee, er is geen zeep.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: meervoud (put the noun and the verb in the plural), niet (make it negative with niet), geen (negative with geen), vraag (turn it into a yes/no question), wij (change the subject to wij).',
      items: [
        { nl: 'Het bord is wit.', task: 'meervoud', answer: 'De borden zijn wit.' },
        { nl: 'De kom is leeg.', task: 'meervoud', answer: 'De kommen zijn leeg.' },
        { nl: 'Er is een lepel op de tafel.', task: 'geen', answer: 'Er is geen lepel op de tafel.' },
        { nl: 'De pan is schoon.', task: 'niet', answer: 'De pan is niet schoon.' },
        { nl: 'Bram kookt rijst.', task: 'vraag', answer: 'Kookt Bram rijst?' },
        { nl: 'Ik pak twee kommen.', task: 'wij', answer: 'Wij pakken twee kommen.' },
      ],
    },
  ],
};
