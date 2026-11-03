// Lesson 64 · A2 · a2-dieren — Op de boerderij en in de dierentuin
// Reading part: a leaflet of the zoo in Antwerp and Lotte’s message to Noor’s mother, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'Welkom in de dierentuin',
    instruction: 'Exam style, A2: a leaflet of the zoo in Antwerp, next to the station, and the message Lotte writes to Noor’s mother about going there. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the times, the prices and what you may and may not do.',
    paragraphs: [
      { nl: 'Welkom in de dierentuin in Antwerpen, naast het station. Hier wonen olifanten, leeuwen, apen, vogels en veel meer dieren. De dierentuin is elke dag open. In de zomer opent hij om tien uur en sluit hij om zes uur. In de winter sluit hij om half vijf.', en: 'Welcome to the zoo in Antwerp, next to the station. Elephants, lions, monkeys, birds and many more animals live here. The zoo is open every day. In summer it opens at ten and closes at six. In winter it closes at half past four.' },
      { nl: 'Prijzen: een ticket kost 25 euro. Kinderen betalen 15 euro, en kinderen jonger dan drie jaar betalen niet. Een ticket voor een gezin met twee kinderen kost 70 euro. Koop je ticket op de website: dan is het 3 euro goedkoper.', en: 'Prices: a ticket costs 25 euros. Children pay 15 euros, and children younger than three do not pay. A ticket for a family with two children costs 70 euros. Buy your ticket on the website: then it is 3 euros cheaper.' },
      { nl: 'Wat zie je? De olifanten zijn de grootste dieren van de dierentuin. Om elf uur eten ze, en om drie uur gaan ze in het water. De leeuwen slapen vaak: kom ’s ochtends vroeg, dan zijn ze wakker. De apen hebben een lange staart en spelen altijd. Bij de kleine boerderij in de dierentuin mogen kinderen de geiten en de konijnen eten geven. Vlinders zie je in het warme huis naast het restaurant.', en: 'What do you see? The elephants are the biggest animals in the zoo. At eleven they eat, and at three they go into the water. The lions often sleep: come early in the morning, then they are awake. The monkeys have a long tail and are always playing. At the small farm in the zoo children may feed the goats and the rabbits. You see butterflies in the warm house next to the restaurant.' },
      { nl: 'Honger? Het restaurant opent om elf uur. Je mag ook een picknick meenemen: er zijn banken en gras bij de vogels. Geef de dieren geen brood: dat is slecht voor hun buik. Honden mogen niet in de dierentuin.', en: 'Hungry? The restaurant opens at eleven. You may also bring a picnic: there are benches and grass near the birds. Do not give the animals bread: it is bad for their stomachs. Dogs are not allowed in the zoo.' },
      { nl: 'Lotte schrijft aan de moeder van Noor: Volgende zaterdag gaan Bram en ik naar de dierentuin in Antwerpen. Mag Noor mee? Zij wil de olifanten en de apen zien. Wij nemen de trein om negen uur en zijn om zes uur weer thuis. Een ticket voor Noor kost 15 euro: dat betalen wij.', en: 'Lotte writes to Noor’s mother: Next Saturday Bram and I are going to the zoo in Antwerp. May Noor come along? She wants to see the elephants and the monkeys. We take the train at nine and are home again at six. A ticket for Noor costs 15 euros: we will pay that.' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['Een dierentuin zoekt gasten.', 'Een boer zoekt een paard.', 'Noor schrijft aan Lotte.'], answer: 'Een dierentuin zoekt gasten.' },
      { paragraph: 0, nl: 'Hoe laat sluit de dierentuin in de winter?', answer: 'In de winter sluit hij om half vijf.', accept: ['Om half vijf.', 'Half vijf.', 'De dierentuin sluit om half vijf.', 'In de winter sluit de dierentuin om half vijf.', 'Om half vijf ’s middags.'] },
      { paragraph: 1, nl: 'Hoeveel betaalt een kind van twee jaar?', answer: 'Een kind van twee jaar betaalt niet.', accept: ['Niet.', '0 euro.', 'Het betaalt niet.', 'Het kind betaalt niet.', 'Kinderen jonger dan drie jaar betalen niet.', 'Het betaalt 0 euro.', 'Een kind van twee jaar betaalt 0 euro.'] },
      { paragraph: 1, nl: 'Hoeveel goedkoper is een ticket op de website?', answer: 'Op de website is het ticket 3 euro goedkoper.', accept: ['3 euro.', 'Drie euro.', '3 euro goedkoper.', 'Drie euro goedkoper.', 'Het is 3 euro goedkoper.', 'Het ticket is 3 euro goedkoper.'] },
      { paragraph: 2, nl: 'Hoe laat eten de olifanten?', answer: 'De olifanten eten om elf uur.', accept: ['Om elf uur.', 'Om 11 uur.', 'Elf uur.', 'Ze eten om elf uur.', 'Zij eten om elf uur.'] },
      { paragraph: 2, nl: 'Wanneer zijn de leeuwen wakker?', choices: ['’s ochtends vroeg', '’s middags om drie uur', '’s avonds om zes uur'], answer: '’s ochtends vroeg' },
      { paragraph: 3, nl: 'Je mag de dieren brood geven.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 4, nl: 'Wat wil Lotte?', choices: ['Noor meenemen naar de dierentuin', 'met de moeder van Noor naar Antwerpen gaan', 'een konijn voor Noor kopen'], answer: 'Noor meenemen naar de dierentuin' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the leaflet and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Waar is de dierentuin in Antwerpen?', answer: 'De dierentuin is naast het station.', accept: ['Naast het station.', 'Hij is naast het station.', 'De dierentuin is in Antwerpen, naast het station.', 'Bij het station.'] },
        { nl: 'Hoeveel kost een ticket voor een gezin met twee kinderen?', answer: 'Een ticket voor een gezin kost 70 euro.', accept: ['70 euro.', 'Zeventig euro.', 'Het kost 70 euro.', 'Een ticket voor een gezin met twee kinderen kost 70 euro.', 'Het kost zeventig euro.'] },
        { nl: 'Wat mogen kinderen bij de kleine boerderij doen?', answer: 'Zij mogen de geiten en de konijnen eten geven.', accept: ['De geiten en de konijnen eten geven.', 'Ze mogen de geiten en de konijnen eten geven.', 'De geiten en de konijnen eten geven', 'Kinderen mogen de geiten en de konijnen eten geven.', 'Ze mogen de dieren eten geven.'] },
        { nl: 'Hoe laat opent het restaurant?', answer: 'Het restaurant opent om elf uur.', accept: ['Om elf uur.', 'Om 11 uur.', 'Elf uur.', 'Het opent om elf uur.'] },
        { nl: 'Wat geeft Noor de geiten op de boerderij?', answer: 'Zij geeft de geiten brood.', accept: ['Brood.', 'Ze geeft de geiten brood.', 'Noor geeft de geiten brood.', 'Zij geeft ze brood.'] },
        { nl: 'Wat wil Noor nu hebben?', answer: 'Zij wil nu een paard.', accept: ['Een paard.', 'Ze wil een paard.', 'Noor wil een paard.', 'Nu wil ze een paard.', 'Zij wil een paard hebben.', 'Ze wil nu een paard hebben.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: meervoud (put the nouns in the plural, without een), dat (join the two sentences into one with a relative clause starting with dat), dan (make one sentence that compares the two with a comparative and dan), gisteren (say it in the perfect tense, starting with gisteren), vroeger (say it in the simple past, starting with vroeger).',
      items: [
        { nl: 'De boer heeft een koe en een paard.', task: 'meervoud', answer: 'De boer heeft koeien en paarden.' },
        { nl: 'Het konijn zit in de tuin. Het konijn is wit.', task: 'dat', answer: 'Het konijn dat in de tuin zit, is wit.' },
        { nl: 'De olifant is groot. De aap is niet zo groot.', task: 'dan', answer: 'De olifant is groter dan de aap.', accept: ['De aap is kleiner dan de olifant.'] },
        { nl: 'Noor geeft de eenden brood.', task: 'gisteren', answer: 'Gisteren heeft Noor de eenden brood gegeven.', accept: ['Noor heeft gisteren de eenden brood gegeven.'] },
        { nl: 'Noor heeft een konijn.', task: 'vroeger', answer: 'Vroeger had Noor een konijn.', accept: ['Noor had vroeger een konijn.'] },
        { nl: 'Er is een vogel in de boom.', task: 'meervoud', answer: 'Er zijn vogels in de boom.' },
      ],
    },
  ],
};
