// Lesson 222 · B2 · b2-analyse — Afgeleiden en integralen
// Reading part: Noor's summary for her maths exam at her school in Leuven, with Lotte's comments (Flemish setting).
// One statement is deliberately wrong (part four calls the lowest point of the parabola a maximum); Lotte corrects it.
const reading = {
  type: 'reading', title: 'Samenvatting voor het examen wiskunde',
  instruction: 'Noor has written a summary of everything she needs for her maths exam in June, in her own words and with an example for each part; Lotte adds her comments at the end. Read it one part at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Check the maths as you go: one statement in it is wrong.',
  paragraphs: [
    {
      nl: 'Samenvatting van Noor voor het examen wiskunde, met opmerkingen van Lotte. Het examen is op 18 juni en duurt drie uur. Wij mogen een rekenmachine gebruiken, maar geen papier met formules. Daarom schrijf ik hier alles wat ik moet kennen in mijn eigen woorden, met een voorbeeld bij elk deel. Lotte heeft de samenvatting gelezen en schrijft haar opmerkingen op het einde.',
      en: 'Summary by Noor for the maths exam, with comments by Lotte. The exam is on 18 June and lasts three hours. We may use a calculator, but no paper with formulas. That is why I am writing down here everything I need to know in my own words, with an example for each part. Lotte has read the summary and writes her comments at the end.',
    },
    {
      nl: 'Deel één: het assenstelsel. Een assenstelsel heeft twee rechte lijnen die elkaar in een rechte hoek snijden. Waar zij elkaar snijden, ligt het punt met coördinaten 0 en 0. Elk punt heeft twee coördinaten: het eerste getal zegt hoe ver het punt naar rechts ligt, het tweede hoe hoog het ligt. Het punt met coördinaten 3 en 2 ligt dus 3 naar rechts en 2 naar boven. Bij een negatief getal ligt het punt links of onder.',
      en: 'Part one: the coordinate system. A coordinate system has two straight lines that cross each other at a right angle. Where they cross lies the point with coordinates 0 and 0. Every point has two coordinates: the first number says how far to the right the point lies, the second how high it lies. So the point with coordinates 3 and 2 lies 3 to the right and 2 up. With a negative number the point lies to the left or below.',
    },
    {
      nl: 'Deel twee: de parabool. Als ik van elk getal het kwadraat neem en die punten teken, krijg ik een parabool: 1 geeft 1, 2 geeft 4, 3 geeft 9, en ook min 2 geeft 4, want min maal min is plus. De parabool ziet eruit als een dal: geen punt ligt lager dan het punt 0 en 0. Een rechte lijn op hoogte 4 snijdt de parabool twee keer: bij min 2 en bij 2. Een snijpunt vind ik dus door te zoeken waar twee grafieken dezelfde hoogte hebben.',
      en: 'Part two: the parabola. If I take the square of every number and draw those points, I get a parabola: 1 gives 1, 2 gives 4, 3 gives 9, and minus 2 also gives 4, because minus times minus is plus. The parabola looks like a valley: no point lies lower than the point 0 and 0. A straight line at height 4 crosses the parabola twice: at minus 2 and at 2. So I find a point of intersection by looking for where two graphs have the same height.',
    },
    {
      nl: 'Deel drie: de afgeleide. De afgeleide zegt hoe snel een functie stijgt of daalt in één punt. Ik teken in dat punt de raaklijn: de rechte lijn die daar dezelfde helling heeft als de grafiek. De richtingscoëfficiënt van die raaklijn is de waarde van de afgeleide. Bij de parabool van het kwadraat is de afgeleide twee maal het getal. In het punt 3 is de richtingscoëfficiënt van de raaklijn dus 6, in het punt min 1 is hij min 2.',
      en: 'Part three: the derivative. The derivative says how fast a function rises or falls at one point. At that point I draw the tangent: the straight line that has the same slope there as the graph. The slope of that tangent is the value of the derivative. For the parabola of the square, the derivative is two times the number. So at the point 3 the slope of the tangent is 6; at the point minus 1 it is minus 2.',
    },
    {
      nl: 'Deel vier: stijgend en dalend. Waar de afgeleide positief is, is de functie stijgend; waar zij negatief is, is de functie dalend. In een extremum is de afgeleide nul: daar stijgt en daalt de raaklijn niet. Bij de parabool is de afgeleide links van 0 negatief en rechts van 0 positief. De functie daalt dus eerst en stijgt daarna. In 0 ligt het extremum: een maximum, want daar is de waarde het grootst.',
      en: 'Part four: increasing and decreasing. Where the derivative is positive, the function is increasing; where it is negative, the function is decreasing. At an extremum the derivative is zero: there the tangent neither rises nor falls. For the parabola the derivative is negative to the left of 0 and positive to the right of 0. So the function first falls and then rises. At 0 lies the extremum: a maximum, because the value is largest there.',
    },
    {
      nl: 'Deel vijf: de integraal. De integraal geeft de oppervlakte onder de grafiek tussen twee punten. Voor de parabool tussen 0 en 3 is de integraal 9: 3 tot de derde macht is 27, en daarvan neem ik een derde. Ik kan die oppervlakte ook benaderen met rechthoeken. Ik verdeel het stuk tussen 0 en 3 in drie rechthoeken die elk 1 breed zijn. Als ik de hoogte rechts neem, krijg ik 1 plus 4 plus 9, en dat is 14: te veel. Met de hoogte links krijg ik 0 plus 1 plus 4, en dat is 5: te weinig. Hoe meer rechthoeken ik neem, hoe dichter ik bij 9 kom.',
      en: 'Part five: the integral. The integral gives the area under the graph between two points. For the parabola between 0 and 3 the integral is 9: 3 to the third power is 27, and I take a third of that. I can also approximate that area with rectangles. I divide the stretch between 0 and 3 into three rectangles that are each 1 wide. If I take the height on the right, I get 1 plus 4 plus 9, and that is 14: too much. With the height on the left I get 0 plus 1 plus 4, and that is 5: too little. The more rectangles I take, the closer I get to 9.',
    },
    {
      nl: 'Deel zes: exponentieel en de logaritme. Een exponentiële functie groeit steeds sneller. Bij de machten van 2 wordt de waarde bij elke stap twee keer zo groot: 1, 2, 4, 8, 16. Naar links komt de grafiek steeds dichter bij nul, maar zij wordt nooit nul. De lijn op hoogte nul is dus een asymptoot, en de limiet van de functie naar links is nul. Een logaritme zegt welke macht ik nodig heb: om 16 te krijgen met 2, heb ik de vierde macht nodig. De logaritme met grondtal 2 van 16 is dus 4.',
      en: 'Part six: exponential and the logarithm. An exponential function grows faster and faster. With the powers of 2 the value doubles at every step: 1, 2, 4, 8, 16. To the left the graph comes closer and closer to zero, but it never becomes zero. So the line at height zero is an asymptote, and the limit of the function to the left is zero. A logarithm says which power I need: to get 16 from 2, I need the fourth power. So the logarithm to base 2 of 16 is 4.',
    },
    {
      nl: 'Deel zeven: de sinus en de cosinus. Hun grafieken zijn golven. Zij zijn continu: ik kan ze tekenen zonder mijn pen van het papier te halen. Na 360 graden begint de golf opnieuw: dat is de periode. De sinus van 0 graden is 0, en van 90 graden is 1. De cosinus van 0 graden is 1, en van 90 graden is 0. De sinus en de cosinus liggen altijd tussen min 1 en 1.',
      en: 'Part seven: the sine and the cosine. Their graphs are waves. They are continuous: I can draw them without taking my pen off the paper. After 360 degrees the wave starts again: that is the period. The sine of 0 degrees is 0, and of 90 degrees it is 1. The cosine of 0 degrees is 1, and of 90 degrees it is 0. The sine and the cosine always lie between minus 1 and 1.',
    },
    {
      nl: 'Opmerkingen van Lotte: een mooie samenvatting, Noor, met goede voorbeelden. Maar in deel vier staat een fout. Je schrijft dat de parabool in 0 een maximum heeft. Dat is niet juist: de functie daalt eerst en stijgt daarna, dus in 0 ligt geen top, maar een dal: een minimum. Een maximum vind je waar de afgeleide van positief naar negatief gaat. Je voorbeeld met de rechthoeken is heel goed: de juiste waarde, 9, ligt tussen 5 en 14. Voor de volgende keer: bereken de afgeleide in het snijpunt bij 2, en teken daar de raaklijn.',
      en: 'Comments by Lotte: a fine summary, Noor, with good examples. But in part four there is a mistake. You write that the parabola has a maximum at 0. That is not correct: the function first falls and then rises, so at 0 there is not a peak but a valley: a minimum. You find a maximum where the derivative goes from positive to negative. Your example with the rectangles is very good: the right value, 9, lies between 5 and 14. For next time: calculate the derivative at the point of intersection at 2, and draw the tangent there.',
    },
  ],
  glossary: [
    { nl: 'grondtal', en: 'base (of a logarithm or a power; het grondtal)' },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een samenvatting voor een examen', 'een brief van de school', 'een les uit een boek'], answer: 'een samenvatting voor een examen' },
    { paragraph: 0, nl: 'Wat mag Noor op het examen gebruiken?', answer: 'Een rekenmachine.', accept: ['Zij mag een rekenmachine gebruiken.', 'Noor mag een rekenmachine gebruiken.', 'Een rekenmachine, maar geen papier met formules.', 'Zij mag een rekenmachine gebruiken, maar geen papier met formules.', 'Noor mag een rekenmachine gebruiken, maar geen papier met formules.'] },
    { paragraph: 1, nl: 'Waar ligt het punt met coördinaten 3 en 2?', answer: 'Het ligt 3 naar rechts en 2 naar boven.', accept: ['3 naar rechts en 2 naar boven.', 'Drie naar rechts en twee naar boven.', 'Het punt ligt 3 naar rechts en 2 naar boven.', 'Het ligt drie naar rechts en twee naar boven.', 'Het punt ligt drie naar rechts en twee naar boven.'] },
    { paragraph: 2, nl: 'Het kwadraat van min 2 is min 4.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 2, nl: 'Waar snijdt de lijn op hoogte 4 de parabool?', answer: 'Bij min 2 en bij 2.', accept: ['Bij min 2 en 2.', 'Bij 2 en bij min 2.', 'Bij 2 en min 2.', 'In min 2 en in 2.', 'De lijn snijdt de parabool bij min 2 en bij 2.', 'Zij snijdt de parabool bij min 2 en bij 2.', 'Bij -2 en bij 2.', 'Bij -2 en 2.'] },
    { paragraph: 3, nl: 'Wat is de richtingscoëfficiënt van de raaklijn in het punt 3?', answer: '6.', accept: ['Zes.', 'De richtingscoëfficiënt is 6.', 'Die is 6.', 'Hij is 6.', 'In het punt 3 is de richtingscoëfficiënt 6.', 'De richtingscoëfficiënt van de raaklijn is 6.'] },
    { paragraph: 4, nl: 'Wat is de afgeleide in een extremum?', answer: 'Nul.', accept: ['0.', 'De afgeleide is nul.', 'In een extremum is de afgeleide nul.', 'Zij is nul.', 'De afgeleide is 0.', 'Die is nul.'] },
    { paragraph: 5, nl: 'Hoeveel is de integraal van de parabool tussen 0 en 3?', answer: '9.', accept: ['Negen.', 'De integraal is 9.', 'Die is 9.', 'Zij is 9.', 'De integraal is negen.', 'Tussen 0 en 3 is de integraal 9.'] },
    { paragraph: 5, nl: 'Waarom is 14 te veel?', choices: ['de rechthoeken komen boven de grafiek', 'Noor heeft fout gerekend', 'de integraal is negatief'], answer: 'de rechthoeken komen boven de grafiek' },
    { paragraph: 6, nl: 'Waarom is de lijn op hoogte nul een asymptoot?', answer: 'Omdat de grafiek steeds dichter bij nul komt, maar nooit nul wordt.', accept: ['De grafiek komt steeds dichter bij nul, maar wordt nooit nul.', 'Omdat de grafiek steeds dichter bij nul komt.', 'Omdat de grafiek nooit nul wordt.', 'Omdat zij steeds dichter bij nul komt, maar nooit nul wordt.', 'Omdat de grafiek naar links steeds dichter bij nul komt, maar nooit nul wordt.', 'De grafiek komt steeds dichter bij nul, maar zij wordt nooit nul.'] },
    { paragraph: 7, nl: 'Een continue grafiek is …', choices: ['in één keer te tekenen', 'altijd stijgend', 'na 360 graden weer hetzelfde'], answer: 'in één keer te tekenen' },
    { paragraph: 7, nl: 'Wat is de cosinus van 90 graden?', answer: '0.', accept: ['Nul.', 'De cosinus van 90 graden is 0.', 'De cosinus van 90 graden is nul.', 'Die is 0.', 'Die is nul.', 'Hij is nul.'] },
    { paragraph: 8, nl: 'Hoe vindt Lotte de samenvatting?', choices: ['goed, met één fout', 'slecht', 'te kort'], answer: 'goed, met één fout' },
    { paragraph: 8, nl: 'Welke fout maakt Noor?', answer: 'Zij schrijft dat de parabool in 0 een maximum heeft, maar het is een minimum.', accept: ['Ze schrijft dat de parabool in 0 een maximum heeft, maar het is een minimum.', 'Zij schrijft dat de parabool in 0 een maximum heeft.', 'Ze schrijft dat de parabool in 0 een maximum heeft.', 'In 0 ligt geen maximum, maar een minimum.', 'In 0 ligt een minimum, geen maximum.', 'Het extremum in 0 is een minimum, geen maximum.', 'Zij schrijft maximum, maar het is een minimum.', 'Noor schrijft dat de parabool in 0 een maximum heeft.', 'Het is geen maximum, maar een minimum.'] },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description and type the term it describes, with de or het.',
    items: [
      { nl: 'Hoe heet de grafiek van het kwadraat? Zij ziet eruit als een dal.', answer: 'de parabool', accept: ['parabool', 'een parabool'] },
      { nl: 'Hoe heet het punt waar twee grafieken elkaar snijden?', answer: 'het snijpunt', accept: ['snijpunt', 'een snijpunt'] },
      { nl: 'Hoe heet de rechte lijn die in een punt dezelfde helling heeft als de grafiek?', answer: 'de raaklijn', accept: ['raaklijn', 'een raaklijn'] },
      { nl: 'Hoe heet een maximum of een minimum van een functie?', answer: 'het extremum', accept: ['extremum', 'een extremum'] },
      { nl: 'Hoe heet een lijn waar een grafiek steeds dichter bij komt, zonder dat zij ooit op die lijn ligt?', answer: 'de asymptoot', accept: ['asymptoot', 'een asymptoot'] },
      { nl: 'Na 360 graden begint de golf van de sinus opnieuw. Hoe heet die 360 graden?', answer: 'de periode', accept: ['periode', 'een periode'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'Noor tekent de parabool.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De parabool wordt door Noor getekend.', accept: ['De parabool wordt getekend door Noor.'] },
      { nl: 'Lotte heeft de samenvatting gelezen.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De samenvatting is door Lotte gelezen.', accept: ['De samenvatting is gelezen door Lotte.', 'De samenvatting werd door Lotte gelezen.', 'De samenvatting werd gelezen door Lotte.'] },
      { nl: 'Dit is de raaklijn. Noor heeft haar in het punt 3 getekend.', task: 'Zeg het in één zin, met die', answer: 'Dit is de raaklijn die Noor in het punt 3 heeft getekend.', accept: ['Dit is de raaklijn die Noor in het punt 3 getekend heeft.'] },
      { nl: 'Lotte helpt Noor. Zo slaagt Noor voor haar examen.', task: 'Zeg het in één zin, met zodat', answer: 'Lotte helpt Noor, zodat zij voor haar examen slaagt.', accept: ['Lotte helpt Noor, zodat Noor voor haar examen slaagt.', 'Lotte helpt Noor zodat zij voor haar examen slaagt.', 'Lotte helpt Noor zodat Noor voor haar examen slaagt.'] },
      { nl: 'Noor heeft hard gewerkt. Toch staat er een fout in haar samenvatting.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel Noor hard gewerkt heeft, staat er een fout in haar samenvatting.', accept: ['Hoewel Noor hard heeft gewerkt, staat er een fout in haar samenvatting.', 'Er staat een fout in haar samenvatting, hoewel Noor hard gewerkt heeft.', 'Er staat een fout in de samenvatting van Noor, hoewel zij hard gewerkt heeft.', 'Hoewel Noor hard gewerkt heeft, staat er toch een fout in haar samenvatting.', 'Hoewel Noor hard heeft gewerkt, staat er toch een fout in haar samenvatting.'] },
      { nl: 'Als de afgeleide positief is, stijgt de functie.', task: 'Zeg het zonder als: begin met Is', answer: 'Is de afgeleide positief, dan stijgt de functie.', accept: ['Is de afgeleide positief, dan is de functie stijgend.'] },
    ],
  },
];

export default { reading, dutchOnly };
