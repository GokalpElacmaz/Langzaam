// Lesson 49 · A2 · ik-sta-op — Ik sta om zeven uur op
// Reading part: the messages Bram and a colleague exchange the evening before a work trip by train to a customer in Nederland. Dutch setting.
// The colleague has no name: the named colleagues of the story bible belong to the Leuven bike company, later in the course.
export default {
  reading: {
    type: 'reading', title: 'Morgen naar Nederland',
    instruction: 'Exam style, A2: the evening before a work trip, Bram and a colleague from his office in Brussels exchange messages: tomorrow they take the train to a customer in the Netherlands. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type where there is a box. Watch the times, and the separable verbs (opstaan, meenemen, aankomen, weggaan). Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Collega: Dag Bram! Morgen gaan wij naar Nederland, naar de klant. De trein gaat om zeven uur in Brussel weg. Sta je vroeg op? Bram: Ja, mijn wekker gaat om half zes. Ik kom om half zeven in Brussel aan.', en: 'Colleague: Hi Bram! Tomorrow we go to the Netherlands, to the customer. The train leaves Brussels at seven o’clock. Are you getting up early? Bram: Yes, my alarm clock goes off at half past five. I arrive in Brussels at half past six.' },
      { nl: 'Collega: Goed. Neem je laptop mee en je paspoort. Wij komen om tien uur in Nederland aan. De klant komt om elf uur. Bram: Goed. En wat doen wij ’s middags? Collega: Wij werken bij de klant. Hij heeft een nieuw kantoor.', en: 'Colleague: Good. Bring your laptop and your passport. We arrive in the Netherlands at ten o’clock. The customer comes at eleven. Bram: Fine. And what do we do in the afternoon? Colleague: We work at the customer’s. He has a new office.' },
      { nl: 'Bram: Hoe laat komen wij thuis? Collega: Wij gaan om vier uur weg en komen om zeven uur in Brussel aan. Bram: Goed, dan ben ik om acht uur thuis. Lotte kookt.', en: 'Bram: What time do we get home? Colleague: We leave at four o’clock and arrive in Brussels at seven. Bram: Good, then I’ll be home at eight o’clock. Lotte is cooking.' },
      { nl: 'Collega: Wij eten ’s avonds op de trein. Neem brood mee. Bram: Ik neem ook koffie mee! Collega: Ja, goed. Ik ga nu slapen, omdat ik morgen vroeg moet opstaan. Dag!', en: 'Colleague: In the evening we eat on the train. Bring bread. Bram: I’ll bring coffee too! Colleague: Yes, good. I’m going to sleep now, because I have to get up early tomorrow. Bye!' },
    ],
    items: [
      { paragraph: 0, nl: 'Waar is de klant?', choices: ['in Nederland', 'in Brussel', 'in Gent'], answer: 'in Nederland' },
      { paragraph: 0, nl: 'Hoe laat gaat de wekker?', answer: 'De wekker gaat om half zes.', accept: ['Om half zes.', 'Om half 6.', 'Half zes.', 'Om half zes', 'Zijn wekker gaat om half zes.', 'De wekker gaat om half zes', 'De wekker gaat om half 6.'] },
      { paragraph: 1, nl: 'Wat moet Bram meenemen?', choices: ['zijn laptop en zijn paspoort', 'zijn hond en zijn fiets', 'zijn boek en zijn pen'], answer: 'zijn laptop en zijn paspoort' },
      { paragraph: 1, nl: 'Hoe laat komen zij in Nederland aan?', answer: 'Zij komen om tien uur in Nederland aan.', accept: ['Om tien uur.', 'Om 10 uur.', 'Om tien uur', 'Zij komen om tien uur aan.', 'Zij komen om 10 uur aan.', 'Om tien uur komen zij in Nederland aan.', 'Zij komen om 10 uur in Nederland aan.'] },
      { paragraph: 2, nl: 'Zij komen om zeven uur in Brussel aan.', choices: ['Waar', 'Niet waar'], answer: 'Waar' },
      { paragraph: 2, nl: 'Hoe laat is Bram thuis?', answer: 'Bram is om acht uur thuis.', accept: ['Om acht uur.', 'Om 8 uur.', 'Om acht uur', 'Hij is om acht uur thuis.', 'Bram is om 8 uur thuis.', 'Dan is hij om acht uur thuis.', 'Hij is om 8 uur thuis.'] },
      { paragraph: 3, nl: 'Waar eten zij ’s avonds?', choices: ['op de trein', 'in een restaurant', 'thuis'], answer: 'op de trein' },
      { paragraph: 3, nl: 'Wat neemt Bram ook mee?', answer: 'Bram neemt ook koffie mee.', accept: ['Koffie.', 'Koffie', 'Hij neemt ook koffie mee.', 'Hij neemt koffie mee.', 'Bram neemt koffie mee.', 'Ook koffie.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Bram and Lotte’s Thursday and Friday (the story of this lesson) with a full Dutch sentence. Put the separable part at the end.',
      items: [
        { nl: 'Hoe laat gaat de wekker donderdag?', answer: 'De wekker gaat om zeven uur.', accept: ['Om zeven uur.', 'Om 7 uur.', 'Om zeven uur', 'De wekker gaat om 7 uur.', 'Donderdag gaat de wekker om zeven uur.', 'De wekker gaat donderdag om zeven uur.'] },
        { nl: 'Staat Lotte vroeg op?', answer: 'Nee, Lotte staat niet vroeg op, want zij werkt thuis.', accept: ['Nee.', 'Nee, zij staat niet vroeg op.', 'Nee, zij werkt thuis.', 'Nee, want zij werkt thuis.', 'Nee, omdat zij thuis werkt.', 'Nee, Lotte werkt thuis.', 'Nee, zij staat om half acht op.', 'Nee, Lotte staat niet vroeg op.'] },
        { nl: 'Wat eet Bram in de keuken?', answer: 'Bram eet brood met kaas.', accept: ['Brood met kaas.', 'Hij eet brood met kaas.', 'Brood met kaas', 'Bram eet zijn ontbijt: brood met kaas.', 'Zijn ontbijt: brood met kaas.', 'Hij eet zijn ontbijt: brood met kaas.'] },
        { nl: 'Waar zit de sleutel?', answer: 'De sleutel zit in zijn jas.', accept: ['In zijn jas.', 'In de jas.', 'Hij zit in zijn jas.', 'De sleutel zit in de jas.', 'In zijn jas', 'Hij zit in de jas.'] },
        { nl: 'Wie belt Bram op het station op?', answer: 'Bram belt zijn moeder op.', accept: ['Zijn moeder.', 'Hij belt zijn moeder op.', 'Zijn moeder in Gent.', 'Bram belt zijn moeder in Gent op.', 'Hij belt zijn moeder in Gent op.', 'Bram belt zijn moeder op'] },
        { nl: 'Hoe laat komen Bram en Lotte vrijdag thuis?', answer: 'Zij komen om twaalf uur ’s nachts thuis.', accept: ['Om twaalf uur.', 'Om twaalf uur ’s nachts.', 'Om 12 uur.', 'Om 12 uur ’s nachts.', 'Zij komen om twaalf uur thuis.', 'Zij komen om 12 uur thuis.', 'Om twaalf uur komen zij thuis.', 'Om twaalf uur ’s nachts komen zij thuis.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: gisteren (perfect tense, starting with gisteren — the participle of a separable verb is one word: opgestaan), moeten (say it with moeten: the separable verb goes back together at the end), vraag (make it a yes/no question), niet (make it negative with niet), wij or hij (change the subject to wij or hij).',
      items: [
        { nl: 'Bram staat om zeven uur op.', task: 'gisteren', answer: 'Gisteren is Bram om zeven uur opgestaan.', accept: ['Bram is gisteren om zeven uur opgestaan.'] },
        { nl: 'De trein komt laat aan.', task: 'gisteren', answer: 'Gisteren is de trein laat aangekomen.', accept: ['De trein is gisteren laat aangekomen.'] },
        { nl: 'Ik neem de hond mee.', task: 'wij', answer: 'Wij nemen de hond mee.' },
        { nl: 'Bram belt zijn moeder op.', task: 'vraag', answer: 'Belt Bram zijn moeder op?' },
        { nl: 'Wij gaan met Emma uit.', task: 'gisteren', answer: 'Gisteren zijn wij met Emma uitgegaan.', accept: ['Wij zijn gisteren met Emma uitgegaan.'] },
        { nl: 'Lotte staat vroeg op.', task: 'niet', answer: 'Lotte staat niet vroeg op.' },
        { nl: 'Bram staat om zeven uur op.', task: 'moeten', answer: 'Bram moet om zeven uur opstaan.' },
        { nl: 'Zij komen om elf uur in Gent aan.', task: 'hij', answer: 'Hij komt om elf uur in Gent aan.' },
      ],
    },
  ],
};
