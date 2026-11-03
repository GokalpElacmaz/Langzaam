// Lesson 30 · A1 · a1-tellen — Dertien stoelen en twintig euro
// Reading part: text messages between Bram and Lotte while they count chairs and money for a party at home in Leuven, with Lotte’s supermarket receipt. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Twintig vrienden op zaterdag',
    instruction: 'Exam style, A1: text messages between Bram and Lotte. Twenty friends are coming on Saturday, so they count chairs, and Lotte copies her supermarket receipt. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Count carefully. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Lotte, op zaterdag komen twintig vrienden. Hoeveel stoelen hebben wij? Ik tel: dertien stoelen in de woonkamer en vier in de keuken. Dertien en vier is zeventien. Wij hebben drie stoelen nodig. Jonas heeft stoelen. Bram', en: 'Lotte, twenty friends are coming on Saturday. How many chairs do we have? I count: thirteen chairs in the living room and four in the kitchen. Thirteen and four is seventeen. We need three chairs. Jonas has chairs. Bram' },
      { nl: 'Bram, ik koop eten in de supermarkt. Hier is de bon: vijftien appels, zes euro. Brood, twee euro. Kaas, twaalf euro. Bier en wijn, twintig euro. Ik betaal veertig euro, contant. Lotte', en: 'Bram, I am buying food at the supermarket. Here is the receipt: fifteen apples, six euros. Bread, two euros. Cheese, twelve euros. Beer and wine, twenty euros. I pay forty euros, in cash. Lotte' },
      { nl: 'Veertig euro! Jij betaalt de helft en ik betaal de helft. De helft is twintig euro. Ik heb genoeg geld: ik heb dertig euro. Bram', en: 'Forty euros! You pay half and I pay half. Half is twenty euros. I have enough money: I have thirty euros. Bram' },
    ],
    items: [
      { paragraph: 0, nl: 'Hoeveel vrienden komen op zaterdag?', choices: ['twintig', 'dertien', 'zeventien'], answer: 'twintig' },
      { paragraph: 0, nl: 'Hoeveel stoelen zijn er in de woonkamer?', answer: 'Er zijn dertien stoelen in de woonkamer.', accept: ['Dertien.', 'Dertien stoelen.', '13 stoelen.', '13', 'In de woonkamer zijn dertien stoelen.', 'Er zijn dertien stoelen.', 'Er zijn 13 stoelen in de woonkamer.'] },
      { paragraph: 1, nl: 'Hoeveel kost de kaas?', choices: ['twaalf euro', 'twee euro', 'zes euro'], answer: 'twaalf euro' },
      { paragraph: 1, nl: 'Hoeveel betaalt Lotte?', answer: 'Lotte betaalt veertig euro.', accept: ['Veertig euro.', '40 euro.', '40 euro', 'Veertig', 'Zij betaalt veertig euro.', 'Ze betaalt veertig euro.', 'Veertig euro, contant.', 'Lotte betaalt 40 euro.'] },
      { paragraph: 2, nl: 'Betaalt Bram de helft?', choices: ['Ja', 'Nee'], answer: 'Ja' },
      { paragraph: 2, nl: 'Hoeveel geld heeft Bram?', answer: 'Bram heeft dertig euro.', accept: ['Dertig euro.', '30 euro.', '30 euro', 'Dertig.', 'Hij heeft dertig euro.', 'Bram heeft 30 euro.', 'Hij heeft 30 euro.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the messages with a full Dutch sentence. Write the numbers as words.',
      items: [
        { nl: 'Hoeveel stoelen zijn er in de keuken?', answer: 'Er zijn vier stoelen in de keuken.', accept: ['Vier.', 'Vier stoelen.', 'In de keuken zijn vier stoelen.', 'Er zijn vier stoelen.', 'Er zijn vier stoelen in de keuken'] },
        { nl: 'Hoeveel stoelen hebben Bram en Lotte nodig?', answer: 'Zij hebben drie stoelen nodig.', accept: ['Drie.', 'Drie stoelen.', 'Ze hebben drie stoelen nodig.', 'Bram en Lotte hebben drie stoelen nodig.', 'Wij hebben drie stoelen nodig.'] },
        { nl: 'Hoeveel appels koopt Lotte?', answer: 'Lotte koopt vijftien appels.', accept: ['Vijftien.', 'Vijftien appels.', 'Zij koopt vijftien appels.', 'Ze koopt vijftien appels.', 'Lotte koopt vijftien appels'] },
        { nl: 'Veertig euro: hoeveel is de helft?', answer: 'De helft is twintig euro.', accept: ['Twintig euro.', 'Twintig.', 'De helft is twintig.', 'De helft is twintig euro'] },
        { nl: 'Betaalt Lotte met de kaart?', answer: 'Nee, Lotte betaalt contant.', accept: ['Nee.', 'Nee, contant.', 'Nee, zij betaalt contant.', 'Nee, ze betaalt contant.', 'Lotte betaalt contant.'] },
        { nl: 'Heeft Bram genoeg geld?', answer: 'Ja, Bram heeft genoeg geld.', accept: ['Ja.', 'Ja, hij heeft genoeg geld.', 'Bram heeft genoeg geld.', 'Ja, hij heeft dertig euro.', 'Ja, Bram heeft dertig euro.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: meervoud (put the noun and the verb in the plural, without the article een), hoeveel (turn it into a question with hoeveel), vraag (turn it into a yes/no question), niet (make it negative with niet), wij (change the subject to wij; change the possessive too).',
      items: [
        { nl: 'Er is een stoel in de kamer.', task: 'meervoud', answer: 'Er zijn stoelen in de kamer.' },
        { nl: 'Het boek kost tien euro.', task: 'hoeveel', answer: 'Hoeveel kost het boek?' },
        { nl: 'Bram heeft twintig euro.', task: 'hoeveel', answer: 'Hoeveel euro heeft Bram?', accept: ['Hoeveel geld heeft Bram?'] },
        { nl: 'Lotte telt de stoelen.', task: 'vraag', answer: 'Telt Lotte de stoelen?' },
        { nl: 'Wij hebben genoeg geld.', task: 'niet', answer: 'Wij hebben niet genoeg geld.' },
        { nl: 'Ik tel mijn geld.', task: 'wij', answer: 'Wij tellen ons geld.' },
      ],
    },
  ],
};
