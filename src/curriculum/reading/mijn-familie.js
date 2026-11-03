// Lesson 21 · A1 · mijn-familie — Hoe heet jouw broer?
// Reading part: a short e-mail from Sarah, a friend of Lotte’s who lives in Nederland, describing her family. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Mijn familie in Nederland',
    instruction: 'Exam style, A1: a short e-mail with a family photo. Sarah, a friend of Lotte’s, lives in Nederland and writes about her family. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch who is who. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Lotte, hier is mijn familie in Nederland. Wij wonen in een klein huis met een grote tuin. Dit is mijn vader. Hij heet Karim. Hij is oud, maar hij is nooit moe: hij werkt in een school. Dit is mijn moeder. Zij heet Yasmine. Zij kookt graag en ze leest veel.', en: 'Lotte, here is my family in the Netherlands. We live in a small house with a big garden. This is my father. His name is Karim. He is old, but he is never tired: he works in a school. This is my mother. Her name is Yasmine. She likes cooking and she reads a lot.' },
      { nl: 'Dit is mijn zus. Zij heet Sanne en ze is jong. Ze speelt graag met onze hond in de tuin. Ik heb geen broer. Wij hebben ook een kat. De kat is zwart en wit.', en: 'This is my sister. Her name is Sanne and she is young. She likes playing with our dog in the garden. I do not have a brother. We also have a cat. The cat is black and white.' },
      { nl: 'En jouw familie, Lotte? Hoe heet jouw broer? Woont hij in Antwerpen? Kom jij met Bram naar Nederland? Sarah', en: 'And your family, Lotte? What is your brother’s name? Does he live in Antwerp? Will you come to the Netherlands with Bram? Sarah' },
    ],
    items: [
      { paragraph: 0, nl: 'Waar woont de familie?', choices: ['in Nederland', 'in België', 'in Leuven'], answer: 'in Nederland' },
      { paragraph: 0, nl: 'Hoe heet de vader?', answer: 'De vader heet Karim.', accept: ['Karim.', 'Karim', 'Hij heet Karim.', 'Haar vader heet Karim.', 'De vader heet Karim'] },
      { paragraph: 0, nl: 'Is het huis groot?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 1, nl: 'Hoe heet de zus?', answer: 'De zus heet Sanne.', accept: ['Sanne.', 'Sanne', 'Zij heet Sanne.', 'Ze heet Sanne.', 'Haar zus heet Sanne.', 'De zus heet Sanne'] },
      { paragraph: 1, nl: 'Heeft Sarah een broer?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 2, nl: 'Wie schrijft dit?', answer: 'Sarah schrijft dit.', accept: ['Sarah.', 'Sarah', 'Sarah schrijft de brief.', 'Dit is Sarah.', 'Sarah schrijft dit'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Sarah’s e-mail, or about Lotte’s family from the lesson, with a full Dutch sentence.',
      items: [
        { nl: 'Hoe heet de moeder?', answer: 'De moeder heet Yasmine.', accept: ['Yasmine.', 'Zij heet Yasmine.', 'Ze heet Yasmine.', 'Haar moeder heet Yasmine.', 'De moeder heet Yasmine'] },
        { nl: 'Is de vader moe?', answer: 'Nee, hij is nooit moe.', accept: ['Nee.', 'Nee, de vader is nooit moe.', 'Nee, hij is niet moe.', 'Hij is nooit moe.', 'De vader is nooit moe.'] },
        { nl: 'Heeft de familie een hond?', answer: 'Ja, de familie heeft een hond.', accept: ['Ja.', 'Ja, zij hebben een hond.', 'Ja, ze hebben een hond.', 'De familie heeft een hond.', 'Ja, de familie heeft een hond en een kat.'] },
        { nl: 'Leest de moeder veel?', answer: 'Ja, de moeder leest veel.', accept: ['Ja.', 'Ja, zij leest veel.', 'Ja, ze leest veel.', 'De moeder leest veel.', 'Ja, de moeder leest veel'] },
        { nl: 'Waar woont Tom?', answer: 'Tom woont in Antwerpen.', accept: ['In Antwerpen.', 'Hij woont in Antwerpen.', 'Tom woont nu in Antwerpen.', 'Tom woont in Antwerpen'] },
        { nl: 'Hoe oud is Noor?', answer: 'Noor is vijf jaar.', accept: ['Vijf jaar.', 'Vijf.', 'Zij is vijf jaar.', 'Ze is vijf jaar.', 'Noor is vijf.', 'Noor is vijf jaar'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: vraag (turn it into a yes/no question), niet (make it negative with niet), geen (negative with geen), wij or zij (change the subject to wij or to zij).',
      items: [
        { nl: 'Sarah heeft een zus.', task: 'vraag', answer: 'Heeft Sarah een zus?' },
        { nl: 'Ik heb een broer.', task: 'geen', answer: 'Ik heb geen broer.' },
        { nl: 'Haar vader werkt in een school.', task: 'niet', answer: 'Haar vader werkt niet in een school.' },
        { nl: 'Ik woon in Nederland.', task: 'wij', answer: 'Wij wonen in Nederland.' },
        { nl: 'Mijn moeder kookt graag.', task: 'zij', answer: 'Zij kookt graag.' },
        { nl: 'Hun huis is groot.', task: 'niet', answer: 'Hun huis is niet groot.' },
      ],
    },
  ],
};
