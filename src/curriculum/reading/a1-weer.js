// Lesson 27 · A1 · a1-weer — Vandaag is het weer mooi
// Reading part: the weather for the week in Vlaanderen, day by day, and the text messages Emma and Lotte exchange about a day in Oostende. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Het weer in Vlaanderen',
    instruction: 'Exam style, A1: a weather forecast for the week, day by day, then a text message from Emma and Lotte’s reply. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch which day has which weather. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Het weer in Vlaanderen. Het is herfst. Maandag: regen en veel wind. Het is koud. Dinsdag: zon. Het is droog en warm. Woensdag: wolken en mist. Donderdag: een storm! Vrijdag: mist en regen. Zaterdag: zon, maar koud.', en: 'The weather in Flanders. It is autumn. Monday: rain and a lot of wind. It is cold. Tuesday: sun. It is dry and warm. Wednesday: clouds and fog. Thursday: a storm! Friday: fog and rain. Saturday: sun, but cold.' },
      { nl: 'Lotte, gaan wij op dinsdag naar Oostende? Dan is het weer mooi: droog en warm. Op maandag regent het en is het koud. Emma', en: 'Lotte, shall we go to Ostend on Tuesday? Then the weather is nice: dry and warm. On Monday it rains and it is cold. Emma' },
      { nl: 'Ja! Op dinsdag leer ik niet. De trein gaat om negen uur. Ik draag mijn nieuwe jas en mijn sjaal: in Oostende is de wind koud. Lotte', en: 'Yes! On Tuesday I am not studying. The train leaves at nine. I will wear my new coat and my scarf: in Ostend the wind is cold. Lotte' },
    ],
    items: [
      { paragraph: 0, nl: 'Regent het op maandag?', choices: ['Ja', 'Nee'], answer: 'Ja' },
      { paragraph: 0, nl: 'Wat is er op donderdag?', choices: ['een storm', 'sneeuw', 'zon'], answer: 'een storm' },
      { paragraph: 0, nl: 'Hoe is het weer op dinsdag?', answer: 'Op dinsdag is er zon: het is droog en warm.', accept: ['Droog en warm.', 'Zon.', 'Er is zon.', 'Het is droog en warm.', 'Zon, droog en warm.', 'Het weer is mooi.', 'Op dinsdag is het droog en warm.', 'Het is mooi.'] },
      { paragraph: 1, nl: 'Wat wil Emma?', choices: ['naar Oostende gaan', 'thuis zitten', 'naar Leuven komen'], answer: 'naar Oostende gaan' },
      { paragraph: 2, nl: 'Hoe laat gaat de trein?', answer: 'De trein gaat om negen uur.', accept: ['Om negen uur.', 'Om 9 uur.', 'Om negen uur', 'De trein gaat om 9 uur.', 'Op dinsdag om negen uur.'] },
      { paragraph: 2, nl: 'Wat draagt Lotte?', answer: 'Lotte draagt haar nieuwe jas en haar sjaal.', accept: ['Haar nieuwe jas en haar sjaal.', 'Haar jas en haar sjaal.', 'Zij draagt haar nieuwe jas en haar sjaal.', 'Ze draagt haar nieuwe jas en haar sjaal.', 'Een nieuwe jas en een sjaal.', 'Haar nieuwe jas en sjaal.', 'Lotte draagt haar jas en haar sjaal.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the forecast and the messages, or about the lesson, with a full Dutch sentence.',
      items: [
        { nl: 'Is het weer op maandag mooi?', answer: 'Nee, op maandag regent het.', accept: ['Nee.', 'Nee, het regent.', 'Nee, er is regen en veel wind.', 'Nee, het regent en het is koud.', 'Nee, op maandag regent het en is het koud.'] },
        { nl: 'Is het koud op maandag?', answer: 'Ja, het is koud op maandag.', accept: ['Ja.', 'Ja, het is koud.', 'Het is koud.', 'Ja, op maandag is het koud.'] },
        { nl: 'Is er mist op woensdag?', answer: 'Ja, op woensdag is er mist.', accept: ['Ja.', 'Ja, er is mist.', 'Er is mist op woensdag.', 'Ja, er is mist op woensdag.', 'Ja, er zijn wolken en mist.'] },
        { nl: 'Is het zomer?', answer: 'Nee, het is herfst.', accept: ['Nee.', 'Het is herfst.', 'Nee, het is geen zomer.', 'Nee, het is nu herfst.'] },
        { nl: 'Gaan Lotte en Emma op maandag naar Oostende?', answer: 'Nee, zij gaan op dinsdag naar Oostende.', accept: ['Nee.', 'Nee, op dinsdag.', 'Nee, ze gaan op dinsdag.', 'Nee, zij gaan op dinsdag.', 'Nee, ze gaan op dinsdag naar Oostende.', 'Nee, op dinsdag gaan zij naar Oostende.'] },
        { nl: 'Wat drinkt Lotte binnen?', answer: 'Lotte drinkt warme thee.', accept: ['Warme thee.', 'Thee.', 'Zij drinkt warme thee.', 'Ze drinkt warme thee.', 'Lotte drinkt thee.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: a time cue such as vandaag or op woensdag (start the sentence with it and put the verb second, before the subject), niet (make it negative with niet), geen (negative with geen), vraag (turn it into a yes/no question), hij (change the subject to hij).',
      items: [
        { nl: 'Het regent.', task: 'vandaag', answer: 'Vandaag regent het.' },
        { nl: 'Er is mist.', task: 'op woensdag', answer: 'Op woensdag is er mist.' },
        { nl: 'Het is warm.', task: 'niet', answer: 'Het is niet warm.' },
        { nl: 'Er is wind.', task: 'geen', answer: 'Er is geen wind.' },
        { nl: 'De zon is geel.', task: 'vraag', answer: 'Is de zon geel?' },
        { nl: 'Lotte drinkt warme thee.', task: 'hij', answer: 'Hij drinkt warme thee.' },
      ],
    },
  ],
};
