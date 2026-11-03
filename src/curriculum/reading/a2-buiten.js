// Lesson 55 · A2 · a2-buiten — Een weekend aan de kust
// Reading part: a leaflet of a campsite on an island in the Netherlands and a message from Jonas, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'Camping in de duinen',
    instruction: 'Exam style, A2: a leaflet of a campsite on an island on the Dutch coast, and the message Jonas sends Bram about it. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the prices, the times and what you may and may not do.',
    paragraphs: [
      { nl: 'Welkom op onze camping op een eiland in Nederland. De camping is in de duinen, dichtbij het strand en de zee. Je komt met de boot: de boot gaat elk uur van de haven naar het eiland, en in een half uur ben je er. Auto’s mogen niet op het eiland. Je komt met de fiets, of je loopt.', en: 'Welcome to our campsite on an island in the Netherlands. The campsite is in the dunes, close to the beach and the sea. You come by boat: the boat goes every hour from the harbour to the island, and in half an hour you are there. Cars are not allowed on the island. You come by bike, or you walk.' },
      { nl: 'Een kleine tent kost 20 euro voor een nacht. Een grote tent voor een gezin kost 35 euro voor een nacht. Op de camping is er een douche en een keuken, en een kleine winkel met brood, kaas en melk. De winkel opent om acht uur ’s ochtends.', en: 'A small tent costs 20 euros for one night. A big tent for a family costs 35 euros for one night. At the campsite there is a shower and a kitchen, and a small shop with bread, cheese and milk. The shop opens at eight in the morning.' },
      { nl: 'Wat kan je doen? Het pad in de duinen gaat naar het strand: een wandeling van twintig minuten. In het bos naast de camping zijn er paden voor fietsen. Op de heuvel heb je een mooi uitzicht op de zee en de haven. In de haven kan je een boot huren. Een picknick op het strand? Koop brood in onze winkel. In de zomer is de zee warm en kan je zwemmen.', en: 'What can you do? The path in the dunes goes to the beach: a twenty-minute walk. In the woods next to the campsite there are paths for bikes. On the hill you have a beautiful view of the sea and the harbour. In the harbour you can hire a boat. A picnic on the beach? Buy bread in our shop. In summer the sea is warm and you can swim.' },
      { nl: 'Jonas schrijft aan Bram: Bram, Emma en ik waren vorige zomer op het eiland. Wij sliepen in een kleine tent in de duinen. Het was mooi: de zee, de boten in de haven, de wandeling in het bos. Het regende maar één dag. Gaan jullie ook? Neem een warme trui mee: ’s avonds is het koud aan zee.', en: 'Jonas writes to Bram: Bram, Emma and I were on the island last summer. We slept in a small tent in the dunes. It was beautiful: the sea, the boats in the harbour, the walk in the woods. It rained only one day. Are you going too? Take a warm sweater along: in the evening it is cold by the sea.' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['Een camping zoekt gasten.', 'Een vriend schrijft een brief.', 'Een hotel in Leuven is gesloten.'], answer: 'Een camping zoekt gasten.' },
      { paragraph: 0, nl: 'Je mag met de auto naar het eiland.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Hoeveel kost een grote tent voor een nacht?', answer: 'Een grote tent kost 35 euro voor een nacht.', accept: ['35 euro.', '35 euro voor een nacht.', 'Een grote tent kost 35 euro.', '35 euro', 'Hij kost 35 euro.'] },
      { paragraph: 2, nl: 'Hoe lang is de wandeling naar het strand?', answer: 'De wandeling is twintig minuten.', accept: ['Twintig minuten.', '20 minuten.', 'Een wandeling van twintig minuten.', 'Twintig minuten', 'De wandeling naar het strand is twintig minuten.'] },
      { paragraph: 2, nl: 'Waar kan je een boot huren?', choices: ['in de haven', 'in het bos', 'op de heuvel'], answer: 'in de haven' },
      { paragraph: 3, nl: 'Wanneer waren Jonas en Emma op het eiland?', answer: 'Zij waren er vorige zomer.', accept: ['Vorige zomer.', 'Ze waren er vorige zomer.', 'Vorige zomer waren zij op het eiland.', 'Jonas en Emma waren vorige zomer op het eiland.', 'Zij waren vorige zomer op het eiland.', 'Ze waren vorige zomer op het eiland.'] },
      { paragraph: 3, nl: 'Wat moet Bram meenemen?', choices: ['een warme trui', 'een grote tent', 'een boot'], answer: 'een warme trui' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the leaflet and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Hoe kom je op het eiland?', answer: 'Je komt met de boot.', accept: ['Met de boot.', 'Met de boot van de haven.', 'Je komt met de boot op het eiland.', 'Je neemt de boot.', 'Met de boot uit de haven.'] },
        { nl: 'Hoeveel kost een kleine tent voor een nacht?', answer: 'Een kleine tent kost 20 euro voor een nacht.', accept: ['20 euro.', 'Twintig euro.', '20 euro voor een nacht.', 'Een kleine tent kost 20 euro.', 'Een kleine tent kost twintig euro.', 'Twintig euro voor een nacht.'] },
        { nl: 'Wat kan je in de winkel op de camping kopen?', answer: 'Je kan er brood, kaas en melk kopen.', accept: ['Brood, kaas en melk.', 'Je kan brood, kaas en melk kopen.', 'In de winkel kan je brood, kaas en melk kopen.', 'Brood, kaas en melk kan je er kopen.'] },
        { nl: 'Wat zie je op de heuvel?', answer: 'Op de heuvel heb je een mooi uitzicht op de zee en de haven.', accept: ['De zee en de haven.', 'Je ziet de zee en de haven.', 'Een mooi uitzicht op de zee en de haven.', 'Op de heuvel zie je de zee en de haven.', 'Je hebt een mooi uitzicht op de zee en de haven.'] },
        { nl: 'Waar sliepen Bram en Lotte vorig weekend?', answer: 'Zij sliepen in een tent op een kleine camping.', accept: ['In een tent.', 'In een tent op een camping.', 'Ze sliepen in een tent op een kleine camping.', 'Op een kleine camping.', 'In een tent op een kleine camping.', 'Zij sliepen in een tent.', 'Ze sliepen in een tent.'] },
        { nl: 'Wat zagen zij in de haven?', answer: 'Zij zagen twee boten en een groot schip.', accept: ['Twee boten en een groot schip.', 'Ze zagen twee boten en een groot schip.', 'Boten en een schip.', 'Twee boten en een schip.', 'In de haven waren twee boten en een groot schip.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: gisteren (say it in the perfect tense, starting with gisteren), vroeger (say it in the simple past, starting with vroeger), dan (make one sentence that compares the two with a comparative and dan), vraag (make it a question).',
      items: [
        { nl: 'Bram en Lotte slapen in een tent.', task: 'gisteren', answer: 'Gisteren hebben Bram en Lotte in een tent geslapen.', accept: ['Bram en Lotte hebben gisteren in een tent geslapen.'] },
        { nl: 'Zij lopen in de duinen naar het strand.', task: 'vroeger', answer: 'Vroeger liepen zij in de duinen naar het strand.', accept: ['Zij liepen vroeger in de duinen naar het strand.', 'Vroeger liepen ze in de duinen naar het strand.'] },
        { nl: 'Het schip is groot. De boot is niet zo groot.', task: 'dan', answer: 'Het schip is groter dan de boot.', accept: ['De boot is kleiner dan het schip.'] },
        { nl: 'Wij maken een wandeling in het bos.', task: 'gisteren', answer: 'Gisteren hebben wij een wandeling in het bos gemaakt.', accept: ['Wij hebben gisteren een wandeling in het bos gemaakt.'] },
        { nl: 'Het gras is nat.', task: 'vraag', answer: 'Is het gras nat?' },
        { nl: 'Wij nemen de trein naar Leuven.', task: 'vroeger', answer: 'Vroeger namen wij de trein naar Leuven.', accept: ['Wij namen vroeger de trein naar Leuven.'] },
      ],
    },
  ],
};
