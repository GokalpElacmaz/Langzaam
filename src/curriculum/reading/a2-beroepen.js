// Lesson 65 · A2 · a2-beroepen — Mijn tante is kunstenaar
// Reading part: a job advert from a hotel on the Dutch coast and Emma’s message about it, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'Hotel aan zee zoekt een kok',
    instruction: 'Exam style, A2: a job advert from the hotel on the Dutch coast where Emma will work next summer, and the message she sends Lotte with it. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch who is wanted, the hours, the pay and what you must send.',
    paragraphs: [
      { nl: 'Ons hotel aan de kust in Nederland zoekt voor de zomer, in juli en augustus, een kok en twee schoonmakers. Het hotel heeft 40 kamers en een restaurant met uitzicht op zee. Je werkt in een klein team met collega’s uit Nederland, België en Duitsland.', en: 'Our hotel on the coast in the Netherlands is looking for a cook and two cleaners for the summer, in July and August. The hotel has 40 rooms and a restaurant with a view of the sea. You work in a small team with colleagues from the Netherlands, Belgium and Germany.' },
      { nl: 'De kok: je kookt het ontbijt en het eten ’s avonds voor de gasten, samen met twee collega’s. Je werkt vijf dagen in de week. Je begint om zeven uur ’s ochtends en werkt acht uur. Het salaris is 2.400 euro in de maand.', en: 'The cook: you cook breakfast and the evening meal for the guests, together with two colleagues. You work five days a week. You start at seven in the morning and work eight hours. The salary is 2,400 euros a month.' },
      { nl: 'De schoonmakers: je maakt elke ochtend de kamers schoon, je wast het beddengoed en je ruimt het restaurant op. Je begint om negen uur en werkt zes uur. Het salaris is 14 euro voor een uur. Je draagt een uniform van het hotel.', en: 'The cleaners: every morning you clean the rooms, you wash the bed linen and you tidy the restaurant. You start at nine and work six hours. The pay is 14 euros an hour. You wear a uniform of the hotel.' },
      { nl: 'De werkgever geeft je een kamer in het hotel en het eten. Je spreekt Nederlands of Engels. Wil je bij ons werken? Stuur dan voor 1 mei een bericht naar het hotel, met een foto en een korte brief: wie ben je, wat heb je gedaan, en wanneer kan je beginnen? Vragen? Bel naar het hotel, ’s middags tussen twee en vijf uur.', en: 'The employer gives you a room in the hotel and your meals. You speak Dutch or English. Do you want to work with us? Then send a message to the hotel before 1 May, with a photo and a short letter: who are you, what have you done, and when can you start? Questions? Ring the hotel, in the afternoon between two and five.' },
      { nl: 'Emma schrijft aan Lotte: Lotte, dit is het hotel waar ik volgende zomer werk! Ik ga in de keuken werken, met de kok. De werkgever belt vrijdag. Maar hij zoekt nog een kok. Kent Bram een goede kok die in de zomer wil werken?', en: 'Emma writes to Lotte: Lotte, this is the hotel where I will work next summer! I am going to work in the kitchen, with the cook. The employer is ringing on Friday. But he is still looking for a cook. Does Bram know a good cook who wants to work in the summer?' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['Een hotel zoekt een kok en twee schoonmakers.', 'Een kok zoekt een baan.', 'Een hotel zoekt gasten voor de zomer.'], answer: 'Een hotel zoekt een kok en twee schoonmakers.' },
      { paragraph: 0, nl: 'Hoeveel kamers heeft het hotel?', answer: 'Het hotel heeft 40 kamers.', accept: ['40 kamers.', 'Veertig kamers.', '40.', 'Het heeft 40 kamers.', 'Het hotel heeft veertig kamers.'] },
      { paragraph: 1, nl: 'Hoeveel dagen in de week werkt de kok?', answer: 'De kok werkt vijf dagen in de week.', accept: ['Vijf dagen.', '5 dagen.', 'Vijf dagen in de week.', 'Hij werkt vijf dagen.', 'Vijf.'] },
      { paragraph: 1, nl: 'Wat is het salaris van de kok?', choices: ['2.400 euro in de maand', '14 euro voor een uur', '40 euro voor een dag'], answer: '2.400 euro in de maand' },
      { paragraph: 2, nl: 'De schoonmakers werken acht uur.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'Wat geeft de werkgever?', answer: 'De werkgever geeft je een kamer in het hotel en het eten.', accept: ['Een kamer in het hotel en het eten.', 'Een kamer en het eten.', 'Een kamer en eten.', 'Hij geeft je een kamer in het hotel en het eten.', 'Een kamer in het hotel.'] },
      { paragraph: 3, nl: 'Wanneer moet je het bericht sturen?', choices: ['voor 1 mei', 'in juli', 'na de zomer'], answer: 'voor 1 mei' },
      { paragraph: 4, nl: 'Wat vraagt Emma aan Lotte?', answer: 'Zij vraagt of Bram een goede kok kent die in de zomer wil werken.', accept: ['Kent Bram een goede kok?', 'Of Bram een goede kok kent.', 'Zij vraagt of Bram een goede kok kent.', 'Ze vraagt of Bram een kok kent.', 'Of Bram een kok kent.', 'Kent Bram een goede kok die in de zomer wil werken?', 'Ze vraagt of Bram een goede kok kent die in de zomer wil werken.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the advert and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Waar is het hotel?', answer: 'Het hotel is aan de kust in Nederland.', accept: ['Aan de kust in Nederland.', 'In Nederland.', 'Aan de kust.', 'Aan zee in Nederland.', 'Het hotel is in Nederland, aan de kust.'] },
        { nl: 'Wat kookt de kok?', answer: 'Hij kookt het ontbijt en het eten ’s avonds voor de gasten.', accept: ['Het ontbijt en het eten ’s avonds.', 'De kok kookt het ontbijt en het eten ’s avonds.', 'Het ontbijt.', 'Hij kookt het ontbijt en het eten ’s avonds.'] },
        { nl: 'Wat doen de schoonmakers elke ochtend?', answer: 'Zij maken elke ochtend de kamers schoon.', accept: ['Ze maken de kamers schoon.', 'De kamers schoonmaken.', 'Zij maken de kamers schoon.', 'De schoonmakers maken elke ochtend de kamers schoon.', 'Ze maken elke ochtend de kamers schoon.'] },
        { nl: 'Wat draagt een schoonmaker in het hotel?', answer: 'Een schoonmaker draagt een uniform van het hotel.', accept: ['Een uniform.', 'Een uniform van het hotel.', 'Hij draagt een uniform.', 'Zij draagt een uniform van het hotel.', 'Hij draagt een uniform van het hotel.'] },
        { nl: 'Hoe laat komt de loodgieter bij Bram en Lotte?', answer: 'De loodgieter komt om tien uur.', accept: ['Om tien uur.', 'Om 10 uur.', 'Tien uur.', 'Hij komt om tien uur.', 'De loodgieter zal om tien uur komen.'] },
        { nl: 'Wat is het beroep van de tante van Lotte?', answer: 'Haar tante is kunstenaar.', accept: ['Kunstenaar.', 'Zij is kunstenaar.', 'Ze is kunstenaar.', 'De tante van Lotte is kunstenaar.', 'Haar tante is een kunstenaar.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: morgen (say it in the future with zullen, starting with morgen), die (join the two sentences into one with a relative clause starting with die; the verb of the clause goes to the end), gisteren (say it in the perfect tense, starting with gisteren), omdat (join the two sentences with omdat; the verb of the omdat-clause goes to the end), vraag (make it a question), dat (start with Lotte zegt dat … and put the verb at the end).',
      items: [
        { nl: 'De loodgieter komt om tien uur.', task: 'morgen', answer: 'Morgen zal de loodgieter om tien uur komen.', accept: ['De loodgieter zal morgen om tien uur komen.'] },
        { nl: 'Ik ken een kapper. Hij werkt ook op zaterdag.', task: 'die', answer: 'Ik ken een kapper die ook op zaterdag werkt.' },
        { nl: 'De loodgieter maakt de douche.', task: 'gisteren', answer: 'Gisteren heeft de loodgieter de douche gemaakt.', accept: ['De loodgieter heeft gisteren de douche gemaakt.'] },
        { nl: 'Lotte belt de loodgieter. De douche is kapot.', task: 'omdat', answer: 'Lotte belt de loodgieter omdat de douche kapot is.', accept: ['Lotte belt de loodgieter, omdat de douche kapot is.', 'Omdat de douche kapot is, belt Lotte de loodgieter.'] },
        { nl: 'De postbode heeft een pakket voor Lotte.', task: 'vraag', answer: 'Heeft de postbode een pakket voor Lotte?' },
        { nl: 'Een loodgieter heeft een goed salaris.', task: 'dat', answer: 'Lotte zegt dat een loodgieter een goed salaris heeft.' },
      ],
    },
  ],
};
