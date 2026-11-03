// Lesson 50 · A2 · a2-huishouden — Het huis is weer schoon
// Reading part: the instructions on the washing machine at home in Leuven, and the notes Lotte and Bram leave each other about the chores. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'De wasmachine',
    instruction: 'Exam style, A2: first the instruction card on the washing machine in Bram and Lotte’s house, then the note Lotte leaves Bram on the table and his answer. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type where there is a box. Watch what you must and must not do, and what has already been done. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'De wasmachine. Doe het wasgoed in de wasmachine en sluit de deur. Doe een beetje zeep in de wasmachine: niet veel. Kies warm of koud water. Een hemd of een trui: koud water. Lakens en handdoeken: warm water.', en: 'The washing machine. Put the laundry in the washing machine and close the door. Put a little soap in the washing machine: not much. Choose warm or cold water. A shirt or a sweater: cold water. Sheets and towels: warm water.' },
      { nl: 'De wasmachine werkt een uur. Open de deur niet als de wasmachine werkt! Dan stopt de wasmachine en gaat de deur open. Doe het natte wasgoed op het wasrek, met wasknijpers. Als de zon er is, kan het wasrek in de tuin staan. Het wasgoed is morgen droog. Strijk het hemd als het droog is.', en: 'The washing machine runs for an hour. Do not open the door while the washing machine is running! Then the washing machine stops and the door opens. Put the wet laundry on the drying rack, with clothes pegs. If the sun is out, the drying rack can stand in the garden. The laundry is dry tomorrow. Iron the shirt when it is dry.' },
      { nl: 'Lotte: Bram, ik ben om zes uur thuis. Wil jij de woonkamer stofzuigen en de vloer in de keuken vegen? De stofzuiger staat in de kast. De vaatwasser is nog kapot: de afwas staat in de keuken. Kan jij afwassen? Als ik thuiskom, kan ik afdrogen. De vuilniszak is vol: neem hem mee naar buiten, alsjeblieft. Bedankt!', en: 'Lotte: Bram, I’ll be home at six o’clock. Will you vacuum the living room and sweep the kitchen floor? The vacuum cleaner is in the cupboard. The dishwasher is still broken: the washing-up is in the kitchen. Can you wash up? When I get home, I can dry. The rubbish bag is full: take it outside, please. Thanks!' },
      { nl: 'Bram: Goed! Ik heb al gestofzuigd en geveegd. Ik heb ook al afgewassen: de borden en de koppen zijn schoon. De vuilniszak staat buiten. En ik heb mijn hemd gestreken! Max heeft geslapen.', en: 'Bram: Fine! I have already vacuumed and swept. I have already washed up too: the plates and the cups are clean. The rubbish bag is outside. And I have ironed my shirt! Max slept.' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['hoe de wasmachine werkt', 'een menukaart', 'een brief voor de dokter'], answer: 'hoe de wasmachine werkt' },
      { paragraph: 0, nl: 'Een trui: warm of koud water?', choices: ['koud water', 'warm water'], answer: 'koud water' },
      { paragraph: 0, nl: 'Wat moet je doen als het wasgoed in de wasmachine is?', answer: 'Je moet de deur sluiten.', accept: ['De deur sluiten.', 'Sluit de deur.', 'Je moet de deur sluiten', 'De deur sluiten', 'Je sluit de deur.', 'Dan moet je de deur sluiten.'] },
      { paragraph: 1, nl: 'Je mag de deur openen als de wasmachine werkt.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Hoe lang werkt de wasmachine?', answer: 'De wasmachine werkt een uur.', accept: ['Een uur.', 'Eén uur.', '1 uur.', 'Een uur', 'De wasmachine werkt één uur.', 'De wasmachine werkt 1 uur.'] },
      { paragraph: 2, nl: 'Wat wil Lotte?', choices: ['dat Bram stofzuigt en veegt', 'dat Bram kookt', 'dat Bram het wasgoed strijkt'], answer: 'dat Bram stofzuigt en veegt' },
      { paragraph: 2, nl: 'Waar staat de stofzuiger?', answer: 'De stofzuiger staat in de kast.', accept: ['In de kast.', 'In de kast', 'Hij staat in de kast.', 'De stofzuiger staat in de kast'] },
      { paragraph: 3, nl: 'Wat heeft Bram al gedaan?', answer: 'Hij heeft al gestofzuigd, geveegd en afgewassen.', accept: ['Gestofzuigd, geveegd en afgewassen.', 'Hij heeft gestofzuigd en geveegd.', 'Bram heeft gestofzuigd, geveegd en afgewassen.', 'Hij heeft al gestofzuigd en geveegd.', 'Hij heeft gestofzuigd, geveegd, afgewassen en gestreken.', 'Bram heeft al gestofzuigd, geveegd en afgewassen.', 'Gestofzuigd en geveegd.', 'Hij heeft gestofzuigd, geveegd en afgewassen.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the Saturday when Bram and Lotte clean the house (the story of this lesson) with a full Dutch sentence.',
      items: [
        { nl: 'Wat willen Bram en Lotte zaterdag doen?', answer: 'Zij willen het huis schoonmaken.', accept: ['Het huis schoonmaken.', 'Bram en Lotte willen het huis schoonmaken.', 'Het huis schoonmaken', 'Zij willen zaterdag het huis schoonmaken.', 'Zaterdag willen zij het huis schoonmaken.'] },
        { nl: 'Wat heeft Bram gestofzuigd?', answer: 'Bram heeft de woonkamer gestofzuigd.', accept: ['De woonkamer.', 'Hij heeft de woonkamer gestofzuigd.', 'De woonkamer', 'Bram heeft de woonkamer gestofzuigd'] },
        { nl: 'Wat doet Lotte nu?', answer: 'Lotte dweilt de vloer.', accept: ['Zij dweilt de vloer.', 'Dweilen.', 'Zij dweilt.', 'Lotte dweilt de vloer', 'Nu dweilt zij de vloer.', 'Lotte dweilt nu de vloer.', 'Zij dweilt nu de vloer.'] },
        { nl: 'Werkt de vaatwasser?', answer: 'Nee, de vaatwasser is kapot.', accept: ['Nee.', 'Nee, hij is kapot.', 'De vaatwasser is kapot.', 'Nee, de vaatwasser is kapot', 'Nee, de vaatwasser werkt niet.', 'Nee, de vaatwasser is nog kapot.'] },
        { nl: 'Hoeveel wasknijpers heeft Lotte gekocht?', answer: 'Lotte heeft tien wasknijpers gekocht.', accept: ['Tien wasknijpers.', 'Tien.', '10 wasknijpers.', 'Zij heeft tien wasknijpers gekocht.', 'Lotte heeft 10 wasknijpers gekocht.', 'Tien, omdat de oude wasknijpers kapot zijn.', 'Zij heeft tien wasknijpers gekocht, omdat de oude wasknijpers kapot zijn.'] },
        { nl: 'Wat neemt Bram mee naar buiten?', answer: 'Bram neemt de vuilniszak mee naar buiten.', accept: ['De vuilniszak.', 'Hij neemt de vuilniszak mee.', 'De vuilniszak', 'Hij neemt de vuilniszak mee naar buiten.', 'Bram neemt de vuilniszak mee.', 'De vuilniszak, want hij is vol.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: gisteren (perfect tense, starting with gisteren — the participle of a separable verb is one word: schoongemaakt, opgeruimd), moeten (say it with moeten: the separable verb goes back together at the end), omdat (join the two sentences with omdat — verb to the end), vraag (make it a yes/no question), niet (make it negative with niet), wij (change the subject to wij).',
      items: [
        { nl: 'Bram stofzuigt de woonkamer.', task: 'gisteren', answer: 'Gisteren heeft Bram de woonkamer gestofzuigd.', accept: ['Bram heeft gisteren de woonkamer gestofzuigd.'] },
        { nl: 'Lotte dweilt de vloer.', task: 'gisteren', answer: 'Gisteren heeft Lotte de vloer gedweild.', accept: ['Lotte heeft gisteren de vloer gedweild.'] },
        { nl: 'Bram ruimt de keuken op.', task: 'moeten', answer: 'Bram moet de keuken opruimen.' },
        { nl: 'Ik strijk het hemd.', task: 'wij', answer: 'Wij strijken het hemd.' },
        { nl: 'Lotte veegt de keuken.', task: 'vraag', answer: 'Veegt Lotte de keuken?' },
        { nl: 'Bram maakt de badkamer schoon.', task: 'gisteren', answer: 'Gisteren heeft Bram de badkamer schoongemaakt.', accept: ['Bram heeft gisteren de badkamer schoongemaakt.'] },
        { nl: 'Bram wil zijn hemd strijken.', task: 'niet', answer: 'Bram wil zijn hemd niet strijken.' },
        { nl: 'Bram neemt de vuilniszak mee. Hij is vol.', task: 'omdat', answer: 'Bram neemt de vuilniszak mee, omdat hij vol is.' },
      ],
    },
  ],
};
