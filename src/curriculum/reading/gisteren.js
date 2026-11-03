// Lesson 39 · A2 · gisteren — Gisteren heb ik gekookt
// Reading part: an e-mail from Emma about her weekend at the sea in Nederland, told in the perfect tense. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Een weekend bij de zee',
    instruction: 'Exam style, A2: an e-mail Emma sends Lotte on Monday about her weekend with Jonas at the sea in the Netherlands. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type where there is a box. Watch who did what, and when. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Hallo Lotte! Hoe gaat het? Ik heb je in het weekend niet gezien. Jonas en ik zijn naar Nederland gegaan, naar de zee. Wij zijn vrijdag om zes uur met de trein gegaan. De trein is laat gekomen: wij hebben een uur op het perron gewacht! Om tien uur zijn wij in het hotel geweest.', en: 'Hello Lotte! How are you? I didn’t see you at the weekend. Jonas and I went to the Netherlands, to the sea. We went by train on Friday at six o’clock. The train came late: we waited an hour on the platform! At ten o’clock we were in the hotel.' },
      { nl: 'Zaterdag hebben wij in de zee gezwommen. Het water is koud geweest! Dan hebben wij op het strand gezeten en veel gepraat. Jonas heeft een boek gelezen en ik heb in de zon geslapen. In de avond hebben wij vis gegeten in een klein restaurant bij het strand. Lekker!', en: 'On Saturday we swam in the sea. The water was cold! Then we sat on the beach and talked a lot. Jonas read a book and I slept in the sun. In the evening we ate fish in a small restaurant by the beach. Delicious!' },
      { nl: 'Zondag zijn wij naar een oude stad gegaan. Ik heb een mooie jas gekocht. De jas is rood. Jonas heeft een hoed gekocht. In een café heb ik thee gedronken en Jonas heeft koffie gedronken. Om zeven uur zijn wij naar huis gegaan.', en: 'On Sunday we went to an old town. I bought a beautiful coat. The coat is red. Jonas bought a hat. In a café I drank tea and Jonas drank coffee. At seven o’clock we went home.' },
      { nl: 'En jullie? Wat hebben jullie gedaan? Heeft Bram in de tuin gewerkt? Zaterdag gaan Jonas en ik naar de film. Komen jullie ook? Dag! Emma', en: 'And you two? What did you do? Did Bram work in the garden? On Saturday Jonas and I are going to the cinema. Are you coming too? Bye! Emma' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief voor Lotte', 'een brief voor Emma', 'een kaart voor een hotel'], answer: 'een brief voor Lotte' },
      { paragraph: 0, nl: 'Hoe zijn Emma en Jonas naar Nederland gegaan?', choices: ['met de trein', 'met de auto', 'met de bus'], answer: 'met de trein' },
      { paragraph: 0, nl: 'Waar zijn Emma en Jonas in het weekend geweest?', answer: 'Zij zijn in Nederland geweest, bij de zee.', accept: ['In Nederland.', 'Bij de zee.', 'In Nederland, bij de zee.', 'Zij zijn in Nederland geweest.', 'Zij zijn naar Nederland gegaan.', 'Zij zijn naar de zee gegaan.', 'Emma en Jonas zijn naar Nederland gegaan.', 'Emma en Jonas zijn in Nederland geweest.'] },
      { paragraph: 1, nl: 'Het water is warm geweest.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Wat hebben zij in de avond gegeten?', answer: 'Zij hebben vis gegeten.', accept: ['Vis.', 'Vis', 'In de avond hebben zij vis gegeten.', 'Zij hebben vis gegeten in een klein restaurant.', 'Emma en Jonas hebben vis gegeten.', 'Zij hebben in de avond vis gegeten.'] },
      { paragraph: 2, nl: 'Wat heeft Emma gekocht?', choices: ['een jas', 'een hoed', 'een boek'], answer: 'een jas' },
      { paragraph: 2, nl: 'Hoe laat zijn zij naar huis gegaan?', answer: 'Zij zijn om zeven uur naar huis gegaan.', accept: ['Om zeven uur.', 'Om 7 uur.', 'Om zeven uur', 'Zij zijn om 7 uur naar huis gegaan.', 'Om zeven uur zijn zij naar huis gegaan.', 'Emma en Jonas zijn om zeven uur naar huis gegaan.'] },
      { paragraph: 3, nl: 'Wat wil Emma?', choices: ['zaterdag naar de film gaan', 'in de tuin werken', 'naar Nederland gaan'], answer: 'zaterdag naar de film gaan' },
      { paragraph: 3, nl: 'Wat doen Emma en Jonas zaterdag?', answer: 'Zaterdag gaan zij naar de film.', accept: ['Zij gaan naar de film.', 'Naar de film.', 'Zij gaan zaterdag naar de film.', 'Emma en Jonas gaan naar de film.', 'Zaterdag gaan Emma en Jonas naar de film.', 'Emma en Jonas gaan zaterdag naar de film.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Bram and Lotte’s weekend (the story of this lesson) with a full Dutch sentence in the perfect tense.',
      items: [
        { nl: 'Wat heeft Bram zaterdag in de tuin gemaakt?', answer: 'Bram heeft een bank gemaakt.', accept: ['Een bank.', 'Hij heeft een bank gemaakt.', 'Zaterdag heeft Bram een bank gemaakt.', 'Hij heeft zaterdag een bank gemaakt.', 'Bram heeft zaterdag een bank gemaakt.', 'Bram heeft in de tuin een bank gemaakt.'] },
        { nl: 'Wat heeft Lotte in de stad gekocht?', answer: 'Lotte heeft een nieuwe jas gekocht.', accept: ['Een nieuwe jas.', 'Een jas.', 'Zij heeft een nieuwe jas gekocht.', 'Zij heeft een jas gekocht.', 'Lotte heeft een jas gekocht.', 'Lotte heeft in de stad een nieuwe jas gekocht.'] },
        { nl: 'Heeft Bram de film gezien?', answer: 'Nee, Bram heeft de film niet gezien.', accept: ['Nee.', 'Nee, hij heeft geslapen.', 'Nee, hij heeft de film niet gezien.', 'Bram heeft de film niet gezien.', 'Nee, Bram heeft geslapen.', 'Nee, hij heeft de film niet gezien: hij heeft geslapen.'] },
        { nl: 'Hoe laat zijn Bram en Lotte zondag naar Gent gegaan?', answer: 'Zij zijn om tien uur naar Gent gegaan.', accept: ['Om tien uur.', 'Om 10 uur.', 'Zondag om tien uur.', 'Zij zijn zondag om tien uur naar Gent gegaan.', 'Om tien uur zijn zij naar Gent gegaan.', 'Bram en Lotte zijn om tien uur naar Gent gegaan.', 'Zij zijn om tien uur met de trein naar Gent gegaan.'] },
        { nl: 'Wie heeft in Gent gekookt?', answer: 'Zijn moeder heeft gekookt.', accept: ['Zijn moeder.', 'De moeder.', 'De moeder heeft gekookt.', 'Zijn moeder heeft gekookt', 'De moeder in Gent heeft gekookt.', 'Zijn moeder heeft in Gent gekookt.'] },
        { nl: 'Heeft Lotte vandaag koffie gedronken?', answer: 'Nee, Lotte heeft thee gedronken.', accept: ['Nee.', 'Nee, zij heeft thee gedronken.', 'Nee, zij drinkt nooit koffie.', 'Lotte heeft thee gedronken.', 'Nee, Lotte drinkt nooit koffie.', 'Nee, zij heeft al thee gedronken.', 'Nee, Lotte heeft al thee gedronken.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: gisteren (say it in the perfect tense, starting with gisteren — remember hebben or zijn, and the participle at the end), vraag (make it a yes/no question), niet (make it negative with niet), wij (change the subject to wij).',
      items: [
        { nl: 'Bram werkt in de tuin.', task: 'gisteren', answer: 'Gisteren heeft Bram in de tuin gewerkt.', accept: ['Bram heeft gisteren in de tuin gewerkt.'] },
        { nl: 'Wij gaan naar de film.', task: 'gisteren', answer: 'Gisteren zijn wij naar de film gegaan.', accept: ['Wij zijn gisteren naar de film gegaan.'] },
        { nl: 'Ik koop een jas.', task: 'gisteren', answer: 'Gisteren heb ik een jas gekocht.', accept: ['Ik heb gisteren een jas gekocht.'] },
        { nl: 'Lotte heeft de film gezien.', task: 'vraag', answer: 'Heeft Lotte de film gezien?' },
        { nl: 'Max heeft in de tuin gespeeld.', task: 'niet', answer: 'Max heeft niet in de tuin gespeeld.' },
        { nl: 'Ik heb veel gegeten.', task: 'wij', answer: 'Wij hebben veel gegeten.' },
        { nl: 'Zij slapen op het bed.', task: 'gisteren', answer: 'Gisteren hebben zij op het bed geslapen.', accept: ['Zij hebben gisteren op het bed geslapen.'] },
      ],
    },
  ],
};
