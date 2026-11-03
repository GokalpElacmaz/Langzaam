// Lesson 37 · A1 · a1-beschrijven — Een lange straat en een smalle brug
// Reading part: a short e-mail from Tom in Antwerpen describing his house and street. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Mijn nieuwe huis',
    instruction: 'Exam style, A1: a short e-mail from Tom, Lotte’s brother, who lives in Antwerpen. He describes his house, his street and his way to work. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the adjectives: what is big, narrow, quiet or busy? Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Hallo Lotte! Ik woon nu in Antwerpen. Mijn nieuwe huis is oud, maar mooi. De straat is lang en druk: er is veel verkeer. De brug naast mijn huis is smal.', en: 'Hello Lotte! I live in Antwerp now. My new house is old, but beautiful. The street is long and busy: there is a lot of traffic. The bridge next to my house is narrow.' },
      { nl: 'Het huis heeft drie kamers. De woonkamer is groot en hoog. De keuken is klein en de trap is smal. Mijn slaapkamer is stil: ik slaap goed. De tuin is klein, maar er is een hoge boom.', en: 'The house has three rooms. The living room is big and high. The kitchen is small and the staircase is narrow. My bedroom is quiet: I sleep well. The garden is small, but there is a tall tree.' },
      { nl: 'Ik werk in het ziekenhuis. Het ziekenhuis is dichtbij: ik loop snel, tien minuten. De bus is langzaam en vol. Kom jij zaterdag? De trein is snel en niet duur. Dag! Tom', en: 'I work in the hospital. The hospital is nearby: I walk fast, ten minutes. The bus is slow and full. Are you coming on Saturday? The train is fast and not expensive. Bye! Tom' },
    ],
    items: [
      { paragraph: 0, nl: 'Wie schrijft de brief?', choices: ['Tom', 'Lotte', 'Bram'], answer: 'Tom' },
      { paragraph: 0, nl: 'Is de straat stil?', answer: 'Nee, de straat is druk.', accept: ['Nee.', 'Nee, de straat is niet stil.', 'De straat is druk.', 'Nee, de straat is lang en druk.', 'Nee, de straat is druk', 'Nee, de straat is niet stil, de straat is druk.'] },
      { paragraph: 1, nl: 'Wat is smal?', choices: ['de trap', 'de woonkamer', 'de tuin'], answer: 'de trap' },
      { paragraph: 1, nl: 'Is de boom laag?', answer: 'Nee, de boom is hoog.', accept: ['Nee.', 'De boom is hoog.', 'Nee, de boom is niet laag.', 'Nee, de boom is hoog', 'Nee, het is een hoge boom.'] },
      { paragraph: 2, nl: 'De bus is snel.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Waar werkt Tom?', answer: 'Tom werkt in het ziekenhuis.', accept: ['In het ziekenhuis.', 'Hij werkt in het ziekenhuis.', 'In het ziekenhuis', 'Tom werkt in het ziekenhuis in Antwerpen.', 'Tom werkt in een ziekenhuis.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Bram and Lotte’s Saturday in town with a full Dutch sentence.',
      items: [
        { nl: 'Is het druk in de stad?', answer: 'Ja, het is druk in de stad.', accept: ['Ja.', 'Het is druk in de stad.', 'Ja, het is druk.', 'Ja, het is druk in de stad'] },
        { nl: 'Loopt Bram langzaam?', answer: 'Nee, Bram loopt snel.', accept: ['Nee.', 'Bram loopt snel.', 'Nee, hij loopt snel.', 'Hij loopt snel.', 'Nee, Bram loopt niet langzaam.'] },
        { nl: 'Is de koffer zwaar?', answer: 'Ja, de koffer is zwaar.', accept: ['Ja.', 'De koffer is zwaar.', 'Ja, haar koffer is zwaar.', 'Ja, de koffer is zwaar'] },
        { nl: 'Is de brug breed?', answer: 'Nee, de brug is smal.', accept: ['Nee.', 'De brug is smal.', 'Nee, de brug is niet breed.', 'Nee, de brug is smal'] },
        { nl: 'Is het examen makkelijk?', answer: 'Nee, het examen is moeilijk.', accept: ['Nee.', 'Het examen is moeilijk.', 'Nee, het examen is niet makkelijk.', 'Nee, het is moeilijk.'] },
        { nl: 'Is het kind bang voor de hond?', answer: 'Nee, het kind is niet bang voor de hond.', accept: ['Nee.', 'Het kind is niet bang.', 'Nee, het kind is niet bang.', 'Nee, het is niet bang voor de hond.', 'Het kind is niet bang voor de hond.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: vraag (turn it into a yes/no question), niet (negative with niet), geen (negative with geen), wij (change the subject to wij), meervoud (put the subject in the plural and change the verb), dit is een (say the same with “Dit is een …” and the adjective before the noun — remember the -e).',
      items: [
        { nl: 'De straat is lang.', task: 'dit is een', answer: 'Dit is een lange straat.' },
        { nl: 'Het boek is dik.', task: 'dit is een', answer: 'Dit is een dik boek.' },
        { nl: 'Dit is een smalle brug.', task: 'geen', answer: 'Dit is geen smalle brug.' },
        { nl: 'Ik loop snel.', task: 'wij', answer: 'Wij lopen snel.' },
        { nl: 'De oefening is makkelijk.', task: 'meervoud', answer: 'De oefeningen zijn makkelijk.' },
        { nl: 'De stoel is zwaar.', task: 'vraag', answer: 'Is de stoel zwaar?' },
        { nl: 'De kamer is stil.', task: 'niet', answer: 'De kamer is niet stil.' },
      ],
    },
  ],
};
