// Lesson 177 · B2 · b2-universiteit — Jonas studeert in Gent
// Reading part: the university's admission letter for the master's, with three conditions (Flemish setting, Gent).
const reading = {
  type: 'reading', title: 'Toegelaten, op drie voorwaarden',
  instruction: 'In July, Jonas receives the letter from the faculty about his master’s: he is admitted, but on conditions. Read it one paragraph at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the dates, the amounts, and what happens if a condition is not met.',
  paragraphs: [
    {
      nl: 'Gent, 8 juli. Geachte heer, beste Jonas, de faculteit heeft uw aanvraag voor de master biologie onderzocht. Wij zijn blij u te kunnen zeggen dat u aan de master mag beginnen, op drie voorwaarden. Lees deze brief daarom goed: uw inschrijving is pas zeker als alles wat in deze drie voorwaarden staat, gedaan is. Uw dossier heeft het nummer 2291; schrijf dat nummer in elke mail aan de faculteit.',
      en: 'Ghent, 8 July. Dear Sir, dear Jonas, the faculty has examined your application for the master’s in biology. We are glad to be able to tell you that you may start the master’s, on three conditions. So read this letter carefully: your enrolment is only certain once everything in these three conditions has been done. Your file has the number 2291; write that number in every e-mail to the faculty.',
    },
    {
      nl: 'Eerste voorwaarde: uw diploma. Uit uw dossier zien wij dat u nog zes studiepunten van uw bachelor mist en dat u daarvoor in augustus een herexamen hebt. Een student kan pas aan een master beginnen als hij alle studiepunten van zijn bachelor heeft. Wij vragen u dus om ons uw diploma, of een attest van de faculteit dat u geslaagd bent, niet later dan 20 september te bezorgen. Slaagt u niet voor het herexamen, dan kunt u dit jaar niet beginnen; wij houden uw dossier dan tot volgend jaar open, en u hoeft geen nieuwe aanvraag te doen.',
      en: 'First condition: your degree. From your file we see that you are still six credits short of your bachelor’s and that you have a resit for them in August. A student can only start a master’s once he has all the credits of his bachelor’s. So we ask you to deliver to us your degree, or a certificate from the faculty that you have passed, no later than 20 September. If you do not pass the resit, you cannot start this year; we then keep your file open until next year, and you do not need to make a new application.',
    },
    {
      nl: 'Tweede voorwaarde: twee werkcolleges statistiek. In uw bachelor had u geen statistiek. In de master is statistiek nodig voor het onderzoek en voor uw thesis. U krijgt daarom in het eerste semester twee werkcolleges statistiek, samen 6 studiepunten, boven op het programma van 60 studiepunten. Deze werkcolleges staan al op uw lesrooster, op dinsdag van 14 tot 17 uur. U moet ervoor slagen voor u aan uw thesis mag beginnen. Studenten die in het eerste jaar van de bachelor al statistiek hadden, hoeven deze werkcolleges niet te doen; dat is bij u niet zo.',
      en: 'Second condition: two statistics seminars. In your bachelor’s you had no statistics. In the master’s, statistics is needed for the research and for your thesis. You therefore get two statistics seminars in the first semester, 6 credits together, on top of the programme of 60 credits. These seminars are already on your timetable, on Tuesday from 14 to 17 o’clock. You must pass them before you may start your thesis. Students who already had statistics in the first year of the bachelor’s do not need to do these seminars; that is not the case for you.',
    },
    {
      nl: 'Derde voorwaarde: het inschrijvingsgeld. Het inschrijvingsgeld voor dit jaar is 1.116 euro. Omdat u een studiebeurs hebt aangevraagd, betaalt u nu alleen 120 euro, voor 30 september. Als u de studiebeurs krijgt, is dat alles wat u betaalt. Krijgt u de studiebeurs niet, dan ontvangt u in december een factuur voor de andere 996 euro, die u in drie keer mag betalen. Belangrijk: wie op 1 oktober nog niets betaald heeft, kan in januari geen examens doen.',
      en: 'Third condition: the enrolment fee. The enrolment fee for this year is 1,116 euros. Because you have applied for a student grant, you now pay only 120 euros, before 30 September. If you get the grant, that is all you pay. If you do not get the grant, you receive an invoice in December for the other 996 euros, which you may pay in three instalments. Important: anyone who has paid nothing by 1 October cannot sit exams in January.',
    },
    {
      nl: 'De eerste weken. De lessen beginnen op maandag 22 september. In de eerste week is er geen les, maar leert u de faculteit, de bibliotheek en de laboratoria kennen. Uw lesrooster en uw syllabussen vindt u na 1 september op de website van de universiteit; de syllabussen van de werkcolleges koopt u in de eerste les, voor ongeveer 15 euro per stuk. Wie een studentenkot zoekt, kan nog tot 15 augustus een aanvraag doen bij de universiteit. De universiteit heeft dit jaar 2.400 koten, maar er zijn meer vragen dan kamers, en de koten in het centrum gaan het eerst weg. Wie al een kot heeft, hoeft niets te doen; u hebt er al een.',
      en: 'The first weeks. Classes start on Monday 22 September. In the first week there are no classes, but you get to know the faculty, the library and the laboratories. You will find your timetable and your course books on the university website after 1 September; the course books for the seminars you buy in the first class, for about 15 euros each. Anyone looking for a student room can still apply to the university until 15 August. The university has 2,400 rooms this year, but there are more requests than rooms, and the rooms in the centre go first. Anyone who already has a room does not need to do anything; you already have one.',
    },
    {
      nl: 'Wat elke student van de faculteit verder nog moet weten. Het eerste: de examenperiode van het eerste semester loopt van 5 tot 30 januari, en die van het tweede semester van 1 tot 27 juni; de herexamens zijn in augustus. Wie in juni voor alles slaagt, heeft een lange zomer; wie herexamens heeft, blokt in augustus. Het tweede: in de master schrijft u een thesis van ongeveer 25.000 woorden. Alles wat u uit boeken of artikels gebruikt, citeert u met de naam van de schrijver en het jaar. Zonder die naam is het plagiaat, en plagiaat is fraude: de faculteit geeft dan een nul voor de thesis, en wie het nog eens doet, mag een jaar lang geen examens doen.',
      en: 'What every student of the faculty also needs to know. First: the exam period of the first semester runs from 5 to 30 January, and that of the second semester from 1 to 27 June; the resits are in August. Anyone who passes everything in June has a long summer; anyone with resits crams in August. Second: in the master’s you write a thesis of about 25,000 words. Everything you use from books or articles, you cite with the name of the author and the year. Without that name it is plagiarism, and plagiarism is fraud: the faculty then gives a zero for the thesis, and anyone who does it again may not sit exams for a year.',
    },
    {
      nl: 'Wij wensen u een goede zomer en een goed herexamen. Wij hopen u in september in Gent te zien, en in juli van volgend jaar op de uitreiking van uw diploma. Hebt u vragen over deze brief? Mail dan naar de dienst voor studenten van de faculteit, met het nummer van uw dossier. Met vriendelijke groeten, de decaan van de faculteit, in naam van de rector.',
      en: 'We wish you a good summer and a good resit. We hope to see you in Ghent in September, and in July of next year at the ceremony for your degree. Do you have questions about this letter? Then e-mail the faculty’s student office, with the number of your file. Kind regards, the dean of the faculty, on behalf of the rector.',
    },
  ],
  glossary: [
    { nl: 'voorwaarden', en: 'conditions (de voorwaarde, plural voorwaarden)' },
    { nl: 'voorwaarde', en: 'condition (de voorwaarde)' },
    { nl: 'statistiek', en: 'statistics (de statistiek)' },
    { nl: 'decaan', en: 'dean, the head of a faculty (de decaan)' },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de universiteit aan een student', 'een brief van Jonas aan de rector', 'een artikel over de universiteit'], answer: 'een brief van de universiteit aan een student' },
    { paragraph: 0, nl: 'Wat moet Jonas in elke mail aan de faculteit schrijven?', answer: 'Het nummer van zijn dossier, 2291.', accept: ['Het nummer van zijn dossier.', 'Nummer 2291.', '2291.', 'Hij moet het nummer van zijn dossier schrijven.', 'Het nummer 2291.', 'Het nummer van het dossier.'] },
    { paragraph: 1, nl: 'Hoeveel studiepunten van zijn bachelor mist Jonas nog?', answer: 'Zes studiepunten.', accept: ['Zes.', '6 studiepunten.', 'Hij mist nog zes studiepunten.', 'Nog zes studiepunten.', '6.', 'Hij mist er nog zes.'] },
    { paragraph: 1, nl: 'Wat gebeurt er als Jonas niet slaagt voor zijn herexamen?', choices: ['hij kan dit jaar niet beginnen', 'hij moet een nieuwe aanvraag doen', 'hij mag toch beginnen'], answer: 'hij kan dit jaar niet beginnen' },
    { paragraph: 2, nl: 'Waarom krijgt Jonas twee werkcolleges boven op het programma?', choices: ['omdat hij in zijn bachelor geen statistiek had', 'omdat hij een herexamen heeft', 'omdat hij een studiebeurs krijgt'], answer: 'omdat hij in zijn bachelor geen statistiek had' },
    { paragraph: 2, nl: 'Wanneer zijn de twee werkcolleges?', answer: 'Op dinsdag van 14 tot 17 uur.', accept: ['Dinsdag van 14 tot 17 uur.', 'Op dinsdag.', 'Op dinsdag tussen 14 en 17 uur.', 'Ze zijn op dinsdag van 14 tot 17 uur.', 'Op dinsdag, van twee tot vijf.', 'Elke dinsdag van 14 tot 17 uur.'] },
    { paragraph: 3, nl: 'Hoeveel betaalt Jonas nu, voor 30 september?', answer: '120 euro.', accept: ['Hij betaalt nu 120 euro.', 'Nu alleen 120 euro.', 'Alleen 120 euro.', 'Hij betaalt 120 euro.'] },
    { paragraph: 3, nl: 'Jonas mag de andere 996 euro in drie keer betalen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
    { paragraph: 4, nl: 'Wat gebeurt er in de eerste week?', choices: ['de studenten leren de faculteit kennen', 'de lessen beginnen meteen', 'de studenten doen een examen'], answer: 'de studenten leren de faculteit kennen' },
    { paragraph: 4, nl: 'Moet Jonas een aanvraag doen voor een studentenkot? Waarom wel of niet?', answer: 'Nee, want hij heeft al een kot.', accept: ['Nee.', 'Nee, hij heeft al een kot.', 'Nee, want Jonas heeft al een kot.', 'Nee, hij hoeft niets te doen, want hij heeft al een kot.', 'Nee, want hij heeft er al een.', 'Nee, hij heeft er al een.'] },
    { paragraph: 5, nl: 'Hoe lang is de thesis in de master ongeveer?', answer: 'Ongeveer 25.000 woorden.', accept: ['25.000 woorden.', 'De thesis is ongeveer 25.000 woorden lang.', 'Ongeveer 25000 woorden.', '25000 woorden.'] },
    { paragraph: 5, nl: 'Wat gebeurt er met een student die nog eens plagiaat in zijn werk heeft?', choices: ['hij mag een jaar lang geen examens doen', 'hij krijgt een nul voor de thesis', 'hij moet het inschrijvingsgeld twee keer betalen'], answer: 'hij mag een jaar lang geen examens doen' },
    { paragraph: 6, nl: 'Wanneer is de uitreiking van het diploma?', answer: 'In juli van volgend jaar.', accept: ['In juli.', 'Volgend jaar in juli.', 'De uitreiking is in juli van volgend jaar.', 'In juli volgend jaar.', 'Volgend jaar, in juli.'] },
    { paragraph: 6, nl: 'Naar wie mailt Jonas als hij vragen heeft over de brief?', answer: 'Naar de dienst voor studenten van de faculteit.', accept: ['Naar de dienst voor studenten.', 'Hij mailt naar de dienst voor studenten van de faculteit.', 'De dienst voor studenten van de faculteit.', 'De dienst voor studenten.', 'Naar de dienst voor studenten, met het nummer van zijn dossier.'] },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
    items: [
      { nl: 'Hoe heet het geld dat je elk jaar aan de universiteit betaalt om er te mogen studeren?', answer: 'het inschrijvingsgeld', accept: ['inschrijvingsgeld'] },
      { nl: 'Hoe heet het geld dat een student krijgt om te kunnen studeren en dat hij niet hoeft terug te betalen?', answer: 'de studiebeurs', accept: ['studiebeurs', 'een studiebeurs'] },
      { nl: 'Hoe heet het examen in augustus voor wie in juni niet geslaagd is?', answer: 'het herexamen', accept: ['herexamen', 'een herexamen'] },
      { nl: 'Hoe heet het lange werk dat een student aan het einde van zijn master of bachelor schrijft?', answer: 'de thesis', accept: ['thesis', 'een thesis'] },
      { nl: 'Hoe heet het boek van een vak dat je aan de universiteit koopt en waarin alles uit de lessen staat?', answer: 'de syllabus', accept: ['syllabus', 'een syllabus'] },
      { nl: 'Hoe heet het papier waarop staat welke les je op welke dag en om welk uur hebt?', answer: 'het lesrooster', accept: ['lesrooster', 'een lesrooster'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'De rector geeft Jonas zijn diploma.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het diploma wordt door de rector aan Jonas gegeven.', accept: ['Het diploma wordt aan Jonas gegeven door de rector.', 'Zijn diploma wordt door de rector aan Jonas gegeven.', 'Het diploma wordt door de rector gegeven aan Jonas.', 'Zijn diploma wordt aan Jonas gegeven door de rector.'] },
      { nl: 'De faculteit heeft de aanvraag van Jonas onderzocht.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De aanvraag van Jonas is door de faculteit onderzocht.', accept: ['De aanvraag van Jonas is onderzocht door de faculteit.', 'De aanvraag van Jonas werd door de faculteit onderzocht.', 'De aanvraag van Jonas werd onderzocht door de faculteit.'] },
      { nl: 'In de eerste week geeft niemand les.', task: 'Zeg het in de lijdende vorm, met er wordt', answer: 'In de eerste week wordt er geen les gegeven.', accept: ['Er wordt in de eerste week geen les gegeven.'] },
      { nl: 'Jonas woont in een klein studentenkot. Hij betaalt er 400 euro voor.', task: 'Zeg het in één zin, met waarvoor', answer: 'Jonas woont in een klein studentenkot, waarvoor hij 400 euro betaalt.', accept: ['Jonas woont in een klein studentenkot waarvoor hij 400 euro betaalt.'] },
      { nl: 'De faculteit schreef: “U mag aan de master beginnen.”', task: 'Zeg het in de indirecte rede, met schreef dat', answer: 'De faculteit schreef dat Jonas aan de master mocht beginnen.', accept: ['De faculteit schreef dat hij aan de master mocht beginnen.', 'De faculteit schreef dat Jonas aan de master mag beginnen.', 'De faculteit schreef dat hij aan de master mag beginnen.'] },
      { nl: 'Jonas blokt elke dag. Zo slaagt hij voor zijn herexamen.', task: 'Zeg het in één zin, met zodat', answer: 'Jonas blokt elke dag, zodat hij voor zijn herexamen slaagt.', accept: ['Jonas blokt elke dag zodat hij voor zijn herexamen slaagt.', 'Jonas blokt elke dag, zodat hij slaagt voor zijn herexamen.', 'Jonas blokt elke dag zodat hij slaagt voor zijn herexamen.'] },
    ],
  },
];

export default { reading, dutchOnly };
