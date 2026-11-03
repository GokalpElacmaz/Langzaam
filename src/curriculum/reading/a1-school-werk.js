// Lesson 35 · A1 · a1-school-werk — Op school en op kantoor
// Reading part: the notice of Bram's Dutch course in Leuven — timetable, homework and the test dates. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Cursus Nederlands',
    instruction: 'Exam style, A1: the notice Bram gets from his Dutch course in Leuven — when the lessons are, what the homework is, when the test and the exam take place. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the days and the times. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Cursus Nederlands in Leuven. De les is op maandag en op woensdag, om zeven uur. De leraar helpt graag. Er zijn twintig leerlingen in de les. De cursus kost 60 euro.', en: 'Dutch course in Leuven. The lesson is on Monday and on Wednesday, at seven o’clock. The teacher is glad to help. There are twenty learners in the class. The course costs 60 euros.' },
      { nl: 'Huiswerk voor woensdag: oefening 3 en oefening 4. Schrijf de oefeningen in jouw schrift. Jij hebt jouw laptop niet nodig in de les. Neem jouw agenda en een pen.', en: 'Homework for Wednesday: exercise 3 and exercise 4. Write the exercises in your notebook. You do not need your laptop in the lesson. Bring your diary and a pen.' },
      { nl: 'De toets is op vrijdag 12 juni, om zes uur. Het examen is op maandag 29 juni in kamer 4. Kom om half negen, alstublieft. Het examen begint om negen uur.', en: 'The test is on Friday 12 June, at six o’clock. The exam is on Monday 29 June in room 4. Please come at half past eight. The exam starts at nine o’clock.' },
    ],
    items: [
      { paragraph: 0, nl: 'Is de les op dinsdag?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 0, nl: 'Hoe laat begint de les?', answer: 'De les begint om zeven uur.', accept: ['Om zeven uur.', 'Om 7 uur.', 'De les begint om 7 uur.', 'De les is om zeven uur.', 'Om zeven uur'] },
      { paragraph: 1, nl: 'Heb je jouw laptop nodig in de les?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 1, nl: 'Wat is het huiswerk?', answer: 'Het huiswerk is oefening 3 en oefening 4.', accept: ['Oefening 3 en oefening 4.', 'Oefening 3 en 4.', 'Oefening drie en oefening vier.', 'Oefening drie en vier.', 'Het huiswerk is oefening 3 en 4.', 'Het huiswerk is oefening drie en oefening vier.'] },
      { paragraph: 2, nl: 'Het examen is in mei.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoe laat is de toets?', answer: 'De toets is om zes uur.', accept: ['Om zes uur.', 'Om 6 uur.', 'De toets is om 6 uur.', 'Op vrijdag om zes uur.', 'Vrijdag om zes uur.', 'De toets is op vrijdag om zes uur.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Bram’s work and his course with a full Dutch sentence.',
      items: [
        { nl: 'Waar werkt Bram?', answer: 'Bram werkt bij een klein bedrijf in Leuven.', accept: ['Bij een klein bedrijf.', 'Bij een klein bedrijf in Leuven.', 'Hij werkt bij een klein bedrijf.', 'Hij werkt bij een klein bedrijf in Leuven.', 'In Leuven.', 'Bram werkt in Leuven.'] },
        { nl: 'Hoe heet zijn collega?', answer: 'Zijn collega heet Lotte.', accept: ['Lotte.', 'De collega heet Lotte.', 'Zij heet Lotte.', 'Zijn collega heet Lotte'] },
        { nl: 'Wat leert Bram op maandag?', answer: 'Op maandag leert Bram Nederlands.', accept: ['Nederlands.', 'Bram leert Nederlands.', 'Hij leert Nederlands.', 'Bram leert op maandag Nederlands.', 'Hij leert op maandag Nederlands.', 'Op maandag leert hij Nederlands.'] },
        { nl: 'Is de toets op maandag?', answer: 'Nee, de toets is op vrijdag.', accept: ['Nee.', 'De toets is op vrijdag.', 'Nee, de toets is niet op maandag.', 'Nee, op vrijdag.', 'Nee, de toets is op vrijdag'] },
        { nl: 'Heeft Bram veel huiswerk?', answer: 'Ja, Bram heeft veel huiswerk.', accept: ['Ja.', 'Ja, hij heeft veel huiswerk.', 'Hij heeft veel huiswerk.', 'Bram heeft veel huiswerk.'] },
        { nl: 'Waar schrijft Bram de datum?', answer: 'Bram schrijft de datum in zijn agenda.', accept: ['In zijn agenda.', 'Hij schrijft de datum in zijn agenda.', 'In de agenda.', 'Bram schrijft de datum in de agenda.', 'In zijn agenda'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: niet (make it negative with niet), geen (negative with geen), vraag (turn it into a yes/no question), wij or hij (change the subject to wij or hij), meervoud (put the subject in the plural and change the verb).',
      items: [
        { nl: 'De leraar heeft een laptop.', task: 'geen', answer: 'De leraar heeft geen laptop.' },
        { nl: 'Het scherm is groot.', task: 'vraag', answer: 'Is het scherm groot?' },
        { nl: 'Ik werk op kantoor.', task: 'wij', answer: 'Wij werken op kantoor.' },
        { nl: 'De les is op maandag.', task: 'niet', answer: 'De les is niet op maandag.' },
        { nl: 'De student leert Nederlands.', task: 'meervoud', answer: 'De studenten leren Nederlands.' },
        { nl: 'Wij hebben een toets op vrijdag.', task: 'hij', answer: 'Hij heeft een toets op vrijdag.' },
      ],
    },
  ],
};
