// Lesson 11 · A1 · practice · a1-kleding — Mijn kleding en mijn tas
// Reading part: a note Lotte leaves for Bram about her backpack, her umbrella and her scarf, at home in Leuven.
export default {
  reading: {
    type: 'reading', title: 'Waar is mijn paraplu?',
    instruction: 'Exam style, A1: Lotte is working at home in Leuven and leaves a note for Bram, who has gone to Brussels: what is in her backpack, where her key is, and what he has taken with him. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch where each thing is. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Bram, ik werk thuis. Jij bent in Brussel. Mijn rugzak is in de slaapkamer, op het bed. In mijn rugzak: mijn bril, mijn portemonnee en een boek. Mijn sleutel is in mijn jas.', en: 'Bram, I am working at home. You are in Brussels. My backpack is in the bedroom, on the bed. In my backpack: my glasses, my wallet and a book. My key is in my coat.' },
      { nl: 'Jij hebt mijn paraplu! Hij is groot en oud, maar hij is mooi. Heb jij mijn sjaal ook? Mijn sjaal is nieuw!', en: 'You have my umbrella! It is big and old, but it is beautiful. Do you have my scarf too? My scarf is new!' },
      { nl: 'Het kind is hier. Het heeft een nieuwe pet en een kleine rugzak. Het speelt in de tuin. Max heeft een schoen! De schoen is niet nieuw. Lotte', en: 'The child is here. It has a new cap and a small backpack. It is playing in the garden. Max has a shoe! The shoe is not new. Lotte' },
    ],
    items: [
      { paragraph: 0, nl: 'Waar is de rugzak?', choices: ['op het bed', 'in de keuken', 'in de tuin'], answer: 'op het bed' },
      { paragraph: 0, nl: 'Waar is de sleutel?', answer: 'De sleutel is in de jas.', accept: ['In de jas.', 'In mijn jas.', 'In de jas', 'Hij is in de jas.', 'De sleutel is in mijn jas.', 'Hij is in mijn jas.'] },
      { paragraph: 1, nl: 'Is de paraplu nieuw?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 1, nl: 'Is de sjaal oud?', answer: 'Nee, de sjaal is nieuw.', accept: ['Nee.', 'Nee', 'De sjaal is nieuw.', 'Nee, de sjaal is niet oud.', 'Nee, hij is nieuw.'] },
      { paragraph: 2, nl: 'Wat heeft Max?', choices: ['een schoen', 'een pet', 'een rugzak'], answer: 'een schoen' },
      { paragraph: 2, nl: 'Waar speelt het kind?', answer: 'Het kind speelt in de tuin.', accept: ['In de tuin.', 'In de tuin', 'Het speelt in de tuin.', 'Het kind speelt in de tuin'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the note with a full Dutch sentence.',
      items: [
        { nl: 'Werkt Lotte thuis?', answer: 'Ja, Lotte werkt thuis.', accept: ['Ja.', 'Lotte werkt thuis.', 'Ja, zij werkt thuis.', 'Zij werkt thuis.'] },
        { nl: 'Heeft Lotte een bril?', answer: 'Ja, Lotte heeft een bril.', accept: ['Ja.', 'Lotte heeft een bril.', 'Ja, zij heeft een bril.', 'Zij heeft een bril.', 'Ja, de bril is in de rugzak.'] },
        { nl: 'Is de paraplu klein?', answer: 'Nee, de paraplu is groot.', accept: ['Nee.', 'De paraplu is groot.', 'Nee, hij is groot.', 'Nee, de paraplu is niet klein.', 'Nee, de paraplu is groot en oud.'] },
        { nl: 'Heeft het kind een hoed?', answer: 'Nee, het kind heeft een pet.', accept: ['Nee.', 'Het kind heeft een pet.', 'Nee, het heeft een pet.', 'Nee, het kind heeft geen hoed.', 'Nee, het kind heeft een nieuwe pet.'] },
        { nl: 'Is de schoen nieuw?', answer: 'Nee, de schoen is niet nieuw.', accept: ['Nee.', 'De schoen is niet nieuw.', 'Nee, hij is niet nieuw.', 'Nee, de schoen is oud.', 'Nee, hij is oud.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: geen (make it negative with geen), niet (negative with niet), vraag (turn it into a yes/no question), wij or hij (change the subject to wij or hij and adapt the verb).',
      items: [
        { nl: 'Ik heb een horloge.', task: 'geen', answer: 'Ik heb geen horloge.' },
        { nl: 'Lotte heeft een nieuwe jurk.', task: 'vraag', answer: 'Heeft Lotte een nieuwe jurk?' },
        { nl: 'Ik heb een rugzak.', task: 'wij', answer: 'Wij hebben een rugzak.' },
        { nl: 'Mijn broek is nieuw.', task: 'niet', answer: 'Mijn broek is niet nieuw.' },
        { nl: 'Ik heb een bril en een hoed.', task: 'hij', answer: 'Hij heeft een bril en een hoed.' },
        { nl: 'Dit is een sok.', task: 'geen', answer: 'Dit is geen sok.' },
      ],
    },
  ],
};
