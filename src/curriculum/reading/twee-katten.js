// Lesson 19 · A1 · twee-katten — Twee katten, vier stoelen
// Reading part: a card from Sofie, Bram’s sister, describing her new house in the Netherlands — rooms, chairs, cats, counted. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Drie kamers en twee katten',
    instruction: 'Exam style, A1: Sofie, Bram’s sister, now lives in the Netherlands and describes her house to Bram on a card — how many rooms, windows, chairs, cats and apples there are. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Count carefully. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Bram, ik woon nu in Nederland, in een klein huis in een grote stad. Het huis heeft drie kamers en een keuken. Er is ook een kleine tuin met één boom.', en: 'Bram, I now live in the Netherlands, in a small house in a big city. The house has three rooms and a kitchen. There is also a small garden with one tree.' },
      { nl: 'In de keuken is een tafel met vier stoelen. Er zijn twee ramen en één deur. Wij zijn met twee, maar wij hebben veel stoelen!', en: 'In the kitchen there is a table with four chairs. There are two windows and one door. There are two of us, but we have a lot of chairs!' },
      { nl: 'Ik heb twee katten en geen hond. De katten zijn oud; ze slapen veel. Hoeveel katten heeft Lotte? Eén, Mimi! En jij hebt Max.', en: 'I have two cats and no dog. The cats are old; they sleep a lot. How many cats does Lotte have? One, Mimi! And you have Max.' },
      { nl: 'Er zijn veel boeken in de grote kamer: ik lees graag. Op de tafel zijn vijf appels. Kom jij morgen met de trein? Dan drinken wij koffie. Sofie', en: 'There are a lot of books in the big room: I like reading. On the table there are five apples. Are you coming by train tomorrow? Then we will drink coffee. Sofie' },
    ],
    items: [
      { paragraph: 0, nl: 'Hoeveel kamers heeft het huis?', choices: ['drie', 'twee', 'vier'], answer: 'drie' },
      { paragraph: 0, nl: 'Is de tuin groot?', answer: 'Nee, de tuin is klein.', accept: ['Nee.', 'Nee', 'De tuin is klein.', 'Nee, hij is klein.', 'Nee, de tuin is niet groot.', 'Nee, de tuin is klein, met één boom.'] },
      { paragraph: 1, nl: 'Zijn er vier ramen in de keuken?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 1, nl: 'Hoeveel stoelen zijn er in de keuken?', answer: 'Er zijn vier stoelen.', accept: ['Vier.', 'Vier', 'Vier stoelen.', 'Er zijn vier stoelen in de keuken.', 'In de keuken zijn vier stoelen.', 'Er zijn vier stoelen'] },
      { paragraph: 2, nl: 'Hoeveel katten heeft Sofie?', choices: ['twee', 'één', 'drie'], answer: 'twee' },
      { paragraph: 3, nl: 'Hoeveel appels zijn er op de tafel?', answer: 'Er zijn vijf appels.', accept: ['Vijf.', 'Vijf', 'Vijf appels.', 'Er zijn vijf appels op de tafel.', 'Op de tafel zijn vijf appels.', 'Er zijn vijf appels'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Sofie’s card and about Lotte with a full Dutch sentence.',
      items: [
        { nl: 'Heeft Sofie een hond?', answer: 'Nee, Sofie heeft geen hond.', accept: ['Nee.', 'Sofie heeft geen hond.', 'Nee, zij heeft geen hond.', 'Zij heeft geen hond.', 'Nee, zij heeft twee katten.'] },
        { nl: 'Hoeveel bomen zijn er in de tuin?', answer: 'Er is één boom.', accept: ['Één.', 'Één boom.', 'Een boom.', 'Er is één boom in de tuin.', 'In de tuin is één boom.', 'Er is een boom.'] },
        { nl: 'Slapen de katten veel?', answer: 'Ja, de katten slapen veel.', accept: ['Ja.', 'De katten slapen veel.', 'Ja, ze slapen veel.', 'Ze slapen veel.'] },
        { nl: 'Hoeveel katten heeft Lotte?', answer: 'Lotte heeft één kat.', accept: ['Één.', 'Één kat.', 'Een kat.', 'Zij heeft één kat.', 'Lotte heeft één kat, Mimi.', 'Één, Mimi.'] },
        { nl: 'Heeft Sofie veel boeken?', answer: 'Ja, Sofie heeft veel boeken.', accept: ['Ja.', 'Sofie heeft veel boeken.', 'Ja, zij heeft veel boeken.', 'Zij heeft veel boeken.', 'Ja, er zijn veel boeken.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: a number or veel (use that number or veel and put the noun in the plural), vraag (turn it into a yes/no question), geen (make it negative with geen), wij (change the subject to wij and adapt the verb).',
      items: [
        { nl: 'Ik heb een kat.', task: 'twee', answer: 'Ik heb twee katten.' },
        { nl: 'Er is een stoel.', task: 'vier', answer: 'Er zijn vier stoelen.' },
        { nl: 'Ik heb een boek.', task: 'veel', answer: 'Ik heb veel boeken.' },
        { nl: 'Er zijn drie kamers.', task: 'vraag', answer: 'Zijn er drie kamers?' },
        { nl: 'Ik heb een hond.', task: 'geen', answer: 'Ik heb geen hond.' },
        { nl: 'Ik heb twee katten.', task: 'wij', answer: 'Wij hebben twee katten.' },
      ],
    },
  ],
};
