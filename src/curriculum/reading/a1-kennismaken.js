// Lesson 22 · A1 · a1-kennismaken — Hallo, wat is jouw voornaam?
// Reading part: a registration form at the sports hall in Leuven, filled in by a new member, and the note the desk writes back. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Welkom in de sporthal',
    instruction: 'Exam style, A1: a simple form at the sports hall in Leuven, filled in by Pieter, a new member, and then a short note from the desk. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch which line is empty. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Welkom in de sporthal in Leuven! Voornaam: Pieter. Achternaam: Janssens. Leeftijd: 30 jaar. Adres: … Postcode: 3000. Woonplaats: Leuven. Land: België. Telefoon: 0470 12 34 56.', en: 'Welcome to the sports hall in Leuven! First name: Pieter. Surname: Janssens. Age: 30 years. Address: … Postcode: 3000. Town of residence: Leuven. Country: Belgium. Phone: 0470 12 34 56.' },
      { nl: 'Hallo Pieter, welkom! Pardon, jouw adres is leeg. Wat is jouw straat, en wat is jouw nummer? Schrijf jouw adres hier, alsjeblieft.', en: 'Hello Pieter, welcome! Excuse me, your address is empty. What is your street, and what is your number? Write your address here, please.' },
      { nl: 'Jouw nummer in de sporthal is 12. De sporthal is nieuw en groot. Er is ook een café: hier is koffie, thee en water. Bedankt, en welkom! De sporthal in Leuven.', en: 'Your number at the sports hall is 12. The sports hall is new and big. There is also a café: here there is coffee, tea and water. Thank you, and welcome! The sports hall in Leuven.' },
    ],
    items: [
      { paragraph: 0, nl: 'Hoe heet de man?', choices: ['Pieter Janssens', 'Jonas Janssens', 'Pieter Claes'], answer: 'Pieter Janssens' },
      { paragraph: 0, nl: 'Wat is zijn woonplaats?', answer: 'Zijn woonplaats is Leuven.', accept: ['Leuven.', 'Leuven', 'Hij woont in Leuven.', 'Pieter woont in Leuven.', 'De woonplaats is Leuven.', 'Zijn woonplaats is Leuven'] },
      { paragraph: 1, nl: 'Wat is leeg?', choices: ['het adres', 'de naam', 'de postcode'], answer: 'het adres' },
      { paragraph: 1, nl: 'Wat schrijft Pieter nu?', answer: 'Pieter schrijft zijn adres: zijn straat en zijn nummer.', accept: ['Zijn adres.', 'Zijn adres', 'Zijn straat en zijn nummer.', 'Zijn straat en nummer.', 'Hij schrijft zijn adres.', 'Pieter schrijft zijn adres.', 'Hij schrijft zijn straat en zijn nummer.'] },
      { paragraph: 2, nl: 'Is de sporthal oud?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 2, nl: 'Wat is zijn nummer in de sporthal?', answer: 'Zijn nummer is 12.', accept: ['12.', '12', 'Nummer 12.', 'Het nummer is 12.', 'Zijn nummer in de sporthal is 12.', 'Zijn nummer is 12'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the form with a full Dutch sentence.',
      items: [
        { nl: 'Wat is de voornaam?', answer: 'De voornaam is Pieter.', accept: ['Pieter.', 'Zijn voornaam is Pieter.', 'De voornaam is Pieter'] },
        { nl: 'Wat is de achternaam?', answer: 'De achternaam is Janssens.', accept: ['Janssens.', 'Zijn achternaam is Janssens.', 'De achternaam is Janssens'] },
        { nl: 'Woont Pieter in Nederland?', answer: 'Nee, hij woont in België.', accept: ['Nee.', 'Nee, hij woont in Leuven.', 'Nee, Pieter woont in België.', 'Nee, Pieter woont in Leuven.', 'Hij woont in België.', 'Nee, hij woont in Leuven, in België.'] },
        { nl: 'Wat is zijn postcode?', answer: 'Zijn postcode is 3000.', accept: ['3000.', '3000', 'De postcode is 3000.', 'Zijn postcode is 3000'] },
        { nl: 'Hoe oud is Pieter?', answer: 'Pieter is 30 jaar.', accept: ['30 jaar.', '30.', 'Hij is 30 jaar.', 'Hij is 30.', 'Pieter is 30.', 'Pieter is 30 jaar'] },
        { nl: 'Is de sporthal groot?', answer: 'Ja, de sporthal is groot.', accept: ['Ja.', 'De sporthal is groot.', 'Ja, de sporthal is nieuw en groot.', 'Ja, de sporthal is groot'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: vraag (turn it into a yes/no question), niet (make it negative with niet), geen (negative with geen), wij or hij (change the subject to wij or to hij; change the possessive too).',
      items: [
        { nl: 'Pieter woont in Leuven.', task: 'vraag', answer: 'Woont Pieter in Leuven?' },
        { nl: 'Ik heb een telefoon.', task: 'geen', answer: 'Ik heb geen telefoon.' },
        { nl: 'Mijn adres is leeg.', task: 'niet', answer: 'Mijn adres is niet leeg.' },
        { nl: 'Ik schrijf mijn naam.', task: 'wij', answer: 'Wij schrijven onze naam.', accept: ['Wij schrijven onze namen.'] },
        { nl: 'Zij heet Emma.', task: 'vraag', answer: 'Heet zij Emma?' },
        { nl: 'Lotte leert een nieuwe taal.', task: 'hij', answer: 'Hij leert een nieuwe taal.' },
      ],
    },
  ],
};
