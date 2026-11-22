// Lesson 264 · B2 · b2-moestuin — In de moestuin
// Reading part: the welcome letter from the city of Leuven to everyone who rents one of its allotments, with advice
// on the soil, sowing, weeding, insects and water, and the rules that are part of the rental contract
// (Flemish setting, Leuven).
const reading = {
  type: 'reading', title: 'Welkom in uw volkstuin',
  instruction: 'Lotte and Bram have just rented an allotment, and this letter from the city of Leuven came with the key. Read it one section at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the difference between advice and rules, and the dates and times.',
  paragraphs: [
    {
      nl: 'Leuven, 1 maart. Beste huurder, welkom bij de volkstuinen van de stad! U huurt vanaf deze lente een van onze 120 volkstuinen buiten de stad. Elke tuin is 100 vierkante meter groot en kost 60 euro per jaar. In deze brief legt de dienst voor de parken en de volkstuinen uit hoe u het meeste uit uw moestuin haalt, en welke regels er gelden. Lees hem rustig en bewaar hem goed: de regels in deze brief zijn een deel van uw huurcontract.',
      en: 'Leuven, 1 March. Dear tenant, welcome to the city’s allotments! From this spring you are renting one of our 120 allotments outside the city. Each plot is 100 square metres and costs 60 euros a year. In this letter the department for parks and allotments explains how you get the most out of your vegetable garden, and which rules apply. Read it calmly and keep it safe: the rules in this letter are part of your rental contract.',
    },
    {
      nl: 'De grond. De grond van de volkstuinen is heel vruchtbaar. Dat komt niet alleen door de regen, maar vooral door de regenwormen: zij maken gangen, zodat water en lucht bij de wortels komen. Gebruik daarom de spade niet te vaak, en nooit als de grond heel nat is. Bij elke tuin hoort een plaats voor een composthoop. Daarop mogen schillen van groenten en fruit, bladeren, gras en onkruid zonder zaad. Vlees, vis en brood horen er niet op, want die trekken dieren aan. Na een jaar is alles compost geworden, en met die compost wordt de grond nog beter.',
      en: 'The soil. The soil of the allotments is very fertile. That is not only because of the rain, but above all because of the earthworms: they make tunnels, so that water and air reach the roots. So do not use the spade too often, and never when the soil is very wet. Each plot comes with a place for a compost heap. Peelings of vegetables and fruit, leaves, grass and weeds without seeds may go on it. Meat, fish and bread do not belong on it, because they attract animals. After a year everything has turned into compost, and with that compost the soil gets even better.',
    },
    {
      nl: 'Zaaien en kweken. Bij de ingang staat een grote kas die alle huurders samen gebruiken. Elke huurder krijgt er één plank. In maart en april kunt u daar tomaten, paprika’s en kruiden zaaien. In de kas is het warmer dan buiten, en zaad kiemt sneller als het warm is: vaak al na een week. Zet de jonge planten daarna in een plantenbak met verse potgrond. Pas in mei, als het ’s nachts niet meer vriest, mogen ze naar buiten. Op de tweede zaterdag van april kunt u bij de kas stekken en zaad met de andere huurders ruilen.',
      en: 'Sowing and growing. By the entrance there is a large greenhouse that all the tenants use together. Each tenant gets one shelf in it. In March and April you can sow tomatoes, peppers and herbs there. It is warmer in the greenhouse than outside, and seeds sprout faster when it is warm: often after only a week. Then put the young plants in a planter with fresh potting soil. Only in May, when it no longer freezes at night, may they go outside. On the second Saturday of April you can swap cuttings and seeds with the other tenants at the greenhouse.',
    },
    {
      nl: 'Wieden. Onkruid groeit snel, vooral na een warme regen. U moet daarom elke week wieden, met de schoffel of met de hand. Haal het onkruid weg voor het bloeit, want een plant die gebloeid heeft, geeft zaad, en dat zaad komt volgend jaar overal in uw tuin en in die van uw buren terug. De huurder van een tuin die zes weken lang niet gewied wordt, krijgt een eerste brief. Na een tweede brief eindigt het huurcontract, en krijgt een andere huurder de tuin. Meer dan tweehonderd mensen wachten nu op een tuin.',
      en: 'Weeding. Weeds grow fast, especially after a warm rain. So you have to weed every week, with the hoe or by hand. Remove the weeds before they flower, because a plant that has flowered produces seeds, and those seeds come back next year all over your plot and your neighbours’ plots. The tenant of a plot that is not weeded for six weeks gets a first letter. After a second letter the rental contract ends, and another tenant gets the plot. More than two hundred people are now waiting for a plot.',
    },
    {
      nl: 'Insecten. In de volkstuinen zijn pesticiden verboden. Dat is goed voor de regenwormen, maar ook voor de insecten die de bloemen van uw bonen, appels en tomaten bestuiven. Zonder hen oogst u in de zomer bijna niets. Zet daarom ook een paar bloemen tussen uw groenten. Hebt u in juni bladluizen op uw rozen of uw bonen? Wacht dan een week: meestal komen de lieveheersbeestjes, en die eten de bladluizen op. Helpt dat niet, dan kunt u de planten met water en een beetje zeep wassen.',
      en: 'Insects. Pesticides are forbidden on the allotments. That is good for the earthworms, but also for the insects that pollinate the flowers of your beans, apples and tomatoes. Without them you harvest almost nothing in summer. So also put a few flowers between your vegetables. Do you have aphids on your roses or your beans in June? Then wait a week: usually the ladybirds come, and they eat the aphids. If that does not help, you can wash the plants with water and a little soap.',
    },
    {
      nl: 'Water. Achter elke tuin staat een ton voor het water van de regen. Gebruik eerst dat water. Een sproeier zet u alleen voor negen uur ’s ochtends en na zes uur ’s avonds aan, want in de middag verdampt het meeste water voor het bij de wortels is. In een heel droge zomer kan de stad zeggen dat sproeiers helemaal verboden zijn. Gaat u op vakantie? Vraag dan een buurman of een buurvrouw om uw tuin water te geven. Wie dat vergeet, vindt na een week zon vaak alleen nog planten die verwelkt zijn.',
      en: 'Water. Behind each plot there is a barrel for rainwater. Use that water first. Only turn on a sprinkler before nine in the morning and after six in the evening, because in the middle of the day most of the water evaporates before it reaches the roots. In a very dry summer the city can say that sprinklers are forbidden altogether. Are you going on holiday? Then ask a neighbour to water your plot. Anyone who forgets this often finds only wilted plants after a week of sun.',
    },
    {
      nl: 'Andere regels. In de schuur bij de ingang hangen spades, schoffels en een kruiwagen die u mag lenen. Zet ze na het werk schoon terug. De sleutel van de schuur en de kas krijgt u tegen een waarborg van 20 euro. De huur betaalt u voor 1 april. Wilt u uw tuin niet meer huren, zeg het contract dan voor 1 november op, zodat een nieuwe huurder in de lente kan beginnen.',
      en: 'Other rules. In the shed by the entrance there are spades, hoes and a wheelbarrow that you may borrow. Put them back clean after work. You get the key to the shed and the greenhouse against a deposit of 20 euros. You pay the rent before 1 April. If you no longer want to rent your plot, give notice on the contract before 1 November, so that a new tenant can start in the spring.',
    },
    {
      nl: 'Hebt u nog vragen? Bel ons van maandag tot vrijdag tussen 9 en 12 uur op 016 27 45 10. Wij wensen u een mooi en vruchtbaar jaar in uw volkstuin. Met vriendelijke groeten, de dienst voor de parken en de volkstuinen van de stad Leuven',
      en: 'Do you have any more questions? Call us from Monday to Friday between 9 and 12 on 016 27 45 10. We wish you a fine and fruitful year in your allotment. Kind regards, the department for parks and allotments of the city of Leuven',
    },
  ],
  glossary: [
    { nl: 'ton', en: 'barrel (de ton; here a rain barrel)' },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de stad', 'een artikel in de krant', 'reclame voor een winkel'], answer: 'een brief van de stad' },
    { paragraph: 0, nl: 'Hoeveel kost een volkstuin per jaar?', answer: 'Een volkstuin kost 60 euro per jaar.', accept: ['60 euro per jaar.', '60 euro.', 'Hij kost 60 euro per jaar.', 'Een tuin kost 60 euro per jaar.', 'Zestig euro per jaar.'] },
    { paragraph: 1, nl: 'Waardoor is de grond vooral zo vruchtbaar?', answer: 'Door de regenwormen.', accept: ['Vooral door de regenwormen.', 'De grond is vruchtbaar door de regenwormen.', 'Door de regenwormen, want zij maken gangen.', 'Omdat de regenwormen gangen maken.', 'De regenwormen maken gangen, zodat water en lucht bij de wortels komen.'] },
    { paragraph: 2, nl: 'In de kas kiemt het zaad sneller dan buiten.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
    { paragraph: 2, nl: 'Wanneer mogen de jonge planten naar buiten?', answer: 'In mei, als het ’s nachts niet meer vriest.', accept: ['In mei.', 'Pas in mei.', 'Pas in mei, als het ’s nachts niet meer vriest.', 'Als het ’s nachts niet meer vriest.', 'Ze mogen in mei naar buiten.', 'De jonge planten mogen in mei naar buiten.'] },
    { paragraph: 3, nl: 'Waarom haal je het onkruid weg voor het bloeit?', answer: 'Omdat een plant die gebloeid heeft, zaad geeft.', accept: ['Een plant die gebloeid heeft, geeft zaad.', 'Omdat het anders zaad geeft.', 'Omdat het zaad volgend jaar overal terugkomt.', 'Omdat een plant die gebloeid heeft zaad geeft, en dat zaad volgend jaar overal terugkomt.', 'Omdat een plant die gebloeid heeft zaad geeft.'] },
    { paragraph: 3, nl: 'Waarom schrijft de stad dat meer dan tweehonderd mensen op een tuin wachten?', choices: ['Een andere huurder is snel gevonden.', 'De stad wil meer volkstuinen.', 'De huur wordt volgend jaar hoger.'], answer: 'Een andere huurder is snel gevonden.' },
    { paragraph: 4, nl: 'Wat doe je eerst als er bladluizen op je rozen zitten?', choices: ['een week wachten', 'pesticiden gebruiken', 'de rozen met zeep wassen'], answer: 'een week wachten' },
    { paragraph: 4, nl: 'Waarom is het goed dat pesticiden verboden zijn?', answer: 'Omdat het goed is voor de regenwormen en voor de insecten.', accept: ['Het is goed voor de regenwormen en de insecten.', 'Omdat het goed is voor de regenwormen en de insecten.', 'Voor de regenwormen en de insecten.', 'Omdat het goed is voor de insecten die de bloemen bestuiven.', 'Omdat de insecten de bloemen bestuiven.'] },
    { paragraph: 5, nl: 'Waarom mag de sproeier in de middag niet aan?', answer: 'Omdat dan het meeste water verdampt.', accept: ['In de middag verdampt het meeste water.', 'Omdat het meeste water dan verdampt.', 'Omdat in de middag het meeste water verdampt.', 'Omdat het meeste water verdampt voor het bij de wortels is.', 'Het water verdampt.'] },
    { paragraph: 6, nl: 'U mag de kruiwagen mee naar huis nemen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
    { paragraph: 6, nl: 'Voor welke datum moet je het contract opzeggen?', answer: 'Voor 1 november.', accept: ['1 november.', 'Je moet het contract voor 1 november opzeggen.', 'Het contract moet je voor 1 november opzeggen.', 'Voor 1 november, zodat een nieuwe huurder in de lente kan beginnen.'] },
    { paragraph: 7, nl: 'Wat betekent „een vruchtbaar jaar” hier?', choices: ['een jaar waarin veel groeit', 'een jaar met veel regen', 'een jaar zonder regels'], answer: 'een jaar waarin veel groeit' },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description of something from the allotment and type the word, with de or het.',
    items: [
      { nl: 'Bram wiedt met dit gereedschap, Lotte wiedt met de hand. Welk gereedschap is het?', answer: 'de schoffel', accept: ['schoffel', 'een schoffel', 'met de schoffel'] },
      { nl: 'Hoe heet de plaats achter in de tuin waar schillen en bladeren na een jaar compost worden?', answer: 'de composthoop', accept: ['composthoop', 'een composthoop', 'op de composthoop'] },
      { nl: 'Hoe heet het lange dier dat gangen in de grond maakt, zodat de tuin vruchtbaar blijft?', answer: 'de regenworm', accept: ['regenworm', 'een regenworm', 'de regenwormen', 'regenwormen'] },
      { nl: 'Hoe heet het kleine insect dat in juni op de rozen zit, en dat lieveheersbeestjes graag eten?', answer: 'de bladluis', accept: ['bladluis', 'een bladluis', 'de bladluizen', 'bladluizen'] },
      { nl: 'Hoe heet het apparaat dat de tuin water geeft, zodat je dat niet met de hand hoeft te doen?', answer: 'de sproeier', accept: ['sproeier', 'een sproeier'] },
      { nl: 'Hoe heet een stuk grond dat je van de stad huurt om er groenten te kweken?', answer: 'de volkstuin', accept: ['volkstuin', 'een volkstuin'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'Alle huurders gebruiken de grote kas samen.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De grote kas wordt door alle huurders samen gebruikt.', accept: ['De grote kas wordt samen door alle huurders gebruikt.', 'De grote kas wordt door alle huurders gebruikt.'] },
      { nl: 'In juni aten de lieveheersbeestjes de bladluizen op.', task: 'Zeg het in de lijdende vorm, met door', answer: 'In juni werden de bladluizen door de lieveheersbeestjes opgegeten.', accept: ['De bladluizen werden in juni door de lieveheersbeestjes opgegeten.', 'In juni werden de bladluizen opgegeten door de lieveheersbeestjes.'] },
      { nl: 'Dit is de plantenbak. De jonge tomaten staan erin.', task: 'Zeg het in één zin, met waarin', answer: 'Dit is de plantenbak waarin de jonge tomaten staan.' },
      { nl: 'Wij gaven de planten elke avond water. Toch zijn ze verwelkt.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel wij de planten elke avond water gaven, zijn ze toch verwelkt.', accept: ['Hoewel wij de planten elke avond water gaven, zijn ze verwelkt.', 'De planten zijn toch verwelkt, hoewel wij ze elke avond water gaven.', 'De planten zijn verwelkt, hoewel wij ze elke avond water gaven.'] },
      { nl: 'Lotte zet de sproeier pas na zes uur aan. Dan verdampt het water niet.', task: 'Zeg het in één zin, met zodat', answer: 'Lotte zet de sproeier pas na zes uur aan, zodat het water niet verdampt.', accept: ['Lotte zet de sproeier na zes uur aan, zodat het water niet verdampt.', 'Lotte zet de sproeier pas na zes uur aan zodat het water niet verdampt.'] },
      { nl: 'Geen volkstuin is zo vruchtbaar als de tuin van Lotte en Bram.', task: 'Zeg het anders, met de overtreffende trap', answer: 'De tuin van Lotte en Bram is de vruchtbaarste volkstuin.', accept: ['De tuin van Lotte en Bram is de vruchtbaarste.', 'Lotte en Bram hebben de vruchtbaarste volkstuin.', 'De vruchtbaarste volkstuin is de tuin van Lotte en Bram.'] },
    ],
  },
];

export default { reading, dutchOnly };
