// Lesson 28 · A1 · a1-winkelen — Hoeveel kost de jas?
// Reading part: the sign on the door of a shop in Nederland, its price list, and a note from Ines about it. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'De winkel is open',
    instruction: 'Exam style, A1: the sign on the door of a shop in Ines’s street in Nederland, the price list in the window, and a short note Ines writes to Lotte about it. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the days, the hours and the prices. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Winkel: open op maandag, dinsdag, woensdag, donderdag, vrijdag en zaterdag. Op zondag gesloten. De winkel is open om negen uur en gesloten om zes uur. Jij kan contant betalen of met de kaart.', en: 'Shop: open on Monday, Tuesday, Wednesday, Thursday, Friday and Saturday. Closed on Sunday. The shop opens at nine and closes at six. You can pay in cash or by card.' },
      { nl: 'Brood: 2 euro. Melk: 1 euro. Kaas: 4 euro. Appels: 3 euro. Koffie: 5 euro. Thee: 2 euro. Een jas: 20 euro. Korting: de rode jas kost 10 euro!', en: 'Bread: 2 euros. Milk: 1 euro. Cheese: 4 euros. Apples: 3 euros. Coffee: 5 euros. Tea: 2 euros. A coat: 20 euros. Discount: the red coat costs 10 euros!' },
      { nl: 'Lotte, de winkel in mijn straat is goedkoop. Het brood is goedkoop, maar de koffie is duur. Heb jij een jas nodig? De rode jas is mooi en er is korting. Wij gaan op zaterdag om tien uur. Ines', en: 'Lotte, the shop in my street is cheap. The bread is cheap, but the coffee is expensive. Do you need a coat? The red coat is nice and there is a discount. We will go on Saturday at ten. Ines' },
    ],
    items: [
      { paragraph: 0, nl: 'Is de winkel op zondag open?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 0, nl: 'Hoe laat is de winkel open?', answer: 'De winkel is open om negen uur.', accept: ['Om negen uur.', 'Om 9 uur.', 'Om negen uur', 'De winkel is om negen uur open.', 'Om negen uur is de winkel open.', 'De winkel is open om 9 uur.'] },
      { paragraph: 1, nl: 'Hoeveel kost het brood?', choices: ['2 euro', '4 euro', '5 euro'], answer: '2 euro' },
      { paragraph: 1, nl: 'Hoeveel kost de rode jas?', answer: 'De rode jas kost 10 euro.', accept: ['10 euro.', '10 euro', 'Tien euro.', 'Tien euro', 'De rode jas kost tien euro.', 'De jas kost 10 euro.', 'Hij kost 10 euro.'] },
      { paragraph: 2, nl: 'Wat is duur?', choices: ['de koffie', 'het brood', 'de jas'], answer: 'de koffie' },
      { paragraph: 2, nl: 'Hoe laat gaan Lotte en Ines naar de winkel?', answer: 'Op zaterdag om tien uur.', accept: ['Om tien uur.', 'Zaterdag om tien uur.', 'Om 10 uur.', 'Zij gaan op zaterdag om tien uur.', 'Ze gaan op zaterdag om tien uur.', 'Op zaterdag om 10 uur.', 'Om tien uur op zaterdag.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the shop, or about Lotte’s coat from the lesson, with a full Dutch sentence.',
      items: [
        { nl: 'Is de winkel op maandag open?', answer: 'Ja, de winkel is op maandag open.', accept: ['Ja.', 'Ja, op maandag is de winkel open.', 'De winkel is op maandag open.', 'Ja, de winkel is open.'] },
        { nl: 'Kan je met de kaart betalen?', answer: 'Ja, je kan met de kaart betalen.', accept: ['Ja.', 'Ja, met de kaart.', 'Je kan met de kaart betalen.', 'Ja, je kan contant betalen of met de kaart.', 'Ja, je kan contant of met de kaart betalen.'] },
        { nl: 'Hoeveel kost de melk?', answer: 'De melk kost 1 euro.', accept: ['1 euro.', '1 euro', 'Eén euro.', 'Een euro.', 'De melk kost één euro.', 'De melk kost een euro.'] },
        { nl: 'Is het brood duur?', answer: 'Nee, het brood is goedkoop.', accept: ['Nee.', 'Het brood is goedkoop.', 'Nee, het is goedkoop.', 'Nee, het brood is niet duur.'] },
        { nl: 'Heeft Lotte genoeg geld?', answer: 'Ja, Lotte heeft genoeg geld.', accept: ['Ja.', 'Ja, zij heeft genoeg geld.', 'Ja, ze heeft genoeg geld.', 'Lotte heeft genoeg geld.', 'Ja, zij heeft twaalf euro.'] },
        { nl: 'Betaalt Lotte contant of met de kaart?', answer: 'Lotte betaalt contant.', accept: ['Contant.', 'Zij betaalt contant.', 'Ze betaalt contant.', 'Lotte betaalt contant', 'Zij betaalt contant en leest de bon.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: hoeveel (turn it into a question with hoeveel), niet (make it negative with niet), geen (negative with geen), vraag (turn it into a yes/no question), kunnen (say it with kan, with the verb at the end).',
      items: [
        { nl: 'De jas kost tien euro.', task: 'hoeveel', answer: 'Hoeveel kost de jas?' },
        { nl: 'Lotte heeft twaalf euro.', task: 'hoeveel', answer: 'Hoeveel euro heeft Lotte?', accept: ['Hoeveel geld heeft Lotte?'] },
        { nl: 'De winkel is open.', task: 'niet', answer: 'De winkel is niet open.' },
        { nl: 'Ik heb geld nodig.', task: 'geen', answer: 'Ik heb geen geld nodig.' },
        { nl: 'Lotte kiest een rode jas.', task: 'vraag', answer: 'Kiest Lotte een rode jas?' },
        { nl: 'Ik betaal contant.', task: 'kunnen', answer: 'Ik kan contant betalen.' },
      ],
    },
  ],
};
