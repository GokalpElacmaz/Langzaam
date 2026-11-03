// Lesson 3 · A1 · ik-ben — Ik ben moe
// Reading part: the captions Lotte writes under her photos — a name card for herself, then Bram, the old man, the child
// and a street in the Netherlands. The learner knows forty words.
export default {
  reading: {
    type: 'reading', title: 'Dit is Bram',
    instruction: 'Exam style, A1: Lotte has written a caption under each photo in her album — first herself, then Bram, the old man, the child and a street in the Netherlands. Read the captions and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Ik ben Lotte. Ik ben jong en blij. Ik ben niet moe. Bram. Hij is jong en lief. Hij is moe!', en: 'I am Lotte. I am young and happy. I am not tired. Bram. He is young and sweet. He is tired!' },
      { nl: 'De man. Hij is oud en lief. Hij is niet ziek. Het kind. Het is klein en blij.', en: 'The man. He is old and kind. He is not ill. The child. It is small and happy.' },
      { nl: 'Een straat. Nederland! De straat is mooi. Het huis is oud en klein. De boom is groot.', en: 'A street. The Netherlands! The street is beautiful. The house is old and small. The tree is big.' },
    ],
    items: [
      { paragraph: 0, nl: 'Is Lotte moe?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 0, nl: 'Is Bram moe?', answer: 'Ja, Bram is moe.', accept: ['Ja.', 'Ja', 'Bram is moe.', 'Ja, hij is moe.', 'Hij is moe.'] },
      { paragraph: 1, nl: 'De man is …', choices: ['oud en lief', 'jong en ziek', 'klein en moe'], answer: 'oud en lief' },
      { paragraph: 2, nl: 'Is het huis nieuw?', answer: 'Nee, het huis is oud.', accept: ['Nee.', 'Nee', 'Het huis is oud.', 'Nee, het is oud.', 'Nee, het huis is niet nieuw.', 'Nee, het huis is oud en klein.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the photos with a full Dutch sentence.',
      items: [
        { nl: 'Is Lotte blij?', answer: 'Ja, Lotte is blij.', accept: ['Ja.', 'Lotte is blij.', 'Ja, zij is blij.', 'Zij is blij.'] },
        { nl: 'Is de man ziek?', answer: 'Nee, de man is niet ziek.', accept: ['Nee.', 'De man is niet ziek.', 'Nee, hij is niet ziek.', 'Hij is niet ziek.'] },
        { nl: 'Is het kind groot?', answer: 'Nee, het kind is klein.', accept: ['Nee.', 'Het kind is klein.', 'Nee, het is klein.', 'Nee, het kind is niet groot.'] },
        { nl: 'Is de boom groot?', answer: 'Ja, de boom is groot.', accept: ['Ja.', 'De boom is groot.', 'Ja, hij is groot.', 'Hij is groot.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: niet (make it negative with niet), geen (negative with geen), vraag (turn it into a yes/no question), wij (change the subject to wij).',
      items: [
        { nl: 'Ik ben moe.', task: 'niet', answer: 'Ik ben niet moe.' },
        { nl: 'Bram is jong.', task: 'vraag', answer: 'Is Bram jong?' },
        { nl: 'Ik ben blij.', task: 'wij', answer: 'Wij zijn blij.' },
        { nl: 'Dit is een auto.', task: 'geen', answer: 'Dit is geen auto.' },
      ],
    },
  ],
};
