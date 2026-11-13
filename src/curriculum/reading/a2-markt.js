// Lesson 43 · A2 · a2-markt — Wat heb jij op de markt gekocht?
// Reading part: a short news item about fruit prices in Nederland, then the messages Bram and Lotte exchange from the market on a Wednesday after the story. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Dure aardbeien',
    instruction: 'Exam style, A2: first a short news item about the prices on the markets in the Netherlands this summer, then the messages Bram and Lotte send each other on a Wednesday, a few days after the story, while Bram is at the market alone. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type where there is a box. Watch the prices and what is bought and not bought. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Dure aardbeien in Nederland. De aardbeien kosten dit jaar veel geld: een doos aardbeien kost nu 4 euro. In mei is er veel regen geweest en de zon is er niet geweest. De kersen zijn ook duur: een doos kersen kost 8 euro.', en: 'Expensive strawberries in the Netherlands. Strawberries cost a lot of money this year: a box of strawberries now costs 4 euros. In May there was a lot of rain and there was no sun. Cherries are expensive too: a box of cherries costs 8 euros.' },
      { nl: 'De komkommers en de paprika’s zijn goedkoop: een komkommer kost 1 euro en drie paprika’s kosten 2 euro. De watermeloenen zijn groot en lekker: 4 euro. De pompoenen komen in september.', en: 'Cucumbers and bell peppers are cheap: a cucumber costs 1 euro and three bell peppers cost 2 euros. The watermelons are big and tasty: 4 euros. The pumpkins come in September.' },
      { nl: 'Woensdag, twaalf uur. Bram: Lotte, ik ben op de markt. De aardbeien zijn heel duur: 4 euro! Ik koop druiven, goed? Lotte: Ja, goed. Koop ook twee uien, knoflook en een bloemkool. Heb je al champignons gekocht? Bram: Ja, en een komkommer. Geen watermeloen: onze tas is vol! Lotte: Goed. Ik zie je om één uur.', en: 'Wednesday, twelve o’clock. Bram: Lotte, I am at the market. The strawberries are very expensive: 4 euros! I’ll buy grapes, okay? Lotte: Yes, fine. Also buy two onions, garlic and a cauliflower. Have you already bought mushrooms? Bram: Yes, and a cucumber. No watermelon: our bag is full! Lotte: Fine. See you at one o’clock.' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat is duur dit jaar?', choices: ['de aardbeien', 'de komkommers', 'de watermeloenen'], answer: 'de aardbeien' },
      { paragraph: 0, nl: 'Hoeveel kost een doos kersen?', answer: 'Een doos kersen kost 8 euro.', accept: ['8 euro.', 'Acht euro.', '8 euro', 'Een doos kersen kost acht euro.', 'De kersen kosten 8 euro.', 'Een doos kost 8 euro.'] },
      { paragraph: 1, nl: 'Drie paprika’s kosten 3 euro.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Komen de pompoenen in juli?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 1, nl: 'Hoeveel kost een komkommer?', answer: 'Een komkommer kost 1 euro.', accept: ['1 euro.', 'Eén euro.', 'Een euro.', '1 euro', 'Een komkommer kost één euro.', 'Een komkommer kost een euro.'] },
      { paragraph: 2, nl: 'Wat koopt Bram niet?', choices: ['een watermeloen', 'druiven', 'een komkommer'], answer: 'een watermeloen' },
      { paragraph: 2, nl: 'Wat moet Bram ook kopen?', answer: 'Hij moet twee uien, knoflook en een bloemkool kopen.', accept: ['Twee uien, knoflook en een bloemkool.', 'Uien, knoflook en een bloemkool.', 'Bram moet twee uien, knoflook en een bloemkool kopen.', 'Twee uien, knoflook en een bloemkool', 'Hij moet uien, knoflook en een bloemkool kopen.', 'Hij moet ook twee uien, knoflook en een bloemkool kopen.'] },
      { paragraph: 2, nl: 'Hoe laat ziet Lotte Bram?', answer: 'Lotte ziet Bram om één uur.', accept: ['Om één uur.', 'Om een uur.', 'Om 1 uur.', 'Om één uur', 'Lotte ziet Bram om 1 uur.', 'Zij ziet Bram om één uur.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Bram and Lotte’s Saturday at the market (the story of this lesson) with a full Dutch sentence.',
      items: [
        { nl: 'Wat heeft Bram op de markt gekocht?', answer: 'Bram heeft een komkommer en drie paprika’s gekocht.', accept: ['Een komkommer en drie paprika’s.', 'Hij heeft een komkommer en drie paprika’s gekocht.', 'Een komkommer en paprika’s.', 'Bram heeft een komkommer en paprika’s gekocht.', 'Hij heeft een komkommer en drie paprika’s gekocht'] },
        { nl: 'Hoeveel uien heeft Lotte gekocht?', answer: 'Lotte heeft twee uien gekocht.', accept: ['Twee uien.', 'Twee.', '2 uien.', 'Zij heeft twee uien gekocht.', 'Lotte heeft twee uien gekocht', 'Zij heeft twee uien en een bloemkool gekocht.'] },
        { nl: 'Hoeveel kosten de aardbeien?', answer: 'De aardbeien kosten vier euro.', accept: ['Vier euro.', '4 euro.', 'De aardbeien kosten 4 euro.', 'Vier euro', 'Zij kosten vier euro.'] },
        { nl: 'Heeft Bram een watermeloen gekocht?', answer: 'Nee, Bram heeft geen watermeloen gekocht.', accept: ['Nee.', 'Nee, hij heeft geen watermeloen gekocht.', 'Nee, de tas is vol.', 'Nee, onze tas is vol.', 'Nee, zij kopen vandaag geen watermeloen.', 'Bram heeft geen watermeloen gekocht.', 'Nee, hun tas is vol.'] },
        { nl: 'Wat kookt Lotte thuis?', answer: 'Lotte kookt de bloemkool met rijst.', accept: ['De bloemkool met rijst.', 'Bloemkool met rijst.', 'Zij kookt de bloemkool met rijst.', 'Zij kookt bloemkool met rijst.', 'Lotte kookt bloemkool met rijst.', 'Thuis kookt Lotte de bloemkool met rijst.'] },
        { nl: 'Zijn de aardbeien voor vandaag?', answer: 'Nee, de aardbeien zijn voor morgen.', accept: ['Nee.', 'Nee, voor morgen.', 'Voor morgen.', 'Nee, zij zijn voor morgen.', 'De aardbeien zijn voor morgen.', 'Nee, de aardbeien zijn voor morgen'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: gisteren (say it in the perfect tense, starting with gisteren), vraag (make it a yes/no question), geen or niet (make it negative), wij (change the subject to wij), meervoud (put the subject in the plural and change the verb).',
      items: [
        { nl: 'Bram koopt een komkommer.', task: 'gisteren', answer: 'Gisteren heeft Bram een komkommer gekocht.', accept: ['Bram heeft gisteren een komkommer gekocht.'] },
        { nl: 'Wij gaan naar de markt.', task: 'gisteren', answer: 'Gisteren zijn wij naar de markt gegaan.', accept: ['Wij zijn gisteren naar de markt gegaan.'] },
        { nl: 'Lotte heeft spinazie gekocht.', task: 'vraag', answer: 'Heeft Lotte spinazie gekocht?' },
        { nl: 'Bram wil een watermeloen kopen.', task: 'geen', answer: 'Bram wil geen watermeloen kopen.' },
        { nl: 'Ik eet druiven.', task: 'wij', answer: 'Wij eten druiven.' },
        { nl: 'De paprika is rood.', task: 'meervoud', answer: 'De paprika’s zijn rood.' },
        { nl: 'De aardbeien zijn duur.', task: 'niet', answer: 'De aardbeien zijn niet duur.' },
      ],
    },
  ],
};
