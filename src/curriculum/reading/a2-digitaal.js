// Lesson 62 · A2 · a2-digitaal — Een bericht met een bijlage
// Reading part: a message from the university in Leuven about its new website, and the messages Lotte and Bram exchange, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'Een bericht van de universiteit',
    instruction: 'Exam style, A2: a message the university in Leuven sends every student about its new website, then the messages Lotte and Bram exchange about a flat battery. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch what you must do, in which order, and the relative clauses with die.',
    paragraphs: [
      { nl: 'Beste student, de website van de universiteit is nieuw. Op maandag 3 februari opent de nieuwe website. Je logt in met je naam en een nieuw wachtwoord. Het nieuwe wachtwoord staat in de bijlage van dit bericht. Download de bijlage en sla het bestand op je computer op. Vergeet het wachtwoord niet!', en: 'Dear student, the university’s website is new. On Monday 3 February the new website opens. You log in with your name and a new password. The new password is in the attachment to this message. Download the attachment and save the file on your computer. Do not forget the password!' },
      { nl: 'Op de website vind je je lessen, je examens en de antwoorden van je leraren. Je kan ook een bericht naar een leraar sturen, en je ontvangt een bericht als er geen les is. Wil je een bestand afdrukken? De printer in de bibliotheek werkt met je kaart. Afdrukken kost 5 cent.', en: 'On the website you find your classes, your exams and the answers from your teachers. You can also send a message to a teacher, and you receive a message when there is no class. Do you want to print a file? The printer in the library works with your card. Printing costs 5 cents.' },
      { nl: 'Werkt de website niet? Is de verbinding slecht? Probeer het dan op een smartphone of een tablet. Werkt het dan nog niet? Bel dan naar 016 12 34 56, ’s ochtends. Neem je laptop mee naar de les, met een volle batterij en je oplader.', en: 'Is the website not working? Is the connection bad? Then try it on a smartphone or a tablet. Does it still not work? Then ring 016 12 34 56, in the morning. Bring your laptop to class, with a full battery and your charger.' },
      { nl: 'Lotte stuurt Bram een bericht: Bram, de nieuwe website van de universiteit werkt goed, maar de batterij van mijn laptop is leeg en mijn oplader is op school. Heb jij een oplader die past? Ik moet de bijlage voor morgen afdrukken. Bram: Ja, mijn oplader past. Hij is in de kast naast de printer. Stuur me het bestand, dan kan ik het afdrukken.', en: 'Lotte sends Bram a message: Bram, the university’s new website works well, but my laptop’s battery is empty and my charger is at school. Do you have a charger that fits? I have to print the attachment for tomorrow. Bram: Yes, my charger fits. It is in the cupboard next to the printer. Send me the file, then I can print it.' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een bericht van de universiteit', 'een brief van de dokter', 'een bericht van Bram'], answer: 'een bericht van de universiteit' },
      { paragraph: 0, nl: 'Waar staat het nieuwe wachtwoord?', answer: 'Het nieuwe wachtwoord staat in de bijlage van het bericht.', accept: ['In de bijlage.', 'In de bijlage van het bericht.', 'Het staat in de bijlage.', 'In de bijlage van dit bericht.', 'Het wachtwoord staat in de bijlage.'] },
      { paragraph: 1, nl: 'Afdrukken in de bibliotheek kost 5 cent.', choices: ['Waar', 'Niet waar'], answer: 'Waar' },
      { paragraph: 1, nl: 'Wanneer ontvang je een bericht?', answer: 'Je ontvangt een bericht als er geen les is.', accept: ['Als er geen les is.', 'Als een les niet is.', 'Je ontvangt een bericht, als er geen les is.', 'Als er geen les is, ontvang je een bericht.'] },
      { paragraph: 2, nl: 'Wat moet je doen als de website niet werkt?', choices: ['het op een smartphone of een tablet proberen', 'naar de bibliotheek gaan', 'een nieuw wachtwoord kopen'], answer: 'het op een smartphone of een tablet proberen' },
      { paragraph: 2, nl: 'Wat moet je meenemen naar de les?', answer: 'Je moet je laptop meenemen, met een volle batterij en je oplader.', accept: ['Je laptop, met een volle batterij en je oplader.', 'Je laptop en je oplader.', 'Je laptop.', 'Een laptop met een volle batterij en een oplader.', 'Je moet je laptop en je oplader meenemen.', 'Je laptop met een volle batterij en je oplader.'] },
      { paragraph: 3, nl: 'Wat wil Lotte?', choices: ['de bijlage afdrukken', 'een nieuwe laptop kopen', 'naar school gaan'], answer: 'de bijlage afdrukken' },
      { paragraph: 3, nl: 'Waar is de oplader van Bram?', answer: 'De oplader is in de kast naast de printer.', accept: ['In de kast naast de printer.', 'In de kast.', 'Hij is in de kast naast de printer.', 'Naast de printer, in de kast.', 'Hij is in de kast.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the message and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Wanneer opent de nieuwe website?', answer: 'De nieuwe website opent op maandag 3 februari.', accept: ['Op maandag 3 februari.', 'Op 3 februari.', 'Maandag 3 februari.', 'De website opent op 3 februari.', 'Op maandag.', 'Hij opent op maandag 3 februari.'] },
        { nl: 'Hoe log je in?', answer: 'Je logt in met je naam en een nieuw wachtwoord.', accept: ['Met je naam en een nieuw wachtwoord.', 'Met je naam en je wachtwoord.', 'Met een wachtwoord.', 'Je logt in met je naam en je wachtwoord.', 'Met je naam en een wachtwoord.'] },
        { nl: 'Wat kan je naar een leraar sturen?', answer: 'Je kan een bericht naar een leraar sturen.', accept: ['Een bericht.', 'Je kan een bericht sturen.', 'Een bericht naar een leraar.', 'Je kan een bericht naar de leraar sturen.'] },
        { nl: 'Hoe laat kan je bellen, als de website niet werkt?', answer: 'Je kan ’s ochtends bellen.', accept: ['’s Ochtends.', 'In de ochtend.', '’s Ochtends kan je bellen.', 'Je kan ’s ochtends naar 016 12 34 56 bellen.', 'Je belt ’s ochtends.'] },
        { nl: 'Wat is de bijlage van het bericht van Lotte aan Bram?', answer: 'De bijlage is de uitnodiging voor haar verjaardag.', accept: ['De uitnodiging voor haar verjaardag.', 'Een uitnodiging.', 'De uitnodiging.', 'Een uitnodiging voor haar verjaardag.', 'De bijlage is een uitnodiging.', 'De bijlage is de uitnodiging.'] },
        { nl: 'Wat doet Bram met het bestand?', answer: 'Hij slaat het bestand op zijn computer op.', accept: ['Hij slaat het op zijn computer op.', 'Hij slaat het bestand op.', 'Hij slaat het op.', 'Bram slaat het bestand op zijn computer op.', 'Hij slaat het bestand op zijn computer op en heeft de uitnodiging afgedrukt.', 'Hij slaat het op zijn computer op en heeft de uitnodiging afgedrukt.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: die or dat (join the two sentences into one with a relative clause starting with that word; the verb of the clause goes to the end), gisteren (say it in the perfect tense, starting with gisteren), vraag (make it a question).',
      items: [
        { nl: 'Lotte gebruikt een website. De website werkt goed.', task: 'die', answer: 'Lotte gebruikt een website die goed werkt.' },
        { nl: 'Bram heeft een printer. De printer staat naast zijn tafel.', task: 'die', answer: 'Bram heeft een printer die naast zijn tafel staat.' },
        { nl: 'Dit is het bestand. Lotte heeft het bestand gestuurd.', task: 'dat', answer: 'Dit is het bestand dat Lotte gestuurd heeft.', accept: ['Dit is het bestand dat Lotte heeft gestuurd.'] },
        { nl: 'Lotte stuurt het bericht naar Bram.', task: 'gisteren', answer: 'Gisteren heeft Lotte het bericht naar Bram gestuurd.', accept: ['Lotte heeft gisteren het bericht naar Bram gestuurd.'] },
        { nl: 'Bram downloadt de bijlage.', task: 'gisteren', answer: 'Gisteren heeft Bram de bijlage gedownload.', accept: ['Bram heeft gisteren de bijlage gedownload.'] },
        { nl: 'Lotte logt in met haar wachtwoord.', task: 'vraag', answer: 'Logt Lotte in met haar wachtwoord?' },
      ],
    },
  ],
};
