// Lesson 234 · B2 · b2-vectoren — Vectoren en matrices
// Reading part: Noor’s report of her maths tutoring with Bram (vectors, a matrix, rotation, reflection, projection, determinant, inverse, eigenvectors), with Bram’s comments and one deliberate error to find (Flemish setting, Leuven).
export default {
  reading: {
    type: 'reading', title: 'Verslag: wat doet een matrix met een vector?',
    instruction: 'Noor, who has an exam in June, writes up her maths tutoring with Bram in Leuven, and Bram adds his comments at the end. Read the report one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Check the maths as you go: one statement in it is wrong, and one that looks wrong is right.',
    paragraphs: [
      {
        nl: 'Verslag van Noor over haar bijles wiskunde bij Bram, met opmerkingen van Bram. Onderwerp: vectoren en matrices. Vraag: wat doet een matrix met de vectoren in het vlak? Ik heb deze les nodig voor mijn examen in juni. Alle berekeningen in dit verslag heb ik zelf met pen en papier gemaakt, en Bram heeft ze gecontroleerd.',
        en: 'Report by Noor on her maths tutoring with Bram, with comments by Bram. Subject: vectors and matrices. Question: what does a matrix do to the vectors in the plane? I need this lesson for my exam in June. I did all the calculations in this report myself with pen and paper, and Bram checked them.',
      },
      {
        nl: 'Vectoren. Bram tekent eerst twee assen die loodrecht op elkaar staan. Het punt waar ze elkaar snijden, is de oorsprong. Een vector teken je als een pijl die in de oorsprong begint. Mijn eerste vector gaat naar het punt (3, 4): hij heeft twee componenten, 3 en 4. Om de lengte te berekenen, neem ik 3 keer 3 en 4 keer 4. Dat is 9 en 16, samen 25. Welk getal geeft 25 als je het met zichzelf vermenigvuldigt? Dat is 5, dus de lengte van de vector is 5. De grootte van een vector is nooit negatief, ook niet als een component negatief is: de vector (−3, −4) heeft ook lengte 5. In het vlak heeft een vector twee componenten, want het vlak heeft twee dimensies. In de ruimte zijn het er drie.',
        en: 'Vectors. Bram first draws two axes that are perpendicular to each other. The point where they cross is the origin. You draw a vector as an arrow that starts at the origin. My first vector goes to the point (3, 4): it has two components, 3 and 4. To calculate the length, I take 3 times 3 and 4 times 4. That is 9 and 16, together 25. Which number gives 25 when you multiply it by itself? That is 5, so the length of the vector is 5. The magnitude of a vector is never negative, not even when a component is negative: the vector (−3, −4) also has length 5. In the plane a vector has two components, because the plane has two dimensions. In space there are three.',
      },
      {
        nl: 'Een matrix. Een matrix is een tabel met getallen in rijen en kolommen. Mijn eerste matrix heeft twee rijen: in de eerste rij staan 2 en 0, in de tweede rij 0 en 3. Als ik een vector met deze matrix vermenigvuldig, wordt de eerste component twee keer zo groot en de tweede drie keer zo groot. De vector (1, 1) wordt dus (2, 3). Elke matrix geeft zo een lineaire transformatie van het vlak: de oorsprong blijft op zijn plaats, en een rechte lijn blijft na de transformatie een rechte lijn.',
        en: 'A matrix. A matrix is a table of numbers in rows and columns. My first matrix has two rows: in the first row are 2 and 0, in the second row 0 and 3. When I multiply a vector by this matrix, the first component becomes twice as large and the second three times as large. So the vector (1, 1) becomes (2, 3). In this way every matrix gives a linear transformation of the plane: the origin stays in its place, and a straight line is still a straight line after the transformation.',
      },
      {
        nl: 'Drie transformaties. Daarna hebben we naar drie andere matrices gekeken. De eerste is een rotatie van 90 graden: de vector (3, 4) wordt (−4, 3). Een rotatie verandert de lengte niet, en dat klopt: ook (−4, 3) heeft lengte 5. De tweede is een spiegeling in de eerste as: (3, 4) wordt (3, −4). Ook daar blijft de lengte 5. De derde is een projectie op de eerste as: (3, 4) wordt (3, 0). Bram zegt dat een projectie werkt als een schaduw van de vector op de as. Na de projectie is de lengte nog maar 3.',
        en: 'Three transformations. After that we looked at three other matrices. The first is a rotation of 90 degrees: the vector (3, 4) becomes (−4, 3). A rotation does not change the length, and that is right: (−4, 3) also has length 5. The second is a reflection in the first axis: (3, 4) becomes (3, −4). There too the length stays 5. The third is a projection onto the first axis: (3, 4) becomes (3, 0). Bram says that a projection works like a shadow of the vector on the axis. After the projection the length is only 3.',
      },
      {
        nl: 'De determinant. De determinant van mijn eerste matrix is 2 keer 3 min 0 keer 0, dat is 6. Dat wil zeggen dat elke oppervlakte na de transformatie zes keer zo groot is: een vierkant van 1 bij 1 wordt een rechthoek van 2 bij 3. De determinant van de rotatie is 1, die van de spiegeling is −1, en die van de projectie is 0. Een matrix heeft alleen een inverse als de determinant niet nul is. De projectie heeft dus geen inverse. Dat is ook logisch: als je alleen de schaduw ziet, weet je niet meer waar de vector was.',
        en: 'The determinant. The determinant of my first matrix is 2 times 3 minus 0 times 0, which is 6. That means that every area is six times as large after the transformation: a square of 1 by 1 becomes a rectangle of 2 by 3. The determinant of the rotation is 1, that of the reflection is −1, and that of the projection is 0. A matrix only has an inverse if the determinant is not zero. So the projection has no inverse. That is logical too: if you only see the shadow, you no longer know where the vector was.',
      },
      {
        nl: 'De inverse. De inverse van mijn eerste matrix heeft in de eerste rij een half en 0, en in de tweede rij 0 en een derde. Die matrix maakt alles weer kleiner: (2, 3) wordt weer (1, 1). Als je eerst de matrix en daarna haar inverse gebruikt, verandert er dus niets.',
        en: 'The inverse. The inverse of my first matrix has a half and 0 in the first row, and 0 and a third in the second row. That matrix makes everything smaller again: (2, 3) becomes (1, 1) again. So if you first use the matrix and then its inverse, nothing changes.',
      },
      {
        nl: 'Eigenvectoren. Een eigenvector is een vector die na de transformatie nog altijd op dezelfde lijn ligt. De eigenwaarde is het getal waarmee hij vermenigvuldigd wordt. Bij mijn eerste matrix is (1, 0) een eigenvector met eigenwaarde 2, want hij wordt (2, 0), en (0, 1) is een eigenvector met eigenwaarde 3. Bij de spiegeling is (1, 0) een eigenvector met eigenwaarde 1 en (0, 1) een eigenvector met eigenwaarde −1. Bij de rotatie van 90 graden vond ik geen enkele eigenvector: elke vector draait weg van zijn lijn. Eerst dacht ik dat ik een fout had gemaakt, maar Bram zegt dat het klopt.',
        en: 'Eigenvectors. An eigenvector is a vector that still lies on the same line after the transformation. The eigenvalue is the number it is multiplied by. For my first matrix (1, 0) is an eigenvector with eigenvalue 2, because it becomes (2, 0), and (0, 1) is an eigenvector with eigenvalue 3. For the reflection (1, 0) is an eigenvector with eigenvalue 1 and (0, 1) an eigenvector with eigenvalue −1. For the rotation of 90 degrees I found no eigenvector at all: every vector turns away from its line. At first I thought I had made a mistake, but Bram says that it is right.',
      },
      {
        nl: 'Het product van twee matrices. Als laatste heb ik het product van de rotatie en de spiegeling berekend. Eerst de rotatie en dan de spiegeling: de vector (1, 0) wordt (0, 1) en dan (0, −1). Eerst de spiegeling en dan de rotatie: (1, 0) blijft (1, 0) en wordt dan (0, 1). Bij getallen is 3 keer 4 hetzelfde als 4 keer 3. Ook bij matrices hangt het product dus niet van de volgorde af.',
        en: 'The product of two matrices. Last of all I calculated the product of the rotation and the reflection. First the rotation and then the reflection: the vector (1, 0) becomes (0, 1) and then (0, −1). First the reflection and then the rotation: (1, 0) stays (1, 0) and then becomes (0, 1). With numbers, 3 times 4 is the same as 4 times 3. So with matrices too, the product does not depend on the order.',
      },
      {
        nl: 'Opmerkingen van Bram: een goed verslag, Noor. Je berekeningen kloppen, en je hebt gelijk over de rotatie: in het vlak heeft ze geen eigenvector. Maar in het laatste deel staat een fout. Bij matrices hangt het product wel van de volgorde af. Je eigen berekening zegt dat ook: de eerste volgorde geeft (0, −1), de tweede (0, 1). Voor volgende week: bereken het product van de rotatie met zichzelf, en zeg welke transformatie je dan krijgt.',
        en: 'Comments by Bram: a good report, Noor. Your calculations are right, and you are right about the rotation: in the plane it has no eigenvector. But in the last part there is a mistake. With matrices the product does depend on the order. Your own calculation says so too: the first order gives (0, −1), the second (0, 1). For next week: calculate the product of the rotation with itself, and say which transformation you get then.',
      },
    ],
    glossary: [
      { nl: 'volgorde', en: 'order, sequence (de volgorde)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een verslag van een bijles', 'een brief van Bram', 'een les uit een boek'], answer: 'een verslag van een bijles' },
      { paragraph: 1, nl: 'Wat is de lengte van de vector (3, 4)?', answer: 'De lengte is 5.', accept: ['5.', 'Vijf.', 'De lengte van de vector is 5.', 'Hij heeft lengte 5.', 'De lengte is vijf.', 'Lengte 5.'] },
      { paragraph: 1, nl: 'De grootte van een vector kan negatief zijn.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Wat gebeurt er met de eerste component als je een vector met de eerste matrix vermenigvuldigt?', answer: 'Hij wordt twee keer zo groot.', accept: ['De eerste component wordt twee keer zo groot.', 'Twee keer zo groot.', 'Hij wordt 2 keer zo groot.', 'Ze wordt twee keer zo groot.', 'Zij wordt twee keer zo groot.', 'Hij wordt dubbel zo groot.', 'Dubbel zo groot.'] },
      { paragraph: 3, nl: 'Wat blijft hetzelfde bij de rotatie en bij de spiegeling?', answer: 'De lengte van de vector.', accept: ['De lengte.', 'De lengte blijft hetzelfde.', 'De lengte van de vector blijft hetzelfde.', 'De lengte blijft 5.', 'De lengte van de vector blijft 5.', 'De grootte van de vector.'] },
      { paragraph: 3, nl: 'Wat doet de projectie met de vector (3, 4)?', choices: ['Ze maakt hem korter.', 'Ze maakt hem langer.', 'Ze draait hem 90 graden.'], answer: 'Ze maakt hem korter.' },
      { paragraph: 4, nl: 'Wat zegt de determinant 6 over de eerste matrix?', choices: ['Elke oppervlakte is zes keer groter.', 'Elke vector is zes keer langer.', 'De matrix heeft zes getallen.'], answer: 'Elke oppervlakte is zes keer groter.' },
      { paragraph: 4, nl: 'Waarom heeft de projectie geen inverse?', answer: 'Omdat haar determinant nul is.', accept: ['Omdat de determinant nul is.', 'Omdat de determinant 0 is.', 'De determinant is nul.', 'De determinant is 0.', 'Omdat haar determinant 0 is.', 'Omdat zijn determinant nul is.', 'Omdat je niet meer weet waar de vector was.', 'Als je alleen de schaduw ziet, weet je niet meer waar de vector was.'] },
      { paragraph: 5, nl: 'Wat gebeurt er als je eerst de eerste matrix en daarna haar inverse gebruikt?', answer: 'Dan verandert er niets.', accept: ['Er verandert niets.', 'Niets.', 'Dan verandert er dus niets.', 'Er verandert dus niets.', 'Elke vector blijft hetzelfde.', 'Alles blijft hetzelfde.'] },
      { paragraph: 6, nl: 'Welke eigenwaarde heeft de eigenvector (0, 1) bij de eerste matrix?', answer: 'Eigenwaarde 3.', accept: ['3.', 'Drie.', 'De eigenwaarde is 3.', 'De eigenwaarde is drie.', 'Hij heeft eigenwaarde 3.', 'Eigenwaarde drie.'] },
      { paragraph: 6, nl: 'Noor vindt geen eigenvector bij de rotatie. Wat zegt Bram daarover?', choices: ['Dat het klopt.', 'Dat het een fout is.', 'Dat hij het niet weet.'], answer: 'Dat het klopt.' },
      { paragraph: 7, nl: 'Waarom denkt Noor dat het product niet van de volgorde afhangt?', answer: 'Omdat bij getallen 3 keer 4 hetzelfde is als 4 keer 3.', accept: ['Bij getallen is 3 keer 4 hetzelfde als 4 keer 3.', 'Omdat 3 keer 4 hetzelfde is als 4 keer 3.', 'Omdat 3 keer 4 bij getallen hetzelfde is als 4 keer 3.', 'Omdat het bij getallen niet van de volgorde afhangt.', 'Omdat bij getallen de volgorde niet belangrijk is.'] },
      { paragraph: 8, nl: 'Hoe vindt Bram het verslag?', choices: ['goed, met één fout', 'slecht', 'te kort'], answer: 'goed, met één fout' },
      { paragraph: 8, nl: 'Welke fout maakt Noor?', answer: 'Zij schrijft dat het product van twee matrices niet van de volgorde afhangt.', accept: ['Ze schrijft dat het product van twee matrices niet van de volgorde afhangt.', 'Ze schrijft dat het product niet van de volgorde afhangt.', 'Zij schrijft dat het product niet van de volgorde afhangt.', 'Bij matrices hangt het product wel van de volgorde af.', 'Het product van twee matrices hangt wel van de volgorde af.', 'Zij denkt dat de volgorde bij matrices niet belangrijk is.', 'Ze denkt dat de volgorde bij matrices niet belangrijk is.', 'De volgorde is bij matrices wel belangrijk.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each definition and type the term it defines, with de or het.',
      items: [
        { nl: 'Hoe heet het punt (0, 0)?', answer: 'de oorsprong', accept: ['oorsprong'] },
        { nl: 'Hoe heet een tabel met getallen in rijen en kolommen?', answer: 'de matrix', accept: ['matrix', 'een matrix'] },
        { nl: 'Hoe heet de transformatie die elke vector om de oorsprong draait?', answer: 'de rotatie', accept: ['rotatie', 'een rotatie'] },
        { nl: 'Hoe heet de transformatie die van links rechts maakt?', answer: 'de spiegeling', accept: ['spiegeling', 'een spiegeling'] },
        { nl: 'Wat heeft een matrix alleen als haar determinant niet nul is?', answer: 'de inverse', accept: ['inverse', 'een inverse'] },
        { nl: 'Hoe heet wat je krijgt als je twee getallen of twee matrices met elkaar vermenigvuldigt?', answer: 'het product', accept: ['product', 'een product'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Noor tekent de projectie van de vector.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De projectie van de vector wordt door Noor getekend.', accept: ['De projectie van de vector wordt getekend door Noor.'] },
        { nl: 'Bram controleerde alle berekeningen.', task: 'Zeg het in de lijdende vorm, in de verleden tijd, met door', answer: 'Alle berekeningen werden door Bram gecontroleerd.', accept: ['Alle berekeningen werden gecontroleerd door Bram.'] },
        { nl: 'Dit is de matrix. Noor rekent ermee.', task: 'Zeg het in één zin, met waarmee', answer: 'Dit is de matrix waarmee Noor rekent.' },
        { nl: 'Bram zegt: ‘De projectie heeft geen inverse.’', task: 'Zeg het met dat: Bram zegt dat …', answer: 'Bram zegt dat de projectie geen inverse heeft.' },
        { nl: 'De rotatie draait elke vector. De lengte blijft hetzelfde.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel de rotatie elke vector draait, blijft de lengte hetzelfde.', accept: ['De lengte blijft hetzelfde, hoewel de rotatie elke vector draait.'] },
        { nl: 'Hoeveel eigenvectoren heeft de rotatie van 90 graden? Ze heeft geen eigenvectoren.', task: 'Zeg het tweede deel korter, met er', answer: 'Ze heeft er geen.', accept: ['Zij heeft er geen.', 'De rotatie heeft er geen.'] },
      ],
    },
  ],
};
