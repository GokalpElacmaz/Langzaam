// Lesson 66 · A2 · a2-karakter — Een verlegen kind op een nieuwe school
// Reading part: a letter from Noor's school to her parents, as in an A2 reading exam. Flemish setting (Leuven).
export default {
  reading: {
    type: 'reading', title: 'Een brief van de school',
    instruction: 'Exam style, A2: three weeks after Noor’s first day, her teacher sends a letter home to her parents. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the days and the times. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      { nl: 'Beste ouders, Noor zit nu drie weken in onze school. Zij is een vrolijk en beleefd kind. In het begin was zij een beetje verlegen, maar nu lacht zij veel en speelt zij met de kinderen van haar les. Zij is nieuwsgierig en vraagt veel in de les. Dat vinden wij heel goed.', en: 'Dear parents, Noor has now been at our school for three weeks. She is a cheerful and polite child. At the beginning she was a little shy, but now she laughs a lot and plays with the children of her class. She is curious and asks a lot in class. We think that is very good.' },
      { nl: 'Op donderdag 12 oktober is er een avond voor de ouders. De avond begint om zeven uur in de les van Noor en stopt om half negen. De leraar van Noor vertelt dan over de lessen en over de kinderen. Jullie kunnen dan ook vragen. Er is koffie en thee.', en: 'On Thursday 12 October there is an evening for the parents. The evening begins at seven in Noor’s classroom and ends at half past eight. Noor’s teacher will then talk about the lessons and about the children. You can ask questions then too. There is coffee and tea.' },
      { nl: 'Volgende week dinsdag gaan wij met de kinderen naar het bos. Wij gaan om negen uur met de bus weg en komen om drie uur weer naar de school. Geef Noor een jas en goede schoenen mee. Brood en water zijn ook nodig. De dag in het bos kost vijf euro.', en: 'Next week Tuesday we are going to the forest with the children. We leave at nine by bus and come back to the school at three. Give Noor a coat and good shoes to take along. Bread and water are needed too. The day in the forest costs five euros.' },
      { nl: 'Hebben jullie een vraag? Bel dan naar de school: 016 12 34 56, of stuur een bericht. De school is open van acht uur in de ochtend en sluit om vier uur. Met vriendelijke groeten, de leraar van Noor', en: 'Do you have a question? Then call the school: 016 12 34 56, or send a message. The school is open from eight in the morning and closes at four. Kind regards, Noor’s teacher' },
    ],
    glossary: [
      { nl: 'ouders', en: 'parents (de ouders, always plural)' },
      { nl: 'vriendelijke groeten', en: 'kind regards (met vriendelijke groeten: the usual closing of a letter)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de school', 'een bericht van Noor', 'een kaart van de buurvrouw'], answer: 'een brief van de school' },
      { paragraph: 0, nl: 'Noor was in het begin verlegen.', choices: ['Waar', 'Niet waar'], answer: 'Waar' },
      { paragraph: 0, nl: 'Hoe lang zit Noor al in de school?', answer: 'Drie weken.', accept: ['Zij zit al drie weken in de school.', 'Noor zit al drie weken in de school.', 'Drie weken', 'Al drie weken.', 'Noor zit nu drie weken in de school.', '3 weken.'] },
      { paragraph: 1, nl: 'Hoe laat begint de avond voor de ouders?', answer: 'Om zeven uur.', accept: ['De avond begint om zeven uur.', 'Om zeven uur', 'Om 7 uur.', 'Zeven uur.', 'De avond begint om 7 uur.'] },
      { paragraph: 1, nl: 'Wie vertelt over de lessen en over de kinderen?', answer: 'De leraar van Noor.', accept: ['De leraar.', 'De leraar van Noor vertelt over de lessen.', 'De leraar vertelt over de lessen en over de kinderen.', 'De leraar van Noor vertelt over de lessen en over de kinderen.'] },
      { paragraph: 2, nl: 'De kinderen gaan op donderdag naar het bos.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoeveel kost de dag in het bos?', answer: 'Vijf euro.', accept: ['De dag in het bos kost vijf euro.', 'Vijf euro', '5 euro.', 'De dag kost vijf euro.', 'Het kost vijf euro.'] },
      { paragraph: 3, nl: 'Wat kan je doen als je een vraag hebt?', choices: ['bellen of een bericht sturen', 'naar het bos gaan', 'om vier uur komen'], answer: 'bellen of een bericht sturen' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the letter and about Noor’s first days at school with a full Dutch sentence.',
      items: [
        { nl: 'Is Noor nu vrolijk of verdrietig?', answer: 'Noor is nu vrolijk.', accept: ['Vrolijk.', 'Zij is vrolijk.', 'Zij is nu vrolijk.', 'Noor is vrolijk.', 'Nu is Noor vrolijk.', 'Nu is zij vrolijk.'] },
        { nl: 'Is de leraar van Noor streng?', answer: 'Nee, de leraar is niet streng.', accept: ['Nee.', 'Nee, hij is niet streng.', 'De leraar is niet streng.', 'Nee, hij is aardig en geduldig.', 'Nee, de leraar is aardig en geduldig.', 'Nee, hij is aardig.'] },
        { nl: 'Kent Noor de kinderen in het begin?', answer: 'Nee, zij kent de kinderen nog niet.', accept: ['Nee.', 'Nee, zij kent ze nog niet.', 'Nee, Noor kent de kinderen nog niet.', 'Nee, zij kent de kinderen niet.', 'Nee, in het begin kent zij de kinderen niet.', 'Nee, in het begin kent zij de kinderen nog niet.'] },
        { nl: 'Wanneer gaan de kinderen naar het bos?', answer: 'Volgende week dinsdag.', accept: ['Op dinsdag.', 'Dinsdag.', 'Zij gaan volgende week dinsdag naar het bos.', 'Volgende week dinsdag gaan zij naar het bos.', 'Volgende week.', 'Zij gaan dinsdag naar het bos.'] },
        { nl: 'Wat neemt Noor mee naar het bos?', answer: 'Zij neemt een jas, goede schoenen, brood en water mee.', accept: ['Een jas, goede schoenen, brood en water.', 'Een jas en goede schoenen.', 'Een jas, schoenen, brood en water.', 'Noor neemt een jas, goede schoenen, brood en water mee.', 'Noor neemt een jas en goede schoenen mee.', 'Zij neemt een jas en goede schoenen mee.'] },
        { nl: 'Hoe laat sluit de school?', answer: 'De school sluit om vier uur.', accept: ['Om vier uur.', 'Vier uur.', 'Om 4 uur.', 'De school sluit om 4 uur.', 'Zij sluit om vier uur.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: vraag (make it a question), niet or geen (make it negative), gisteren (say it in the perfect tense, starting with gisteren), wij (change the subject to wij), groter (say it in one sentence with a comparative and dan), omdat (join the two parts with omdat, verb at the end).',
      items: [
        { nl: 'Noor is verlegen.', task: 'vraag', answer: 'Is Noor verlegen?' },
        { nl: 'De leraar is streng.', task: 'niet', answer: 'De leraar is niet streng.' },
        { nl: 'Noor heeft een vriendin in de les.', task: 'geen', answer: 'Noor heeft geen vriendin in de les.' },
        { nl: 'Noor speelt met de kinderen.', task: 'gisteren', answer: 'Gisteren heeft Noor met de kinderen gespeeld.', accept: ['Noor heeft gisteren met de kinderen gespeeld.'] },
        { nl: 'Ik ben nieuwsgierig naar de bibliotheek.', task: 'wij', answer: 'Wij zijn nieuwsgierig naar de bibliotheek.' },
        { nl: 'Jonas is grappig. Bram is niet zo grappig.', task: 'groter', answer: 'Jonas is grappiger dan Bram.' },
        { nl: 'Noor is bang. De hond is groot.', task: 'omdat', answer: 'Noor is bang omdat de hond groot is.', accept: ['Noor is bang, omdat de hond groot is.'] },
      ],
    },
  ],
};
