// Lesson 81 · B1 · b1-bank — Geld op de bank
// Reading part: the letter Tom's bank sends after his visit, confirming the loan, the card and the savings account. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Een brief van de bank',
    instruction: 'A week after Tom visits the bank, a letter from his banker lands in his letterbox. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English and glosses open once its questions are answered. Watch the amounts, the dates and the two interest rates.',
    paragraphs: [
      {
        nl: 'Leuven, 3 november. Beste Tom, dank je wel voor je bezoek aan ons kantoor op 28 oktober. Hier lees je nog een keer wat je bij ons hebt gevraagd en gekregen: een lening, een nieuwe bankkaart en een spaarrekening. Lees de brief goed en gooi hem niet weg: je hebt hem later misschien nog nodig.',
        en: 'Leuven, 3 November. Dear Tom, thank you for your visit to our office on 28 October. Here you can read once more what you asked for and received from us: a loan, a new bank card and a savings account. Read the letter carefully and do not throw it away: you may need it again later.',
      },
      {
        nl: 'De lening. Je krijgt van ons een lening van 1200 euro. Wij hebben dat bedrag op 30 oktober op je rekening gestort. De rente is laag: 4 procent per jaar. Je betaalt de lening in twaalf keer: elke maand 104 euro, op de vijfde van de maand. De eerste betaling is op 5 december, de laatste op 5 november van volgend jaar. Zo betaal je 1248 euro: 1200 euro en 48 euro rente. Heb je op een dag meer geld? Dan mag je een groter bedrag betalen, en de schuld is sneller weg.',
        en: 'The loan. You are getting a loan of 1,200 euros from us. We deposited that amount into your account on 30 October. The interest is low: 4 per cent a year. You pay the loan back in twelve instalments: 104 euros every month, on the fifth of the month. The first payment is on 5 December, the last on 5 November next year. So you pay 1,248 euros: 1,200 euros and 48 euros interest. Do you have more money one day? Then you may pay a larger amount, and the debt is gone sooner.',
      },
      {
        nl: 'De bankkaart en de pincode. Je nieuwe bankkaart komt binnen vijf dagen in je brievenbus. Je pincode komt in een andere brief, twee dagen later. Leer de pincode en schrijf hem nooit op een papier in je portemonnee. Met de kaart haal je geld bij de geldautomaat: bij ons kantoor aan het station kan dat elke dag, ook ’s nachts. In de winkel betaal je met de kaart en je pincode, en je hebt geen munten of biljetten nodig. Is je kaart weg? Bel dan 078 15 12 12, dag en nacht. Wij maken de kaart dan kapot, en je krijgt een nieuwe.',
        en: 'The bank card and the PIN. Your new bank card will arrive in your letterbox within five days. Your PIN comes in a separate letter, two days later. Learn the PIN and never write it on a piece of paper in your wallet. With the card you withdraw money at the cash machine: at our office at the station that is possible every day, even at night. In the shop you pay with the card and your PIN, and you need no coins or notes. Is your card gone? Then call 078 15 12 12, day and night. We then cancel the card, and you get a new one.',
      },
      {
        nl: 'De spaarrekening. Je spaarrekening heeft nu een saldo van 300 euro. Elke maand op de tiende gaat er 50 euro van je rekening naar je spaarrekening: een overschrijving die wij voor jou doen. De rente op de spaarrekening is 2 procent. Zo spaar je in een jaar 600 euro, en je krijgt ongeveer 10 euro rente. Wil je meer of minder sparen? Dat kan je op onze website kiezen.',
        en: 'The savings account. Your savings account now has a balance of 300 euros. Every month on the tenth, 50 euros goes from your account to your savings account: a transfer we make for you. The interest on the savings account is 2 per cent. That way you save 600 euros in a year, and you get about 10 euros interest. Do you want to save more or less? You can choose that on our website.',
      },
      {
        nl: 'Afschriften en facturen. Je afschriften krijg je niet meer per brief, maar op onze website: je logt in met je wachtwoord en je ziet elke betaling en je saldo. Je kan een afschrift downloaden en afdrukken. Betaal je een factuur, of de huur? Doe dat met een overschrijving op de website: je schrijft het bedrag, de naam en het nummer van de rekening van de eigenaar, en de datum. Munten en biljetten kan je bij ons storten, elke dag tussen negen en vier uur.',
        en: 'Statements and invoices. You no longer get your statements by letter, but on our website: you log in with your password and you see every payment and your balance. You can download and print a statement. Are you paying an invoice, or the rent? Do that with a transfer on the website: you write the amount, the name and the number of the owner’s account, and the date. Coins and notes you can deposit with us every day between nine and four.',
      },
      {
        nl: 'Nog dit. Betaal elke factuur voor de datum die op de factuur staat: zo krijg je geen tweede factuur en geen schulden. Een kredietkaart heb je nu niet nodig: met een kredietkaart betaal je later, en dat is makkelijk, maar de rente is hoog. Heb je een vraag? Bel ons, of maak een afspraak op ons kantoor aan het station. Wij wensen je veel fijne dagen in je nieuwe appartement. Sarah Janssens, bankier.',
        en: 'One more thing. Pay every invoice before the date on the invoice: that way you get no second invoice and no debts. You do not need a credit card now: with a credit card you pay later, and that is easy, but the interest is high. Do you have a question? Call us, or make an appointment at our office at the station. We wish you many pleasant days in your new flat. Sarah Janssens, banker.',
      },
    ],
    glossary: [
      { nl: 'procent', en: 'per cent (het procent)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de bank', 'een factuur', 'een bericht van de eigenaar'], answer: 'een brief van de bank' },
      { paragraph: 0, nl: 'Tom is op 28 oktober naar de bank gegaan.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
      { paragraph: 1, nl: 'Hoeveel betaalt Tom elke maand voor de lening?', answer: '104 euro.', accept: ['Elke maand 104 euro.', 'Hij betaalt elke maand 104 euro.', 'Tom betaalt 104 euro per maand.', '104 euro per maand.', 'Hij betaalt 104 euro.'] },
      { paragraph: 1, nl: 'Hoeveel euro rente betaalt Tom voor de lening?', answer: '48 euro.', accept: ['Hij betaalt 48 euro rente.', 'Tom betaalt 48 euro rente.', '48 euro rente.', 'De rente is 48 euro.'] },
      { paragraph: 2, nl: 'Wat moet Tom met zijn pincode doen?', choices: ['op een papier schrijven', 'leren', 'aan de bank sturen'], answer: 'leren' },
      { paragraph: 2, nl: 'Wat doet Tom als zijn kaart weg is?', answer: 'Hij belt 078 15 12 12.', accept: ['Hij belt de bank.', 'Hij belt naar de bank.', 'Dan belt hij 078 15 12 12.', 'Dan belt hij de bank.', 'Bellen.', 'Hij belt de bank, dag en nacht.', 'Hij belt 078 15 12 12, dag en nacht.'] },
      { paragraph: 3, nl: 'Hoeveel gaat er elke maand van de rekening naar de spaarrekening?', answer: '50 euro.', accept: ['Elke maand 50 euro.', 'Er gaat elke maand 50 euro naar de spaarrekening.', '50 euro per maand.', 'Elke maand gaat er 50 euro naar de spaarrekening.'] },
      { paragraph: 3, nl: 'De rente op de spaarrekening is hoger dan de rente op de lening.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 4, nl: 'Waar vindt Tom zijn afschriften nu?', answer: 'Op de website van de bank.', accept: ['Op de website.', 'Hij vindt ze op de website van de bank.', 'Hij vindt ze op de website.', 'Op internet.', 'Op het internet.', 'Niet meer per brief, maar op de website.'] },
      { paragraph: 4, nl: 'Wanneer kan Tom munten en biljetten storten?', answer: 'Elke dag tussen negen en vier uur.', accept: ['Tussen negen en vier uur.', 'Tussen negen en vier.', 'Elke dag tussen negen en vier.', 'Elke dag tussen 9 en 4 uur.', 'Tussen 9 en 4 uur.', 'Hij kan elke dag tussen negen en vier uur storten.'] },
      { paragraph: 5, nl: 'Wat zegt de bank over de kredietkaart?', choices: ['De rente is hoog.', 'Tom moet er een kopen.', 'Tom krijgt er een.'], answer: 'De rente is hoog.' },
      { paragraph: 5, nl: 'Wie heeft de brief geschreven?', answer: 'Sarah Janssens, de bankier.', accept: ['Sarah Janssens.', 'De bankier.', 'De bankier Sarah Janssens.', 'Sarah Janssens heeft de brief geschreven.', 'De bankier heeft de brief geschreven.', 'Sarah.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het geld dat je van de bank krijgt en later in kleine bedragen betaalt, met rente?', answer: 'de lening', accept: ['lening', 'een lening'] },
        { nl: 'Hoe heet het nummer dat je in de winkel en bij de geldautomaat met je bankkaart gebruikt?', answer: 'de pincode', accept: ['pincode', 'een pincode'] },
        { nl: 'Waar haal je met je kaart geld, ook ’s nachts als de bank gesloten is?', answer: 'de geldautomaat', accept: ['geldautomaat', 'een geldautomaat', 'bij de geldautomaat', 'aan de geldautomaat'] },
        { nl: 'Hoe heet het kleine bedrag dat je elk jaar betaalt voor een lening, of krijgt op je spaarrekening?', answer: 'de rente', accept: ['rente'] },
        { nl: 'Hoe heet het papier van de bank met elke betaling en je saldo?', answer: 'het afschrift', accept: ['afschrift', 'een afschrift'] },
        { nl: 'Je betaalt met een biljet van 20 euro, en het kost 15 euro. Hoe heten de 5 euro die je van de kassier krijgt?', answer: 'het wisselgeld', accept: ['wisselgeld'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Tom heeft twee schulden.', task: 'Zeg het anders, met er … twee', answer: 'Tom heeft er twee.', accept: ['Hij heeft er twee.'] },
        { nl: 'De bank geeft Tom een lening.', task: 'Zeg het anders, met hem', answer: 'De bank geeft hem een lening.', accept: ['De bank geeft een lening aan hem.'] },
        { nl: 'Tom betaalt de huur met een overschrijving.', task: 'Zeg het in de verleden tijd, met heeft', answer: 'Tom heeft de huur met een overschrijving betaald.', accept: ['Tom heeft met een overschrijving de huur betaald.', 'Hij heeft de huur met een overschrijving betaald.'] },
        { nl: 'Tom gaat naar de bank. Hij heeft een lening nodig.', task: 'Zeg het in één zin, met omdat', answer: 'Tom gaat naar de bank omdat hij een lening nodig heeft.', accept: ['Omdat hij een lening nodig heeft, gaat Tom naar de bank.', 'Tom gaat naar de bank omdat hij een lening nodig heeft.'] },
        { nl: 'De rente op de lening is hoog. De rente op de spaarrekening is laag.', task: 'Zeg het in één zin, met hoger', answer: 'De rente op de lening is hoger dan de rente op de spaarrekening.', accept: ['De rente op de lening is hoger dan op de spaarrekening.', 'De rente op de spaarrekening is lager dan de rente op de lening.', 'De rente op de spaarrekening is lager dan op de lening.'] },
        { nl: 'Noor stopt een munt in haar spaarpot. Zij spaart voor een fiets.', task: 'Zeg het in één zin, met want', answer: 'Noor stopt een munt in haar spaarpot, want zij spaart voor een fiets.', accept: ['Noor stopt een munt in haar spaarpot want zij spaart voor een fiets.'] },
      ],
    },
  ],
};
