// Lesson 32 · A1 · a1-de-weg — Waar is de ingang?
// Reading part: Lotte’s message with the way from the station in Leuven to the house, the signs in the station, and Emma’s messages from the road. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'De weg naar ons huis',
    instruction: 'Exam style, A1: Lotte texts Emma the way from the station in Leuven to the house; then the signs in the station; then the messages Emma and Lotte exchange while Emma walks. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch left, right and straight ahead. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Emma, jij komt om vier uur met de trein. Ons huis is niet ver: het is dichtbij het station. Jij loopt rechtdoor. Bij het kruispunt is een stoplicht. Bij het stoplicht ga je links. Dan is er een brug. Ons huis is naast de bakker en tegenover het park. De deur is rood. Lotte', en: 'Emma, you arrive at four by train. Our house is not far: it is close to the station. You walk straight ahead. At the junction there is a traffic light. At the traffic light you go left. Then there is a bridge. Our house is next to the bakery and opposite the park. The door is red. Lotte' },
      { nl: 'Station Leuven. Uitgang: rechts. Ingang: links. Bus en tram: voor het station. Fiets: achter het station. Toilet: boven.', en: 'Leuven station. Exit: right. Entrance: left. Bus and tram: in front of the station. Bicycle: behind the station. Toilet: upstairs.' },
      { nl: 'Lotte, ik ben nu bij het stoplicht. Er is veel verkeer. Het stoplicht is rood en ik wacht. Is het huis links of rechts? Emma. Links! Naast de bakker. Ik wacht bij de deur. Lotte', en: 'Lotte, I am at the traffic light now. There is a lot of traffic. The light is red and I am waiting. Is the house on the left or on the right? Emma. Left! Next to the bakery. I am waiting at the door. Lotte' },
    ],
    items: [
      { paragraph: 0, nl: 'Is het huis ver?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 0, nl: 'Bij het stoplicht ga je rechts.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 0, nl: 'Waar is het huis?', answer: 'Het huis is naast de bakker en tegenover het park.', accept: ['Naast de bakker.', 'Tegenover het park.', 'Naast de bakker en tegenover het park.', 'Het huis is naast de bakker.', 'Het is naast de bakker en tegenover het park.', 'Het huis is tegenover het park.', 'Dichtbij het station, naast de bakker.'] },
      { paragraph: 1, nl: 'Waar is het toilet?', choices: ['boven', 'links', 'achter het station'], answer: 'boven' },
      { paragraph: 1, nl: 'Waar is de uitgang?', answer: 'De uitgang is rechts.', accept: ['Rechts.', 'Rechts', 'De uitgang is rechts', 'Hij is rechts.'] },
      { paragraph: 2, nl: 'Waar wacht Lotte?', answer: 'Lotte wacht bij de deur.', accept: ['Bij de deur.', 'Bij de deur', 'Zij wacht bij de deur.', 'Ze wacht bij de deur.', 'Lotte wacht bij de deur', 'Bij de rode deur.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the messages and the signs, or about the lesson, with a full Dutch sentence.',
      items: [
        { nl: 'Hoe laat komt Emma?', answer: 'Emma komt om vier uur.', accept: ['Om vier uur.', 'Om 4 uur.', 'Zij komt om vier uur.', 'Ze komt om vier uur.', 'Om vier uur met de trein.', 'Emma komt om vier uur met de trein.'] },
        { nl: 'Is het huis dichtbij het station?', answer: 'Ja, het huis is dichtbij het station.', accept: ['Ja.', 'Ja, het is dichtbij.', 'Het huis is dichtbij het station.', 'Ja, het is dichtbij het station.', 'Ja, het huis is niet ver.'] },
        { nl: 'Is de deur rood of groen?', answer: 'De deur is rood.', accept: ['Rood.', 'De deur is rood', 'Hij is rood.'] },
        { nl: 'Waar is de ingang?', answer: 'De ingang is links.', accept: ['Links.', 'De ingang is links', 'Hij is links.'] },
        { nl: 'Is er veel verkeer?', answer: 'Ja, er is veel verkeer.', accept: ['Ja.', 'Er is veel verkeer.', 'Ja, er is veel verkeer bij het stoplicht.'] },
        { nl: 'Waar is de apotheek?', answer: 'De apotheek is naast het station.', accept: ['Naast het station.', 'Naast het station', 'Zij is naast het station.', 'De apotheek is naast het station'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: waar (turn it into a question with waar), niet (make it negative with niet), geen (negative with geen), vraag (turn it into a yes/no question), a place cue such as bij het stoplicht (start the sentence with it and put the verb second, before the subject).',
      items: [
        { nl: 'De bakker is tegenover de school.', task: 'waar', answer: 'Waar is de bakker?' },
        { nl: 'Lotte wacht bij de ingang.', task: 'waar', answer: 'Waar wacht Lotte?' },
        { nl: 'Het huis is ver.', task: 'niet', answer: 'Het huis is niet ver.' },
        { nl: 'Er is een brug.', task: 'geen', answer: 'Er is geen brug.' },
        { nl: 'Bram wacht.', task: 'bij het stoplicht', answer: 'Bij het stoplicht wacht Bram.' },
        { nl: 'De uitgang is rechts.', task: 'vraag', answer: 'Is de uitgang rechts?' },
      ],
    },
  ],
};
