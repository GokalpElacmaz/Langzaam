// Lesson 219 · B2 · b2-techniek — Een robot voor de fabriek
// Reading part: Lotte's project report on a robot for a biscuit factory in Gent, with Bram's comment and one deliberate error to find (Flemish setting, Leuven and Gent).
export default {
  reading: {
    type: 'reading', title: 'Verslag: een robot voor de fabriek',
    instruction: 'Lotte, the project manager, writes the third progress report on a robot her company in Leuven is building for a biscuit factory in Gent; Bram, the engineer, adds a comment at the end. Read the report one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English opens once its questions are answered. Check the figures as you go: one conclusion in the report is wrong.',
    paragraphs: [
      {
        nl: 'Verslag 3 van het project: een robot voor een fabriek in Gent. Geschreven door Lotte, projectleider, voor de klant en het technisch team. De fabriek maakt koekjes en wil een robot die de koekjes pakt als zij uit de oven komen, en ze in dozen legt. Momenteel wordt dat werk met de hand gedaan door zes arbeiders. In dit verslag leest u wat er sinds het vorige verslag gedaan is, wat de controle heeft gegeven en wat de volgende mijlpaal is.',
        en: 'Report 3 on the project: a robot for a factory in Gent. Written by Lotte, project manager, for the client and the technical team. The factory makes biscuits and wants a robot that picks up the biscuits as they come out of the oven and puts them in boxes. At the moment that work is done by hand by six workers. In this report you can read what has been done since the previous report, what the inspection has shown and what the next milestone is.',
      },
      {
        nl: 'Deel 1: de specificatie. In de eerste maand heeft Bram, onze ingenieur, samen met de klant de specificatie geschreven. De robot moet minstens 60 koekjes per minuut pakken, en van de duizend koekjes mag er maar één breken. Hij moet werken bij een temperatuur van 15 tot 35 graden, want naast de oven is het warm. Hij moet meteen stoppen als er een mens te dichtbij komt. Hij mag niet meer dan 2 kilowatt verbruiken.',
        en: 'Part 1: the specification. In the first month Bram, our engineer, wrote the specification together with the client. The robot must pick up at least 60 biscuits a minute, and only one in a thousand biscuits may break. It must work at a temperature of 15 to 35 degrees, because it is warm next to the oven. It must stop at once if a person comes too close. It may not use more than 2 kilowatts.',
      },
      {
        nl: 'Deel 2: het schema en de simulatie. Daarna tekende Bram het schema van de robot: een arm die kan draaien, een camera die elk koekje ziet, en een hand die het koekje met lucht pakt. Voordat er één onderdeel gemaakt werd, heeft Bram een simulatie op de computer gedaan. In de simulatie pakte de robot 64 koekjes per minuut. Dankzij de simulatie vonden wij ook een fout in het schema: de arm was te kort voor de grootste dozen van de klant. Daarom werd de arm in het schema langer gemaakt.',
        en: 'Part 2: the diagram and the simulation. Then Bram drew the diagram of the robot: an arm that can turn, a camera that sees every biscuit, and a hand that picks up the biscuit with air. Before a single part was made, Bram ran a simulation on the computer. In the simulation the robot picked up 64 biscuits a minute. Thanks to the simulation we also found a mistake in the diagram: the arm was too short for the client’s biggest boxes. So the arm was made longer in the diagram.',
      },
      {
        nl: 'Deel 3: afmetingen en toleranties. Elk onderdeel heeft in het schema een afmeting en een tolerantie. De tolerantie is de grootste afwijking die een onderdeel mag hebben. Voor het belangrijkste onderdeel van de arm is de afmeting 40 millimeter, met een tolerantie van 0,05. Het onderdeel mag dus tussen 39,95 en 40,05 millimeter zijn. Hoe kleiner de tolerantie, hoe duurder het onderdeel. Daarom hebben wij alleen voor de onderdelen die echt precies moeten passen een kleine tolerantie gekozen.',
        en: 'Part 3: dimensions and tolerances. Every part has a dimension and a tolerance in the diagram. The tolerance is the largest deviation a part may have. For the most important part of the arm the dimension is 40 millimetres, with a tolerance of 0.05. So the part may be between 39.95 and 40.05 millimetres. The smaller the tolerance, the more expensive the part. That is why we chose a small tolerance only for the parts that really have to fit exactly.',
      },
      {
        nl: 'Deel 4: monteren en kalibreren. In week 9 en week 10 heeft een technicus de robot in ons bedrijf in Leuven gemonteerd. Daarna heeft hij de sensoren gekalibreerd: de camera, de sensor die meet hoe hard de hand een koekje pakt, en de twee sensoren die zien of er een mens dichtbij is. Een sensor die niet gekalibreerd is, meet niet nauwkeurig. Als de sensor van de hand een te grote afwijking heeft, pakt de hand te hard en breekt het koekje.',
        en: 'Part 4: assembling and calibrating. In weeks 9 and 10 a technician assembled the robot at our company in Leuven. Then he calibrated the sensors: the camera, the sensor that measures how hard the hand grips a biscuit, and the two sensors that see whether a person is close by. A sensor that has not been calibrated does not measure accurately. If the sensor of the hand has too large a deviation, the hand grips too hard and the biscuit breaks.',
      },
      {
        nl: 'Deel 5: de controle. In week 11 heb ik de laatste controle gedaan, samen met de klant. De robot pakte 62 koekjes per minuut. Van de 10 000 koekjes in de test zijn er 4 gebroken. De robot stopte elke keer meteen als iemand te dichtbij kwam. Hij verbruikte 1,8 kilowatt. Voor het belangrijkste onderdeel van de arm maten wij 40,08 millimeter. Dat is binnen de tolerantie, dus ook dat onderdeel is goed. De robot haalt elke norm voor veiligheid die voor machines in een fabriek geldt.',
        en: 'Part 5: the inspection. In week 11 I did the final inspection, together with the client. The robot picked up 62 biscuits a minute. Of the 10,000 biscuits in the test, 4 broke. The robot stopped at once every time someone came too close. It used 1.8 kilowatts. For the most important part of the arm we measured 40.08 millimetres. That is within the tolerance, so that part is fine too. The robot meets every safety standard that applies to machines in a factory.',
      },
      {
        nl: 'Deel 6: de volgende mijlpaal. De eerste mijlpaal, een robot die in ons bedrijf werkt, is dus klaar. De tweede mijlpaal is de productie in de fabriek in Gent. De robot wordt op 3 maart in de fabriek gemonteerd, en vanaf 17 maart kan de productie beginnen. De zes arbeiders die nu de koekjes in dozen leggen, verliezen hun baan niet. Zij krijgen een opleiding en worden technici die de robot controleren.',
        en: 'Part 6: the next milestone. The first milestone, a robot that works at our company, is therefore done. The second milestone is production in the factory in Gent. The robot will be installed in the factory on 3 March, and from 17 March production can begin. The six workers who now put the biscuits in boxes will not lose their jobs. They will get training and become technicians who check the robot.',
      },
      {
        nl: 'Deel 7: de innovatie. De hand van de robot is een echte innovatie. Zij pakt een koekje met lucht en niet met vingers, zodat het koekje bijna nooit breekt. Volgens ons onderzoek bestaat er nog geen robot die dat zo efficiënt doet. Daarom heeft het bedrijf een patent op de hand aangevraagd.',
        en: 'Part 7: the innovation. The robot’s hand is a real innovation. It picks up a biscuit with air and not with fingers, so that the biscuit almost never breaks. According to our research, there is no robot yet that does this so efficiently. That is why the company has applied for a patent on the hand.',
      },
      {
        nl: 'Opmerking van Bram bij dit verslag. Lotte, bedankt voor het heldere verslag. Eén ding klopt niet. In deel 5 staat dat 40,08 binnen de tolerantie is. Dat is niet juist: het onderdeel mag tussen 39,95 en 40,05 zijn, dus 40,08 is 0,03 millimeter te groot. Dat onderdeel moet vervangen worden, en daarna moeten wij de arm opnieuw controleren voordat de robot naar Gent gaat. Als de technicus het deze week doet, halen wij de mijlpaal nog altijd op tijd.',
        en: 'Comment from Bram on this report. Lotte, thank you for the clear report. One thing is not right. In part 5 it says that 40.08 is within the tolerance. That is not correct: the part may be between 39.95 and 40.05, so 40.08 is 0.03 millimetres too big. That part has to be replaced, and after that we have to check the arm again before the robot goes to Gent. If the technician does it this week, we will still reach the milestone on time.',
      },
    ],
    glossary: [
      { nl: 'millimeter', en: 'millimetre (de millimeter)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een verslag over een project', 'een brief van de klant', 'een stuk in de krant'], answer: 'een verslag over een project' },
      { paragraph: 0, nl: 'Wat wil de fabriek in Gent?', answer: 'Een robot die de koekjes pakt als zij uit de oven komen, en ze in dozen legt.', accept: ['Een robot die de koekjes in dozen legt.', 'Een robot die koekjes in dozen legt.', 'De fabriek wil een robot die de koekjes in dozen legt.', 'Een robot die de koekjes pakt en in dozen legt.', 'Zij wil een robot die de koekjes in dozen legt.', 'Een robot die de koekjes uit de oven pakt en in dozen legt.'] },
      { paragraph: 1, nl: 'Hoeveel koekjes moet de robot minstens per minuut pakken?', answer: 'Minstens 60 koekjes per minuut.', accept: ['60.', 'Zestig.', '60 koekjes.', 'Minstens 60.', 'De robot moet minstens 60 koekjes per minuut pakken.', '60 koekjes per minuut.', 'Hij moet minstens 60 koekjes per minuut pakken.'] },
      { paragraph: 2, nl: 'In de simulatie pakte de robot minder koekjes dan de specificatie vraagt.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'Wat is een tolerantie?', choices: ['de grootste afwijking die mag', 'de prijs van een onderdeel', 'de afmeting in het schema'], answer: 'de grootste afwijking die mag' },
      { paragraph: 3, nl: 'Waarom hebben zij niet voor elk onderdeel een kleine tolerantie gekozen?', answer: 'Omdat een onderdeel duurder is als de tolerantie kleiner is.', accept: ['Hoe kleiner de tolerantie, hoe duurder het onderdeel.', 'Omdat het duurder is.', 'Omdat een kleine tolerantie duurder is.', 'Omdat een kleinere tolerantie duurder is.', 'Omdat het onderdeel dan duurder is.', 'Omdat hoe kleiner de tolerantie is, hoe duurder het onderdeel is.'] },
      { paragraph: 4, nl: 'Wat gebeurt er als de sensor van de hand een te grote afwijking heeft?', answer: 'Dan pakt de hand te hard en breekt het koekje.', accept: ['De hand pakt te hard en het koekje breekt.', 'Het koekje breekt.', 'Dan breekt het koekje.', 'De hand pakt te hard.', 'De hand pakt het koekje te hard en het koekje breekt.'] },
      { paragraph: 5, nl: 'Hoeveel koekjes zijn er in de test gebroken?', answer: 'Er zijn 4 koekjes gebroken.', accept: ['4.', 'Vier.', '4 koekjes.', 'Vier koekjes.', 'Van de 10 000 koekjes zijn er 4 gebroken.', 'Er zijn er 4 gebroken.'] },
      { paragraph: 6, nl: 'Wat gebeurt er met de zes arbeiders?', choices: ['Zij krijgen een opleiding.', 'Zij verliezen hun baan.', 'Zij gaan in Leuven werken.'], answer: 'Zij krijgen een opleiding.' },
      { paragraph: 6, nl: 'Vanaf wanneer kan de productie in Gent beginnen?', answer: 'Vanaf 17 maart.', accept: ['17 maart.', 'De productie kan vanaf 17 maart beginnen.', 'Vanaf 17 maart kan de productie beginnen.', 'Op 17 maart.'] },
      { paragraph: 7, nl: 'Waarom breekt een koekje bijna nooit?', answer: 'Omdat de hand het koekje met lucht pakt en niet met vingers.', accept: ['De hand pakt het koekje met lucht.', 'Omdat de hand het met lucht pakt.', 'Omdat de hand het koekje met lucht pakt.', 'Omdat de robot het koekje met lucht pakt.', 'De hand pakt het met lucht en niet met vingers.', 'Met lucht en niet met vingers.'] },
      { paragraph: 8, nl: 'Wat vindt Bram van het verslag?', choices: ['helder, maar met één fout', 'te lang', 'zonder fouten'], answer: 'helder, maar met één fout' },
      { paragraph: 8, nl: 'Welke fout staat er in het verslag?', answer: 'Er staat dat 40,08 millimeter binnen de tolerantie is.', accept: ['40,08 is niet binnen de tolerantie.', 'Het onderdeel is 0,03 millimeter te groot.', 'Het onderdeel van 40,08 millimeter is te groot.', 'Lotte schrijft dat 40,08 binnen de tolerantie is.', '40,08 millimeter is te groot.', 'Er staat dat 40,08 binnen de tolerantie is.', 'Het onderdeel is niet goed, want 40,08 is te groot.', '40,08 millimeter is niet binnen de tolerantie.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de persoon die een project leidt?', answer: 'de projectleider', accept: ['projectleider', 'een projectleider'] },
        { nl: 'Hoe heet het plan op papier dat toont hoe een machine in elkaar zit?', answer: 'het schema', accept: ['schema', 'een schema'] },
        { nl: 'Hoe heet een test op de computer, voordat er iets echt gemaakt wordt?', answer: 'de simulatie', accept: ['simulatie', 'een simulatie'] },
        { nl: 'Hoe heet het ding aan een robot dat iets meet, zoals licht of warmte?', answer: 'de sensor', accept: ['sensor', 'een sensor'] },
        { nl: 'Hoe heet het papier dat zegt dat alleen jouw bedrijf een uitvinding mag maken en verkopen?', answer: 'het patent', accept: ['patent', 'een patent'] },
        { nl: 'Hoe heet een belangrijk moment in een project, als een groot deel klaar is?', answer: 'de mijlpaal', accept: ['mijlpaal', 'een mijlpaal'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Een technicus monteert de robot in Leuven.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De robot wordt door een technicus in Leuven gemonteerd.', accept: ['De robot wordt in Leuven door een technicus gemonteerd.', 'De robot wordt door een technicus gemonteerd in Leuven.', 'De robot wordt in Leuven gemonteerd door een technicus.'] },
        { nl: 'De technicus heeft de sensoren gekalibreerd.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De sensoren zijn door de technicus gekalibreerd.', accept: ['De sensoren zijn gekalibreerd door de technicus.'] },
        { nl: 'Dit is de hand. Zij pakt de koekjes met lucht.', task: 'Zeg het in één zin, met die', answer: 'Dit is de hand die de koekjes met lucht pakt.' },
        { nl: 'De hand pakt het koekje met lucht. Zo breekt het bijna nooit.', task: 'Zeg het in één zin, met zodat', answer: 'De hand pakt het koekje met lucht, zodat het bijna nooit breekt.', accept: ['De hand pakt het koekje met lucht zodat het bijna nooit breekt.'] },
        { nl: 'Het onderdeel is maar een beetje te groot. Toch moet het vervangen worden.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel het onderdeel maar een beetje te groot is, moet het vervangen worden.', accept: ['Het onderdeel moet vervangen worden, hoewel het maar een beetje te groot is.', 'Het onderdeel moet vervangen worden hoewel het maar een beetje te groot is.'] },
        { nl: 'Als de technicus het deze week doet, halen wij de mijlpaal op tijd.', task: 'Zeg het anders: begin met Doet', answer: 'Doet de technicus het deze week, dan halen wij de mijlpaal op tijd.', accept: ['Doet de technicus het deze week, halen wij de mijlpaal op tijd.'] },
      ],
    },
  ],
};
