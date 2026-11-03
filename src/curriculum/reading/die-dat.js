// Lesson 61 · A2 · die-dat — De buurman die altijd leest
// Reading part: a short news item from a city in the Netherlands about a man who always reads, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'De man die altijd leest',
    instruction: 'Exam style, A2: a short news item from a city in the Netherlands, and what Lotte and Bram say when they read it. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the relative clauses with die and dat: they tell you which person or thing is meant.',
    paragraphs: [
      { nl: 'Een stad in Nederland. Elke dag zit een oude man op de bank in het park, met een boek. De mensen die in de stad wonen, kennen hem: hij is de man die altijd leest. Wat is er gisteren gebeurd? De stad heeft hem een cadeau gegeven.', en: 'A city in the Netherlands. Every day an old man sits on the bench in the park, with a book. The people who live in the city know him: he is the man who always reads. What happened yesterday? The city gave him a present.' },
      { nl: 'De man is tachtig jaar. Vroeger was hij leraar aan de universiteit. Zijn vak was Nederlands. Zijn studenten herinneren zich hem goed: hij was de leraar die altijd het antwoord wist. Nu leest hij elke dag in het park, ook als het regent.', en: 'The man is eighty. He used to be a teacher at the university. His subject was Dutch. His students remember him well: he was the teacher who always knew the answer. Now he reads in the park every day, even when it rains.' },
      { nl: 'De kinderen uit de straat komen vaak naar de bank. Ze vragen: “Wat lees je?” Dan vertelt de man wat er in het boek gebeurt. “Een boek is een vriend die altijd antwoord geeft,” zegt hij. De buurvrouw die naast hem woont, maakt elke middag koffie voor hem.', en: 'The children from the street often come to the bench. They ask: “What are you reading?” Then the man tells them what happens in the book. “A book is a friend who always gives an answer,” he says. The neighbour who lives next to him makes coffee for him every afternoon.' },
      { nl: 'Gisteren was het zijn verjaardag. De stad heeft een nieuwe bank in het park gemaakt, en op de bank staat nu zijn naam. De bibliotheek van de stad gaf hem een kaart: hij mag nu elke week tien boeken meenemen, en hij moet niet betalen. “Dat is het mooiste cadeau dat ik ken,” zei de man, en hij las weer.', en: 'Yesterday was his birthday. The city has made a new bench in the park, and his name is now on the bench. The city library gave him a card: he may now take ten books along every week, and he does not have to pay. “That is the best present I know,” said the man, and he went on reading.' },
      { nl: 'Lotte leest het in de krant en lacht: “Bram, dat is onze buurman die altijd leest! Maar dan in Nederland.” Bram: “Weet jij nu de naam van onze buurman?” Lotte: “Nee, nog altijd niet!”', en: 'Lotte reads it in the paper and laughs: “Bram, that is our neighbour who always reads! But in the Netherlands.” Bram: “Do you know our neighbour’s name now?” Lotte: “No, still not!”' },
    ],
    items: [
      { paragraph: 0, nl: 'Waar lees je dit?', choices: ['in de krant', 'in een brief van de buurman', 'in een boek'], answer: 'in de krant' },
      { paragraph: 0, nl: 'Wat heeft de stad gisteren gedaan?', answer: 'De stad heeft de man een cadeau gegeven.', accept: ['Zij heeft hem een cadeau gegeven.', 'Ze heeft hem een cadeau gegeven.', 'De stad heeft hem een cadeau gegeven.', 'Een cadeau gegeven.', 'De stad gaf hem een cadeau.', 'De stad gaf de man een cadeau.'] },
      { paragraph: 1, nl: 'De man was vroeger leraar aan de universiteit.', choices: ['Waar', 'Niet waar'], answer: 'Waar' },
      { paragraph: 1, nl: 'Hoe oud is de man?', answer: 'De man is tachtig jaar.', accept: ['Tachtig jaar.', '80 jaar.', 'Hij is tachtig jaar.', 'Hij is tachtig.', 'Hij is 80 jaar.', 'Tachtig.'] },
      { paragraph: 2, nl: 'Wie maakt elke middag koffie voor de man?', answer: 'De buurvrouw die naast hem woont, maakt elke middag koffie voor hem.', accept: ['De buurvrouw.', 'De buurvrouw die naast hem woont.', 'Zijn buurvrouw.', 'De buurvrouw maakt koffie voor hem.', 'De vrouw die naast hem woont.'] },
      { paragraph: 3, nl: 'Wat is het cadeau van de bibliotheek?', choices: ['een kaart: elke week tien boeken', 'een nieuwe bank in het park', 'een boek met zijn naam'], answer: 'een kaart: elke week tien boeken' },
      { paragraph: 4, nl: 'Weet Lotte de naam van haar buurman?', choices: ['Ja', 'Nee'], answer: 'Nee' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the news item and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Waar zit de oude man elke dag?', answer: 'Hij zit elke dag op de bank in het park.', accept: ['Op de bank in het park.', 'In het park.', 'Op de bank.', 'Hij zit op de bank in het park.', 'Elke dag zit hij op de bank in het park.', 'De man zit elke dag op de bank in het park.'] },
        { nl: 'Wat was het vak van de man?', answer: 'Zijn vak was Nederlands.', accept: ['Nederlands.', 'Het vak was Nederlands.', 'Hij gaf Nederlands.', 'Zijn vak was Nederlands aan de universiteit.'] },
        { nl: 'Wat vertelt de man aan de kinderen?', answer: 'Hij vertelt wat er in het boek gebeurt.', accept: ['Wat er in het boek gebeurt.', 'Hij vertelt wat er in het boek gebeurt.', 'Wat er in het boek gebeurt, vertelt hij.', 'De man vertelt wat er in het boek gebeurt.'] },
        { nl: 'Hoeveel boeken mag de man elke week meenemen?', answer: 'Hij mag elke week tien boeken meenemen.', accept: ['Tien.', 'Tien boeken.', 'Tien boeken elke week.', 'Elke week tien boeken.', 'Hij mag tien boeken meenemen.', '10 boeken.'] },
        { nl: 'Waar heeft de buurman van Bram en Lotte vroeger gewerkt?', answer: 'Hij heeft aan de universiteit gewerkt.', accept: ['Aan de universiteit.', 'De buurman heeft aan de universiteit gewerkt.', 'Hij werkte aan de universiteit.', 'Aan de universiteit in Leuven.', 'Hij heeft vroeger aan de universiteit gewerkt.'] },
        { nl: 'Kent de collega van Bram al mensen in Leuven?', answer: 'Nee, hij kent in Leuven nog geen mensen.', accept: ['Nee.', 'Nee, nog niet.', 'Nee, hij kent nog geen mensen in Leuven.', 'Nee, hij kent in Leuven nog geen mensen.', 'Nee, hij kent nog geen mensen.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: die, dat or waar (join the two sentences into one with a relative clause starting with that word; the verb of the clause goes to the end), gisteren (say it in the perfect tense, starting with gisteren).',
      items: [
        { nl: 'Ik heb een leraar. Hij geeft heel goed les.', task: 'die', answer: 'Ik heb een leraar die heel goed les geeft.' },
        { nl: 'Dat is de buurman. Hij leest altijd.', task: 'die', answer: 'Dat is de buurman die altijd leest.' },
        { nl: 'Lotte heeft een boek. Het boek is heel oud.', task: 'dat', answer: 'Lotte heeft een boek dat heel oud is.' },
        { nl: 'Dit is het huis. Bram en Lotte wonen in het huis.', task: 'waar', answer: 'Dit is het huis waar Bram en Lotte wonen.' },
        { nl: 'Wie is de vrouw? Zij zit met haar twee katten aan de deur.', task: 'die', answer: 'Wie is de vrouw die met haar twee katten aan de deur zit?' },
        { nl: 'De buurman vertelt het antwoord.', task: 'gisteren', answer: 'Gisteren heeft de buurman het antwoord verteld.', accept: ['De buurman heeft gisteren het antwoord verteld.'] },
      ],
    },
  ],
};
