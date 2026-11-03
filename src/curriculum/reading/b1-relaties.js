// Lesson 74 · B1 · b1-relaties — Sofie gaat trouwen
// Reading part: Sofie and Wouter's wedding invitation with its practical information, and Bram's reply. Flemish setting (Gent).
export default {
  reading: {
    type: 'reading', title: 'Sofie en Wouter gaan trouwen',
    instruction: 'Exam style, B1: in February the invitation to Sofie and Wouter’s wedding arrives at Bram and Lotte’s, and Bram writes back. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the times, the dates and what the guests are asked to do. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      { nl: 'Sofie en Wouter gaan trouwen! Lieve familie en vrienden, wij wonen nu twee jaar samen in Gent, en op zaterdag 17 mei trouwen wij. Wij willen die dag graag met jullie vieren. Hier lees je hoe de dag gaat en wat je moet weten.', en: 'Sofie and Wouter are getting married! Dear family and friends, we have now lived together in Ghent for two years, and on Saturday 17 May we are getting married. We would love to celebrate that day with you. Here you can read how the day goes and what you need to know.' },
      { nl: 'Het huwelijk: om elf uur trouwen wij op het stadhuis van Gent. Het stadhuis staat in de stad, dichtbij het station: met de bus ben je er in tien minuten. De getuigen zijn Bram, de broer van Sofie, en Pieter, de beste vriend van Wouter. Kom niet te laat: om elf uur sluit de deur. Sofie draagt een witte jurk en Wouter een donker pak. Na het huwelijk gaan wij samen op de foto op het plein voor het stadhuis.', en: 'The wedding: at eleven we get married at the town hall of Ghent. The town hall is in the city, close to the station: by bus you are there in ten minutes. The witnesses are Bram, Sofie’s brother, and Pieter, Wouter’s best friend. Do not be late: at eleven the door closes. Sofie wears a white dress and Wouter a dark suit. After the wedding we all have our photo taken on the square in front of the town hall.' },
      { nl: 'Het feest: om half een eten wij samen in een restaurant bij het park. Het eten is voor elke gast: jullie moeten niet betalen. Om vier uur is er taart en koffie. ’s Avonds, om acht uur, begint een feest met muziek in het restaurant. Wij dansen graag, jullie ook? Het feest stopt om twee uur ’s nachts.', en: 'The party: at half past twelve we eat together in a restaurant by the park. The meal is for every guest: you do not have to pay. At four there is cake and coffee. In the evening, at eight, a party with music begins in the restaurant. We love dancing, do you? The party ends at two at night.' },
      { nl: 'Goed om te weten: met de auto is het in Gent niet makkelijk, want de straten zijn smal en druk. Kom liever met de trein: het station is dichtbij, en wij betalen de bus van het station naar het stadhuis. Kom je van ver en wil je blijven slapen? Er is een hotel naast het restaurant. Zeg het ons voor 1 april, dan vragen wij een kamer voor je. Kinderen zijn welkom: voor hen is er in de middag veel te doen in het park.', en: 'Good to know: by car it is not easy in Ghent, because the streets are narrow and busy. Rather come by train: the station is close by, and we pay for the bus from the station to the town hall. Are you coming from far away and do you want to stay the night? There is a hotel next to the restaurant. Tell us before 1 April, then we will ask for a room for you. Children are welcome: for them there is a lot to do in the park in the afternoon.' },
      { nl: 'Een cadeau moet niet. Wij wonen al twee jaar samen en hebben al een tafel, stoelen en een bed. Wil je ons graag een cadeau geven? Dan gebruiken wij het geld voor onze reis naar Spanje in augustus.', en: 'A present is not necessary. We have already lived together for two years and already have a table, chairs and a bed. Would you like to give us a present? Then we will use the money for our trip to Spain in August.' },
      { nl: 'Laat ons voor 1 april weten of je komt, en met hoeveel mensen. Stuur een bericht naar Sofie (0470 12 34 56) of naar Wouter. Zeg ook wat je niet eet: vlees, vis of kaas. Wij zien jullie graag op 17 mei! Veel kusjes, Sofie en Wouter', en: 'Let us know before 1 April whether you are coming, and with how many people. Send a message to Sofie (0470 12 34 56) or to Wouter. Also say what you do not eat: meat, fish or cheese. We look forward to seeing you on 17 May! Lots of love, Sofie and Wouter' },
      { nl: 'Het antwoord van Bram: Lieve Sofie en Wouter, proficiat! Ja, wij komen: Lotte en ik, en Tom komt ook mee: hij werkt die zaterdag niet. Wij komen met de trein. Lotte eet geen vlees. Mijn ouders komen met de auto, want mijn vader rijdt niet graag met de trein. Ik heb al een nieuw pak gekocht, en Lotte heeft een nieuwe jurk. Ik ben heel blij dat ik jouw getuige mag zijn, Sofie. Wij zien jullie in mei! Bram', en: 'Bram’s reply: Dear Sofie and Wouter, congratulations! Yes, we are coming: Lotte and I, and Tom is coming along too: he is not working that Saturday. We are coming by train. Lotte does not eat meat. My parents are coming by car, because my father does not like travelling by train. I have already bought a new suit, and Lotte has a new dress. I am very happy that I may be your witness, Sofie. See you in May! Bram' },
    ],
    glossary: [
      { nl: 'proficiat', en: 'congratulations (the Belgian word; in Nederland: gefeliciteerd)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een kaart voor een huwelijk', 'een brief van het stadhuis', 'een bericht van een restaurant'], answer: 'een kaart voor een huwelijk' },
      { paragraph: 0, nl: 'Hoe lang wonen Sofie en Wouter al samen?', answer: 'Twee jaar.', accept: ['Zij wonen al twee jaar samen.', 'Al twee jaar.', '2 jaar.', 'Sofie en Wouter wonen al twee jaar samen.', 'Twee jaar, in Gent.'] },
      { paragraph: 1, nl: 'Wie zijn de getuigen?', answer: 'Bram, de broer van Sofie, en Pieter, de beste vriend van Wouter.', accept: ['Bram en Pieter.', 'Bram en Pieter zijn de getuigen.', 'De getuigen zijn Bram en Pieter.', 'Bram, de broer van Sofie, en Pieter.', 'Pieter en Bram.'] },
      { paragraph: 1, nl: 'Sofie heeft haar jurk in Gent gekocht.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 2, nl: 'Hoe laat stopt het feest?', answer: 'Om twee uur ’s nachts.', accept: ['Om twee uur.', 'Twee uur ’s nachts.', 'Het feest stopt om twee uur ’s nachts.', 'Om 2 uur.', 'Om 2 uur ’s nachts.', 'Het feest stopt om twee uur.'] },
      { paragraph: 3, nl: 'Waarom komen de gasten beter met de trein?', choices: ['Met de auto is het in Gent niet makkelijk.', 'De trein is goedkoper dan de bus.', 'Het restaurant is naast het station.'], answer: 'Met de auto is het in Gent niet makkelijk.' },
      { paragraph: 3, nl: 'Wat moet je doen als je in het hotel wil slapen?', answer: 'Het voor 1 april aan Sofie en Wouter zeggen.', accept: ['Het voor 1 april zeggen.', 'Je moet het voor 1 april zeggen.', 'Het hun voor 1 april zeggen.', 'Zeg het voor 1 april.', 'Voor 1 april een bericht sturen.', 'Je moet het hun voor 1 april zeggen.'] },
      { paragraph: 4, nl: 'Wat wil Sofie zeggen met: een cadeau moet niet?', choices: ['Je moet geen cadeau geven.', 'Je mag geen cadeau geven.', 'Het cadeau moet mooi zijn.'], answer: 'Je moet geen cadeau geven.' },
      { paragraph: 4, nl: 'Wat doen Sofie en Wouter met het geld van de gasten?', answer: 'Zij gebruiken het voor hun reis naar Spanje.', accept: ['Zij gebruiken het voor hun reis naar Spanje in augustus.', 'Zij gaan naar Spanje.', 'Voor hun reis naar Spanje.', 'Voor de reis naar Spanje.', 'Zij gebruiken het geld voor hun reis naar Spanje.', 'Zij reizen naar Spanje.'] },
      { paragraph: 5, nl: 'Wanneer moet je zeggen of je komt?', answer: 'Voor 1 april.', accept: ['Voor één april.', 'Je moet het voor 1 april zeggen.', 'Voor 1 april moet je het zeggen.', 'Voor 1 april', 'Voor april.'] },
      { paragraph: 6, nl: 'Tom werkt op de zaterdag van het huwelijk.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 6, nl: 'Hoe komen de ouders van Bram naar Gent?', answer: 'Met de auto.', accept: ['Zij komen met de auto.', 'Met de auto, want zijn vader rijdt niet graag met de trein.', 'De ouders van Bram komen met de auto.', 'Ze komen met de auto naar Gent.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Sofie en Wouter trouwen in mei. Hoe heet dat?', answer: 'het huwelijk', accept: ['huwelijk', 'een huwelijk'] },
        { nl: 'Hoe heet de man op de dag dat hij trouwt?', answer: 'de bruidegom', accept: ['bruidegom', 'een bruidegom'] },
        { nl: 'Bram schrijft zijn naam in het boek op het stadhuis. Wat is Bram die dag?', answer: 'de getuige', accept: ['getuige', 'een getuige'] },
        { nl: 'Wat draagt Sofie na het huwelijk aan haar vinger?', answer: 'de trouwring', accept: ['trouwring', 'een trouwring', 'de ring', 'ring', 'een ring'] },
        { nl: 'Hoe heet de moeder van je echtgenoot?', answer: 'de schoonmoeder', accept: ['schoonmoeder', 'een schoonmoeder'] },
        { nl: 'Lotte is blij voor Sofie en neemt haar in haar armen. Wat geeft zij Sofie?', answer: 'de knuffel', accept: ['knuffel', 'een knuffel'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks: with an object pronoun (hem, haar, hen), in the perfect tense starting with gisteren, or in one sentence with omdat, die or dat. Keep the meaning.',
      items: [
        { nl: 'Wouter geeft Sofie de trouwring.', task: 'Zeg het met haar', answer: 'Wouter geeft haar de trouwring.' },
        { nl: 'Sofie vertrouwt Wouter.', task: 'Zeg het met hem', answer: 'Sofie vertrouwt hem.' },
        { nl: 'De moeder van Wouter omhelst Lotte en Bram.', task: 'Zeg het met hen', answer: 'De moeder van Wouter omhelst hen.', accept: ['De moeder van Wouter omhelst ze.'] },
        { nl: 'Sofie en Wouter trouwen op het stadhuis.', task: 'Zeg het met gisteren (voltooide tijd)', answer: 'Gisteren zijn Sofie en Wouter op het stadhuis getrouwd.', accept: ['Sofie en Wouter zijn gisteren op het stadhuis getrouwd.'] },
        { nl: 'Lotte omhelst Sofie.', task: 'Zeg het met gisteren (voltooide tijd)', answer: 'Gisteren heeft Lotte Sofie omhelsd.', accept: ['Lotte heeft Sofie gisteren omhelsd.', 'Lotte heeft gisteren Sofie omhelsd.'] },
        { nl: 'Bram is blij. Hij mag de getuige van zijn zus zijn.', task: 'Zeg het in één zin, met omdat', answer: 'Bram is blij omdat hij de getuige van zijn zus mag zijn.', accept: ['Bram is blij, omdat hij de getuige van zijn zus mag zijn.', 'Bram is blij omdat hij de getuige van zijn zus zijn mag.'] },
        { nl: 'Wouter draagt een pak. Het pak is donker.', task: 'Zeg het in één zin, met dat', answer: 'Wouter draagt een pak dat donker is.', accept: ['Wouter draagt een pak, dat donker is.'] },
      ],
    },
  ],
};
