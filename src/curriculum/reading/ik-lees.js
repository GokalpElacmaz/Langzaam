// Lesson 13 · A1 · ik-lees — Wat eet je graag?
// Reading part: an exchange of text messages between Bram, in town in Leuven, and Lotte at home.
export default {
  reading: {
    type: 'reading', title: 'Koffie of thee?',
    instruction: 'Exam style, A1: Bram is in town in Leuven and sends Lotte a text message; she answers from home. Read the four messages and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch who eats and drinks what, always or never. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Bram: Lotte, ik ben in Leuven. Ik drink koffie en ik eet brood en kaas. Ik lees mijn boek. Drink jij thee?', en: 'Bram: Lotte, I am in Leuven. I am drinking coffee and eating bread and cheese. I am reading my book. Are you drinking tea?' },
      { nl: 'Lotte: Ja, ik drink thee. Ik drink nooit koffie! Ik eet een appel. Ik schrijf en ik leer. Ik werk altijd thuis. Is het brood oud?', en: 'Lotte: Yes, I am drinking tea. I never drink coffee! I am eating an apple. I am writing and studying. I always work at home. Is the bread old?' },
      { nl: 'Bram: Nee, het brood is niet oud. De kaas is oud: ik eet graag oude kaas! Max slaapt. Hij eet niet en hij drinkt water.', en: 'Bram: No, the bread is not old. The cheese is old: I like eating aged cheese! Max is asleep. He is not eating and he drinks water.' },
      { nl: 'Lotte: Max eet altijd! Ik lees graag, maar ik lees niet: ik werk. Ik ben moe. Kook jij? Bram: Ja, ik kook graag. En ik eet nooit een appel!', en: 'Lotte: Max always eats! I like reading, but I am not reading: I am working. I am tired. Will you cook? Bram: Yes, I like cooking. And I never eat an apple!' },
    ],
    items: [
      { paragraph: 0, nl: 'Waar is Bram?', choices: ['in Leuven', 'thuis', 'in Brussel'], answer: 'in Leuven' },
      { paragraph: 0, nl: 'Wat drinkt Bram?', answer: 'Bram drinkt koffie.', accept: ['Koffie.', 'Koffie', 'Hij drinkt koffie.', 'Bram drinkt koffie'] },
      { paragraph: 1, nl: 'Drinkt Lotte koffie?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 1, nl: 'Wat eet Lotte?', answer: 'Lotte eet een appel.', accept: ['Een appel.', 'Een appel', 'Zij eet een appel.', 'Lotte eet een appel'] },
      { paragraph: 2, nl: 'Wat is oud?', choices: ['de kaas', 'het brood', 'het water'], answer: 'de kaas' },
      { paragraph: 3, nl: 'Kookt Bram graag?', answer: 'Ja, Bram kookt graag.', accept: ['Ja.', 'Ja', 'Bram kookt graag.', 'Ja, hij kookt graag.', 'Hij kookt graag.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the messages with a full Dutch sentence.',
      items: [
        { nl: 'Wat leest Bram?', answer: 'Bram leest een boek.', accept: ['Een boek.', 'Een boek', 'Hij leest een boek.', 'Bram leest zijn boek.', 'Hij leest zijn boek.'] },
        { nl: 'Drinkt Lotte koffie of thee?', answer: 'Lotte drinkt thee.', accept: ['Thee.', 'Thee', 'Zij drinkt thee.', 'Lotte drinkt thee'] },
        { nl: 'Eet Bram graag oude kaas?', answer: 'Ja, Bram eet graag oude kaas.', accept: ['Ja.', 'Bram eet graag oude kaas.', 'Ja, hij eet graag oude kaas.', 'Hij eet graag oude kaas.'] },
        { nl: 'Wat drinkt Max?', answer: 'Max drinkt water.', accept: ['Water.', 'Water', 'Hij drinkt water.', 'Max drinkt water'] },
        { nl: 'Werkt Lotte thuis?', answer: 'Ja, Lotte werkt altijd thuis.', accept: ['Ja.', 'Lotte werkt thuis.', 'Ja, Lotte werkt thuis.', 'Ja, zij werkt thuis.', 'Ja, zij werkt altijd thuis.', 'Zij werkt altijd thuis.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: niet or geen (make it negative with niet or geen), vraag (turn it into a yes/no question), wij or hij (change the subject and adapt the verb), nooit (replace altijd with nooit).',
      items: [
        { nl: 'Ik drink koffie.', task: 'geen', answer: 'Ik drink geen koffie.' },
        { nl: 'Lotte leest graag.', task: 'vraag', answer: 'Leest Lotte graag?' },
        { nl: 'Ik eet brood.', task: 'wij', answer: 'Wij eten brood.' },
        { nl: 'Ik lees altijd.', task: 'nooit', answer: 'Ik lees nooit.' },
        { nl: 'Ik schrijf een boek.', task: 'hij', answer: 'Hij schrijft een boek.' },
        { nl: 'Bram drinkt graag thee.', task: 'niet', answer: 'Bram drinkt niet graag thee.' },
      ],
    },
  ],
};
