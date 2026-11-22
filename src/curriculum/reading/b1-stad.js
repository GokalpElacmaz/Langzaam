// Lesson 126 · B1 · b1-stad — Een dag in Gent
// Reading part: the minutes of a neighbourhood evening with the mayor, in the quiet Gent district by the beguinage. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Verslag van de wijk',
    instruction: 'The quiet neighbourhood by the beguinage, where Bram and Karim saw the pavement being renewed, has held its evening with the mayor of Gent. Two neighbours wrote this report and put it through every letterbox. Read it one point at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch what was asked, what was promised, and by when.',
    paragraphs: [
      {
        nl: 'Verslag van de avond met de burgemeester. Op donderdag 12 maart kwamen de mensen van onze wijk samen in de zaal van de school. Er waren 64 buren. De burgemeester van Gent was er ook, met twee mensen van de dienst die voor de straten zorgt. De avond begon om acht uur en eindigde om tien uur. In dit verslag leest u wat er gevraagd werd en wat er beloofd is.',
        en: 'Report of the evening with the mayor. On Thursday 12 March the people of our neighbourhood came together in the hall of the school. There were 64 neighbours. The mayor of Gent was there too, with two people from the service that looks after the streets. The evening began at eight o’clock and ended at ten. In this report you can read what was asked and what has been promised.',
      },
      {
        nl: '1. De voetpaden. Het voetpad rond het begijnhof wordt sinds februari vernieuwd. Die werken zijn op 30 april klaar. Veel buren vroegen naar het voetpad in de laan naast het park. Daar zijn veel tegels kapot, en in januari is er een vrouw van 81 jaar gestruikeld en gevallen. Met een rolstoel kan je er bijna niet door. De burgemeester beloofde dat het voetpad in de laan in september helemaal vernieuwd wordt. De kapotte tegels worden deze maand al vervangen.',
        en: '1. The pavements. The pavement around the beguinage has been under renewal since February. Those works will be finished on 30 April. Many neighbours asked about the pavement in the avenue next to the park. Many tiles are broken there, and in January a woman of 81 tripped and fell there. With a wheelchair you can hardly get through. The mayor promised that the pavement in the avenue will be completely renewed in September. The broken tiles will already be replaced this month.',
      },
      {
        nl: '2. De straatlampen. In de tunnel onder het spoor zijn al sinds december drie straatlampen kapot. ’s Avonds is het er zo donker dat veel mensen er niet meer door willen fietsen. De klacht was al twee keer naar de stad gestuurd, maar zij werd nooit beantwoord. De burgemeester zei dat dit niet had mogen gebeuren. De lampen worden binnen twee weken vervangen, en in de zomer worden de muren van de tunnel wit geschilderd.',
        en: '2. The street lamps. In the tunnel under the railway three street lamps have been broken since December. In the evening it is so dark there that many people no longer want to cycle through it. The complaint had already been sent to the city twice, but it was never answered. The mayor said that this should not have happened. The lamps will be replaced within two weeks, and in summer the walls of the tunnel will be painted white.',
      },
      {
        nl: '3. De speeltuin. De speeltuin achter de school is vorig jaar gesloten, omdat hij te oud was. Voor een nieuwe speeltuin is er een budget van 40.000 euro. De kinderen van de school mogen kiezen wat er komt: zij tekenen in april hun eigen plan. De speeltuin wordt in juli en augustus gebouwd en in september geopend. Een vader vroeg of er ook banken voor de ouders komen. Dat werd beloofd.',
        en: '3. The playground. The playground behind the school was closed last year because it was too old. For a new playground there is a budget of 40,000 euros. The children of the school may choose what goes in it: in April they will draw their own plan. The playground will be built in July and August and opened in September. A father asked whether there will also be benches for the parents. That was promised.',
      },
      {
        nl: '4. Auto’s en toeristen. Sinds de binnenstad voor auto’s gesloten is, zetten veel toeristen hun auto in onze straten. Zij willen de bezienswaardigheden zien: het belfort, de kathedraal en de grachten. Van hier lopen zij in tien minuten naar de binnenstad. Vroeger was onze wijk zo stil als een dorp, zei een man, maar op zaterdag kunnen wij onze eigen auto niet meer voor de deur zetten. De burgemeester legde uit wat er verandert. Wie hier niet woont, mag na 1 juni maar twee uur met zijn auto in de wijk staan. En bij de oude poort worden borden gezet die de toeristen naar de parkeergarage sturen. Daar kost een hele dag 6 euro. Op de plattegrond bij dit verslag ziet u waar de borden komen. Toch was niet iedereen blij. Een vrouw zei dat borden niet genoeg zijn en dat de politie elke zaterdag moet komen kijken.',
        en: '4. Cars and tourists. Since the city centre has been closed to cars, many tourists leave their car in our streets. They want to see the sights: the belfry, the cathedral and the canals. From here they walk to the city centre in ten minutes. Our neighbourhood used to be as quiet as a village, a man said, but on Saturdays we can no longer put our own car in front of the door. The mayor explained what is changing. Anyone who does not live here may, after 1 June, park in the neighbourhood for only two hours. And at the old gate signs will be put up that send the tourists to the car park. A whole day costs 6 euros there. On the street map with this report you can see where the signs will be. Still, not everyone was happy. A woman said that signs are not enough and that the police must come and look every Saturday.',
      },
      {
        nl: '5. De volgende avond. Wij komen weer samen op donderdag 8 oktober, om acht uur in de zaal van de school. Dan vertelt de stad wat er gedaan is en wat nog niet. Hebt u voor die datum een vraag of een klacht? Stuur dan een mail naar de dienst, of bel van maandag tot vrijdag tussen negen en twaalf uur. Dit verslag werd geschreven door twee buren uit de laan en is naar alle huizen van de wijk gebracht.',
        en: '5. The next evening. We come together again on Thursday 8 October, at eight o’clock in the hall of the school. Then the city will tell us what has been done and what has not yet. Do you have a question or a complaint before that date? Then send an e-mail to the service, or phone from Monday to Friday between nine and twelve. This report was written by two neighbours from the avenue and has been taken to all the houses of the neighbourhood.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een verslag van een avond', 'een brief van de burgemeester', 'een stuk in de krant'], answer: 'een verslag van een avond' },
      { paragraph: 0, nl: 'Hoeveel buren waren er op de avond?', answer: 'Er waren 64 buren.', accept: ['64.', '64 buren.', 'Er waren er 64.', 'Er waren 64 buren op de avond.'] },
      { paragraph: 1, nl: 'Wat is er in januari in de laan gebeurd?', answer: 'Een vrouw van 81 jaar is er gestruikeld en gevallen.', accept: ['Een vrouw is er gestruikeld en gevallen.', 'Een vrouw is gestruikeld en gevallen.', 'Een vrouw van 81 jaar is gestruikeld en gevallen.', 'Een vrouw van 81 is er gestruikeld en gevallen.', 'Er is een vrouw gestruikeld en gevallen.', 'Er is een vrouw gevallen.', 'Een vrouw is er gevallen.', 'Een vrouw is gevallen.', 'Een vrouw van 81 jaar is er gevallen.', 'Een vrouw van 81 jaar is gevallen.', 'Een vrouw is er gestruikeld.', 'Een vrouw is gestruikeld.'] },
      { paragraph: 1, nl: 'Het voetpad in de laan wordt deze maand helemaal vernieuwd.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Waarom willen veel mensen ’s avonds niet meer door de tunnel fietsen?', answer: 'Omdat het er zo donker is.', accept: ['Omdat het er donker is.', 'Omdat het er te donker is.', 'Het is er zo donker.', 'Het is er donker.', 'Want het is er zo donker.', 'Omdat het in de tunnel donker is.', 'Omdat het in de tunnel zo donker is.', 'Omdat de straatlampen kapot zijn.', 'Omdat drie straatlampen kapot zijn.', 'Omdat er drie straatlampen kapot zijn.', 'Omdat het er ’s avonds zo donker is.'] },
      { paragraph: 2, nl: '“Dit had niet mogen gebeuren.” Wat bedoelt de burgemeester?', choices: ['De stad had moeten antwoorden.', 'De buren hadden moeten wachten.', 'De lampen waren niet kapot.'], answer: 'De stad had moeten antwoorden.' },
      { paragraph: 3, nl: 'Wie mag kiezen wat er in de nieuwe speeltuin komt?', answer: 'De kinderen van de school mogen kiezen.', accept: ['De kinderen van de school.', 'De kinderen.', 'De kinderen mogen kiezen.', 'De kinderen van de school mogen dat kiezen.', 'De kinderen mogen dat kiezen.', 'De kinderen van de school mogen kiezen wat er komt.', 'De kinderen mogen kiezen wat er komt.'] },
      { paragraph: 3, nl: 'De nieuwe speeltuin wordt door een bedrijf uit Gent gebouwd.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 4, nl: 'Hoe lang mag je na 1 juni met je auto in de wijk staan als je er niet woont?', answer: 'Je mag er maar twee uur staan.', accept: ['Maar twee uur.', 'Twee uur.', '2 uur.', 'Maar 2 uur.', 'Je mag er twee uur staan.', 'Je mag er maar 2 uur staan.', 'Dan mag je er maar twee uur staan.', 'Je mag maar twee uur in de wijk staan.', 'Je mag twee uur in de wijk staan.', 'U mag er maar twee uur staan.'] },
      { paragraph: 4, nl: 'Naar welk gebouw sturen de borden de toeristen?', answer: 'De borden sturen hen naar de parkeergarage.', accept: ['Naar de parkeergarage.', 'De parkeergarage.', 'Naar een parkeergarage.', 'De borden sturen de toeristen naar de parkeergarage.', 'Zij sturen hen naar de parkeergarage.', 'Zij sturen de toeristen naar de parkeergarage.', 'De borden sturen ze naar de parkeergarage.', 'De toeristen worden naar de parkeergarage gestuurd.', 'Zij worden naar de parkeergarage gestuurd.'] },
      { paragraph: 4, nl: 'Wat vindt de vrouw van het plan met de borden?', choices: ['Het is niet genoeg.', 'Het is een goed plan.', 'Het kost te veel.'], answer: 'Het is niet genoeg.' },
      { paragraph: 5, nl: 'Wanneer komen de buren weer samen?', answer: 'Zij komen weer samen op donderdag 8 oktober.', accept: ['Op donderdag 8 oktober.', 'Op 8 oktober.', '8 oktober.', 'Donderdag 8 oktober.', 'Op donderdag 8 oktober om acht uur.', 'Op 8 oktober om acht uur.', 'Zij komen op donderdag 8 oktober weer samen.', 'Zij komen weer samen op 8 oktober.', 'De buren komen weer samen op donderdag 8 oktober.', 'De buren komen weer samen op 8 oktober.', 'In oktober.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de man of vrouw die de baas van een stad is?', answer: 'de burgemeester', accept: ['burgemeester', 'een burgemeester'] },
        { nl: 'Hoe heet het deel van de straat waar je loopt, naast de weg voor de auto’s?', answer: 'het voetpad', accept: ['voetpad', 'een voetpad'] },
        { nl: 'Hoe heet een weg onder een spoor, een rivier of een berg?', answer: 'de tunnel', accept: ['tunnel', 'een tunnel'] },
        { nl: 'Hoe heet de kaart van een stad waarop je alle straten en pleinen ziet?', answer: 'de plattegrond', accept: ['plattegrond', 'een plattegrond'] },
        { nl: 'Hoe heet het gebouw waar honderden auto’s kunnen staan?', answer: 'de parkeergarage', accept: ['parkeergarage', 'een parkeergarage'] },
        { nl: 'Hoe heet een groep huizen rond een kerk, veel kleiner dan een stad?', answer: 'het dorp', accept: ['dorp', 'een dorp'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning. “De lijdende vorm” is the passive.',
      items: [
        { nl: 'De stad vervangt de kapotte straatlampen.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De kapotte straatlampen worden door de stad vervangen.', accept: ['De kapotte straatlampen worden vervangen door de stad.'] },
        { nl: 'Twee buren schreven het verslag.', task: 'Zeg het in de lijdende vorm, met werd … door', answer: 'Het verslag werd door twee buren geschreven.', accept: ['Het verslag werd geschreven door twee buren.'] },
        { nl: 'De burgemeester heeft de nieuwe tunnel geopend.', task: 'Zeg het in de lijdende vorm, met is … door', answer: 'De nieuwe tunnel is door de burgemeester geopend.', accept: ['De nieuwe tunnel is geopend door de burgemeester.'] },
        { nl: 'Ze moeten het voetpad in onze laan vernieuwen.', task: 'Zeg het anders, met moet … worden', answer: 'Het voetpad in onze laan moet vernieuwd worden.', accept: ['Het voetpad in onze laan moet worden vernieuwd.'] },
        { nl: 'Dit is de wijk. Mijn ouders wonen hier.', task: 'Zeg het in één zin, met waar', answer: 'Dit is de wijk waar mijn ouders wonen.' },
        { nl: 'Wij zagen veel in Gent. Alles was mooi.', task: 'Zeg het in één zin, met alles wat', answer: 'Alles wat wij in Gent zagen, was mooi.', accept: ['Alles wat wij in Gent zagen was mooi.', 'Alles wat wij in Gent gezien hebben, was mooi.', 'Alles wat wij in Gent hebben gezien, was mooi.'] },
      ],
    },
  ],
};
