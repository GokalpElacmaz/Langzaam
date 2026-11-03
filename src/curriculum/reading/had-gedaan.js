// Lesson 96 · B1 · had-gedaan — De trein was al vertrokken
// Reading part: a letter from the railway company in Nederland about Bram's delay refund. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Een brief van de spoorwegen',
    instruction: 'Exam style, B1: after his bad day, Bram wrote to the railway company in Nederland, where his train had been badly delayed, and this is their answer (Dutch railways write “je”). Read it one part at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the times, the amounts and the pluperfects (had … , was …). Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      {
        nl: 'Beste Bram, dank voor je mail van 14 maart. Je schrijft dat je op dinsdag 12 maart met de trein in Nederland reisde, dat je trein veel vertraging had en dat je daarom je geld terug wil. Je vraagt ook of iemand een portemonnee heeft gevonden. In deze brief lees je wat wij hebben gevonden en wat wij voor je doen.',
        en: 'Dear Bram, thank you for your e-mail of 14 March. You write that on Tuesday 12 March you travelled by train in the Netherlands, that your train was badly delayed and that you therefore want your money back. You also ask whether someone has found a wallet. In this letter you can read what we have found and what we are doing for you.',
      },
      {
        nl: 'Eerst de vertraging. Die ochtend was er een storing op het spoor. Een trein was stil blijven staan tussen twee stations, en daarom konden de andere treinen niet rijden. Je trein van 8.12 uur vertrok 25 minuten te laat. Daarna stond hij nog een uur stil, omdat er iets op het spoor lag. Je kwam om 10.40 uur aan, een uur en 35 minuten later dan in de dienstregeling. Dat was geen fijne reis, en wij begrijpen dat je boos bent.',
        en: 'First the delay. That morning there was a fault on the line. A train had come to a standstill between two stations, and so the other trains could not run. Your 8.12 train left 25 minutes late. After that it stood still for another hour, because something was lying on the track. You arrived at 10.40, an hour and 35 minutes later than in the timetable. That was not a pleasant journey, and we understand that you are angry.',
      },
      {
        nl: 'Hoe werkt het? Had je trein een half uur tot een uur vertraging, dan geven wij je de helft van de prijs van je ticket terug. Had je trein meer dan een uur vertraging, dan geven wij je het hele bedrag terug. Bij een vertraging van minder dan een half uur geven wij niets terug. Je moet je ticket of je bevestiging dan wel binnen drie maanden naar ons sturen. Dat heb je gedaan: je had de bevestiging van je ticket als bijlage bij je mail.',
        en: 'How does it work? If your train was between half an hour and an hour late, we give you back half the price of your ticket. If your train was more than an hour late, we give you back the whole amount. For a delay of less than half an hour we give nothing back. You do have to send us your ticket or your confirmation within three months. You did that: you had the confirmation of your ticket as an attachment to your e-mail.',
      },
      {
        nl: 'Je ticket kostte 24,80 euro. Je trein had meer dan een uur vertraging, en daarom krijg je het hele bedrag terug: 24,80 euro. Wij storten het geld binnen drie weken op de rekening met het nummer dat je in je mail gaf. Kijk dus over drie weken op je afschrift. Zie je het geld daar niet, bel ons dan.',
        en: 'Your ticket cost 24.80 euros. Your train was more than an hour late, and so you get the whole amount back: 24.80 euros. We will pay the money within three weeks into the account with the number you gave in your e-mail. So look at your statement in three weeks. If you do not see the money there, call us.',
      },
      {
        nl: 'Dan je portemonnee. Je schrijft dat je hem die dag kwijt was en dat je hem nergens vond. Wij hebben in de trein van 8.12 uur gezocht en wij hebben aan de controleur gevraagd of hij iets had gezien, maar niemand had een portemonnee gevonden. Alles wat reizigers in de trein vinden, brengen zij naar de balie van het station. Daar blijft het een maand. Je kan op onze website zoeken of iemand je portemonnee later nog vindt. Had je hem in de bus verloren, en niet in de trein? Bel dan het kantoor van de bus.',
        en: 'Then your wallet. You write that you had lost it that day and that you could not find it anywhere. We searched the 8.12 train and we asked the ticket inspector whether he had seen anything, but nobody had found a wallet. Everything that passengers find on the train, they bring to the desk at the station. It stays there for a month. You can search on our website to see whether someone finds your wallet later on. Had you lost it on the bus, and not on the train? Then call the bus company’s office.',
      },
      {
        nl: 'Nog iets voor je volgende reis. Op onze website en op de borden in het station zie je meteen of je trein vertraging heeft. Zo weet je al voor je vertrekt of je beter een andere trein neemt. En reis je vaak in Nederland? Dan is een kaart voor het hele jaar goedkoper dan een ticket per reis. Wij hopen dat je volgende reis beter gaat. Met vriendelijke groeten, Sanne, van het team van de spoorwegen.',
        en: 'One more thing for your next journey. On our website and on the boards at the station you see straight away whether your train is delayed. That way you know before you leave whether you had better take another train. And do you travel often in the Netherlands? Then a card for the whole year is cheaper than a ticket per journey. We hope your next journey goes better. Kind regards, Sanne, from the railway team.',
      },
    ],
    glossary: [
      { nl: 'vriendelijke groeten', en: 'kind regards (met vriendelijke groeten: the usual closing of a letter)' },
      { nl: 'spoorwegen', en: 'railways, the railway company (de spoorwegen)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de spoorwegen aan Bram', 'een mail van Bram aan de spoorwegen', 'een stuk in de krant'], answer: 'een brief van de spoorwegen aan Bram' },
      { paragraph: 0, nl: 'Wat wil Bram van de spoorwegen?', answer: 'Hij wil zijn geld terug.', accept: ['Zijn geld terug.', 'Bram wil zijn geld terug.', 'Hij wil zijn geld terug, en hij vraagt of iemand zijn portemonnee heeft gevonden.', 'Hij wil zijn geld terug en hij vraagt of iemand een portemonnee heeft gevonden.', 'Zijn geld.', 'Hij wil het geld van zijn ticket terug.'] },
      { paragraph: 1, nl: 'Waarom konden de treinen die ochtend niet rijden?', choices: ['Een trein was stil blijven staan.', 'Het had de hele nacht gesneeuwd.', 'Er was geen controleur.'], answer: 'Een trein was stil blijven staan.' },
      { paragraph: 1, nl: 'Hoe laat kwam Bram aan?', answer: 'Hij kwam om 10.40 uur aan.', accept: ['Om 10.40 uur.', 'Om 10.40.', 'Bram kwam om 10.40 uur aan.', 'Om tien uur veertig.', 'Hij kwam om 10.40 aan.', 'Om 10.40 uur, een uur en 35 minuten te laat.'] },
      { paragraph: 2, nl: 'Bram had meer dan een jaar om zijn ticket naar de spoorwegen te sturen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoeveel krijg je terug als je trein 45 minuten vertraging had?', answer: 'Dan krijg je de helft van de prijs van je ticket terug.', accept: ['De helft.', 'De helft van de prijs.', 'De helft van de prijs van je ticket.', 'De helft van het bedrag.', 'Je krijgt de helft terug.', 'Je krijgt de helft van de prijs terug.', 'Dan krijg je de helft terug.'] },
      { paragraph: 3, nl: 'Wanneer staat het geld op de rekening van Bram?', answer: 'Binnen drie weken.', accept: ['Over drie weken.', 'Binnen 3 weken.', 'Het staat binnen drie weken op zijn rekening.', 'Zij storten het geld binnen drie weken.', 'Ze storten het geld binnen drie weken.', 'Het geld staat binnen drie weken op zijn rekening.'] },
      { paragraph: 4, nl: 'Wat had de controleur gezien?', answer: 'Hij had niets gezien.', accept: ['Niets.', 'De controleur had niets gezien.', 'Hij had geen portemonnee gezien.', 'Niemand had een portemonnee gevonden.', 'Hij had niets gevonden.'] },
      { paragraph: 4, nl: 'Waar brengen reizigers de spullen die zij in de trein vinden?', answer: 'Naar de balie van het station.', accept: ['De balie van het station.', 'Naar de balie.', 'Zij brengen ze naar de balie van het station.', 'Ze brengen ze naar de balie van het station.', 'Naar het station.', 'Zij brengen die naar de balie van het station.'] },
      { paragraph: 4, nl: 'Waarom schrijft Sanne over de bus?', choices: ['Misschien had Bram zijn portemonnee in de bus verloren.', 'De bus had ook vertraging.', 'Bram moet de bus betalen.'], answer: 'Misschien had Bram zijn portemonnee in de bus verloren.' },
      { paragraph: 5, nl: 'Wat is “een kaart voor het hele jaar”?', choices: ['een ticket voor een jaar lang reizen', 'een kaart van de bank', 'een kaart voor je verjaardag'], answer: 'een ticket voor een jaar lang reizen' },
      { paragraph: 5, nl: 'Hoe weet je al voor je vertrekt of je trein vertraging heeft?', answer: 'Je kijkt op de website of op de borden in het station.', accept: ['Op de website of op de borden in het station.', 'Op de website.', 'Op de borden in het station.', 'Je kijkt op de website.', 'Je kijkt op de borden in het station.', 'Op de website en op de borden in het station.', 'Je kijkt op de website en op de borden in het station.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Je mist de bus, je mist de trein en je bent je portemonnee kwijt. Wat heb je dan?', answer: 'de pech', accept: ['pech'] },
        { nl: 'Hier wacht je op de bus of de tram.', answer: 'de halte', accept: ['halte', 'een halte', 'de bushalte', 'bushalte'] },
        { nl: 'Je trein komt een half uur later aan dan in de dienstregeling. Wat heeft de trein?', answer: 'de vertraging', accept: ['vertraging', 'een vertraging'] },
        { nl: 'Dit maakt je ’s ochtends om zeven uur wakker.', answer: 'de wekker', accept: ['wekker', 'een wekker'] },
        { nl: 'De man of de vrouw die in de trein je ticket wil zien.', answer: 'de controleur', accept: ['controleur', 'een controleur'] },
        { nl: 'Op dit papier van de bank zie je wat er op je rekening staat.', answer: 'het afschrift', accept: ['afschrift', 'een afschrift'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'De bus vertrekt. Dan komt Bram aan de halte.', task: 'Zeg het in het verleden, met was … al … toen', answer: 'De bus was al vertrokken toen Bram aan de halte kwam.', accept: ['Toen Bram aan de halte kwam, was de bus al vertrokken.', 'De bus was al vertrokken, toen Bram aan de halte kwam.'] },
        { nl: 'Bram heeft zijn portemonnee verloren.', task: 'Zeg het anders, met kwijt', answer: 'Bram is zijn portemonnee kwijt.', accept: ['Bram was zijn portemonnee kwijt.'] },
        { nl: 'Bram heeft geen portemonnee.', task: 'Zeg het anders, met niet meer of geen … meer', answer: 'Bram heeft geen portemonnee meer.', accept: ['Bram had geen portemonnee meer.'] },
        { nl: 'Ik heb in mijn jas gezocht, in mijn tas en onder de stoel.', task: 'Zeg het korter, met overal', answer: 'Ik heb overal gezocht.', accept: ['Ik zocht overal.'] },
        { nl: 'Heeft een man of een vrouw een portemonnee gezien?', task: 'Zeg het korter, met iemand', answer: 'Heeft iemand een portemonnee gezien?', accept: ['Heeft iemand de portemonnee gezien?'] },
        { nl: 'Bram vindt zijn portemonnee nergens.', task: 'Zeg het in de verleden tijd, met vond', answer: 'Bram vond zijn portemonnee nergens.', accept: ['Bram vond nergens zijn portemonnee.'] },
      ],
    },
  ],
};
