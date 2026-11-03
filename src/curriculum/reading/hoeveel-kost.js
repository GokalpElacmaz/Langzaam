// Lesson 80 · B1 · hoeveel-kost — Hoeveel kost het?
// Reading part: the city's information page for first-time renters, which Lotte sends Tom before he signs. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Je eerste huurcontract in Leuven',
    instruction: 'Before Tom signs his contract, Lotte sends him a page from the city’s website for people who rent a home for the first time. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English and glosses open once its questions are answered. Watch the amounts and the dates.',
    paragraphs: [
      {
        nl: 'Je hebt een appartement of een kamer gevonden, en je wilt er wonen. Gefeliciteerd! Maar lees wat hier staat voor je het contract tekent. Hier lees je wat er in een huurcontract staat, hoeveel je betaalt en wat je moet doen als er een probleem is. Elk jaar huren ongeveer 5000 studenten en jonge mensen voor de eerste keer een woning in Leuven. Veel van hen tekenen te snel, en dat is niet slim.',
        en: 'You have found a flat or a room, and you want to live there. Congratulations! But read what it says here before you sign the contract. Here you can read what is in a rental contract, how much you pay and what you have to do when there is a problem. Every year about 5,000 students and young people rent a home in Leuven for the first time. Many of them sign too fast, and that is not clever.',
      },
      {
        nl: 'De huur. In het contract staat het bedrag dat je elke maand betaalt: de huur. Je betaalt de huur per maand, op de eerste dag van de maand, op de rekening van de eigenaar. Water, verwarming en elektriciteit zijn vaak niet in de huur: die betaal je ook, elke maand. Vraag de eigenaar hoeveel die kosten ongeveer zijn. In een oud huis is de verwarming duur, in een nieuw appartement goedkoper. Een kamer kost in Leuven ongeveer 450 euro per maand, een appartement met één slaapkamer 700 of 800 euro.',
        en: 'The rent. The contract states the amount you pay every month: the rent. You pay the rent per month, on the first day of the month, into the owner’s account. Water, heating and electricity are often not in the rent: you pay those too, every month. Ask the owner roughly how much those cost. In an old house the heating is expensive, in a new flat cheaper. A room in Leuven costs about 450 euros a month, a flat with one bedroom 700 or 800 euros.',
      },
      {
        nl: 'De waarborg. De waarborg is een bedrag dat je aan het begin betaalt: vaak twee keer de huur. Dat geld staat op een rekening op jouw naam, niet op de rekening van de eigenaar. Ga je weg, en is het appartement schoon en niet kapot? Dan krijg je het bedrag van die rekening. Heb je niet genoeg gespaard voor de waarborg? Dan kan je het geld lenen bij de bank of bij je familie, en je betaalt het later in kleine bedragen.',
        en: 'The deposit. The deposit is an amount you pay at the start: often twice the rent. That money sits in an account in your name, not in the owner’s account. Are you leaving, and is the flat clean and not damaged? Then you get the amount from that account. Have you not saved enough for the deposit? Then you can borrow the money from the bank or from your family, and you pay it back later in small amounts.',
      },
      {
        nl: 'Wat staat er nog in het contract? De naam en het adres van de eigenaar en van jou. De datum: wanneer begint het contract, en hoe lang is het? Een contract voor een kamer voor een student is vaak voor één jaar; een ander contract is vaak voor drie jaar of langer. Er staat ook in of je een hond of een kat mag hebben, en hoeveel mensen er in de woning mogen wonen. Lees dat goed: een eigenaar die geen dieren wil, wil ook geen kleine hond.',
        en: 'What else is in the contract? The name and address of the owner and of you. The date: when does the contract begin, and how long is it? A contract for a student’s room is often for one year; another contract is often for three years or longer. It also says whether you may have a dog or a cat, and how many people may live in the home. Read that carefully: an owner who wants no animals does not want a small dog either.',
      },
      {
        nl: 'Een probleem? Is de verwarming kapot, of regent het in de slaapkamer? Dan bel je de eigenaar, en de eigenaar betaalt de loodgieter of de elektricien. Maar heb jij de spiegel in de badkamer kapot gemaakt? Dan betaal jij. Stuur de eigenaar altijd een bericht met een foto: dan weet je later nog wat er is gebeurd, en je hebt geen ruzie.',
        en: 'A problem? Is the heating broken, or is it raining into the bedroom? Then you call the owner, and the owner pays the plumber or the electrician. But did you break the mirror in the bathroom? Then you pay. Always send the owner a message with a photo: then you will still know later what happened, and you have no argument.',
      },
      {
        nl: 'Weggaan. Wil je weggaan? Dan schrijf je de eigenaar een brief, drie maanden voor de laatste dag. Op de laatste dag is het appartement schoon en leeg, en je geeft de sleutels aan de eigenaar. De eigenaar kijkt naar de muren, de vloer en de keuken. Zijn de kamers schoon en de spullen niet kapot? Dan krijg je de waarborg.',
        en: 'Leaving. Do you want to leave? Then you write the owner a letter, three months before the last day. On the last day the flat is clean and empty, and you give the keys to the owner. The owner looks at the walls, the floor and the kitchen. Are the rooms clean and the things not broken? Then you get the deposit.',
      },
      {
        nl: 'Drie tips. Lees het contract twee keer. Begrijp je het niet? Vraag het aan de eigenaar, of aan een vriend die al huurt. Betaal de huur en de waarborg nooit contant, maar altijd van je rekening: dan heb je een bon. Heb je nog een vraag? Bel naar het stadhuis, 016 27 20 00, elke dag tussen negen en vier uur.',
        en: 'Three tips. Read the contract twice. Don’t you understand it? Ask the owner, or a friend who already rents. Never pay the rent and the deposit in cash, but always from your account: then you have a receipt. Do you still have a question? Call the town hall, 016 27 20 00, every day between nine and four.',
      },
    ],
    glossary: [
      { nl: 'probleem', en: 'problem (het probleem)' },
      { nl: 'elektriciteit', en: 'electricity (de elektriciteit)' },
      { nl: 'tips', en: 'tips (de tip)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van een eigenaar', 'een contract', 'een stuk op de website van de stad'], answer: 'een stuk op de website van de stad' },
      { paragraph: 0, nl: 'Voor wie is dit stuk?', choices: ['voor eigenaars van woningen', 'voor mensen die een woning huren', 'voor de ouders van studenten'], answer: 'voor mensen die een woning huren' },
      { paragraph: 1, nl: 'Wanneer betaal je de huur?', answer: 'Op de eerste dag van de maand.', accept: ['Op de eerste van de maand.', 'Elke maand op de eerste dag.', 'Je betaalt de huur op de eerste dag van de maand.', 'Op de eerste dag.', 'Per maand, op de eerste dag van de maand.'] },
      { paragraph: 1, nl: 'Water en verwarming zijn altijd in de huur.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoeveel is de waarborg vaak?', answer: 'Twee keer de huur.', accept: ['Vaak twee keer de huur.', 'De waarborg is vaak twee keer de huur.', 'Twee keer de huur per maand.', '2 keer de huur.', 'Twee maanden huur.'] },
      { paragraph: 2, nl: 'Op de rekening van wie staat de waarborg?', answer: 'Op een rekening op jouw naam.', accept: ['Op jouw naam.', 'Op mijn naam.', 'Op een rekening op mijn naam.', 'Op een rekening op de naam van de mens die huurt.', 'Niet op de rekening van de eigenaar.', 'De waarborg staat op een rekening op jouw naam.'] },
      { paragraph: 3, nl: 'Hoe lang is een contract voor een kamer voor een student vaak?', answer: 'Vaak één jaar.', accept: ['Eén jaar.', 'Een jaar.', 'Voor één jaar.', '1 jaar.', 'Het is vaak voor één jaar.', 'Vaak voor één jaar.'] },
      { paragraph: 3, nl: '“Een eigenaar die geen dieren wil, wil ook geen kleine hond.” Wat staat hier?', choices: ['Een kleine hond mag altijd.', 'Een kleine hond mag ook niet.', 'Een kat mag wel.'], answer: 'Een kleine hond mag ook niet.' },
      { paragraph: 4, nl: 'Wie betaalt de loodgieter als de verwarming kapot is?', answer: 'De eigenaar.', accept: ['De eigenaar betaalt de loodgieter.', 'De eigenaar betaalt.', 'Dan betaalt de eigenaar.', 'De eigenaar betaalt de loodgieter of de elektricien.'] },
      { paragraph: 4, nl: 'Waarom stuur je de eigenaar een bericht met een foto?', choices: ['omdat de eigenaar foto’s mooi vindt', 'omdat je dan later geen ruzie hebt', 'omdat de eigenaar in Gent woont'], answer: 'omdat je dan later geen ruzie hebt' },
      { paragraph: 5, nl: 'Wanneer schrijf je de eigenaar een brief als je wilt weggaan?', answer: 'Drie maanden voor de laatste dag.', accept: ['Drie maanden voor je weggaat.', '3 maanden voor de laatste dag.', 'Je schrijft de brief drie maanden voor de laatste dag.', 'Drie maanden voor het contract stopt.', 'Drie maanden voor de laatste dag schrijf je een brief.'] },
      { paragraph: 6, nl: 'Je betaalt de waarborg het best contant.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het. One item has a blank: type the missing word.',
      items: [
        { nl: 'Hoe heet de vrouw of de man van wie het appartement is, en aan wie je elke maand de huur betaalt?', answer: 'de eigenaar', accept: ['eigenaar', 'een eigenaar'] },
        { nl: 'Hoe heet het geld dat je aan het begin betaalt, vaak twee keer de huur, op een rekening op jouw naam?', answer: 'de waarborg', accept: ['waarborg', 'een waarborg'] },
        { nl: 'Je betaalt elke maand 750 euro. Hoe heet dat: niet de rekening, maar die 750 euro?', answer: 'het bedrag', accept: ['bedrag', 'een bedrag'] },
        { nl: 'Hoe heet het papier dat jij en de eigenaar tekenen voor je in het appartement woont?', answer: 'het contract', accept: ['contract', 'een contract', 'het huurcontract', 'huurcontract'] },
        { nl: 'Je doet het op maandag en ook op dinsdag: dan doe je het twee ___.', answer: 'keer', accept: ['keren'] },
        { nl: 'Waar zoek je een appartement als je thuis op je laptop zoekt? Op het …', answer: 'het internet', accept: ['internet', 'op het internet', 'op internet'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Tom bezoekt drie appartementen.', task: 'Zeg het in de verleden tijd, met heeft', answer: 'Tom heeft drie appartementen bezocht.', accept: ['Tom heeft er drie bezocht.'] },
        { nl: 'Lotte leent Tom 500 euro.', task: 'Zeg het anders, met hem', answer: 'Lotte leent hem 500 euro.', accept: ['Lotte leent 500 euro aan hem.', 'Zij leent hem 500 euro.'] },
        { nl: 'Het eerste appartement is duur. Het tweede appartement is goedkoop.', task: 'Zeg het in één zin, met goedkoper', answer: 'Het tweede appartement is goedkoper dan het eerste.', accept: ['Het tweede appartement is goedkoper dan het eerste appartement.', 'Het tweede is goedkoper dan het eerste.', 'Het eerste appartement is duurder dan het tweede.'] },
        { nl: 'Tom zoekt elke avond op internet.', task: 'Zeg het in de verleden tijd, met zocht', answer: 'Tom zocht elke avond op internet.', accept: ['Elke avond zocht Tom op internet.', 'Hij zocht elke avond op internet.'] },
        { nl: 'Ik geef het geld in december aan Lotte.', task: 'Zeg het anders, met haar', answer: 'Ik geef haar het geld in december.', accept: ['Ik geef haar in december het geld.', 'In december geef ik haar het geld.', 'Ik geef het geld in december aan haar.'] },
        { nl: 'In Leuven zijn veel studenten.', task: 'Zeg het anders, met er', answer: 'Er zijn veel studenten in Leuven.', accept: ['In Leuven zijn er veel studenten.', 'Er zijn in Leuven veel studenten.'] },
      ],
    },
  ],
};
