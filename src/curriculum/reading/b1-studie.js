// Lesson 90 · B1 · b1-studie — Een nieuw semester
// Reading part: the letter the university sends Lotte before the new semester. Flemish setting (Leuven).
export default {
  reading: {
    type: 'reading', title: 'Welkom in het nieuwe semester',
    instruction: 'At the start of September the university sends Lotte its letter about the new semester. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English and glosses open once its questions are answered. Watch the dates, the room numbers and what is and is not allowed in the exam.',
    paragraphs: [
      {
        nl: 'Leuven, 2 september. Beste Lotte, welkom in het nieuwe semester! Hier lees je wat je voor de eerste weken moet weten: de lessen, de lokalen, de docenten en de examens. Lees de brief goed en gooi hem niet weg voordat het semester geëindigd is. Heb je daarna nog een vraag? Op de website van de universiteit vind je elke dag wat nieuw is, en je kan ons altijd mailen.',
        en: 'Leuven, 2 September. Dear Lotte, welcome to the new semester! Here you can read what you need to know for the first weeks: the classes, the rooms, the lecturers and the exams. Read the letter carefully and do not throw it away before the semester has ended. Do you still have a question after that? On the university’s website you find what is new every day, and you can always e-mail us.',
      },
      {
        nl: 'De lessen. Het semester begint op maandag 16 september en eindigt op vrijdag 20 december. Je lessenrooster staat sinds vandaag op de website: log in met je wachtwoord en druk het af. De eerste les van je werkgroep is op dinsdag 17 september om negen uur, in lokaal 2.14 op de tweede verdieping, op de campus. Je werkgroep heeft twaalf studenten; de docent is Wouter Claes. In de werkgroep bespreek je elke week een opdracht, en je werkt samen met drie andere studenten aan een project.',
        en: 'The classes. The semester begins on Monday 16 September and ends on Friday 20 December. Your timetable has been on the website since today: log in with your password and print it. The first class of your seminar group is on Tuesday 17 September at nine, in room 2.14 on the second floor, on campus. Your seminar group has twelve students; the lecturer is Wouter Claes. In the seminar group you discuss an assignment every week, and you work on a project together with three other students.',
      },
      {
        nl: 'De docenten. Elke docent heeft op de campus een kantoor en een uur per week waarin je mag komen, ook als je geen afspraak hebt: dat uur staat op de website. Heb je een vraag over een les? Vraag het meteen na de les, of stuur een mail; de docent geeft binnen drie dagen een antwoord. Wil je bijles? De universiteit heeft een groep studenten uit het laatste jaar die bijles geven, voor acht euro per uur. Je vindt hun namen op de website.',
        en: 'The lecturers. Every lecturer has an office on campus and one hour a week when you may come, even without an appointment: that hour is on the website. Do you have a question about a class? Ask it right after the class, or send an e-mail; the lecturer answers within three days. Do you want tutoring? The university has a group of final-year students who give tutoring, for eight euros an hour. You find their names on the website.',
      },
      {
        nl: 'De examens. De examens zijn van maandag 13 januari tot vrijdag 31 januari. Je lessenrooster voor de examens krijg je op 1 december. Je cijfers staan op 14 februari op de website. Je bent geslaagd voor een vak als je tien op twintig hebt. Ben je niet geslaagd? Dan mag je het examen in augustus nog een keer doen. Op het examen mag je een pen, een potlood, een gom en een liniaal meenemen; een rekenmachine en een woordenboek mag je meenemen als de docent het zegt. Een telefoon mag niet in het lokaal.',
        en: 'The exams. The exams run from Monday 13 January to Friday 31 January. You get your exam timetable on 1 December. Your marks will be on the website on 14 February. You have passed a subject when you have ten out of twenty. Did you not pass? Then you may sit the exam once more in August. In the exam you may bring a pen, a pencil, an eraser and a ruler; a calculator and a dictionary you may bring when the lecturer says so. A phone is not allowed in the room.',
      },
      {
        nl: 'Op de campus. De bibliotheek is open van acht uur ’s ochtends tot elf uur ’s avonds, ook op zaterdag. Het laboratorium is open tijdens de lessen; wil je er op een ander uur werken met een microscoop, dan vraag je het aan de docent. Je kan in de bibliotheek kopiëren en afdrukken: vijf cent per keer. Woon je op een studentenkamer van de universiteit? Dan betaal je de huur op de eerste van elke maand, en je kamer moet tegen 30 juni leeg zijn.',
        en: 'On campus. The library is open from eight in the morning until eleven in the evening, also on Saturday. The laboratory is open during classes; if you want to work there with a microscope at another hour, you ask the lecturer. You can copy and print in the library: five cents a time. Do you live in a student room of the university? Then you pay the rent on the first of every month, and your room must be empty by 30 June.',
      },
      {
        nl: 'Nog dit. Onthoud je wachtwoord goed en geef het nooit aan een andere student. Schrijf je naam en je nummer op elk verslag dat je indient. En een goede tip van onze oudste docent: lees na elke les een half uur wat je in de les geschreven hebt, met een markeerstift in je hand, zodat je de woorden onthoudt voordat het examen komt. Wij wensen je een goed semester. De docenten van je werkgroep.',
        en: 'One more thing. Remember your password well and never give it to another student. Write your name and your number on every report you hand in. And a good tip from our oldest lecturer: after every class, read for half an hour what you wrote in class, with a highlighter in your hand, so that you remember the words before the exam comes. We wish you a good semester. The lecturers of your seminar group.',
      },
    ],
    glossary: [
      { nl: 'tip', en: 'tip, piece of advice (de tip)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de universiteit', 'een mail van Pieter', 'het lessenrooster'], answer: 'een brief van de universiteit' },
      { paragraph: 0, nl: 'Waar vind je elke dag wat nieuw is?', answer: 'Op de website van de universiteit.', accept: ['Op de website.', 'Je vindt het op de website van de universiteit.', 'Op internet.', 'Op het internet.'] },
      { paragraph: 1, nl: 'Wanneer is de eerste les van de werkgroep?', answer: 'Op dinsdag 17 september om negen uur.', accept: ['Dinsdag 17 september om negen uur.', 'Op dinsdag 17 september.', 'Dinsdag 17 september.', 'Op 17 september om negen uur.', 'Op dinsdag om negen uur.', 'Op dinsdag 17 september om 9 uur.', 'Dinsdag om negen uur.'] },
      { paragraph: 1, nl: 'Hoeveel studenten heeft de werkgroep?', choices: ['twaalf', 'drie', 'twintig'], answer: 'twaalf' },
      { paragraph: 2, nl: 'Hoeveel kost bijles per uur?', answer: 'Acht euro.', accept: ['8 euro.', 'Acht euro per uur.', '8 euro per uur.', 'Bijles kost acht euro per uur.', 'Het kost acht euro.'] },
      { paragraph: 2, nl: 'De docent geeft binnen een dag een antwoord op een mail.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'Wanneer staan de cijfers op de website?', answer: 'Op 14 februari.', accept: ['14 februari.', 'Op veertien februari.', 'Veertien februari.', 'De cijfers staan op 14 februari op de website.', 'In februari.'] },
      { paragraph: 3, nl: 'Wat mag je op het examen altijd meenemen?', choices: ['een telefoon', 'een rekenmachine', 'een gom en een liniaal'], answer: 'een gom en een liniaal' },
      { paragraph: 3, nl: '“Je bent geslaagd voor een vak als je tien op twintig hebt.” Wat staat hier?', choices: ['Negen op twintig is geslaagd.', 'Twaalf op twintig is geslaagd.', 'Je moet twintig op twintig hebben.'], answer: 'Twaalf op twintig is geslaagd.' },
      { paragraph: 4, nl: 'Tot hoe laat is de bibliotheek open?', answer: 'Tot elf uur ’s avonds.', accept: ['Tot elf uur.', 'Tot 11 uur.', 'De bibliotheek is open tot elf uur ’s avonds.', 'Tot 11 uur ’s avonds.', 'Elf uur ’s avonds.'] },
      { paragraph: 4, nl: 'Wanneer moet de studentenkamer leeg zijn?', answer: 'Tegen 30 juni.', accept: ['Op 30 juni.', '30 juni.', 'Tegen dertig juni.', 'De kamer moet tegen 30 juni leeg zijn.', 'In juni.', 'Op dertig juni.'] },
      { paragraph: 5, nl: 'Wat mag je nooit aan een andere student geven?', answer: 'Je wachtwoord.', accept: ['Het wachtwoord.', 'Mijn wachtwoord.', 'Je mag je wachtwoord nooit aan een andere student geven.', 'Je wachtwoord mag je nooit geven.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de kamer op de campus waar de les is, met een schoolbord en veel stoelen?', answer: 'het lokaal', accept: ['lokaal', 'een lokaal'] },
        { nl: 'Hoe heet de tijd van september tot december, of van februari tot juni, met lessen en daarna examens?', answer: 'het semester', accept: ['semester', 'een semester'] },
        { nl: 'Hoe heet het nummer dat je na een examen krijgt: twaalf op twintig, of acht op twintig?', answer: 'het cijfer', accept: ['cijfer', 'een cijfer'] },
        { nl: 'Hoe heet de man of de vrouw die aan de universiteit les geeft?', answer: 'de docent', accept: ['docent', 'een docent'] },
        { nl: 'Hoe heet het deel van de stad van de universiteit, met de lokalen, de bibliotheek en het laboratorium?', answer: 'de campus', accept: ['campus', 'een campus'] },
        { nl: 'Hoe heet het dikke boek waarin je een woord zoekt dat je niet kent?', answer: 'het woordenboek', accept: ['woordenboek', 'een woordenboek'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning and watch where the verb goes.',
      items: [
        { nl: 'Yasmine werkt in het laboratorium. Ines zoekt woorden in het woordenboek.', task: 'Zeg het in één zin, met terwijl', answer: 'Terwijl Yasmine in het laboratorium werkt, zoekt Ines woorden in het woordenboek.', accept: ['Ines zoekt woorden in het woordenboek terwijl Yasmine in het laboratorium werkt.', 'Terwijl Ines woorden in het woordenboek zoekt, werkt Yasmine in het laboratorium.', 'Yasmine werkt in het laboratorium terwijl Ines woorden in het woordenboek zoekt.'] },
        { nl: 'Lotte leest met een gele markeerstift. Zij kan de woorden onthouden.', task: 'Zeg het in één zin, met zodat', answer: 'Lotte leest met een gele markeerstift zodat zij de woorden kan onthouden.', accept: ['Lotte leest met een gele markeerstift, zodat zij de woorden kan onthouden.', 'Lotte leest met een gele markeerstift zodat zij de woorden onthouden kan.'] },
        { nl: 'Na de les geeft Lotte Noor bijles.', task: 'Zeg het in de verleden tijd, met heeft', answer: 'Na de les heeft Lotte Noor bijles gegeven.', accept: ['Lotte heeft Noor na de les bijles gegeven.', 'Lotte heeft na de les Noor bijles gegeven.'] },
        { nl: 'Is Lotte geslaagd? Bram weet het niet.', task: 'Zeg het in één zin, met of', answer: 'Bram weet niet of Lotte geslaagd is.', accept: ['Bram weet niet of Lotte is geslaagd.'] },
        { nl: 'Pieter kopieert de opdracht. De opdracht staat op het schoolbord.', task: 'Zeg het in één zin, met die', answer: 'Pieter kopieert de opdracht die op het schoolbord staat.' },
        { nl: 'Het examen was moeilijk. Lotte is geslaagd.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel het examen moeilijk was, is Lotte geslaagd.', accept: ['Lotte is geslaagd hoewel het examen moeilijk was.', 'Lotte is geslaagd, hoewel het examen moeilijk was.'] },
      ],
    },
  ],
};
