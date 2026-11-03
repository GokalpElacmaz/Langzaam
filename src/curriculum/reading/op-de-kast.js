// Lesson 76 · B1 · op-de-kast — Het boek ligt op de kast
// Reading part: the delivery e-mail and assembly instructions for the bookcase Tom ordered from a webshop in Nederland, his complaint and the shop's reply. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'De kast komt in drie dozen',
    instruction: 'Exam style, B1: before the move, Tom orders a bookcase, a lamp and a mirror from a webshop in Nederland. Here is the shop’s e-mail with the instructions, then what Tom writes when something is missing, and the shop’s answer. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch every leg, zet and hang, and every onder, boven, tussen and tegen. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      { nl: 'Beste Tom, bedankt voor je bestelling bij onze winkel in Nederland: een boekenkast met vijf planken, een lamp en een spiegel. Wij brengen de bestelling op zaterdag 4 oktober tussen negen en twaalf uur naar je appartement in Leuven. Ben je dan niet thuis? Stuur ons dan een bericht, dan komen wij op een dag die jij kiest. De boekenkast komt in drie dozen; de planken liggen in de grootste doos. Hier lees je hoe je de kast maakt.', en: 'Dear Tom, thank you for your order at our shop in the Netherlands: a bookcase with five shelves, a lamp and a mirror. We bring the order to your flat in Leuven on Saturday 4 October between nine and twelve. Are you not at home then? Then send us a message, and we will come on a day you choose. The bookcase comes in three boxes; the shelves are in the biggest box. Here you can read how to build the bookcase.' },
      { nl: 'Voor je begint: leg alle spullen uit de dozen op de vloer en kijk of je ze hebt: twee lange planken voor links en rechts, vijf korte planken, een dunne plank voor achter, en een zak met acht schroeven. Je hebt een schroevendraaier nodig. Maak de kast met twee mensen: de planken zijn zwaar.', en: 'Before you begin: lay all the parts from the boxes on the floor and check that you have them: two long boards for left and right, five short shelves, a thin board for the back, and a bag with eight screws. You need a screwdriver. Build the bookcase with two people: the boards are heavy.' },
      { nl: 'Stap 1: leg de twee lange planken op de vloer, op een lege doos: dan gaat de vloer niet kapot. Stap 2: zet één korte plank tussen de lange planken, beneden. Zet dan nog een korte plank boven. Daar komen de schroeven in: twee aan elke kant. Maak ze vast met de schroevendraaier. Stap 3: hang de drie korte planken die je nog hebt in het midden, tussen de plank beneden en de plank boven. Je kiest hoe hoog.', en: 'Step 1: lay the two long boards on the floor, on an empty box: then the floor does not get damaged. Step 2: put one short shelf between the long boards, at the bottom. Then put another short shelf at the top. That is where the screws go in: two on each side. Tighten them with the screwdriver. Step 3: hang the three remaining short shelves in the middle, between the bottom shelf and the top shelf. You choose how high.' },
      { nl: 'Stap 4: leg de dunne plank achter tegen de kast en maak hem vast. Zet de kast nu tegen de muur. Hang de kast niet aan de muur: zij is te zwaar. Zet geen zware dozen boven op de kast, en leg de zware boeken beneden. Klaar! Nu kunnen de boeken in de kast.', en: 'Step 4: lay the thin board against the back of the bookcase and fix it. Now stand the bookcase against the wall. Do not hang the bookcase on the wall: it is too heavy. Do not put heavy boxes on top of the bookcase, and put the heavy books at the bottom. Done! Now the books can go in the bookcase.' },
      { nl: 'Tom schrijft aan de winkel: Dag, de kast staat nu in mijn woonkamer, tegen de muur links van het raam. Bram en Lotte hebben mij geholpen. Maar: in de zak zaten maar zes schroeven, en ik heb er acht nodig. De plank boven staat nu niet goed. Ook de spiegel is nog niet gekomen: in de doos zat de lamp, maar geen spiegel. Kunnen jullie mij de schroeven en de spiegel sturen? Tom', en: 'Tom writes to the shop: Hello, the bookcase is now in my living room, against the wall to the left of the window. Bram and Lotte helped me. But: there were only six screws in the bag, and I need eight. The top shelf is not right now. The mirror has not arrived either: the lamp was in the box, but no mirror. Can you send me the screws and the mirror? Tom' },
      { nl: 'Het antwoord van de winkel: Beste Tom, dat is niet goed, en wij helpen je snel. Wij sturen je vandaag nog een zak met schroeven; morgen liggen ze in je brievenbus. De spiegel ligt nog bij ons; hij komt dinsdag tussen twee en vier uur. Zet de boeken nog niet in de kast voor de schroeven er zijn. Je betaalt ook 10 euro minder: dat geld krijg je volgende week. Nog een vraag? Bel ons, wij helpen je graag.', en: 'The shop’s answer: Dear Tom, that is not right, and we will help you quickly. We are sending you a bag of screws today; tomorrow they will be in your letterbox. The mirror is still with us; it comes on Tuesday between two and four. Do not put the books in the bookcase before the screws are there. You also pay 10 euros less: you get that money next week. Another question? Call us, we are glad to help.' },
    ],
    glossary: [
      { nl: 'schroeven', en: 'screws (de schroef)' },
      { nl: 'schroevendraaier', en: 'screwdriver (de schroevendraaier)' },
      { nl: 'vast', en: 'maak vast: fix, fasten, tighten' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een bericht van een winkel', 'een brief van de stad', 'een bericht van Tom aan Emma'], answer: 'een bericht van een winkel' },
      { paragraph: 0, nl: 'Wanneer brengt de winkel de bestelling?', answer: 'Op zaterdag 4 oktober, tussen negen en twaalf uur.', accept: ['Zaterdag 4 oktober.', 'Op 4 oktober.', 'Op zaterdag 4 oktober.', 'Tussen negen en twaalf uur.', 'Op zaterdag tussen negen en twaalf uur.', 'Op zaterdag 4 oktober tussen negen en twaalf uur.', 'Zaterdag 4 oktober tussen negen en twaalf uur.'] },
      { paragraph: 1, nl: 'Wat heb je nodig om de kast te maken?', answer: 'Een schroevendraaier.', accept: ['Je hebt een schroevendraaier nodig.', 'Een schroevendraaier en twee mensen.', 'Een schroevendraaier', 'Ik heb een schroevendraaier nodig.'] },
      { paragraph: 1, nl: 'Je maakt de kast het best met twee mensen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
      { paragraph: 2, nl: 'Waar leg je de twee lange planken?', answer: 'Op de vloer, op een lege doos.', accept: ['Op een lege doos.', 'Op de vloer.', 'Je legt ze op de vloer, op een lege doos.', 'Op een doos.', 'Je legt ze op een lege doos.', 'Op de vloer op een lege doos.'] },
      { paragraph: 3, nl: 'Waarom mag je de kast niet aan de muur hangen?', choices: ['Zij is te zwaar.', 'De muur is te dun.', 'De schroeven zijn te kort.'], answer: 'Zij is te zwaar.' },
      { paragraph: 3, nl: 'Waar leg je de zware boeken?', answer: 'Beneden.', accept: ['Beneden in de kast.', 'Je legt de zware boeken beneden.', 'De zware boeken leg je beneden.', 'Beneden, niet boven.', 'Ik leg ze beneden.'] },
      { paragraph: 4, nl: 'Wat wil Tom van de winkel?', choices: ['de schroeven en de spiegel', 'een nieuwe kast', 'zijn geld'], answer: 'de schroeven en de spiegel' },
      { paragraph: 4, nl: 'Hoeveel schroeven zaten er in de zak?', answer: 'Zes.', accept: ['Maar zes.', 'Er zaten zes schroeven in de zak.', '6.', 'Er zaten er zes in de zak.'] },
      { paragraph: 4, nl: 'De lamp is nog niet gekomen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 5, nl: 'Wanneer komt de spiegel?', answer: 'Dinsdag, tussen twee en vier uur.', accept: ['Dinsdag.', 'Op dinsdag.', 'Op dinsdag tussen twee en vier uur.', 'Hij komt dinsdag tussen twee en vier uur.', 'Tussen twee en vier uur.', 'Dinsdag tussen twee en vier uur.'] },
      { paragraph: 5, nl: 'Hoeveel geld krijgt Tom van de winkel?', answer: '10 euro.', accept: ['Tien euro.', 'Hij krijgt 10 euro.', 'Tom betaalt 10 euro minder.', 'Hij betaalt 10 euro minder.', '10 euro', 'Hij krijgt tien euro.', 'Hij krijgt 10 euro volgende week.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'In een boekenkast staan de boeken op een … .', answer: 'de plank', accept: ['plank', 'een plank', 'planken', 'de planken'] },
        { nl: 'Hoe heet de tafel waar Tom ’s avonds bij het raam aan werkt?', answer: 'het bureau', accept: ['bureau', 'een bureau'] },
        { nl: 'Lotte geeft Tom een cadeau voor zijn appartement: het is groen, staat in de hoek en heeft water nodig.', answer: 'de plant', accept: ['plant', 'een plant'] },
        { nl: 'Daar zet je bloemen in, met water.', answer: 'de vaas', accept: ['vaas', 'een vaas'] },
        { nl: 'Alle dozen van Tom zitten vol met zijn … : boeken, kleren, borden en lampen.', answer: 'de spullen', accept: ['spullen'] },
        { nl: 'Je jas, je broek en je trui samen: dat zijn je … .', answer: 'de kleren', accept: ['kleren'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks: with the right position verb (liggen, staan, hangen), with daar, with an object pronoun, or in the perfect tense starting with gisteren. Keep the meaning.',
      items: [
        { nl: 'De sleutel is op de koelkast.', task: 'Zeg het met liggen', answer: 'De sleutel ligt op de koelkast.' },
        { nl: 'De lamp is boven de tafel.', task: 'Zeg het met hangen', answer: 'De lamp hangt boven de tafel.' },
        { nl: 'De boekenkast is tegen de muur.', task: 'Zeg het met staan', answer: 'De boekenkast staat tegen de muur.' },
        { nl: 'Mijn bureau staat bij het raam. Ik zit ’s avonds bij het raam.', task: 'Zeg de tweede zin met daar', answer: 'Daar zit ik ’s avonds.', accept: ['Ik zit daar ’s avonds.', 'Ik zit ’s avonds daar.'] },
        { nl: 'Lotte zet de boeken in de kast.', task: 'Zeg het met ze', answer: 'Lotte zet ze in de kast.' },
        { nl: 'Tom zet de lamp naast het bed.', task: 'Zeg het met gisteren (voltooide tijd)', answer: 'Gisteren heeft Tom de lamp naast het bed gezet.', accept: ['Tom heeft gisteren de lamp naast het bed gezet.'] },
        { nl: 'Bram hangt de spiegel op.', task: 'Zeg het met gisteren (voltooide tijd)', answer: 'Gisteren heeft Bram de spiegel opgehangen.', accept: ['Bram heeft gisteren de spiegel opgehangen.'] },
        { nl: 'Tom pakt de dozen uit.', task: 'Zeg het met gisteren (voltooide tijd)', answer: 'Gisteren heeft Tom de dozen uitgepakt.', accept: ['Tom heeft gisteren de dozen uitgepakt.'] },
      ],
    },
  ],
};
