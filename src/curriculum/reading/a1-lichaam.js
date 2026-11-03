// Lesson 25 · A1 · a1-lichaam — Waar heb jij pijn?
// Reading part: two text messages between Bram and Lotte on the day Bram sees the doctor, and the label on his medicine from the pharmacy in Leuven. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Bram heeft pijn',
    instruction: 'Exam style, A1: a text message from Bram to Lotte, her reply, and then the label the pharmacy in Leuven puts on his medicine. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch where the pain is and what is not allowed. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Lotte, ik ben nu in de stad. Ik heb pijn in mijn rug en in mijn hoofd. Ik heb ook pijn in mijn keel. Ik ga naar de dokter en dan naar de apotheek. Ik kom morgen niet naar Brussel. Bram', en: 'Lotte, I am in town now. I have pain in my back and in my head. I also have a sore throat. I am going to the doctor and then to the pharmacy. I am not coming to Brussels tomorrow. Bram' },
      { nl: 'Bram! Heb jij veel pijn? Kan jij lopen? De dokter in onze straat is heel goed. Ik koop brood en kaas, en ik kook. Wil jij thee? Max en ik wachten thuis. Lotte', en: 'Bram! Are you in a lot of pain? Can you walk? The doctor in our street is very good. I am buying bread and cheese, and I will cook. Do you want tea? Max and I are waiting at home. Lotte' },
      { nl: 'Apotheek, Leuven. Medicijn. Twee lepels, in een glas water. Niet met bier en niet met wijn. Jij mag niet rijden met dit medicijn. Een kind mag dit medicijn niet drinken.', en: 'Pharmacy, Leuven. Medicine. Two spoonfuls, in a glass of water. Not with beer and not with wine. You may not drive with this medicine. A child may not drink this medicine.' },
    ],
    items: [
      { paragraph: 0, nl: 'Heeft Bram pijn in zijn buik?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 0, nl: 'Komt Bram morgen naar Brussel?', answer: 'Nee, Bram komt morgen niet naar Brussel.', accept: ['Nee.', 'Nee', 'Nee, hij komt morgen niet naar Brussel.', 'Nee, hij komt niet naar Brussel.', 'Bram komt morgen niet naar Brussel.', 'Nee, morgen komt hij niet naar Brussel.', 'Nee, morgen komt Bram niet naar Brussel.'] },
      { paragraph: 1, nl: 'Wat koopt Lotte?', choices: ['brood en kaas', 'thee en melk', 'een medicijn'], answer: 'brood en kaas' },
      { paragraph: 1, nl: 'Wie wacht thuis?', answer: 'Max en Lotte wachten thuis.', accept: ['Max en Lotte.', 'Lotte en Max.', 'Lotte en Max wachten thuis.', 'Max en Lotte wachten thuis', 'Max en ik.', 'Lotte en de hond.'] },
      { paragraph: 2, nl: 'Mag Bram rijden met dit medicijn?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 2, nl: 'Hoeveel lepels?', answer: 'Twee lepels, in een glas water.', accept: ['Twee lepels.', 'Twee.', 'Twee lepels', 'Twee lepels in een glas water.', '2 lepels.', '2'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the messages and the label, or about the lesson, with a full Dutch sentence.',
      items: [
        { nl: 'Heeft Bram pijn in zijn keel?', answer: 'Ja, Bram heeft pijn in zijn keel.', accept: ['Ja.', 'Ja, hij heeft pijn in zijn keel.', 'Bram heeft pijn in zijn keel.', 'Ja, hij heeft ook pijn in zijn keel.'] },
        { nl: 'Heeft Lotte pijn?', answer: 'Nee, Lotte heeft geen pijn.', accept: ['Nee.', 'Nee, zij heeft geen pijn.', 'Nee, ze heeft geen pijn.', 'Lotte heeft geen pijn.', 'Nee, Lotte is gezond.'] },
        { nl: 'Is de dokter in de straat goed?', answer: 'Ja, de dokter is heel goed.', accept: ['Ja.', 'Ja, de dokter is goed.', 'De dokter is heel goed.', 'Ja, hij is heel goed.', 'Ja, zij is heel goed.'] },
        { nl: 'Waar is de apotheek?', answer: 'De apotheek is in de stad.', accept: ['In de stad.', 'In Leuven.', 'De apotheek is in Leuven.', 'De apotheek is in de stad'] },
        { nl: 'Mag een kind dit medicijn drinken?', answer: 'Nee, een kind mag dit medicijn niet drinken.', accept: ['Nee.', 'Nee, een kind mag het niet drinken.', 'Een kind mag dit medicijn niet drinken.', 'Nee, een kind mag niet.'] },
        { nl: 'Mag Bram bier drinken met het medicijn?', answer: 'Nee, hij mag geen bier drinken.', accept: ['Nee.', 'Nee, Bram mag geen bier drinken.', 'Nee, niet met bier.', 'Nee, hij mag niet.', 'Nee, niet met bier en niet met wijn.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: meervoud (put the noun and the verb in the plural), vraag (turn it into a yes/no question), niet (make it negative with niet), geen (negative with geen), zij (change the subject to zij, she).',
      items: [
        { nl: 'Mijn been is moe.', task: 'meervoud', answer: 'Mijn benen zijn moe.' },
        { nl: 'Haar oog is groen.', task: 'meervoud', answer: 'Haar ogen zijn groen.' },
        { nl: 'Bram heeft pijn.', task: 'vraag', answer: 'Heeft Bram pijn?' },
        { nl: 'Ik heb pijn in mijn rug.', task: 'geen', answer: 'Ik heb geen pijn in mijn rug.' },
        { nl: 'Bram mag rijden.', task: 'niet', answer: 'Bram mag niet rijden.' },
        { nl: 'Ik ga naar de dokter.', task: 'zij', answer: 'Zij gaat naar de dokter.' },
      ],
    },
  ],
};
