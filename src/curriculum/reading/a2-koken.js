// Lesson 67 · A2 · a2-koken — Bram bakt pannenkoeken
// Reading part: a pancake recipe from a website in Nederland and the message Lotte sends Bram with it. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Een recept voor pannenkoeken',
    instruction: 'Exam style, A2: after Sunday’s pancakes, Lotte finds a recipe on a website in Nederland and sends it to Bram. Read the recipe one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the amounts and the minutes. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      { nl: 'Pannenkoeken voor vier mensen. Dit recept komt van een website uit Nederland. In Nederland eten veel mensen ’s avonds pannenkoeken, met kaas of met suiker. Het recept is makkelijk en snel.', en: 'Pancakes for four people. This recipe comes from a website from the Netherlands. In the Netherlands many people eat pancakes in the evening, with cheese or with sugar. The recipe is easy and quick.' },
      { nl: 'Ingrediënten: 250 gram meel, 0,5 liter melk, drie eieren, een beetje zout en boter voor de pan. Voor op tafel: suiker, jam, honing of kaas.', en: 'Ingredients: 250 grams of flour, 0.5 litres of milk, three eggs, a little salt and butter for the pan. For the table: sugar, jam, honey or cheese.' },
      { nl: 'Zo maak je het deeg: doe het meel in een grote kom en meng het met het zout. Doe de eieren bij het meel en roer. Doe dan langzaam de melk in de kom en roer goed. Het deeg moet dun zijn. Laat het deeg tien minuten staan.', en: 'This is how you make the batter: put the flour in a big bowl and mix it with the salt. Add the eggs to the flour and stir. Then slowly add the milk to the bowl and stir well. The batter must be thin. Let the batter stand for ten minutes.' },
      { nl: 'Maak een pan heet en doe er een beetje boter in. Doe een beetje deeg in de pan. Bak de pannenkoek twee minuten, draai hem om en bak hem nog één minuut. Doe de pannenkoeken op een bord. Eet ze warm, met suiker, jam of honing. Voor de kinderen: hebben zij honger? Rasp een appel in het deeg. Dan is de pannenkoek lekker en gezond.', en: 'Heat a pan and put a little butter in it. Put a little batter in the pan. Cook the pancake for two minutes, turn it over and cook it for one more minute. Put the pancakes on a plate. Eat them warm, with sugar, jam or honey. For the children: are they hungry? Grate an apple into the batter. Then the pancake is tasty and healthy.' },
      { nl: 'Lotte stuurt het recept naar Bram: Kijk, dit recept is makkelijk! Volgende zondag bak jij weer, met 250 gram meel en niet met 100 gram. Bram: Goed. Maar dan maak jij de thee!', en: 'Lotte sends the recipe to Bram: Look, this recipe is easy! Next Sunday you cook again, with 250 grams of flour and not with 100 grams. Bram: Fine. But then you make the tea!' },
    ],
    glossary: [
      { nl: 'eieren', en: 'eggs (plural of het ei)' },
      { nl: 'draai hem om', en: 'turn it over (omdraaien: to turn over)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een recept', 'een brief van de school', 'een bericht van Bram'], answer: 'een recept' },
      { paragraph: 0, nl: 'In Nederland eten veel mensen ’s avonds pannenkoeken.', choices: ['Waar', 'Niet waar'], answer: 'Waar' },
      { paragraph: 1, nl: 'Hoeveel meel heb je nodig?', answer: '250 gram meel.', accept: ['250 gram.', 'Je hebt 250 gram meel nodig.', '250 gram meel', 'Ik heb 250 gram meel nodig.'] },
      { paragraph: 2, nl: 'Hoe lang laat je het deeg staan?', answer: 'Tien minuten.', accept: ['Je laat het deeg tien minuten staan.', '10 minuten.', 'Tien minuten', 'Je laat het tien minuten staan.'] },
      { paragraph: 2, nl: 'Het deeg moet dik zijn.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'Hoe lang bak je de pannenkoek?', answer: 'Twee minuten, en dan nog één minuut.', accept: ['Twee minuten.', 'Drie minuten.', 'Twee minuten en nog één minuut.', 'Twee minuten en dan nog een minuut.', 'Je bakt de pannenkoek twee minuten en dan nog één minuut.', 'Twee minuten en één minuut.'] },
      { paragraph: 3, nl: 'Wat rasp je in het deeg voor de kinderen?', answer: 'Een appel.', accept: ['Je raspt een appel in het deeg.', 'Een appel', 'Appel.', 'Ik rasp een appel in het deeg.'] },
      { paragraph: 4, nl: 'Wat wil Lotte?', choices: ['Bram bakt volgende zondag weer.', 'Lotte bakt volgende zondag.', 'Bram maakt de thee.'], answer: 'Bram bakt volgende zondag weer.' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the recipe and about Bram’s Sunday in the kitchen with a full Dutch sentence.',
      items: [
        { nl: 'Wat meng je met het meel?', answer: 'Je mengt het meel met het zout.', accept: ['Het zout.', 'Zout.', 'Met het zout.', 'Je mengt het met het zout.', 'Ik meng het meel met het zout.'] },
        { nl: 'Wat eet je bij de pannenkoeken?', answer: 'Suiker, jam, honing of kaas.', accept: ['Je eet suiker, jam, honing of kaas bij de pannenkoeken.', 'Suiker, jam of honing.', 'Kaas of suiker.', 'Suiker, jam, honing en kaas.', 'Ik eet suiker, jam, honing of kaas.'] },
        { nl: 'Wat heeft Bram zondag gebakken?', answer: 'Bram heeft zondag pannenkoeken gebakken.', accept: ['Pannenkoeken.', 'Hij heeft pannenkoeken gebakken.', 'Bram heeft pannenkoeken gebakken.', 'Zondag heeft Bram pannenkoeken gebakken.', 'Hij heeft zondag pannenkoeken gebakken.'] },
        { nl: 'Hoeveel gram meel heeft Bram zondag gebruikt?', answer: 'Honderd gram.', accept: ['100 gram.', 'Hij heeft honderd gram meel gebruikt.', 'Bram heeft honderd gram meel gebruikt.', 'Honderd gram meel.', 'Hij heeft 100 gram meel gebruikt.'] },
        { nl: 'Hoe maakt Lotte thee?', answer: 'Lotte maakt thee met de waterkoker.', accept: ['Met de waterkoker.', 'Zij maakt thee met de waterkoker.', 'Met een waterkoker.', 'Zij maakt de thee met de waterkoker.'] },
        { nl: 'Kookt Bram nu beter dan vroeger?', answer: 'Ja, Bram kookt nu beter dan vroeger.', accept: ['Ja.', 'Ja, hij kookt nu beter.', 'Ja, hij kookt beter dan vroeger.', 'Ja, Bram kookt nu beter.', 'Ja, nu kookt hij beter dan vroeger.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite each sentence as the cue says: vraag (make it a question), geen (make it negative), gisteren (say it in the perfect tense, starting with gisteren), meervoud (make the subject plural), groter (say it in one sentence with a comparative and dan), bevel (make it a command, without a subject).',
      items: [
        { nl: 'Je roert het deeg goed.', task: 'bevel', answer: 'Roer het deeg goed.', accept: ['Roer het deeg goed!'] },
        { nl: 'Bram bakt pannenkoeken.', task: 'gisteren', answer: 'Gisteren heeft Bram pannenkoeken gebakken.', accept: ['Bram heeft gisteren pannenkoeken gebakken.'] },
        { nl: 'De pannenkoek is kapot.', task: 'meervoud', answer: 'De pannenkoeken zijn kapot.' },
        { nl: 'Bram kookt goed. Lotte kookt heel goed.', task: 'groter', answer: 'Lotte kookt beter dan Bram.' },
        { nl: 'Er is suiker in het deeg.', task: 'geen', answer: 'Er is geen suiker in het deeg.' },
        { nl: 'Bram mengt het meel en de melk.', task: 'vraag', answer: 'Mengt Bram het meel en de melk?' },
        { nl: 'Lotte schilt een appel.', task: 'gisteren', answer: 'Gisteren heeft Lotte een appel geschild.', accept: ['Lotte heeft gisteren een appel geschild.'] },
      ],
    },
  ],
};
