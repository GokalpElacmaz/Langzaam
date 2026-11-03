// Lesson 18 · A1 · practice · a1-stad — Vandaag ga ik naar de stad
// Reading part: a card describing the town of Leuven for a visitor — what is on the square, at the station, in the shopping centre and in the park. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Leuven: de stad',
    instruction: 'Exam style, A1: a card for visitors that describes the town of Leuven, place by place — the square, the station, the shopping centre, the park. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch which place is where. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Leuven is een oude stad. In de stad is een groot plein. Op het plein is het stadhuis: het is oud en mooi. Het museum is ook op het plein.', en: 'Leuven is an old town. In the town there is a big square. On the square is the town hall: it is old and beautiful. The museum is on the square too.' },
      { nl: 'Het station is groot. Hier is de bushalte: de bus gaat naar het ziekenhuis en naar het zwembad. De tram? Leuven heeft geen tram en geen metro.', en: 'The station is big. Here is the bus stop: the bus goes to the hospital and to the swimming pool. The tram? Leuven has no tram and no metro.' },
      { nl: 'In het winkelcentrum zijn een bakker, een slager en een supermarkt. Het postkantoor is in de straat naar het station. De markt is op het plein.', en: 'In the shopping centre there are a baker’s, a butcher’s and a supermarket. The post office is in the street towards the station. The market is on the square.' },
      { nl: 'Het café en het restaurant zijn op het plein. De bioscoop is in de straat naar het park. De sporthal en het zwembad zijn in het park. Het politiebureau is in de straat naar het station.', en: 'The café and the restaurant are on the square. The cinema is in the street towards the park. The sports hall and the swimming pool are in the park. The police station is in the street towards the station.' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat is op het plein?', choices: ['het stadhuis', 'het station', 'het zwembad'], answer: 'het stadhuis' },
      { paragraph: 0, nl: 'Is het stadhuis nieuw?', answer: 'Nee, het stadhuis is oud.', accept: ['Nee.', 'Nee', 'Het stadhuis is oud.', 'Nee, het is oud.', 'Nee, het stadhuis is oud en mooi.', 'Nee, het stadhuis is niet nieuw.'] },
      { paragraph: 1, nl: 'Heeft Leuven een metro?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 1, nl: 'Gaat de bus naar het ziekenhuis?', answer: 'Ja, de bus gaat naar het ziekenhuis.', accept: ['Ja.', 'Ja', 'De bus gaat naar het ziekenhuis.', 'Ja, hij gaat naar het ziekenhuis.', 'Ja, de bus gaat naar het ziekenhuis en naar het zwembad.'] },
      { paragraph: 2, nl: 'Waar is de bakker?', choices: ['in het winkelcentrum', 'op het plein', 'in het park'], answer: 'in het winkelcentrum' },
      { paragraph: 3, nl: 'Waar is de sporthal?', answer: 'De sporthal is in het park.', accept: ['In het park.', 'In het park', 'De sporthal is in het park', 'Hij is in het park.', 'Ze is in het park.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the card and about Bram and Lotte with a full Dutch sentence.',
      items: [
        { nl: 'Is Leuven een nieuwe stad?', answer: 'Nee, Leuven is een oude stad.', accept: ['Nee.', 'Leuven is een oude stad.', 'Nee, Leuven is oud.', 'Nee, het is een oude stad.', 'Nee, Leuven is een oude stad'] },
        { nl: 'Waar is de markt?', answer: 'De markt is op het plein.', accept: ['Op het plein.', 'Op het plein', 'De markt is op het plein', 'Hij is op het plein.', 'Ze is op het plein.'] },
        { nl: 'Waar is het museum?', answer: 'Het museum is op het plein.', accept: ['Op het plein.', 'Op het plein', 'Het is op het plein.', 'Het museum is op het plein'] },
        { nl: 'Gaat Bram met de bus naar Brussel?', answer: 'Nee, Bram gaat met de trein.', accept: ['Nee.', 'Bram gaat met de trein.', 'Nee, hij gaat met de trein.', 'Nee, met de trein.', 'Hij gaat met de trein naar Brussel.', 'Nee, Bram gaat met de trein naar Brussel.'] },
        { nl: 'Waar is de bioscoop?', answer: 'De bioscoop is in de straat naar het park.', accept: ['In de straat naar het park.', 'In de straat naar het park', 'De bioscoop is in de straat naar het park', 'Hij is in de straat naar het park.', 'Ze is in de straat naar het park.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: vandaag or morgen (start the sentence with that word and put the verb second), vraag (turn it into a yes/no question), niet (make it negative with niet), wij or hij (change the subject and adapt the verb).',
      items: [
        { nl: 'Ik ga naar de markt.', task: 'vandaag', answer: 'Vandaag ga ik naar de markt.', accept: ['Ik ga vandaag naar de markt.'] },
        { nl: 'Lotte gaat naar de bakker.', task: 'vraag', answer: 'Gaat Lotte naar de bakker?' },
        { nl: 'Ik ga naar het zwembad.', task: 'wij', answer: 'Wij gaan naar het zwembad.' },
        { nl: 'Bram gaat naar het café.', task: 'niet', answer: 'Bram gaat niet naar het café.' },
        { nl: 'Ik werk in het ziekenhuis.', task: 'hij', answer: 'Hij werkt in het ziekenhuis.' },
        { nl: 'Ik ga naar het museum.', task: 'morgen', answer: 'Morgen ga ik naar het museum.', accept: ['Ik ga morgen naar het museum.'] },
      ],
    },
  ],
};
