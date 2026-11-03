// Lesson 36 · A1 · a1-op-reis — Met de trein naar zee
// Reading part: the hotel card and the train details for a holiday at the sea in Nederland. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Hotel bij de zee',
    instruction: 'Exam style, A1: it is July, and Bram and Lotte go to the sea in the Netherlands. Here is the card the hotel sent, the train details and a short packing list. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the dates, the times and the prices. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Hotel bij de zee, in Nederland. Kamer 12, boven. Aankomst: zaterdag 5 juli. Vertrek: dinsdag 8 juli. Drie nachten. De prijs is 80 euro elke nacht.', en: 'Hotel by the sea, in the Netherlands. Room 12, upstairs. Arrival: Saturday 5 July. Departure: Tuesday 8 July. Three nights. The price is 80 euros each night.' },
      { nl: 'De kamer is voor twee toeristen. Er is een douche en een televisie. Het strand is dichtbij: het is vijf minuten lopen. Het hotel heeft geen zwembad, maar de zee is groot!', en: 'The room is for two tourists. There is a shower and a television. The beach is nearby: it is a five-minute walk. The hotel has no swimming pool, but the sea is big!' },
      { nl: 'Trein naar zee: vertrek om acht uur, perron 3. Aankomst om tien uur. Het ticket kost 25 euro. Vandaag heeft de trein tien minuten vertraging.', en: 'Train to the sea: departure at eight o’clock, platform 3. Arrival at ten o’clock. The ticket costs 25 euros. Today the train has a ten-minute delay.' },
      { nl: 'Voor jouw koffer: jouw paspoort, een jas, een hoed, een handdoek en een boek. Jij kan een fiets huren bij het hotel.', en: 'For your suitcase: your passport, a coat, a hat, a towel and a book. You can rent a bike at the hotel.' },
    ],
    items: [
      { paragraph: 0, nl: 'Is het hotel in België?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 0, nl: 'Hoeveel kost de kamer elke nacht?', answer: 'De kamer kost 80 euro elke nacht.', accept: ['80 euro.', '80 euro', 'Tachtig euro.', 'De prijs is 80 euro.', 'De kamer kost 80 euro.', 'De prijs is 80 euro elke nacht.', 'De kamer kost tachtig euro elke nacht.'] },
      { paragraph: 1, nl: 'Het hotel heeft een zwembad.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Waar staat de trein?', choices: ['op perron 3', 'op perron 8', 'op perron 10'], answer: 'op perron 3' },
      { paragraph: 2, nl: 'Hoe laat is het vertrek?', answer: 'Het vertrek is om acht uur.', accept: ['Om acht uur.', 'Om 8 uur.', 'Het vertrek is om 8 uur.', 'Om acht uur', 'Het vertrek is om acht uur'] },
      { paragraph: 3, nl: 'Wat kan je huren bij het hotel?', answer: 'Je kan een fiets huren bij het hotel.', accept: ['Een fiets.', 'Een fiets', 'Je kan een fiets huren.', 'Jij kan een fiets huren.', 'Ik kan een fiets huren.', 'Ik kan een fiets huren bij het hotel.', 'Je kan een fiets huren bij het hotel'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Bram and Lotte’s trip to the sea with a full Dutch sentence.',
      items: [
        { nl: 'Hoe reizen Bram en Lotte naar zee?', answer: 'Zij reizen met de trein naar zee.', accept: ['Met de trein.', 'Zij reizen met de trein.', 'Bram en Lotte reizen met de trein naar zee.', 'Met de trein naar zee.', 'Bram en Lotte reizen met de trein.'] },
        { nl: 'Waar is het paspoort?', answer: 'Het paspoort is in haar tas.', accept: ['In haar tas.', 'Haar paspoort is in haar tas.', 'In de tas.', 'Het paspoort is in de tas.', 'In haar tas'] },
        { nl: 'Hoeveel minuten vertraging heeft de trein?', answer: 'De trein heeft tien minuten vertraging.', accept: ['Tien minuten.', 'Tien minuten vertraging.', '10 minuten.', 'Hij heeft tien minuten vertraging.', 'De trein heeft 10 minuten vertraging.'] },
        { nl: 'Hoeveel kost het ticket?', answer: 'Het ticket kost twintig euro.', accept: ['Twintig euro.', '20 euro.', 'Het ticket kost 20 euro.', 'Twintig euro'] },
        { nl: 'Wie huurt een fiets?', answer: 'Lotte huurt een fiets.', accept: ['Lotte.', 'Zij huurt een fiets.', 'Lotte huurt een fiets'] },
        { nl: 'Wat doen zij in de middag?', answer: 'In de middag wandelen zij op het strand.', accept: ['Zij wandelen op het strand.', 'Wandelen op het strand.', 'Zij wandelen in de middag op het strand.', 'Bram en Lotte wandelen op het strand.', 'In de middag wandelen Bram en Lotte op het strand.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: vraag (turn it into a yes/no question), niet (negative with niet), geen (negative with geen), wij or hij (change the subject to wij or hij), meervoud (put the subject in the plural and change the verb).',
      items: [
        { nl: 'De trein heeft vertraging.', task: 'vraag', answer: 'Heeft de trein vertraging?' },
        { nl: 'Ik reserveer een kamer.', task: 'wij', answer: 'Wij reserveren een kamer.' },
        { nl: 'Het hotel is bij het station.', task: 'niet', answer: 'Het hotel is niet bij het station.' },
        { nl: 'Lotte heeft een koffer.', task: 'geen', answer: 'Lotte heeft geen koffer.' },
        { nl: 'De toerist wacht op het perron.', task: 'meervoud', answer: 'De toeristen wachten op het perron.' },
        { nl: 'Wij vliegen naar Spanje.', task: 'hij', answer: 'Hij vliegt naar Spanje.' },
      ],
    },
  ],
};
