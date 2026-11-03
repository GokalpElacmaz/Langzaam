// Lesson 112 · B1 · b1-verkeer — Met de auto naar Brussel
// Reading part: the speeding-fine letter Tom receives two weeks after driving Bram to Brussel (Flemish setting).
export default {
  reading: {
    type: 'reading', title: 'Een boete van vijftig euro',
    instruction: 'Two weeks after the drive to Brussel, Tom finds a letter from the police in his letterbox. Read it one paragraph at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each paragraph’s English and glosses open once its questions are answered. Watch the numbers, the deadlines and what Tom can do.',
    paragraphs: [
      {
        nl: 'Brussel, 18 maart 2026. Over: een boete voor te snel rijden. Nummer van deze brief: 2026/48213. Geachte heer, op dinsdag 4 maart om 8.52 uur reed uw auto, met nummerplaat 1-TOM-123, te snel op de snelweg naar Brussel. Een flitspaal naast de weg heeft uw auto gefotografeerd. Daar waren wegenwerken, en daarom mocht u daar niet sneller rijden dan zeventig kilometer per uur. Dat stond op de verkeersborden. Uw auto reed 88 kilometer per uur, dus achttien kilometer per uur te snel.',
        en: 'Brussel, 18 March 2026. Subject: a fine for speeding. Number of this letter: 2026/48213. Dear Sir, on Tuesday 4 March at 8.52 your car, with number plate 1-TOM-123, was driving too fast on the motorway to Brussel. A speed camera next to the road photographed your car. There were roadworks there, and that is why you were not allowed to drive faster than seventy kilometres an hour there. That was on the road signs. Your car was doing 88 kilometres an hour, so eighteen kilometres an hour too fast.',
      },
      {
        nl: 'Daarom krijgt u een boete van vijftig euro. U moet dit bedrag binnen dertig dagen betalen, met een overschrijving naar de rekening die onder deze brief staat. Schrijf bij uw betaling het nummer van deze brief, anders kunnen wij uw betaling niet vinden. Betaalt u niet op tijd? Dan is de boete hoger: 75 euro. Betaalt u dan nog niet, dan krijgt u een tweede brief, en moet u ook de kosten van die brief betalen.',
        en: 'That is why you get a fine of fifty euros. You must pay this amount within thirty days, by bank transfer to the account at the bottom of this letter. Write the number of this letter with your payment, otherwise we cannot find your payment. Do you not pay on time? Then the fine is higher: 75 euros. If you still do not pay then, you get a second letter, and you must also pay the costs of that letter.',
      },
      {
        nl: 'Reed iemand anders met uw auto? Dan hoeft u de boete niet te betalen. Vul dan het formulier in dat bij deze brief zit: de naam, het adres en het nummer van het rijbewijs van de chauffeur. Stuur het formulier binnen vijftien dagen naar ons terug. De boete gaat dan naar die chauffeur, en u hoort er niets meer van.',
        en: 'Was someone else driving your car? Then you do not have to pay the fine. In that case fill in the form that comes with this letter: the name, the address and the driving-licence number of the driver. Send the form back to us within fifteen days. The fine then goes to that driver, and you hear nothing more about it.',
      },
      {
        nl: 'Denkt u dat u niet te snel reed, of dat de flitspaal een andere auto gefotografeerd heeft? U kunt de foto zien op onze website: log in met het nummer van deze brief en uw nummerplaat. Vindt u daarna nog altijd dat u geen boete moet betalen? Schrijf ons dan binnen vijftien dagen een brief en leg uit waarom. Wij antwoorden binnen twee maanden. Tot dan hoeft u niet te betalen.',
        en: 'Do you think you were not driving too fast, or that the speed camera photographed another car? You can see the photo on our website: log in with the number of this letter and your number plate. Do you still think afterwards that you should not pay a fine? Then write us a letter within fifteen days and explain why. We answer within two months. Until then you do not have to pay.',
      },
      {
        nl: 'Waarom zijn wij zo streng? Elk jaar gebeuren er in België duizenden ongelukken omdat chauffeurs te snel rijden. Bij wegenwerken is de weg smal, en er staan mensen aan de weg te werken. Wie daar te snel rijdt, kan niet op tijd remmen. Een auto die sneller rijdt, heeft veel meer tijd nodig om te stoppen. Achttien kilometer per uur is weinig, denkt u misschien, maar het kan het leven kosten van iemand die daar werkt, of van een voetganger. Kijk dus altijd naar de verkeersborden, ook op de snelweg.',
        en: 'Why are we so strict? Every year thousands of accidents happen in Belgium because drivers drive too fast. At roadworks the road is narrow, and there are people working on the road. Anyone who drives too fast there cannot brake in time. A car that drives faster needs much more time to stop. Eighteen kilometres an hour is not much, you may think, but it can cost the life of someone who works there, or of a pedestrian. So always look at the road signs, on the motorway too.',
      },
      {
        nl: 'Hebt u nog een vraag? Bel ons van maandag tot vrijdag tussen negen en vier uur op 02 123 45 67, of stuur een mail. Houd deze brief goed: u hebt het nummer nodig als u ons belt of schrijft. Met vriendelijke groeten, de politie van Brussel.',
        en: 'Do you have another question? Call us from Monday to Friday between nine and four on 02 123 45 67, or send an e-mail. Keep this letter safe: you need the number if you call or write to us. Kind regards, the Brussel police.',
      },
    ],
    glossary: [
      { nl: 'nummerplaat', en: 'number plate (de nummerplaat)' },
      { nl: 'politie', en: 'police (de politie)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief over een boete', 'een stuk in de krant over het verkeer', 'een mail van Tom aan Bram'], answer: 'een brief over een boete' },
      { paragraph: 0, nl: 'Hoe snel mocht Tom daar rijden, en hoe snel reed hij?', answer: 'Hij mocht zeventig rijden, maar hij reed 88 kilometer per uur.', accept: ['Zeventig, maar hij reed 88.', 'Hij mocht 70 kilometer per uur rijden en hij reed 88 kilometer per uur.', 'Hij mocht zeventig kilometer per uur rijden, maar hij reed 88.', '70 en 88.', 'Hij mocht zeventig rijden en reed 88.'] },
      { paragraph: 0, nl: 'Waarom mocht Tom daar niet sneller rijden dan zeventig?', answer: 'Omdat er wegenwerken waren.', accept: ['Er waren wegenwerken.', 'Omdat daar wegenwerken waren.', 'Want er waren wegenwerken.', 'Omdat er wegenwerken waren en dat op de verkeersborden stond.', 'Omdat dat op de verkeersborden stond.'] },
      { paragraph: 1, nl: 'Wat gebeurt er als Tom na dertig dagen nog niet betaald heeft?', answer: 'Dan is de boete hoger: 75 euro.', accept: ['De boete is dan 75 euro.', 'Dan moet hij 75 euro betalen.', 'De boete is hoger.', 'Dan is de boete 75 euro.', 'Hij moet dan 75 euro betalen.'] },
      { paragraph: 1, nl: 'Wat moet Tom bij zijn betaling schrijven?', answer: 'Het nummer van de brief.', accept: ['Het nummer van deze brief.', 'Hij moet het nummer van de brief schrijven.', 'Het nummer.', 'Het nummer van de brief, 2026/48213.', '2026/48213.'] },
      { paragraph: 2, nl: 'Als iemand anders met de auto reed, moet Tom de boete toch betalen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoe snel moet het formulier over de andere chauffeur terug zijn?', answer: 'Binnen vijftien dagen.', accept: ['Vijftien dagen.', 'Binnen 15 dagen.', 'Hij moet het binnen vijftien dagen terugsturen.', 'Het moet binnen vijftien dagen terug zijn.', 'In vijftien dagen.'] },
      { paragraph: 3, nl: 'Hoe kan Tom de foto van de flitspaal zien?', answer: 'Hij logt in op de website met het nummer van de brief en zijn nummerplaat.', accept: ['Op de website.', 'Op de website, met het nummer van de brief en zijn nummerplaat.', 'Hij kan inloggen op de website.', 'Hij logt in op de website.', 'Met het nummer van de brief en zijn nummerplaat op de website.'] },
      { paragraph: 3, nl: 'Als Tom een brief schrijft, moet hij toch meteen betalen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 4, nl: 'Wat bedoelt de brief met “Waarom zijn wij zo streng?”', choices: ['Waarom geven wij een boete voor achttien kilometer te snel?', 'Waarom zijn de wegenwerken zo lang?', 'Waarom is de boete zo laag?'], answer: 'Waarom geven wij een boete voor achttien kilometer te snel?' },
      { paragraph: 4, nl: 'Waarom is te snel rijden bij wegenwerken zo slecht?', answer: 'Omdat de weg daar smal is en er mensen aan de weg werken die je niet op tijd kan remmen.', accept: ['Omdat de weg smal is en er mensen aan de weg werken.', 'Omdat er mensen aan de weg werken.', 'Omdat je dan niet op tijd kan remmen.', 'Omdat de weg smal is.', 'Omdat wie te snel rijdt, niet op tijd kan remmen.', 'Omdat het het leven van iemand die daar werkt kan kosten.', 'De weg is smal en er werken mensen aan de weg.', 'Omdat je daar niet op tijd kunt remmen.'] },
      { paragraph: 5, nl: 'Wanneer kan Tom bellen met een vraag?', answer: 'Van maandag tot vrijdag tussen negen en vier uur.', accept: ['Tussen negen en vier uur.', 'Van maandag tot vrijdag.', 'Van maandag tot vrijdag, tussen negen en vier.', 'Van maandag tot vrijdag tussen 9 en 16 uur.', 'Hij kan van maandag tot vrijdag tussen negen en vier uur bellen.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het apparaat naast de weg dat een foto maakt van een auto die te snel rijdt?', answer: 'de flitspaal', accept: ['flitspaal', 'een flitspaal'] },
        { nl: 'Hoe heet het geld dat je moet betalen als je te snel gereden hebt?', answer: 'de boete', accept: ['boete', 'een boete'] },
        { nl: 'Hoe heet de kaart die je nodig hebt om met een auto te mogen rijden?', answer: 'het rijbewijs', accept: ['rijbewijs', 'een rijbewijs'] },
        { nl: 'Hoe heet iemand die te voet op straat loopt, niet met de fiets en niet met de auto?', answer: 'de voetganger', accept: ['voetganger', 'een voetganger'] },
        { nl: 'Waar koop je benzine voor je auto?', answer: 'het tankstation', accept: ['tankstation', 'een tankstation', 'bij het tankstation', 'in het tankstation'] },
        { nl: 'Wat doe je in de auto om, voordat je vertrekt? Het houdt je op je stoel bij een ongeluk.', answer: 'de gordel', accept: ['gordel', 'een gordel'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'De trein vertrok om acht uur. Bram kwam om tien over acht aan het station.', task: 'Zeg het in één zin: Toen Bram aankwam, was …', answer: 'Toen Bram aankwam, was de trein al vertrokken.', accept: ['Toen Bram aan het station aankwam, was de trein al vertrokken.', 'Toen Bram aankwam, was de trein al weg.'] },
        { nl: 'Tom zag de flitspaal. Daarvoor had hij al te snel gereden.', task: 'Zeg het in één zin: Toen Tom …, had hij …', answer: 'Toen Tom de flitspaal zag, had hij al te snel gereden.', accept: ['Toen Tom de flitspaal zag, had hij al te snel gereden'] },
        { nl: 'Er zit nog een beetje benzine in de auto, maar bijna niets.', task: 'Zeg het anders, met bijna geen … meer', answer: 'De auto heeft bijna geen benzine meer.', accept: ['Er zit bijna geen benzine meer in de auto.', 'Er is bijna geen benzine meer.', 'De auto heeft bijna geen benzine meer'] },
        { nl: 'Tom haalt een bus in.', task: 'Zeg het in de verleden tijd, met heeft', answer: 'Tom heeft een bus ingehaald.', accept: ['Hij heeft een bus ingehaald.', 'Tom heeft een bus ingehaald'] },
        { nl: 'Tom rijdt te snel. Daarom krijgt hij een boete.', task: 'Zeg het in één zin, met omdat', answer: 'Tom krijgt een boete omdat hij te snel rijdt.', accept: ['Omdat Tom te snel rijdt, krijgt hij een boete.', 'Hij krijgt een boete omdat hij te snel rijdt.', 'Tom krijgt een boete, omdat hij te snel rijdt.'] },
        { nl: 'Er zijn geen mensen op de snelweg.', task: 'Zeg het anders, met niemand', answer: 'Er is niemand op de snelweg.', accept: ['Niemand is op de snelweg.', 'Op de snelweg is er niemand.', 'Op de snelweg is niemand.'] },
      ],
    },
  ],
};
