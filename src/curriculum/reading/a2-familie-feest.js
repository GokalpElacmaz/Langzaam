// Lesson 42 · A2 · a2-familie-feest — Een feest met de familie
// Reading part: the invitation to the birthday party in Gent, and Lotte's reply. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Uitnodiging voor een feest',
    instruction: 'Exam style, A2: the invitation Lotte’s aunt in Gent sends for her son’s birthday party, and the message Lotte sends back. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type where there is a box. Watch the times and who is coming. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Uitnodiging. Dag Lotte! Zaterdag 14 juni is er een feest in Gent: jouw neef is zes jaar! Het feest is bij ons thuis, in de tuin. Het begint om twee uur en het stopt om zes uur. Oma en opa komen ook, en jouw nicht en jouw oom.', en: 'Invitation. Hello Lotte! On Saturday 14 June there is a party in Ghent: your cousin is six! The party is at our house, in the garden. It starts at two o’clock and it ends at six o’clock. Grandma and grandpa are coming too, and your cousin and your uncle.' },
      { nl: 'Er is taart met zes kaarsen, en er is thee, koffie en sap. Jij hebt geen eten nodig: wij koken. Een cadeau? Een boek is goed: hij leest graag. Wil je helpen? Kom dan om één uur: de ballonnen en de slingers moeten in de tuin.', en: 'There is cake with six candles, and there is tea, coffee and juice. You don’t need any food: we are cooking. A present? A book is good: he likes reading. Do you want to help? Then come at one o’clock: the balloons and the garlands have to go in the garden.' },
      { nl: 'Bel of schrijf voor zaterdag, alsjeblieft: 0470 12 34 56. Dag! Jouw tante', en: 'Please call or write before Saturday: 0470 12 34 56. Bye! Your aunt' },
      { nl: 'Lotte: Dag tante! Bedankt voor de uitnodiging. Ik kom graag! Ik kom om één uur en ik help met de ballonnen en de slingers. Ik heb al een cadeau gekocht: een dik boek. Bram komt niet: hij moet zaterdag werken. En Max komt ook niet! Lotte', en: 'Lotte: Hello auntie! Thanks for the invitation. I’d love to come! I’ll come at one o’clock and I’ll help with the balloons and the garlands. I have already bought a present: a thick book. Bram isn’t coming: he has to work on Saturday. And Max isn’t coming either! Lotte' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een uitnodiging voor een feest', 'een brief voor de dokter', 'een kaart voor een hotel'], answer: 'een uitnodiging voor een feest' },
      { paragraph: 0, nl: 'Waar is het feest?', choices: ['in de tuin', 'in het park', 'in een restaurant'], answer: 'in de tuin' },
      { paragraph: 0, nl: 'Hoeveel jaar is de neef?', answer: 'De neef is zes jaar.', accept: ['Zes jaar.', 'Zes.', '6 jaar.', 'Hij is zes jaar.', 'Hij is zes.', 'De neef is zes.', 'De neef is 6 jaar.'] },
      { paragraph: 1, nl: 'Er is geen koffie op het feest.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Hoe laat kan je komen helpen?', answer: 'Je kan om één uur komen helpen.', accept: ['Om één uur.', 'Om een uur.', 'Om 1 uur.', 'Om één uur', 'Je kan om één uur komen.', 'Ik kan om één uur komen helpen.', 'Je kan om 1 uur komen helpen.'] },
      { paragraph: 2, nl: 'Wat moet je doen voor zaterdag?', answer: 'Je moet bellen of schrijven.', accept: ['Bellen of schrijven.', 'Bellen.', 'Je moet bellen.', 'Je moet de tante bellen of schrijven.', 'Bellen of schrijven voor zaterdag.', 'Je moet bellen of schrijven voor zaterdag.', 'Ik moet bellen of schrijven.'] },
      { paragraph: 3, nl: 'Komt Bram naar het feest?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 3, nl: 'Wat heeft Lotte al gekocht?', answer: 'Lotte heeft al een boek gekocht.', accept: ['Een boek.', 'Een dik boek.', 'Een cadeau.', 'Een cadeau: een boek.', 'Zij heeft een boek gekocht.', 'Zij heeft al een boek gekocht.', 'Lotte heeft een boek gekocht.', 'Lotte heeft een dik boek gekocht.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the party in Ghent (the story of this lesson) with a full Dutch sentence.',
      items: [
        { nl: 'Waar is het feest vandaag?', answer: 'Het feest is in Gent.', accept: ['In Gent.', 'Vandaag is er een feest in Gent.', 'Het feest is in Gent', 'Bij haar tante in Gent.', 'Het feest is bij haar tante in Gent.'] },
        { nl: 'Hoeveel kaarsen zijn er op de taart?', answer: 'Er zijn zes kaarsen op de taart.', accept: ['Zes kaarsen.', 'Zes.', '6 kaarsen.', 'Er zijn zes kaarsen.', 'Er zijn 6 kaarsen op de taart.', 'Op de taart zijn er zes kaarsen.'] },
        { nl: 'Wat heeft haar oom gekocht?', answer: 'Haar oom heeft rode ballonnen gekocht.', accept: ['Rode ballonnen.', 'Ballonnen.', 'Hij heeft rode ballonnen gekocht.', 'Hij heeft ballonnen gekocht.', 'De oom heeft rode ballonnen gekocht.', 'Haar oom heeft ballonnen gekocht.'] },
        { nl: 'Waar zitten oma en opa?', answer: 'Oma en opa zitten in de tuin.', accept: ['In de tuin.', 'Zij zitten in de tuin.', 'Oma en opa zitten in de tuin', 'In de tuin'] },
        { nl: 'Drinkt Lotte koffie op het feest?', answer: 'Nee, Lotte drinkt thee.', accept: ['Nee.', 'Nee, zij drinkt thee.', 'Lotte drinkt thee.', 'Nee, Lotte drinkt thee', 'Nee, zij drinkt nooit koffie.', 'Nee, Lotte drinkt nooit koffie.'] },
        { nl: 'Wat is het cadeau?', answer: 'Het cadeau is een boek.', accept: ['Een boek.', 'Een boek', 'Het is een boek.', 'Het cadeau is een boek', 'Lotte heeft een boek gekocht.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: gisteren (say it in the perfect tense, starting with gisteren), vraag (make it a yes/no question), geen (make it negative with geen), wij or hij (change the subject to wij or hij).',
      items: [
        { nl: 'Mijn tante maakt een taart.', task: 'gisteren', answer: 'Gisteren heeft mijn tante een taart gemaakt.', accept: ['Mijn tante heeft gisteren een taart gemaakt.'] },
        { nl: 'Lotte gaat naar het feest.', task: 'gisteren', answer: 'Gisteren is Lotte naar het feest gegaan.', accept: ['Lotte is gisteren naar het feest gegaan.'] },
        { nl: 'De gasten eten taart.', task: 'vraag', answer: 'Eten de gasten taart?' },
        { nl: 'Er is een feest in de tuin.', task: 'geen', answer: 'Er is geen feest in de tuin.' },
        { nl: 'Ik koop een cadeau voor de baby.', task: 'wij', answer: 'Wij kopen een cadeau voor de baby.' },
        { nl: 'De gasten praten in de tuin.', task: 'gisteren', answer: 'Gisteren hebben de gasten in de tuin gepraat.', accept: ['De gasten hebben gisteren in de tuin gepraat.'] },
        { nl: 'Wij hebben een boeket gekocht.', task: 'hij', answer: 'Hij heeft een boeket gekocht.' },
      ],
    },
  ],
};
