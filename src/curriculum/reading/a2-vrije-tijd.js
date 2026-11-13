// Lesson 46 · A2 · a2-vrije-tijd — Wat doe jij graag?
// Reading part: the leaflet of the theatre in Leuven for the Sunday concert, and Lotte's message about the tickets. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Concert in het theater',
    instruction: 'Exam style, A2: the leaflet of the theatre in Leuven for the concert Bram and Lotte go to on Sunday — the programme, the tickets, how to get there — and the messages Bram and Lotte send about it. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type where there is a box. Watch the days, the times and the prices. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Het theater in Leuven. Concert op zondag 22 juni om acht uur: vier studenten spelen gitaar, piano en viool. Zij spelen oude en nieuwe liederen. De deur is open om half acht.', en: 'The theatre in Leuven. Concert on Sunday 22 June at eight o’clock: four students play guitar, piano and violin. They play old and new songs. The door opens at half past seven.' },
      { nl: 'Tickets: 12 euro. Studenten en kinderen: 8 euro. Je kan tickets kopen in het theater, op dinsdag en op donderdag tussen twee uur en zes uur, of bellen: 016 12 34 56. Reserveren is goed, want het theater is klein.', en: 'Tickets: 12 euros. Students and children: 8 euros. You can buy tickets at the theatre, on Tuesday and on Thursday between two and six o’clock, or call: 016 12 34 56. Booking is a good idea, because the theatre is small.' },
      { nl: 'Kom met de bus of met de fiets: er is geen garage bij het theater. Je fiets kan op het plein voor het theater. Het café in het theater is open om zeven uur: koffie, thee, bier en wijn. Het café sluit om twaalf uur.', en: 'Come by bus or by bike: there is no garage at the theatre. Your bike can go on the square in front of the theatre. The café in the theatre opens at seven o’clock: coffee, tea, beer and wine. The café closes at twelve o’clock.' },
      { nl: 'Ook in het theater: zaterdag 21 juni om drie uur, een film voor kinderen, 5 euro. Lotte: Bram, ik heb twee tickets gekocht voor zondag! Bram: Goed! Als het regent, nemen wij de bus.', en: 'Also at the theatre: Saturday 21 June at three o’clock, a film for children, 5 euros. Lotte: Bram, I have bought two tickets for Sunday! Bram: Great! If it rains, we take the bus.' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een uitnodiging voor een concert', 'een menukaart', 'een brief voor de dokter'], answer: 'een uitnodiging voor een concert' },
      { paragraph: 0, nl: 'Hoe laat is de deur open?', answer: 'De deur is open om half acht.', accept: ['Om half acht.', 'Om half acht', 'Om 7.30 uur.', 'Om half acht is de deur open.', 'De deur is om half acht open.', 'Zondag om half acht.'] },
      { paragraph: 1, nl: 'Hoeveel kost een ticket voor een student?', choices: ['8 euro', '12 euro', '5 euro'], answer: '8 euro' },
      { paragraph: 1, nl: 'Wanneer kan je tickets kopen in het theater?', answer: 'Op dinsdag en op donderdag, tussen twee uur en zes uur.', accept: ['Op dinsdag en op donderdag.', 'Dinsdag en donderdag.', 'Op dinsdag en donderdag.', 'Tussen twee uur en zes uur.', 'Op dinsdag en op donderdag tussen twee uur en zes uur.', 'Dinsdag en donderdag, tussen twee uur en zes uur.', 'Op dinsdag en op donderdag tussen twee en zes uur.'] },
      { paragraph: 2, nl: 'Het theater heeft een garage.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoe laat sluit het café?', answer: 'Het café sluit om twaalf uur.', accept: ['Om twaalf uur.', 'Om 12 uur.', 'Om twaalf uur', 'Het café sluit om 12 uur.'] },
      { paragraph: 3, nl: 'Wat heeft Lotte gekocht?', choices: ['twee tickets voor zondag', 'twee tickets voor zaterdag', 'een ticket voor de film'], answer: 'twee tickets voor zondag' },
      { paragraph: 3, nl: 'Wat doen Bram en Lotte als het regent?', answer: 'Als het regent, nemen zij de bus.', accept: ['Zij nemen de bus.', 'Dan nemen zij de bus.', 'De bus nemen.', 'Zij nemen de bus als het regent.', 'Bram en Lotte nemen de bus.', 'Als het regent, nemen Bram en Lotte de bus.', 'Zij nemen de bus, als het regent.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Bram and Lotte’s weekend (the story of this lesson) with a full Dutch sentence.',
      items: [
        { nl: 'Wat doet Lotte zaterdag?', answer: 'Lotte speelt tennis met een vriendin.', accept: ['Zij speelt tennis.', 'Tennis.', 'Zij speelt tennis met een vriendin.', 'Lotte speelt tennis.', 'Zaterdag speelt Lotte tennis met een vriendin.', 'Zaterdag speelt zij tennis.', 'Zij speelt zaterdag tennis.'] },
        { nl: 'Waar kijkt Bram naar in het museum?', answer: 'Hij kijkt naar een mooi schilderij.', accept: ['Naar een schilderij.', 'Naar een mooi schilderij.', 'Een schilderij.', 'Een mooi schilderij.', 'Bram kijkt naar een mooi schilderij.', 'Hij kijkt naar een schilderij.'] },
        { nl: 'Wat fotografeert Bram in de middag?', answer: 'Bram fotografeert de stad en de bomen in het park.', accept: ['De stad.', 'De stad en de bomen.', 'De stad en de bomen in het park.', 'Hij fotografeert de stad.', 'Hij fotografeert de stad en de bomen in het park.', 'Bram fotografeert de stad.', 'Hij fotografeert de stad en de bomen.'] },
        { nl: 'Leest Lotte graag?', answer: 'Ja, Lotte leest graag.', accept: ['Ja.', 'Ja, zij leest graag.', 'Lotte leest graag.', 'Ja, zij gaat naar de bibliotheek, omdat zij graag leest.', 'Ja, Lotte gaat naar de bibliotheek, omdat zij graag leest.'] },
        { nl: 'Wie speelt gitaar?', answer: 'Bram speelt gitaar.', accept: ['Bram.', 'Bram speelt gitaar', 'Hij speelt gitaar.', 'Bram speelt gitaar en Lotte speelt viool.'] },
        { nl: 'Wat leest Lotte in de bibliotheek?', answer: 'Lotte leest een Nederlands boek.', accept: ['Een Nederlands boek.', 'Een boek.', 'Zij leest een Nederlands boek.', 'Zij leest een boek.', 'Lotte leest een boek.', 'Een Nederlands boek'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: omdat (join the two sentences with omdat — verb to the end), want (join them with want — normal order), als (start with “Als …”, verb before subject after the comma), gisteren (perfect tense, starting with gisteren), vraag (make it a yes/no question), wij (change the subject to wij).',
      items: [
        { nl: 'Lotte gaat naar de bibliotheek. Zij leest graag.', task: 'omdat', answer: 'Lotte gaat naar de bibliotheek, omdat zij graag leest.' },
        { nl: 'Het regent. Wij nemen de bus.', task: 'als', answer: 'Als het regent, nemen wij de bus.' },
        { nl: 'Bram fotografeert de stad.', task: 'gisteren', answer: 'Gisteren heeft Bram de stad gefotografeerd.', accept: ['Bram heeft gisteren de stad gefotografeerd.'] },
        { nl: 'Zij oefenen een nieuw lied.', task: 'vraag', answer: 'Oefenen zij een nieuw lied?' },
        { nl: 'Het team wint de wedstrijd.', task: 'gisteren', answer: 'Gisteren heeft het team de wedstrijd gewonnen.', accept: ['Het team heeft gisteren de wedstrijd gewonnen.'] },
        { nl: 'Ik speel graag piano.', task: 'wij', answer: 'Wij spelen graag piano.' },
        { nl: 'Zij oefenen veel. Het lied is moeilijk.', task: 'want', answer: 'Zij oefenen veel, want het lied is moeilijk.' },
      ],
    },
  ],
};
