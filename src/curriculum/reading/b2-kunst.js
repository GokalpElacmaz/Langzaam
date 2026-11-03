// Lesson 176 · B2 · b2-kunst — Een meesterwerk op de veiling
// Reading part: a newspaper article about an auction in the Netherlands where a million-euro portrait turns out to be a forgery (Dutch setting).
const reading = {
  type: 'reading', title: 'Een miljoen voor een vervalsing',
  instruction: 'The week after the gallery opening, Sofie reads a long article in a newspaper from the Netherlands about the auction, and finds herself quoted at the end. Read it one paragraph at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch who says what, and what each expert found.',
  paragraphs: [
    {
      nl: 'Een miljoen voor een vervalsing. Vorige week dinsdag werd in een veilinghuis in Nederland een portret van rond 1650 verkocht voor één miljoen euro. De zaal was vol: mensen die kunst kopen, handelaars, journalisten en ook nieuwsgierige toeristen. Het bieden begon bij 300.000 euro en was na vier minuten klaar. De koper, een man die aan de telefoon bood en zijn naam niet wilde geven, kreeg een applaus. Een week later lacht niemand meer: het portret is een vervalsing.',
      en: 'A million for a forgery. Last Tuesday a portrait from around 1650 was sold at an auction house in the Netherlands for one million euros. The room was full: people who buy art, dealers, journalists and also curious tourists. The bidding started at 300,000 euros and was over after four minutes. The buyer, a man who bid by telephone and did not want to give his name, got a round of applause. A week later nobody is laughing any more: the portrait is a forgery.',
    },
    {
      nl: 'Het schilderij toont een jonge vrouw met een boek, voor een donkere muur. Volgens de catalogus van het veilinghuis was het een werk dat niemand kende, van een beroemde meester uit Antwerpen, en het had honderd jaar lang bij één familie aan de muur gehangen. Het veilinghuis had het werk zes maanden onderzocht: de verf, het doek, de handtekening. Alles klopte, zei de directeur op de avond van de veiling. Twee critici in de zaal geloofden het toen al niet. Het licht op het gezicht was te mooi, zei een van hen, en de hand met het boek was te slecht geschilderd voor zo een grote meester.',
      en: 'The painting shows a young woman with a book, in front of a dark wall. According to the auction house’s catalogue it was a work nobody knew, by a famous master from Antwerp, and it had hung on the wall of one family for a hundred years. The auction house had examined the work for six months: the paint, the canvas, the signature. Everything was right, said the director on the evening of the auction. Two critics in the room did not believe it even then. The light on the face was too beautiful, said one of them, and the hand with the book was too badly painted for such a great master.',
    },
    {
      nl: 'Het onderzoek dat daarna kwam, was kort. Een expert van een museum in de stad vroeg om één foto van de achterkant van het doek. Daarop stond een klein nummer, geschreven met een pen die pas sinds 1960 gemaakt wordt. De expert vroeg daarna een stukje verf, en in het laboratorium zag hij dat er in de witte verf een stof zat die in 1650 nog niet gebruikt werd. Het doek is misschien oud, zegt de expert, maar het schilderij is niet ouder dan vijftig jaar. Iemand heeft een oud doek gekocht en er een nieuw schilderij op gezet.',
      en: 'The investigation that followed was short. An expert from a museum in the city asked for one photo of the back of the canvas. On it was a small number, written with a pen that has only been made since 1960. The expert then asked for a small piece of paint, and in the laboratory he saw that the white paint contained a substance that was not yet used in 1650. The canvas may be old, says the expert, but the painting is not older than fifty years. Somebody bought an old canvas and put a new painting on it.',
    },
    {
      nl: 'Hoe kon het veilinghuis dit niet zien? Dat is de vraag die iedereen nu heeft. De directeur zegt dat zijn mensen naar de verf en de handtekening hebben gekeken, maar niet naar de achterkant van het doek, omdat het werk in een zware oude lijst zat die zij niet wilden openen. Dat is geen goede reden, zegt de expert van het museum: wie een miljoen vraagt, moet de lijst openen. Critici spreken ook over het geld. Hoe hoger de prijs, hoe minder mensen zeggen wat zij denken. Niemand wil de eerste zijn die zegt: dit meesterwerk is een vervalsing.',
      en: 'How could the auction house not see this? That is the question everyone is asking now. The director says that his people looked at the paint and the signature, but not at the back of the canvas, because the work was in a heavy old frame that they did not want to open. That is not a good reason, says the museum’s expert: anyone asking a million must open the frame. Critics also talk about the money. The higher the price, the fewer people say what they think. Nobody wants to be the first to say: this masterpiece is a forgery.',
    },
    {
      nl: 'Voor de koper heeft het verhaal een goed einde. Het veilinghuis betaalt het miljoen terug, en het portret gaat naar de politie, die wil weten wie het heeft gemaakt en wie het heeft verkocht. De man die het schilderij verkocht, zegt dat hij van niets wist: hij had het schilderij van zijn vader gekregen, en zijn vader had het in 1975 gekocht van een handelaar die al lang niet meer in leven is. Of dat waar is, onderzoekt de politie nu.',
      en: 'For the buyer the story has a good ending. The auction house is paying the million back, and the portrait goes to the police, who want to know who made it and who sold it. The man who sold the painting says he knew nothing: he had got the painting from his father, and his father had bought it in 1975 from a dealer who has long been dead. Whether that is true, the police are now investigating.',
    },
    {
      nl: 'Het echte werk van de meester hangt nu in een museum, waar het na een lange restauratie weer te zien is. Het is een stilleven, geen portret, en het is kleiner dan veel mensen denken. Aan de restauratie werd drie jaar gewerkt: oude lagen vuil en gele vernis werden met veel geduld verwijderd, en een scheur in het doek werd gerepareerd. Het museum denkt dat er dit jaar meer mensen komen dan in andere jaren. Een vervalsing in het nieuws is goed voor het origineel, lacht de directeur van het museum: iedereen wil het nu zien.',
      en: 'The master’s real work now hangs in a museum, where it can be seen again after a long restoration. It is a still life, not a portrait, and it is smaller than many people think. The restoration took three years of work: old layers of dirt and yellow varnish were removed with great patience, and a tear in the canvas was repaired. The museum thinks more people will come this year than in other years. A forgery in the news is good for the original, laughs the museum’s director: everyone wants to see it now.',
    },
    {
      nl: 'En de kunstenaars van vandaag? Sofie Claes, een jonge schilder uit Antwerpen die deze maand haar eerste werk in een galerie toont, vindt het verhaal grappig. Mijn schetsen en aquarellen kosten tussen de honderd en de vijfhonderd euro, zegt zij. Niemand zal er een vervalsing van maken, want dat is meer werk dan ze kosten. Maar ze zijn echt, en de mensen die ze kopen, kopen ze omdat ze ze mooi vinden, niet omdat ze hopen dat ze er later een miljoen voor krijgen. Dat is misschien de les van deze week: kijk naar het schilderij, niet naar de prijs.',
      en: 'And today’s artists? Sofie Claes, a young painter from Antwerp who is showing her first work in a gallery this month, finds the story funny. My sketches and watercolours cost between a hundred and five hundred euros, she says. Nobody will make a forgery of them, because that is more work than they cost. But they are real, and the people who buy them buy them because they find them beautiful, not because they hope to get a million for them later. That is perhaps the lesson of this week: look at the painting, not at the price.',
    },
  ],
  glossary: [
    { nl: 'veilinghuis', en: 'auction house (het veilinghuis)' },
    { nl: 'catalogus', en: 'catalogue (de catalogus)' },
    { nl: 'achterkant', en: 'back, reverse side (de achterkant)' },
    { nl: 'lijst', en: 'here: picture frame (de lijst; also: list)' },
    { nl: 'vernis', en: 'varnish (de vernis)' },
    { nl: 'scheur', en: 'tear, rip (de scheur)' },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een artikel in een krant', 'een brief van een veilinghuis', 'een verslag van de politie'], answer: 'een artikel in een krant' },
    { paragraph: 0, nl: 'Hoeveel betaalde de koper voor het portret?', answer: 'Eén miljoen euro.', accept: ['Een miljoen euro.', 'Een miljoen.', 'Hij betaalde één miljoen euro.', '1.000.000 euro.', 'De koper betaalde een miljoen euro.', 'Hij betaalde een miljoen.'] },
    { paragraph: 1, nl: 'Wat toont het schilderij?', answer: 'Een jonge vrouw met een boek, voor een donkere muur.', accept: ['Een jonge vrouw met een boek.', 'Het toont een jonge vrouw met een boek.', 'Een vrouw met een boek voor een donkere muur.', 'Het schilderij toont een jonge vrouw met een boek, voor een donkere muur.', 'Een jonge vrouw met een boek voor een donkere muur.', 'Een vrouw met een boek.'] },
    { paragraph: 1, nl: 'Wat dachten twee critici op de avond van de veiling?', choices: ['dat het schilderij niet echt was', 'dat de prijs te laag was', 'dat de zaal te vol was'], answer: 'dat het schilderij niet echt was' },
    { paragraph: 2, nl: 'Wat stond er op de achterkant van het doek?', answer: 'Een klein nummer, geschreven met een pen die pas sinds 1960 gemaakt wordt.', accept: ['Een klein nummer.', 'Een nummer.', 'Een klein nummer, geschreven met een pen van na 1960.', 'Er stond een klein nummer op.', 'Een klein nummer, met een pen geschreven.', 'Een klein nummer dat met een nieuwe pen geschreven was.'] },
    { paragraph: 2, nl: 'Hoe oud is het schilderij volgens de expert?', answer: 'Niet ouder dan vijftig jaar.', accept: ['Vijftig jaar of minder.', 'Het is niet ouder dan vijftig jaar.', 'Niet ouder dan 50 jaar.', 'Het schilderij is niet ouder dan vijftig jaar.', 'Het is niet ouder dan 50 jaar.'] },
    { paragraph: 3, nl: 'Waarom keek het veilinghuis niet naar de achterkant van het doek?', choices: ['omdat het de zware oude lijst niet wilde openen', 'omdat de familie dat niet wilde', 'omdat de foto’s niet goed waren'], answer: 'omdat het de zware oude lijst niet wilde openen' },
    { paragraph: 3, nl: '“Hoe hoger de prijs, hoe minder mensen zeggen wat zij denken.” Wat wil de krant daarmee zeggen?', choices: ['bij een hoge prijs zegt niemand dat het een vervalsing is', 'bij een hoge prijs denkt niemand na', 'dure kunst is altijd echt'], answer: 'bij een hoge prijs zegt niemand dat het een vervalsing is' },
    { paragraph: 4, nl: 'Wat doet het veilinghuis met het miljoen?', answer: 'Het betaalt het miljoen terug aan de koper.', accept: ['Het betaalt het terug.', 'Het veilinghuis betaalt het miljoen terug.', 'Het betaalt het geld terug aan de koper.', 'Het betaalt het miljoen terug.', 'Het veilinghuis betaalt het terug aan de koper.'] },
    { paragraph: 4, nl: 'De vader van de man die het schilderij verkocht, wist dat het een vervalsing was.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
    { paragraph: 5, nl: 'Hoe lang werd er aan de restauratie gewerkt?', answer: 'Drie jaar.', accept: ['3 jaar.', 'Er werd drie jaar aan gewerkt.', 'Aan de restauratie werd drie jaar gewerkt.', 'Er werd drie jaar aan de restauratie gewerkt.'] },
    { paragraph: 5, nl: 'Wat vindt de directeur van het museum van het nieuws?', choices: ['hij vindt het goed voor het origineel', 'hij vindt het slecht voor het museum', 'hij is boos op het veilinghuis'], answer: 'hij vindt het goed voor het origineel' },
    { paragraph: 6, nl: 'Hoeveel kosten de schetsen en aquarellen van Sofie?', answer: 'Tussen de honderd en de vijfhonderd euro.', accept: ['Tussen honderd en vijfhonderd euro.', 'Tussen 100 en 500 euro.', 'Ze kosten tussen de honderd en de vijfhonderd euro.', 'Tussen de 100 en de 500 euro.', 'Zij kosten tussen honderd en vijfhonderd euro.'] },
    { paragraph: 6, nl: 'Wat is volgens Sofie de les van deze week?', answer: 'Kijk naar het schilderij, niet naar de prijs.', accept: ['Dat je naar het schilderij moet kijken, niet naar de prijs.', 'Kijk naar het schilderij en niet naar de prijs.', 'Je moet naar het schilderij kijken, niet naar de prijs.', 'Naar het schilderij kijken, niet naar de prijs.', 'Kijk naar het schilderij, niet naar de prijs ervan.'] },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
    items: [
      { nl: 'Hoe heet een schilderij van het gezicht van een man of een vrouw?', answer: 'het portret', accept: ['portret', 'een portret'] },
      { nl: 'Hoe heet een schilderij van spullen op een tafel: fruit, een fles, bloemen?', answer: 'het stilleven', accept: ['stilleven', 'een stilleven'] },
      { nl: 'Hoe heet de ruimte waar een schilder werkt?', answer: 'het atelier', accept: ['atelier', 'een atelier'] },
      { nl: 'Hoe heet een schilderij dat door iemand anders gemaakt is, maar dat verkocht wordt als het werk van een beroemde meester?', answer: 'de vervalsing', accept: ['vervalsing', 'een vervalsing'] },
      { nl: 'Hoe heet een verkoop waarbij het kunstwerk gaat naar wie het meeste geld biedt?', answer: 'de veiling', accept: ['veiling', 'een veiling'] },
      { nl: 'Hoe heet iemand die in de krant schrijft wat hij van kunst, boeken of films vindt?', answer: 'de criticus', accept: ['criticus', 'een criticus'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'De galerie verkoopt het portret voor een miljoen.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het portret wordt door de galerie voor een miljoen verkocht.', accept: ['Het portret wordt voor een miljoen door de galerie verkocht.', 'Het portret wordt voor een miljoen verkocht door de galerie.', 'Het portret wordt door de galerie verkocht voor een miljoen.'] },
      { nl: 'Een expert heeft het schilderij onderzocht.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het schilderij is door een expert onderzocht.', accept: ['Het schilderij is onderzocht door een expert.', 'Het schilderij werd door een expert onderzocht.', 'Het schilderij werd onderzocht door een expert.'] },
      { nl: 'Het origineel hangt in een museum. Daar is het na een restauratie weer mooi.', task: 'Zeg het in één zin, met waar', answer: 'Het origineel hangt in een museum, waar het na een restauratie weer mooi is.', accept: ['Het origineel hangt in een museum waar het na een restauratie weer mooi is.'] },
      { nl: 'De expert zei: “Het schilderij is een vervalsing.”', task: 'Zeg het in de indirecte rede, met zei dat', answer: 'De expert zei dat het schilderij een vervalsing was.', accept: ['De expert zei dat het schilderij een vervalsing is.'] },
      { nl: 'Het schilderij is lelijk. Toch wordt het voor een miljoen verkocht.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel het schilderij lelijk is, wordt het voor een miljoen verkocht.', accept: ['Het schilderij wordt voor een miljoen verkocht, hoewel het lelijk is.', 'Hoewel het schilderij lelijk is, wordt het toch voor een miljoen verkocht.', 'Het schilderij wordt voor een miljoen verkocht hoewel het lelijk is.'] },
      { nl: 'Het abstracte werk van Sofie is mooi. Haar portretten zijn minder mooi.', task: 'Zeg het in één zin, met mooier dan', answer: 'Het abstracte werk van Sofie is mooier dan haar portretten.', accept: ['Haar abstracte werk is mooier dan haar portretten.', 'Het abstracte werk van Sofie is mooier dan de portretten.', 'Het abstracte werk van Sofie is mooier dan haar portretten zijn.'] },
    ],
  },
];

export default { reading, dutchOnly };
