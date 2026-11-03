// Lesson 33 · A1 · a1-elke-dag — Wat doe jij elke dag?
// Reading part: an e-mail from Ines in Nederland describing her working day, from the morning to Saturday. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Een dag in de winkel',
    instruction: 'Exam style, A1: an e-mail from Ines in Nederland about what she does every day, from the morning at home to the evening and Saturday. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the times and the verbs. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Lotte, wat doe ik elke dag? In de ochtend douche ik en ik poets mijn tanden. Ik maak koffie en ik geef de hond eten. Om acht uur neem ik de bus naar de winkel. De bus stopt voor de winkel.', en: 'Lotte, what do I do every day? In the morning I shower and I brush my teeth. I make coffee and I give the dog food. At eight I take the bus to the shop. The bus stops in front of the shop.' },
      { nl: 'In de winkel begin ik om negen uur. Ik help de klanten en ik gebruik de kassa. Om vier uur stop ik en ik sluit de winkel. Dan ontmoet ik mijn vriend in het park.', en: 'In the shop I start at nine. I help the customers and I use the till. At four I stop and I close the shop. Then I meet my boyfriend in the park.' },
      { nl: 'In de avond bel ik mijn moeder of ik bezoek mijn zus Sanne. Op zaterdag sport ik in de sporthal en dan dans ik met vrienden. En jij, Lotte? Wat doe jij elke dag? Ines', en: 'In the evening I phone my mother or I visit my sister Sanne. On Saturday I exercise at the sports hall and then I dance with friends. And you, Lotte? What do you do every day? Ines' },
    ],
    items: [
      { paragraph: 0, nl: 'Hoe laat neemt Ines de bus?', choices: ['om acht uur', 'om negen uur', 'om vier uur'], answer: 'om acht uur' },
      { paragraph: 0, nl: 'Waar stopt de bus?', answer: 'De bus stopt voor de winkel.', accept: ['Voor de winkel.', 'Voor de winkel', 'De bus stopt voor de winkel', 'Hij stopt voor de winkel.'] },
      { paragraph: 1, nl: 'Wat gebruikt Ines in de winkel?', choices: ['de kassa', 'de telefoon', 'de wasmachine'], answer: 'de kassa' },
      { paragraph: 1, nl: 'Hoe laat sluit Ines de winkel?', answer: 'Ines sluit de winkel om vier uur.', accept: ['Om vier uur.', 'Om 4 uur.', 'Om vier uur', 'Zij sluit de winkel om vier uur.', 'Ze sluit de winkel om vier uur.', 'Om vier uur sluit zij de winkel.', 'Om vier uur sluit ze de winkel.'] },
      { paragraph: 2, nl: 'Wie bezoekt Ines in de avond?', choices: ['haar zus', 'haar moeder', 'haar vriend'], answer: 'haar zus' },
      { paragraph: 2, nl: 'Waar sport Ines op zaterdag?', answer: 'Ines sport in de sporthal.', accept: ['In de sporthal.', 'In de sporthal', 'Zij sport in de sporthal.', 'Ze sport in de sporthal.', 'Op zaterdag sport zij in de sporthal.', 'Op zaterdag sport ze in de sporthal.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Ines’s day, or about Bram’s day from the lesson, with a full Dutch sentence.',
      items: [
        { nl: 'Poetst Ines haar tanden in de ochtend?', answer: 'Ja, in de ochtend poetst Ines haar tanden.', accept: ['Ja.', 'Ja, zij poetst haar tanden.', 'Ja, ze poetst haar tanden.', 'Ja, Ines poetst haar tanden in de ochtend.', 'Ja, in de ochtend poetst zij haar tanden.', 'Ja, in de ochtend poetst ze haar tanden.'] },
        { nl: 'Wat maakt Ines in de ochtend?', answer: 'Ines maakt koffie.', accept: ['Koffie.', 'Zij maakt koffie.', 'Ze maakt koffie.', 'In de ochtend maakt zij koffie.', 'Ines maakt koffie in de ochtend.'] },
        { nl: 'Wie helpt Ines in de winkel?', answer: 'Ines helpt de klanten.', accept: ['De klanten.', 'Zij helpt de klanten.', 'Ze helpt de klanten.', 'Ines helpt de klanten in de winkel.'] },
        { nl: 'Wie belt Ines in de avond?', answer: 'Ines belt haar moeder.', accept: ['Haar moeder.', 'Zij belt haar moeder.', 'Ze belt haar moeder.', 'In de avond belt zij haar moeder.', 'In de avond belt ze haar moeder.'] },
        { nl: 'Danst Ines op zaterdag?', answer: 'Ja, op zaterdag danst Ines met vrienden.', accept: ['Ja.', 'Ja, zij danst met vrienden.', 'Ja, ze danst met vrienden.', 'Ja, Ines danst op zaterdag.', 'Ja, op zaterdag danst zij met vrienden.', 'Ja, op zaterdag danst ze met vrienden.'] },
        { nl: 'Hoe laat neemt Bram de bus?', answer: 'Bram neemt de bus om acht uur.', accept: ['Om acht uur.', 'Om 8 uur.', 'Hij neemt de bus om acht uur.', 'Om acht uur neemt Bram de bus.', 'Om acht uur neemt hij de bus.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: hij or zij (change the subject to hij or zij and conjugate the verb; change the possessive too), a time cue such as om acht uur (start the sentence with it and put the verb second, before the subject), vraag (turn it into a yes/no question), moeten (say it with moet, with the verb at the end), niet (make it negative with niet).',
      items: [
        { nl: 'Ik douche in de ochtend.', task: 'hij', answer: 'Hij doucht in de ochtend.' },
        { nl: 'Ik poets mijn tanden.', task: 'zij', answer: 'Zij poetst haar tanden.' },
        { nl: 'Bram neemt de bus.', task: 'om acht uur', answer: 'Om acht uur neemt Bram de bus.' },
        { nl: 'Lotte belt haar moeder.', task: 'vraag', answer: 'Belt Lotte haar moeder?' },
        { nl: 'Ik sluit de winkel.', task: 'moeten', answer: 'Ik moet de winkel sluiten.' },
        { nl: 'De bus stopt bij het station.', task: 'niet', answer: 'De bus stopt niet bij het station.' },
      ],
    },
  ],
};
