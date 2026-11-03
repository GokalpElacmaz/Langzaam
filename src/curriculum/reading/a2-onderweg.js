// Lesson 63 · A2 · a2-onderweg — Wij moeten in Brussel overstappen
// Reading part: the timetable of a train journey to the Dutch coast, with its notes, and the messages Emma and Lotte exchange, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'Dienstregeling naar de kust',
    instruction: 'Exam style, A2: the timetable Bram and Lotte print for their journey in August from Leuven to Emma at the coast in the Netherlands, the notes under it, and the messages Emma and Lotte exchange. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the times, the platforms and where you change trains.',
    paragraphs: [
      { nl: 'Reis op zaterdag 9 augustus: van Leuven naar het station aan de kust in Nederland. Vertrektijd Leuven: 8.12 uur, spoor 3. Aankomsttijd Brussel: 8.40 uur. Overstap in Brussel: 12 minuten, spoor 7. Vertrektijd Brussel: 8.52 uur. Aankomsttijd Antwerpen: 9.35 uur.', en: 'Journey on Saturday 9 August: from Leuven to the station at the coast in the Netherlands. Departure time Leuven: 8.12, platform 3. Arrival time Brussels: 8.40. Change in Brussels: 12 minutes, platform 7. Departure time Brussels: 8.52. Arrival time Antwerp: 9.35.' },
      { nl: 'In Antwerpen stap je over op de trein naar Nederland: vertrektijd 9.50 uur, spoor 21. De overstap is 15 minuten. Aankomsttijd aan de kust: 12.05 uur. Bij het station neem je buslijn 4 naar het strand. De bus rijdt elk half uur. De bushalte is voor het station.', en: 'In Antwerp you change to the train to the Netherlands: departure time 9.50, platform 21. The change takes 15 minutes. Arrival time at the coast: 12.05. At the station you take bus route 4 to the beach. The bus runs every half hour. The bus stop is in front of the station.' },
      { nl: 'Op zaterdag is er een omleiding voor buslijn 4: de bus stopt niet bij de haven. Koop je tickets bij de kaartautomaat op het station of op de website. In de spits zijn de treinen vol: reserveer een zitplaats. Is er een storing? Kijk dan op de website naar de nieuwe vertrektijden.', en: 'On Saturday there is a diversion for bus route 4: the bus does not stop at the harbour. Buy your tickets at the ticket machine in the station or on the website. In the rush hour the trains are full: reserve a seat. Is there a disruption? Then look on the website for the new departure times.' },
      { nl: 'Emma stuurt een bericht: Lotte, ik zal om 12 uur op het station zijn! Neem de bus niet: ik kom met de fiets van het hotel. Heeft de trein vertraging? Stuur dan een bericht. Over twee weken zie ik jullie! Lotte: Mooi! Wij nemen de trein van 8.12 uur in Leuven. Wij moeten in Brussel en in Antwerpen overstappen. Ik zal je een bericht sturen als wij in Antwerpen zijn.', en: 'Emma sends a message: Lotte, I will be at the station at 12! Do not take the bus: I am coming by bike from the hotel. Is the train delayed? Then send a message. In two weeks I will see you! Lotte: Great! We are taking the 8.12 train in Leuven. We have to change in Brussels and in Antwerp. I will send you a message when we are in Antwerp.' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een dienstregeling voor een reis', 'een ticket voor de bus', 'een brief van het hotel'], answer: 'een dienstregeling voor een reis' },
      { paragraph: 0, nl: 'Wat is de vertrektijd in Leuven?', answer: 'De vertrektijd in Leuven is 8.12 uur.', accept: ['8.12 uur.', 'Om 8.12 uur.', '8.12 uur, spoor 3.', 'De trein gaat om 8.12 uur.', 'Om 8.12 uur, spoor 3.', '8.12'] },
      { paragraph: 1, nl: 'Hoe lang is de overstap in Antwerpen?', answer: 'De overstap in Antwerpen is vijftien minuten.', accept: ['Vijftien minuten.', '15 minuten.', 'De overstap is 15 minuten.', 'Vijftien minuten', 'De overstap is vijftien minuten.'] },
      { paragraph: 1, nl: 'De bus naar het strand rijdt elk uur.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Wat moet je doen in de spits?', choices: ['een zitplaats reserveren', 'de bus nemen', 'bij de haven overstappen'], answer: 'een zitplaats reserveren' },
      { paragraph: 3, nl: 'Wat wil Emma?', choices: ['Lotte en Bram op het station halen', 'met de bus naar het strand gaan', 'een ticket op de website kopen'], answer: 'Lotte en Bram op het station halen' },
      { paragraph: 3, nl: 'Waar moeten Bram en Lotte overstappen?', answer: 'Zij moeten in Brussel en in Antwerpen overstappen.', accept: ['In Brussel en in Antwerpen.', 'In Brussel en Antwerpen.', 'Ze moeten in Brussel en in Antwerpen overstappen.', 'In Antwerpen en in Brussel.', 'Bram en Lotte moeten in Brussel en in Antwerpen overstappen.'] },
      { paragraph: 3, nl: 'Wanneer stuurt Lotte Emma een bericht?', answer: 'Zij stuurt een bericht als zij in Antwerpen zijn.', accept: ['Als zij in Antwerpen zijn.', 'Als ze in Antwerpen zijn.', 'In Antwerpen.', 'Ze stuurt een bericht als ze in Antwerpen zijn.', 'Als de trein vertraging heeft.', 'Als zij in Antwerpen zijn, stuurt ze een bericht.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the timetable and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Waar wacht je in Brussel op de trein naar Antwerpen?', answer: 'Je wacht op spoor 7.', accept: ['Op spoor 7.', 'Spoor 7.', 'Op spoor zeven.', 'Je wacht op spoor zeven.', 'Op het perron bij spoor 7.'] },
        { nl: 'Wat is de aankomsttijd aan de kust?', answer: 'De aankomsttijd aan de kust is 12.05 uur.', accept: ['12.05 uur.', 'Om 12.05 uur.', 'De aankomsttijd is 12.05 uur.', 'Je komt om 12.05 uur aan.', '12.05'] },
        { nl: 'Waar koop je je tickets?', answer: 'Je koopt je tickets bij de kaartautomaat op het station of op de website.', accept: ['Bij de kaartautomaat of op de website.', 'Bij de kaartautomaat op het station.', 'Op de website.', 'Bij de kaartautomaat.', 'Bij de kaartautomaat op het station of op de website.', 'Je koopt ze bij de kaartautomaat of op de website.'] },
        { nl: 'Hoe komt Emma naar het station?', answer: 'Zij komt met de fiets van het hotel.', accept: ['Met de fiets.', 'Met de fiets van het hotel.', 'Ze komt met de fiets.', 'Emma komt met de fiets.', 'Ze komt met de fiets van het hotel.'] },
        { nl: 'Hoeveel minuten vertraging heeft de trein van Bram en Lotte naar Gent?', answer: 'De trein heeft tien minuten vertraging.', accept: ['Tien minuten.', '10 minuten.', 'Tien minuten vertraging.', 'Hij heeft tien minuten vertraging.', 'De trein heeft 10 minuten vertraging.'] },
        { nl: 'Wie wil in de trein de tickets zien?', answer: 'De controleur wil de tickets zien.', accept: ['De controleur.', 'De controleur wil ze zien.', 'De controleur wil de tickets van Bram en Lotte zien.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: morgen (say it in the future with zullen, starting with morgen), gisteren (say it in the perfect tense, starting with gisteren), proberen (say that the person tries to do it, with proberen … te), vraag (make it a question).',
      items: [
        { nl: 'Wij stappen in Brussel over.', task: 'morgen', answer: 'Morgen zullen wij in Brussel overstappen.', accept: ['Wij zullen morgen in Brussel overstappen.'] },
        { nl: 'Bram koopt twee tickets bij de kaartautomaat.', task: 'gisteren', answer: 'Gisteren heeft Bram twee tickets bij de kaartautomaat gekocht.', accept: ['Bram heeft gisteren twee tickets bij de kaartautomaat gekocht.'] },
        { nl: 'Lotte leest de dienstregeling.', task: 'proberen', answer: 'Lotte probeert de dienstregeling te lezen.' },
        { nl: 'De trein heeft vertraging.', task: 'vraag', answer: 'Heeft de trein vertraging?' },
        { nl: 'Zij stappen in Antwerpen over.', task: 'gisteren', answer: 'Gisteren zijn zij in Antwerpen overgestapt.', accept: ['Zij zijn gisteren in Antwerpen overgestapt.', 'Gisteren zijn ze in Antwerpen overgestapt.', 'Ze zijn gisteren in Antwerpen overgestapt.'] },
        { nl: 'Ik vind een zitplaats.', task: 'proberen', answer: 'Ik probeer een zitplaats te vinden.' },
      ],
    },
  ],
};
