// Lesson 213 · B2 · b2-algebra — Plus, min, maal, gedeeld door
// Reading part: Noor's maths assignment (the cost of a class trip from Leuven to Oostende), with Lotte's comments.
// One calculation is deliberately wrong (order of operations in part five); Lotte corrects it at the end.
export default {
  reading: {
    type: 'reading', title: 'Taak wiskunde: een dag naar Oostende',
    instruction: 'Noor has to work out for school what a class trip from Leuven to Oostende costs, and Lotte adds her comments at the end. Read the assignment one part at a time: choose where there are buttons, type a full Dutch sentence where there is a box. Check the sums as you go: one of them is wrong.',
    paragraphs: [
      {
        nl: 'Taak wiskunde van Noor, met opmerkingen van Lotte. Opdracht: onze klas gaat in juni een dag met de trein van Leuven naar Oostende. Bereken wat die dag kost, voor de hele groep en per leerling. Schrijf bij elke som op welke bewerkingen je gebruikt, en rond de laatste uitkomst af op twee cijfers na de komma.',
        en: 'Maths assignment by Noor, with comments by Lotte. Task: in June our class is going to Oostende for a day by train from Leuven. Calculate what that day costs, for the whole group and per pupil. For every sum, write down which operations you use, and round the last result to two digits after the decimal comma.',
      },
      {
        nl: 'Deel één: de trein. Wij zijn met 23 leerlingen en 2 leerkrachten. 23 plus 2 is 25: er gaan dus 25 personen mee. Een ticket naar Oostende en terug kost 12 euro per persoon, en 25 maal 12 is 300. Maar een groep krijgt korting en betaalt maar 4/5 van de prijs. In die breuk is 4 de teller en 5 de noemer. Ik deel dus eerst door de noemer: 300 gedeeld door 5 is 60. Daarna doe ik maal de teller: 4 maal 60 is 240. De trein kost 240 euro. De korting is 300 min 240, en dat is 60 euro.',
        en: 'Part one: the train. There are 23 pupils and 2 teachers. 23 plus 2 is 25: so 25 people are going. A ticket to Oostende and back costs 12 euros per person, and 25 times 12 is 300. But a group gets a discount and pays only 4/5 of the price. In that fraction 4 is the numerator and 5 the denominator. So first I divide by the denominator: 300 divided by 5 is 60. Then I multiply by the numerator: 4 times 60 is 240. The train costs 240 euros. The discount is 300 minus 240, and that is 60 euros.',
      },
      {
        nl: 'Deel twee: het eten. Op het strand eet iedereen een pannenkoek van 4,50 euro en drinkt iedereen een fles water van 1,50 euro. Hier zet ik haakjes, omdat ik eerst moet optellen wat één persoon betaalt: 25 maal (4,50 plus 1,50) is 25 maal 6, en dat is 150. Zonder haakjes zou ik 25 maal 4,50 plus 1,50 schrijven. Dan komt maal eerst, en is de uitkomst 114 euro: te weinig, want dan betaal ik maar één fles water. Het eten kost 150 euro.',
        en: 'Part two: the food. On the beach everyone eats a pancake at 4.50 euros and everyone drinks a bottle of water at 1.50 euros. Here I put brackets, because I first have to add up what one person pays: 25 times (4.50 plus 1.50) is 25 times 6, and that is 150. Without brackets I would write 25 times 4.50 plus 1.50. Then times comes first, and the result is 114 euros: too little, because then I pay for only one bottle of water. The food costs 150 euros.',
      },
      {
        nl: 'Deel drie: de prijs per leerling. Ik tel de trein en het eten op: 240 plus 150 is 390 euro. De twee leerkrachten betalen niet, dus de 23 leerlingen betalen alles samen. De prijs per leerling ken ik nog niet: dat is de onbekende. Ik schrijf haar als een variabele, de letter x. 23 maal x is 390, dus x is 390 gedeeld door 23. Op mijn rekenmachine staat 16,9565. Het derde cijfer na de komma is een 6, dus ik rond af naar boven: elke leerling betaalt 16,96 euro.',
        en: 'Part three: the price per pupil. I add up the train and the food: 240 plus 150 is 390 euros. The two teachers do not pay, so the 23 pupils pay everything together. I do not know the price per pupil yet: that is the unknown. I write it as a variable, the letter x. 23 times x is 390, so x is 390 divided by 23. My calculator shows 16.9565. The third digit after the comma is a 6, so I round up: every pupil pays 16.96 euros.',
      },
      {
        nl: 'Deel vier: de getallen van onze klas. De leerkracht wil dat wij ook naar de getallen zelf kijken. 23 is een priemgetal: het heeft maar twee delers, 1 en 23. Daarom kan je 23 leerlingen niet in gelijke groepen verdelen. 25 is geen priemgetal, want 5 is ook een deler. 25 is het kwadraat van 5, en de vierkantswortel van 25 is dus 5: met de leerkrachten erbij kunnen wij in 5 groepen van 5 staan. 25 is ook een veelvoud van 5, net als 10, 15 en 20. Als laatste een macht: 2 tot de vijfde macht is 2 maal 2 maal 2 maal 2 maal 2, en dat is 32. Zo veel personen gaan er niet mee.',
        en: 'Part four: the numbers of our class. The teacher wants us to look at the numbers themselves too. 23 is a prime number: it has only two divisors, 1 and 23. That is why you cannot divide 23 pupils into equal groups. 25 is not a prime number, because 5 is a divisor too. 25 is the square of 5, and so the square root of 25 is 5: with the teachers included we can stand in 5 groups of 5. 25 is also a multiple of 5, just like 10, 15 and 20. Last, a power: 2 to the fifth power is 2 times 2 times 2 times 2 times 2, and that is 32. That many people are not going.',
      },
      {
        nl: 'Deel vijf: mijn zakgeld. Ik neem 20 euro mee. Op het strand koop ik 3 ijsjes van 2 euro: één voor mij en twee voor mijn vriendinnen. Hoeveel geld heb ik daarna nog? De som is 20 min 3 maal 2. Ik trek eerst af: 20 min 3 is 17. Daarna doe ik maal 2: 17 maal 2 is 34. Na de ijsjes heb ik dus nog 34 euro.',
        en: 'Part five: my pocket money. I take 20 euros with me. On the beach I buy 3 ice creams at 2 euros: one for me and two for my friends. How much money do I have left after that? The sum is 20 minus 3 times 2. I subtract first: 20 minus 3 is 17. Then I multiply by 2: 17 times 2 is 34. So after the ice creams I still have 34 euros.',
      },
      {
        nl: 'Wat ik geleerd heb: met haakjes zeg je welke bewerking eerst komt. Een onbekende vind je door een som met een variabele te schrijven en daarna te delen. Een priemgetal kan je niet in gelijke groepen verdelen, een kwadraat wel. En afronden doe je pas op het einde, want anders klopt de uitkomst niet meer.',
        en: 'What I have learned: with brackets you say which operation comes first. You find an unknown by writing a sum with a variable and then dividing. You cannot divide a prime number into equal groups, but you can a square. And you round only at the end, because otherwise the result is no longer right.',
      },
      {
        nl: 'Opmerkingen van Lotte: goed gewerkt, Noor. Je zet de haakjes in deel twee op de juiste plaats, je vindt de onbekende en je rondt correct af. Maar in deel vijf staat een fout. Je hebt eerst afgetrokken en daarna pas maal gedaan. Ook zonder haakjes komen maal en gedeeld door altijd voor plus en min. Eerst is het dus 3 maal 2, en dat is 6; daarna 20 min 6, en dat is 14. Je kon de fout zelf zien: wie 20 euro heeft en ijsjes koopt, kan daarna geen 34 euro hebben. Kijk bij elke uitkomst of zij wel kan kloppen. Voor volgende week: wat is de prijs per leerling als er 3 leerlingen ziek zijn en thuisblijven? Zeg eerst of de prijs hoger of lager zal zijn, en bereken hem daarna.',
        en: 'Comments by Lotte: well done, Noor. You put the brackets in part two in the right place, you find the unknown and you round correctly. But in part five there is a mistake. You subtracted first and only then multiplied. Even without brackets, times and divided by always come before plus and minus. So first it is 3 times 2, and that is 6; then 20 minus 6, and that is 14. You could have seen the mistake yourself: someone who has 20 euros and buys ice creams cannot have 34 euros afterwards. For every result, check whether it can actually be right. For next week: what is the price per pupil if 3 pupils are ill and stay at home? First say whether the price will be higher or lower, and then calculate it.',
      },
    ],
    glossary: [
      { nl: 'x', en: 'the letter x, used here as the name of the unknown' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een taak voor school', 'een brief van de school', 'een stuk uit de krant'], answer: 'een taak voor school' },
      { paragraph: 1, nl: 'Wat is de noemer van de breuk in deel één?', choices: ['4', '5', '60'], answer: '5' },
      { paragraph: 1, nl: 'Hoeveel korting krijgt de groep op de trein?', answer: 'De groep krijgt 60 euro korting.', accept: ['60 euro.', '60 euro korting.', 'De korting is 60 euro.', 'De groep krijgt een korting van 60 euro.', 'Een korting van 60 euro.', 'Zestig euro.'] },
      { paragraph: 2, nl: 'Waarom zet Noor haakjes in de som van deel twee?', answer: 'Omdat zij eerst moet optellen wat één persoon betaalt.', accept: ['Zij moet eerst optellen wat één persoon betaalt.', 'Omdat zij eerst moet optellen.', 'Omdat zij eerst wil optellen wat één persoon betaalt.', 'Omdat Noor eerst moet optellen wat één persoon betaalt.', 'Omdat anders maal eerst komt.', 'Omdat maal anders eerst komt.', 'Omdat zij eerst moet optellen en daarna pas maal doet.'] },
      { paragraph: 2, nl: 'Zonder haakjes is de uitkomst van deel twee te hoog.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'Wat is de onbekende in deel drie?', answer: 'De onbekende is de prijs per leerling.', accept: ['De prijs per leerling.', 'De prijs per leerling is de onbekende.', 'Dat is de prijs per leerling.', 'Wat elke leerling betaalt.', 'De onbekende is wat elke leerling betaalt.'] },
      { paragraph: 3, nl: 'Hoeveel betaalt elke leerling?', answer: 'Elke leerling betaalt 16,96 euro.', accept: ['16,96 euro.', 'Elke leerling betaalt 16,96.', '16,96.', 'De prijs per leerling is 16,96 euro.', 'Een leerling betaalt 16,96 euro.'] },
      { paragraph: 4, nl: 'Waarom is 23 een priemgetal?', answer: 'Omdat het maar twee delers heeft.', accept: ['Het heeft maar twee delers.', 'Omdat het maar twee delers heeft, 1 en 23.', 'Omdat 23 maar twee delers heeft.', '23 heeft maar twee delers.', 'Omdat het twee delers heeft.', 'Omdat het alleen de delers 1 en 23 heeft.', 'Het heeft maar twee delers, 1 en 23.'] },
      { paragraph: 4, nl: 'Welk getal is ook een veelvoud van 5?', choices: ['23', '30', '32'], answer: '30' },
      { paragraph: 5, nl: 'Welke bewerking doet Noor in deel vijf eerst?', answer: 'Zij trekt eerst af.', accept: ['Eerst trekt zij af.', 'Noor trekt eerst af.', 'Aftrekken.', 'Min.', 'Zij doet eerst min.', 'Zij trekt af.', 'Zij trekt eerst 3 van 20 af.'] },
      { paragraph: 6, nl: 'Wanneer moet je afronden, schrijft Noor?', choices: ['pas op het einde', 'bij elke som', 'voor het optellen'], answer: 'pas op het einde' },
      { paragraph: 7, nl: 'Welke fout maakt Noor?', answer: 'Zij trekt eerst af en doet daarna pas maal.', accept: ['Zij heeft eerst afgetrokken en daarna pas maal gedaan.', 'Zij trekt eerst af, maar maal komt voor min.', 'Zij doet min voor maal.', 'Zij doet eerst min en daarna maal.', 'Maal komt voor min, maar zij trekt eerst af.', 'Zij trekt eerst af.', 'Zij heeft eerst afgetrokken.', 'Zij trekt eerst af en doet daarna maal.'] },
      { paragraph: 7, nl: 'Wat is de juiste uitkomst van de som in deel vijf?', answer: 'De juiste uitkomst is 14.', accept: ['14.', '14 euro.', 'De juiste uitkomst is 14 euro.', 'De uitkomst is 14.', 'Noor heeft nog 14 euro.', 'Zij heeft nog 14 euro.', 'Veertien.', 'Veertien euro.'] },
      { paragraph: 7, nl: 'Hoe kon Noor de fout zelf zien?', choices: ['Zij heeft meer geld dan eerst', 'De ijsjes zijn te duur', 'Er staan haakjes in de som'], answer: 'Zij heeft meer geld dan eerst' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each definition and type the term it defines, with de or het.',
      items: [
        { nl: 'Hoe heet het getal dat in een breuk boven de streep staat?', answer: 'de teller', accept: ['teller', 'een teller'] },
        { nl: 'Hoe heet een getal dat maar twee delers heeft: 1 en het getal zelf?', answer: 'het priemgetal', accept: ['priemgetal', 'een priemgetal'] },
        { nl: 'Vijf maal vijf is vijfentwintig. Wat is vijfentwintig van vijf?', answer: 'het kwadraat', accept: ['kwadraat', 'een kwadraat'] },
        { nl: 'Optellen is er een, en aftrekken ook. Welk woord is het?', answer: 'de bewerking', accept: ['bewerking', 'een bewerking'] },
        { nl: 'In de som 2 maal (3 plus 4) staat er een voor de 3 en een na de 4. Welk woord is het?', answer: 'het haakje', accept: ['haakje', 'een haakje'] },
        { nl: 'Twintig is vier maal vijf. Wat is twintig van vijf?', answer: 'het veelvoud', accept: ['veelvoud', 'een veelvoud'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Noor berekent de prijs van de trein.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De prijs van de trein wordt door Noor berekend.', accept: ['De prijs van de trein wordt berekend door Noor.'] },
        { nl: 'Lotte heeft de fout in deel vijf gevonden.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De fout in deel vijf is door Lotte gevonden.', accept: ['De fout in deel vijf is gevonden door Lotte.'] },
        { nl: 'Dit is de som. Noor maakt er een fout in.', task: 'Zeg het in één zin, met waarin', answer: 'Dit is de som waarin Noor een fout maakt.' },
        { nl: 'De groep is groot. Daarom krijgt zij korting.', task: 'Zeg het in één zin, met zodat', answer: 'De groep is groot, zodat zij korting krijgt.', accept: ['De groep is groot zodat zij korting krijgt.'] },
        { nl: 'De som is kort. Toch maakt Noor een fout.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel de som kort is, maakt Noor een fout.', accept: ['Noor maakt een fout, hoewel de som kort is.', 'Noor maakt een fout hoewel de som kort is.', 'Hoewel de som kort is, maakt Noor toch een fout.'] },
        { nl: 'Kijk bij elke uitkomst of zij kan kloppen.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou bij elke uitkomst moeten kijken of zij kan kloppen.', accept: ['Bij elke uitkomst zou je moeten kijken of zij kan kloppen.'] },
      ],
    },
  ],
};
