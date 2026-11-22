// Lesson 220 · B2 · b2-loon — De eerste loonstrook
// Reading part: the letter from the HR department of the Leuven bike company that comes with Bram's first pay slip,
// explaining gross to net, the tax bill, meal vouchers, the company car, holiday pay and the year-end bonus
// (Flemish setting, Leuven).
const reading = {
  type: 'reading', title: 'Uitleg bij uw eerste loonstrook',
  instruction: 'Bram’s first pay slip from the Leuven bike company comes with this letter from the HR department to every new employee. Read it one section at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the amounts, what is taken off and in which order, and what the employer does not pay.',
  paragraphs: [
    {
      nl: 'Leuven, 30 september. Beste nieuwe collega, welkom in ons bedrijf! Samen met deze brief ontvangt u uw eerste loonstrook. Veel nieuwe werknemers vinden een loonstrook moeilijk te lezen, en dat begrijpen wij goed. Daarom legt de personeelsdienst in deze brief uit hoe uw nettoloon wordt berekend en wat u verder nog van ons krijgt. Lees de brief rustig, en bewaar hem bij uw arbeidsovereenkomst.',
      en: 'Leuven, 30 September. Dear new colleague, welcome to our company! Together with this letter you receive your first pay slip. Many new employees find a pay slip hard to read, and we understand that well. That is why the HR department explains in this letter how your net salary is calculated and what else you get from us. Read the letter calmly, and keep it with your employment contract.',
    },
    {
      nl: 'Van brutoloon naar nettoloon. Op de loonstrook staat eerst uw brutoloon: 3500 euro per maand, zoals in uw arbeidsovereenkomst staat. Dat is niet het bedrag dat u echt ontvangt. Eerst gaat de sociale bijdrage van het brutoloon af: 13,07 procent, of 457,45 euro. Met dat geld worden het pensioen, het ziekenfonds en de uitkeringen bij werkloosheid betaald. Daarna wordt op de rest de belasting berekend. Voor u is dat deze maand 790 euro. Het bedrag dat u na de bijdrage en de belasting krijgt, is uw nettoloon: 2252,55 euro. Dat bedrag wordt op de laatste dag van de maand gestort.',
      en: 'From gross to net salary. The pay slip first shows your gross salary: 3,500 euros a month, as stated in your employment contract. That is not the amount you actually receive. First the social security contribution comes off the gross salary: 13.07 per cent, or 457.45 euros. That money pays for pensions, the health insurance fund and unemployment benefits. Then the tax is calculated on the rest. For you that is 790 euros this month. The amount you get after the contribution and the tax is your net salary: 2,252.55 euros. That amount is paid in on the last day of the month.',
    },
    {
      nl: 'De belasting op uw loon. De belasting die elke maand van uw loon gaat, is nog niet het juiste bedrag: het klopt ongeveer, maar niet precies. Pas met de jaarlijkse aanslag wordt berekend hoeveel belasting u echt moet betalen op uw inkomen van het hele jaar. Die aanslag krijgt u een jaar later. Hebt u te veel betaald, dan krijgt u geld terug; hebt u te weinig betaald, dan moet u nog betalen. Sommige kosten zijn aftrekbaar, bijvoorbeeld de kosten voor de kinderopvang van kleine kinderen. Bewaar dus alle facturen van de kinderopvang.',
      en: 'The tax on your salary. The tax that comes off your salary every month is not yet the right amount: it is roughly right, but not exactly. Only with the annual tax bill is it calculated how much tax you really have to pay on your income for the whole year. You get that tax bill a year later. If you have paid too much, you get money back; if you have paid too little, you still have to pay. Some costs are deductible, for example the costs of day care for young children. So keep all the invoices from the day care.',
    },
    {
      nl: 'Maaltijdcheques. Voor elke dag die u werkt, krijgt u een maaltijdcheque van 8 euro. U betaalt daar zelf 1,09 euro van; die bijdrage ziet u ook op uw loonstrook. De maaltijdcheques komen op een kaart waarmee u in de supermarkt kunt betalen. In september hebt u 21 dagen gewerkt, dus u krijgt deze maand 21 maaltijdcheques, samen 168 euro. Let op: na een jaar kunt u een maaltijdcheque niet meer gebruiken. Wie zijn maaltijdcheques te lang bewaart, verliest ze.',
      en: 'Meal vouchers. For every day you work, you get a meal voucher of 8 euros. You pay 1.09 euros of that yourself; you also see that contribution on your pay slip. The meal vouchers go onto a card with which you can pay in the supermarket. In September you worked 21 days, so this month you get 21 meal vouchers, 168 euros together. Note: after a year you can no longer use a meal voucher. Anyone who keeps their meal vouchers too long loses them.',
    },
    {
      nl: 'Uw bedrijfswagen. U hebt van ons een bedrijfswagen gekregen. U mag hem niet alleen voor uw werk gebruiken, maar ook ’s avonds, in het weekend en op vakantie. Daarom telt hij voor de belasting als een deel van uw inkomen. Op uw loonstrook staat elke maand een klein bedrag voor de auto. Dat geld krijgt u niet, maar u betaalt er wel belasting op. Collega’s die met de fiets naar het werk komen, krijgen een toelage van 0,35 euro per kilometer. Voor u geldt dat niet, omdat u al een bedrijfswagen hebt.',
      en: 'Your company car. You have been given a company car by us. You may use it not only for your work, but also in the evening, at the weekend and on holiday. That is why it counts as part of your income for tax purposes. Every month your pay slip shows a small amount for the car. You do not get that money, but you do pay tax on it. Colleagues who come to work by bike get an allowance of 0.35 euros per kilometre. That does not apply to you, because you already have a company car.',
    },
    {
      nl: 'Vakantiegeld en eindejaarspremie. In juni krijgt u vakantiegeld: ongeveer 92 procent van uw brutoloon van één maand. In december krijgt u een eindejaarspremie, die ook de dertiende maand wordt genoemd. Beide bedragen hangen af van hoeveel maanden u bij ons gewerkt hebt. Omdat u op 1 september begonnen bent, krijgt u dit jaar een derde van een brutoloon als eindejaarspremie. Ook van het vakantiegeld en van de eindejaarspremie gaan eerst de bijdragen en daarna de belasting af.',
      en: 'Holiday pay and year-end bonus. In June you get holiday pay: about 92 per cent of one month’s gross salary. In December you get a year-end bonus, which is also called the thirteenth month. Both amounts depend on how many months you have worked for us. Because you started on 1 September, this year you get a third of a gross monthly salary as your year-end bonus. From the holiday pay and the year-end bonus, too, first the contributions and then the tax come off.',
    },
    {
      nl: 'Uw arbeidsovereenkomst. U hebt bij ons een vaste arbeidsovereenkomst. Wilt u later bij ons weggaan, dan moet u uw arbeidsovereenkomst met een brief opzeggen. De opzegtermijn hangt af van hoe lang u bij ons werkt: in de eerste drie maanden is dat één week, daarna wordt hij langer. Wie bij ons als interim werkt, heeft een andere arbeidsovereenkomst: die krijgt zijn loonstrook niet van ons, maar van het kantoor dat hem naar ons stuurt.',
      en: 'Your employment contract. You have a permanent employment contract with us. If you later want to leave us, you must give notice on your employment contract by letter. The notice period depends on how long you have worked for us: in the first three months it is one week, after that it gets longer. Anyone who works for us as a temp has a different employment contract: they get their pay slip not from us, but from the agency that sends them to us.',
    },
    {
      nl: 'Wat u niet van ons krijgt. Sommige toelagen en subsidies worden niet door uw werkgever betaald. Het kindergeld krijgt u maandelijks van het kantoor dat het kindergeld betaalt, en niet met uw loon. Een subsidie voor de isolatie van uw dak of voor zonnepanelen vraagt u aan bij de stad of bij de overheid. Als werknemer krijgt u wel 20 procent korting op een nieuwe fiets van ons bedrijf. Die korting wordt berekend op de prijs zonder btw.',
      en: 'What you do not get from us. Some allowances and subsidies are not paid by your employer. You get the child benefit monthly from the office that pays child benefit, and not with your salary. A subsidy for insulating your roof or for solar panels is applied for from the city or from the government. As an employee you do get a 20 per cent discount on a new bike from our company. That discount is calculated on the price without VAT.',
    },
    {
      nl: 'Hebt u nog vragen over uw loonstrook? Kom dan naar de personeelsdienst, op de eerste verdieping, of stuur ons een mail. Wij zijn er van maandag tot vrijdag van 8 tot 16 uur. Met vriendelijke groeten, de personeelsdienst.',
      en: 'Do you still have questions about your pay slip? Then come to the HR department, on the first floor, or send us an e-mail. We are there from Monday to Friday from 8 to 16 o’clock. Kind regards, the HR department.',
    },
  ],
  glossary: [
    { nl: 'dertiende', en: 'thirteenth (de dertiende maand: the thirteenth month, a name for the year-end bonus)' },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van een werkgever', 'een brief van de gemeente', 'een arbeidsovereenkomst'], answer: 'een brief van een werkgever' },
    { paragraph: 0, nl: 'Wat wil de personeelsdienst met deze brief?', choices: ['de loonstrook uitleggen', 'een nieuwe werknemer zoeken', 'de arbeidsovereenkomst opzeggen'], answer: 'de loonstrook uitleggen' },
    { paragraph: 1, nl: 'Hoeveel is het nettoloon deze maand?', answer: '2252,55 euro.', accept: ['Het nettoloon is 2252,55 euro.', 'Deze maand is het nettoloon 2252,55 euro.', 'Het nettoloon is deze maand 2252,55 euro.', '2252,55.'] },
    { paragraph: 1, nl: 'Wat wordt er met de sociale bijdrage betaald?', answer: 'Het pensioen, het ziekenfonds en de uitkeringen bij werkloosheid.', accept: ['Het pensioen, het ziekenfonds en de uitkeringen.', 'Met de sociale bijdrage worden het pensioen, het ziekenfonds en de uitkeringen bij werkloosheid betaald.', 'Daarmee worden het pensioen, het ziekenfonds en de uitkeringen bij werkloosheid betaald.', 'Het pensioen, het ziekenfonds en de werkloosheid.', 'Het ziekenfonds, het pensioen en de uitkeringen bij werkloosheid.'] },
    { paragraph: 2, nl: 'De belasting die elke maand van het loon gaat, is precies het juiste bedrag.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 2, nl: 'Welke kosten zijn aftrekbaar, volgens de brief?', answer: 'De kosten voor de kinderopvang.', accept: ['De kosten voor de kinderopvang van kleine kinderen.', 'De kinderopvang.', 'De kosten van de kinderopvang.', 'Kosten voor de kinderopvang.', 'De kosten voor de kinderopvang zijn aftrekbaar.', 'De kosten voor de kinderopvang van kleine kinderen zijn aftrekbaar.'] },
    { paragraph: 3, nl: 'Hoeveel betaalt de werknemer zelf voor een maaltijdcheque?', answer: '1,09 euro.', accept: ['Hij betaalt zelf 1,09 euro.', 'De werknemer betaalt zelf 1,09 euro.', 'Hij betaalt 1,09 euro.', 'De werknemer betaalt 1,09 euro.', '1,09 euro per maaltijdcheque.'] },
    { paragraph: 4, nl: 'Waarom telt de bedrijfswagen voor de belasting als een deel van het inkomen?', answer: 'Omdat de werknemer hem ook ’s avonds, in het weekend en op vakantie mag gebruiken.', accept: ['Omdat hij hem ook ’s avonds, in het weekend en op vakantie mag gebruiken.', 'Omdat je hem ook ’s avonds, in het weekend en op vakantie mag gebruiken.', 'Omdat u hem ook ’s avonds, in het weekend en op vakantie mag gebruiken.', 'Omdat hij hem niet alleen voor zijn werk mag gebruiken.', 'Omdat je hem niet alleen voor je werk mag gebruiken.', 'Omdat de werknemer hem niet alleen voor zijn werk mag gebruiken.', 'Hij mag hem ook ’s avonds, in het weekend en op vakantie gebruiken.'] },
    { paragraph: 4, nl: 'Waarom krijgt de nieuwe collega geen toelage van 0,35 euro per kilometer?', answer: 'Omdat hij al een bedrijfswagen heeft.', accept: ['Hij heeft al een bedrijfswagen.', 'Omdat hij een bedrijfswagen heeft.', 'Omdat de nieuwe collega al een bedrijfswagen heeft.', 'Omdat u al een bedrijfswagen hebt.', 'Omdat hij niet met de fiets naar het werk komt.', 'Omdat hij al een auto van het bedrijf heeft.'] },
    { paragraph: 5, nl: 'Wat bedoelt de personeelsdienst met “de dertiende maand”?', choices: ['de eindejaarspremie', 'de maand december', 'het vakantiegeld'], answer: 'de eindejaarspremie' },
    { paragraph: 5, nl: 'Hoeveel eindejaarspremie krijgt de nieuwe collega dit jaar?', choices: ['een derde van een brutoloon', 'een heel brutoloon', '92 procent van een brutoloon'], answer: 'een derde van een brutoloon' },
    { paragraph: 6, nl: 'Hoe moet je je arbeidsovereenkomst opzeggen?', answer: 'Met een brief.', accept: ['Je moet je arbeidsovereenkomst met een brief opzeggen.', 'Je moet hem met een brief opzeggen.', 'Met een brief opzeggen.', 'U moet uw arbeidsovereenkomst met een brief opzeggen.', 'Je zegt hem met een brief op.', 'Je zegt je arbeidsovereenkomst met een brief op.'] },
    { paragraph: 7, nl: 'Waar vraag je een subsidie voor de isolatie van je dak aan?', answer: 'Bij de stad of bij de overheid.', accept: ['Bij de stad of de overheid.', 'Je vraagt hem aan bij de stad of bij de overheid.', 'Die vraag je aan bij de stad of bij de overheid.', 'Bij de overheid of bij de stad.', 'Bij de stad of bij de overheid, niet bij de werkgever.'] },
    { paragraph: 8, nl: 'Waar is de personeelsdienst?', answer: 'Op de eerste verdieping.', accept: ['De personeelsdienst is op de eerste verdieping.', 'Hij is op de eerste verdieping.', 'Die is op de eerste verdieping.', 'Op de eerste verdieping van het bedrijf.'] },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
    items: [
      { nl: 'Hoe heet het papier waarop elke maand staat hoeveel loon je krijgt?', answer: 'de loonstrook', accept: ['loonstrook', 'een loonstrook'] },
      { nl: 'Hoe heet het loon in je arbeidsovereenkomst, voor de bijdragen en de belasting?', answer: 'het brutoloon', accept: ['brutoloon', 'een brutoloon'] },
      { nl: 'Hoe heet de auto die je van je werkgever krijgt en die je ook op vakantie mag gebruiken?', answer: 'de bedrijfswagen', accept: ['bedrijfswagen', 'een bedrijfswagen'] },
      { nl: 'Hoe heet het extra geld dat je in december van je werkgever krijgt?', answer: 'de eindejaarspremie', accept: ['eindejaarspremie', 'een eindejaarspremie'] },
      { nl: 'Hoe heet het contract tussen een werkgever en een werknemer?', answer: 'de arbeidsovereenkomst', accept: ['arbeidsovereenkomst', 'een arbeidsovereenkomst'] },
      { nl: 'Hoe heet de brief waarin staat hoeveel belasting je voor het hele jaar moet betalen?', answer: 'de aanslag', accept: ['aanslag', 'een aanslag'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'De personeelsdienst berekent het nettoloon.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het nettoloon wordt door de personeelsdienst berekend.', accept: ['Het nettoloon wordt berekend door de personeelsdienst.'] },
      { nl: 'Het bedrijf heeft de maaltijdcheques op de kaart gezet.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De maaltijdcheques zijn door het bedrijf op de kaart gezet.', accept: ['De maaltijdcheques zijn op de kaart gezet door het bedrijf.', 'De maaltijdcheques werden door het bedrijf op de kaart gezet.', 'De maaltijdcheques werden op de kaart gezet door het bedrijf.'] },
      { nl: 'Dit is de bedrijfswagen. Bram heeft hem van zijn werkgever gekregen.', task: 'Zeg het in één zin, met die', answer: 'Dit is de bedrijfswagen die Bram van zijn werkgever heeft gekregen.', accept: ['Dit is de bedrijfswagen die Bram van zijn werkgever gekregen heeft.'] },
      { nl: 'Het brutoloon is 3500 euro. Toch krijgt Bram veel minder.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel het brutoloon 3500 euro is, krijgt Bram veel minder.', accept: ['Bram krijgt veel minder, hoewel het brutoloon 3500 euro is.', 'Hoewel het brutoloon 3500 euro is, krijgt Bram toch veel minder.', 'Bram krijgt toch veel minder, hoewel het brutoloon 3500 euro is.', 'Bram krijgt veel minder hoewel het brutoloon 3500 euro is.'] },
      { nl: 'Als u te veel belasting betaald hebt, krijgt u geld terug.', task: 'Zeg het zonder als: begin met Hebt u', answer: 'Hebt u te veel belasting betaald, dan krijgt u geld terug.', accept: ['Hebt u te veel belasting betaald, dan krijgt u het geld terug.'] },
      { nl: 'Bewaar de facturen van de kinderopvang.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou de facturen van de kinderopvang moeten bewaren.', accept: ['De facturen van de kinderopvang zou je moeten bewaren.', 'U zou de facturen van de kinderopvang moeten bewaren.'] },
    ],
  },
];

export default { reading, dutchOnly };
