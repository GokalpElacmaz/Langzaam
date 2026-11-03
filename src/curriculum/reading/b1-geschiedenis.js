// Lesson 129 · B1 · b1-geschiedenis — Een zondag in het museum
// Reading part: the visitor information page of the history museum Tom and Noor visit in the Netherlands. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Welkom in het museum',
    instruction: 'Tom and Noor take the train to a history museum in the Netherlands for Noor’s schoolwork. This is the museum’s information page for visitors. Read it one section at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the dates and the rules for visitors.',
    paragraphs: [
      {
        nl: 'Welkom in het museum van de geschiedenis. Het museum is open van dinsdag tot zondag, van tien tot vijf uur. Op maandag is het gesloten. Een ticket kost 12 euro; kinderen tot 18 jaar en studenten betalen niets. Elke zondag om twee uur is er een rondleiding met een gids. Hier leest u wat er in de vijf zalen te zien is.',
        en: 'Welcome to the museum of history. The museum is open from Tuesday to Sunday, from ten to five. On Monday it is closed. A ticket costs 12 euros; children up to 18 and students pay nothing. Every Sunday at two there is a guided tour with a guide. Here you can read what there is to see in the five rooms.',
      },
      {
        nl: 'Zaal 1: de tijd van de piramides. In deze zaal ligt een graf van meer dan 3.000 jaar oud. Het werd in 1925 door een archeoloog uit Nederland opgegraven, ver weg, in een warm land aan de zee. In het graf lagen een kroon, twee zwaarden en veel potten. De archeoloog schreef alles op wat hij vond; zijn boek ligt naast het graf. In deze zaal mag u geen foto’s maken, want het licht is slecht voor de oude spullen.',
        en: 'Room 1: the time of the pyramids. In this room lies a tomb more than 3,000 years old. It was dug up in 1925 by an archaeologist from the Netherlands, far away, in a warm country by the sea. In the tomb lay a crown, two swords and many pots. The archaeologist wrote down everything he found; his book lies next to the tomb. In this room you may not take photos, because the light is bad for the old objects.',
      },
      {
        nl: 'Zaal 2: de ridders. In de middeleeuwen was er vaak strijd tussen de ridders. Een ridder had een zwaard en een helm, en hij reed op een paard. U ziet hier de kleren van een ridder, die meer dan dertig kilo zwaar zijn, en een lang zwaard. Kinderen mogen de helm van de ridder opzetten. Het kleine kasteel in de zaal toont hoe een kasteel van toen was: met een hoge muur, een toren en water rond het kasteel.',
        en: 'Room 2: the knights. In the Middle Ages there was often fighting between the knights. A knight had a sword and a helmet, and he rode a horse. Here you see the clothes of a knight, which weigh more than thirty kilos, and a long sword. Children may put on the knight’s helmet. The small castle in the room shows what a castle of that time was like: with a high wall, a tower and water around the castle.',
      },
      {
        nl: 'Zaal 3: de slag. Het grootste schilderij van het museum is zo breed als een hele muur. Het toont een slag uit 1600: twee legers, duizenden soldaten en honderden paarden. Het schilderij werd tweehonderd jaar na de slag geschilderd, door een schilder die de slag dus nooit gezien had. Naast het schilderij ligt de kroon van een koningin uit die tijd. De kroon is meer dan 400 jaar oud. Zij werd nooit gestolen, hoewel er in het museum al drie keer werd ingebroken.',
        en: 'Room 3: the battle. The biggest painting in the museum is as wide as a whole wall. It shows a battle from 1600: two armies, thousands of soldiers and hundreds of horses. The painting was painted two hundred years after the battle, by a painter who therefore had never seen the battle. Next to the painting lies the crown of a queen from that time. The crown is more than 400 years old. It was never stolen, although the museum has been broken into three times already.',
      },
      {
        nl: 'Zaal 4: uitvindingen. Wie heeft de lamp uitgevonden? En de fiets, de telefoon en de trein? In deze zaal staan twintig uitvindingen die ons leven veranderd hebben. De oudste is een bril uit 1500, de nieuwste een computer uit 1980. Bij elke uitvinding leest u wie ze heeft uitgevonden en wanneer. Kinderen krijgen aan de ingang een papier met tien vragen; wie alle antwoorden vindt, krijgt in de winkel van het museum een klein cadeau.',
        en: 'Room 4: inventions. Who invented the lamp? And the bicycle, the telephone and the train? In this room stand twenty inventions that have changed our lives. The oldest is a pair of glasses from 1500, the newest a computer from 1980. At each invention you read who invented it and when. Children get a sheet with ten questions at the entrance; whoever finds all the answers gets a small present in the museum shop.',
      },
      {
        nl: 'Zaal 5: revolutie en vrede. Deze zaal vertelt over de revoluties van de laatste 250 jaar. In 1830 werd België na een revolutie onafhankelijk van Nederland. Daarna kwam er vrede tussen de twee landen. De zaal eindigt met de twee grote oorlogen van de vorige eeuw en met de vrede in Europa sinds 1945. Bij de uitgang kan u op een groot scherm schrijven wat u van het museum vond.',
        en: 'Room 5: revolution and peace. This room tells about the revolutions of the last 250 years. In 1830 Belgium became independent from the Netherlands after a revolution. After that came peace between the two countries. The room ends with the two great wars of the last century and with the peace in Europe since 1945. At the exit you can write on a big screen what you thought of the museum.',
      },
      {
        nl: 'Goed om te weten. Het museum ligt op vijf minuten van het station. Er is een café met een terras in de tuin, en u mag uw eigen eten meenemen. Jassen en grote tassen laat u aan de ingang achter. Komt u met een groep van een school? Bel dan eerst 020 123 45 67: voor groepen is er een gids, en de kinderen krijgen het papier met vragen in het Nederlands of in het Engels.',
        en: 'Good to know. The museum is five minutes from the station. There is a café with a terrace in the garden, and you may bring your own food. Coats and big bags you leave at the entrance. Are you coming with a school group? Then call 020 123 45 67 first: for groups there is a guide, and the children get the question sheet in Dutch or in English.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['de website van een museum', 'een brief van een school', 'een stuk in de krant'], answer: 'de website van een museum' },
      { paragraph: 0, nl: 'Hoeveel betaalt een kind van tien jaar voor een ticket?', answer: 'Niets.', accept: ['Het betaalt niets.', 'Een kind betaalt niets.', 'Kinderen tot 18 jaar betalen niets.', '0 euro.', 'Nul euro.', 'Een kind van tien jaar betaalt niets.'] },
      { paragraph: 1, nl: 'Door wie werd het graf opgegraven?', answer: 'Door een archeoloog uit Nederland.', accept: ['Een archeoloog uit Nederland.', 'Het werd door een archeoloog uit Nederland opgegraven.', 'Door een archeoloog.', 'Het werd opgegraven door een archeoloog uit Nederland.', 'Het werd in 1925 door een archeoloog uit Nederland opgegraven.'] },
      { paragraph: 1, nl: 'Waarom mag u in zaal 1 geen foto’s maken?', answer: 'Omdat het licht slecht is voor de oude spullen.', accept: ['Het licht is slecht voor de oude spullen.', 'Omdat het licht slecht is voor de spullen.', 'Want het licht is slecht voor de oude spullen.', 'Omdat het licht slecht is.', 'Omdat licht slecht is voor de oude spullen.'] },
      { paragraph: 2, nl: 'Kinderen mogen het zwaard van de ridder in hun handen nemen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 2, nl: 'Wat toont het kleine kasteel in de zaal?', answer: 'Hoe een kasteel van toen was.', accept: ['Het toont hoe een kasteel van toen was.', 'Hoe een kasteel in de middeleeuwen was.', 'Een kasteel van toen, met een muur, een toren en water.', 'Hoe de kastelen van toen waren.', 'Hoe een kasteel was in de middeleeuwen.'] },
      { paragraph: 3, nl: 'Wanneer werd het schilderij van de slag geschilderd?', answer: 'Tweehonderd jaar na de slag.', accept: ['200 jaar na de slag.', 'Het werd tweehonderd jaar na de slag geschilderd.', 'Tweehonderd jaar later.', '200 jaar later.', 'In 1800.', 'Tweehonderd jaar na de slag, door een schilder die de slag nooit gezien had.'] },
      { paragraph: 3, nl: 'Er werd al drie keer in het museum ingebroken.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
      { paragraph: 4, nl: 'Wat krijgen kinderen aan de ingang?', answer: 'Een papier met tien vragen.', accept: ['Een papier met vragen.', 'Zij krijgen een papier met tien vragen.', 'Ze krijgen een papier met tien vragen.', 'Tien vragen op een papier.', 'Kinderen krijgen een papier met tien vragen.'] },
      { paragraph: 5, nl: 'Wat gebeurde er in 1830?', answer: 'België werd na een revolutie onafhankelijk van Nederland.', accept: ['België werd onafhankelijk.', 'België werd onafhankelijk van Nederland.', 'Na een revolutie werd België onafhankelijk.', 'Toen werd België onafhankelijk van Nederland.', 'België werd na een revolutie onafhankelijk.', 'Er was een revolutie en België werd onafhankelijk.'] },
      { paragraph: 6, nl: 'Wat wil „Goed om te weten” hier zeggen?', choices: ['dit helpt u bij uw bezoek', 'dit moet u leren', 'dit is een vraag voor de kinderen'], answer: 'dit helpt u bij uw bezoek' },
      { paragraph: 6, nl: 'Wat moet een school doen voor een bezoek met een groep?', answer: 'Eerst bellen.', accept: ['De school moet eerst bellen.', 'Eerst het museum bellen.', 'Bellen naar 020 123 45 67.', 'Zij moet eerst bellen.', 'Ze moet eerst bellen.', 'Eerst bellen naar het museum.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de vrouw met een kroon, die de baas is van een heel land?', answer: 'de koningin', accept: ['koningin', 'een koningin'] },
        { nl: 'Hoe heet de man die in de middeleeuwen met een zwaard en een helm op een paard reed?', answer: 'de ridder', accept: ['ridder', 'een ridder'] },
        { nl: 'Hoe heet iemand die oude graven en oude spullen heeft opgegraven, en er een boek over schrijft?', answer: 'de archeoloog', accept: ['archeoloog', 'een archeoloog'] },
        { nl: 'Hoe heet een grote groep soldaten?', answer: 'het leger', accept: ['leger', 'een leger'] },
        { nl: 'Hoe heet iets dat iemand voor de eerste keer gemaakt heeft, en dat nog niemand kende: de lamp, de telefoon, de fiets?', answer: 'de uitvinding', accept: ['uitvinding', 'een uitvinding'] },
        { nl: 'Hoe heet de tijd zonder oorlog?', answer: 'de vrede', accept: ['vrede'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Een archeoloog heeft het graf opgegraven.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het graf is door een archeoloog opgegraven.', accept: ['Het graf is opgegraven door een archeoloog.', 'Het graf werd door een archeoloog opgegraven.', 'Het graf werd opgegraven door een archeoloog.'] },
        { nl: 'Iemand heeft de lamp uitgevonden.', task: 'Zeg het in de lijdende vorm, met is', answer: 'De lamp is uitgevonden.' },
        { nl: 'Dit is de kroon. Noor vindt haar zo mooi.', task: 'Zeg het in één zin, met die', answer: 'Dit is de kroon die Noor zo mooi vindt.' },
        { nl: 'Noor is geen prinses. Zij woont niet in een kasteel.', task: 'Zeg het anders: Als Noor …, zou …', answer: 'Als Noor een prinses was, zou zij in een kasteel wonen.', accept: ['Als Noor een prinses was, zou ze in een kasteel wonen.', 'Als Noor een prinses zou zijn, zou zij in een kasteel wonen.', 'Als Noor een prinses zou zijn, zou ze in een kasteel wonen.'] },
        { nl: 'Het museum toont elke zondag een film over de ridders.', task: 'Zeg het in de lijdende vorm, met wordt', answer: 'Er wordt elke zondag een film over de ridders getoond.', accept: ['Elke zondag wordt er een film over de ridders getoond.', 'Een film over de ridders wordt elke zondag getoond.', 'Elke zondag wordt een film over de ridders getoond.'] },
        { nl: 'Tom weet niet wie de lamp heeft uitgevonden.', task: 'Zeg het als de vraag van Noor, met wie', answer: 'Wie heeft de lamp uitgevonden?', accept: ['Wie heeft de lamp uitgevonden'] },
      ],
    },
  ],
};
