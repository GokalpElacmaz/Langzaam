// Lesson 48 · A2 · a2-hotel — Ik heb een reservering
// Reading part: the confirmation the hotel in Gent sends Lotte for her reservation. Flemish setting.
// The formal u is not taught until later, so the hotel writes je/jij, as the course does at this point.
export default {
  reading: {
    type: 'reading', title: 'Bevestiging',
    instruction: 'Exam style, A2: the confirmation e-mail the hotel in Gent sends Lotte after she booked a double room for two nights — the dates, the room, breakfast and the reception. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type where there is a box. Watch the dates, the times and what is in the room. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      { nl: 'Bevestiging. Dag Lotte, Bedankt voor jouw reservering in ons hotel in Gent. Jouw reservering: een tweepersoonskamer, twee overnachtingen: vrijdag 4 juli en zaterdag 5 juli. Aankomst op vrijdag om drie uur, vertrek op zondag om elf uur. De prijs is 95 euro voor elke overnachting, met ontbijt.', en: 'Confirmation. Hello Lotte, Thank you for your reservation at our hotel in Ghent. Your reservation: a double room, two overnight stays: Friday 4 July and Saturday 5 July. Arrival on Friday at three o’clock, departure on Sunday at eleven o’clock. The price is 95 euros for each night, with breakfast.' },
      { nl: 'De kamer is boven, met uitzicht op de tuin. Er is een badkamer met een groot bad en een douche, een haardroger en shampoo. In de kamer zijn er een televisie, een kluis en airconditioning. Het beddengoed is schoon: een wit dekbed en nieuwe lakens.', en: 'The room is upstairs, with a view of the garden. There is a bathroom with a large bathtub and a shower, a hairdryer and shampoo. In the room there are a television, a safe and air conditioning. The bed linen is clean: a white duvet and new sheets.' },
      { nl: 'Het ontbijt is elke dag om acht uur in het restaurant: een buffet met brood, kaas, een ei, appels, koffie en thee. Bij de receptie: jouw identiteitskaart, alstublieft. De receptionist geeft dan een sleutelkaart. De receptie is open om zeven uur en sluit om elf uur in de avond.', en: 'Breakfast is every day at eight o’clock in the restaurant: a buffet with bread, cheese, an egg, apples, coffee and tea. At reception: your identity card, please. The receptionist then gives you a key card. Reception opens at seven o’clock and closes at eleven in the evening.' },
      { nl: 'Een vraag? Bel de receptie: 09 123 45 67. Wij hopen dat jullie goed slapen! De receptie', en: 'A question? Call reception: 09 123 45 67. We hope you sleep well! Reception' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een bevestiging voor een hotel', 'een uitnodiging voor een feest', 'een menukaart'], answer: 'een bevestiging voor een hotel' },
      { paragraph: 0, nl: 'Is het ontbijt in de prijs?', choices: ['Ja', 'Nee'], answer: 'Ja' },
      { paragraph: 0, nl: 'Hoeveel nachten slapen Lotte en Bram in het hotel?', answer: 'Zij slapen twee nachten in het hotel.', accept: ['Twee nachten.', 'Twee.', '2 nachten.', 'Twee overnachtingen.', 'Zij slapen twee nachten.', 'Lotte en Bram slapen twee nachten in het hotel.', 'Twee nachten: vrijdag en zaterdag.'] },
      { paragraph: 1, nl: 'De kamer heeft uitzicht op de straat.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Wat is er in de badkamer?', answer: 'Er is een groot bad, een douche, een haardroger en shampoo.', accept: ['Een groot bad, een douche, een haardroger en shampoo.', 'Een bad, een douche, een haardroger en shampoo.', 'Een bad en een douche.', 'Een groot bad en een douche.', 'Een bad, een douche en een haardroger.', 'In de badkamer is er een groot bad, een douche, een haardroger en shampoo.', 'Een groot bad, een douche, een haardroger en shampoo'] },
      { paragraph: 2, nl: 'Wat wil de receptionist zien?', choices: ['jouw identiteitskaart', 'jouw sleutelkaart', 'jouw paspoort'], answer: 'jouw identiteitskaart' },
      { paragraph: 2, nl: 'Hoe laat is het ontbijt?', answer: 'Het ontbijt is om acht uur.', accept: ['Om acht uur.', 'Om 8 uur.', 'Elke dag om acht uur.', 'Het ontbijt is elke dag om acht uur.', 'Om acht uur in het restaurant.', 'Het ontbijt is om 8 uur.', 'Om acht uur'] },
      { paragraph: 3, nl: 'Wat kan je doen als je een vraag hebt?', answer: 'Je kan de receptie bellen.', accept: ['De receptie bellen.', 'Bellen.', 'Je kan bellen.', 'Je kan de receptie bellen', 'Ik kan de receptie bellen.', 'De receptie bellen: 09 123 45 67.', 'Bel de receptie.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about Lotte and Bram’s stay in the hotel in Ghent (the story of this lesson) with a full Dutch sentence.',
      items: [
        { nl: 'Waar staat de bevestiging?', answer: 'De bevestiging staat op haar telefoon.', accept: ['Op haar telefoon.', 'Op de telefoon.', 'De bevestiging staat op de telefoon.', 'Op haar telefoon', 'Zij staat op haar telefoon.'] },
        { nl: 'Wat wil de receptionist zien?', answer: 'De receptionist wil de identiteitskaart zien.', accept: ['De identiteitskaart.', 'Hij wil de identiteitskaart zien.', 'Haar identiteitskaart.', 'De receptionist wil haar identiteitskaart zien.', 'Zij wil de identiteitskaart zien.', 'De identiteitskaart'] },
        { nl: 'Wat geeft de receptionist?', answer: 'De receptionist geeft Lotte een sleutelkaart.', accept: ['Een sleutelkaart.', 'Hij geeft een sleutelkaart.', 'De receptionist geeft een sleutelkaart.', 'Een sleutelkaart', 'Hij geeft Lotte een sleutelkaart.'] },
        { nl: 'Heeft de kamer uitzicht op de tuin?', answer: 'Ja, de kamer heeft uitzicht op de tuin.', accept: ['Ja.', 'Ja, op de tuin.', 'De kamer heeft uitzicht op de tuin.', 'Ja, de kamer heeft uitzicht op de tuin', 'Ja, zij heeft uitzicht op de tuin.'] },
        { nl: 'Is er een haardroger in de badkamer?', answer: 'Nee, er is geen haardroger in de badkamer.', accept: ['Nee.', 'Nee, er is geen haardroger.', 'Er is geen haardroger.', 'Nee, in de badkamer is geen haardroger.', 'Nee, er is geen haardroger in de badkamer', 'Nee, in de badkamer is er geen haardroger.'] },
        { nl: 'Kan de receptionist helpen?', answer: 'Ja, de receptionist kan helpen.', accept: ['Ja.', 'Ja, hij kan helpen.', 'Ja, zij kan helpen.', 'De receptionist kan helpen.', 'Ja, de receptionist kan helpen', 'Ja, de receptionist zegt: ik kan helpen.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: gisteren (perfect tense, starting with gisteren), omdat (join the two sentences with omdat — verb to the end), vraag (make it a yes/no question), dit is een (say it as “Dit is een …” with the adjective before the noun — remember the -e, but not after een with a het-word), niet (make it negative with niet), hij (change the subject to hij).',
      items: [
        { nl: 'Lotte en Bram gaan naar Gent.', task: 'gisteren', answer: 'Gisteren zijn Lotte en Bram naar Gent gegaan.', accept: ['Lotte en Bram zijn gisteren naar Gent gegaan.'] },
        { nl: 'Lotte gaat naar de receptie. Er is geen haardroger.', task: 'omdat', answer: 'Lotte gaat naar de receptie, omdat er geen haardroger is.' },
        { nl: 'Bram doet zijn tas in de kast.', task: 'gisteren', answer: 'Gisteren heeft Bram zijn tas in de kast gedaan.', accept: ['Bram heeft gisteren zijn tas in de kast gedaan.'] },
        { nl: 'Lotte wil een haardroger gebruiken.', task: 'vraag', answer: 'Wil Lotte een haardroger gebruiken?' },
        { nl: 'Het bad is groot.', task: 'dit is een', answer: 'Dit is een groot bad.' },
        { nl: 'De kamer is schoon.', task: 'dit is een', answer: 'Dit is een schone kamer.' },
        { nl: 'Het ontbijt is om acht uur.', task: 'niet', answer: 'Het ontbijt is niet om acht uur.' },
        { nl: 'Wij slapen twee nachten in het hotel.', task: 'hij', answer: 'Hij slaapt twee nachten in het hotel.' },
      ],
    },
  ],
};
