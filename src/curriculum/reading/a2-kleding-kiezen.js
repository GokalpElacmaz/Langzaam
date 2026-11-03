// Lesson 53 · A2 · a2-kleding-kiezen — Lotte kiest een nieuwe jas
// Reading part: an order confirmation from a clothes shop in the Netherlands and Lotte’s message to Emma, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'Bedankt voor je bestelling',
    instruction: 'Exam style, A2: a confirmation from an online clothes shop in the Netherlands, sent to Lotte after she ordered summer things, and the message Lotte then writes to Emma. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the sizes, the prices and the days.',
    paragraphs: [
      { nl: 'Beste Lotte, bedankt voor je bestelling bij onze winkel in Nederland. Dit is je bevestiging. Je bestelling: een pyjama met blauwe strepen, maat 40, 30 euro. Sandalen, maat 39, 45 euro. Oorbellen, 15 euro. Je betaalt 90 euro met je kaart.', en: 'Dear Lotte, thank you for your order at our shop in the Netherlands. This is your confirmation. Your order: pyjamas with blue stripes, size 40, 30 euros. Sandals, size 39, 45 euros. Earrings, 15 euros. You pay 90 euros by card.' },
      { nl: 'De pyjama is katoen: zacht en goed voor de zomer. Op het etiket in de pyjama staat de maat. Je mag de pyjama niet in warm water wassen. De sandalen zijn bruin en hebben een kleine riem. De oorbellen zijn klein en rood.', en: 'The pyjamas are cotton: soft and good for summer. The size is on the label in the pyjamas. You must not wash the pyjamas in hot water. The sandals are brown and have a small strap. The earrings are small and red.' },
      { nl: 'Het pakket komt op donderdag bij je thuis. Ben je niet thuis? Dan is het pakket op vrijdag in het postkantoor. Past de pyjama niet? Je mag de pyjama veertien dagen passen. Is de maat niet goed? Bel dan naar de winkel: 0800 12 34 56. Wij halen het pakket dan bij je thuis.', en: 'The parcel comes to your home on Thursday. Are you not at home? Then the parcel is at the post office on Friday. Do the pyjamas not fit? You may try the pyjamas on for fourteen days. Is the size not right? Then call the shop: 0800 12 34 56. We then collect the parcel at your home.' },
      { nl: 'Lotte schrijft aan Emma: Emma, de sandalen uit Nederland zijn gekomen! Ze zijn mooi, maar ze passen niet: ze zijn kleiner dan maat 39. Jij hebt maat 38. Wil jij ze passen? En zaterdag heb ik in Leuven een blauwe jas gekocht, met een rits en twee grote zakken. De jas past heel goed!', en: 'Lotte writes to Emma: Emma, the sandals from the Netherlands have arrived! They are beautiful, but they do not fit: they are smaller than size 39. You are a size 38. Do you want to try them on? And on Saturday I bought a blue coat in Leuven, with a zip and two big pockets. The coat fits very well!' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een bevestiging uit een winkel', 'een brief uit het ziekenhuis', 'een uitnodiging voor een feest'], answer: 'een bevestiging uit een winkel' },
      { paragraph: 0, nl: 'Hoeveel betaalt Lotte?', answer: 'Lotte betaalt 90 euro.', accept: ['90 euro.', 'Negentig euro.', 'Zij betaalt 90 euro.', 'Ze betaalt 90 euro.', '90 euro', 'Zij betaalt negentig euro.', 'Lotte betaalt 90 euro met haar kaart.'] },
      { paragraph: 1, nl: 'De pyjama is wol.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Waar staat de maat?', answer: 'De maat staat op het etiket in de pyjama.', accept: ['Op het etiket.', 'Op het etiket in de pyjama.', 'De maat staat op het etiket.', 'Op het etiket in de pyjama staat de maat.'] },
      { paragraph: 2, nl: 'Wanneer komt het pakket bij Lotte thuis?', choices: ['op donderdag', 'op vrijdag', 'op zaterdag'], answer: 'op donderdag' },
      { paragraph: 2, nl: 'Hoeveel dagen mag Lotte de pyjama passen?', answer: 'Zij mag de pyjama veertien dagen passen.', accept: ['Veertien dagen.', '14 dagen.', 'Ze mag de pyjama veertien dagen passen.', 'Lotte mag de pyjama veertien dagen passen.', 'Veertien dagen', 'Ze mag de pyjama 14 dagen passen.'] },
      { paragraph: 3, nl: 'Wat wil Lotte?', choices: ['Emma moet de sandalen passen.', 'Emma moet de blauwe jas kopen.', 'Emma moet naar Nederland gaan.'], answer: 'Emma moet de sandalen passen.' },
      { paragraph: 3, nl: 'Past de blauwe jas goed?', answer: 'Ja, de jas past heel goed.', accept: ['Ja.', 'Ja, de jas past goed.', 'Ja, hij past heel goed.', 'Ja, de blauwe jas past heel goed.', 'Ja, hij past goed.', 'De jas past heel goed.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the confirmation and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Hoeveel kost de pyjama?', answer: 'De pyjama kost 30 euro.', accept: ['30 euro.', 'Dertig euro.', 'Hij kost 30 euro.', 'De pyjama kost dertig euro.'] },
        { nl: 'Zijn de oorbellen groot?', answer: 'Nee, de oorbellen zijn klein.', accept: ['Nee.', 'Nee, ze zijn klein.', 'Nee, de oorbellen zijn klein en rood.', 'Nee, ze zijn klein en rood.'] },
        { nl: 'Mag Lotte de pyjama in warm water wassen?', answer: 'Nee, zij mag de pyjama niet in warm water wassen.', accept: ['Nee.', 'Nee, dat mag niet.', 'Nee, ze mag de pyjama niet in warm water wassen.', 'Nee, niet in warm water.', 'Nee, zij mag dat niet.'] },
        { nl: 'Waar is het pakket op vrijdag, als Lotte op donderdag niet thuis is?', answer: 'Dan is het pakket in het postkantoor.', accept: ['In het postkantoor.', 'Het pakket is dan in het postkantoor.', 'Op vrijdag is het pakket in het postkantoor.', 'Dan is het in het postkantoor.'] },
        { nl: 'Wie heeft maat 38?', answer: 'Emma heeft maat 38.', accept: ['Emma.', 'Haar vriendin Emma.', 'Emma heeft maat 38'] },
        { nl: 'Wat heeft Lotte zaterdag in Leuven gekocht?', answer: 'Zij heeft een blauwe jas gekocht.', accept: ['Een blauwe jas.', 'Ze heeft een blauwe jas gekocht.', 'Lotte heeft een blauwe jas gekocht.', 'Een blauwe jas met een rits en twee grote zakken.', 'Zij heeft zaterdag een blauwe jas gekocht.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: gisteren (say it in the perfect tense, starting with gisteren), dan (make one sentence that compares the two with a comparative and dan), geen (make it negative), vraag (make it a question), wij (change the subject to wij).',
      items: [
        { nl: 'Lotte past de blauwe jas.', task: 'gisteren', answer: 'Gisteren heeft Lotte de blauwe jas gepast.', accept: ['Lotte heeft gisteren de blauwe jas gepast.'] },
        { nl: 'De rode jas is duur. De blauwe jas is niet zo duur.', task: 'dan', answer: 'De rode jas is duurder dan de blauwe jas.', accept: ['De rode jas is duurder dan de blauwe.', 'De blauwe jas is goedkoper dan de rode jas.', 'De blauwe jas is goedkoper dan de rode.'] },
        { nl: 'De jas heeft een rits.', task: 'geen', answer: 'De jas heeft geen rits.' },
        { nl: 'De mouwen zijn lang.', task: 'vraag', answer: 'Zijn de mouwen lang?' },
        { nl: 'Ik koop een hemd met korte mouwen.', task: 'wij', answer: 'Wij kopen een hemd met korte mouwen.' },
        { nl: 'Bram koopt het hemd met strepen.', task: 'gisteren', answer: 'Gisteren heeft Bram het hemd met strepen gekocht.', accept: ['Bram heeft gisteren het hemd met strepen gekocht.'] },
      ],
    },
  ],
};
