// Lesson 182 · B2 · b2-taal — Karim wil vertaler worden
// Reading part: the prospectus of a translator training course at a language school in the Netherlands (Dutch setting).
const reading = {
  type: 'reading', title: 'Opleiding vertaler Nederlands',
  instruction: 'Karim finds the prospectus of a two-year translator course at a language school in the Netherlands, with evening and online classes. Read it one section at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch what the school requires, advises and promises.',
  paragraphs: [
    {
      nl: 'Opleiding vertaler Nederlands: alles wat u moet weten. Onze school in Nederland geeft al dertig jaar de opleiding tot vertaler. Elk jaar beginnen ongeveer tweehonderd studenten aan de opleiding, uit Nederland, België en andere landen. De meeste studenten hebben een baan en krijgen de lessen ’s avonds of online. In deze gids leest u wat u in de opleiding leert, voor wie zij bedoeld is, wat zij kost en hoe u zich inschrijft.',
      en: 'Translator training, Dutch: everything you need to know. Our school in the Netherlands has been running the translator course for thirty years. Every year about two hundred students start the course, from the Netherlands, Belgium and other countries. Most students have a job and take the classes in the evening or online. In this guide you can read what you learn in the course, who it is meant for, what it costs and how you enrol.',
    },
    {
      nl: 'Voor wie? De opleiding is er voor mensen die Nederlands niet als moedertaal hebben, maar het al goed spreken en schrijven, en die van taal hun beroep willen maken. U hoeft nog niet vloeiend te zijn: dat leert u bij ons. Wat u wel nodig hebt, is een goede woordenschat, geduld, want vertalen is langzaam werk, en liefde voor grammatica. Voor het begin doet elke kandidaat een test van twee uur: een tekst lezen en in eigen woorden vertellen, twintig zinnen vertalen en een kort gesprek. Wie de test niet haalt, wordt naar een cursus Nederlands gestuurd en mag het een half jaar later nog eens proberen.',
      en: 'For whom? The course is for people who do not have Dutch as their mother tongue but already speak and write it well, and who want to make language their profession. You do not have to be fluent yet: you learn that with us. What you do need is a good vocabulary, patience, because translating is slow work, and a love of grammar. Before the start every candidate takes a two-hour test: reading a text and retelling it in your own words, translating twenty sentences and a short conversation. Anyone who does not pass the test is sent to a Dutch course and may try again six months later.',
    },
    {
      nl: 'Het programma. De opleiding is twee jaar lang. In het eerste jaar werkt u aan uw Nederlands: grammatica, spelling, uitspraak en woordenschat, elk één avond per week. De lessen grammatica gaan over wat voor veel studenten het moeilijkste is: het lidwoord, het meervoud, en waar het werkwoord staat in een lange zin. In de lessen uitspraak leert u horen of een klinker kort of lang is, en in de lessen spelling leert u waarom één letter een woord kan veranderen. In het tweede jaar leert u het vak: zinnen vertalen die je letterlijk niet kunt vertalen, synoniemen kiezen, afkortingen begrijpen, met het woordenboek werken en, het belangrijkste, de tekst laten klinken als echt Nederlands.',
      en: 'The programme. The course lasts two years. In the first year you work on your Dutch: grammar, spelling, pronunciation and vocabulary, each one evening a week. The grammar classes deal with what is hardest for many students: the article, the plural, and where the verb goes in a long sentence. In the pronunciation classes you learn to hear whether a vowel is short or long, and in the spelling classes you learn why one letter can change a word. In the second year you learn the trade: translating sentences that cannot be translated literally, choosing synonyms, understanding abbreviations, working with the dictionary and, most important of all, making the text sound like real Dutch.',
    },
    {
      nl: 'Online of in de school. Alle lessen kunt u in de school doen, ’s avonds, of online, op het uur dat u wilt. De online lessen zijn opgenomen door onze eigen docenten, en elke week is er daarbij een gesprek van een uur, waarin de docent op vragen van de studenten antwoordt. Uit ervaring weten wij dat studenten die één avond per week naar de school komen, het examen beter doen dan studenten die alles online doen; doe de lessen uitspraak daarom het best in de school. Voor studenten uit België zijn er in het weekend lessen over het Nederlands van Nederland en dat van Vlaanderen: andere woorden, een andere uitspraak, soms een ander lidwoord.',
      en: 'Online or at the school. You can take all classes at the school, in the evening, or online, at the hour you like. The online classes are recorded by our own teachers, and every week there is in addition a one-hour conversation in which the teacher answers students’ questions. From experience we know that students who come to the school one evening a week do better in the exam than students who do everything online; so preferably do the pronunciation classes at the school. For students from Belgium there are weekend classes on the Dutch of the Netherlands and that of Flanders: different words, a different pronunciation, sometimes a different article.',
    },
    {
      nl: 'Het examen. Aan het einde van elk jaar is er een examen. In het eerste jaar is dat een examen op papier van drie uur over grammatica, spelling en woordenschat, en een gesprek van twintig minuten. In het tweede jaar vertaalt u in vier uur twee teksten van ongeveer vijfhonderd woorden: een tekst van een bedrijf en een stuk uit een krant of een boek. Wie voor de twee examens slaagt, krijgt het diploma van de school, dat de meeste bedrijven in Nederland en België kennen. Wie niet slaagt, mag in september een herexamen doen.',
      en: 'The exam. At the end of each year there is an exam. In the first year that is a three-hour written exam on grammar, spelling and vocabulary, and a twenty-minute conversation. In the second year you translate, in four hours, two texts of about five hundred words: a business text and a piece from a newspaper or a book. Anyone who passes both exams gets the school’s diploma, which most companies in the Netherlands and Belgium know. Anyone who does not pass may take a resit in September.',
    },
    {
      nl: 'Kosten en data. Het eerste jaar kost 1.950 euro, het tweede jaar 2.250 euro; de boeken en het woordenboek kosten daarbij ongeveer 200 euro per jaar. U kunt in drie keer betalen. Werkt u voor een bedrijf? Vraag dan aan uw werkgever of hij de opleiding betaalt: veel bedrijven doen dat voor een werknemer die met talen werkt. De lessen beginnen op 15 september en eindigen op 15 juni; in de vakanties van de scholen is er geen les. De test voor nieuwe studenten is op zaterdag 14 juni en zaterdag 23 augustus, van 9 tot 11 uur.',
      en: 'Costs and dates. The first year costs 1,950 euros, the second year 2,250 euros; the books and the dictionary cost about 200 euros a year on top. You can pay in three instalments. Do you work for a company? Then ask your employer whether they will pay for the course: many companies do that for an employee who works with languages. Classes start on 15 September and end on 15 June; in the school holidays there are no classes. The test for new students is on Saturday 14 June and Saturday 23 August, from 9 to 11 o’clock.',
    },
    {
      nl: 'Inschrijven. U schrijft zich in op onze website, met uw naam, uw adres, uw moedertaal en een korte tekst in het Nederlands, van ongeveer tweehonderd woorden, waarin u uitlegt waarom u vertaler wilt worden. Een vergissing in die tekst is geen probleem; wij lezen hem om u te leren kennen, niet om u een cijfer te geven. Binnen een week krijgt u een uitnodiging voor de test. Hebt u vragen? Bel ons van maandag tot vrijdag tussen 10 en 16 uur, of kom naar onze open avond, de eerste dinsdag van juni.',
      en: 'Enrolling. You enrol on our website, with your name, your address, your mother tongue and a short text in Dutch, of about two hundred words, in which you explain why you want to become a translator. A mistake in that text is no problem; we read it to get to know you, not to give you a mark. Within a week you receive an invitation to the test. Do you have questions? Call us Monday to Friday between 10 and 16 o’clock, or come to our open evening, the first Tuesday of June.',
    },
  ],
  glossary: [
    { nl: 'online', en: 'online, over the internet' },
    { nl: 'tekst', en: 'text (de tekst)' },
    { nl: 'teksten', en: 'texts (plural of de tekst)' },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een gids van een school over een opleiding', 'een brief van een vertaler', 'een examen Nederlands'], answer: 'een gids van een school over een opleiding' },
    { paragraph: 0, nl: 'Wanneer krijgen de meeste studenten de lessen?', answer: '’s Avonds of online.', accept: ['’s Avonds.', 'Zij krijgen de lessen ’s avonds of online.', 'In de avond of online.', 'Online of ’s avonds.', 'De meeste studenten krijgen de lessen ’s avonds of online.', 'Ze krijgen de lessen ’s avonds of online.'] },
    { paragraph: 1, nl: 'Voor wie is de opleiding?', choices: ['voor wie al goed Nederlands spreekt, zonder moedertaal Nederlands', 'voor wie nog geen Nederlands spreekt', 'voor wie Nederlands als moedertaal heeft'], answer: 'voor wie al goed Nederlands spreekt, zonder moedertaal Nederlands' },
    { paragraph: 1, nl: 'Wat gebeurt er met wie de test niet haalt?', answer: 'Hij wordt naar een cursus Nederlands gestuurd en mag het een half jaar later nog eens proberen.', accept: ['Hij mag het een half jaar later nog eens proberen.', 'Hij wordt naar een cursus Nederlands gestuurd.', 'Die wordt naar een cursus Nederlands gestuurd en mag het later nog eens proberen.', 'Hij moet eerst een cursus Nederlands doen en mag het een half jaar later nog eens proberen.', 'Die mag het een half jaar later nog eens proberen.', 'Die wordt naar een cursus Nederlands gestuurd.'] },
    { paragraph: 2, nl: 'Wat leert u in de lessen uitspraak?', answer: 'Horen of een klinker kort of lang is.', accept: ['Je leert horen of een klinker kort of lang is.', 'Of een klinker kort of lang is.', 'U leert horen of een klinker kort of lang is.', 'Horen of een klinker lang of kort is.', 'Horen of een klinker kort is of lang.'] },
    { paragraph: 2, nl: 'Wat is volgens de school het belangrijkste in het tweede jaar?', choices: ['de tekst laten klinken als echt Nederlands', 'synoniemen kiezen', 'met het woordenboek werken'], answer: 'de tekst laten klinken als echt Nederlands' },
    { paragraph: 3, nl: 'Studenten die alles online doen, doen het examen beter.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 3, nl: 'Welke lessen zijn er in het weekend voor studenten uit België?', answer: 'Lessen over het Nederlands van Nederland en dat van Vlaanderen.', accept: ['Lessen over het Nederlands van Nederland en van Vlaanderen.', 'Lessen over de andere woorden, de andere uitspraak en soms een ander lidwoord in Nederland en Vlaanderen.', 'Lessen over het Nederlands in Nederland en in Vlaanderen.', 'Lessen over het Nederlands van Vlaanderen en dat van Nederland.', 'Lessen over het Nederlands van Nederland en het Nederlands van Vlaanderen.'] },
    { paragraph: 4, nl: 'Hoeveel teksten vertaalt u op het examen van het tweede jaar, en hoe lang zijn ze?', answer: 'Twee teksten van ongeveer vijfhonderd woorden.', accept: ['Twee teksten van ongeveer 500 woorden.', 'Twee, van ongeveer vijfhonderd woorden.', 'Twee teksten, elk ongeveer vijfhonderd woorden.', 'Twee teksten van vijfhonderd woorden.', 'Twee teksten van 500 woorden.'] },
    { paragraph: 4, nl: 'Wat gebeurt er met wie niet slaagt?', choices: ['hij mag in september een herexamen doen', 'hij moet het hele jaar nog eens doen', 'hij krijgt geen diploma en mag niet terugkomen'], answer: 'hij mag in september een herexamen doen' },
    { paragraph: 5, nl: 'Hoeveel kost het tweede jaar?', answer: '2.250 euro.', accept: ['2250 euro.', 'Het tweede jaar kost 2.250 euro.', '2.250 euro, en de boeken ongeveer 200 euro.', 'Het tweede jaar kost 2250 euro.'] },
    { paragraph: 5, nl: 'Wie kan de opleiding misschien betalen als u voor een bedrijf werkt?', answer: 'Uw werkgever.', accept: ['De werkgever.', 'Je werkgever.', 'Het bedrijf waarvoor u werkt.', 'Misschien betaalt uw werkgever de opleiding.', 'Het bedrijf.', 'Mijn werkgever.'] },
    { paragraph: 6, nl: 'Waarover gaat de korte tekst die u bij de inschrijving schrijft?', answer: 'Over waarom u vertaler wilt worden.', accept: ['Waarom u vertaler wilt worden.', 'Waarom je vertaler wilt worden.', 'Over waarom ik vertaler wil worden.', 'Je legt uit waarom je vertaler wilt worden.', 'Over de reden waarom u vertaler wilt worden.', 'Waarom ik vertaler wil worden.'] },
    { paragraph: 6, nl: 'Waarom leest de school die tekst?', choices: ['om de kandidaat te leren kennen', 'om de kandidaat een cijfer te geven', 'om de vergissingen te tellen'], answer: 'om de kandidaat te leren kennen' },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
    items: [
      { nl: 'Hoe heet iemand die een boek of een brief uit zijn eigen taal in een andere taal schrijft?', answer: 'de vertaler', accept: ['vertaler', 'een vertaler'] },
      { nl: 'Hoe heten alle woorden die je kent, samen in één woord?', answer: 'de woordenschat', accept: ['woordenschat'] },
      { nl: 'Hoe heet wat je oefent als je een woord goed wilt zeggen, niet schrijven?', answer: 'de uitspraak', accept: ['uitspraak'] },
      { nl: 'Hoe heet een letter die je lang of kort kunt zeggen, en die in elk woord staat, vaak tussen andere letters?', answer: 'de klinker', accept: ['klinker', 'een klinker', 'de klinkers', 'klinkers'] },
      { nl: 'Hoe heet een woord dat je kort schrijft, met twee of drie letters, als gsm en cv?', answer: 'de afkorting', accept: ['afkorting', 'een afkorting'] },
      { nl: 'Hoe heet de, het en een?', answer: 'het lidwoord', accept: ['lidwoord', 'een lidwoord', 'de lidwoorden', 'lidwoorden'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'Karim vertaalt de brief.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De brief wordt door Karim vertaald.', accept: ['De brief wordt vertaald door Karim.'] },
      { nl: 'Iemand heeft het boek in het Nederlands vertaald.', task: 'Zeg het in de lijdende vorm, zonder iemand', answer: 'Het boek is in het Nederlands vertaald.', accept: ['Het boek is vertaald in het Nederlands.', 'Het boek werd in het Nederlands vertaald.', 'Het boek werd vertaald in het Nederlands.'] },
      { nl: 'Dit is het woordenboek. Karim zoekt er elke dag synoniemen in.', task: 'Zeg het in één zin, met waarin', answer: 'Dit is het woordenboek waarin Karim elke dag synoniemen zoekt.', accept: ['Dit is het woordenboek, waarin Karim elke dag synoniemen zoekt.'] },
      { nl: 'Karim heeft niet eerder Nederlands geleerd. Hij spreekt nog niet vloeiend.', task: 'Zeg het als een onwerkelijke zin, met als … had … zou', answer: 'Als Karim eerder Nederlands had geleerd, zou hij nu vloeiend spreken.', accept: ['Als Karim eerder Nederlands had geleerd, sprak hij nu vloeiend.', 'Karim zou nu vloeiend spreken als hij eerder Nederlands had geleerd.', 'Als hij eerder Nederlands had geleerd, zou hij nu vloeiend spreken.', 'Als Karim eerder Nederlands had geleerd, zou hij vloeiend spreken.'] },
      { nl: 'Zijn uitspraak is moeilijk. Toch begrijpt iedereen hem.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel zijn uitspraak moeilijk is, begrijpt iedereen hem.', accept: ['Iedereen begrijpt hem, hoewel zijn uitspraak moeilijk is.', 'Iedereen begrijpt hem hoewel zijn uitspraak moeilijk is.', 'Hoewel zijn uitspraak moeilijk is, begrijpt iedereen hem toch.'] },
      { nl: 'Zoek elke dag synoniemen in het woordenboek.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou elke dag synoniemen in het woordenboek moeten zoeken.', accept: ['Je zou elke dag synoniemen moeten zoeken in het woordenboek.', 'Je zou elke dag in het woordenboek synoniemen moeten zoeken.'] },
    ],
  },
];

export default { reading, dutchOnly };
