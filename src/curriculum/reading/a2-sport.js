// Lesson 71 · A2 · a2-sport — Gent is kampioen!
// Reading part: the monthly newsletter of a sports club in Nederland that Lotte's running friends send her. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Bericht van de sportschool',
    instruction: 'Exam style, A2: Lotte runs in the park every morning; a friend from her running group sends her the newsletter of a sports club in Nederland that organises a race. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the days, times and prices. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      { nl: 'Bericht van de sportschool, juni. Beste vrienden van de sportschool, op zondag 25 juni is er een grote wedstrijd hardlopen in onze stad in Nederland. De wedstrijd begint om tien uur in het park. Je kan vijf of tien kilometer lopen. Lopen kost 8 euro; kinderen betalen niet. Na de wedstrijd is er een medaille voor je, en de kampioen staat in de krant.', en: 'Message from the sports club, June. Dear friends of the sports club, on Sunday 25 June there is a big running race in our town in the Netherlands. The race starts at ten in the park. You can run five or ten kilometres. Running costs 8 euros; children do not pay. After the race there is a medal for you, and the champion is in the newspaper.' },
      { nl: 'Kom je naar onze training? De training is elke dinsdag en donderdag om zeven uur in de avond. Wij lopen in het park, ook als het regent. Neem goede schoenen en water mee. Na de training drinken wij samen thee of koffie in de sportschool.', en: 'Are you coming to our training? Training is every Tuesday and Thursday at seven in the evening. We run in the park, even when it rains. Bring good shoes and water. After training we drink tea or coffee together at the sports club.' },
      { nl: 'Nieuw in de sportschool: op zaterdag kan je bij ons schaatsen, van twee uur in de middag en het sluit om zes uur. Het kost 5 euro. Kinderen dragen een helm. In juli en augustus kan je ook zwemmen in het zwembad. Een zwembroek of badpak is nodig, en een handdoek.', en: 'New at the sports club: on Saturday you can skate with us, from two in the afternoon, and it closes at six. It costs 5 euros. Children wear a helmet. In July and August you can also swim in the swimming pool. Swimming trunks or a swimsuit are needed, and a towel.' },
      { nl: 'Vorige week heeft ons team de wedstrijd voetbal gewonnen, met drie doelpunten! De supporters waren blij en zijn hoog gesprongen in het stadion. De scheidsrechter was streng, maar eerlijk.', en: 'Last week our team won the football match, with three goals! The supporters were happy and jumped high in the stadium. The referee was strict, but fair.' },
      { nl: 'Wil je op 25 juni lopen? Stuur dan een bericht naar de sportschool met je naam. Wij zien je op zondag!', en: 'Do you want to run on 25 June? Then send a message to the sports club with your name. We will see you on Sunday!' },
    ],
    glossary: [
      { nl: 'kilometer', en: 'kilometre (de kilometer)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een bericht van een sportschool', 'een brief van de dokter', 'een recept'], answer: 'een bericht van een sportschool' },
      { paragraph: 0, nl: 'Hoe laat begint de wedstrijd op 25 juni?', answer: 'Om tien uur.', accept: ['De wedstrijd begint om tien uur.', 'Om 10 uur.', 'Tien uur.', 'Om tien uur in het park.', 'Zij begint om tien uur.'] },
      { paragraph: 0, nl: 'Kinderen betalen 8 euro.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Wanneer is de training?', answer: 'Elke dinsdag en donderdag om zeven uur in de avond.', accept: ['Op dinsdag en donderdag.', 'Elke dinsdag en donderdag.', 'Dinsdag en donderdag om zeven uur.', 'Op dinsdag en donderdag om zeven uur in de avond.', 'Elke dinsdag en donderdag om zeven uur.', 'De training is elke dinsdag en donderdag om zeven uur in de avond.', 'Om zeven uur in de avond.'] },
      { paragraph: 1, nl: 'Wat neem je mee naar de training?', choices: ['goede schoenen en water', 'een helm en een racket', 'thee en koffie'], answer: 'goede schoenen en water' },
      { paragraph: 2, nl: 'Wat dragen kinderen als zij schaatsen?', answer: 'Een helm.', accept: ['Kinderen dragen een helm.', 'Zij dragen een helm.', 'Een helm', 'Ze dragen een helm als ze schaatsen.'] },
      { paragraph: 3, nl: 'Hoeveel doelpunten heeft het team gemaakt?', answer: 'Drie doelpunten.', accept: ['Drie.', '3 doelpunten.', 'Het team heeft drie doelpunten gemaakt.', 'Het team heeft drie doelpunten gemaakt en gewonnen.'] },
      { paragraph: 4, nl: 'Wat doe je als je op 25 juni wil lopen?', choices: ['een bericht sturen met je naam', 'naar het stadion gaan', 'de sportschool bellen'], answer: 'een bericht sturen met je naam' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the newsletter and about the Sunday of the match in Gent with a full Dutch sentence.',
      items: [
        { nl: 'Waar zijn Bram en Jonas op zondag?', answer: 'Zij zijn in het stadion in Gent.', accept: ['In het stadion.', 'In het stadion in Gent.', 'Zij gaan naar het stadion in Gent.', 'In Gent, in het stadion.', 'Bram en Jonas zijn in het stadion in Gent.', 'Zij zijn in het stadion.'] },
        { nl: 'Wat dragen de supporters?', answer: 'De supporters dragen blauw.', accept: ['Blauw.', 'Zij dragen blauw.', 'De supporters dragen blauw en zingen.'] },
        { nl: 'Wie draagt een zwart shirt?', answer: 'De scheidsrechter draagt een zwart shirt.', accept: ['De scheidsrechter.', 'De scheidsrechter draagt een zwart shirt.', 'De scheidsrechter draagt zwart.'] },
        { nl: 'Wie wint de wedstrijd?', answer: 'Gent wint de wedstrijd.', accept: ['Gent.', 'Gent wint.', 'Gent wint de wedstrijd en is kampioen.', 'Gent is kampioen.'] },
        { nl: 'Wat doet Lotte in de ochtend?', answer: 'Zij gaat hardlopen in het park.', accept: ['Hardlopen.', 'Lotte gaat hardlopen in het park.', 'Zij gaat hardlopen.', 'Zij loopt in het park.', 'In de ochtend gaat Lotte hardlopen in het park.'] },
        { nl: 'Hoeveel kost het schaatsen in de sportschool?', answer: 'Het schaatsen kost 5 euro.', accept: ['5 euro.', 'Het kost 5 euro.', 'Vijf euro.', 'Het kost vijf euro.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: vraag (make it a question), niet (make it negative), gisteren (say it in the perfect tense, starting with gisteren), wij (change the subject to wij), groter (say it in one sentence with a comparative and dan), omdat (join the two parts with omdat, verb at the end), volgende week (start the sentence with the time, verb second).',
      items: [
        { nl: 'Gent maakt een doelpunt.', task: 'gisteren', answer: 'Gisteren heeft Gent een doelpunt gemaakt.', accept: ['Gent heeft gisteren een doelpunt gemaakt.'] },
        { nl: 'Lotte gaat hardlopen.', task: 'vraag', answer: 'Gaat Lotte hardlopen?' },
        { nl: 'Ik wil in het stadion zitten.', task: 'wij', answer: 'Wij willen in het stadion zitten.' },
        { nl: 'Jonas is moe. Hij heeft lang gelopen.', task: 'omdat', answer: 'Jonas is moe omdat hij lang gelopen heeft.', accept: ['Jonas is moe omdat hij lang heeft gelopen.', 'Jonas is moe, omdat hij lang gelopen heeft.', 'Jonas is moe, omdat hij lang heeft gelopen.'] },
        { nl: 'Bram loopt snel. Lotte loopt heel snel.', task: 'groter', answer: 'Lotte loopt sneller dan Bram.' },
        { nl: 'Lotte gaat volgende week mee naar het stadion.', task: 'volgende week', answer: 'Volgende week gaat Lotte mee naar het stadion.' },
        { nl: 'Je mag in het stadion zingen.', task: 'niet', answer: 'Je mag niet in het stadion zingen.', accept: ['Je mag in het stadion niet zingen.'] },
      ],
    },
  ],
};
