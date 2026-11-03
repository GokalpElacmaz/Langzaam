// Lesson 44 · A2 · omdat — Ik ga niet, omdat het regent
// Reading part: the letter Lotte's school in Leuven sends about her exam on Friday. Flemish setting.
// The formal u is not taught until later, so the school writes je/jij, as the course does at this point.
export default {
  reading: {
    type: 'reading', title: 'Jouw examen',
    instruction: 'Exam style, A2: the letter Lotte gets from her language school in Leuven about her exam on Friday — when and where it is, what she must bring, and what the school thinks. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type where there is a box. Watch the times and the reasons (omdat, want, dat). Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Dag Lotte, Jouw examen Nederlands is op vrijdag 13 juni om negen uur, in kamer 12 in de school. Kamer 12 is boven. Kom om half negen, omdat het examen om negen uur begint. Als je laat komt, kan je het examen niet doen.', en: 'Hello Lotte, Your Dutch exam is on Friday 13 June at nine o’clock, in room 12 in the school. Room 12 is upstairs. Come at half past eight, because the exam starts at nine. If you come late, you cannot take the exam.' },
      { nl: 'Neem een pen en jouw paspoort. Je telefoon moet in jouw tas. Je mag geen boek gebruiken. Water mag. Het examen stopt om twaalf uur.', en: 'Bring a pen and your passport. Your phone must be in your bag. You may not use a book. Water is allowed. The exam ends at twelve o’clock.' },
      { nl: 'Het examen heeft drie oefeningen: lezen, schrijven en spreken. Wij denken dat het examen niet makkelijk is, maar wij weten dat jij elke dag leert. Wij hopen dat jouw examen goed gaat!', en: 'The exam has three parts: reading, writing and speaking. We think that the exam is not easy, but we know that you study every day. We hope that your exam goes well!' },
      { nl: 'Heb je een vraag? Bel de school: 016 12 34 56. Bel op maandag of op woensdag, tussen negen uur en twaalf uur. De leraar Nederlands', en: 'Do you have a question? Call the school: 016 12 34 56. Call on Monday or on Wednesday, between nine and twelve o’clock. The Dutch teacher' },
    ],
    items: [
      { paragraph: 0, nl: 'Voor wie is dit?', choices: ['voor Lotte', 'voor de leraar', 'voor Bram'], answer: 'voor Lotte' },
      { paragraph: 0, nl: 'Lotte moet om half negen komen, omdat …', choices: ['het examen om negen uur begint', 'de school om half negen sluit', 'de leraar koffie drinkt'], answer: 'het examen om negen uur begint' },
      { paragraph: 0, nl: 'Wanneer is het examen?', answer: 'Het examen is op vrijdag 13 juni om negen uur.', accept: ['Op vrijdag 13 juni.', 'Vrijdag 13 juni.', 'Op vrijdag 13 juni om negen uur.', 'Vrijdag 13 juni om negen uur.', 'Op vrijdag.', 'Op vrijdag om negen uur.', 'Het examen is op vrijdag 13 juni.', 'Op 13 juni.'] },
      { paragraph: 1, nl: 'Je mag een boek gebruiken.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Wat moet je nemen?', answer: 'Je moet een pen en jouw paspoort nemen.', accept: ['Een pen en een paspoort.', 'Een pen en jouw paspoort.', 'Een pen en mijn paspoort.', 'Een pen en het paspoort.', 'Je moet een pen en een paspoort nemen.', 'Ik moet een pen en mijn paspoort nemen.', 'Een pen en een paspoort'] },
      { paragraph: 2, nl: 'Wat denkt de school?', choices: ['dat het examen niet makkelijk is', 'dat Lotte nooit leert', 'dat het examen makkelijk is'], answer: 'dat het examen niet makkelijk is' },
      { paragraph: 2, nl: 'Hoeveel oefeningen heeft het examen?', answer: 'Het examen heeft drie oefeningen.', accept: ['Drie oefeningen.', 'Drie.', '3 oefeningen.', 'Het examen heeft 3 oefeningen.', 'Drie: lezen, schrijven en spreken.', 'Drie oefeningen: lezen, schrijven en spreken.'] },
      { paragraph: 3, nl: 'Wanneer kan je de school bellen?', answer: 'Op maandag of op woensdag, tussen negen uur en twaalf uur.', accept: ['Op maandag of op woensdag.', 'Maandag of woensdag.', 'Op maandag of woensdag.', 'Op maandag en op woensdag.', 'Tussen negen uur en twaalf uur.', 'Op maandag of op woensdag tussen negen uur en twaalf uur.', 'Maandag of woensdag, tussen negen uur en twaalf uur.', 'Je kan op maandag of op woensdag bellen.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the story of this lesson (the rainy week before Lotte’s exam) with a full Dutch sentence. Give the reason where there is one, with omdat or want.',
      items: [
        { nl: 'Wanneer heeft Lotte een examen?', answer: 'Lotte heeft vrijdag een examen.', accept: ['Vrijdag.', 'Op vrijdag.', 'Vrijdag om negen uur.', 'Op vrijdag om negen uur.', 'Zij heeft vrijdag een examen.', 'Lotte heeft op vrijdag een examen.', 'Lotte heeft vrijdag om negen uur een examen.'] },
        { nl: 'Is Bram moe?', answer: 'Ja, Bram is moe, omdat hij in Brussel gewerkt heeft.', accept: ['Ja.', 'Ja, Bram is moe.', 'Ja, hij is moe.', 'Ja, hij is moe, omdat hij vandaag in Brussel gewerkt heeft.', 'Ja, hij is moe, want hij heeft in Brussel gewerkt.', 'Ja, Bram is moe, want hij heeft vandaag in Brussel gewerkt.', 'Ja, hij heeft in Brussel gewerkt.', 'Ja, Bram is moe, omdat hij vandaag in Brussel gewerkt heeft.'] },
        { nl: 'Gaat Lotte met Bram en Max naar het park?', answer: 'Nee, Lotte gaat niet, omdat zij moet leren.', accept: ['Nee.', 'Nee, zij moet leren.', 'Nee, zij komt niet, omdat zij moet leren.', 'Nee, zij gaat niet naar het park.', 'Nee, omdat zij moet leren.', 'Nee, want zij moet leren.', 'Nee, Lotte moet leren.', 'Nee, Lotte gaat niet naar het park, omdat zij moet leren.'] },
        { nl: 'Hoe laat zijn Bram en Max thuis?', answer: 'Zij zijn om zeven uur thuis.', accept: ['Om zeven uur.', 'Om 7 uur.', 'Om zeven uur, denkt Bram.', 'Bram denkt om zeven uur.', 'Zij zijn om 7 uur thuis.', 'Bram en Max zijn om zeven uur thuis.', 'Om zeven uur, denkt hij.'] },
        { nl: 'Wat hoopt Lotte?', answer: 'Lotte hoopt dat haar examen goed gaat.', accept: ['Dat haar examen goed gaat.', 'Zij hoopt dat haar examen goed gaat.', 'Zij hoopt dat het examen goed gaat.', 'Lotte hoopt dat het examen goed gaat.', 'Dat het examen goed gaat.'] },
        { nl: 'Komen Bram en Lotte zaterdag naar de film?', answer: 'Ja, als het examen goed gaat, komen zij graag.', accept: ['Ja.', 'Ja, als het examen goed gaat.', 'Als het examen goed gaat.', 'Ja, als haar examen goed gaat.', 'Misschien.', 'Misschien, als het examen goed gaat.', 'Als haar examen goed gaat, komen zij graag.', 'Als het examen goed gaat, komen zij graag.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: omdat (join the two sentences into one with omdat — the verb of the second part goes to the end), want (join them with want — normal word order), dat (start with “Ik denk dat …” and put the verb at the end), als (start with “Als …” and put the verb of the second sentence before its subject after the comma), gisteren (perfect tense, starting with gisteren), vraag (make it a yes/no question).',
      items: [
        { nl: 'Lotte komt niet. Het regent.', task: 'omdat', answer: 'Lotte komt niet, omdat het regent.' },
        { nl: 'Bram is moe. Hij heeft in Brussel gewerkt.', task: 'want', answer: 'Bram is moe, want hij heeft in Brussel gewerkt.' },
        { nl: 'Het examen gaat goed.', task: 'dat', answer: 'Ik denk dat het examen goed gaat.' },
        { nl: 'Lotte leert elke dag. Zij heeft vrijdag een examen.', task: 'omdat', answer: 'Lotte leert elke dag, omdat zij vrijdag een examen heeft.' },
        { nl: 'Het examen gaat goed. Wij komen.', task: 'als', answer: 'Als het examen goed gaat, komen wij.' },
        { nl: 'Bram gaat met Max naar het park.', task: 'gisteren', answer: 'Gisteren is Bram met Max naar het park gegaan.', accept: ['Bram is gisteren met Max naar het park gegaan.'] },
        { nl: 'Lotte begrijpt het boek.', task: 'vraag', answer: 'Begrijpt Lotte het boek?' },
      ],
    },
  ],
};
