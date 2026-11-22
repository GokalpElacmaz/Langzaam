// Lesson 223 · B2 · b2-programmeren — Code voor de robot
// Reading part: Bram's project report on a box-carrying robot for a bike company in Nederland, with Karim's comments and one deliberate error to find (Dutch setting).
export default {
  reading: {
    type: 'reading', title: 'Verslag: een robot die dozen draagt',
    instruction: 'Bram’s company in Leuven has programmed a robot for a bike company in the Netherlands, and Bram writes the project report; his colleague Karim adds his comments at the end. Read the report one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Check the arithmetic as you go: one statement about bits is wrong.',
    paragraphs: [
      {
        nl: 'Verslag van het project: een robot die dozen draagt. Geschreven door Bram, met opmerkingen van Karim. Ons bedrijf in Leuven maakt niet alleen elektrische fietsen, maar sinds dit jaar ook software. Een bedrijf in Nederland dat fietsen verkoopt, heeft ons gevraagd om een robot te programmeren voor de grote hal waar het zijn onderdelen bewaart. In die hal staan duizenden dozen met onderdelen van fietsen. Vroeger werden die dozen door de arbeiders zelf gedragen, en veel arbeiders kregen pijn in hun rug. De robot moet het zware werk doen. In dit verslag beschrijf ik hoe wij de robot geprogrammeerd en getest hebben.',
        en: 'Report on the project: a robot that carries boxes. Written by Bram, with comments by Karim. Our company in Leuven makes not only electric bikes but, since this year, software as well. A company in the Netherlands that sells bikes has asked us to program a robot for the large hall where it keeps its parts. In that hall there are thousands of boxes of bike parts. In the past those boxes were carried by the workers themselves, and many workers got back pain. The robot is to do the heavy work. In this report I describe how we programmed and tested the robot.',
      },
      {
        nl: 'De robot en zijn code. De software van de robot is geschreven in een moderne programmeertaal die veel bedrijven gebruiken. De robot krijgt zijn invoer van drie sensoren: een camera, een sensor die het gewicht van een doos meet, en een sensor die ziet of er iemand voor de robot staat. De uitvoer gaat naar de motor die de robot laat rijden, en naar de motor van zijn arm. Op een scherm in de hal kunnen de arbeiders zien wat de robot doet. Wij hebben die interface heel eenvoudig gemaakt. Brandt de groene lamp, dan gaat alles goed; brandt de rode lamp, dan heeft de robot hulp nodig.',
        en: 'The robot and its code. The robot’s software is written in a modern programming language that many companies use. The robot gets its input from three sensors: a camera, a sensor that measures the weight of a box, and a sensor that sees whether someone is standing in front of the robot. The output goes to the motor that makes the robot move and to the motor of its arm. On a screen in the hall the workers can see what the robot is doing. We made that interface very simple. If the green lamp is on, everything is going well; if the red lamp is on, the robot needs help.',
      },
      {
        nl: 'De lus en de voorwaarden. Het belangrijkste deel van het programma is een lus die de robot de hele dag herhaalt: een doos zoeken, de doos meten, de doos naar de juiste plaats brengen, en weer opnieuw beginnen. In de lus staan twee voorwaarden. Is een doos zwaarder dan 25 kilo, dan stopt de robot en vraagt hij hulp. Staat er iemand voor de robot, dan stopt hij meteen. Toen ik de code de eerste keer compileerde, kreeg ik een foutmelding: ik had een haakje vergeten. Dat was snel opgelost. Moeilijker was een bug die geen foutmelding gaf: de robot stopte bij elke doos, ook bij dozen van maar 2 kilo. Na twee dagen debuggen vond ik de fout: in de voorwaarde stond kleiner dan in plaats van groter dan.',
        en: 'The loop and the conditions. The most important part of the program is a loop that the robot repeats all day: find a box, measure the box, take the box to the right place, and start again. There are two conditions in the loop. If a box is heavier than 25 kilos, the robot stops and asks for help. If someone is standing in front of the robot, it stops at once. When I compiled the code for the first time, I got an error message: I had forgotten a bracket. That was quickly solved. Harder was a bug that gave no error message: the robot stopped at every box, even at boxes of only 2 kilos. After two days of debugging I found the mistake: the condition said less than instead of greater than.',
      },
      {
        nl: 'Bits en gewicht. De sensor stuurt het gewicht als een binair getal naar de processor. In het begin gebruikten wij acht bits. Met acht bits kan je 256 getallen maken, van 0 tot 255. Wij meten het gewicht in delen van 100 gram, dus de sensor kon tot 25,5 kilo meten. Maar sommige dozen zijn tot 30 kilo zwaar, en die dozen werden dus niet juist gemeten. Daarom gebruiken wij nu negen bits. Met één bit meer kan je één getal meer maken: met negen bits gaat de sensor dus tot 25,6 kilo. Sindsdien meet de sensor ook de zwaarste dozen juist.',
        en: 'Bits and weight. The sensor sends the weight to the processor as a binary number. At first we used eight bits. With eight bits you can make 256 numbers, from 0 to 255. We measure the weight in units of 100 grams, so the sensor could measure up to 25.5 kilos. But some boxes weigh up to 30 kilos, so those boxes were not measured correctly. That is why we now use nine bits. With one bit more you can make one number more: so with nine bits the sensor goes up to 25.6 kilos. Since then the sensor has measured even the heaviest boxes correctly.',
      },
      {
        nl: 'De processor. De processor van de robot zit op een kleine chip met miljarden transistors. Elke transistor is een schakelaar die aan of uit staat, en zo rekent de processor met 0 en 1. Omdat de processor zo snel rekent, stopt de robot binnen een tiende van een seconde als er iemand voor hem staat. Dat is belangrijk voor de veiligheid van de arbeiders.',
        en: 'The processor. The robot’s processor sits on a small chip with billions of transistors. Each transistor is a switch that is on or off, and that is how the processor calculates with 0 and 1. Because the processor calculates so fast, the robot stops within a tenth of a second when someone is standing in front of it. That is important for the workers’ safety.',
      },
      {
        nl: 'Het model. Om te weten welke onderdelen in een doos zitten, gebruikt de robot kunstmatige intelligentie. Lotte, die aan de universiteit in Leuven studeert, heeft ons geholpen om een model te trainen. Het model werd getraind op een dataset van 40 000 foto’s van dozen. In het begin maakte het model veel fouten bij donkere dozen. Hoewel de dataset groot was, zaten er bijna geen foto’s van donkere dozen in. Wij hebben 5 000 foto’s van donkere dozen in de dataset gezet en het model opnieuw getraind, zodat het nu ook die dozen goed kent.',
        en: 'The model. To know which parts are in a box, the robot uses artificial intelligence. Lotte, who studies at the university in Leuven, helped us to train a model. The model was trained on a dataset of 40,000 photos of boxes. At first the model made many mistakes with dark boxes. Although the dataset was large, there were almost no photos of dark boxes in it. We put 5,000 photos of dark boxes into the dataset and trained the model again, so that it now knows those boxes well too.',
      },
      {
        nl: 'De chatbot en de database. De arbeiders kunnen aan een chatbot vragen waar een doos staat. De chatbot zoekt het antwoord in een database waarin elke doos met haar plaats staat. In de database staan ook de namen van de arbeiders die met de robot werken. Daarom gebruiken wij sterke versleuteling: zonder het juiste wachtwoord kan niemand de database lezen.',
        en: 'The chatbot and the database. The workers can ask a chatbot where a box is. The chatbot looks for the answer in a database in which every box is listed with its place. The database also holds the names of the workers who work with the robot. That is why we use strong encryption: without the right password nobody can read the database.',
      },
      {
        nl: 'Wat de robot gedaan heeft. Wij hebben de robot vier weken getest. In die tijd heeft hij 12 000 dozen gedragen. 300 keer stopte hij omdat een doos te zwaar was, en 45 keer omdat er iemand voor hem stond. De robot is nooit tegen een arbeider gereden. Volgens de arbeiders is het werk nu veel minder zwaar. Volgende maand komt er een tweede robot in de hal.',
        en: 'What the robot has done. We tested the robot for four weeks. In that time it carried 12,000 boxes. It stopped 300 times because a box was too heavy, and 45 times because someone was standing in front of it. The robot never drove into a worker. According to the workers, the work is now much less heavy. Next month a second robot is coming to the hall.',
      },
      {
        nl: 'Opmerkingen van Karim. Een helder verslag, Bram, en een mooi project. Maar in het deel over bits en gewicht staat een fout. Met één bit meer kan je niet één getal meer maken, maar twee keer zoveel getallen. Met negen bits kan je dus 512 getallen maken, van 0 tot 511, en zo gaat de sensor tot 51,1 kilo. Als jij gelijk had, zou de sensor maar tot 25,6 kilo gaan, en dan zou hij de dozen van 30 kilo nog altijd niet juist meten. Je eigen metingen zeggen dus ook dat er iets niet klopt. Nog iets: je zou in het verslag moeten zeggen wie de database mag lezen.',
        en: 'Comments by Karim. A clear report, Bram, and a fine project. But in the section on bits and weight there is a mistake. With one bit more you cannot make one number more, but twice as many numbers. So with nine bits you can make 512 numbers, from 0 to 511, and the sensor then goes up to 51.1 kilos. If you were right, the sensor would only go up to 25.6 kilos, and then it would still not measure the 30-kilo boxes correctly. So your own measurements also say that something is wrong. One more thing: you should say in the report who is allowed to read the database.',
      },
    ],
    glossary: [
      { nl: 'seconde', en: 'second (de seconde; een tiende van een seconde: a tenth of a second)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een verslag van een project', 'een brief aan een klant', 'een stuk in de krant'], answer: 'een verslag van een project' },
      { paragraph: 0, nl: 'Waarom moet de robot het zware werk doen?', answer: 'Omdat veel arbeiders pijn in hun rug kregen.', accept: ['Veel arbeiders kregen pijn in hun rug.', 'Omdat de arbeiders pijn in hun rug kregen.', 'Omdat veel arbeiders rugpijn kregen.', 'Omdat de arbeiders de dozen zelf droegen en pijn in hun rug kregen.', 'Omdat veel arbeiders door de zware dozen pijn in hun rug kregen.'] },
      { paragraph: 1, nl: 'Wat wil een rode lamp op het scherm zeggen?', answer: 'Dat de robot hulp nodig heeft.', accept: ['De robot heeft hulp nodig.', 'Een rode lamp wil zeggen dat de robot hulp nodig heeft.', 'Dan heeft de robot hulp nodig.', 'Dat hij hulp nodig heeft.', 'Dat de robot hulp nodig heeft.'] },
      { paragraph: 2, nl: 'Wat doet de robot als een doos zwaarder is dan 25 kilo?', choices: ['Hij stopt en vraagt hulp.', 'Hij brengt de doos weg.', 'Hij geeft een foutmelding.'], answer: 'Hij stopt en vraagt hulp.' },
      { paragraph: 2, nl: '“Dat was snel opgelost.” Wat wil dat hier zeggen?', choices: ['Bram vond die fout meteen.', 'Bram zocht twee dagen.', 'De fout bleef in de code.'], answer: 'Bram vond die fout meteen.' },
      { paragraph: 2, nl: 'Welke fout vond Bram na twee dagen debuggen?', answer: 'In de voorwaarde stond kleiner dan in plaats van groter dan.', accept: ['Er stond kleiner dan in plaats van groter dan.', 'In de voorwaarde stond kleiner dan, niet groter dan.', 'Kleiner dan in plaats van groter dan.', 'In de voorwaarde stond kleiner dan in plaats van groter dan, zodat de robot bij elke doos stopte.', 'Hij vond dat er in de voorwaarde kleiner dan stond in plaats van groter dan.'] },
      { paragraph: 3, nl: 'Tot hoeveel kilo kon de sensor met acht bits meten?', answer: 'Tot 25,5 kilo.', accept: ['25,5 kilo.', 'Met acht bits kon de sensor tot 25,5 kilo meten.', 'De sensor kon tot 25,5 kilo meten.', 'Hij kon tot 25,5 kilo meten.'] },
      { paragraph: 4, nl: 'De chip van de robot komt uit Duitsland.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 5, nl: 'Waarom maakte het model in het begin veel fouten bij donkere dozen?', answer: 'Omdat er bijna geen foto’s van donkere dozen in de dataset zaten.', accept: ['Er zaten bijna geen foto’s van donkere dozen in de dataset.', 'Omdat er bijna geen foto’s van donkere dozen in zaten.', 'Omdat de dataset bijna geen foto’s van donkere dozen had.', 'De dataset had bijna geen foto’s van donkere dozen.', 'Omdat er in de dataset bijna geen foto’s van donkere dozen zaten.'] },
      { paragraph: 6, nl: 'Waarom gebruikt het bedrijf sterke versleuteling?', answer: 'Omdat de namen van de arbeiders in de database staan.', accept: ['De namen van de arbeiders staan in de database.', 'Omdat ook de namen van de arbeiders in de database staan.', 'Omdat in de database ook de namen van de arbeiders staan.', 'Zodat niemand zonder het juiste wachtwoord de database kan lezen.', 'Omdat er namen van arbeiders in de database staan.'] },
      { paragraph: 7, nl: 'De robot is één keer tegen een arbeider gereden.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 8, nl: 'Welke fout maakt Bram?', answer: 'Hij schrijft dat je met één bit meer één getal meer kan maken.', accept: ['Bram schrijft dat je met één bit meer één getal meer kan maken.', 'Met één bit meer kan je twee keer zoveel getallen maken, niet één getal meer.', 'Met één bit meer kan je niet één getal meer maken, maar twee keer zoveel getallen.', 'Hij schrijft dat de sensor met negen bits tot 25,6 kilo gaat.', 'Met negen bits gaat de sensor tot 51,1 kilo, niet tot 25,6 kilo.', 'Hij denkt dat je met één bit meer één getal meer kan maken.'] },
      { paragraph: 8, nl: 'Karim heeft gelijk. Tot hoeveel kilo zou de sensor dan met tien bits gaan?', choices: ['Tot 102,3 kilo.', 'Tot 25,7 kilo.', 'Tot 51,2 kilo.'], answer: 'Tot 102,3 kilo.' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het deel van een programma dat de computer telkens opnieuw doet, tot een voorwaarde niet meer waar is?', answer: 'de lus', accept: ['lus', 'een lus'] },
        { nl: 'Hoe heet wat je op het scherm krijgt als je code niet goed is?', answer: 'de foutmelding', accept: ['foutmelding', 'een foutmelding'] },
        { nl: 'Hoe heet de kleine schakelaar waarvan er miljarden op een chip zitten?', answer: 'de transistor', accept: ['transistor', 'een transistor'] },
        { nl: 'Hoe heet de grote groep foto’s waarop je een model traint?', answer: 'de dataset', accept: ['dataset', 'een dataset'] },
        { nl: 'Hoe heet het programma dat met je praat en je vragen beantwoordt?', answer: 'de chatbot', accept: ['chatbot', 'een chatbot'] },
        { nl: 'Hoe heet wat een programma krijgt, bijvoorbeeld van een sensor of van de gebruiker?', answer: 'de invoer', accept: ['invoer'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Lotte trainde het model op een grote dataset.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het model werd door Lotte op een grote dataset getraind.', accept: ['Het model werd op een grote dataset getraind door Lotte.', 'Het model werd door Lotte getraind op een grote dataset.', 'Het model werd op een grote dataset door Lotte getraind.'] },
        { nl: 'Als de invoer niet juist is, geeft het programma een foutmelding.', task: 'Zeg het anders: begin met Is de invoer …', answer: 'Is de invoer niet juist, dan geeft het programma een foutmelding.' },
        { nl: 'De dataset was groot. Toch maakte het model veel fouten.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel de dataset groot was, maakte het model veel fouten.', accept: ['Het model maakte veel fouten, hoewel de dataset groot was.', 'Het model maakte veel fouten hoewel de dataset groot was.'] },
        { nl: 'Dat is de database. De namen van de arbeiders staan erin.', task: 'Zeg het in één zin, met waarin', answer: 'Dat is de database waarin de namen van de arbeiders staan.', accept: ['Dat is de database waar de namen van de arbeiders in staan.'] },
        { nl: 'Karim zegt: “Er staat een fout in het verslag.”', task: 'Zeg het met dat: begin met Karim zegt dat', answer: 'Karim zegt dat er een fout in het verslag staat.', accept: ['Karim zegt dat er in het verslag een fout staat.'] },
        { nl: 'Bram debugt de code. Nu stopt de robot niet meer bij elke doos.', task: 'Zeg het in één zin, met zodat', answer: 'Bram debugt de code, zodat de robot niet meer bij elke doos stopt.', accept: ['Bram debugt de code zodat de robot niet meer bij elke doos stopt.'] },
      ],
    },
  ],
};
