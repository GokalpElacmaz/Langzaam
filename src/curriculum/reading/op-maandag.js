// Lesson 26 · A1 · op-maandag — Op maandag om acht uur
// Reading part: Ines’s message inviting Lotte and Bram to Nederland for the weekend, with the programme of both days, hour by hour. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Een weekend in Nederland',
    instruction: 'Exam style, A1: a message from Ines in Nederland with the plan for Saturday and Sunday, like a small timetable. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the days and the clock times (half twaalf is 11:30). Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Lotte, komen jullie op zaterdag naar Nederland? Jullie trein gaat om acht uur in Leuven en is om half twaalf in onze stad. Mijn vader haalt jullie op het station.', en: 'Lotte, are you coming to the Netherlands on Saturday? Your train leaves Leuven at eight and is in our town at half past eleven. My father will pick you up at the station.' },
      { nl: 'Zaterdag: om twaalf uur eten wij thuis. Om twee uur gaan wij met de hond naar het park. Om half vijf zwemmen wij. Om zeven uur eten wij in een restaurant.', en: 'Saturday: at twelve we eat at home. At two we go to the park with the dog. At half past four we swim. At seven we eat in a restaurant.' },
      { nl: 'Zondag: om tien uur wandelen wij in de stad. Om half drie gaat jullie trein naar Leuven. Zaterdag om half twaalf! Ines', en: 'Sunday: at ten we walk in town. At half past two your train leaves for Leuven. Saturday at half past eleven! Ines' },
    ],
    items: [
      { paragraph: 0, nl: 'Hoe laat gaat de trein in Leuven?', choices: ['om acht uur', 'om elf uur', 'om half twaalf'], answer: 'om acht uur' },
      { paragraph: 0, nl: 'Wie haalt Lotte en Bram op het station?', answer: 'Haar vader haalt Lotte en Bram op het station.', accept: ['Haar vader.', 'Wouter.', 'De vader.', 'Haar vader haalt Lotte en Bram.', 'Wouter haalt Lotte en Bram.', 'De vader haalt Lotte en Bram op het station.', 'Haar vader haalt Lotte en Bram op het station'] },
      { paragraph: 1, nl: 'Om half vijf zwemmen zij.', choices: ['Waar', 'Niet waar'], answer: 'Waar' },
      { paragraph: 1, nl: 'Hoe laat gaan zij naar het park?', answer: 'Om twee uur.', accept: ['Om twee uur', 'Zij gaan om twee uur naar het park.', 'Ze gaan om twee uur naar het park.', 'Om 2 uur.', 'Om twee uur gaan zij naar het park.', 'Om twee uur gaan ze naar het park.'] },
      { paragraph: 2, nl: 'Wandelen zij op zondag in het park?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 2, nl: 'Hoe laat gaat de trein naar Leuven op zondag?', answer: 'Om half drie.', accept: ['Om half drie', 'De trein gaat om half drie.', 'Op zondag om half drie.', 'De trein gaat op zondag om half drie naar Leuven.', 'Om half 3.', 'Om half drie gaat de trein naar Leuven.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the weekend plan, or about Bram’s and Lotte’s week from the lesson, with a full Dutch sentence.',
      items: [
        { nl: 'Werkt Bram op vrijdag in Brussel?', answer: 'Nee, op vrijdag werkt Bram thuis.', accept: ['Nee.', 'Nee, hij werkt thuis.', 'Nee, Bram werkt op vrijdag thuis.', 'Nee, op vrijdag werkt hij thuis.', 'Nee, hij werkt op vrijdag thuis.'] },
        { nl: 'Hoe laat gaat de trein naar Brussel elke dag?', answer: 'De trein gaat elke dag om acht uur.', accept: ['Om acht uur.', 'Elke dag om acht uur.', 'De trein gaat om acht uur.', 'Om 8 uur.', 'Elke dag om 8 uur.'] },
        { nl: 'Hoe laat eten zij op zaterdag in het restaurant?', answer: 'Om zeven uur.', accept: ['Om zeven uur', 'Zij eten om zeven uur in het restaurant.', 'Ze eten om zeven uur in het restaurant.', 'Om 7 uur.', 'Op zaterdag om zeven uur.'] },
        { nl: 'Leert Lotte op zondag?', answer: 'Ja, Lotte leert elke dag.', accept: ['Ja.', 'Ja, zij leert elke dag.', 'Ja, ze leert elke dag.', 'Ja, Lotte leert op zondag.', 'Ja, zij leert ook op zondag.', 'Ja, ze leert ook op zondag.'] },
        { nl: 'Hoeveel dagen werkt Bram in Brussel?', answer: 'Bram werkt vier dagen in Brussel.', accept: ['Vier dagen.', 'Vier.', 'Hij werkt vier dagen in Brussel.', '4 dagen.', 'Vier dagen: maandag, dinsdag, woensdag en donderdag.'] },
        { nl: 'Hoe laat zwemmen zij op zaterdag?', answer: 'Om half vijf.', accept: ['Om half vijf', 'Zij zwemmen om half vijf.', 'Ze zwemmen om half vijf.', 'Op zaterdag om half vijf.', 'Om half 5.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: a time cue such as op maandag or om tien uur (start the sentence with it and put the verb second, before the subject), vraag (turn it into a yes/no question), niet (make it negative with niet), wij (change the subject to wij).',
      items: [
        { nl: 'Bram werkt in Brussel.', task: 'op maandag', answer: 'Op maandag werkt Bram in Brussel.' },
        { nl: 'Wij gaan naar de winkel.', task: 'om tien uur', answer: 'Om tien uur gaan wij naar de winkel.' },
        { nl: 'Lotte leest haar boek.', task: 'op zondag', answer: 'Op zondag leest Lotte haar boek.' },
        { nl: 'Bram gaat naar Brussel.', task: 'vraag', answer: 'Gaat Bram naar Brussel?' },
        { nl: 'De trein gaat om acht uur.', task: 'niet', answer: 'De trein gaat niet om acht uur.' },
        { nl: 'Ik ga om half tien naar het station.', task: 'wij', answer: 'Wij gaan om half tien naar het station.' },
      ],
    },
  ],
};
