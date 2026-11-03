// Lesson 75 · B1 · b1-school — Een dag op de school van Noor
// Reading part: the letter Noor's school sends to all parents at the start of the year, and the messages Noor's father and juf Ines exchange. Flemish setting (Leuven).
export default {
  reading: {
    type: 'reading', title: 'Een brief van de school',
    instruction: 'Exam style, B1: in September Noor’s school sends every parent a letter with the year’s practical information; Noor’s father writes to juf Ines, and she answers. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the days, times and prices. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      { nl: 'Beste ouders, het nieuwe jaar op school is begonnen, en wij hopen dat jullie kind graag naar school komt. In de brief lees je wat er dit jaar nieuw is en wat jullie moeten weten. Lees de brief goed.', en: 'Dear parents, the new school year has begun, and we hope that your child likes coming to school. In this letter you can read what is new this year and what you need to know. Read the letter carefully.' },
      { nl: 'Het lessenrooster: de school begint elke dag om half negen en stopt om half vier. Op woensdag stopt de school om twaalf uur. De schoolbus komt om acht uur in jullie straat en is om tien over acht op school. Op woensdag is er zwemles: geef je kind een badpak of een zwembroek en een handdoek mee. Op donderdag gaan de kinderen naar de turnzaal; zij dragen dan een shirt en goede schoenen. Elke vrijdag geeft de juf of de meester een dictee.', en: 'The timetable: school begins every day at half past eight and ends at half past three. On Wednesday school ends at twelve. The school bus comes into your street at eight and is at school at ten past eight. On Wednesday there is a swimming lesson: give your child a swimsuit or swimming trunks and a towel to take along. On Thursday the children go to the gym; they then wear a shirt and good shoes. Every Friday the teacher gives a dictation.' },
      { nl: 'De middagpauze: de kinderen eten om twaalf uur in de refter. Geef je kind een brooddoos mee met brood, een appel en water. Koekjes en chocolade mogen niet elke dag mee. Wil je kind warm eten? Een warm eten in de refter kost 3,50 euro. Dat betaal je aan het begin van de maand. In de speeltijd spelen de kinderen op de speelplaats, ook als het koud is: geef je kind een warme jas en een muts mee.', en: 'The lunch break: the children eat at twelve in the dining hall. Give your child a lunch box with bread, an apple and water. Biscuits and chocolate may not come along every day. Does your child want a hot meal? A hot meal in the dining hall costs 3.50 euros. You pay that at the beginning of the month. At break the children play in the playground, even when it is cold: give your child a warm coat and a woolly hat.' },
      { nl: 'Na school: kinderen die na school niet naar huis gaan, gaan naar de opvang. De opvang begint om half vier en sluit om zes uur. Een uur opvang kost 1 euro. Haal je kind voor zes uur. Op de speelplaats is er altijd een leerkracht.', en: 'After school: children who do not go home after school go to after-school care. After-school care begins at half past three and closes at six. One hour of care costs 1 euro. Collect your child before six. There is always a teacher in the playground.' },
      { nl: 'Het rapport: je kind krijgt een rapport in december, in maart en in juni. Na het rapport kan je met de juf of de meester praten over je kind. Heb je een vraag? Stuur een bericht naar de leerkracht, of kom na school naar de klas. Is je kind ziek? Bel dan voor negen uur naar de school.', en: 'The report: your child gets a report in December, in March and in June. After the report you can talk to the teacher about your child. Do you have a question? Send a message to the teacher, or come to the classroom after school. Is your child ill? Then call the school before nine.' },
      { nl: 'De schoolreis: op dinsdag 14 mei gaan de kinderen op schoolreis naar de zee. Wij gaan om acht uur met de bus weg en zijn om vijf uur weer op school. De schoolreis kost 20 euro. Elk kind neemt een brooddoos, water en een jas mee. Een telefoon mag niet mee. Met vriendelijke groeten, de leerkrachten van de school', en: 'The school trip: on Tuesday 14 May the children go on a school trip to the seaside. We leave at eight by bus and are back at school at five. The school trip costs 20 euros. Each child brings a lunch box, water and a coat. A phone may not come along. Kind regards, the teachers of the school' },
      { nl: 'De vader van Noor schrijft aan juf Ines: Dag juf Ines, bedankt voor de brief. Noor gaat op dinsdag en donderdag naar de opvang; op maandag, woensdag en vrijdag haal ik haar om half vier. Zij eet elke dag in de refter, maar zij wil geen warm eten. Noor mag graag mee op schoolreis. Nog een vraag: Noor is in mei jarig. Mag zij een taart meenemen voor haar klasgenoten? Het antwoord van juf Ines: Dag, bedankt voor het bericht. Een taart mag zeker. Wij zingen dan een lied voor Noor in de klas. Noor doet het goed op school: zij leest al veel en zij is lief voor haar klasgenoten. Wij zien je morgen op de speelplaats!', en: 'Noor’s father writes to juf Ines: Hello juf Ines, thank you for the letter. Noor goes to after-school care on Tuesday and Thursday; on Monday, Wednesday and Friday I collect her at half past three. She eats in the dining hall every day, but she does not want a hot meal. Noor would love to go on the school trip. One more question: Noor’s birthday is in May. May she bring a cake for her classmates? Juf Ines’s answer: Hello, thank you for the message. A cake is certainly allowed. We will then sing a song for Noor in class. Noor is doing well at school: she already reads a lot and she is kind to her classmates. See you tomorrow in the playground!' },
    ],
    glossary: [
      { nl: 'klas', en: 'class, classroom (de klas)' },
      { nl: 'vriendelijke groeten', en: 'kind regards (met vriendelijke groeten: the usual closing of a letter)' },
    ],
    items: [
      { paragraph: 0, nl: 'Voor wie is de brief?', choices: ['voor de ouders van de kinderen', 'voor de leerkrachten', 'voor de kinderen'], answer: 'voor de ouders van de kinderen' },
      { paragraph: 1, nl: 'Hoe laat stopt de school op woensdag?', answer: 'Om twaalf uur.', accept: ['Op woensdag stopt de school om twaalf uur.', 'Om 12 uur.', 'Twaalf uur.', 'De school stopt om twaalf uur.'] },
      { paragraph: 1, nl: 'Op donderdag is er zwemles.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoeveel kost een warm eten in de refter?', answer: '3,50 euro.', accept: ['Een warm eten kost 3,50 euro.', '3,50 euro', 'Het kost 3,50 euro.', 'Drie euro vijftig.'] },
      { paragraph: 2, nl: 'Wat wil de school zeggen met: koekjes en chocolade mogen niet elke dag mee?', choices: ['Een koekje mag, maar niet elke dag.', 'Koekjes en chocolade mogen nooit mee.', 'De kinderen moeten elke dag een koekje meenemen.'], answer: 'Een koekje mag, maar niet elke dag.' },
      { paragraph: 3, nl: 'Hoeveel kost een uur opvang?', answer: '1 euro.', accept: ['Een uur opvang kost 1 euro.', 'Eén euro.', '1 euro', 'Het kost 1 euro.', 'Een euro.'] },
      { paragraph: 4, nl: 'Wanneer krijgt je kind een rapport?', answer: 'In december, in maart en in juni.', accept: ['In december, maart en juni.', 'Je kind krijgt een rapport in december, in maart en in juni.', 'December, maart en juni.', 'In december, in maart en in juni krijgt je kind een rapport.'] },
      { paragraph: 4, nl: 'Wat moet je doen als je kind ziek is?', choices: ['voor negen uur naar de school bellen', 'een bericht naar de leerkracht sturen', 'na school naar de klas komen'], answer: 'voor negen uur naar de school bellen' },
      { paragraph: 5, nl: 'Wat mag niet mee op schoolreis?', answer: 'Een telefoon.', accept: ['Een telefoon mag niet mee.', 'De telefoon.', 'Een telefoon', 'Een telefoon mag niet mee op schoolreis.'] },
      { paragraph: 5, nl: 'De kinderen betalen niet voor de schoolreis.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 6, nl: 'Wat vraagt de vader van Noor aan juf Ines?', answer: 'Of Noor een taart mag meenemen voor haar klasgenoten.', accept: ['Of Noor een taart mag meenemen.', 'Mag Noor een taart meenemen voor haar klasgenoten?', 'Hij vraagt of Noor een taart mag meenemen.', 'Of zij een taart mag meenemen.', 'Hij vraagt of Noor een taart mag meenemen voor haar klasgenoten.', 'Of Noor een taart voor haar klasgenoten mag meenemen.'] },
      { paragraph: 6, nl: 'Wat vindt juf Ines van Noor?', answer: 'Noor doet het goed op school: zij leest al veel en is lief voor haar klasgenoten.', accept: ['Noor doet het goed op school.', 'Zij vindt dat Noor het goed doet.', 'Noor leest al veel en is lief.', 'Zij doet het goed.', 'Noor is lief voor haar klasgenoten.', 'Zij vindt dat Noor het goed doet op school.', 'Noor doet het goed.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Waar eten de kinderen in de middagpauze?', answer: 'de refter', accept: ['refter', 'een refter', 'in de refter'] },
        { nl: 'Het papier dat je kind in december, maart en juni krijgt, met hoe het op school gaat.', answer: 'het rapport', accept: ['rapport', 'een rapport'] },
        { nl: 'Waar spelen de kinderen in de speeltijd?', answer: 'de speelplaats', accept: ['speelplaats', 'een speelplaats', 'op de speelplaats'] },
        { nl: 'Waar blijven de kinderen na school als hun ouders nog werken?', answer: 'de opvang', accept: ['opvang', 'in de opvang'] },
        { nl: 'In die doos zit het brood voor de middag.', answer: 'de brooddoos', accept: ['brooddoos', 'een brooddoos'] },
        { nl: 'Een kind dat elke dag met Noor in de les zit, is haar … .', answer: 'de klasgenoot', accept: ['klasgenoot', 'een klasgenoot'] },
        { nl: 'Op dat papier staat wanneer de kinderen zwemles, turnzaal en dictee hebben.', answer: 'het lessenrooster', accept: ['lessenrooster', 'een lessenrooster'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks: with an object pronoun, in the perfect tense starting with gisteren, in one sentence with omdat, in the plural, or as a question with wanneer. Keep the meaning.',
      items: [
        { nl: 'Noor geeft haar klasgenoot een appel.', task: 'Zeg het met hem', answer: 'Noor geeft hem een appel.' },
        { nl: 'De meester wenst Noor een fijne verjaardag.', task: 'Zeg het met haar', answer: 'De meester wenst haar een fijne verjaardag.' },
        { nl: 'Noor eet haar brood in de refter.', task: 'Zeg het met gisteren (voltooide tijd)', answer: 'Gisteren heeft Noor haar brood in de refter gegeten.', accept: ['Noor heeft gisteren haar brood in de refter gegeten.'] },
        { nl: 'Noor neemt de schoolbus.', task: 'Zeg het met gisteren (voltooide tijd)', answer: 'Gisteren heeft Noor de schoolbus genomen.', accept: ['Noor heeft gisteren de schoolbus genomen.'] },
        { nl: 'Noor is blij. Zij heeft een taart voor haar klasgenoten.', task: 'Zeg het in één zin, met omdat', answer: 'Noor is blij omdat zij een taart voor haar klasgenoten heeft.', accept: ['Noor is blij, omdat zij een taart voor haar klasgenoten heeft.'] },
        { nl: 'De klasgenoot eet in de refter.', task: 'Zeg het in het meervoud', answer: 'De klasgenoten eten in de refter.' },
        { nl: 'De kinderen gaan op woensdag naar de zwemles.', task: 'Maak er een vraag van, met wanneer', answer: 'Wanneer gaan de kinderen naar de zwemles?' },
      ],
    },
  ],
};
