// Lesson 5 · A1 · a1-thuis — Een kamer in huis
// Reading part: a house described on a card, the way a small advert or a label on a plan would. Model for A1.
export default {
  reading: {
    type: 'reading', title: 'Een huis in Leuven',
    instruction: 'Exam style, A1: a short card that describes a house, line by line. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Leuven: een oud huis. Het huis is groot en mooi. De straat is klein.', en: 'Leuven: an old house. The house is big and beautiful. The street is small.' },
      { nl: 'De woonkamer is groot. De keuken is klein en nieuw. De slaapkamer is groot. De badkamer is nieuw: de douche is nieuw en het toilet is ook nieuw.', en: 'The living room is big. The kitchen is small and new. The bedroom is big. The bathroom is new: the shower is new and the toilet is new too.' },
      { nl: 'Het balkon is klein. De tuin is groot en mooi. Dit is geen nieuw huis, dit is een oud huis. Wij zijn blij.', en: 'The balcony is small. The garden is big and beautiful. This is not a new house, this is an old house. We are happy.' },
    ],
    items: [
      { paragraph: 0, nl: 'Is het huis nieuw?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 0, nl: 'Is het huis mooi?', answer: 'Ja, het huis is mooi.', accept: ['Ja.', 'Ja', 'Het huis is mooi.', 'Ja, het is mooi.'] },
      { paragraph: 1, nl: 'Wat is klein en nieuw?', choices: ['de keuken', 'de woonkamer', 'de slaapkamer'], answer: 'de keuken' },
      { paragraph: 1, nl: 'Is de slaapkamer groot?', answer: 'Ja, de slaapkamer is groot.', accept: ['Ja.', 'Ja', 'De slaapkamer is groot.', 'Ja, de slaapkamer is groot'] },
      { paragraph: 2, nl: 'Is de tuin klein?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 2, nl: 'Is het balkon groot?', answer: 'Nee, het balkon is klein.', accept: ['Nee.', 'Nee', 'Het balkon is klein.', 'Nee, het is klein.', 'Nee, het balkon is niet groot.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the house with a full Dutch sentence.',
      items: [
        { nl: 'Is de keuken groot?', answer: 'Nee, de keuken is klein.', accept: ['De keuken is klein.', 'Nee, de keuken is niet groot.', 'Nee, de keuken is klein'] },
        { nl: 'Is de douche nieuw?', answer: 'Ja, de douche is nieuw.', accept: ['De douche is nieuw.', 'Ja, de douche is nieuw'] },
        { nl: 'Is de tuin groot?', answer: 'Ja, de tuin is groot.', accept: ['De tuin is groot.', 'Ja, de tuin is groot', 'Ja, de tuin is groot en mooi.'] },
        { nl: 'Is het huis nieuw?', answer: 'Nee, het huis is oud.', accept: ['Nee, het huis is niet nieuw.', 'Het huis is oud.', 'Nee, het is oud.', 'Nee, het huis is oud'] },
        { nl: 'Is de woonkamer klein?', answer: 'Nee, de woonkamer is groot.', accept: ['De woonkamer is groot.', 'Nee, de woonkamer is niet klein.', 'Nee, de woonkamer is groot'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: niet (make it negative with niet), geen (negative with geen), vraag (turn it into a yes/no question), wij (change the subject to wij).',
      items: [
        { nl: 'Het huis is nieuw.', task: 'niet', answer: 'Het huis is niet nieuw.' },
        { nl: 'Dit is een tuin.', task: 'geen', answer: 'Dit is geen tuin.' },
        { nl: 'De lamp is mooi.', task: 'vraag', answer: 'Is de lamp mooi?' },
        { nl: 'Ik ben moe.', task: 'wij', answer: 'Wij zijn moe.' },
        { nl: 'De stoel is oud.', task: 'vraag', answer: 'Is de stoel oud?' },
        { nl: 'Dit is een badkamer.', task: 'geen', answer: 'Dit is geen badkamer.' },
      ],
    },
  ],
};
