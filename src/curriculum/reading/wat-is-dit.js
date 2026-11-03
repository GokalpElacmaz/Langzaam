// Lesson 1 · A1 · wat-is-dit — Wat is dit?
// Reading part: the labels on Bram’s drawing of the street in Leuven, numbered as on a plan. The learner knows twenty words.
export default {
  reading: {
    type: 'reading', title: 'Een straat in Leuven',
    instruction: 'Exam style, A1: Bram has drawn the street in Leuven and written a label next to each number, the way a plan or a picture in a textbook is labelled. Read the labels and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Leuven. Dit is een straat. 1: Dit is een huis. 2: Dit is de deur. 3: Dit is het raam. 4: Dit is een boom.', en: 'Leuven. This is a street. 1: This is a house. 2: This is the door. 3: This is the window. 4: This is a tree.' },
      { nl: '5: Dit is een bank. 6: Dit is een auto. 7: Dit is een man: Bram. 8: Dit is een vrouw: Lotte. 9: Dit is een kind.', en: '5: This is a bench. 6: This is a car. 7: This is a man: Bram. 8: This is a woman: Lotte. 9: This is a child.' },
      { nl: 'Is 5 een auto? Nee, dit is geen auto. Dit is een bank. En 9? Is dit een man? Nee, dit is geen man. Dit is een kind.', en: 'Is 5 a car? No, this is not a car. This is a bench. And 9? Is this a man? No, this is not a man. This is a child.' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat is 2?', choices: ['de deur', 'het raam', 'de boom'], answer: 'de deur' },
      { paragraph: 0, nl: 'Wat is 1?', answer: 'Dit is een huis.', accept: ['Een huis.', 'Het huis.', 'Dit is het huis.', '1 is een huis.', 'Een huis'] },
      { paragraph: 1, nl: 'Wat is Lotte?', choices: ['een vrouw', 'een man', 'een kind'], answer: 'een vrouw' },
      { paragraph: 2, nl: 'Is 5 een auto?', answer: 'Nee, dit is geen auto.', accept: ['Nee.', 'Nee', 'Dit is geen auto.', 'Nee, dit is een bank.', 'Nee, 5 is een bank.', 'Nee, dit is geen auto, dit is een bank.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the labels on the drawing with a full Dutch sentence.',
      items: [
        { nl: 'Wat is 4?', answer: 'Dit is een boom.', accept: ['Een boom.', 'De boom.', 'Dit is de boom.', '4 is een boom.'] },
        { nl: 'Wat is 3?', answer: 'Dit is het raam.', accept: ['Het raam.', 'Een raam.', 'Dit is een raam.', '3 is het raam.'] },
        { nl: 'Is 6 een bank?', answer: 'Nee, dit is geen bank.', accept: ['Nee.', 'Dit is geen bank.', 'Nee, dit is een auto.', 'Nee, 6 is een auto.', 'Nee, dit is geen bank, dit is een auto.'] },
        { nl: 'Is Bram een man?', answer: 'Ja, Bram is een man.', accept: ['Ja.', 'Bram is een man.', 'Ja, dit is een man.', 'Ja, 7 is een man.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: geen (make it negative with geen), vraag (turn it into a yes/no question).',
      items: [
        { nl: 'Dit is een boom.', task: 'geen', answer: 'Dit is geen boom.' },
        { nl: 'Dit is de deur.', task: 'vraag', answer: 'Is dit de deur?' },
        { nl: 'Dit is een kind.', task: 'geen', answer: 'Dit is geen kind.' },
        { nl: 'Dit is een auto.', task: 'vraag', answer: 'Is dit een auto?' },
      ],
    },
  ],
};
