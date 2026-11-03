// Lesson 98 · B1 · b1-boerderij — Een weekend op de boerderij
// Reading part: the leaflet of a farm in Nederland that takes guests, as in a B1 reading exam. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Logeren op de boerderij',
    instruction: 'Exam style, B1: before their weekend, Lotte finds the leaflet of a farm in Nederland that takes guests. Read it one part at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the prices, the times and the rules. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      {
        nl: 'Welkom op onze boerderij! Wij zijn een familie van boeren in Nederland, in een stil land van weiden en akkers, een half uur van de zee. Op de boerderij wonen vijftig koeien, een kudde schapen, drie varkens, een ezel, kippen en een haan. Wil je een weekend of een week bij ons logeren, met je gezin of met vrienden? In dit blad lees je wat wij je kunnen geven, wat het kost en wat wij van onze gasten vragen.',
        en: 'Welcome to our farm! We are a family of farmers in the Netherlands, in a quiet land of meadows and fields, half an hour from the sea. On the farm live fifty cows, a flock of sheep, three pigs, a donkey, chickens and a rooster. Would you like to stay with us for a weekend or a week, with your family or with friends? In this leaflet you can read what we can offer you, what it costs and what we ask of our guests.',
      },
      {
        nl: 'Het huis. Naast de schuur staat een oud huis voor onze gasten, met drie slaapkamers, een grote keuken, een badkamer en een tuin. Er kunnen zes mensen slapen. Een weekend, van vrijdag vier uur tot zondag vier uur, kost 240 euro. Een week kost 650 euro. In de prijs zit het ontbijt: brood van de bakker in het dorp, melk van onze koeien en eieren van onze kippen. Kinderen tot vier jaar logeren bij ons zonder te betalen. Een hond mag mee, maar niet in de weide en niet in de schuur.',
        en: 'The house. Next to the barn stands an old house for our guests, with three bedrooms, a big kitchen, a bathroom and a garden. Six people can sleep there. A weekend, from Friday at four until Sunday at four, costs 240 euros. A week costs 650 euros. Breakfast is included in the price: bread from the baker in the village, milk from our cows and eggs from our chickens. Children up to four stay with us without paying. A dog may come along, but not into the meadow and not into the barn.',
      },
      {
        nl: 'De dieren. Elke dag om zes uur ’s ochtends melken wij de koeien. Wil je helpen? Sta dan vroeg op; de haan maakt je zeker wakker! Daarna geven wij de kalveren melk en de varkens eten. In de lente lopen er lammeren in de weide en biggen in de schuur. De ezel eet graag een appel uit je hand. In de grote weide achter het huis staat onze stier. Hij doet je niets, maar ga niet in die weide, en laat de kinderen er ook niet in.',
        en: 'The animals. Every day at six in the morning we milk the cows. Do you want to help? Then get up early; the rooster will certainly wake you! After that we give the calves milk and the pigs food. In spring there are lambs running in the meadow and piglets in the barn. The donkey likes to eat an apple from your hand. In the big meadow behind the house stands our bull. He will not hurt you, but do not go into that meadow, and do not let the children in either.',
      },
      {
        nl: 'Werken op het land. In de zomer oogsten wij de tarwe en in de herfst de maïs. Je mag helpen op de akker, en als je wil, rijd je mee op de tractor. Wij maken dan ook het hooi voor de winter. In de lente ploegen en zaaien wij; dat werk is zwaar, en dan kan je beter kijken dan helpen. Draag altijd oude schoenen en oude kleren: op een boerderij is het nooit schoon, en er ligt overal mest.',
        en: 'Working on the land. In summer we harvest the wheat and in autumn the maize. You may help in the field, and if you want, you ride along on the tractor. We also make the hay for the winter then. In spring we plough and sow; that work is heavy, and then you had better watch than help. Always wear old shoes and old clothes: on a farm it is never clean, and there is manure everywhere.',
      },
      {
        nl: 'Onze afspraken. Sluit elk hek dat je opent: een koe op de weg, dat mag niet gebeuren. Geef de dieren niets te eten zonder het te vragen. Kinderen blijven bij hun ouders als zij bij de dieren zijn. Na tien uur ’s avonds is het stil op de boerderij, want wij staan om vijf uur op. Je maakt het huis schoon voor je vertrekt, of je betaalt 40 euro.',
        en: 'Our rules. Close every gate you open: a cow on the road must not happen. Do not give the animals anything to eat without asking. Children stay with their parents when they are near the animals. After ten in the evening it is quiet on the farm, because we get up at five. You clean the house before you leave, or you pay 40 euros.',
      },
      {
        nl: 'Reserveren. Kijk op onze website welke weekends er nog zijn, en stuur ons een mail of bel. Je betaalt de helft van het bedrag binnen een week met een overschrijving; de andere helft betaal je als je aankomt. Kan je uiteindelijk niet komen? Zeg het ons twee weken voor je komt, dan krijg je het geld terug. Zeg je het later, dan krijg je de helft terug.',
        en: 'Booking. Look on our website to see which weekends are still available, and send us an e-mail or call. You pay half the amount within a week by bank transfer; the other half you pay when you arrive. Can you not come after all? Tell us two weeks before you come, and you get the money back. If you tell us later, you get half back.',
      },
      {
        nl: 'Hoe kom je bij ons? Met de trein tot het station in het dorp; daar halen wij je op met de auto. Kom je met de auto? Dan rijd je van het dorp drie minuten naast de rivier, tot het rode hek. Tot snel op de boerderij!',
        en: 'How do you get to us? By train to the station in the village; we pick you up there by car. Are you coming by car? Then from the village you drive for three minutes along the river, as far as the red gate. See you soon on the farm!',
      },
    ],
    glossary: [
      { nl: 'dorp', en: 'village (het dorp)' },
      { nl: 'kippen', en: 'chickens, hens (de kip, de kippen)' },
      { nl: 'logeren', en: 'to stay (as a guest), to stay over' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een blad van een boerderij voor gasten', 'een brief van een boer aan Lotte', 'een stuk in de krant over koeien'], answer: 'een blad van een boerderij voor gasten' },
      { paragraph: 0, nl: 'Voor wie is dit?', choices: ['voor mensen die op de boerderij willen logeren', 'voor boeren die koeien willen kopen', 'voor kinderen op school'], answer: 'voor mensen die op de boerderij willen logeren' },
      { paragraph: 1, nl: 'Wat kost een weekend op de boerderij?', answer: 'Een weekend kost 240 euro.', accept: ['240 euro.', 'Het kost 240 euro.', 'Een weekend, van vrijdag tot zondag, kost 240 euro.', '240 euro voor een weekend.'] },
      { paragraph: 1, nl: 'Een hond mag mee in de weide.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoe laat melken zij de koeien?', answer: 'Om zes uur ’s ochtends.', accept: ['Om zes uur.', 'Om 6 uur.', 'Zij melken de koeien om zes uur ’s ochtends.', 'Ze melken de koeien om zes uur.', 'Elke dag om zes uur ’s ochtends.', 'Om 6 uur ’s ochtends.'] },
      { paragraph: 2, nl: 'Waar staat de stier?', answer: 'In de grote weide achter het huis.', accept: ['Achter het huis.', 'In de weide achter het huis.', 'De stier staat in de grote weide achter het huis.', 'Hij staat in de grote weide achter het huis.', 'In de grote weide.', 'Hij staat in de weide achter het huis.'] },
      { paragraph: 3, nl: 'Waarom kan je in de lente beter kijken dan helpen?', choices: ['Omdat ploegen en zaaien zwaar werk is.', 'Omdat de tractor dan kapot is.', 'Omdat de boer dan op vakantie is.'], answer: 'Omdat ploegen en zaaien zwaar werk is.' },
      { paragraph: 4, nl: 'Waarom is het na tien uur ’s avonds stil op de boerderij?', answer: 'Omdat de boeren om vijf uur opstaan.', accept: ['Omdat zij om vijf uur opstaan.', 'Omdat ze om vijf uur opstaan.', 'Zij staan om vijf uur op.', 'Ze staan om vijf uur op.', 'De boeren staan om vijf uur op.', 'Want zij staan om vijf uur op.', 'Want ze staan om vijf uur op.'] },
      { paragraph: 4, nl: 'Wat gebeurt er als je het huis niet schoonmaakt?', answer: 'Dan betaal je 40 euro.', accept: ['Je betaalt 40 euro.', '40 euro betalen.', 'Dan moet je 40 euro betalen.', 'Je moet 40 euro betalen.', '40 euro.'] },
      { paragraph: 5, nl: 'Je zegt één week voor je komt dat je niet komt. Hoeveel krijg je terug?', answer: 'Dan krijg je de helft terug.', accept: ['De helft.', 'Je krijgt de helft terug.', 'De helft van het bedrag.', 'Je krijgt de helft van het geld terug.', 'Je krijgt de helft van het bedrag terug.'] },
      { paragraph: 6, nl: 'Hoe kom je van het station bij de boerderij?', answer: 'De boeren halen je op met de auto.', accept: ['Zij halen je op met de auto.', 'Ze halen je op met de auto.', 'Met de auto van de boeren.', 'Zij halen je op.', 'Ze halen je op.', 'De boeren halen je op.', 'Met de auto.', 'Zij komen je halen met de auto.', 'Ze komen je halen met de auto.'] },
      { paragraph: 6, nl: '“Tot het rode hek”: wat is een hek?', choices: ['een deur buiten, bij een weide of een tuin', 'een rode auto', 'een hoge boom'], answer: 'een deur buiten, bij een weide of een tuin' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Het dier dat ’s ochtends vroeg iedereen op de boerderij wakker maakt.', answer: 'de haan', accept: ['haan', 'een haan'] },
        { nl: 'Een jonge koe.', answer: 'het kalf', accept: ['kalf', 'een kalf'] },
        { nl: 'Een grote groep schapen of koeien.', answer: 'de kudde', accept: ['kudde', 'een kudde'] },
        { nl: 'De vrouw die op de boerderij werkt en de koeien melkt.', answer: 'de boerin', accept: ['boerin', 'een boerin'] },
        { nl: 'Droog gras dat de dieren in de winter eten.', answer: 'het hooi', accept: ['hooi'] },
        { nl: 'Het land waar de boer ploegt en zaait.', answer: 'de akker', accept: ['akker', 'een akker'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'De boerin melkt de koeien. Daarna staat Bram op.', task: 'Zeg het in één zin: Toen Bram opstond, had …', answer: 'Toen Bram opstond, had de boerin de koeien al gemolken.', accept: ['Toen Bram opstond, had de boerin de koeien gemolken.', 'De boerin had de koeien al gemolken toen Bram opstond.', 'De boerin had de koeien gemolken toen Bram opstond.'] },
        { nl: 'Het kalf staat in de weide.', task: 'Zeg het in het meervoud', answer: 'De kalveren staan in de weide.', accept: ['De kalveren staan in de weiden.'] },
        { nl: 'De boer rijdt met de tractor naar de akker.', task: 'Zeg het in de verleden tijd, met reed', answer: 'De boer reed met de tractor naar de akker.', accept: [] },
        { nl: 'Bram werkt nooit zo hard.', task: 'Zeg het anders: Bram had nog nooit …', answer: 'Bram had nog nooit zo hard gewerkt.', accept: ['Bram had nooit zo hard gewerkt.'] },
        { nl: 'Er zijn geen biggen in de schuur.', task: 'Zeg het anders, met geen … meer', answer: 'Er zijn geen biggen meer in de schuur.', accept: ['In de schuur zijn er geen biggen meer.', 'Er zijn in de schuur geen biggen meer.'] },
        { nl: 'Bram is bang voor de stier. De stier is heel groot.', task: 'Zeg het in één zin, met omdat', answer: 'Bram is bang voor de stier omdat hij heel groot is.', accept: ['Bram is bang voor de stier, omdat hij heel groot is.', 'Bram is bang voor de stier omdat de stier heel groot is.', 'Omdat de stier heel groot is, is Bram bang voor hem.', 'Omdat de stier heel groot is, is Bram er bang voor.'] },
      ],
    },
  ],
};
