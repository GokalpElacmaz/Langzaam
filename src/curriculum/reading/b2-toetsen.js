// Lesson 266 · B2 · b2-toetsen — Geslaagd of gebuisd?
// Reading part: the letter from Sanne's secondary school in Leuven to pupils with a resit in August and their
// parents — when you fail, dates and rules, how the resit is marked, study advice, tutoring, results and the choice
// of study (Flemish setting, Leuven).
const reading = {
  type: 'reading', title: 'Een herkansing in augustus',
  instruction: 'Sanne failed maths in June. This letter from her school came with her report, and she shows it to Bram before they start working together. Read it one section at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the dates, and the difference between what the school advises and what it forbids.',
  paragraphs: [
    {
      nl: 'Leuven, 30 juni. Aan de leerlingen die in augustus een herkansing hebben, en aan hun ouders. Beste leerling, beste ouders, bij uw rapport van juni vindt u deze brief. Uw zoon of dochter heeft voor één of meer vakken een onvoldoende, en moet voor die vakken in augustus een herkansing doen. Dat is niet leuk, zeker in het begin van de zomer, maar het is ook een tweede kans. In deze brief leggen wij uit hoe de herkansing gaat, en hoe uw kind er het best voor kan studeren.',
      en: 'Leuven, 30 June. To the pupils who have a resit in August, and to their parents. Dear pupil, dear parents, you will find this letter with your June report. Your son or daughter has a fail mark for one or more subjects, and has to do a resit for those subjects in August. That is no fun, certainly at the start of the summer, but it is also a second chance. In this letter we explain how the resit works, and how your child can best study for it.',
    },
    {
      nl: 'Wanneer is een leerling gebuisd? Voor elk vak is tien op twintig voldoende. Wie op het rapport minder dan tien op twintig heeft, is voor dat vak gebuisd. Dit jaar was het slaagpercentage in onze school hoog: 91 procent van de leerlingen slaagde in juni voor alle vakken. Voor wiskunde lag het slaagpercentage lager, vooral in het vierde jaar: daar moeten 18 van de 75 leerlingen de herkansing doen. Wij weten dat het examen van wiskunde moeilijk was, en wij houden daar rekening mee.',
      en: 'When has a pupil failed? For every subject ten out of twenty is a pass. Anyone who has less than ten out of twenty on the report has failed that subject. This year the pass rate at our school was high: 91 per cent of the pupils passed all their subjects in June. For maths the pass rate was lower, especially in the fourth year: there 18 of the 75 pupils have to do the resit. We know that the maths exam was difficult, and we take that into account.',
    },
    {
      nl: 'Wanneer en waar? De herkansingen zijn op maandag 17 en dinsdag 18 augustus, telkens om 9 uur, in de grote zaal. Elke leerling krijgt in juli een brief met zijn vakken en het uur. Breng een pen, een potlood en een rekenmachine mee. Gsm’s blijven in de tas. Wie spiekt, of bij wie een spiekbriefje gevonden wordt, krijgt een nul, en is voor dat vak gebuisd. Op dat punt is de school heel streng.',
      en: 'When and where? The resits are on Monday 17 and Tuesday 18 August, each day at 9 o’clock, in the main hall. In July every pupil gets a letter with his or her subjects and the time. Bring a pen, a pencil and a calculator. Mobile phones stay in the bag. Anyone who cheats, or on whom a crib note is found, gets a zero and has failed that subject. On that point the school is very strict.',
    },
    {
      nl: 'Hoe wordt de herkansing beoordeeld? De herkansing gaat over dezelfde stof als het examen van juni. Op de eerste pagina staat een puntentabel, waarop u ziet hoeveel punten elke vraag waard is. Op het einde staat een bonusvraag. Wie die juist beantwoordt, krijgt twee punten extra. Elke herkansing wordt door twee leraren verbeterd, met dezelfde verbetersleutel, zodat elke leerling op dezelfde manier beoordeeld wordt. Wij zetten geen strikvragen op de herkansing, maar lees elke vraag toch twee keer.',
      en: 'How is the resit marked? The resit covers the same material as the June exam. On the first page there is a points table, on which you can see how many points each question is worth. At the end there is a bonus question. Anyone who answers it correctly gets two extra points. Every resit is marked by two teachers, with the same answer key, so that every pupil is assessed in the same way. We put no trick questions on the resit, but read every question twice all the same.',
    },
    {
      nl: 'Hoe studeer je het best? Veel leerlingen die gebuisd zijn, hebben wel hard gewerkt, maar met een slechte studiemethode. Ze lezen de stof tien keer, en ze memoriseren de formules, zonder ze te begrijpen. Dat helpt weinig. Wie de stof echt wil instuderen, maakt beter herhalingsoefeningen, en elke week een oefentoets zonder boek. Zo ziet de leerling snel wat hij nog niet goed kent. Op de website van de school vindt u voor elk vak drie oefentoetsen, met de verbetersleutel erbij. Op 10 en 11 augustus zijn de leraren op school, voor leerlingen die nog vragen hebben.',
      en: 'How do you study best? Many pupils who have failed did work hard, but with a poor study method. They read the material ten times, and they memorise the formulas without understanding them. That does not help much. Anyone who really wants to learn the material had better do revision exercises, and a practice test without the book every week. That way the pupil quickly sees what he or she does not know well yet. On the school website you will find three practice tests for every subject, with the answer key. On 10 and 11 August the teachers are at school for pupils who still have questions.',
    },
    {
      nl: 'Bijles. Sommige ouders vragen een student of iemand uit de familie om hun kind in de zomer bijles te geven. Dat kan zeker helpen, vooral als die persoon niet alleen het antwoord geeft, maar ook vraagt waarom een antwoord juist is. Let wel op: bijles helpt alleen als de leerling zelf ook elke dag werkt. Een uur per dag in juli en augustus is beter dan elke dag tien uur in de laatste week.',
      en: 'Tutoring. Some parents ask a student or someone in the family to tutor their child in the summer. That can certainly help, especially if that person does not just give the answer, but also asks why an answer is right. But note: tutoring only helps if the pupil also works every day. An hour a day in July and August is better than ten hours a day in the last week.',
    },
    {
      nl: 'En daarna? Op maandag 24 augustus krijgt uw kind de punten. Met een voldoende is het geslaagd, en mag het naar het volgende jaar. Met een onvoldoende beslissen de leraren samen of de leerling toch naar het volgende jaar mag, of het jaar opnieuw moet doen. Wie dat wil, kan na de herkansing een gesprek met de leraar hebben. De leraar geeft dan feedback: wat ging goed, en wat moet beter?',
      en: 'And afterwards? On Monday 24 August your child gets the marks. With a pass mark your child has passed and may go on to the next year. With a fail mark the teachers decide together whether the pupil may still go on to the next year, or has to repeat the year. Anyone who wants to can have a talk with the teacher after the resit. The teacher then gives feedback: what went well, and what needs to be better?',
    },
    {
      nl: 'Een goed moment om na te denken. Een herkansing is ook een goed moment om na te denken over de studiekeuze. Past deze opleiding nog bij uw kind? Vindt het de vakken nog interessant? Wilt u daarover praten, maak dan een afspraak met de leraar die de leerlingen bij hun studiekeuze helpt. Wij wensen uw kind veel moed, en toch ook een goede vakantie. Met vriendelijke groeten, de directeur',
      en: 'A good moment to think. A resit is also a good moment to think about the choice of study. Does this course still suit your child? Does your child still find the subjects interesting? If you would like to talk about it, make an appointment with the teacher who helps the pupils with their choice of study. We wish your child a lot of courage, and a good holiday all the same. Kind regards, the head teacher',
    },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van een school', 'een artikel in de krant', 'een verslag van een leraar'], answer: 'een brief van een school' },
    { paragraph: 0, nl: 'Voor wie is deze brief?', choices: ['voor leerlingen met een herkansing en hun ouders', 'voor alle leraren van de school', 'voor alle leerlingen van de school'], answer: 'voor leerlingen met een herkansing en hun ouders' },
    { paragraph: 1, nl: 'Wanneer is een leerling voor een vak gebuisd?', answer: 'Als hij minder dan tien op twintig heeft.', accept: ['Met minder dan tien op twintig.', 'Als een leerling minder dan tien op twintig heeft.', 'Als hij minder dan tien op twintig op het rapport heeft.', 'Minder dan tien op twintig.', 'Als zij minder dan tien op twintig heeft.', 'Als hij een onvoldoende heeft.'] },
    { paragraph: 2, nl: 'Wat gebeurt er met een leerling die spiekt?', answer: 'Hij krijgt een nul en is voor dat vak gebuisd.', accept: ['Hij krijgt een nul.', 'Een nul.', 'Zij krijgt een nul en is voor dat vak gebuisd.', 'Hij krijgt een nul, en hij is voor dat vak gebuisd.', 'De leerling krijgt een nul en is voor dat vak gebuisd.', 'Hij is voor dat vak gebuisd.'] },
    { paragraph: 2, nl: 'Wat betekent „op dat punt” hier?', choices: ['over het spieken', 'op dat moment', 'bij die vraag'], answer: 'over het spieken' },
    { paragraph: 3, nl: 'Waarom verbeteren twee leraren elke herkansing met dezelfde verbetersleutel?', answer: 'Zodat elke leerling op dezelfde manier beoordeeld wordt.', accept: ['Zodat elke leerling op dezelfde manier wordt beoordeeld.', 'Omdat elke leerling op dezelfde manier beoordeeld moet worden.', 'Zo wordt elke leerling op dezelfde manier beoordeeld.', 'Om elke leerling op dezelfde manier te beoordelen.'] },
    { paragraph: 3, nl: 'Er staan strikvragen op de herkansing.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 4, nl: 'Welke fout maken veel leerlingen die gebuisd zijn?', answer: 'Ze memoriseren de formules zonder ze te begrijpen.', accept: ['Zij memoriseren de formules zonder ze te begrijpen.', 'Ze hebben een slechte studiemethode.', 'Ze lezen de stof tien keer en memoriseren de formules zonder ze te begrijpen.', 'Ze lezen de stof tien keer.', 'Ze werken met een slechte studiemethode.', 'Ze memoriseren de formules, maar ze begrijpen ze niet.'] },
    { paragraph: 5, nl: 'Wat vindt de school van bijles?', choices: ['Het helpt, als de leerling zelf ook werkt.', 'Het is niet nodig.', 'Het is beter dan zelf studeren.'], answer: 'Het helpt, als de leerling zelf ook werkt.' },
    { paragraph: 6, nl: 'Wanneer krijgen de leerlingen hun punten?', answer: 'Op maandag 24 augustus.', accept: ['24 augustus.', 'Op 24 augustus.', 'Ze krijgen hun punten op maandag 24 augustus.', 'De leerlingen krijgen hun punten op 24 augustus.', 'Maandag 24 augustus.'] },
    { paragraph: 6, nl: 'Wie na de herkansing nog een onvoldoende heeft, moet altijd het jaar opnieuw doen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 7, nl: 'Met wie kunnen de ouders over de studiekeuze praten?', answer: 'Met de leraar die de leerlingen bij hun studiekeuze helpt.', accept: ['De leraar die de leerlingen bij hun studiekeuze helpt.', 'Met de leraar die de leerlingen helpt.', 'Ze kunnen met de leraar praten die de leerlingen bij hun studiekeuze helpt.', 'Ze kunnen een afspraak maken met de leraar die de leerlingen bij hun studiekeuze helpt.', 'De ouders kunnen met de leraar praten die de leerlingen bij hun studiekeuze helpt.'] },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description of something from tests and exams, and type the word, with de or het.',
    items: [
      { nl: 'Hoe heet een toets die je maakt om te oefenen, en waarvoor je geen punten op je rapport krijgt?', answer: 'de oefentoets', accept: ['oefentoets', 'een oefentoets'] },
      { nl: 'Hoe heet een klein stuk papier met formules, dat een leerling in zijn mouw naar het examen meeneemt?', answer: 'het spiekbriefje', accept: ['spiekbriefje', 'een spiekbriefje'] },
      { nl: 'Hoe heet een vraag die makkelijk lijkt, maar die iets anders vraagt dan je denkt?', answer: 'de strikvraag', accept: ['strikvraag', 'een strikvraag'] },
      { nl: 'Hoe heet de extra vraag op het einde van een examen, waarmee je nog punten kunt halen?', answer: 'de bonusvraag', accept: ['bonusvraag', 'een bonusvraag'] },
      { nl: 'Hoe heet de lijst met de juiste antwoorden, die de leraar gebruikt om de toetsen te verbeteren?', answer: 'de verbetersleutel', accept: ['verbetersleutel', 'een verbetersleutel'] },
      { nl: 'Hoe heet het examen dat je in augustus nog eens mag doen, als je in juni gebuisd bent?', answer: 'de herkansing', accept: ['herkansing', 'een herkansing'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'Twee leraren verbeteren elke herkansing.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Elke herkansing wordt door twee leraren verbeterd.', accept: ['Elke herkansing wordt verbeterd door twee leraren.'] },
      { nl: 'De leraar vond een spiekbriefje in de tas van een leerling.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Een spiekbriefje werd door de leraar in de tas van een leerling gevonden.', accept: ['Er werd door de leraar een spiekbriefje in de tas van een leerling gevonden.', 'Een spiekbriefje werd in de tas van een leerling gevonden door de leraar.', 'Er werd een spiekbriefje in de tas van een leerling gevonden door de leraar.'] },
      { nl: 'Dit is de oefentoets. Bram heeft hem gisteren verbeterd.', task: 'Zeg het in één zin, met die', answer: 'Dit is de oefentoets die Bram gisteren heeft verbeterd.', accept: ['Dit is de oefentoets die Bram gisteren verbeterd heeft.'] },
      { nl: 'Sanne had in juni hard gewerkt. Toch was ze gebuisd.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel Sanne in juni hard had gewerkt, was ze toch gebuisd.', accept: ['Hoewel Sanne in juni hard gewerkt had, was ze toch gebuisd.', 'Hoewel Sanne in juni hard had gewerkt, was ze gebuisd.', 'Sanne was toch gebuisd, hoewel ze in juni hard had gewerkt.', 'Sanne was gebuisd, hoewel ze in juni hard had gewerkt.'] },
      { nl: 'Bram geeft na elke oefentoets feedback. Sanne weet dan wat ze nog moet instuderen.', task: 'Zeg het in één zin, met zodat', answer: 'Bram geeft na elke oefentoets feedback, zodat Sanne weet wat ze nog moet instuderen.', accept: ['Bram geeft na elke oefentoets feedback zodat Sanne weet wat ze nog moet instuderen.'] },
      { nl: 'Maak elke week een oefentoets zonder boek.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou elke week een oefentoets zonder boek moeten maken.', accept: ['Je zou elke week zonder boek een oefentoets moeten maken.', 'U zou elke week een oefentoets zonder boek moeten maken.'] },
    ],
  },
];

export default { reading, dutchOnly };
