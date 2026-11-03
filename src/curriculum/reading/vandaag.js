// Lesson 16 · A1 · vandaag — Vandaag ga ik naar het park
// Reading part: text messages between Tom, Lotte’s brother in Antwerpen, and Lotte in Leuven. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Vandaag kom ik naar Leuven',
    instruction: 'Exam style, A1: Tom, Lotte’s brother, lives in Antwerpen and is coming to Leuven today; he and Lotte exchange text messages. Read them and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch who goes where, today and tomorrow, and how. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Tom: Lotte, vandaag kom ik naar Leuven! Ik ga met de trein. Ik ben nu in Antwerpen, op het station. Ben jij thuis?', en: 'Tom: Lotte, today I am coming to Leuven! I am going by train. I am in Antwerp now, at the station. Are you at home?' },
      { nl: 'Lotte: Ja, ik ben thuis. Ik werk, maar ik kom naar het station. Bram werkt vandaag in Brussel. Hij komt ook met de trein.', en: 'Lotte: Yes, I am at home. I am working, but I will come to the station. Bram is working in Brussels today. He is coming by train too.' },
      { nl: 'Tom: Mooi! Dan gaan wij naar het park met Max. En dan ga ik naar de winkel: ik heb geen brood en geen kaas thuis.', en: 'Tom: Great! Then we go to the park with Max. And then I go to the shop: I have no bread and no cheese at home.' },
      { nl: 'Lotte: In Leuven is een grote winkel. Morgen gaan wij naar de stad: Bram werkt morgen niet. Komt Emma ook? Tom: Nee, Emma werkt. Ik kom nu!', en: 'Lotte: In Leuven there is a big shop. Tomorrow we go into town: Bram is not working tomorrow. Is Emma coming too? Tom: No, Emma is working. I am coming now!' },
    ],
    items: [
      { paragraph: 0, nl: 'Waar is Tom nu?', choices: ['in Antwerpen', 'in Leuven', 'in Brussel'], answer: 'in Antwerpen' },
      { paragraph: 0, nl: 'Gaat Tom met de auto naar Leuven?', answer: 'Nee, Tom gaat met de trein.', accept: ['Nee.', 'Nee', 'Tom gaat met de trein.', 'Nee, hij gaat met de trein.', 'Hij gaat met de trein.', 'Nee, met de trein.', 'Met de trein.'] },
      { paragraph: 1, nl: 'Waar werkt Bram vandaag?', choices: ['in Brussel', 'thuis', 'in Leuven'], answer: 'in Brussel' },
      { paragraph: 2, nl: 'Gaan Tom en Lotte naar het park?', answer: 'Ja, zij gaan naar het park.', accept: ['Ja.', 'Ja', 'Zij gaan naar het park.', 'Ja, zij gaan naar het park met Max.', 'Ja, Tom en Lotte gaan naar het park.', 'Tom en Lotte gaan naar het park.', 'Ja, ze gaan met Max naar het park.'] },
      { paragraph: 3, nl: 'Werkt Bram morgen?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 3, nl: 'Komt Emma morgen ook?', answer: 'Nee, Emma werkt.', accept: ['Nee.', 'Nee', 'Emma werkt.', 'Nee, zij werkt.', 'Nee, Emma komt niet.', 'Nee, zij komt niet.', 'Nee, Emma werkt morgen.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the messages with a full Dutch sentence.',
      items: [
        { nl: 'Woont Tom in Leuven?', answer: 'Nee, Tom woont in Antwerpen.', accept: ['Nee.', 'Tom woont in Antwerpen.', 'Nee, hij woont in Antwerpen.', 'Hij woont in Antwerpen.', 'Nee, in Antwerpen.'] },
        { nl: 'Komt Bram met de trein?', answer: 'Ja, Bram komt met de trein.', accept: ['Ja.', 'Bram komt met de trein.', 'Ja, hij komt met de trein.', 'Hij komt met de trein.'] },
        { nl: 'Wat heeft Tom niet thuis?', answer: 'Tom heeft geen brood en geen kaas.', accept: ['Brood en kaas.', 'Geen brood en geen kaas.', 'Hij heeft geen brood en geen kaas.', 'Tom heeft geen brood en geen kaas thuis.', 'Hij heeft geen brood en geen kaas thuis.', 'Brood en kaas'] },
        { nl: 'Gaan Lotte en Tom morgen naar de stad?', answer: 'Ja, morgen gaan zij naar de stad.', accept: ['Ja.', 'Ja, zij gaan morgen naar de stad.', 'Zij gaan morgen naar de stad.', 'Morgen gaan zij naar de stad.', 'Ja, zij gaan naar de stad.', 'Ja, Lotte en Tom gaan morgen naar de stad.'] },
        { nl: 'Werkt Lotte thuis of in Brussel?', answer: 'Lotte werkt thuis.', accept: ['Thuis.', 'Thuis', 'Zij werkt thuis.', 'Lotte werkt thuis'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: morgen or vandaag (start the sentence with that word and put the verb second), vraag (turn it into a yes/no question), niet (make it negative with niet), wij or hij (change the subject and adapt the verb).',
      items: [
        { nl: 'Ik ga naar het park.', task: 'morgen', answer: 'Morgen ga ik naar het park.', accept: ['Ik ga morgen naar het park.'] },
        { nl: 'Bram komt met de trein.', task: 'vraag', answer: 'Komt Bram met de trein?' },
        { nl: 'Ik ga naar de winkel.', task: 'wij', answer: 'Wij gaan naar de winkel.' },
        { nl: 'Lotte gaat naar school.', task: 'niet', answer: 'Lotte gaat niet naar school.' },
        { nl: 'Tom werkt in de stad.', task: 'vandaag', answer: 'Vandaag werkt Tom in de stad.', accept: ['Tom werkt vandaag in de stad.'] },
        { nl: 'Ik kom naar het station.', task: 'hij', answer: 'Hij komt naar het station.' },
      ],
    },
  ],
};
