// Lesson 170 · B2 · b2-landbouw — De boerderij van Lottes oom
// Reading part: a news article with figures from a Dutch newspaper about a three-year project on forty farms that
// worked with less fertiliser and fewer pesticides (Dutch setting). Lotte sends it to her uncle after her visit.
const reading = {
  type: 'reading', title: 'Minder kunstmest, toch een goede oogst',
  instruction: 'Lotte’s uncle wants to use less fertiliser and no pesticides. After her visit Lotte finds this news article in a Dutch newspaper and sends it to him. Read it one paragraph at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the figures, and who says what: the researchers, the farmers in the project, and a farmer outside it.',
  paragraphs: [
    {
      nl: 'Boeren in Nederland kunnen met veel minder kunstmest en pesticiden werken zonder dat hun oogst veel kleiner wordt. Dat staat in het verslag van een onderzoek van drie jaar, dat gisteren door de universiteit werd gepubliceerd. Aan het project deden veertig boerderijen mee: twintig bedrijven met akkerbouw, twaalf met veeteelt en acht fruittelers.',
      en: 'Farmers in the Netherlands can work with much less fertiliser and far fewer pesticides without their harvest becoming much smaller. That is what the report of a three-year study says, which was published by the university yesterday. Forty farms took part in the project: twenty arable farms, twelve livestock farms and eight fruit growers.',
    },
    {
      nl: 'De onderzoekers vroegen de boeren om op de helft van hun velden niets te veranderen, en op de andere helft dertig procent minder kunstmest te gebruiken. Op de korenvelden waar minder kunstmest werd gebruikt, was de oogst na drie jaar gemiddeld maar vier procent kleiner. Omdat kunstmest de laatste jaren veel duurder is geworden, verdienden de boeren op die velden toch iets meer: gemiddeld 85 euro per hectare. Eén van hen vertelde dat hij eerst bang was geweest voor een slechte oogst. Nu zegt hij dat hij nooit meer zo veel kunstmest zou kopen als vroeger.',
      en: 'The researchers asked the farmers to change nothing on half of their fields, and to use thirty per cent less fertiliser on the other half. On the wheat fields where less fertiliser was used, the harvest after three years was on average only four per cent smaller. Because fertiliser has become much more expensive in recent years, the farmers still earned a little more on those fields: on average 85 euros per hectare. One of them said that at first he had been afraid of a bad harvest. Now he says he would never again buy as much fertiliser as he used to.',
    },
    {
      nl: 'Met pesticiden was het moeilijker. De fruittelers gebruikten in hun boomgaarden de helft minder pesticiden. In het eerste jaar verloren zij twaalf procent van hun fruit aan insecten en ziektes. In het derde jaar was dat nog zes procent, omdat er meer vogels in de boomgaarden waren gekomen, die de insecten eten. In de serres, waar tomaten groeien, konden de fruittelers wel helemaal zonder pesticiden werken. Een serre is gesloten, zodat de insecten moeilijker bij de planten komen.',
      en: 'With pesticides it was harder. The fruit growers used half as many pesticides in their orchards. In the first year they lost twelve per cent of their fruit to insects and diseases. In the third year that was still six per cent, because more birds had come into the orchards, which eat the insects. In the greenhouses, where tomatoes grow, the fruit growers were able to work entirely without pesticides. A greenhouse is closed, so that the insects reach the plants less easily.',
    },
    {
      nl: 'Ook op de bedrijven met veeteelt veranderde er iets. De boeren gaven hun melkkoeien meer gras van hun eigen land en kochten minder maïs uit andere landen. De koeien gaven daardoor gemiddeld vijf procent minder melk, maar de kosten per liter melk waren negen procent lager. Twee boeren maakten hun veestapel kleiner en begonnen een boerderijwinkel, waar klanten de zuivel van de boerderij kunnen kopen. Volgens hen betalen mensen graag iets meer als zij weten van welke boerderij hun melk en kaas komen.',
      en: 'On the livestock farms something changed too. The farmers gave their dairy cows more grass from their own land and bought less maize from other countries. As a result the cows gave on average five per cent less milk, but the costs per litre of milk were nine per cent lower. Two farmers made their herd smaller and started a farm shop, where customers can buy the farm’s dairy products. According to them people gladly pay a little more when they know which farm their milk and cheese come from.',
    },
    {
      nl: 'Het grootste probleem is volgens de onderzoekers niet de mest, maar het water. Twee van de drie zomers waren heel droog. Op velden zonder irrigatie groeide in die zomers veel minder dan in andere jaren, of de boer nu veel of weinig kunstmest gebruikte. Een gewas dat te weinig water krijgt, kan de mest niet uit de bodem halen. De onderzoekers zeggen daarom dat boeren beter gewassen kunnen kiezen die goed tegen droogte kunnen, en dat zij de regen van de winter moeten bewaren voor de zomer. Irrigatie is echter duur, en in een droge zomer mag een boer niet altijd water uit de rivier nemen.',
      en: 'According to the researchers the biggest problem is not the fertiliser, but the water. Two of the three summers were very dry. On fields without irrigation much less grew in those summers than in other years, whether the farmer used a lot of fertiliser or a little. A crop that gets too little water cannot take the fertiliser out of the soil. The researchers therefore say that farmers would do better to choose crops that cope well with drought, and that they must keep the winter rain for the summer. Irrigation is expensive, however, and in a dry summer a farmer is not always allowed to take water from the river.',
    },
    {
      nl: 'Niet iedereen is overtuigd. Een boer buiten het project zei tegen deze krant dat hij met vier procent minder oogst geen winst meer zou maken. Hij zei ook dat de proef te kort was: na tien jaar met minder mest zou de bodem veel slechter kunnen zijn, en dan groeit er bijna niets meer. Bovendien hebben niet alle boeren het geld voor irrigatie. De onderzoekers geven hem voor een deel gelijk: drie jaar is kort. Zij willen daarom nog vijf jaar verder werken, en zij zoeken nog twintig boerderijen die ook met minder kunstmest willen proberen te werken.',
      en: 'Not everyone is convinced. A farmer outside the project told this newspaper that with a four per cent smaller harvest he would no longer make a profit. He also said that the trial was too short: after ten years with less fertiliser the soil could be much poorer, and then almost nothing grows any more. Moreover, not all farmers have the money for irrigation. The researchers agree with him in part: three years is short. They therefore want to carry on for another five years, and they are looking for twenty more farms that also want to try working with less fertiliser.',
    },
    {
      nl: 'De onderzoeker die het project drie jaar geleden begon, blijft toch optimistisch. Zij zei dat de boeren de laatste vijftig jaar steeds meer zijn gaan oogsten, maar dat de bodem en het water daar een hoge prijs voor hebben betaald. Hoe eerder de boeren met minder kunstmest leren werken, hoe kleiner volgens haar de schade voor de natuur zal zijn. De regering zou de boeren die willen veranderen wel moeten helpen, zei zij, met geld voor irrigatie en met de kennis van de universiteit. Boeren die zich voor het tweede deel van het project willen inschrijven, kunnen dat tot 1 maart doen. Het hele verslag staat sinds vandaag op de website van de universiteit.',
      en: 'The researcher who started the project three years ago nevertheless remains optimistic. She said that over the last fifty years farmers have come to harvest more and more, but that the soil and the water have paid a high price for it. The sooner farmers learn to work with less fertiliser, the smaller, according to her, the damage to nature will be. The government should, however, help the farmers who want to change, she said, with money for irrigation and with the university’s knowledge. Farmers who want to sign up for the second part of the project can do so until 1 March. The whole report has been on the university’s website since today.',
    },
  ],
  glossary: [
    { nl: 'hectare', en: 'hectare, 10,000 square metres of land (de hectare)' },
    { nl: 'bodem', en: 'soil; ground (de bodem)' },
    { nl: 'regering', en: 'government (de regering)' },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een bericht uit de krant', 'een brief van de universiteit', 'een verslag van een boer'], answer: 'een bericht uit de krant' },
    { paragraph: 0, nl: 'Hoeveel boerderijen deden aan het project mee?', answer: 'Veertig boerderijen.', accept: ['40 boerderijen.', 'Veertig.', '40.', 'Er deden veertig boerderijen mee.', 'Er deden 40 boerderijen mee.', 'Aan het project deden veertig boerderijen mee.', 'Aan het project deden 40 boerderijen mee.', 'Er deden er veertig mee.'] },
    { paragraph: 1, nl: 'Hoeveel kleiner was de oogst op de korenvelden met minder kunstmest?', answer: 'Gemiddeld vier procent kleiner.', accept: ['Vier procent.', '4 procent.', 'Gemiddeld vier procent.', 'Gemiddeld 4 procent.', 'Vier procent kleiner.', 'De oogst was gemiddeld vier procent kleiner.', 'De oogst was vier procent kleiner.', 'Gemiddeld maar vier procent kleiner.', 'De oogst was gemiddeld maar vier procent kleiner.'] },
    { paragraph: 1, nl: 'Waarom verdienden de boeren op die velden toch iets meer?', choices: ['kunstmest is veel duurder geworden', 'de oogst was groter', 'de tarwe werd duurder'], answer: 'kunstmest is veel duurder geworden' },
    { paragraph: 2, nl: 'Waarom verloren de fruittelers in het derde jaar minder fruit dan in het eerste jaar?', answer: 'Omdat er meer vogels in de boomgaarden waren gekomen, die de insecten eten.', accept: ['Omdat er meer vogels in de boomgaarden waren gekomen.', 'Omdat er meer vogels waren, die de insecten eten.', 'Omdat er meer vogels in de boomgaarden waren.', 'Er waren meer vogels in de boomgaarden gekomen, die de insecten eten.', 'Omdat er meer vogels waren gekomen.', 'Omdat meer vogels de insecten eten.', 'Er waren meer vogels, die de insecten eten.', 'Omdat de vogels de insecten eten.'] },
    { paragraph: 2, nl: 'Waar konden de fruittelers helemaal zonder pesticiden werken?', answer: 'In de serres.', accept: ['In de serres, waar tomaten groeien.', 'In de serre.', 'In hun serres.', 'Zij konden in de serres helemaal zonder pesticiden werken.', 'In de serres konden zij helemaal zonder pesticiden werken.', 'In de serres met tomaten.'] },
    { paragraph: 3, nl: 'De twee boeren met een boerderijwinkel verdienen nu meer dan vroeger.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
    { paragraph: 3, nl: 'Wat gaven de boeren hun melkkoeien meer?', answer: 'Meer gras van hun eigen land.', accept: ['Gras van hun eigen land.', 'Gras.', 'Meer gras.', 'Zij gaven hun melkkoeien meer gras van hun eigen land.', 'Zij gaven hun melkkoeien meer gras.', 'De boeren gaven hun melkkoeien meer gras van hun eigen land.', 'Zij gaven hun meer gras van hun eigen land.'] },
    { paragraph: 4, nl: 'Wat is volgens de onderzoekers het grootste probleem?', answer: 'Het water.', accept: ['Het water, niet de mest.', 'Niet de mest, maar het water.', 'Het grootste probleem is het water.', 'Volgens de onderzoekers is het water het grootste probleem.', 'Water.', 'De droogte.', 'De droge zomers.', 'Het grootste probleem is volgens de onderzoekers het water.'] },
    { paragraph: 4, nl: 'Wat bedoelen de onderzoekers met “gewassen die goed tegen droogte kunnen”?', choices: ['gewassen die weinig water nodig hebben', 'gewassen die veel regen nodig hebben', 'gewassen die snel groeien'], answer: 'gewassen die weinig water nodig hebben' },
    { paragraph: 5, nl: 'Waarom vindt de boer buiten het project de proef te kort?', answer: 'Omdat de bodem na tien jaar met minder mest veel slechter zou kunnen zijn.', accept: ['Omdat de bodem na tien jaar veel slechter zou kunnen zijn.', 'Na tien jaar met minder mest zou de bodem veel slechter kunnen zijn.', 'Omdat de bodem na tien jaar met minder mest veel slechter kan zijn.', 'Omdat de bodem na tien jaar veel slechter kan zijn.', 'De bodem zou na tien jaar met minder mest veel slechter kunnen zijn.', 'Omdat de bodem na tien jaar met minder mest veel slechter zou kunnen zijn, en dan groeit er bijna niets meer.', 'Omdat de bodem na tien jaar slechter zou kunnen zijn.', 'De bodem zou na tien jaar veel slechter kunnen zijn.'] },
    { paragraph: 5, nl: 'Hoeveel jaar willen de onderzoekers nog verder werken?', answer: 'Nog vijf jaar.', accept: ['Vijf jaar.', '5 jaar.', 'Nog 5 jaar.', 'Zij willen nog vijf jaar verder werken.', 'De onderzoekers willen nog vijf jaar verder werken.', 'Zij willen nog 5 jaar verder werken.'] },
    { paragraph: 6, nl: 'Wat wil de onderzoeker zeggen met “de bodem en het water hebben daar een hoge prijs voor betaald”?', choices: ['de natuur heeft veel schade gehad', 'water is duur geworden', 'de boeren betalen te veel'], answer: 'de natuur heeft veel schade gehad' },
    { paragraph: 6, nl: 'Met welke zin zou de onderzoeker het eens zijn?', choices: ['Boeren die veranderen, verdienen hulp.', 'Zonder kunstmest groeit er niets.', 'Drie jaar onderzoek is genoeg.'], answer: 'Boeren die veranderen, verdienen hulp.' },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
    items: [
      { nl: 'Hoe heet het huis van glas waarin tomaten groeien?', answer: 'de serre', accept: ['serre', 'een serre'] },
      { nl: 'Hoe heet een stuk land met veel bomen waaraan appels groeien?', answer: 'de boomgaard', accept: ['boomgaard', 'een boomgaard'] },
      { nl: 'Hoe heet een jonge kip die pas uit het ei is gekomen?', answer: 'het kuiken', accept: ['kuiken', 'een kuiken'] },
      { nl: 'Hoe heten alle koeien en andere dieren van één boer samen?', answer: 'de veestapel', accept: ['veestapel', 'een veestapel'] },
      { nl: 'Hoe heet het als een boer in een droge zomer water naar zijn velden brengt?', answer: 'de irrigatie', accept: ['irrigatie'] },
      { nl: 'Hoe heten melk, kaas, boter en yoghurt met één woord?', answer: 'de zuivel', accept: ['zuivel'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'De oogstmachine oogst de tarwe in juli.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De tarwe wordt in juli door de oogstmachine geoogst.', accept: ['De tarwe wordt door de oogstmachine in juli geoogst.', 'De tarwe wordt in juli geoogst door de oogstmachine.', 'In juli wordt de tarwe door de oogstmachine geoogst.', 'De tarwe wordt door de oogstmachine geoogst in juli.'] },
      { nl: 'Dit is de boomgaard. De fruitteler plukt er elk jaar appels.', task: 'Zeg het in één zin, met waar', answer: 'Dit is de boomgaard waar de fruitteler elk jaar appels plukt.', accept: ['Dit is de boomgaard, waar de fruitteler elk jaar appels plukt.'] },
      { nl: 'De zomer is droog. Toch groeit het gewas goed.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel de zomer droog is, groeit het gewas goed.', accept: ['Het gewas groeit goed, hoewel de zomer droog is.', 'Hoewel de zomer droog is, groeit het gewas toch goed.', 'Het gewas groeit goed hoewel de zomer droog is.', 'Het gewas groeit toch goed, hoewel de zomer droog is.'] },
      { nl: 'De boer gebruikt irrigatie. Daardoor blijft het korenveld groen.', task: 'Zeg het in één zin, met zodat', answer: 'De boer gebruikt irrigatie, zodat het korenveld groen blijft.', accept: ['De boer gebruikt irrigatie zodat het korenveld groen blijft.'] },
      { nl: 'De boer zei: “Ik koop minder kunstmest.”', task: 'Zeg het in de indirecte rede, met zei dat', answer: 'De boer zei dat hij minder kunstmest kocht.', accept: ['De boer zei dat hij minder kunstmest koopt.'] },
      { nl: 'Ik heb geen boerderij. Daarom heb ik geen kuikens.', task: 'Zeg het anders: Als ik een boerderij …, zou …', answer: 'Als ik een boerderij had, zou ik kuikens hebben.', accept: ['Als ik een boerderij zou hebben, zou ik kuikens hebben.', 'Als ik een boerderij had, zou ik ook kuikens hebben.', 'Als ik een boerderij zou hebben, zou ik ook kuikens hebben.'] },
    ],
  },
];

export default { reading, dutchOnly };
