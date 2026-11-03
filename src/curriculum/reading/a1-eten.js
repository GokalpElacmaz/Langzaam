// Lesson 14 · A1 · practice · a1-eten — Wat kopen en eten we?
// Reading part: a note and shopping list Emma writes for Lotte, who is visiting her in the Netherlands. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Ik koop kip en rijst',
    instruction: 'Exam style, A1: Lotte is visiting Emma in the Netherlands. Emma leaves her a note with her shopping list: what she buys, what she cooks, and what she drinks. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the words geen, nooit and altijd. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Lotte, jij bent in Nederland en ik ben blij! Ik kook. Ik koop kip, rijst en een rode tomaat. Ik koop geen vis: jij eet nooit vis.', en: 'Lotte, you are in the Netherlands and I am happy! I am cooking. I am buying chicken, rice and a red tomato. I am not buying fish: you never eat fish.' },
      { nl: 'Brood. Boter. Kaas. Melk. Sap. Een ei. Een banaan en een peer. Suiker en zout. Geen aardappel: ik kook rijst en pasta.', en: 'Bread. Butter. Cheese. Milk. Juice. An egg. A banana and a pear. Sugar and salt. No potato: I am cooking rice and pasta.' },
      { nl: 'Drink jij wijn of bier? Ik drink graag wijn, maar ik drink nooit bier. Bram drinkt altijd koffie! Ik heb thee en water. Emma', en: 'Do you drink wine or beer? I like drinking wine, but I never drink beer. Bram always drinks coffee! I have tea and water. Emma' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat koopt Emma niet?', choices: ['vis', 'kip', 'rijst'], answer: 'vis' },
      { paragraph: 0, nl: 'Eet Lotte vis?', answer: 'Nee, Lotte eet nooit vis.', accept: ['Nee.', 'Nee', 'Lotte eet nooit vis.', 'Nee, zij eet nooit vis.', 'Nee, zij eet geen vis.', 'Nee, Lotte eet geen vis.', 'Zij eet nooit vis.'] },
      { paragraph: 1, nl: 'Koopt Emma melk?', choices: ['Ja', 'Nee'], answer: 'Ja' },
      { paragraph: 1, nl: 'Koopt Emma een appel of een peer?', answer: 'Emma koopt een peer.', accept: ['Een peer.', 'Een peer', 'Zij koopt een peer.', 'Emma koopt een peer'] },
      { paragraph: 2, nl: 'Wat drinkt Emma graag?', choices: ['wijn', 'bier', 'koffie'], answer: 'wijn' },
      { paragraph: 2, nl: 'Drinkt Emma bier?', answer: 'Nee, Emma drinkt nooit bier.', accept: ['Nee.', 'Nee', 'Emma drinkt nooit bier.', 'Nee, zij drinkt nooit bier.', 'Nee, zij drinkt geen bier.', 'Zij drinkt nooit bier.', 'Nee, Emma drinkt geen bier.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the note and the shopping list with a full Dutch sentence.',
      items: [
        { nl: 'Wat kookt Emma?', answer: 'Emma kookt kip en rijst.', accept: ['Kip en rijst.', 'Zij kookt kip en rijst.', 'Kip, rijst en een tomaat.', 'Emma kookt kip, rijst en een tomaat.', 'Emma kookt kip.', 'Kip.', 'Emma kookt rijst en pasta.', 'Rijst en pasta.'] },
        { nl: 'Koopt Emma een ei?', answer: 'Ja, Emma koopt een ei.', accept: ['Ja.', 'Emma koopt een ei.', 'Ja, zij koopt een ei.', 'Zij koopt een ei.'] },
        { nl: 'Is de tomaat groen?', answer: 'Nee, de tomaat is rood.', accept: ['Nee.', 'De tomaat is rood.', 'Nee, hij is rood.', 'Nee, de tomaat is niet groen.'] },
        { nl: 'Drinkt Bram koffie?', answer: 'Ja, Bram drinkt altijd koffie.', accept: ['Ja.', 'Bram drinkt koffie.', 'Ja, Bram drinkt koffie.', 'Ja, hij drinkt altijd koffie.', 'Hij drinkt altijd koffie.', 'Ja, hij drinkt koffie.'] },
        { nl: 'Heeft Emma thee?', answer: 'Ja, Emma heeft thee.', accept: ['Ja.', 'Emma heeft thee.', 'Ja, zij heeft thee.', 'Ja, zij heeft thee en water.', 'Zij heeft thee.', 'Ja, Emma heeft thee en water.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: geen or niet (make it negative with geen or niet), vraag (turn it into a yes/no question), wij or hij (change the subject and adapt the verb), nooit (replace altijd with nooit).',
      items: [
        { nl: 'Ik koop vlees.', task: 'geen', answer: 'Ik koop geen vlees.' },
        { nl: 'Emma kookt pasta.', task: 'vraag', answer: 'Kookt Emma pasta?' },
        { nl: 'Ik drink melk.', task: 'wij', answer: 'Wij drinken melk.' },
        { nl: 'Ik eet altijd een banaan.', task: 'nooit', answer: 'Ik eet nooit een banaan.' },
        { nl: 'Ik koop een sinaasappel.', task: 'hij', answer: 'Hij koopt een sinaasappel.' },
        { nl: 'Bram eet graag vis.', task: 'niet', answer: 'Bram eet niet graag vis.' },
      ],
    },
  ],
};
