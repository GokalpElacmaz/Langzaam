// Lesson 17 · A1 · practice · a1-doen — Vandaag tekenen en wandelen we
// Reading part: a short letter from Emma in the Netherlands to Lotte about her day. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Emma schrijft een brief',
    instruction: 'Exam style, A1: Emma, still in the Netherlands, writes Lotte a short letter about her day off. Read it and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch what Emma does, and where each thing is. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Lotte, ik schrijf een brief met een blauwe pen. Ik ben in Nederland, in een kleine stad. Vandaag werk ik niet: ik wandel in het park en ik fiets naar de winkel.', en: 'Lotte, I am writing a letter with a blue pen. I am in the Netherlands, in a small town. Today I am not working: I go for a walk in the park and I cycle to the shop.' },
      { nl: 'Thuis luister ik naar de radio en ik kijk naar de televisie. Ik lees de krant en ik drink een glas water. De fles is leeg!', en: 'At home I listen to the radio and I watch television. I read the newspaper and I drink a glass of water. The bottle is empty!' },
      { nl: 'Ik teken ook: ik teken mijn huis met een potlood. Ik zoek mijn bril! Waar is hij? Hij is niet op de tafel en niet in mijn tas. Ik open de kast: hier is hij.', en: 'I draw too: I draw my house with a pencil. I am looking for my glasses! Where are they? They are not on the table and not in my bag. I open the cupboard: here they are.' },
      { nl: 'Kom jij morgen naar Nederland? Jij pakt de trein en ik wacht op het station. Dan wandelen wij met Max? Nee, Max is in Leuven. Emma', en: 'Are you coming to the Netherlands tomorrow? You take the train and I wait at the station. Then we go for a walk with Max? No, Max is in Leuven. Emma' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief', 'een boek', 'een krant'], answer: 'een brief' },
      { paragraph: 0, nl: 'Waar wandelt Emma?', answer: 'Emma wandelt in het park.', accept: ['In het park.', 'In het park', 'Zij wandelt in het park.', 'Emma wandelt in het park'] },
      { paragraph: 1, nl: 'Is de fles vol?', choices: ['Ja', 'Nee'], answer: 'Nee' },
      { paragraph: 1, nl: 'Wat leest Emma?', answer: 'Emma leest de krant.', accept: ['De krant.', 'De krant', 'Zij leest de krant.', 'Emma leest de krant'] },
      { paragraph: 2, nl: 'Waar is de bril?', choices: ['in de kast', 'op de tafel', 'in de tas'], answer: 'in de kast' },
      { paragraph: 3, nl: 'Komt Max ook naar Nederland?', answer: 'Nee, Max is in Leuven.', accept: ['Nee.', 'Nee', 'Max is in Leuven.', 'Nee, hij is in Leuven.', 'Nee, Max komt niet.', 'Hij is in Leuven.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the letter with a full Dutch sentence.',
      items: [
        { nl: 'Werkt Emma vandaag?', answer: 'Nee, Emma werkt vandaag niet.', accept: ['Nee.', 'Emma werkt niet.', 'Nee, zij werkt niet.', 'Nee, zij werkt vandaag niet.', 'Nee, Emma werkt niet.', 'Zij werkt vandaag niet.'] },
        { nl: 'Gaat Emma met de fiets naar de winkel?', answer: 'Ja, Emma fietst naar de winkel.', accept: ['Ja.', 'Emma fietst naar de winkel.', 'Ja, zij fietst naar de winkel.', 'Ja, zij gaat met de fiets.', 'Ja, zij gaat met de fiets naar de winkel.', 'Zij fietst naar de winkel.'] },
        { nl: 'Luistert Emma naar muziek?', answer: 'Nee, Emma luistert naar de radio.', accept: ['Nee.', 'Emma luistert naar de radio.', 'Nee, zij luistert naar de radio.', 'Zij luistert naar de radio.', 'Nee, naar de radio.'] },
        { nl: 'Wat tekent Emma?', answer: 'Emma tekent het huis.', accept: ['Het huis.', 'Een huis.', 'Zij tekent het huis.', 'Zij tekent een huis.', 'Emma tekent een huis.', 'Zij tekent een huis met een potlood.', 'Emma tekent het huis met een potlood.'] },
        { nl: 'Wacht Emma op het station?', answer: 'Ja, Emma wacht op het station.', accept: ['Ja.', 'Emma wacht op het station.', 'Ja, zij wacht op het station.', 'Zij wacht op het station.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: wij or hij (change the subject and adapt the verb), vraag (turn it into a yes/no question), niet or geen (make it negative with niet or geen), morgen (start the sentence with morgen and put the verb second).',
      items: [
        { nl: 'Ik luister naar de radio.', task: 'wij', answer: 'Wij luisteren naar de radio.' },
        { nl: 'Emma fietst naar de stad.', task: 'vraag', answer: 'Fietst Emma naar de stad?' },
        { nl: 'Ik kijk naar de televisie.', task: 'niet', answer: 'Ik kijk niet naar de televisie.' },
        { nl: 'Ik teken een boom.', task: 'hij', answer: 'Hij tekent een boom.' },
        { nl: 'Ik haal de krant.', task: 'morgen', answer: 'Morgen haal ik de krant.', accept: ['Ik haal morgen de krant.'] },
        { nl: 'Ik heb een pen.', task: 'geen', answer: 'Ik heb geen pen.' },
      ],
    },
  ],
};
