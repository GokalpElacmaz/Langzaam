// Lesson 132 · B1 · b1-voeding — Een week gezond eten
// Reading part: the information page about healthy eating that Sofie reads on a Dutch health website. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Gezond eten: wat is dat?',
    instruction: 'Sofie’s doctor told her she eats too much fat and too little fibre. At home she reads an information page on a health website from the Netherlands. Read it one section at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the figures and the advice.',
    paragraphs: [
      {
        nl: 'Gezond eten: wat is dat? Wie gezond wil eten, hoort elke week iets anders: geen vet, geen suiker, geen brood, geen vlees. Hier leest u wat er echt belangrijk is. Dit is geschreven door dokters en door mensen die elke dag met voeding werken. Het is makkelijk, en u hebt geen dieet nodig: gezond eten doet u uw hele leven, en het is geen straf voor twee weken.',
        en: 'Healthy eating: what is that? Anyone who wants to eat healthily hears something different every week: no fat, no sugar, no bread, no meat. Here you can read what is really important. This was written by doctors and by people who work with nutrition every day. It is easy, and you do not need a diet: healthy eating is something you do all your life, and it is not a punishment for two weeks.',
      },
      {
        nl: 'Vezels. De meeste mensen in Nederland eten te weinig vezels: ongeveer 20 gram per dag, terwijl 30 gram nodig is. Vezels zitten in volkoren brood, in groenten en fruit, in havermout en in peulvruchten. Zij zorgen ervoor dat u na de maaltijd lang geen honger hebt, en zij zijn goed voor uw buik. Kies daarom volkoren brood, en eet elke dag 250 gram groenten en twee keer fruit.',
        en: 'Fibre. Most people in the Netherlands eat too little fibre: about 20 grams a day, while 30 grams are needed. Fibre is found in wholemeal bread, in vegetables and fruit, in porridge oats and in pulses. It makes sure that you are not hungry for a long time after a meal, and it is good for your stomach. So choose wholemeal bread, and eat 250 grams of vegetables and two pieces of fruit every day.',
      },
      {
        nl: 'Eiwitten. Eiwitten heeft uw lichaam nodig voor de spieren. Vlees, vis, eieren en kaas geven eiwitten, maar bonen, linzen en andere peulvruchten ook. Een vegetarische maaltijd is dus goed, als er peulvruchten in zitten. Een ei per dag mag. Eet niet meer dan 500 gram vlees per week, en kies twee keer per week vis.',
        en: 'Protein. Your body needs protein for the muscles. Meat, fish, eggs and cheese give protein, but beans, lentils and other pulses do too. So a vegetarian meal is fine, as long as there are pulses in it. An egg a day is allowed. Do not eat more than 500 grams of meat a week, and choose fish twice a week.',
      },
      {
        nl: 'Vet en suiker. Vet is niet altijd slecht: het vet in olie en in vis is goed voor uw lichaam. Het vet in koekjes, chocolade en vet vlees is dat niet. Suiker geeft calorieën, maar geen vitamines en geen vezels. In één glas sap zit meer suiker dan u denkt: ongeveer 25 gram. Drink daarom water, thee of koffie zonder suiker.',
        en: 'Fat and sugar. Fat is not always bad: the fat in oil and in fish is good for your body. The fat in biscuits, chocolate and fatty meat is not. Sugar gives calories, but no vitamins and no fibre. One glass of juice contains more sugar than you think: about 25 grams. So drink water, tea or coffee without sugar.',
      },
      {
        nl: 'Hoeveel? Een vrouw heeft ongeveer 2.000 calorieën per dag nodig, een man 2.500. Wie meer eet dan hij nodig heeft, wordt zwaarder. Kijk daarom naar de portie: een portie vlees is 100 gram, een portie aardappelen 200 gram. Een groot bord is geen reden om meer te eten: neem een kleiner bord, en eet langzaam. Wie langzaam eet, heeft sneller genoeg.',
        en: 'How much? A woman needs about 2,000 calories a day, a man 2,500. Anyone who eats more than they need gets heavier. So look at the portion: a portion of meat is 100 grams, a portion of potatoes 200 grams. A big plate is no reason to eat more: take a smaller plate, and eat slowly. Whoever eats slowly is full sooner.',
      },
      {
        nl: 'Biologisch en duur? Biologische groenten zijn goed, maar andere groenten zijn ook gezond. Belangrijker dan biologisch is: veel groenten, weinig vet en suiker, en elke dag drie maaltijden. Wie niet ontbijt, eet later op de dag vaak meer. Havermout of yoghurt met fruit is een goed ontbijt; ontbijtgranen met veel suiker niet.',
        en: 'Organic and expensive? Organic vegetables are good, but other vegetables are healthy too. More important than organic is: lots of vegetables, little fat and sugar, and three meals every day. Anyone who skips breakfast often eats more later in the day. Porridge or yoghurt with fruit is a good breakfast; cereal with a lot of sugar is not.',
      },
      {
        nl: 'Probeer het een week. Schrijf een week lang op wat u eet en drinkt. U ziet dan snel waar te veel vet of suiker zit. Verander elke week iets, niet alles in één keer. Bent u ziek, of neemt u medicijnen? Praat dan eerst met uw huisarts: voor u is er misschien een ander plan. Na een maand eet u al gezonder, en u voelt zich beter.',
        en: 'Try it for a week. For one week, write down what you eat and drink. You will then quickly see where there is too much fat or sugar. Change something every week, not everything at once. Are you ill, or do you take medication? Then talk to your GP first: for you there may be a different plan. After a month you are already eating more healthily, and you feel better.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een stuk over gezond eten', 'een brief van een dokter', 'een recept voor een maaltijd'], answer: 'een stuk over gezond eten' },
      { paragraph: 0, nl: 'Wie heeft dit geschreven?', answer: 'Dokters en mensen die elke dag met voeding werken.', accept: ['Dokters.', 'Dokters en mensen die met voeding werken.', 'Het is geschreven door dokters en door mensen die elke dag met voeding werken.', 'Door dokters en mensen die met voeding werken.', 'Dokters en mensen die met voeding werken, hebben dit geschreven.'] },
      { paragraph: 1, nl: 'Hoeveel gram vezels per dag heeft een mens nodig?', answer: '30 gram.', accept: ['Dertig gram.', '30 gram per dag.', 'Een mens heeft 30 gram vezels per dag nodig.', 'Dertig gram per dag.', 'Ongeveer 30 gram.'] },
      { paragraph: 1, nl: 'Waar zitten vezels in?', answer: 'In volkoren brood, in groenten en fruit, in havermout en in peulvruchten.', accept: ['In volkoren brood, groenten, fruit, havermout en peulvruchten.', 'In volkoren brood.', 'In groenten en fruit.', 'In volkoren brood, groenten en fruit, havermout en peulvruchten.', 'Vezels zitten in volkoren brood, groenten, fruit, havermout en peulvruchten.', 'In volkoren brood, groenten, fruit, havermout en in peulvruchten.'] },
      { paragraph: 2, nl: 'Een vegetarische maaltijd is altijd slecht voor de spieren.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoe vaak per week moet u vis kiezen?', answer: 'Twee keer per week.', accept: ['Twee keer.', 'U moet twee keer per week vis kiezen.', '2 keer per week.', 'Twee keer in de week.', 'Twee keer per week vis.'] },
      { paragraph: 3, nl: 'Welk vet is goed voor uw lichaam?', choices: ['het vet in olie en in vis', 'het vet in koekjes', 'het vet in vet vlees'], answer: 'het vet in olie en in vis' },
      { paragraph: 3, nl: 'Hoeveel suiker zit er in één glas sap?', answer: 'Ongeveer 25 gram.', accept: ['25 gram.', 'Er zit ongeveer 25 gram suiker in.', 'Ongeveer 25 gram suiker.', 'Meer dan u denkt: ongeveer 25 gram.', 'In één glas sap zit ongeveer 25 gram suiker.'] },
      { paragraph: 4, nl: 'Waarom moet u een kleiner bord nemen?', answer: 'Omdat een groot bord geen reden is om meer te eten.', accept: ['Dan eet u minder.', 'Omdat u dan minder eet.', 'Een groot bord is geen reden om meer te eten.', 'Omdat u met een groot bord meer eet.', 'Zodat u minder eet.', 'Omdat u van een groot bord meer eet.'] },
      { paragraph: 5, nl: 'Wat is belangrijker dan biologisch?', choices: ['veel groenten en weinig vet en suiker', 'duur eten', 'geen ontbijt eten'], answer: 'veel groenten en weinig vet en suiker' },
      { paragraph: 6, nl: 'Wat wil „niet alles in één keer” hier zeggen?', choices: ['Verander langzaam, elke week iets.', 'Eet niet alles op uw bord.', 'Eet maar één keer per dag.'], answer: 'Verander langzaam, elke week iets.' },
      { paragraph: 6, nl: 'Wat moet u doen als u ziek bent of medicijnen neemt?', answer: 'Eerst met uw huisarts praten.', accept: ['Praten met uw huisarts.', 'U moet eerst met uw huisarts praten.', 'Met de huisarts praten.', 'Eerst praten met de huisarts.', 'Dan moet u eerst met uw huisarts praten.', 'Eerst met de huisarts praten.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet alles wat je eet en drinkt, als je over gezond en ongezond praat?', answer: 'de voeding', accept: ['voeding'] },
        { nl: 'Hoe heet wat je in vlees, vis, eieren en bonen vindt, en wat je spieren nodig hebben?', answer: 'het eiwit', accept: ['eiwit', 'eiwitten', 'de eiwitten'] },
        { nl: 'Hoe heet het eten van één keer: het ontbijt, of wat je ’s middags of ’s avonds eet?', answer: 'de maaltijd', accept: ['maaltijd', 'een maaltijd'] },
        { nl: 'Hoe heet het deel dat op één bord komt, voor één mens?', answer: 'de portie', accept: ['portie', 'een portie'] },
        { nl: 'Hoe heten bonen en linzen samen, als groep?', answer: 'de peulvruchten', accept: ['peulvruchten'] },
        { nl: 'Hoe heet de witte groente die Sofie op zaterdag met kaas maakt?', answer: 'het witloof', accept: ['witloof'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Op zaterdag maakt Sofie witloof met kaas.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Op zaterdag wordt witloof met kaas door Sofie gemaakt.', accept: ['Op zaterdag wordt er witloof met kaas door Sofie gemaakt.', 'Witloof met kaas wordt op zaterdag door Sofie gemaakt.', 'Op zaterdag wordt witloof met kaas gemaakt door Sofie.', 'Op zaterdag wordt er door Sofie witloof met kaas gemaakt.'] },
        { nl: 'Je moet de groenten elke dag eten.', task: 'Zeg het anders, met moeten … worden', answer: 'De groenten moeten elke dag gegeten worden.', accept: ['De groenten moeten elke dag worden gegeten.', 'Elke dag moeten de groenten gegeten worden.'] },
        { nl: 'Volkoren brood heeft veel vezels. Wit brood heeft weinig vezels.', task: 'Zeg het in één zin, met meer … dan', answer: 'Volkoren brood heeft meer vezels dan wit brood.', accept: ['Volkoren brood heeft meer vezels dan wit.', 'In volkoren brood zitten meer vezels dan in wit brood.'] },
        { nl: 'Dit is het dieet. Sofie heeft het gemaakt.', task: 'Zeg het in één zin, met dat', answer: 'Dit is het dieet dat Sofie heeft gemaakt.', accept: ['Dit is het dieet dat Sofie gemaakt heeft.'] },
        { nl: 'Het brood moet volkoren zijn. Daar zitten meer vezels in.', task: 'Zeg het in één zin, met omdat', answer: 'Het brood moet volkoren zijn, omdat daar meer vezels in zitten.', accept: ['Het brood moet volkoren zijn omdat daar meer vezels in zitten.', 'Omdat daar meer vezels in zitten, moet het brood volkoren zijn.', 'Het brood moet volkoren zijn, omdat er meer vezels in zitten.'] },
        { nl: 'Wouter dacht: gezond eten is niet lekker. Nu weet hij dat het wel lekker is.', task: 'Zeg het anders: Hij had nooit gedacht dat …', answer: 'Hij had nooit gedacht dat gezond eten lekker kon zijn.', accept: ['Hij had nooit gedacht dat gezond eten zo lekker kon zijn.', 'Hij had nooit gedacht dat gezond eten lekker was.', 'Hij had nooit gedacht dat gezond eten lekker zou zijn.', 'Hij had nooit gedacht dat gezond eten zo lekker was.'] },
      ],
    },
  ],
};
