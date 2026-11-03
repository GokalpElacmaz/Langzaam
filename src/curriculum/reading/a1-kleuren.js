// Lesson 12 · A1 · practice · a1-kleuren — Een rode jas, een leeg huis
// Reading part: a card from Emma describing her new house in the Netherlands, room by room and colour by colour. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Mijn nieuwe huis',
    instruction: 'Exam style, A1: Emma, who is staying in the Netherlands, describes her new house to Lotte on a card — the colours, what is full or empty, what is broken. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Lotte, dit is mijn nieuwe huis in Nederland! De deur is rood en het raam is groot. De muur is wit. Het huis is oud, maar het is schoon.', en: 'Lotte, this is my new house in the Netherlands! The door is red and the window is big. The wall is white. The house is old, but it is clean.' },
      { nl: 'De keuken is licht en geel. De kast in de keuken is vol. De slaapkamer is klein en donker. Het bed is zacht. De lamp is kapot!', en: 'The kitchen is bright and yellow. The cupboard in the kitchen is full. The bedroom is small and dark. The bed is soft. The lamp is broken!' },
      { nl: 'In de tuin is een bank. De bank is groen. De tuin is klein, maar mooi. Mijn fiets is blauw. Mijn fiets is vuil, maar hij is niet kapot.', en: 'In the garden there is a bench. The bench is green. The garden is small, but beautiful. My bike is blue. My bike is dirty, but it is not broken.' },
      { nl: 'Mijn portemonnee is leeg! Ik heb een nieuwe jas: hij is zwart. En mijn rugzak is paars. Emma', en: 'My wallet is empty! I have a new coat: it is black. And my backpack is purple. Emma' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat is rood?', choices: ['de deur', 'het raam', 'de muur'], answer: 'de deur' },
      { paragraph: 0, nl: 'Is het huis nieuw?', answer: 'Nee, het huis is oud.', accept: ['Nee.', 'Nee', 'Het huis is oud.', 'Nee, het is oud.', 'Nee, het huis is niet nieuw.', 'Nee, het huis is oud, maar het is schoon.'] },
      { paragraph: 1, nl: 'Wat is kapot?', choices: ['de lamp', 'het bed', 'de kast'], answer: 'de lamp' },
      { paragraph: 1, nl: 'Is de kast leeg?', answer: 'Nee, de kast is vol.', accept: ['Nee.', 'Nee', 'De kast is vol.', 'Nee, de kast is niet leeg.', 'Nee, hij is vol.'] },
      { paragraph: 2, nl: 'Is de fiets kapot?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 3, nl: 'Is de portemonnee vol?', answer: 'Nee, de portemonnee is leeg.', accept: ['Nee.', 'Nee', 'De portemonnee is leeg.', 'Nee, hij is leeg.', 'Nee, de portemonnee is niet vol.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Emma’s house with a full Dutch sentence.',
      items: [
        { nl: 'Is de muur wit?', answer: 'Ja, de muur is wit.', accept: ['Ja.', 'De muur is wit.', 'Ja, hij is wit.', 'Hij is wit.'] },
        { nl: 'Is de keuken donker?', answer: 'Nee, de keuken is licht.', accept: ['Nee.', 'De keuken is licht.', 'Nee, de keuken is niet donker.', 'Nee, de keuken is licht en geel.', 'Nee, ze is licht.'] },
        { nl: 'Is het bed hard?', answer: 'Nee, het bed is zacht.', accept: ['Nee.', 'Het bed is zacht.', 'Nee, het is zacht.', 'Nee, het bed is niet hard.'] },
        { nl: 'Is de fiets schoon?', answer: 'Nee, de fiets is vuil.', accept: ['Nee.', 'De fiets is vuil.', 'Nee, hij is vuil.', 'Nee, de fiets is niet schoon.'] },
        { nl: 'Is de nieuwe jas zwart?', answer: 'Ja, de jas is zwart.', accept: ['Ja.', 'De jas is zwart.', 'Ja, hij is zwart.', 'Ja, de nieuwe jas is zwart.', 'Hij is zwart.'] },
        { nl: 'Is de rugzak paars of roze?', answer: 'De rugzak is paars.', accept: ['Paars.', 'Paars', 'Hij is paars.', 'De rugzak is paars'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: niet (make it negative with niet), geen (negative with geen), vraag (turn it into a yes/no question), wij or zij (change the subject to wij or zij — she — and adapt the verb).',
      items: [
        { nl: 'De lamp is kapot.', task: 'niet', answer: 'De lamp is niet kapot.' },
        { nl: 'Ik heb een rode jas.', task: 'geen', answer: 'Ik heb geen rode jas.' },
        { nl: 'De deur is rood.', task: 'vraag', answer: 'Is de deur rood?' },
        { nl: 'Ik heb een blauwe fiets.', task: 'wij', answer: 'Wij hebben een blauwe fiets.' },
        { nl: 'Ik heb een witte trui.', task: 'zij', answer: 'Zij heeft een witte trui.', accept: ['Zij hebben een witte trui.'] },
        { nl: 'De kast is vol.', task: 'vraag', answer: 'Is de kast vol?' },
      ],
    },
  ],
};
