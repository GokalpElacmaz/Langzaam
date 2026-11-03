// Lesson 31 · A1 · a1-kalender — In januari en in juli
// Reading part: an e-mail from Ines in Nederland with her year, month by month, and the plan for her day in Leuven. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'De kalender van het jaar',
    instruction: 'Exam style, A1: an e-mail from Ines in Nederland. She goes through her calendar month by month and then plans her day in Leuven on 14 February. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the months and the parts of the day. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Lotte, hier is mijn kalender. In januari werk ik elke dag in de winkel. In februari kom ik naar Leuven: op 14 februari, een zaterdag. In maart koop ik een nieuwe fiets.', en: 'Lotte, here is my calendar. In January I work every day in the shop. In February I am coming to Leuven: on 14 February, a Saturday. In March I am buying a new bike.' },
      { nl: 'In juni zwem ik elke dag. In juli werk ik niet: dan gaan wij naar Spanje. In augustus is het hier warm. In oktober komen jullie naar Nederland?', en: 'In June I swim every day. In July I do not work: then we go to Spain. In August it is warm here. In October will you come to the Netherlands?' },
      { nl: 'Op 14 februari is mijn trein om tien uur in Leuven. Dan wacht ik twintig minuten op het station. In de ochtend wandelen wij in de stad, in de middag drinken wij koffie en thee, en in de avond eten wij in een restaurant. Ines', en: 'On 14 February my train is in Leuven at ten. Then I wait twenty minutes at the station. In the morning we walk in town, in the afternoon we drink coffee and tea, and in the evening we eat in a restaurant. Ines' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat koopt Ines in maart?', choices: ['een nieuwe fiets', 'een nieuwe jas', 'een kalender'], answer: 'een nieuwe fiets' },
      { paragraph: 0, nl: 'Komt Ines in januari naar Leuven?', answer: 'Nee, Ines komt in februari naar Leuven.', accept: ['Nee.', 'Nee', 'Nee, in februari.', 'Nee, zij komt in februari.', 'Nee, ze komt in februari.', 'Nee, op 14 februari.', 'Nee, ze komt op 14 februari naar Leuven.', 'Nee, zij komt in februari naar Leuven.'] },
      { paragraph: 1, nl: 'Werkt Ines in juli?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 1, nl: 'Is het in augustus koud in Nederland?', answer: 'Nee, in augustus is het warm.', accept: ['Nee.', 'Nee', 'Nee, het is warm.', 'Nee, in augustus is het warm in Nederland.', 'Het is warm.', 'Nee, het is warm in augustus.'] },
      { paragraph: 2, nl: 'Hoe laat is de trein in Leuven?', choices: ['om tien uur', 'om twaalf uur', 'om twee uur'], answer: 'om tien uur' },
      { paragraph: 2, nl: 'Hoeveel minuten wacht Ines op het station?', answer: 'Ines wacht twintig minuten.', accept: ['Twintig minuten.', '20 minuten.', 'Twintig.', 'Zij wacht twintig minuten.', 'Ze wacht twintig minuten.', 'Ines wacht twintig minuten op het station.', 'Twintig minuten'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Ines’s e-mail, or about Lotte’s calendar from the lesson, with a full Dutch sentence.',
      items: [
        { nl: 'Werkt Ines in januari?', answer: 'Ja, in januari werkt Ines elke dag in de winkel.', accept: ['Ja.', 'Ja, zij werkt elke dag.', 'Ja, ze werkt in de winkel.', 'Ja, Ines werkt in januari.', 'Ja, zij werkt in januari elke dag in de winkel.', 'Ja, in januari werkt zij elke dag.'] },
        { nl: 'Zwemt Ines in juni?', answer: 'Ja, in juni zwemt Ines elke dag.', accept: ['Ja.', 'Ja, zij zwemt elke dag.', 'Ja, ze zwemt elke dag.', 'Ja, Ines zwemt in juni.', 'Ja, in juni zwemt zij elke dag.'] },
        { nl: 'Wat drinken zij in de middag?', answer: 'In de middag drinken zij koffie en thee.', accept: ['Koffie en thee.', 'Zij drinken koffie en thee.', 'Ze drinken koffie en thee.', 'In de middag drinken ze koffie en thee.', 'Koffie en thee'] },
        { nl: 'Waar eten zij in de avond?', answer: 'In de avond eten zij in een restaurant.', accept: ['In een restaurant.', 'Zij eten in een restaurant.', 'Ze eten in een restaurant.', 'In de avond eten ze in een restaurant.', 'In het restaurant.'] },
        { nl: 'Is 14 februari een zondag?', answer: 'Nee, 14 februari is een zaterdag.', accept: ['Nee.', 'Nee, een zaterdag.', 'Nee, het is een zaterdag.', '14 februari is een zaterdag.', 'Nee, 14 februari is een zaterdag'] },
        { nl: 'Waar is de kalender?', answer: 'De kalender is in de keuken.', accept: ['In de keuken.', 'Hij is in de keuken.', 'De kalender is in de keuken', 'De nieuwe kalender is in de keuken.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: a time cue such as in maart or in de avond (start the sentence with it and put the verb second, before the subject), meervoud (put the noun and the verb in the plural), vraag (turn it into a yes/no question), niet (make it negative with niet).',
      items: [
        { nl: 'Ik koop een fiets.', task: 'in maart', answer: 'In maart koop ik een fiets.' },
        { nl: 'Bram leest een boek.', task: 'in de avond', answer: 'In de avond leest Bram een boek.' },
        { nl: 'Wij gaan naar Spanje.', task: 'in juli', answer: 'In juli gaan wij naar Spanje.' },
        { nl: 'De avond is koud.', task: 'meervoud', answer: 'De avonden zijn koud.' },
        { nl: 'Lotte heeft een nieuwe kalender.', task: 'vraag', answer: 'Heeft Lotte een nieuwe kalender?' },
        { nl: 'In juli werkt Ines.', task: 'niet', answer: 'In juli werkt Ines niet.' },
      ],
    },
  ],
};
