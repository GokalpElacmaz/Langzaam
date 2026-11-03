// Lesson 103 · B1 · b1-gezondheid — Bij de huisarts
// Reading part: the letter Tom gets from the doctor's practice in Leuven after his visit, as in a B1 reading exam. Flemish setting; the practice writes u.
export default {
  reading: {
    type: 'reading', title: 'Een brief van de praktijk',
    instruction: 'Exam style, B1: a week after his visit to the GP, Tom gets this letter from the practice. Read it one part at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the dates, the amounts and what Tom has to do himself. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      {
        nl: 'Leuven, 10 oktober. Beste meneer, u was op 3 oktober bij onze praktijk omdat u zich al een week niet goed voelde: u was moe, duizelig en misselijk. De huisarts heeft naar uw bloeddruk gekeken en heeft gezien dat u griep had en dat uw maag pijn deed. In deze brief leest u wat er nu gebeurt, wat u moet doen met uw voorschrift, en hoe u een vaccin tegen griep kunt krijgen.',
        en: 'Leuven, 10 October. Dear Sir, on 3 October you came to our practice because you had not been feeling well for a week: you were tired, dizzy and nauseous. The GP checked your blood pressure and saw that you had the flu and that your stomach hurt. In this letter you can read what happens now, what to do with your prescription, and how you can get a flu vaccine.',
      },
      {
        nl: 'De specialist. Wij hebben voor u een afspraak gemaakt bij een specialist van de maag, in het ziekenhuis van Leuven: dinsdag 21 oktober om 14.30 uur. Neem deze brief mee, uw identiteitskaart, de kaart van uw mutualiteit en het papier met de medicijnen die u nu neemt. Eet die dag niets voor de afspraak en drink enkel water: de specialist wil uw maag leeg zien. Kunt u niet komen? Bel dan het ziekenhuis twee dagen vroeger. Belt u niet, dan betaalt u 25 euro.',
        en: 'The specialist. We have made an appointment for you with a stomach specialist, at the hospital in Leuven: Tuesday 21 October at 14.30. Bring this letter, your identity card, your health insurance card and the paper with the medicines you are taking now. Eat nothing that day before the appointment and drink only water: the specialist wants to see your stomach empty. Can you not come? Then call the hospital two days in advance. If you do not call, you pay 25 euros.',
      },
      {
        nl: 'Uw voorschrift. Voor uw maag hebt u een voorschrift gekregen: pillen die u twee weken lang neemt, twee per dag, ’s ochtends en ’s avonds bij het eten. U haalt ze in de apotheek. Antibiotica hebt u niet gekregen, want antibiotica helpen niet tegen griep. Tegen griep helpt maar één medicijn: rusten. Blijf thuis als u koorts hebt, slaap veel en drink veel water. Hebt u na een week nog koorts, of krijgt u pijn in de borst? Bel ons dan meteen.',
        en: 'Your prescription. For your stomach you have been given a prescription: pills that you take for two weeks, two a day, in the morning and in the evening with food. You get them at the pharmacy. You have not been given antibiotics, because antibiotics do not help against the flu. Only one medicine helps against the flu: rest. Stay at home while you have a fever, sleep a lot and drink a lot of water. Do you still have a fever after a week, or do you get pain in your chest? Then call us straight away.',
      },
      {
        nl: 'Het vaccin tegen griep. In oktober en november geven wij in de praktijk een vaccin tegen griep. Het is voor mensen ouder dan 65 jaar, voor mensen die vaak ziek zijn of zwakke longen hebben, en ook voor iedereen die in een ziekenhuis werkt. U bent verpleger, dus het vaccin is ook voor u. Het is een spuit in de arm, en die doet weinig pijn. U haalt het vaccin met een voorschrift in de apotheek en brengt het mee naar de praktijk. Kom op woensdag tussen vier en zes uur, zonder afspraak. De verpleger van de praktijk geeft u de spuit. Hebt u een allergie? Zeg dat dan eerst.',
        en: 'The flu vaccine. In October and November we give a flu vaccine at the practice. It is for people over 65, for people who are often ill or have weak lungs, and also for everyone who works in a hospital. You are a nurse, so the vaccine is for you too. It is an injection in the arm, and it hurts very little. You get the vaccine with a prescription at the pharmacy and bring it to the practice. Come on Wednesday between four and six, without an appointment. The practice nurse gives you the injection. Do you have an allergy? Say so first.',
      },
      {
        nl: 'Wat kost het? Een bezoek aan de huisarts kost 30 euro. U betaalt bij ons met uw bankkaart. Daarna krijgt u het grootste deel terug van uw mutualiteit: ongeveer 25 euro. Daarvoor krijgt u van ons een papier; dat stuurt u naar uw mutualiteit of u brengt het naar hun kantoor. Het vaccin en de pillen betaalt u in de apotheek; ook daarvan krijgt u een deel terug. Het bezoek aan de specialist betaalt u in het ziekenhuis.',
        en: 'What does it cost? A visit to the GP costs 30 euros. You pay us with your bank card. After that you get most of it back from your health insurance fund: about 25 euros. For that you get a paper from us; you send it to your health insurance fund or take it to their office. You pay for the vaccine and the pills at the pharmacy; you get part of that back too. You pay for the visit to the specialist at the hospital.',
      },
      {
        nl: 'Nog iets. Voor een afspraak belt u ons van maandag tot vrijdag tussen acht en elf uur. In de wachtzaal kunt u zonder afspraak komen op maandag en donderdag tussen vijf en zeven, maar dan wacht u soms lang. Bent u ’s nachts of in het weekend plotseling heel ziek? Bel dan het nummer op onze website: dan komt een andere huisarts bij u thuis. Wij wensen u veel beterschap. Met vriendelijke groeten, de huisarts en de verpleger van de praktijk.',
        en: 'One more thing. For an appointment you call us from Monday to Friday between eight and eleven. You can come to the waiting room without an appointment on Monday and Thursday between five and seven, but then you sometimes wait a long time. Are you suddenly very ill at night or at the weekend? Then call the number on our website: another GP will then come to your home. We wish you a speedy recovery. Kind regards, the GP and the nurse of the practice.',
      },
    ],
    glossary: [
      { nl: 'beterschap', en: 'recovery (veel beterschap: get well soon)' },
      { nl: 'vriendelijke groeten', en: 'kind regards (met vriendelijke groeten: the usual closing of a letter)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de praktijk van de huisarts', 'een brief van de mutualiteit', 'een voorschrift van de apotheek'], answer: 'een brief van de praktijk van de huisarts' },
      { paragraph: 0, nl: 'Waarom was Tom op 3 oktober bij de huisarts?', answer: 'Omdat hij zich al een week niet goed voelde.', accept: ['Hij voelde zich al een week niet goed.', 'Omdat hij moe, duizelig en misselijk was.', 'Hij was moe, duizelig en misselijk.', 'Omdat hij zich niet goed voelde.', 'Omdat hij ziek was.', 'Want hij voelde zich al een week niet goed.', 'Omdat hij moe, duizelig en misselijk was en zijn maag pijn deed.'] },
      { paragraph: 1, nl: 'Wanneer is de afspraak bij de specialist?', answer: 'Op dinsdag 21 oktober om 14.30 uur.', accept: ['Dinsdag 21 oktober om 14.30 uur.', 'Op 21 oktober om 14.30 uur.', 'Op dinsdag 21 oktober om half drie.', '21 oktober, 14.30 uur.', 'Op dinsdag 21 oktober.', 'De afspraak is op dinsdag 21 oktober om 14.30 uur.', 'Op dinsdag 21 oktober om 14.30.'] },
      { paragraph: 1, nl: 'Tom mag die dag voor de afspraak een boterham eten.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoe neemt Tom de pillen voor zijn maag?', answer: 'Twee per dag, ’s ochtends en ’s avonds bij het eten, twee weken lang.', accept: ['Twee per dag.', 'Twee per dag, ’s ochtends en ’s avonds.', 'Twee weken lang, twee per dag.', '’s Ochtends en ’s avonds bij het eten.', 'Hij neemt twee pillen per dag, bij het eten.', 'Hij neemt twee pillen per dag, ’s ochtends en ’s avonds bij het eten.', 'Twee per dag bij het eten, twee weken lang.', 'Twee weken lang, twee per dag, ’s ochtends en ’s avonds bij het eten.'] },
      { paragraph: 2, nl: 'Waarom heeft Tom geen antibiotica gekregen?', choices: ['Omdat antibiotica niet helpen tegen griep.', 'Omdat de apotheek gesloten was.', 'Omdat Tom een allergie heeft.'], answer: 'Omdat antibiotica niet helpen tegen griep.' },
      { paragraph: 3, nl: 'Waarom is het vaccin ook voor Tom?', choices: ['Omdat hij in een ziekenhuis werkt.', 'Omdat hij ouder is dan 65 jaar.', 'Omdat hij zwakke longen heeft.'], answer: 'Omdat hij in een ziekenhuis werkt.' },
      { paragraph: 3, nl: 'Wanneer kan Tom voor het vaccin naar de praktijk komen?', answer: 'Op woensdag tussen vier en zes uur, zonder afspraak.', accept: ['Op woensdag tussen vier en zes.', 'Woensdag tussen vier en zes uur.', 'Op woensdag tussen 4 en 6 uur.', 'Op woensdag, zonder afspraak.', 'Woensdag tussen vier en zes, zonder afspraak.', 'Op woensdag tussen vier en zes uur.', 'In oktober en november, op woensdag tussen vier en zes uur.'] },
      { paragraph: 4, nl: 'Hoeveel krijgt Tom ongeveer terug van de mutualiteit voor een bezoek aan de huisarts?', answer: 'Ongeveer 25 euro.', accept: ['25 euro.', 'Hij krijgt ongeveer 25 euro terug.', 'Het grootste deel: ongeveer 25 euro.', 'Ongeveer 25 euro van de 30 euro.', 'Hij krijgt 25 euro terug.'] },
      { paragraph: 5, nl: 'Wat moet Tom doen als hij ’s nachts plotseling heel ziek is?', answer: 'Dan belt hij het nummer op de website, en komt een andere huisarts bij hem thuis.', accept: ['Het nummer op de website bellen.', 'Hij belt het nummer op de website.', 'Hij moet het nummer op de website bellen.', 'Dan belt hij het nummer op de website.', 'Het nummer op de website bellen; dan komt een andere huisarts.', 'Hij belt het nummer op de website en dan komt een andere huisarts bij hem thuis.', 'Bellen naar het nummer op de website.'] },
      { paragraph: 5, nl: 'Wat is “zonder afspraak komen”?', choices: ['komen zonder eerst te bellen', 'komen zonder te betalen', 'komen zonder identiteitskaart'], answer: 'komen zonder eerst te bellen' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'De dokter die u eerst bezoekt als u ziek bent, dichtbij uw huis.', answer: 'de huisarts', accept: ['huisarts', 'een huisarts'] },
        { nl: 'Het papier van de dokter waarmee u medicijnen haalt in de apotheek.', answer: 'het voorschrift', accept: ['voorschrift', 'een voorschrift'] },
        { nl: 'De kamer in de praktijk waar u zit tot de dokter klaar is voor u.', answer: 'de wachtzaal', accept: ['wachtzaal', 'een wachtzaal', 'de wachtkamer', 'wachtkamer'] },
        { nl: 'Elke winter zijn veel mensen er ziek van, met koorts; een vaccin helpt ertegen.', answer: 'de griep', accept: ['griep'] },
        { nl: 'In België betaalt dit een deel van uw dokter en uw medicijnen terug.', answer: 'de mutualiteit', accept: ['mutualiteit', 'een mutualiteit'] },
        { nl: 'Uw eten komt hier na uw mond en uw keel; het doet pijn als u misselijk bent.', answer: 'de maag', accept: ['maag'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Kan je op het bed gaan liggen?', task: 'Zeg het beleefd, met u en zou', answer: 'Zou u op het bed kunnen gaan liggen?', accept: ['Zou u even op het bed kunnen gaan liggen?', 'Zou u op het bed willen gaan liggen?', 'Zou u even op het bed willen gaan liggen?'] },
        { nl: 'Tom voelt zich niet goed.', task: 'Zeg het in de voltooide tijd, met heeft', answer: 'Tom heeft zich niet goed gevoeld.', accept: [] },
        { nl: 'Tom gaat naar de huisarts. Hij is al een week misselijk.', task: 'Zeg het in één zin, met omdat', answer: 'Tom gaat naar de huisarts omdat hij al een week misselijk is.', accept: ['Tom gaat naar de huisarts, omdat hij al een week misselijk is.', 'Omdat hij al een week misselijk is, gaat Tom naar de huisarts.'] },
        { nl: 'Je moet rusten.', task: 'Zeg het met u', answer: 'U moet rusten.', accept: [] },
        { nl: 'Ik stuur je graag naar een specialist.', task: 'Zeg het beleefd, met u en zou', answer: 'Ik zou u graag naar een specialist sturen.', accept: ['Ik zou u graag naar een specialist willen sturen.'] },
        { nl: 'Tom is bang voor een spuit. Toch wil hij een vaccin.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel Tom bang is voor een spuit, wil hij een vaccin.', accept: ['Hoewel Tom voor een spuit bang is, wil hij een vaccin.', 'Tom wil een vaccin, hoewel hij bang is voor een spuit.', 'Tom wil een vaccin, hoewel hij voor een spuit bang is.', 'Tom wil een vaccin hoewel hij bang is voor een spuit.'] },
      ],
    },
  ],
};
