// Lesson 9 · A1 · ik-heb — Ik heb een hond
// Reading part: a postcard from Emma, Lotte’s best friend, who is staying in the Netherlands. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Emma in Nederland',
    instruction: 'Exam style, A1: Emma, Lotte’s best friend, is staying in the Netherlands and sends Lotte a postcard. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch what Emma has and does not have. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Lotte! Ik ben in Nederland. Nederland is mooi, maar ik ben moe. Ik heb een fiets en ik loop ook. Mijn fiets is oud, maar hij is mooi.', en: 'Lotte! I am in the Netherlands. The Netherlands is beautiful, but I am tired. I have a bike and I walk too. My bike is old, but it is beautiful.' },
      { nl: 'Ik woon in een klein huis. Het huis heeft een grote tuin en een kleine keuken. In de tuin zit een kat. Hij is niet mijn kat, maar hij is lief! Ik heb geen hond en geen kat.', en: 'I live in a small house. The house has a big garden and a small kitchen. A cat is sitting in the garden. He is not my cat, but he is sweet! I have no dog and no cat.' },
      { nl: 'Ik werk niet. Ik leer en ik slaap. Ik heb mijn boek, mijn telefoon en mijn jas. Maar waar is mijn sleutel? Is hij in mijn tas? Nee! Ben jij thuis, Lotte? Emma', en: 'I am not working. I study and I sleep. I have my book, my phone and my coat. But where is my key? Is it in my bag? No! Are you at home, Lotte? Emma' },
    ],
    items: [
      { paragraph: 0, nl: 'Waar is Emma?', choices: ['in Nederland', 'in Leuven', 'in Brussel'], answer: 'in Nederland' },
      { paragraph: 0, nl: 'Heeft Emma een fiets?', answer: 'Ja, Emma heeft een fiets.', accept: ['Ja.', 'Ja', 'Emma heeft een fiets.', 'Ja, zij heeft een fiets.', 'Zij heeft een fiets.', 'Ja, zij heeft een oude fiets.'] },
      { paragraph: 1, nl: 'Is de tuin groot?', choices: ['Ja', 'Nee'], answer: 'Ja' },
      { paragraph: 1, nl: 'Heeft Emma een hond?', answer: 'Nee, Emma heeft geen hond.', accept: ['Nee.', 'Nee', 'Emma heeft geen hond.', 'Nee, zij heeft geen hond.', 'Zij heeft geen hond.', 'Nee, zij heeft geen hond en geen kat.'] },
      { paragraph: 2, nl: 'Wat heeft Emma niet?', choices: ['de sleutel', 'de telefoon', 'het boek'], answer: 'de sleutel' },
      { paragraph: 2, nl: 'Werkt Emma?', answer: 'Nee, Emma werkt niet.', accept: ['Nee.', 'Nee', 'Emma werkt niet.', 'Nee, zij werkt niet.', 'Zij werkt niet.', 'Nee, zij leert en zij slaapt.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the postcard and about Bram and Lotte with a full Dutch sentence.',
      items: [
        { nl: 'Is de fiets nieuw?', answer: 'Nee, de fiets is oud.', accept: ['Nee.', 'De fiets is oud.', 'Nee, hij is oud.', 'Nee, de fiets is niet nieuw.', 'Nee, de fiets is oud, maar hij is mooi.'] },
        { nl: 'Is het huis groot?', answer: 'Nee, het huis is klein.', accept: ['Nee.', 'Het huis is klein.', 'Nee, het is klein.', 'Nee, het huis is niet groot.'] },
        { nl: 'Is de kat in de tuin lief?', answer: 'Ja, de kat is lief.', accept: ['Ja.', 'De kat is lief.', 'Ja, hij is lief.', 'Hij is lief.'] },
        { nl: 'Heeft Bram een fiets of een hond?', answer: 'Bram heeft een hond.', accept: ['Een hond.', 'Hij heeft een hond.', 'Bram heeft een hond, Max.', 'Bram heeft een grote hond.', 'Een grote hond.', 'Een hond'] },
        { nl: 'Heeft Lotte een kat?', answer: 'Ja, Lotte heeft een kat.', accept: ['Ja.', 'Lotte heeft een kat.', 'Ja, zij heeft een kat.', 'Ja, zij heeft een kleine kat.', 'Zij heeft een kat.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: geen (make it negative with geen), niet (negative with niet), vraag (turn it into a yes/no question), wij or hij (change the subject to wij or hij and adapt the verb).',
      items: [
        { nl: 'Ik heb een hond.', task: 'geen', answer: 'Ik heb geen hond.' },
        { nl: 'Emma heeft een fiets.', task: 'vraag', answer: 'Heeft Emma een fiets?' },
        { nl: 'Ik heb een kat.', task: 'wij', answer: 'Wij hebben een kat.' },
        { nl: 'Mijn sleutel is in mijn tas.', task: 'niet', answer: 'Mijn sleutel is niet in mijn tas.' },
        { nl: 'Ik heb een telefoon.', task: 'hij', answer: 'Hij heeft een telefoon.' },
        { nl: 'Dit is een boek.', task: 'geen', answer: 'Dit is geen boek.' },
      ],
    },
  ],
};
