// Lesson 54 · A2 · toen — Toen ik klein was
// Reading part: a short news item from the coast about the ice-cream shop of Bram’s childhood, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'De winkel op het strand sluit',
    instruction: 'Exam style, A2: a short news item in the paper about a small ice-cream shop on the beach at Ostend, and what Bram says when he reads it. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the past tense (was, kwamen, maakten) and the words toen, vroeger and geleden.',
    paragraphs: [
      { nl: 'Oostende. De kleine winkel op het strand sluit in september. In de winkel kopen kinderen al vijftig jaar ijsjes. De vrouw in de winkel is nu zeventig jaar en wil niet meer werken. Haar kinderen wonen in Brussel en willen de winkel niet.', en: 'Ostend. The small shop on the beach is closing in September. Children have been buying ice creams in the shop for fifty years. The woman in the shop is now seventy and does not want to work any more. Her children live in Brussels and do not want the shop.' },
      { nl: 'Vijftig jaar geleden was het strand heel stil. Er waren geen hotels en er was geen café. De vrouw en haar man maakten elke dag ijs in de kleine keuken achter de winkel. Een ijsje was toen goedkoop. Kinderen kwamen elke middag om vier uur. Ze speelden in het zand, maakten zandkastelen en zwommen in de zee, en dan kochten ze een ijsje.', en: 'Fifty years ago the beach was very quiet. There were no hotels and there was no café. The woman and her husband made ice cream every day in the small kitchen behind the shop. An ice cream was cheap then. Children came every afternoon at four o’clock. They played in the sand, made sandcastles and swam in the sea, and then they bought an ice cream.' },
      { nl: 'Later kwamen de hotels en de toeristen. In de zomer was het strand druk, en de winkel was elke dag open. De kinderen van vroeger zijn nu vaders en moeders. In de vakantie komen ze met hun kinderen naar het strand en kopen ze weer een ijsje. “Het is het beste ijs aan zee,” zegt een man uit Gent. “Toen ik klein was, kwam ik hier elke zomer met mijn oma en opa.”', en: 'Later the hotels and the tourists came. In summer the beach was busy, and the shop was open every day. The children of those days are now fathers and mothers. In the holidays they come to the beach with their children and buy an ice cream again. “It is the best ice cream at the seaside,” says a man from Ghent. “When I was small, I came here every summer with my grandma and grandpa.”' },
      { nl: 'De vrouw heeft nog veel oude foto’s. In september is er een klein feest op het strand, met muziek. De oude foto’s staan dan in de winkel. Op zondag 28 september sluit de winkel om zes uur ’s avonds.', en: 'The woman still has many old photos. In September there is a small party on the beach, with music. The old photos will then be on show in the shop. On Sunday 28 September the shop closes at six in the evening.' },
      { nl: 'Bram leest de krant en zegt: “Dat is de winkel! Opa kocht er altijd ijsjes, toen ik klein was. Gaan wij in september samen naar Oostende?”', en: 'Bram reads the paper and says: “That is the shop! Grandpa always bought ice creams there when I was small. Shall we go to Ostend together in September?”' },
    ],
    items: [
      { paragraph: 0, nl: 'Waar lees je dit?', choices: ['in de krant', 'in een brief van de dokter', 'op een kaart voor een verjaardag'], answer: 'in de krant' },
      { paragraph: 0, nl: 'Wat wil de vrouw in de winkel?', choices: ['niet meer werken', 'een nieuwe winkel kopen', 'in Brussel wonen'], answer: 'niet meer werken' },
      { paragraph: 1, nl: 'Vijftig jaar geleden waren er veel hotels op het strand.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Hoe laat kwamen de kinderen naar de winkel?', answer: 'Ze kwamen elke middag om vier uur.', accept: ['Om vier uur.', 'Om 4 uur.', 'Elke middag om vier uur.', 'Zij kwamen om vier uur.', 'Ze kwamen om vier uur.', 'De kinderen kwamen om vier uur.', 'Vier uur.'] },
      { paragraph: 2, nl: 'Wat deed de man uit Gent, toen hij klein was?', answer: 'Hij kwam elke zomer met zijn oma en opa naar het strand.', accept: ['Hij kwam elke zomer met zijn oma en opa.', 'Hij kwam hier elke zomer met zijn oma en opa.', 'Hij kwam elke zomer naar Oostende met zijn oma en opa.', 'Hij ging elke zomer met oma en opa naar het strand.', 'Hij kwam elke zomer met oma en opa.', 'Hij ging elke zomer met zijn oma en opa naar Oostende.'] },
      { paragraph: 3, nl: 'Wanneer sluit de winkel?', answer: 'De winkel sluit op zondag 28 september om zes uur ’s avonds.', accept: ['Op zondag 28 september.', 'Op 28 september.', 'Op zondag 28 september om zes uur.', 'Op zondag 28 september om zes uur ’s avonds.', 'In september.', 'Zondag 28 september om zes uur.', 'De winkel sluit op 28 september.'] },
      { paragraph: 4, nl: 'Wat wil Bram?', choices: ['in september samen naar Oostende gaan', 'de winkel op het strand kopen', 'een ijsje in Leuven kopen'], answer: 'in september samen naar Oostende gaan' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the news item and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Hoe oud is de vrouw in de winkel?', answer: 'Zij is zeventig jaar.', accept: ['Zeventig jaar.', '70 jaar.', 'Ze is zeventig jaar.', 'Ze is 70 jaar.', 'De vrouw is zeventig jaar.', 'Zij is zeventig.', 'Zij is 70 jaar.'] },
        { nl: 'Was een ijsje vijftig jaar geleden duur?', answer: 'Nee, een ijsje was toen goedkoop.', accept: ['Nee.', 'Nee, het was goedkoop.', 'Nee, een ijsje was goedkoop.', 'Nee, toen was een ijsje goedkoop.', 'Nee, het was toen goedkoop.'] },
        { nl: 'Wat maakten de kinderen in het zand?', answer: 'Ze maakten zandkastelen.', accept: ['Zandkastelen.', 'Zij maakten zandkastelen.', 'De kinderen maakten zandkastelen.', 'Ze maakten zandkastelen in het zand.', 'Een zandkasteel.'] },
        { nl: 'Waar woonde Bram, toen hij zes jaar was?', answer: 'Hij woonde in Oostende, aan zee.', accept: ['In Oostende.', 'Aan zee.', 'Hij woonde in Oostende.', 'Bram woonde in Oostende.', 'Hij woonde aan zee.', 'Toen woonde hij in Oostende.', 'Hij woonde toen in Oostende.', 'Hij woonde toen aan zee.'] },
        { nl: 'Van wie leerde Bram zwemmen?', answer: 'Hij leerde zwemmen van opa.', accept: ['Van opa.', 'Van zijn opa.', 'Bram leerde zwemmen van zijn opa.', 'Hij leerde zwemmen van zijn opa.', 'Van zijn opa leerde hij zwemmen.', 'Bram leerde zwemmen van opa.'] },
        { nl: 'Waar is Lotte opgegroeid?', answer: 'Lotte is in Antwerpen opgegroeid.', accept: ['In Antwerpen.', 'Zij is in Antwerpen opgegroeid.', 'Ze is in Antwerpen opgegroeid.', 'Zij is opgegroeid in Antwerpen.', 'Ze is opgegroeid in Antwerpen.', 'Lotte is opgegroeid in Antwerpen.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: vroeger (say it in the simple past, starting with vroeger), gisteren (say it in the perfect tense, starting with gisteren), vraag (make it a question).',
      items: [
        { nl: 'Bram woont aan zee.', task: 'vroeger', answer: 'Vroeger woonde Bram aan zee.', accept: ['Bram woonde vroeger aan zee.'] },
        { nl: 'De kinderen spelen op het strand.', task: 'vroeger', answer: 'Vroeger speelden de kinderen op het strand.', accept: ['De kinderen speelden vroeger op het strand.'] },
        { nl: 'Opa koopt om vier uur een ijsje.', task: 'vroeger', answer: 'Vroeger kocht opa om vier uur een ijsje.', accept: ['Opa kocht vroeger om vier uur een ijsje.', 'Vroeger kocht opa een ijsje om vier uur.'] },
        { nl: 'Wij zwemmen in de zee.', task: 'vroeger', answer: 'Vroeger zwommen wij in de zee.', accept: ['Wij zwommen vroeger in de zee.'] },
        { nl: 'Sofie vindt een mooie schelp.', task: 'gisteren', answer: 'Gisteren heeft Sofie een mooie schelp gevonden.', accept: ['Sofie heeft gisteren een mooie schelp gevonden.'] },
        { nl: 'Het water was koud.', task: 'vraag', answer: 'Was het water koud?' },
      ],
    },
  ],
};
