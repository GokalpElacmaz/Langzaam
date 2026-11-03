// Lesson 40 · A2 · a2-wonen — Een woning zoeken
// Reading part: a rental advert and the messages that follow it, as in an A2 reading exam. Model for A2.
export default {
  reading: {
    type: 'reading', title: 'Appartement te huur',
    instruction: 'Exam style, A2: a rental advert, then the messages Emma and the owner exchange. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type where there is a box. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      { nl: 'Te huur: appartement in Leuven, dichtbij het station. Het appartement heeft een grote woonkamer, een nieuwe keuken, twee kamers en een badkamer met douche. Er is een balkon en een kleine kelder. Er is geen garage, maar je fiets kan in de schuur.', en: 'For rent: flat in Leuven, close to the station. The flat has a big living room, a new kitchen, two rooms and a bathroom with a shower. There is a balcony and a small cellar. There is no garage, but your bike can go in the shed.' },
      { nl: 'De huur is 850 euro elke maand. Water en verwarming zijn niet in de prijs. De waarborg is twee maanden huur. Je kan er wonen op 1 juni. Een hond of een kat mag niet.', en: 'The rent is 850 euros every month. Water and heating are not in the price. The deposit is two months’ rent. You can live there from 1 June. A dog or a cat is not allowed.' },
      { nl: 'Wil je het appartement bezoeken? Bel naar Sarah: 0470 12 34 56. Bezoeken kan op zaterdag om tien uur of om elf uur.', en: 'Do you want to visit the flat? Call Sarah: 0470 12 34 56. Visits are possible on Saturday at ten or at eleven.' },
      { nl: 'Emma: Hallo, ik ben Emma. Ik zoek een appartement met twee kamers. Is het appartement er nog? Kan ik zaterdag om elf uur komen? Sarah: Hallo Emma, ja, het is er nog. Zaterdag om elf uur is goed. Dan zie ik je!', en: 'Emma: Hello, I am Emma. I am looking for a flat with two rooms. Is the flat still available? Can I come on Saturday at eleven? Sarah: Hello Emma, yes, it is still available. Saturday at eleven is fine. See you then!' },
    ],
    glossary: [
      { nl: 'te', en: 'te huur: for rent (te koop: for sale)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat kan je hier doen?', choices: ['een appartement huren', 'een appartement kopen', 'een hotel boeken'], answer: 'een appartement huren' },
      { paragraph: 0, nl: 'Het appartement heeft een garage.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 0, nl: 'Waar kan je fiets staan?', answer: 'In de schuur.', accept: ['De fiets kan in de schuur.', 'Je fiets kan in de schuur.', 'In de schuur', 'De schuur.'] },
      { paragraph: 1, nl: 'Hoeveel is de huur elke maand?', answer: '850 euro.', accept: ['De huur is 850 euro.', '850 euro', 'De huur is 850 euro elke maand.'] },
      { paragraph: 1, nl: 'Is de verwarming in de prijs?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 1, nl: 'Hoeveel is de waarborg?', answer: 'Twee maanden huur.', accept: ['De waarborg is twee maanden huur.', 'Twee maanden huur', 'Twee maanden.', '2 maanden huur.'] },
      { paragraph: 2, nl: 'Hoe laat kan je op zaterdag het appartement bezoeken?', answer: 'Om tien uur of om elf uur.', accept: ['Op zaterdag om tien uur of om elf uur.', 'Zaterdag om tien uur of om elf uur.', 'Om tien of om elf uur.', 'Om tien uur of elf uur.', 'Om tien of elf uur.'] },
      { paragraph: 3, nl: 'Wat wil Emma?', choices: ['het appartement bezoeken', 'het appartement kopen', 'Sarah bellen'], answer: 'het appartement bezoeken' },
      { paragraph: 3, nl: 'Hoe laat komt Emma op zaterdag?', answer: 'Om elf uur.', accept: ['Zaterdag om elf uur.', 'Om elf uur', 'Ze komt om elf uur.', 'Zij komt om elf uur.', 'Emma komt om elf uur.', 'Om 11 uur.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the advert with a full Dutch sentence.',
      items: [
        { nl: 'Hoeveel kamers heeft het appartement?', answer: 'Het appartement heeft twee kamers.', accept: ['Twee kamers.', 'Het heeft twee kamers.', 'Twee.', 'Het appartement heeft twee kamers en een woonkamer.'] },
        { nl: 'Is de keuken oud?', answer: 'Nee, de keuken is nieuw.', accept: ['De keuken is nieuw.', 'Nee, de keuken is niet oud.', 'Nee.'] },
        { nl: 'Mag een hond in het appartement?', answer: 'Nee, een hond mag niet.', accept: ['Nee.', 'Een hond mag niet.', 'Nee, een hond of een kat mag niet.'] },
        { nl: 'Wie bel je voor een bezoek?', answer: 'Je belt naar Sarah.', accept: ['Sarah.', 'Naar Sarah.', 'Je belt Sarah.', 'Ik bel naar Sarah.', 'Ik bel Sarah.'] },
        { nl: 'Kan je op 1 mei in het appartement wonen?', answer: 'Nee, op 1 juni.', accept: ['Nee.', 'Nee, je kan er op 1 juni wonen.', 'Nee, je kan er wonen op 1 juni.', 'Nee, op één juni.', 'Nee, in juni.'] },
        { nl: 'Zoekt Emma een huis of een appartement?', answer: 'Emma zoekt een appartement.', accept: ['Een appartement.', 'Zij zoekt een appartement.', 'Ze zoekt een appartement.', 'Emma zoekt een appartement met twee kamers.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: vraag (make it a question), niet or geen (make it negative), gisteren (say it in the perfect tense, starting with gisteren), wij (change the subject to wij).',
      items: [
        { nl: 'Emma huurt het appartement.', task: 'vraag', answer: 'Huurt Emma het appartement?' },
        { nl: 'Er is een garage.', task: 'geen', answer: 'Er is geen garage.' },
        { nl: 'De lift werkt goed.', task: 'niet', answer: 'De lift werkt niet goed.' },
        { nl: 'Emma ziet het appartement.', task: 'gisteren', answer: 'Gisteren heeft Emma het appartement gezien.', accept: ['Emma heeft gisteren het appartement gezien.'] },
        { nl: 'Ik zoek een woning in Leuven.', task: 'wij', answer: 'Wij zoeken een woning in Leuven.' },
        { nl: 'Emma leest het contract.', task: 'gisteren', answer: 'Gisteren heeft Emma het contract gelezen.', accept: ['Emma heeft gisteren het contract gelezen.'] },
      ],
    },
  ],
};
