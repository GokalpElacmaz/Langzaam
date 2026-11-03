// Lesson 45 · A2 · a2-restaurant — Mag ik de menukaart?
// Reading part: the menu of the small restaurant by the beach in Nederland where Emma and Jonas ate (lesson 39), with Emma's note. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'De menukaart',
    instruction: 'Exam style, A2: Emma sends Lotte the menu of the small restaurant by the beach in the Netherlands where she and Jonas ate, with a short note. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type where there is a box. Watch the dishes and the prices. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Emma: Dag Lotte! Dit is de menukaart. Het restaurant is klein en bij het strand, in Nederland. Jonas en ik hebben de vis geproefd: heel lekker! De ober is lief en de prijzen zijn goed. Willen jullie in augustus ook gaan? Dan reserveer ik een tafel voor vier.', en: 'Emma: Hi Lotte! This is the menu. The restaurant is small and by the beach, in the Netherlands. Jonas and I tasted the fish: very tasty! The waiter is kind and the prices are good. Do you two want to go as well in August? Then I’ll book a table for four.' },
      { nl: 'Menukaart. Voorgerechten: soep met tomaat, 6 euro. Salade met kaas en appel, 8 euro. Brood met boter en knoflook, 4 euro.', en: 'Menu. Starters: tomato soup, 6 euros. Salad with cheese and apple, 8 euros. Bread with butter and garlic, 4 euros.' },
      { nl: 'Hoofdgerechten: vis met rijst en saus, 18 euro. Kip met pasta en champignons, 16 euro. Pasta met spinazie, courgette en paprika, 14 euro. Nagerechten: taart met aardbeien, 7 euro. Taart met kersen, 6 euro.', en: 'Main courses: fish with rice and sauce, 18 euros. Chicken with pasta and mushrooms, 16 euros. Pasta with spinach, courgette and bell pepper, 14 euros. Desserts: strawberry tart, 7 euros. Cherry tart, 6 euros.' },
      { nl: 'Water 2 euro, sap 3 euro, koffie of thee 2,50 euro, bier 3,50 euro, een glas wijn 5 euro. Het restaurant is open elke dag om twaalf uur, maar niet op maandag. Een tafel reserveren? Bel: 06 12 34 56 78. Je kan betalen met kaart of contant. Peper en zout, olie en azijn staan op de tafel.', en: 'Water 2 euros, juice 3 euros, coffee or tea 2.50 euros, beer 3.50 euros, a glass of wine 5 euros. The restaurant opens every day at twelve o’clock, but not on Monday. Want to book a table? Call: 06 12 34 56 78. You can pay by card or in cash. Pepper and salt, oil and vinegar are on the table.' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat wil Emma?', choices: ['in augustus naar het restaurant gaan', 'de vis proeven', 'een hotel reserveren'], answer: 'in augustus naar het restaurant gaan' },
      { paragraph: 0, nl: 'Wat hebben Emma en Jonas geproefd?', answer: 'Zij hebben de vis geproefd.', accept: ['De vis.', 'Vis.', 'De vis', 'Emma en Jonas hebben de vis geproefd.', 'Zij hebben vis geproefd.', 'Ze hebben de vis geproefd'] },
      { paragraph: 1, nl: 'Hoeveel kost de soep?', choices: ['6 euro', '8 euro', '4 euro'], answer: '6 euro' },
      { paragraph: 2, nl: 'Er is een nagerecht met aardbeien.', choices: ['Waar', 'Niet waar'], answer: 'Waar' },
      { paragraph: 2, nl: 'Wat is het hoofdgerecht met kip?', answer: 'Kip met pasta en champignons.', accept: ['Kip met pasta en champignons', 'Het hoofdgerecht met kip is kip met pasta en champignons.', 'Pasta en champignons.', 'Kip met pasta.', 'Kip met pasta en champignons, 16 euro.'] },
      { paragraph: 2, nl: 'Hoeveel kost de pasta met spinazie?', answer: 'De pasta met spinazie kost 14 euro.', accept: ['14 euro.', 'Veertien euro.', '14 euro', 'De pasta kost 14 euro.', 'De pasta met spinazie, courgette en paprika kost 14 euro.', 'De pasta met spinazie kost veertien euro.'] },
      { paragraph: 3, nl: 'Is het restaurant open op maandag?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 3, nl: 'Hoe kan je betalen?', answer: 'Je kan betalen met kaart of contant.', accept: ['Met kaart of contant.', 'Met kaart of contant', 'Met kaart.', 'Contant of met kaart.', 'Je kan met kaart of contant betalen.', 'Ik kan betalen met kaart of contant.', 'Met een kaart of contant.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Bram and Lotte’s evening in the restaurant (the story of this lesson) with a full Dutch sentence.',
      items: [
        { nl: 'Waar zijn Bram en Lotte?', answer: 'Zij zijn in een restaurant in Leuven.', accept: ['In een restaurant.', 'In een restaurant in Leuven.', 'Bram en Lotte zijn in een restaurant.', 'In Leuven.', 'Bram en Lotte zijn in een restaurant in Leuven.', 'Zij zijn in een restaurant.'] },
        { nl: 'Wat wil Lotte zien?', answer: 'Lotte wil de menukaart zien.', accept: ['De menukaart.', 'Zij wil de menukaart zien.', 'Zij vraagt de menukaart.', 'Lotte vraagt de menukaart.', 'De menukaart, alstublieft.', 'De menukaart'] },
        { nl: 'Wat kiest Bram?', answer: 'Bram kiest soep.', accept: ['Soep.', 'Hij kiest soep.', 'Bram kiest de soep.', 'Hij kiest de soep.', 'Soep', 'De soep.'] },
        { nl: 'Wil Bram peper in de soep?', answer: 'Nee, hij wil geen peper, want de soep is al lekker.', accept: ['Nee.', 'Nee, hij wil geen peper.', 'Nee, de soep is al lekker.', 'Nee, want de soep is al lekker.', 'Nee, omdat de soep al lekker is.', 'Nee, Bram wil geen peper.', 'Nee, hij wil geen peper, omdat de soep al lekker is.', 'Nee, Bram wil geen peper, want de soep is al lekker.'] },
        { nl: 'Willen zij een nagerecht?', answer: 'Nee, zij willen geen nagerecht.', accept: ['Nee.', 'Zij willen geen nagerecht.', 'Nee, geen nagerecht.', 'Nee, Bram en Lotte willen geen nagerecht.'] },
        { nl: 'Hoeveel fooi geeft Bram?', answer: 'Bram geeft twee euro fooi.', accept: ['Twee euro.', '2 euro.', 'Twee euro fooi.', 'Hij geeft twee euro fooi.', 'Hij geeft 2 euro fooi.', 'Bram geeft 2 euro.', 'Bram geeft 2 euro fooi.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: gisteren (perfect tense, starting with gisteren), vraag (make it a yes/no question), omdat (join the two sentences with omdat — verb to the end), want (join them with want — normal order), dat (start with “Ik denk dat …”), wij (change the subject to wij), niet (make it negative with niet).',
      items: [
        { nl: 'Lotte bestelt een salade.', task: 'gisteren', answer: 'Gisteren heeft Lotte een salade besteld.', accept: ['Lotte heeft gisteren een salade besteld.'] },
        { nl: 'Bram proeft de soep.', task: 'vraag', answer: 'Proeft Bram de soep?' },
        { nl: 'Bram wil geen peper. De soep is al lekker.', task: 'omdat', answer: 'Bram wil geen peper, omdat de soep al lekker is.' },
        { nl: 'Zij bestellen vis. Zij hebben honger.', task: 'want', answer: 'Zij bestellen vis, want zij hebben honger.' },
        { nl: 'De rekening is vijftig euro.', task: 'dat', answer: 'Ik denk dat de rekening vijftig euro is.' },
        { nl: 'Ik bestel een hoofdgerecht.', task: 'wij', answer: 'Wij bestellen een hoofdgerecht.' },
        { nl: 'Lotte wil de rekening.', task: 'niet', answer: 'Lotte wil de rekening niet.' },
      ],
    },
  ],
};
