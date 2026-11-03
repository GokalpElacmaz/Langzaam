// Lesson 113 · B1 · b1-werk — Het bedrijf waarvoor Bram solliciteert
// Reading part: the vacancy at the Leuven bike company and the company's reply to Bram's application (Flemish setting).
export default {
  reading: {
    type: 'reading', title: 'Vacature: ingenieur',
    instruction: 'First the vacancy Bram answered, as it stood on the company’s website; then the letter the company sends him two weeks later. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English opens once its questions are answered. Watch who writes je and who writes u, and every waar- and wie-word.',
    paragraphs: [
      {
        nl: 'Vacature: ingenieur voor elektrische fietsen, voltijds of deeltijds, in Leuven. Wie zijn wij? Wij zijn een klein bedrijf in Leuven dat elektrische fietsen ontwerpt en maakt. Twaalf jaar geleden zijn wij begonnen met drie mensen in een garage. Vandaag werken er veertig arbeiders in onze fabriek, en in het kantoor werken tien mensen: ingenieurs, verkopers en een directeur. Onze fietsen rijden in heel België, en sinds vorig jaar ook in Nederland en Duitsland. Wij groeien, en daarom zoeken wij een nieuwe collega.',
        en: 'Vacancy: engineer for electric bikes, full-time or part-time, in Leuven. Who are we? We are a small company in Leuven that designs and makes electric bikes. Twelve years ago we started with three people in a garage. Today forty workers work in our factory, and ten people work in the office: engineers, salespeople and a director. Our bikes ride all over Belgium, and since last year also in the Netherlands and Germany. We are growing, and that is why we are looking for a new colleague.',
      },
      {
        nl: 'Wat ga je doen? Je ontwerpt samen met twee andere ingenieurs onze nieuwe fietsen: de motor, de batterij en alles wat elektrisch is. Je werkt in het kantoor, maar je bent ook vaak in de fabriek, waar je met de arbeiders praat over wat beter kan. Elke nieuwe fiets rijd je eerst op de weg, voordat een klant hem koopt. Je spreekt met de bedrijven waarvan wij de batterijen kopen, en soms ga je mee naar een klant in Nederland of Duitsland.',
        en: 'What will you do? Together with two other engineers you design our new bikes: the motor, the battery and everything that is electric. You work in the office, but you are also often in the factory, where you talk with the workers about what could be better. Every new bike you ride on the road first, before a customer buys it. You speak with the companies we buy the batteries from, and sometimes you go along to a customer in the Netherlands or Germany.',
      },
      {
        nl: 'Wie zoeken wij? Je hebt een diploma van ingenieur en drie jaar ervaring of meer. Je hebt kennis van batterijen en motoren. Je spreekt goed Nederlands en Engels; spreek je nog een andere taal, dan is dat nog beter. Je bent enthousiast, je werkt graag in een team, en je houdt van fietsen. Of je een fiets hebt, hoef je ons niet te vertellen: die krijg je van ons.',
        en: 'Who are we looking for? You have an engineering degree and three years’ experience or more. You have knowledge of batteries and motors. You speak good Dutch and English; if you speak another language too, that is even better. You are enthusiastic, you like working in a team, and you love bikes. Whether you have a bike, you do not need to tell us: you get one from us.',
      },
      {
        nl: 'Wat krijg je van ons? Een contract dat niet eindigt, voltijds of deeltijds. Een goed loon, een elektrische fiets van het bedrijf, en een verzekering voor het hele gezin. Twintig vakantiedagen per jaar, en elke dag warm eten in onze kantine. Overuren doen wij bijna nooit. Zin om bij ons te werken? Stuur je cv en je motivatiebrief voor 15 april naar mevrouw Janssens, directeur, op het adres onder deze vacature.',
        en: 'What do you get from us? A contract that does not end, full-time or part-time. A good salary, an electric bike from the company, and insurance for the whole family. Twenty days of leave a year, and a hot meal every day in our canteen. We hardly ever do overtime. Feel like working with us? Send your CV and your motivation letter before 15 April to Mrs Janssens, director, at the address under this vacancy.',
      },
      {
        nl: 'Het antwoord van het bedrijf. Geachte heer, dank u wel voor uw sollicitatie voor de functie van ingenieur. Wij hebben uw cv en uw motivatiebrief goed gelezen. Wij hebben 38 sollicitaties ontvangen, en u bent een van de vijf mensen die wij graag willen ontmoeten. Uw ervaring met batterijen past goed bij wat wij zoeken, en wij vonden het leuk dat u schrijft dat u nog nooit een fiets gehad hebt.',
        en: 'The company’s reply. Dear Sir, thank you for your application for the position of engineer. We have read your CV and your motivation letter carefully. We received 38 applications, and you are one of the five people we would like to meet. Your experience with batteries fits well with what we are looking for, and we liked that you write that you have never had a bike.',
      },
      {
        nl: 'Daarom nodigen wij u uit om op donderdag 24 april om tien uur naar ons kantoor in Leuven te komen. Wij praten dan ongeveer een uur over de functie en over u. Daarna toon ik u de fabriek en de kantine, en u ontmoet de twee ingenieurs met wie u zou samenwerken. Breng alstublieft uw diploma en uw identiteitskaart mee.',
        en: 'That is why we invite you to come to our office in Leuven on Thursday 24 April at ten o’clock. We will then talk for about an hour about the position and about you. After that I will show you the factory and the canteen, and you will meet the two engineers you would be working with. Please bring your degree certificate and your identity card.',
      },
      {
        nl: 'Kunt u op 24 april niet? Bel dan onze stagiair Pieter op 016 12 34 56; hij zoekt met u een andere dag. Wij zien u graag op 24 april. Met vriendelijke groeten, mevrouw Janssens, directeur.',
        en: 'Can you not make it on 24 April? Then call our intern Pieter on 016 12 34 56; he will find another day with you. We look forward to seeing you on 24 April. Kind regards, Mrs Janssens, director.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat wil het bedrijf met het eerste deel?', choices: ['een nieuwe collega vinden', 'fietsen aan klanten tonen', 'een nieuwe fabriek kopen'], answer: 'een nieuwe collega vinden' },
      { paragraph: 0, nl: 'Hoeveel mensen werken er in de fabriek, en hoeveel in het kantoor?', answer: 'Veertig in de fabriek en tien in het kantoor.', accept: ['Veertig en tien.', '40 en 10.', 'In de fabriek werken veertig arbeiders en in het kantoor tien mensen.', 'Veertig arbeiders en tien mensen.', 'Er werken veertig mensen in de fabriek en tien in het kantoor.', '40 in de fabriek en 10 in het kantoor.'] },
      { paragraph: 1, nl: 'De ingenieur werkt altijd in het kantoor, nooit in de fabriek.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 1, nl: 'Met wie praat de ingenieur in de fabriek, en waarover?', answer: 'Met de arbeiders, over wat beter kan.', accept: ['Met de arbeiders over wat beter kan.', 'Hij praat met de arbeiders over wat beter kan.', 'Met de arbeiders.', 'Met de arbeiders, over wat beter kan aan de fietsen.', 'Zij praat met de arbeiders over wat beter kan.'] },
      { paragraph: 2, nl: 'Hoeveel jaar ervaring moet je hebben?', answer: 'Drie jaar of meer.', accept: ['Drie jaar.', '3 jaar of meer.', 'Je moet drie jaar ervaring of meer hebben.', 'Drie jaar ervaring of meer.'] },
      { paragraph: 2, nl: 'Wat bedoelt het bedrijf met “die krijg je van ons”?', choices: ['Het bedrijf geeft je een fiets.', 'Je moet een fiets kopen.', 'Je krijgt een diploma van het bedrijf.'], answer: 'Het bedrijf geeft je een fiets.' },
      { paragraph: 3, nl: 'Hoeveel vakantiedagen krijg je per jaar?', answer: 'Twintig vakantiedagen per jaar.', accept: ['Twintig.', '20 vakantiedagen.', 'Twintig vakantiedagen.', '20.', 'Je krijgt twintig vakantiedagen per jaar.'] },
      { paragraph: 3, nl: 'Het personeel doet vaak overuren.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 4, nl: 'Hoeveel sollicitaties heeft het bedrijf gekregen, en hoeveel mensen wil het ontmoeten?', answer: '38 sollicitaties, en het wil vijf mensen ontmoeten.', accept: ['38 en vijf.', '38 sollicitaties en vijf mensen.', 'Het heeft 38 sollicitaties gekregen en wil vijf mensen ontmoeten.', '38 en 5.'] },
      { paragraph: 4, nl: 'Wat vond het bedrijf leuk in de brief van Bram?', answer: 'Dat hij schrijft dat hij nog nooit een fiets gehad heeft.', accept: ['Dat hij nog nooit een fiets gehad heeft.', 'Dat Bram nog nooit een fiets gehad heeft.', 'Dat hij nooit een fiets gehad heeft.', 'Dat hij geen fiets heeft.', 'Dat hij nog nooit een fiets heeft gehad.', 'Bram heeft nog nooit een fiets gehad.'] },
      { paragraph: 5, nl: 'Wanneer moet Bram naar het kantoor komen?', answer: 'Op donderdag 24 april om tien uur.', accept: ['Donderdag 24 april om tien uur.', 'Op 24 april om tien uur.', 'Op donderdag 24 april.', 'Op 24 april.', 'Om tien uur op donderdag 24 april.', 'Donderdag om tien uur.'] },
      { paragraph: 5, nl: 'Wat moet Bram meenemen naar het kantoor?', answer: 'Zijn diploma en zijn identiteitskaart.', accept: ['Zijn diploma en identiteitskaart.', 'Hij moet zijn diploma en zijn identiteitskaart meenemen.', 'Een diploma en een identiteitskaart.', 'Het diploma en de identiteitskaart.'] },
      { paragraph: 6, nl: 'Wat moet Bram doen als hij op 24 april niet kan?', answer: 'Dan moet hij de stagiair Pieter bellen.', accept: ['Pieter bellen.', 'De stagiair bellen.', 'Hij moet Pieter bellen.', 'Hij belt de stagiair Pieter.', 'Dan belt hij Pieter.', 'Bellen naar Pieter, de stagiair.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het grote huis waar arbeiders fietsen of auto’s maken?', answer: 'de fabriek', accept: ['fabriek', 'een fabriek'] },
        { nl: 'Hoe heet de kamer in een bedrijf waar het personeel samen eet?', answer: 'de kantine', accept: ['kantine', 'een kantine'] },
        { nl: 'Hoe heet een student die twee of drie maanden in een bedrijf werkt om het beroep te leren?', answer: 'de stagiair', accept: ['stagiair', 'een stagiair'] },
        { nl: 'Hoe heet het als de arbeiders niet werken omdat zij boos zijn op de werkgever?', answer: 'de staking', accept: ['staking', 'een staking'] },
        { nl: 'Hoe heet het geld dat je elke maand krijgt als je oud bent en niet meer werkt?', answer: 'het pensioen', accept: ['pensioen', 'een pensioen'] },
        { nl: 'Hoe heet de groep arbeiders die ’s nachts werkt?', answer: 'de nachtploeg', accept: ['nachtploeg', 'een nachtploeg'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Bram solliciteert voor een baan. Die baan is in Leuven.', task: 'Zeg het in één zin, met waarvoor', answer: 'De baan waarvoor Bram solliciteert, is in Leuven.', accept: ['De baan waarvoor Bram solliciteert is in Leuven.', 'De baan waarvoor hij solliciteert, is in Leuven.'] },
        { nl: 'Bram droomt van een loopbaan. Dit is die loopbaan.', task: 'Zeg het in één zin, met waarvan', answer: 'Dit is de loopbaan waarvan Bram droomt.', accept: ['Dit is de loopbaan waarvan hij droomt.'] },
        { nl: 'Mevrouw Janssens toont de fabriek. In de fabriek maken zij de fietsen.', task: 'Zeg het in één zin, met waar', answer: 'Mevrouw Janssens toont de fabriek waar zij de fietsen maken.', accept: ['Mevrouw Janssens toont de fabriek waar ze de fietsen maken.', 'Zij toont de fabriek waar zij de fietsen maken.'] },
        { nl: 'Bram zou met twee ingenieurs samenwerken. Hij ontmoet die ingenieurs.', task: 'Zeg het in één zin, met met wie', answer: 'Bram ontmoet de twee ingenieurs met wie hij zou samenwerken.', accept: ['Hij ontmoet de twee ingenieurs met wie hij zou samenwerken.', 'Bram ontmoet de ingenieurs met wie hij zou samenwerken.'] },
        { nl: 'Het personeel krijgt alles. Het personeel heeft het nodig.', task: 'Zeg het in één zin, met alles wat', answer: 'Het personeel krijgt alles wat het nodig heeft.', accept: ['Het personeel krijgt alles wat het nodig heeft'] },
        { nl: 'Bram werkt niet in Leuven. Hij moet elke dag pendelen.', task: 'Zeg het anders: Als Bram …, zou hij …', answer: 'Als Bram in Leuven werkte, zou hij niet elke dag moeten pendelen.', accept: ['Als Bram in Leuven zou werken, zou hij niet elke dag moeten pendelen.', 'Als Bram in Leuven werkte, zou hij niet elke dag hoeven te pendelen.', 'Als hij in Leuven werkte, zou hij niet elke dag moeten pendelen.', 'Als Bram in Leuven werkte, moest hij niet elke dag pendelen.'] },
      ],
    },
  ],
};
