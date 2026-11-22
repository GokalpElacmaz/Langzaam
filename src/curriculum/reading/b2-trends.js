// Lesson 265 · B2 · b2-trends — Cijfers en trends
// Reading part: a newspaper article on last year's bicycle sales in Nederland — ten-year trend, the curve within a
// year, prices, cargo bikes, who buys e-bikes, a bike repairer's view and next year's forecast (Dutch setting).
const reading = {
  type: 'reading', title: 'Minder fietsen, maar duurdere fietsen',
  instruction: 'Sarah gives Bram’s team this newspaper article about bicycle sales in Nederland, because the Leuven company wants to sell its bikes there too. Read it one section at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the figures closely: what went up, what went down, and by how much.',
  paragraphs: [
    {
      nl: 'Minder fietsen, maar duurdere fietsen. In Nederland zijn vorig jaar 860.000 nieuwe fietsen verkocht. Dat is een daling van 7 procent tegenover het jaar daarvoor, en minder dan ooit in de laatste twintig jaar. Toch hebben de winkels niet minder verdiend: de omzet steeg met 4 procent, tot ongeveer 1,6 miljard euro. Dat blijkt uit de jaarlijkse getallen die de organisatie van de bedrijven die fietsen maken en verkopen, deze week heeft gepubliceerd.',
      en: 'Fewer bikes, but more expensive bikes. In the Netherlands 860,000 new bikes were sold last year. That is a drop of 7 per cent compared with the year before, and fewer than ever in the last twenty years. Yet the shops did not earn less: turnover rose by 4 per cent, to about 1.6 billion euros. That is clear from the annual figures that the organisation of the companies that make and sell bikes published this week.',
    },
    {
      nl: 'Tien jaar lang dezelfde trend. Wie naar de grafiek kijkt, ziet geen pieken, maar een geleidelijk verloop. Op de horizontale as staan de jaren, op de verticale as het aantal verkochte fietsen. Tien jaar geleden werden er nog 1,1 miljoen nieuwe fietsen verkocht, en maar één op de vijf was elektrisch. Sindsdien is het aantal elektrische fietsen dat per jaar verkocht wordt, verdubbeld, terwijl de verkoop van normale fietsen meer dan gehalveerd is. Vorig jaar was voor het eerst meer dan de helft van alle nieuwe fietsen elektrisch.',
      en: 'The same trend for ten years. Anyone who looks at the graph sees no peaks, but a gradual course. The horizontal axis shows the years, the vertical axis the number of bikes sold. Ten years ago 1.1 million new bikes were still sold, and only one in five was electric. Since then the number of electric bikes sold per year has doubled, while sales of ordinary bikes have more than halved. Last year, for the first time, more than half of all new bikes were electric.',
    },
    {
      nl: 'Een jaar met een piek en een dieptepunt. Ook binnen één jaar is het verloop elk jaar hetzelfde. In januari ligt de verkoop op een dieptepunt: in de winter koopt bijna niemand een fiets. Vanaf maart stijgt de verkoop, en in mei en juni is er een piek. In die twee maanden wordt bijna een kwart van alle fietsen van het hele jaar verkocht. In de herfst schommelt de verkoop sterk, en dat heeft vooral met het weer te maken: na een week regen blijven de winkels leeg, na een zonnig weekend hebben ze het druk.',
      en: 'A year with a peak and a low point. Within one year, too, the course is the same every year. In January sales are at a low point: in winter almost nobody buys a bike. From March sales rise, and in May and June there is a peak. In those two months almost a quarter of all the bikes of the whole year are sold. In autumn sales fluctuate strongly, and that is mainly to do with the weather: after a week of rain the shops stay empty, after a sunny weekend they are busy.',
    },
    {
      nl: 'Steeds duurder. Een elektrische fiets kostte tien jaar geleden gemiddeld 2000 euro; nu is dat 2900 euro. Dat is een verhoging van 45 procent. Volgens de winkeliers komt dat door de batterij, die groter en duurder geworden is, en door de prijzen van het materiaal, zoals aluminium. De prijs van een normale fiets is in dezelfde tijd bijna stabiel gebleven: rond de 700 euro. Het verschil tussen de twee is dus aanzienlijk, maar dat lijkt de klanten niet te storen.',
      en: 'More and more expensive. Ten years ago an electric bike cost 2,000 euros on average; now it is 2,900 euros. That is an increase of 45 per cent. According to the shopkeepers this is because of the battery, which has become bigger and more expensive, and because of the prices of materials, such as aluminium. The price of an ordinary bike has stayed almost stable over the same period: around 700 euros. So the difference between the two is considerable, but that does not seem to bother customers.',
    },
    {
      nl: 'Bakfietsen en fietsen voor kinderen. Het snelst groeit de verkoop van bakfietsen. In vijf jaar is die verdrievoudigd, vooral in de grote steden, waar jonge ouders er hun kinderen mee naar school brengen en er hun boodschappen mee doen. Bij de fietsen voor kinderen gaat het de andere kant op: daar is er een daling van 15 procent. Veel ouders kopen een kleine fiets tweedehands, omdat hun kind er na twee jaar toch al te groot voor is.',
      en: 'Cargo bikes and children’s bikes. Sales of cargo bikes are growing fastest. In five years they have tripled, especially in the big cities, where young parents take their children to school in them and do their shopping with them. With children’s bikes it is going the other way: there sales have dropped by 15 per cent. Many parents buy a small bike second-hand, because after two years their child is too big for it anyway.',
    },
    {
      nl: 'Wie koopt er een elektrische fiets? Tien jaar geleden waren het vooral ouderen. Nu is de gemiddelde klant 47 jaar oud, en hij gebruikt de fiets niet alleen in het weekend. Steeds meer mensen pendelen met een elektrische fiets naar hun werk, ook als de afstand 15 of 20 kilometer is. Sommige werkgevers betalen een deel van de fiets, omdat werknemers die fietsen minder vaak ziek zijn en geen parkeerplaats nodig hebben.',
      en: 'Who buys an electric bike? Ten years ago it was mainly older people. Now the average customer is 47 years old, and does not only use the bike at the weekend. More and more people commute to work on an electric bike, even when the distance is 15 or 20 kilometres. Some employers pay part of the bike, because employees who cycle are ill less often and do not need a parking space.',
    },
    {
      nl: 'Wat zeggen de winkeliers? „Er komen minder klanten in de winkel, maar wie komt, geeft veel meer geld uit”, zegt een fietsenmaker die al dertig jaar een winkel heeft. „En we hebben meer werk met reparaties. Een elektrische fiets heeft meer onderhoud nodig, en dat doen de mensen niet zelf.” Volgens hem is het aantal reparaties in zijn winkel in vijf jaar verdubbeld. Hij heeft er twee mensen voor in dienst genomen.',
      en: 'What do the shopkeepers say? “Fewer customers come into the shop, but those who come spend much more money,” says a bike repairer who has had a shop for thirty years. “And we have more work with repairs. An electric bike needs more maintenance, and people don’t do that themselves.” According to him the number of repairs in his shop has doubled in five years. He has taken on two people for it.',
    },
    {
      nl: 'De prognose. Voor volgend jaar verwacht de organisatie dat de verkoop stagneert. Haar raming is 850.000 fietsen, dus ongeveer hetzelfde aantal als vorig jaar. Het verschil van 10.000 fietsen noemt zij verwaarloosbaar. Een verlaging van de prijzen verwacht niemand. „Als de verkoop daalt, is dat niet altijd slecht nieuws”, schrijft de organisatie. „Mensen kopen betere fietsen, en ze rijden er langer mee. Belangrijker dan het aantal verkochte fietsen is hoe vaak mensen de fiets nemen in plaats van de auto.”',
      en: 'The forecast. For next year the organisation expects sales to stagnate. Its estimate is 850,000 bikes, so about the same number as last year. It calls the difference of 10,000 bikes negligible. Nobody expects prices to come down. “When sales fall, that is not always bad news,” the organisation writes. “People buy better bikes, and they ride them for longer. More important than the number of bikes sold is how often people take the bike instead of the car.”',
    },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een artikel in de krant', 'een brief van een fietsenmaker', 'reclame voor elektrische fietsen'], answer: 'een artikel in de krant' },
    { paragraph: 0, nl: 'Wat is het belangrijkste nieuws?', choices: ['Er zijn minder fietsen verkocht, maar duurdere.', 'Elektrische fietsen worden goedkoper.', 'De winkels verdienen minder geld.'], answer: 'Er zijn minder fietsen verkocht, maar duurdere.' },
    { paragraph: 0, nl: 'Hoeveel nieuwe fietsen zijn er vorig jaar in Nederland verkocht?', answer: 'Er zijn vorig jaar 860.000 nieuwe fietsen verkocht.', accept: ['860.000.', '860.000 fietsen.', '860.000 nieuwe fietsen.', 'Vorig jaar zijn er 860.000 nieuwe fietsen verkocht.', 'Er zijn 860.000 nieuwe fietsen verkocht.'] },
    { paragraph: 1, nl: 'Wat staat er op de verticale as van de grafiek?', answer: 'Het aantal verkochte fietsen.', accept: ['Op de verticale as staat het aantal verkochte fietsen.', 'Het aantal fietsen.', 'Het aantal fietsen dat verkocht is.', 'Het aantal verkochte fietsen staat op de verticale as.'] },
    { paragraph: 1, nl: 'Wat is er met de verkoop van normale fietsen gebeurd?', answer: 'De verkoop van normale fietsen is meer dan gehalveerd.', accept: ['Die is meer dan gehalveerd.', 'Meer dan gehalveerd.', 'Hij is meer dan gehalveerd.', 'De verkoop is meer dan gehalveerd.', 'Ze is meer dan gehalveerd.'] },
    { paragraph: 2, nl: 'In juli worden de meeste fietsen verkocht.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 2, nl: 'Waardoor schommelt de verkoop in de herfst?', answer: 'Door het weer.', accept: ['Vooral door het weer.', 'Het heeft met het weer te maken.', 'Dat heeft vooral met het weer te maken.', 'De verkoop schommelt door het weer.', 'Omdat het weer schommelt.'] },
    { paragraph: 3, nl: 'Waarom zijn elektrische fietsen duurder geworden?', answer: 'Door de batterij en door de prijzen van het materiaal.', accept: ['Door de batterij en de prijzen van het materiaal.', 'Omdat de batterij groter en duurder geworden is, en door de prijzen van het materiaal.', 'Omdat de batterij groter en duurder is geworden.', 'Door de batterij, die groter en duurder geworden is.', 'Door de batterij en het materiaal.'] },
    { paragraph: 4, nl: 'Waarom kopen veel ouders een kleine fiets tweedehands?', answer: 'Omdat hun kind er na twee jaar al te groot voor is.', accept: ['Omdat hun kind er na twee jaar toch al te groot voor is.', 'Hun kind is er na twee jaar al te groot voor.', 'Omdat het kind er na twee jaar te groot voor is.', 'Omdat hun kind snel te groot is.', 'Na twee jaar is het kind er te groot voor.'] },
    { paragraph: 5, nl: 'De klanten zijn nu jonger dan tien jaar geleden.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
    { paragraph: 6, nl: 'Waarom heeft de fietsenmaker meer werk met reparaties?', answer: 'Omdat een elektrische fiets meer onderhoud nodig heeft.', accept: ['Een elektrische fiets heeft meer onderhoud nodig.', 'Omdat elektrische fietsen meer onderhoud nodig hebben.', 'Omdat een elektrische fiets meer onderhoud nodig heeft, en de mensen dat niet zelf doen.', 'Omdat de mensen het onderhoud niet zelf doen.'] },
    { paragraph: 6, nl: 'Wat betekent „iemand in dienst nemen” hier?', choices: ['iemand werk geven', 'iemand een fiets verkopen', 'iemand ontslaan'], answer: 'iemand werk geven' },
    { paragraph: 7, nl: 'Hoeveel fietsen verwacht de organisatie voor volgend jaar?', answer: 'Ze verwacht 850.000 fietsen.', accept: ['850.000.', '850.000 fietsen.', 'Haar raming is 850.000 fietsen.', 'De organisatie verwacht 850.000 fietsen.', 'Ongeveer 850.000 fietsen.', 'Zij verwacht 850.000 fietsen.'] },
    { paragraph: 7, nl: 'Hoe kijkt de organisatie naar de daling van de verkoop?', choices: ['rustig: het is niet altijd slecht', 'heel bezorgd', 'boos op de winkels'], answer: 'rustig: het is niet altijd slecht' },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description of something you see in figures and graphs, and type the word, with de or het.',
    items: [
      { nl: 'In januari koopt bijna niemand een fiets. Hoe heet dat punt in de grafiek?', answer: 'het dieptepunt', accept: ['dieptepunt', 'een dieptepunt'] },
      { nl: 'In mei en juni worden de meeste fietsen verkocht. Hoe heet dat punt in de grafiek?', answer: 'de piek', accept: ['piek', 'een piek'] },
      { nl: 'Een nieuwe fabriek zal ongeveer vijf miljoen euro kosten, maar niemand weet het precies: het getal is geschat. Hoe heet dit getal?', answer: 'de raming', accept: ['raming', 'een raming'] },
      { nl: 'Hoe heet de richting die de getallen over een lange tijd volgen, naar boven of naar beneden?', answer: 'de trend', accept: ['trend', 'een trend'] },
      { nl: 'Na een verhoging betaal je meer. Hoe heet het als de winkel de prijs lager maakt?', answer: 'de verlaging', accept: ['verlaging', 'een verlaging'] },
      { nl: 'Hoe heet de lijn die van links naar rechts onder een grafiek loopt, en waarop vaak de jaren staan?', answer: 'de horizontale as', accept: ['horizontale as', 'de as', 'as'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'De organisatie publiceert de getallen elk jaar in januari.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De getallen worden elk jaar in januari door de organisatie gepubliceerd.', accept: ['De getallen worden door de organisatie elk jaar in januari gepubliceerd.', 'Elk jaar in januari worden de getallen door de organisatie gepubliceerd.', 'De getallen worden elk jaar in januari gepubliceerd door de organisatie.'] },
      { nl: 'Bram toonde de grafiek aan het hele team.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De grafiek werd door Bram aan het hele team getoond.', accept: ['De grafiek werd aan het hele team getoond door Bram.', 'De grafiek werd door Bram getoond aan het hele team.'] },
      { nl: 'Dit is de as. Op die as staan de jaren.', task: 'Zeg het in één zin, met waarop', answer: 'Dit is de as waarop de jaren staan.' },
      { nl: 'Een elektrische fiets is aanzienlijk duurder. Toch kopen steeds meer mensen er een.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel een elektrische fiets aanzienlijk duurder is, kopen steeds meer mensen er een.', accept: ['Steeds meer mensen kopen een elektrische fiets, hoewel die aanzienlijk duurder is.', 'Hoewel een elektrische fiets aanzienlijk duurder is, kopen toch steeds meer mensen er een.', 'Steeds meer mensen kopen er een, hoewel een elektrische fiets aanzienlijk duurder is.'] },
      { nl: 'De fietsenmaker heeft twee mensen in dienst genomen. Hij heeft veel meer reparaties.', task: 'Zeg het in één zin, met omdat', answer: 'De fietsenmaker heeft twee mensen in dienst genomen, omdat hij veel meer reparaties heeft.', accept: ['Omdat hij veel meer reparaties heeft, heeft de fietsenmaker twee mensen in dienst genomen.', 'De fietsenmaker heeft twee mensen in dienst genomen omdat hij veel meer reparaties heeft.'] },
      { nl: 'Als de prijzen dalen, verkopen de winkels meer fietsen.', task: 'Zeg het als iets wat niet zeker is, met zou … zou', answer: 'Als de prijzen zouden dalen, zouden de winkels meer fietsen verkopen.', accept: ['De winkels zouden meer fietsen verkopen als de prijzen zouden dalen.'] },
    ],
  },
];

export default { reading, dutchOnly };
