// Lesson 97 · B1 · b1-ongeluk — Uitgegleden op het ijs
// Reading part: the insurer's letter to Lotte after her fall on the ice, as in a B1 reading exam. Flemish setting (Leuven).
export default {
  reading: {
    type: 'reading', title: 'Een brief van de verzekering',
    instruction: 'Exam style, B1: four days after her fall, Lotte mailed her insurer about the costs; this is the insurer’s answer. Read it one part at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch what is paid, what is not, and what Lotte still has to send. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      {
        nl: 'Beste Lotte, dank voor je mail van 20 januari over je ongeluk van 16 januari. Je hebt een verzekering bij ons voor je fiets en voor ongelukken op de weg. In deze brief lees je wat wij hebben begrepen, wat wij betalen en wat wij nog van je nodig hebben. Lees de brief goed en antwoord binnen een maand.',
        en: 'Dear Lotte, thank you for your e-mail of 20 January about your accident of 16 January. You have insurance with us for your bike and for accidents on the road. In this letter you can read what we have understood, what we pay and what we still need from you. Read the letter carefully and answer within a month.',
      },
      {
        nl: 'Wat is er gebeurd? Op 16 januari reed je om acht uur ’s ochtends met de fiets naar de les. Het had die nacht gevroren en er lag ijs op het fietspad naast het park. Je gleed uit en viel van je fiets. Iemand belde de ambulance, en na tien minuten was die er. Op spoedgevallen zag de dokter dat je been gebroken was en dat je je pols had verstuikt. Je kreeg gips om je been en twee hechtingen in je hand. Er was geen andere fiets of auto bij het ongeluk: het was geen botsing en geen aanrijding.',
        en: 'What happened? On 16 January at eight in the morning you were cycling to class. It had frozen that night and there was ice on the cycle path next to the park. You slipped and fell off your bike. Someone called the ambulance, and after ten minutes it was there. In A&E the doctor saw that your leg was broken and that you had sprained your wrist. You got a plaster cast on your leg and two stitches in your hand. No other bike or car was involved in the accident: it was not a crash and not a collision.',
      },
      {
        nl: 'Wat betalen wij? Je verzekering betaalt de kosten van het ziekenhuis die de dokter of het ziekenhuis je niet teruggeeft: de ambulance, het gips, de hechtingen en de krukken. Je schrijft dat dit samen 312 euro was. Wij betalen ook de schade aan je fiets. Je schrijft dat het stuur kapot is, en dat de winkel 95 euro vraagt om hem te maken. Dat vinden wij goed. In het hele bedrag zit dus 407 euro.',
        en: 'What do we pay? Your insurance pays the hospital costs that the doctor or the hospital does not give back to you: the ambulance, the plaster cast, the stitches and the crutches. You write that this came to 312 euros in all. We also pay the damage to your bike. You write that the handlebars are broken, and that the shop asks 95 euros to repair them. We agree to that. So the total amount comes to 407 euros.',
      },
      {
        nl: 'Wat betalen wij niet? Je kleren betalen wij niet: je jas en je broek waren nat en vuil, maar niet kapot. De lessen die je gemist hebt, betalen wij ook niet. Had je je fiets niet meer kunnen gebruiken, dan hadden wij een maand een andere fiets betaald. Maar je fiets is na één week klaar, en daarom hoef je dat niet te vragen.',
        en: 'What do we not pay? We do not pay for your clothes: your coat and your trousers were wet and dirty, but not torn. We do not pay for the classes you missed either. If you had no longer been able to use your bike, we would have paid for another bike for a month. But your bike is ready after one week, and so you do not need to ask for that.',
      },
      {
        nl: 'Wat hebben wij nog nodig? Stuur ons binnen een maand: de brief van de dokter van spoedgevallen, de rekening van het ziekenhuis, de rekening van de winkel voor je fiets, en twee foto’s van je fiets na het ongeluk. Je stuurt alles als bijlage bij een mail, of met een brief naar ons kantoor in Leuven. Zodra wij alles hebben, storten wij het geld binnen twee weken op je rekening.',
        en: 'What do we still need? Send us within a month: the letter from the A&E doctor, the hospital bill, the shop’s bill for your bike, and two photos of your bike after the accident. You send everything as an attachment to an e-mail, or by letter to our office in Leuven. As soon as we have everything, we pay the money into your account within two weeks.',
      },
      {
        nl: 'Nog iets. Je schrijft dat je nu met krukken loopt en dat je zes weken niet kan fietsen. Je verzekering loopt ook in die weken; je hoeft die maand niet minder te betalen, maar ook niet meer. Wil je in die tijd met de bus naar de les? Dan betalen wij je ticket voor de bus, tot 40 euro per maand. Stuur ons dan je tickets.',
        en: 'One more thing. You write that you are now walking on crutches and that you cannot cycle for six weeks. Your insurance continues during those weeks too; you do not pay less that month, but not more either. Do you want to take the bus to class in that time? Then we pay for your bus ticket, up to 40 euros a month. Send us your tickets in that case.',
      },
      {
        nl: 'Wij wensen je veel beterschap en hopen dat je snel weer op je fiets zit. Heb je een vraag? Bel ons van maandag tot vrijdag tussen negen en vijf, of stuur een mail. Vriendelijke groeten, Pieter, van je verzekering in Leuven.',
        en: 'We wish you a speedy recovery and hope you are back on your bike soon. Do you have a question? Call us from Monday to Friday between nine and five, or send an e-mail. Kind regards, Pieter, from your insurance company in Leuven.',
      },
    ],
    glossary: [
      { nl: 'verzekering', en: 'insurance, insurance company (de verzekering)' },
      { nl: 'beterschap', en: 'recovery (veel beterschap: get well soon)' },
      { nl: 'vriendelijke groeten', en: 'kind regards (the usual closing of a letter)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van de verzekering aan Lotte', 'een brief van het ziekenhuis', 'een mail van Lotte aan Bram'], answer: 'een brief van de verzekering aan Lotte' },
      { paragraph: 0, nl: 'Wanneer moet Lotte antwoorden?', answer: 'Zij moet binnen een maand antwoorden.', accept: ['Binnen een maand.', 'Binnen één maand.', 'Ze moet binnen een maand antwoorden.', 'Lotte moet binnen een maand antwoorden.', 'Binnen de maand.'] },
      { paragraph: 1, nl: 'Een auto reed tegen de fiets van Lotte.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Wat zag de dokter op spoedgevallen?', answer: 'Dat haar been gebroken was en dat zij haar pols had verstuikt.', accept: ['Haar been was gebroken en haar pols was verstuikt.', 'Dat haar been gebroken was.', 'Haar been was gebroken.', 'Dat haar been gebroken was en dat ze haar pols had verstuikt.', 'De dokter zag dat haar been gebroken was en dat zij haar pols had verstuikt.', 'Haar been was gebroken en zij had haar pols verstuikt.', 'Haar been was gebroken en ze had haar pols verstuikt.'] },
      { paragraph: 2, nl: 'Wat is er kapot aan de fiets van Lotte?', choices: ['het stuur', 'de lamp', 'de batterij'], answer: 'het stuur' },
      { paragraph: 2, nl: 'Hoeveel betaalt de verzekering voor het ziekenhuis en de fiets samen?', answer: 'Samen betaalt de verzekering 407 euro.', accept: ['407 euro.', 'Zij betaalt 407 euro.', 'Ze betaalt 407 euro.', 'De verzekering betaalt 407 euro.', 'In het hele bedrag zit 407 euro.', '312 euro en 95 euro, samen 407 euro.'] },
      { paragraph: 3, nl: 'Waarom betaalt de verzekering geen andere fiets voor een maand?', choices: ['Omdat de fiets na een week klaar is.', 'Omdat Lotte geen fiets meer wil.', 'Omdat een andere fiets te duur is.'], answer: 'Omdat de fiets na een week klaar is.' },
      { paragraph: 3, nl: 'Wat betaalt de verzekering niet?', answer: 'De kleren van Lotte en de lessen die zij gemist heeft.', accept: ['De kleren en de lessen.', 'Haar kleren en de lessen die ze gemist heeft.', 'De kleren.', 'De jas en de broek, en de lessen.', 'Zij betaalt de kleren niet en de lessen niet.', 'Ze betaalt de kleren niet en de lessen niet.', 'De kleren van Lotte en de lessen die ze gemist heeft.'] },
      { paragraph: 4, nl: 'Hoeveel foto’s van haar fiets moet Lotte sturen?', answer: 'Zij moet twee foto’s van haar fiets sturen.', accept: ['Twee.', 'Twee foto’s.', 'Ze moet twee foto’s sturen.', 'Twee foto’s van haar fiets na het ongeluk.', 'Lotte moet twee foto’s sturen.', '2 foto’s.'] },
      { paragraph: 4, nl: 'Wanneer storten zij het geld op de rekening van Lotte?', answer: 'Binnen twee weken, zodra zij alles hebben.', accept: ['Binnen twee weken.', 'Zodra zij alles hebben.', 'Zodra ze alles hebben.', 'Zodra zij alles hebben, binnen twee weken.', 'Binnen twee weken nadat zij alles hebben.', 'Binnen 2 weken.', 'Zij storten het geld binnen twee weken.', 'Ze storten het geld binnen twee weken.'] },
      { paragraph: 5, nl: 'Hoeveel betaalt de verzekering voor de bus?', answer: 'Tot 40 euro per maand.', accept: ['40 euro per maand.', 'Tot 40 euro.', 'Zij betaalt het ticket voor de bus, tot 40 euro per maand.', 'Ze betaalt tot 40 euro per maand.', 'Het ticket voor de bus, tot 40 euro per maand.'] },
      { paragraph: 6, nl: '“Veel beterschap”: wat wenst Pieter?', choices: ['dat Lotte snel weer gezond is', 'dat Lotte een betere fiets koopt', 'dat Lotte beter leert fietsen'], answer: 'dat Lotte snel weer gezond is' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Twee auto’s rijden tegen elkaar. Wat is dat?', answer: 'de botsing', accept: ['botsing', 'een botsing', 'het ongeluk', 'een ongeluk', 'ongeluk'] },
        { nl: 'De auto met de sirene die je naar het ziekenhuis brengt als je gewond bent.', answer: 'de ambulance', accept: ['ambulance', 'een ambulance'] },
        { nl: 'Dit krijg je om je been als het gebroken is.', answer: 'het gips', accept: ['gips'] },
        { nl: 'Je loopt ermee als je been in het gips zit.', answer: 'de krukken', accept: ['krukken', 'de kruk', 'kruk', 'een kruk'] },
        { nl: 'Na het ongeluk is het stuur van de fiets kapot. De winkel vraagt 95 euro. Hoe heet dat, wat kapot is en geld kost?', answer: 'de schade', accept: ['schade'] },
        { nl: 'De auto die een kapotte auto meeneemt na een botsing.', answer: 'de takelwagen', accept: ['takelwagen', 'een takelwagen'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Lotte glijdt uit op het ijs.', task: 'Zeg het in de voltooide tijd, met is', answer: 'Lotte is uitgegleden op het ijs.', accept: ['Lotte is op het ijs uitgegleden.'] },
        { nl: 'Lotte verstuikt haar pols.', task: 'Zeg het in de voltooide tijd, met heeft', answer: 'Lotte heeft haar pols verstuikt.', accept: [] },
        { nl: 'Bram vindt een rolstoel. Daarna komt hij Lotte halen.', task: 'Zeg het in één zin: Bram had … toen hij …', answer: 'Bram had een rolstoel gevonden toen hij Lotte kwam halen.', accept: ['Toen Bram Lotte kwam halen, had hij een rolstoel gevonden.', 'Bram had een rolstoel gevonden, toen hij Lotte kwam halen.'] },
        { nl: 'Lotte kan niet fietsen.', task: 'Zeg het anders, met niet meer', answer: 'Lotte kan niet meer fietsen.', accept: [] },
        { nl: 'Lotte loopt met krukken. Zij wil niet in een rolstoel.', task: 'Zeg het in één zin, met omdat', answer: 'Lotte loopt met krukken omdat zij niet in een rolstoel wil.', accept: ['Lotte loopt met krukken, omdat zij niet in een rolstoel wil.', 'Omdat zij niet in een rolstoel wil, loopt Lotte met krukken.', 'Lotte loopt met krukken omdat ze niet in een rolstoel wil.'] },
        { nl: 'Een man of een vrouw belt de ambulance.', task: 'Zeg het korter, met iemand', answer: 'Iemand belt de ambulance.', accept: [] },
      ],
    },
  ],
};
