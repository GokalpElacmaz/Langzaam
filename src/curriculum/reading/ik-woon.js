// Lesson 7 · A1 · ik-woon — Waar woon jij?
// Reading part: a note Lotte leaves on the kitchen table for Bram, in Leuven.
export default {
  reading: {
    type: 'reading', title: 'Bram, ik ben in de tuin',
    instruction: 'Exam style, A1: Lotte has left a note on the kitchen table for Bram, who is coming home from Brussels. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch where each person is and what each one does. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Bram, ik ben niet thuis. Ik ben in de tuin. Ik zit op de bank en ik leer. Ik ben niet moe!', en: 'Bram, I am not at home. I am in the garden. I am sitting on the bench and I am studying. I am not tired!' },
      { nl: 'Het kind speelt in de straat. Het is blij. De man zit op de bank. Hij wacht op het kind en hij praat. De straat is mooi.', en: 'The child is playing in the street. It is happy. The man is sitting on the bench. He is waiting for the child and he talks. The street is beautiful.' },
      { nl: 'Jij werkt in Brussel en jij bent moe, Bram. Ik kook niet: jij kookt! Ik leer. Lotte', en: 'You work in Brussels and you are tired, Bram. I am not cooking: you cook! I am studying. Lotte' },
    ],
    items: [
      { paragraph: 0, nl: 'Waar is Lotte?', choices: ['in de tuin', 'in de keuken', 'in Brussel'], answer: 'in de tuin' },
      { paragraph: 0, nl: 'Is Lotte moe?', answer: 'Nee, Lotte is niet moe.', accept: ['Nee.', 'Nee', 'Lotte is niet moe.', 'Nee, zij is niet moe.', 'Zij is niet moe.'] },
      { paragraph: 1, nl: 'Waar speelt het kind?', choices: ['in de straat', 'in de tuin', 'in het huis'], answer: 'in de straat' },
      { paragraph: 1, nl: 'Waar zit de man?', answer: 'De man zit op de bank.', accept: ['Op de bank.', 'Op de bank', 'Hij zit op de bank.', 'Op de bank in de straat.', 'De man zit op de bank in de straat.'] },
      { paragraph: 2, nl: 'Kookt Lotte?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 2, nl: 'Waar werkt Bram?', answer: 'Bram werkt in Brussel.', accept: ['In Brussel.', 'In Brussel', 'Hij werkt in Brussel.', 'Bram werkt in Brussel'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the note and about Bram and Lotte with a full Dutch sentence.',
      items: [
        { nl: 'Waar woont Lotte?', answer: 'Lotte woont in Leuven.', accept: ['In Leuven.', 'Zij woont in Leuven.', 'Lotte woont in Leuven', 'In Leuven'] },
        { nl: 'Waar leert Lotte?', answer: 'Lotte leert in de tuin.', accept: ['In de tuin.', 'Zij leert in de tuin.', 'Op de bank in de tuin.', 'Lotte leert in de tuin, op de bank.', 'Zij leert op de bank in de tuin.'] },
        { nl: 'Is het kind blij?', answer: 'Ja, het kind is blij.', accept: ['Ja.', 'Het kind is blij.', 'Ja, het is blij.'] },
        { nl: 'Wacht de man op Bram?', answer: 'Nee, hij wacht op het kind.', accept: ['Nee.', 'Nee, de man wacht op het kind.', 'De man wacht op het kind.', 'Hij wacht op het kind.', 'Nee, hij wacht niet op Bram.'] },
        { nl: 'Werkt Bram thuis?', answer: 'Nee, Bram werkt in Brussel.', accept: ['Nee.', 'Bram werkt in Brussel.', 'Nee, hij werkt in Brussel.', 'Nee, Bram werkt niet thuis.', 'Hij werkt in Brussel.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: niet (make it negative with niet), geen (negative with geen), vraag (turn it into a yes/no question), wij or hij (change the subject to wij or hij and adapt the verb).',
      items: [
        { nl: 'Ik woon in Leuven.', task: 'wij', answer: 'Wij wonen in Leuven.' },
        { nl: 'Lotte werkt thuis.', task: 'vraag', answer: 'Werkt Lotte thuis?' },
        { nl: 'Ik kook.', task: 'niet', answer: 'Ik kook niet.' },
        { nl: 'Ik slaap in de slaapkamer.', task: 'hij', answer: 'Hij slaapt in de slaapkamer.' },
        { nl: 'Dit is een keuken.', task: 'geen', answer: 'Dit is geen keuken.' },
        { nl: 'Jullie praten.', task: 'vraag', answer: 'Praten jullie?' },
      ],
    },
  ],
};
