// Lesson 52 · A2 · groter — Groter, sneller, beter
// Reading part: a clothes-shop leaflet from Leuven and the note Lotte leaves for Bram, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'Warme jassen, goede prijzen',
    instruction: 'Exam style, A2: a leaflet from a clothes shop in Leuven that lies on the kitchen table, and the note Lotte has written on it for Bram. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the comparisons (warmer dan, niet zo warm als) and the prices.',
    paragraphs: [
      { nl: 'Het is winter en het sneeuwt. Zoek je een warme jas, een dikke trui of warme schoenen? Kom dan naar onze winkel in het winkelcentrum in Leuven, dichtbij het station. Wij hebben de warmste jassen en de beste prijzen in de stad.', en: 'It is winter and it is snowing. Are you looking for a warm coat, a thick sweater or warm shoes? Then come to our shop in the shopping centre in Leuven, close to the station. We have the warmest coats and the best prices in town.' },
      { nl: 'De lange jas is de warmste jas in de winkel. Hij kost 120 euro. De korte jas is goedkoper: hij kost 80 euro. De korte jas is niet zo warm als de lange jas, maar hij is minder zwaar. Een jas voor een kind kost 50 euro. Wij hebben jassen in zwart, blauw, grijs en rood.', en: 'The long coat is the warmest coat in the shop. It costs 120 euros. The short coat is cheaper: it costs 80 euros. The short coat is not as warm as the long coat, but it is less heavy. A coat for a child costs 50 euros. We have coats in black, blue, grey and red.' },
      { nl: 'Korting op vrijdag en zaterdag! Koop je een jas? Dan kost een sjaal maar 5 euro. Een dikke trui kost nu 60 euro, maar op vrijdag en zaterdag kost hij 30 euro: de helft! Een pet kost 5 euro, en warme schoenen kosten 60 euro.', en: 'Discount on Friday and Saturday! Are you buying a coat? Then a scarf costs only 5 euros. A thick sweater costs 60 euros now, but on Friday and Saturday it costs 30 euros: half! A cap costs 5 euros, and warm shoes cost 60 euros.' },
      { nl: 'De winkel is open op maandag, dinsdag, woensdag, vrijdag en zaterdag. Op donderdag en zondag is de winkel gesloten. De winkel opent om tien uur en sluit om zes uur. Je kan contant of met de kaart betalen. Kom met de fiets of met de bus: de bushalte is voor de deur.', en: 'The shop is open on Monday, Tuesday, Wednesday, Friday and Saturday. On Thursday and Sunday the shop is closed. The shop opens at ten and closes at six. You can pay in cash or by card. Come by bike or by bus: the bus stop is in front of the door.' },
      { nl: 'Lotte schrijft op het papier voor Bram: Bram, kijk! De lange jas kost nu 120 euro. In Brussel is hij duurder. Gaan wij zaterdag om tien uur naar de winkel? Jouw oude jas is niet warm genoeg. Lotte', en: 'Lotte writes on the paper for Bram: Bram, look! The long coat costs 120 euros now. In Brussels it is more expensive. Shall we go to the shop on Saturday at ten? Your old coat is not warm enough. Lotte' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['Een winkel zoekt klanten.', 'Een vriend schrijft aan Bram.', 'Een dokter schrijft aan Lotte.'], answer: 'Een winkel zoekt klanten.' },
      { paragraph: 0, nl: 'De winkel is dichtbij het station.', choices: ['Waar', 'Niet waar'], answer: 'Waar' },
      { paragraph: 1, nl: 'De korte jas is even warm als de lange jas.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Hoeveel kost een jas voor een kind?', answer: 'Een jas voor een kind kost 50 euro.', accept: ['50 euro.', 'Vijftig euro.', 'Hij kost 50 euro.', 'Hij kost vijftig euro.', '50 euro', 'Een jas voor een kind kost vijftig euro.'] },
      { paragraph: 2, nl: 'Hoeveel kost een dikke trui op zaterdag?', answer: 'Op zaterdag kost een dikke trui 30 euro.', accept: ['30 euro.', 'Dertig euro.', 'Hij kost 30 euro.', 'Een dikke trui kost 30 euro.', 'Een dikke trui kost op zaterdag 30 euro.', 'De helft: 30 euro.', '30 euro'] },
      { paragraph: 2, nl: 'Wanneer is er korting?', answer: 'Er is korting op vrijdag en zaterdag.', accept: ['Op vrijdag en zaterdag.', 'Vrijdag en zaterdag.', 'Op vrijdag en op zaterdag.', 'Er is op vrijdag en zaterdag korting.', 'In het weekend.'] },
      { paragraph: 3, nl: 'Op donderdag kan je in de winkel een jas kopen.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'Hoe laat sluit de winkel?', answer: 'De winkel sluit om zes uur.', accept: ['Om zes uur.', 'Om 6 uur.', 'Zes uur.', 'Om zes uur ’s avonds.', 'Hij sluit om zes uur.', 'De winkel sluit om 6 uur.'] },
      { paragraph: 4, nl: 'Wat wil Lotte?', choices: ['zaterdag met Bram naar de winkel gaan', 'in Brussel een jas kopen', 'haar oude jas dragen'], answer: 'zaterdag met Bram naar de winkel gaan' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the leaflet and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Is de korte jas duurder dan de lange jas?', answer: 'Nee, de korte jas is goedkoper dan de lange jas.', accept: ['Nee.', 'Nee, de korte jas is goedkoper.', 'Nee, de lange jas is duurder.', 'Nee, de korte jas is goedkoper dan de lange.', 'Nee, hij is goedkoper.', 'Nee, de lange jas is duurder dan de korte jas.'] },
        { nl: 'Hoeveel kost een sjaal, als je een jas koopt?', answer: 'Dan kost een sjaal maar 5 euro.', accept: ['5 euro.', 'Vijf euro.', 'Een sjaal kost dan 5 euro.', 'Een sjaal kost maar 5 euro.', 'Dan kost een sjaal 5 euro.', 'Een sjaal kost 5 euro.', 'Maar 5 euro.'] },
        { nl: 'Hoe laat opent de winkel?', answer: 'De winkel opent om tien uur.', accept: ['Om tien uur.', 'Om 10 uur.', 'Tien uur.', 'Hij opent om tien uur.', 'De winkel opent om 10 uur.'] },
        { nl: 'Hoe kan je naar de winkel komen?', answer: 'Je kan met de fiets of met de bus komen.', accept: ['Met de fiets of met de bus.', 'Met de fiets of de bus.', 'Met de bus of met de fiets.', 'Met de fiets.', 'Met de bus.', 'Je kan met de fiets of met de bus naar de winkel komen.'] },
        { nl: 'Is het in Gent even koud als in Leuven?', answer: 'Nee, in Gent is het niet zo koud als in Leuven.', accept: ['Nee.', 'Nee, in Gent is het warmer.', 'Nee, het is in Gent warmer dan in Leuven.', 'Nee, in Leuven is het kouder.', 'Nee, het is in Leuven kouder dan in Gent.', 'Nee, in Gent is het warmer dan in Leuven.', 'Nee, het is in Gent niet zo koud als in Leuven.'] },
        { nl: 'Waar slaapt Mimi het liefst?', answer: 'Mimi slaapt het liefst in de warme keuken.', accept: ['In de warme keuken.', 'In de keuken.', 'Zij slaapt het liefst in de keuken.', 'Ze slaapt het liefst in de warme keuken.', 'Mimi slaapt het liefst in de keuken.', 'Zij slaapt het liefst in de warme keuken.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: dan (make one sentence that compares the two with a comparative and dan), gisteren (say it in the perfect tense, starting with gisteren), niet (make it negative), wij (change the subject to wij).',
      items: [
        { nl: 'De lange jas is warm. De korte jas is niet zo warm.', task: 'dan', answer: 'De lange jas is warmer dan de korte jas.', accept: ['De lange jas is warmer dan de korte.', 'De korte jas is minder warm dan de lange jas.'] },
        { nl: 'Brood is in Leuven goedkoop. In Brussel is brood duur.', task: 'dan', answer: 'Brood is in Leuven goedkoper dan in Brussel.', accept: ['In Leuven is brood goedkoper dan in Brussel.', 'Brood in Leuven is goedkoper dan brood in Brussel.', 'In Brussel is brood duurder dan in Leuven.', 'Brood is in Brussel duurder dan in Leuven.', 'Brood in Brussel is duurder dan brood in Leuven.'] },
        { nl: 'Max is groot. De kleine hond is niet zo groot.', task: 'dan', answer: 'Max is groter dan de kleine hond.', accept: ['De kleine hond is kleiner dan Max.'] },
        { nl: 'Bram koopt een warme jas.', task: 'gisteren', answer: 'Gisteren heeft Bram een warme jas gekocht.', accept: ['Bram heeft gisteren een warme jas gekocht.'] },
        { nl: 'De winkel is op donderdag open.', task: 'niet', answer: 'De winkel is op donderdag niet open.', accept: ['De winkel is niet open op donderdag.', 'Op donderdag is de winkel niet open.'] },
        { nl: 'Ik neem de lange jas.', task: 'wij', answer: 'Wij nemen de lange jas.' },
      ],
    },
  ],
};
