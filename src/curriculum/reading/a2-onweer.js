// Lesson 70 · A2 · a2-onweer — Morgen komt er onweer
// Reading part: a weather warning the city of Leuven sends to everyone who lives there. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Morgen onweer',
    instruction: 'Exam style, A2: the evening before the storm, the city of Leuven sends this warning to everyone in the city; Bram reads it after the weather forecast. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the times and the days. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      { nl: 'Bericht van de stad Leuven: morgen onweer. Het weerbericht zegt dat er morgen, donderdag 15 juni, onweer komt. In de ochtend is het nog zonnig en warm: twintig graden. In de middag is het bewolkt en waait het hard. Tussen vier uur en acht uur in de avond komt er onweer met bliksem, donder, veel regen en hagel.', en: 'Message from the city of Leuven: thunderstorm tomorrow. The weather forecast says that a thunderstorm is coming tomorrow, Thursday 15 June. In the morning it is still sunny and warm: twenty degrees. In the afternoon it is cloudy and very windy. Between four and eight in the evening a thunderstorm comes with lightning, thunder, a lot of rain and hail.' },
      { nl: 'Wat moet je doen? Blijf binnen als er onweer is. Ga niet in het park of in het bos: onder een boom is het gevaarlijk bij bliksem. Haal je fiets en de stoelen uit de tuin naar binnen, of doe ze in de schuur. Sluit de ramen. Honden en katten zijn vaak bang voor de donder: laat ze binnen.', en: 'What should you do? Stay inside when there is a thunderstorm. Do not go into the park or the forest: under a tree it is dangerous during lightning. Bring your bike and the chairs from the garden inside, or put them in the shed. Close the windows. Dogs and cats are often afraid of thunder: keep them inside.' },
      { nl: 'Rijd niet met de auto als het hard waait. Na het onweer zijn er grote plassen op de straat. Fiets langzaam. De bus rijdt morgen in de avond niet.', en: 'Do not drive when it is very windy. After the thunderstorm there are big puddles on the street. Cycle slowly. The bus does not run tomorrow evening.' },
      { nl: 'Is er water in je huis? Bel dan naar de stad: 016 12 34 56. Wij helpen altijd, ook ’s nachts. Vrijdag is het weer zonnig, met 22 graden. In het weekend is het mooi weer.', en: 'Is there water in your house? Then call the city: 016 12 34 56. We always help, also at night. On Friday it is sunny again, with 22 degrees. At the weekend the weather is fine.' },
    ],
    glossary: [
      { nl: 'gevaarlijk', en: 'dangerous' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een bericht van de stad', 'een brief van de school', 'een bericht van een winkel'], answer: 'een bericht van de stad' },
      { paragraph: 0, nl: 'Wanneer komt het onweer?', answer: 'Morgen, tussen vier uur en acht uur in de avond.', accept: ['Morgen.', 'Donderdag 15 juni.', 'Tussen vier uur en acht uur.', 'Morgen tussen vier en acht uur.', 'Donderdag, tussen vier uur en acht uur in de avond.', 'Morgen in de avond.', 'Tussen vier en acht uur in de avond.', 'Op donderdag 15 juni.'] },
      { paragraph: 0, nl: 'In de ochtend is het koud.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Waar moet je blijven als er onweer is?', answer: 'Je moet binnen blijven.', accept: ['Binnen.', 'Je blijft binnen.', 'Binnen, in het huis.', 'Thuis.', 'Ik moet binnen blijven.', 'Je moet binnen blijven als er onweer is.'] },
      { paragraph: 1, nl: 'Wat doe je met de stoelen uit de tuin?', answer: 'Je haalt ze naar binnen of doet ze in de schuur.', accept: ['Naar binnen halen.', 'Je haalt ze naar binnen.', 'Je doet ze in de schuur.', 'In de schuur.', 'Naar binnen.', 'Je haalt ze naar binnen of je doet ze in de schuur.', 'Ik haal ze naar binnen.'] },
      { paragraph: 2, nl: 'De bus rijdt morgen in de avond niet.', choices: ['Waar', 'Niet waar'], answer: 'Waar' },
      { paragraph: 3, nl: 'Wie bel je als er water in je huis is?', answer: 'Je belt naar de stad.', accept: ['De stad.', 'Je belt de stad.', 'De stad: 016 12 34 56.', 'Naar de stad.', 'Ik bel naar de stad.', 'Ik bel de stad.'] },
      { paragraph: 3, nl: 'Hoe is het weer op vrijdag?', choices: ['zonnig', 'bewolkt', 'er is onweer'], answer: 'zonnig' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the warning and about the day of the storm at Bram and Lotte’s with a full Dutch sentence.',
      items: [
        { nl: 'Wat zegt het weerbericht?', answer: 'Het weerbericht zegt dat er morgen onweer komt.', accept: ['Dat er morgen onweer komt.', 'Er komt morgen onweer.', 'Morgen komt er onweer.', 'Het zegt dat er morgen onweer komt.', 'Het weerbericht zegt dat er onweer komt.'] },
        { nl: 'Hoe warm is het in de ochtend?', answer: 'In de ochtend is het twintig graden.', accept: ['Twintig graden.', '20 graden.', 'Het is twintig graden.', 'Het is in de ochtend twintig graden.', 'Het is 20 graden.'] },
        { nl: 'Is Max bang voor de donder?', answer: 'Ja, Max is bang voor de donder.', accept: ['Ja.', 'Ja, hij is bang voor de donder.', 'Ja, hij is bang.', 'Ja, Max is bang.'] },
        { nl: 'Wat ziet Lotte na het onweer aan de hemel?', answer: 'Zij ziet een regenboog.', accept: ['Een regenboog.', 'Lotte ziet een regenboog.', 'Een regenboog aan de hemel.', 'Zij ziet een regenboog aan de hemel.'] },
        { nl: 'Waar speelt Noor na het onweer?', answer: 'Noor speelt in de plassen.', accept: ['In de plassen.', 'Zij speelt in de plassen.', 'In de plassen in de straat.', 'In de plassen, met haar regenjas.', 'Zij speelt in de plassen met haar regenjas.'] },
        { nl: 'Wat zien Bram en Lotte in de avond?', answer: 'Zij zien de maan en de sterren.', accept: ['De maan en de sterren.', 'Bram en Lotte zien de maan en de sterren.', 'De sterren en de maan.', 'Zij zien de sterren en de maan.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: vraag (make it a question), geen (make it negative), gisteren (say it in the perfect tense, starting with gisteren), morgen (say it in the future with zullen, starting with morgen), groter (say it in one sentence with a comparative and dan), dat (join with a dat-clause, verb at the end), als (start with als, then the main clause with the verb first).',
      items: [
        { nl: 'Het regent.', task: 'morgen', answer: 'Morgen zal het regenen.', accept: ['Het zal morgen regenen.'] },
        { nl: 'Er is hagel.', task: 'geen', answer: 'Er is geen hagel.' },
        { nl: 'Het weerbericht zegt: er komt onweer.', task: 'dat', answer: 'Het weerbericht zegt dat er onweer komt.' },
        { nl: 'Het is koud. Wij blijven binnen.', task: 'als', answer: 'Als het koud is, blijven wij binnen.', accept: ['Als het koud is blijven wij binnen.'] },
        { nl: 'Vandaag is het warm. Morgen is het heel warm.', task: 'groter', answer: 'Morgen is het warmer dan vandaag.', accept: ['Het is morgen warmer dan vandaag.'] },
        { nl: 'Bram kijkt naar het weerbericht.', task: 'gisteren', answer: 'Gisteren heeft Bram naar het weerbericht gekeken.', accept: ['Bram heeft gisteren naar het weerbericht gekeken.'] },
        { nl: 'Lotte ziet de bliksem.', task: 'vraag', answer: 'Ziet Lotte de bliksem?' },
      ],
    },
  ],
};
