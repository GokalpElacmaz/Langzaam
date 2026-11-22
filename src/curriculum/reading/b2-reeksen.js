// Lesson 257 · B2 · b2-reeksen — Term na term
// Reading part: Sanne's summary for her maths test at her school in the Netherlands, with Bram's comments and one deliberate error to find (Dutch setting).
export default {
  reading: {
    type: 'reading', title: 'Samenvatting: rijen, reeksen en tellen',
    instruction: 'Sanne goes to school in the Netherlands and has a maths test on Friday. Bram helped her when he and Lotte visited, and she wrote this summary; Bram adds his comments at the end. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Check the maths as you go: one statement in it is wrong.',
    paragraphs: [
      {
        nl: 'Samenvatting van Sanne voor de toets wiskunde van vrijdag, met opmerkingen van Bram. Ik zit op een school in Nederland, en vrijdag hebben wij een toets over rijen, reeksen en tellen. Bram en Lotte uit Leuven waren dit weekend bij ons. Bram is ingenieur en heeft mij een hele middag geholpen. Hij heeft mijn samenvatting ook gelezen en zijn opmerkingen staan aan het einde.',
        en: 'Sanne’s summary for Friday’s maths test, with comments by Bram. I go to a school in the Netherlands, and on Friday we have a test on sequences, series and counting. Bram and Lotte from Leuven were at our house this weekend. Bram is an engineer and helped me for a whole afternoon. He has also read my summary, and his comments are at the end.',
      },
      {
        nl: 'Deel één: de rekenkundige rij. Een rij is een lijst van getallen in een vaste volgorde. Elk getal heet een term. In de rij 2, 5, 8, 11 is de beginterm 2, en elke term is drie meer dan de vorige. Bij een rekenkundige rij is het verschil tussen twee termen die naast elkaar staan altijd hetzelfde. Je kunt de rij recursief schrijven: elke term is de vorige term plus drie. Maar als je term 100 wilt berekenen, is dat veel werk. Daarom is er ook een directe formule: de beginterm plus het aantal stappen maal het verschil. Term 100 is dus 2 + 99 × 3 = 299.',
        en: 'Part one: the arithmetic sequence. A sequence is a list of numbers in a fixed order. Each number is called a term. In the sequence 2, 5, 8, 11 the first term is 2, and each term is three more than the one before. In an arithmetic sequence the difference between two terms that stand next to each other is always the same. You can write the sequence recursively: each term is the previous term plus three. But if you want to calculate term 100, that is a lot of work. That is why there is also a direct formula: the first term plus the number of steps times the difference. So term 100 is 2 + 99 × 3 = 299.',
      },
      {
        nl: 'Deel twee: de meetkundige rij. In de rij 3, 6, 12, 24 komt er niet telkens hetzelfde getal bij, maar vermenigvuldig je elke term met hetzelfde getal. Dat getal heet de groeifactor. Het quotiënt van een term en de vorige term is altijd 2. De tiende term is 3 maal 2 tot de macht 9, en dat is 1536. Een meetkundige rij groeit dus veel sneller dan een rekenkundige. Als de groeifactor tussen 0 en 1 ligt, worden de termen juist steeds kleiner, zoals in de rij 1, 1/2, 1/4, 1/8.',
        en: 'Part two: the geometric sequence. In the sequence 3, 6, 12, 24 the same number is not added each time; instead you multiply each term by the same number. That number is called the growth factor. The quotient of a term and the previous term is always 2. The tenth term is 3 times 2 to the power 9, and that is 1536. So a geometric sequence grows much faster than an arithmetic one. If the growth factor lies between 0 and 1, the terms in fact get smaller and smaller, as in the sequence 1, 1/2, 1/4, 1/8.',
      },
      {
        nl: 'Deel drie: de somformule. Bram vertelde over Gauss. Toen Gauss nog een kind was, moest hij van zijn leraar alle getallen van 1 tot 100 optellen. De leraar dacht dat dat lang zou duren, maar Gauss had de uitkomst na een paar minuten. Hij zag dat 1 + 100, 2 + 99 en 3 + 98 allemaal 101 zijn. Zo zijn er 50 sommen van 101, dus de som is 50 maal 101, en dat is 5050. Daaruit komt de somformule voor een rekenkundige rij: het aantal termen maal de eerste plus de laatste term, gedeeld door twee. Voor 2, 5, 8 tot en met 29 zijn dat 10 termen, dus de som is 10 maal 31 gedeeld door 2, en dat is 155.',
        en: 'Part three: the sum formula. Bram told me about Gauss. When Gauss was still a child, his teacher made him add up all the numbers from 1 to 100. The teacher thought that would take a long time, but Gauss had the answer after a few minutes. He saw that 1 + 100, 2 + 99 and 3 + 98 are all 101. There are 50 such sums of 101, so the total is 50 times 101, and that is 5050. From this comes the sum formula for an arithmetic sequence: the number of terms times the first plus the last term, divided by two. For 2, 5, 8 up to and including 29 that is 10 terms, so the sum is 10 times 31 divided by 2, and that is 155.',
      },
      {
        nl: 'Deel vier: convergent en divergent. Een reeks is een som van oneindig veel termen. Bij de reeks 1 + 1/2 + 1/4 + 1/8 en zo verder komt de som steeds dichter bij 2, maar ze wordt nooit groter dan 2. Die reeks is convergent. De reeks 1 + 2 + 4 + 8 en zo verder wordt oneindig groot: die is divergent. Ik heb ook geleerd dat een reeks altijd convergent is als de termen steeds kleiner worden. Daarom is ook de reeks 1 + 1/2 + 1/3 + 1/4 en zo verder convergent.',
        en: 'Part four: convergent and divergent. A series is a sum of infinitely many terms. With the series 1 + 1/2 + 1/4 + 1/8 and so on, the sum comes closer and closer to 2, but it never gets bigger than 2. That series is convergent. The series 1 + 2 + 4 + 8 and so on becomes infinitely large: it is divergent. I have also learned that a series is always convergent if the terms keep getting smaller. That is why the series 1 + 1/2 + 1/3 + 1/4 and so on is convergent too.',
      },
      {
        nl: 'Deel vijf: permutaties en combinaties. Op hoeveel manieren kunnen vier vrienden in een rij staan? Voor de eerste plaats zijn er vier mogelijke vrienden, voor de tweede nog drie, voor de derde twee en voor de laatste één. Dat is 4 × 3 × 2 × 1 = 24. Elke volgorde is een permutatie. Bram tekende een boomdiagram: elke tak is een keuze, en aan het einde tel je de takken. Als ik uit dezelfde vier vrienden een groep van twee kies, is de volgorde niet belangrijk. Twee vrienden kiezen in een volgorde kan op 4 × 3 = 12 manieren, maar elke groep tel je dan twee keer. Er zijn dus 6 combinaties.',
        en: 'Part five: permutations and combinations. In how many ways can four friends stand in a row? For the first place there are four possible friends, for the second three more, for the third two and for the last one. That is 4 × 3 × 2 × 1 = 24. Each order is a permutation. Bram drew a tree diagram: each branch is a choice, and at the end you count the branches. If I choose a group of two from the same four friends, the order is not important. Choosing two friends in an order can be done in 4 × 3 = 12 ways, but then you count each group twice. So there are 6 combinations.',
      },
      {
        nl: 'Deel zes, extra en niet voor de toets: complexe getallen. Er is geen reëel getal waarvan het kwadraat −1 is. In de wiskunde schrijven we daarom i voor een getal met i × i = −1. Een complex getal, zoals 3 + 4i, heeft een reëel deel, 3, en een imaginair deel, 4. Je kunt het als een punt in een vlak tekenen. De modulus is de afstand van dat punt tot de oorsprong: voor 3 + 4i is dat 5, want 3 × 3 + 4 × 4 = 25, en 5 × 5 = 25. Alle getallen met modulus 1 liggen op de eenheidscirkel.',
        en: 'Part six, extra and not for the test: complex numbers. There is no real number whose square is −1. In mathematics we therefore write i for a number with i × i = −1. A complex number, such as 3 + 4i, has a real part, 3, and an imaginary part, 4. You can draw it as a point in a plane. The modulus is the distance from that point to the origin: for 3 + 4i that is 5, because 3 × 3 + 4 × 4 = 25, and 5 × 5 = 25. All numbers with modulus 1 lie on the unit circle.',
      },
      {
        nl: 'Opmerkingen van Bram: een heel goede samenvatting, Sanne. Je formules kloppen en je voorbeelden zijn duidelijk. Maar in deel vier staat een fout. Het is niet genoeg dat de termen steeds kleiner worden. De reeks 1 + 1/2 + 1/3 + 1/4 en zo verder is divergent: de som groeit heel langzaam, maar ze wordt groter dan elk getal dat je kiest. Na ongeveer 12.000 termen is ze al groter dan 10. Bij 1 + 1/2 + 1/4 worden de termen veel sneller kleiner, en daarom is die reeks wel convergent. Mijn advies voor vrijdag: je zou bij elke opgave eerst moeten kijken of de rij rekenkundig of meetkundig is, en pas daarna een formule moeten kiezen.',
        en: 'Comments by Bram: a very good summary, Sanne. Your formulas are right and your examples are clear. But in part four there is a mistake. It is not enough for the terms to keep getting smaller. The series 1 + 1/2 + 1/3 + 1/4 and so on is divergent: the sum grows very slowly, but it becomes bigger than any number you choose. After about 12,000 terms it is already bigger than 10. In 1 + 1/2 + 1/4 the terms get smaller much faster, and that is why that series is convergent. My advice for Friday: for every exercise you should first check whether the sequence is arithmetic or geometric, and only then choose a formula.',
      },
    ],
    glossary: [
      { nl: 'i', en: 'i, the imaginary unit: the number whose square is −1' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een samenvatting voor een toets', 'een brief van de school', 'een stuk in de krant'], answer: 'een samenvatting voor een toets' },
      { paragraph: 0, nl: 'Waarover gaat de toets van vrijdag?', answer: 'Over rijen, reeksen en tellen.', accept: ['De toets gaat over rijen, reeksen en tellen.', 'Rijen, reeksen en tellen.', 'Over rijen en reeksen en tellen.', 'Hij gaat over rijen, reeksen en tellen.'] },
      { paragraph: 1, nl: 'Waarom is er ook een directe formule?', answer: 'Omdat het veel werk is om term 100 recursief te berekenen.', accept: ['Omdat het recursief veel werk is.', 'Omdat term 100 berekenen recursief veel werk is.', 'Het is veel werk om term 100 recursief te berekenen.', 'Omdat het veel werk is als je term 100 wilt berekenen.', 'Omdat het veel werk is om term 100 te berekenen.'] },
      { paragraph: 1, nl: 'Hoeveel is term 100 van de rij 2, 5, 8, 11?', answer: 'Term 100 is 299.', accept: ['299.', 'Het is 299.', 'Dat is 299.', '2 + 99 × 3 = 299.'] },
      { paragraph: 2, nl: 'Een meetkundige rij groeit langzamer dan een rekenkundige.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Wat gebeurt er als de groeifactor tussen 0 en 1 ligt?', answer: 'Dan worden de termen steeds kleiner.', accept: ['De termen worden steeds kleiner.', 'Ze worden steeds kleiner.', 'Dan worden ze steeds kleiner.', 'De termen worden kleiner.', 'Dan worden de termen kleiner.'] },
      { paragraph: 3, nl: 'Wat dacht de leraar van Gauss?', choices: ['Dat het lang zou duren.', 'Dat Gauss het al kende.', 'Dat het heel makkelijk was.'], answer: 'Dat het lang zou duren.' },
      { paragraph: 3, nl: 'Wat zag Gauss?', answer: 'Dat 1 + 100, 2 + 99 en 3 + 98 allemaal 101 zijn.', accept: ['1 + 100, 2 + 99 en 3 + 98 zijn allemaal 101.', 'Hij zag dat 1 + 100, 2 + 99 en 3 + 98 allemaal 101 zijn.', 'Dat er 50 sommen van 101 zijn.', 'Er zijn 50 sommen van 101.', 'Dat 1 + 100 en 2 + 99 allemaal 101 zijn.'] },
      { paragraph: 4, nl: 'De reeks 1 + 2 + 4 + 8 en zo verder is convergent.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 5, nl: 'Wat is een tak in het boomdiagram van Bram?', choices: ['een keuze', 'een vriend', 'een term'], answer: 'een keuze' },
      { paragraph: 5, nl: 'Hoeveel combinaties van twee vrienden zijn er?', answer: 'Er zijn 6 combinaties.', accept: ['6.', 'Zes.', '6 combinaties.', 'Zes combinaties.', 'Er zijn zes combinaties.', 'Er zijn er 6.', 'Er zijn er zes.'] },
      { paragraph: 6, nl: 'Hoe heet de afstand van een complex getal tot de oorsprong?', answer: 'De modulus.', accept: ['Modulus.', 'Dat is de modulus.', 'Het heet de modulus.', 'Die heet de modulus.', 'De afstand heet de modulus.'] },
      { paragraph: 7, nl: 'Hoe vindt Bram de samenvatting?', choices: ['heel goed, met één fout', 'slecht', 'te kort'], answer: 'heel goed, met één fout' },
      { paragraph: 7, nl: 'Welke fout maakt Sanne?', answer: 'Ze schrijft dat een reeks altijd convergent is als de termen steeds kleiner worden.', accept: ['Zij denkt dat een reeks altijd convergent is als de termen steeds kleiner worden.', 'Ze denkt dat een reeks altijd convergent is als de termen steeds kleiner worden.', 'Ze schrijft dat de reeks 1 + 1/2 + 1/3 + 1/4 convergent is.', 'De reeks 1 + 1/2 + 1/3 + 1/4 is niet convergent, maar divergent.', 'De reeks 1 + 1/2 + 1/3 + 1/4 en zo verder is divergent, niet convergent.', 'Het is niet genoeg dat de termen steeds kleiner worden.', 'Sanne schrijft dat een reeks altijd convergent is als de termen steeds kleiner worden.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each definition and type the term it defines, with de or het.',
      items: [
        { nl: 'Hoe heet de eerste term van een rij?', answer: 'de beginterm', accept: ['beginterm', 'een beginterm'] },
        { nl: 'Hoe heet het getal waarmee je in een meetkundige rij elke term vermenigvuldigt?', answer: 'de groeifactor', accept: ['groeifactor', 'een groeifactor'] },
        { nl: 'Hoe heet de uitkomst van 12 gedeeld door 3?', answer: 'het quotiënt', accept: ['quotiënt', 'een quotiënt'] },
        { nl: 'Hoe heet de schets met takken waarmee je alle mogelijke keuzes kunt tellen?', answer: 'het boomdiagram', accept: ['boomdiagram', 'een boomdiagram'] },
        { nl: 'Hoe heet de cirkel met straal 1 rond de oorsprong?', answer: 'de eenheidscirkel', accept: ['eenheidscirkel', 'een eenheidscirkel'] },
        { nl: 'Hoe heet een som van oneindig veel termen?', answer: 'de reeks', accept: ['reeks', 'een reeks'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Bram tekende gisteren het boomdiagram.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het boomdiagram werd gisteren door Bram getekend.', accept: ['Het boomdiagram werd door Bram gisteren getekend.', 'Gisteren werd het boomdiagram door Bram getekend.', 'Het boomdiagram werd gisteren getekend door Bram.'] },
        { nl: 'Sanne heeft de samenvatting geschreven.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De samenvatting is door Sanne geschreven.', accept: ['De samenvatting is geschreven door Sanne.'] },
        { nl: 'De termen worden steeds kleiner. Toch is de reeks divergent.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel de termen steeds kleiner worden, is de reeks divergent.', accept: ['De reeks is divergent, hoewel de termen steeds kleiner worden.', 'De reeks is divergent hoewel de termen steeds kleiner worden.'] },
        { nl: 'Sanne heeft een toets. Ze moet ervoor leren.', task: 'Zeg het in één zin, met waarvoor', answer: 'Sanne heeft een toets waarvoor ze moet leren.', accept: ['Sanne heeft een toets waarvoor ze leren moet.'] },
        { nl: 'De termen worden snel kleiner. Daardoor blijft de som onder 2.', task: 'Zeg het in één zin, met zodat', answer: 'De termen worden snel kleiner, zodat de som onder 2 blijft.', accept: ['De termen worden snel kleiner zodat de som onder 2 blijft.', 'De termen worden snel kleiner, zodat de som onder twee blijft.'] },
        { nl: 'Kijk eerst of de rij rekenkundig of meetkundig is.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou eerst moeten kijken of de rij rekenkundig of meetkundig is.', accept: ['Je zou eerst moeten kijken of de rij meetkundig of rekenkundig is.', 'Je zou eerst kijken moeten of de rij rekenkundig of meetkundig is.'] },
      ],
    },
  ],
};
