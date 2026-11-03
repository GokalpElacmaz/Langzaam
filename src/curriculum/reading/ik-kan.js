// Lesson 24 · A1 · ik-kan — Ik kan een beetje Nederlands
// Reading part: an e-mail from Ines in Nederland inviting Lotte and Bram, with the sign on the wall of her swimming pool. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Komen jullie naar Nederland?',
    instruction: 'Exam style, A1: an e-mail from Ines, Lotte’s friend in Nederland. She invites Lotte and Bram and copies the sign on the wall of her swimming pool. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch kan, wil, moet and mag. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Lotte en Bram, komen jullie naar Nederland? Jullie kunnen met de trein komen. Bram kan heel goed rijden, maar jullie hebben geen auto. Mijn vader Wouter heeft een auto en hij wil jullie helpen: hij kan jullie halen op het station.', en: 'Lotte and Bram, are you coming to the Netherlands? You can come by train. Bram can drive very well, but you have no car. My father Wouter has a car and he wants to help you: he can pick you up at the station.' },
      { nl: 'Het zwembad in onze stad is heel groot en nieuw. Jullie mogen zwemmen! Dit is het papier op de muur: Hier mag je zwemmen. Hier mag je niet eten en niet drinken. Een hond mag niet in het zwembad.', en: 'The swimming pool in our town is very big and new. You may swim! This is the sign on the wall: Here you may swim. Here you may not eat and not drink. A dog is not allowed in the swimming pool.' },
      { nl: 'Ik spreek geen Engels, maar ik wil het heel graag leren. Lotte, jij spreekt heel goed Engels. Kan jij helpen? Ik spreek Nederlands, en jullie ook. Ines', en: 'I do not speak English, but I would very much like to learn it. Lotte, you speak English very well. Can you help? I speak Dutch, and so do you. Ines' },
    ],
    items: [
      { paragraph: 0, nl: 'Hebben Lotte en Bram een auto?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 0, nl: 'Wie heeft een auto?', answer: 'Wouter heeft een auto.', accept: ['Wouter.', 'Wouter', 'Haar vader.', 'Haar vader heeft een auto.', 'Wouter, haar vader.', 'Haar vader Wouter heeft een auto.', 'De vader heeft een auto.'] },
      { paragraph: 1, nl: 'Wat mag niet in het zwembad?', choices: ['een hond', 'een kind', 'een vrouw'], answer: 'een hond' },
      { paragraph: 1, nl: 'Mag je in het zwembad eten?', answer: 'Nee, je mag hier niet eten.', accept: ['Nee.', 'Nee', 'Nee, hier mag je niet eten.', 'Nee, je mag niet eten.', 'Je mag niet eten.', 'Nee, je mag niet eten en niet drinken.', 'Nee, hier mag je niet eten en niet drinken.'] },
      { paragraph: 2, nl: 'Spreekt Ines Engels?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 2, nl: 'Wat wil Ines leren?', answer: 'Ines wil Engels leren.', accept: ['Engels.', 'Engels', 'Zij wil Engels leren.', 'Ze wil Engels leren.', 'Ines wil Engels leren', 'Ines wil heel graag Engels leren.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the e-mail, or about Bram and Lotte from the lesson, with a full Dutch sentence.',
      items: [
        { nl: 'Kan Bram goed rijden?', answer: 'Ja, Bram kan heel goed rijden.', accept: ['Ja.', 'Ja, hij kan heel goed rijden.', 'Ja, Bram kan goed rijden.', 'Ja, hij kan goed rijden.', 'Bram kan heel goed rijden.'] },
        { nl: 'Kan Lotte rijden?', answer: 'Nee, Lotte kan niet rijden.', accept: ['Nee.', 'Nee, zij kan niet rijden.', 'Nee, ze kan niet rijden.', 'Lotte kan niet rijden.'] },
        { nl: 'Is het zwembad klein?', answer: 'Nee, het zwembad is heel groot.', accept: ['Nee.', 'Nee, het zwembad is groot.', 'Nee, het is groot.', 'Nee, het is heel groot.', 'Het zwembad is groot.', 'Nee, het zwembad is niet klein.'] },
        { nl: 'Mag een hond in het zwembad?', answer: 'Nee, een hond mag niet in het zwembad.', accept: ['Nee.', 'Een hond mag niet in het zwembad.', 'Nee, een hond mag niet.', 'Nee, honden mogen niet in het zwembad.'] },
        { nl: 'Spreekt Lotte goed Engels?', answer: 'Ja, Lotte spreekt heel goed Engels.', accept: ['Ja.', 'Ja, zij spreekt heel goed Engels.', 'Ja, ze spreekt heel goed Engels.', 'Ja, Lotte spreekt goed Engels.', 'Lotte spreekt heel goed Engels.'] },
        { nl: 'Wie kan Lotte en Bram halen op het station?', answer: 'Wouter kan Lotte en Bram halen op het station.', accept: ['Wouter.', 'Haar vader.', 'Wouter kan Lotte en Bram halen.', 'Haar vader kan Lotte en Bram halen.', 'Wouter, haar vader.', 'De vader kan Lotte en Bram halen.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: kunnen (say it with kan or kunnen, with the verb at the end), niet (make it negative with niet), geen (negative with geen), vraag (turn it into a yes/no question), wij (change the subject to wij).',
      items: [
        { nl: 'Bram zwemt goed.', task: 'kunnen', answer: 'Bram kan goed zwemmen.' },
        { nl: 'Ik spreek Engels.', task: 'kunnen', answer: 'Ik kan Engels spreken.' },
        { nl: 'Lotte kan rijden.', task: 'niet', answer: 'Lotte kan niet rijden.' },
        { nl: 'Ik wil een auto.', task: 'geen', answer: 'Ik wil geen auto.' },
        { nl: 'Jij mag hier zwemmen.', task: 'vraag', answer: 'Mag jij hier zwemmen?' },
        { nl: 'Ik moet naar de winkel gaan.', task: 'wij', answer: 'Wij moeten naar de winkel gaan.' },
      ],
    },
  ],
};
