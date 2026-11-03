// Lesson 69 · A2 · a2-tuin — Een zaterdag in de tuin
// Reading part: an e-mail from a garden webshop in Nederland confirming Lotte's order, with planting instructions. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Een bestelling voor de tuin',
    instruction: 'Exam style, A2: Lotte has ordered seeds, tulips and a watering can from a webshop in Nederland; this is the e-mail the shop sends her. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the prices, the dates and the months. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      { nl: 'Beste Lotte, bedankt voor je bestelling bij onze winkel in Nederland. Je hebt gekocht: zaad van zonnebloemen (twee kleine zakken, 4 euro), drie kleine tulpen in een bloempot (12 euro) en een gieter (15 euro). Samen is dat 31 euro. Je moet niet meer betalen.', en: 'Dear Lotte, thank you for your order at our shop in the Netherlands. You have bought: sunflower seed (two small bags, 4 euros), three small tulips in a flowerpot (12 euros) and a watering can (15 euros). Together that is 31 euros. You do not have to pay any more.' },
      { nl: 'Wij sturen de bestelling op maandag 3 april met de post. De post komt in België na twee of drie dagen. Is de bestelling na een week nog niet bij je? Stuur dan een bericht naar de winkel.', en: 'We send the order on Monday 3 April by post. The post arrives in Belgium after two or three days. Has the order still not reached you after a week? Then send a message to the shop.' },
      { nl: 'Zonnebloemen: doe het zaad in april of in mei in de grond, waar veel zon is. Geef het zaad elke dag water met de gieter. Na een week komt er een klein groen blad. In augustus zijn de zonnebloemen groot, vaak groter dan een mens!', en: 'Sunflowers: put the seed in the ground in April or in May, where there is a lot of sun. Water the seed every day with the watering can. After a week a small green leaf appears. In August the sunflowers are big, often taller than a person!' },
      { nl: 'Tulpen: de tulpen staan al in een bloempot. Doe de bloempot buiten, waar de zon is. Geef de tulpen niet elke dag water, maar één dag in de week. In mei zijn de tulpen rood of geel. Veel zon in je tuin! De winkel', en: 'Tulips: the tulips are already in a flowerpot. Put the flowerpot outside, where the sun is. Do not water the tulips every day, but one day a week. In May the tulips are red or yellow. Lots of sun in your garden! The shop' },
    ],
    glossary: [
      { nl: 'post', en: 'post, mail (de post: met de post, by post)' },
      { nl: 'grond', en: 'ground, soil (de grond)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een bericht van een winkel', 'een brief van de school', 'een kaart van Lotte'], answer: 'een bericht van een winkel' },
      { paragraph: 0, nl: 'Hoeveel betaalt Lotte samen?', answer: '31 euro.', accept: ['Samen is dat 31 euro.', 'Zij betaalt 31 euro.', 'Lotte betaalt 31 euro.', '31 euro', 'Samen 31 euro.'] },
      { paragraph: 0, nl: 'Lotte heeft een grasmaaier gekocht.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Wanneer stuurt de winkel de bestelling?', answer: 'Op maandag 3 april.', accept: ['Maandag 3 april.', '3 april.', 'Op 3 april.', 'De winkel stuurt de bestelling op maandag 3 april.', 'Op maandag.', 'Op maandag drie april.'] },
      { paragraph: 1, nl: 'Wat doe je als de bestelling na een week nog niet bij je is?', choices: ['een bericht sturen naar de winkel', 'naar Nederland gaan', 'nog een week wachten'], answer: 'een bericht sturen naar de winkel' },
      { paragraph: 2, nl: 'Wanneer doe je het zaad van de zonnebloemen in de grond?', answer: 'In april of in mei.', accept: ['In april of mei.', 'In april.', 'In mei.', 'Je doet het zaad in april of in mei in de grond.', 'In april of in mei, waar veel zon is.'] },
      { paragraph: 2, nl: 'Hoe groot zijn de zonnebloemen in augustus?', answer: 'Vaak groter dan een mens.', accept: ['Groot.', 'Zij zijn groot.', 'Groter dan een mens.', 'Zij zijn vaak groter dan een mens.', 'In augustus zijn zij groot.', 'Heel groot.'] },
      { paragraph: 3, nl: 'De tulpen hebben elke dag water nodig.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the e-mail and about Bram and Lotte’s Saturday in the garden with a full Dutch sentence.',
      items: [
        { nl: 'Wat haalt Bram uit de schuur?', answer: 'Bram haalt de grasmaaier uit de schuur.', accept: ['De grasmaaier.', 'Hij haalt de grasmaaier uit de schuur.', 'Hij haalt de grasmaaier.', 'Bram haalt de grasmaaier.'] },
        { nl: 'Waar is veel onkruid?', answer: 'Er is veel onkruid bij de heg.', accept: ['Bij de heg.', 'Bij de heg is veel onkruid.', 'Het onkruid is bij de heg.', 'Er is veel onkruid bij de heg in de tuin.'] },
        { nl: 'Hoeveel zonnebloemen staan bij de appelboom?', answer: 'Er staan drie zonnebloemen bij de appelboom.', accept: ['Drie.', 'Drie zonnebloemen.', 'Bij de appelboom staan drie zonnebloemen.', 'Er staan drie zonnebloemen.', '3 zonnebloemen.'] },
        { nl: 'Voor wie plukt Lotte rozen?', answer: 'Lotte plukt rozen voor de buurvrouw.', accept: ['Voor de buurvrouw.', 'Zij plukt rozen voor de buurvrouw.', 'De buurvrouw.', 'Zij plukt de rozen voor de buurvrouw.'] },
        { nl: 'Wat heeft Lotte bij de winkel in Nederland gekocht?', answer: 'Zaad van zonnebloemen, drie tulpen in een bloempot en een gieter.', accept: ['Zij heeft zaad van zonnebloemen, drie tulpen en een gieter gekocht.', 'Zaad, tulpen en een gieter.', 'Zaad van zonnebloemen, tulpen en een gieter.', 'Lotte heeft zaad van zonnebloemen, drie tulpen in een bloempot en een gieter gekocht.', 'Zonnebloemen, tulpen en een gieter.'] },
        { nl: 'Mag Noor een appel plukken?', answer: 'Ja, dat mag.', accept: ['Ja.', 'Ja, Noor mag een appel plukken.', 'Ja, zij mag een appel plukken.', 'Ja, dat mag!', 'Ja, Lotte zegt dat dat mag.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: geen (make it negative), gisteren (say it in the perfect tense, starting with gisteren), morgen (say it in the future with zullen, starting with morgen), meervoud (make the subject plural), bevel (make it a command, without a subject), die (join the two sentences with a relative clause: … die …).',
      items: [
        { nl: 'Bram maait het gazon.', task: 'gisteren', answer: 'Gisteren heeft Bram het gazon gemaaid.', accept: ['Bram heeft gisteren het gazon gemaaid.'] },
        { nl: 'Lotte plukt rozen.', task: 'morgen', answer: 'Morgen zal Lotte rozen plukken.', accept: ['Lotte zal morgen rozen plukken.'] },
        { nl: 'De zonnebloem is groter dan Bram.', task: 'meervoud', answer: 'De zonnebloemen zijn groter dan Bram.' },
        { nl: 'Je geeft de tulpen water.', task: 'bevel', answer: 'Geef de tulpen water.', accept: ['Geef de tulpen water!'] },
        { nl: 'Bram haalt de grasmaaier. De grasmaaier is oud.', task: 'die', answer: 'Bram haalt de grasmaaier die oud is.', accept: ['Bram haalt de grasmaaier, die oud is.'] },
        { nl: 'Lotte gaat naar de tuin.', task: 'gisteren', answer: 'Gisteren is Lotte naar de tuin gegaan.', accept: ['Lotte is gisteren naar de tuin gegaan.'] },
        { nl: 'Er is onkruid bij de heg.', task: 'geen', answer: 'Er is geen onkruid bij de heg.' },
      ],
    },
  ],
};
