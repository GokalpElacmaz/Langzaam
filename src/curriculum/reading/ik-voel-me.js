// Lesson 57 · A2 · ik-voel-me — Ik voel me niet goed
// Reading part: a letter from the doctor in Leuven after the visit, and Lotte’s note for Bram, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'Een brief van de dokter',
    instruction: 'Exam style, A2: the day after their visit, the doctor in Leuven sends Lotte and Bram a letter with what each of them must do, and Lotte leaves a note for Bram. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the reflexive verbs (voel je je, haast je niet) and the imperatives.',
    paragraphs: [
      { nl: 'Leuven, 12 maart. Beste Lotte en Bram, gisteren zijn jullie bij ons geweest. Lotte, je had hoofdpijn en een beetje buikpijn, maar je had geen koorts. Je voelt je slecht, omdat je heel veel geleerd hebt en slecht geslapen hebt. Dit is wat je moet doen.', en: 'Leuven, 12 March. Dear Lotte and Bram, yesterday you were here with us. Lotte, you had a headache and a bit of a stomach ache, but you had no fever. You feel bad because you have studied a great deal and slept badly. This is what you must do.' },
      { nl: 'Rust goed: ga elke avond vroeg naar bed, en sta niet voor acht uur op. Neem het medicijn uit de apotheek als je hoofdpijn hebt: ’s ochtends en ’s avonds, met een glas water. Drink veel water en thee, en eet gezond: brood, vis en een appel. Kijk ’s avonds niet lang naar je telefoon of je laptop.', en: 'Rest well: go to bed early every evening, and do not get up before eight. Take the medicine from the pharmacy if you have a headache: in the morning and in the evening, with a glass of water. Drink plenty of water and tea, and eat healthily: bread, fish and an apple. Do not look at your phone or your laptop for long in the evening.' },
      { nl: 'Voel je je op maandag nog slecht? Heb je dan nog hoofdpijn, of heb je koorts? Bel ons dan op: 016 12 34 56. Haast je niet, en denk niet elke dag aan je examen. Ga wandelen in het park met Max: dat is goed voor je hoofd.', en: 'Do you still feel bad on Monday? Do you still have a headache then, or do you have a fever? Then ring us: 016 12 34 56. Do not rush, and do not think about your exam every day. Go for a walk in the park with Max: that is good for your head.' },
      { nl: 'Bram, jouw rug doet pijn omdat je in de tuin gewerkt hebt. Werk een week niet in de tuin en rust ook. Neem jouw medicijn ’s ochtends en ’s avonds, met veel water. En haast je niet naar het station! Met vriendelijke groeten, de dokter', en: 'Bram, your back hurts because you have been working in the garden. Do not work in the garden for a week and rest too. Take your medicine in the morning and in the evening, with plenty of water. And do not rush to the station! With kind regards, the doctor' },
      { nl: 'Lotte schrijft op een papier voor Bram: Bram, lees de brief van de dokter! Jij mag een week niet in de tuin werken. Ik voel me al beter. Ik ga om negen uur naar bed. Maak jij thee? Lotte', en: 'Lotte writes on a piece of paper for Bram: Bram, read the letter from the doctor! You are not allowed to work in the garden for a week. I already feel better. I am going to bed at nine. Will you make tea? Lotte' },
    ],
    glossary: [
      { nl: 'vriendelijke', en: 'kind, friendly (vriendelijk)' },
      { nl: 'groeten', en: 'regards (de groet); met vriendelijke groeten: with kind regards, the usual close of a letter' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de dokter', 'een brief van de school', 'een uitnodiging voor een feest'], answer: 'een brief van de dokter' },
      { paragraph: 0, nl: 'Lotte had koorts.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Wanneer moet Lotte het medicijn nemen?', answer: 'Zij moet het ’s ochtends en ’s avonds nemen, als ze hoofdpijn heeft.', accept: ['’s Ochtends en ’s avonds.', '’s Ochtends en ’s avonds, als ze hoofdpijn heeft.', 'Als ze hoofdpijn heeft.', 'Als zij hoofdpijn heeft, ’s ochtends en ’s avonds.', 'Ze moet het ’s ochtends en ’s avonds nemen.', 'Zij moet het medicijn ’s ochtends en ’s avonds nemen.'] },
      { paragraph: 1, nl: 'Wat mag Lotte ’s avonds niet lang doen?', answer: 'Zij mag ’s avonds niet lang naar haar telefoon of haar laptop kijken.', accept: ['Naar haar telefoon of haar laptop kijken.', 'Naar haar telefoon kijken.', 'Naar haar laptop kijken.', 'Ze mag niet lang naar haar telefoon of laptop kijken.', 'Naar de telefoon of de laptop kijken.', 'Lang naar haar telefoon of haar laptop kijken.'] },
      { paragraph: 2, nl: 'Wat moet Lotte doen als ze op maandag nog koorts heeft?', choices: ['de dokter opbellen', 'naar het ziekenhuis gaan', 'naar het examen gaan'], answer: 'de dokter opbellen' },
      { paragraph: 3, nl: 'Hoe lang mag Bram niet in de tuin werken?', answer: 'Hij mag een week niet in de tuin werken.', accept: ['Een week.', 'Een week lang.', 'Bram mag een week niet in de tuin werken.', 'Hij mag een week niet werken in de tuin.', 'Zeven dagen.'] },
      { paragraph: 4, nl: 'Hoe voelt Lotte zich?', choices: ['al beter', 'nog slecht', 'heel moe'], answer: 'al beter' },
      { paragraph: 4, nl: 'Hoe laat gaat Lotte naar bed?', answer: 'Zij gaat om negen uur naar bed.', accept: ['Om negen uur.', 'Om 9 uur.', 'Negen uur.', 'Ze gaat om negen uur naar bed.', 'Lotte gaat om negen uur naar bed.', 'Om negen uur ’s avonds.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the letter and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Waar had Lotte pijn?', answer: 'Zij had hoofdpijn en een beetje buikpijn.', accept: ['Hoofdpijn en buikpijn.', 'Ze had hoofdpijn en een beetje buikpijn.', 'In haar hoofd en in haar buik.', 'Zij had hoofdpijn.', 'Lotte had hoofdpijn en buikpijn.', 'Ze had hoofdpijn en buikpijn.', 'Haar hoofd en haar buik deden pijn.'] },
        { nl: 'Moet Lotte vroeg naar bed gaan?', answer: 'Ja, zij moet elke avond vroeg naar bed gaan.', accept: ['Ja.', 'Ja, ze moet vroeg naar bed gaan.', 'Ja, elke avond.', 'Ja, zij moet vroeg naar bed.', 'Ja, ze moet elke avond vroeg naar bed gaan.', 'Ja, zij moet vroeg naar bed gaan.'] },
        { nl: 'Met wie moet Lotte in het park gaan wandelen?', answer: 'Zij moet met Max gaan wandelen.', accept: ['Met Max.', 'Met Max, de hond.', 'Ze moet met Max gaan wandelen.', 'Met de hond.', 'Met Max in het park.', 'Zij moet met Max wandelen.'] },
        { nl: 'Hoe moet Bram zijn medicijn nemen?', answer: 'Hij moet het ’s ochtends en ’s avonds nemen, met veel water.', accept: ['’s Ochtends en ’s avonds, met veel water.', 'Met veel water.', '’s Ochtends en ’s avonds.', 'Hij moet zijn medicijn ’s ochtends en ’s avonds nemen.', 'Bram moet zijn medicijn ’s ochtends en ’s avonds nemen, met veel water.', 'Hij moet het met veel water nemen.'] },
        { nl: 'Waar heeft Bram pijn?', answer: 'Bram heeft pijn in zijn rug.', accept: ['In zijn rug.', 'Hij heeft rugpijn.', 'Zijn rug doet pijn.', 'Hij heeft pijn in zijn rug.', 'In de rug.', 'Bram heeft rugpijn.'] },
        { nl: 'Hoe laat gaat de trein van Bram?', answer: 'Zijn trein gaat om half tien.', accept: ['Om half tien.', 'Half tien.', 'De trein gaat om half tien.', 'Om half tien gaat zijn trein.', 'De trein van Bram gaat om half tien.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: zij or wij (change the subject, and change the reflexive pronoun with it), vraag (make it a question), gisteren (say it in the perfect tense, starting with gisteren), vroeger (say it in the simple past, starting with vroeger).',
      items: [
        { nl: 'Ik voel me niet goed.', task: 'zij', answer: 'Zij voelt zich niet goed.', accept: ['Ze voelt zich niet goed.'] },
        { nl: 'Ik haast me naar het station.', task: 'wij', answer: 'Wij haasten ons naar het station.' },
        { nl: 'Bram herinnert zich de oude foto.', task: 'vraag', answer: 'Herinnert Bram zich de oude foto?' },
        { nl: 'Lotte voelt zich slecht.', task: 'gisteren', answer: 'Gisteren heeft Lotte zich slecht gevoeld.', accept: ['Lotte heeft zich gisteren slecht gevoeld.'] },
        { nl: 'Jij kleedt je snel aan.', task: 'vroeger', answer: 'Vroeger kleedde jij je snel aan.', accept: ['Jij kleedde je vroeger snel aan.'] },
        { nl: 'Lotte blijft thuis.', task: 'gisteren', answer: 'Gisteren is Lotte thuisgebleven.', accept: ['Lotte is gisteren thuisgebleven.', 'Gisteren is Lotte thuis gebleven.', 'Lotte is gisteren thuis gebleven.'] },
      ],
    },
  ],
};
