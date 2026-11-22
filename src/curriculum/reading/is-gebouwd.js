// Lesson 124 · B1 · is-gebouwd — De bibliotheek is herbouwd
// Reading part: the visitor leaflet of the university library that Tom, Lotte and Emma visit. Flemish setting (Leuven).
export default {
  reading: {
    type: 'reading', title: 'Welkom in de bibliotheek',
    instruction: 'At the entrance of the university library, Emma picks up the leaflet for visitors: the history of the building, then the practical information. Read it one section at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the years, and notice who did what: most sentences are passive.',
    paragraphs: [
      {
        nl: 'Welkom in de bibliotheek van de universiteit van Leuven. Het gebouw staat aan een groot plein, op tien minuten lopen van het station. Het is een van de beroemdste gebouwen van de stad. Elk jaar wordt het door duizenden toeristen bezocht, maar het is nog altijd een bibliotheek: elke dag wordt hier door honderden studenten gewerkt. Hier leest u de geschiedenis van het gebouw en alles wat u moet weten als u het wilt bezoeken.',
        en: 'Welcome to the library of the University of Leuven. The building stands on a large square, a ten-minute walk from the station. It is one of the most famous buildings in the city. Every year it is visited by thousands of tourists, but it is still a library: every day hundreds of students work here. Here you can read the history of the building and everything you need to know if you want to visit it.',
      },
      {
        nl: 'De universiteit is in 1425 gesticht en is de oudste van België. Haar eerste bibliotheek was in een middeleeuws gebouw niet ver van het stadhuis. Daar werden boeken bewaard die eeuwen oud waren. Veel van die boeken waren in de middeleeuwen met de hand geschreven.',
        en: 'The university was founded in 1425 and is the oldest in Belgium. Its first library was in a medieval building not far from the town hall. Books that were centuries old were kept there. Many of those books had been written by hand in the Middle Ages.',
      },
      {
        nl: 'In augustus 1914, in de eerste weken van de oorlog, werd een groot deel van Leuven door Duitse soldaten verwoest. Ook de bibliotheek brandde, een hele nacht lang. Bijna alle boeken zijn bij die brand verbrand. In veel landen werd erover geschreven, en overal vroegen mensen hoe zij konden helpen.',
        en: 'In August 1914, in the first weeks of the war, a large part of Leuven was destroyed by German soldiers. The library burnt too, for a whole night. Almost all the books were burnt in that fire. It was written about in many countries, and everywhere people asked how they could help.',
      },
      {
        nl: 'Na de oorlog kwam de grootste hulp uit Amerika. Daar werd geld gevraagd in scholen in het hele land, en met dat geld is op dit plein een nieuwe bibliotheek gebouwd. Het gebouw is door een Amerikaanse architect getekend en was in 1928 klaar. De namen van de Amerikaanse scholen die geholpen hebben, zijn in de stenen van de muren geschreven. U kunt ze buiten nog altijd lezen.',
        en: 'After the war the greatest help came from America. Money was asked for there in schools all over the country, and with that money a new library was built on this square. The building was designed by an American architect and was finished in 1928. The names of the American schools that helped are written in the stones of the walls. You can still read them outside.',
      },
      {
        nl: 'In mei 1940 brandde de bibliotheek weer, en weer gingen bijna alle boeken verloren. De muren en de toren stonden er nog, maar binnen was er niets meer. Na de oorlog is het gebouw herbouwd, even mooi als vroeger. Er waren mensen die een heel ander gebouw wilden, maar de universiteit vond dat de geschiedenis bewaard moest worden. Vandaag toont de bibliotheek dat wat verwoest is, herbouwd kan worden.',
        en: 'In May 1940 the library burnt again, and again almost all the books were lost. The walls and the tower were still standing, but inside there was nothing left. After the war the building was rebuilt, as beautiful as before. There were people who wanted a completely different building, but the university felt that the history had to be preserved. Today the library shows that what has been destroyed can be rebuilt.',
      },
      {
        nl: 'De toren kan bezocht worden van maandag tot vrijdag van tien tot vijf uur. Op zaterdag wordt hij al om drie uur gesloten, en op zondag is hij de hele dag gesloten. U gaat met de trap naar boven. Op elke verdieping wordt een deel van de geschiedenis verteld, met foto’s van 1914 en 1940. Helemaal boven hebt u een mooi uitzicht over de stad. Een ticket kost 7 euro. Studenten betalen 5 euro en kinderen tot twaalf jaar betalen niets. U koopt uw ticket aan de balie bij de ingang.',
        en: 'The tower can be visited from Monday to Friday from ten to five. On Saturday it is closed as early as three, and on Sunday it is closed all day. You go up by the stairs. On every floor a part of the history is told, with photos from 1914 and 1940. At the very top you have a beautiful view over the city. A ticket costs 7 euros. Students pay 5 euros and children up to twelve pay nothing. You buy your ticket at the counter by the entrance.',
      },
      {
        nl: 'Elke zaterdag om elf uur is er een rondleiding van een uur met een gids. Hebt u een ticket voor de toren? Dan kost de rondleiding u niets. Bent u met meer dan tien mensen? Reserveer dan een week voor u komt, op de website of aan de balie. Vergeet niet dat hier gestudeerd wordt. In het gebouw mag niet gegeten of gebeld worden. Foto’s mogen gemaakt worden, maar niet van de studenten.',
        en: 'Every Saturday at eleven there is a one-hour guided tour with a guide. Do you have a ticket for the tower? Then the tour costs you nothing. Are there more than ten of you? Then book a week before you come, on the website or at the counter. Do not forget that people study here. Eating and phoning are not allowed in the building. Photos may be taken, but not of the students.',
      },
    ],
    glossary: [
      { nl: 'architect', en: 'architect (de architect)' },
    ],
    items: [
      { paragraph: 0, nl: 'Voor wie is dit geschreven?', choices: ['voor toeristen', 'voor nieuwe studenten', 'voor de gidsen'], answer: 'voor toeristen' },
      { paragraph: 0, nl: 'Wie werkt er elke dag in de bibliotheek?', answer: 'Elke dag werken er honderden studenten.', accept: ['Honderden studenten.', 'Studenten.', 'De studenten.', 'Honderden studenten werken er.', 'Er werken honderden studenten.', 'Er werken elke dag honderden studenten.', 'Door honderden studenten.', 'Er wordt door honderden studenten gewerkt.', 'Elke dag wordt er door honderden studenten gewerkt.'] },
      { paragraph: 1, nl: 'In welk jaar is de universiteit gesticht?', answer: 'De universiteit is in 1425 gesticht.', accept: ['In 1425.', '1425.', 'Zij is in 1425 gesticht.', 'In 1425 is de universiteit gesticht.', 'In 1425 is zij gesticht.', 'De universiteit werd in 1425 gesticht.', 'In het jaar 1425.'] },
      { paragraph: 1, nl: 'De eerste bibliotheek was in het stadhuis.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Door wie werd Leuven in 1914 verwoest?', answer: 'Leuven werd door Duitse soldaten verwoest.', accept: ['Door Duitse soldaten.', 'Duitse soldaten.', 'Door de Duitse soldaten.', 'Door soldaten.', 'Leuven werd verwoest door Duitse soldaten.', 'Een groot deel van Leuven werd door Duitse soldaten verwoest.', 'Duitse soldaten hebben Leuven verwoest.', 'Het werd door Duitse soldaten verwoest.'] },
      { paragraph: 3, nl: 'Wat is in de stenen van de muren geschreven?', answer: 'De namen van de Amerikaanse scholen die geholpen hebben.', accept: ['De namen van de Amerikaanse scholen.', 'De namen van de scholen.', 'De namen van de scholen die geholpen hebben.', 'Namen van Amerikaanse scholen.', 'De namen van Amerikaanse scholen.', 'De namen van de Amerikaanse scholen zijn in de stenen geschreven.', 'De namen van de Amerikaanse scholen die hebben geholpen.', 'De namen van de scholen die hebben geholpen.'] },
      { paragraph: 3, nl: 'Het gebouw is door een architect getekend. Wat doet een architect?', choices: ['Hij tekent gebouwen.', 'Hij schrijft boeken.', 'Hij werkt als gids.'], answer: 'Hij tekent gebouwen.' },
      { paragraph: 4, nl: 'Wat stond er na de brand van 1940 nog?', answer: 'De muren en de toren stonden er nog.', accept: ['De muren en de toren.', 'De toren en de muren.', 'De toren en de muren stonden er nog.', 'De muren en de toren stonden er nog, maar binnen was er niets meer.', 'Er stonden nog muren en een toren.', 'De muren en de toren van de bibliotheek.'] },
      { paragraph: 4, nl: 'Waarom is er na 1940 geen heel ander gebouw gekomen?', answer: 'Omdat de universiteit vond dat de geschiedenis bewaard moest worden.', accept: ['De universiteit vond dat de geschiedenis bewaard moest worden.', 'Omdat de geschiedenis bewaard moest worden.', 'De geschiedenis moest bewaard worden.', 'Omdat de universiteit vond dat de geschiedenis moest worden bewaard.', 'Omdat de geschiedenis moest worden bewaard.', 'Omdat de universiteit de geschiedenis wilde bewaren.', 'De universiteit wilde de geschiedenis bewaren.', 'Want de universiteit vond dat de geschiedenis bewaard moest worden.', 'Omdat de universiteit dat niet wilde.'] },
      { paragraph: 5, nl: 'Emma komt op zaterdag om vier uur. Kan zij de toren nog bezoeken?', choices: ['Ja, tot vijf uur.', 'Nee, hij is al gesloten.', 'Nee, op zaterdag nooit.'], answer: 'Nee, hij is al gesloten.' },
      { paragraph: 5, nl: 'Hoeveel betaalt een student voor een ticket?', answer: 'Een student betaalt 5 euro.', accept: ['5 euro.', 'Vijf euro.', 'Een student betaalt vijf euro.', 'Hij betaalt 5 euro.', 'Hij betaalt vijf euro.', 'Studenten betalen 5 euro.', 'Studenten betalen vijf euro.', 'Een student betaalt 5 euro voor een ticket.', 'Een student betaalt vijf euro voor een ticket.'] },
      { paragraph: 6, nl: 'De rondleiding wordt ook in het Engels gegeven.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 6, nl: 'Van wie mogen geen foto’s gemaakt worden?', answer: 'Van de studenten mogen geen foto’s gemaakt worden.', accept: ['Van de studenten.', 'De studenten.', 'Van studenten.', 'Van de studenten mogen geen foto’s worden gemaakt.', 'Er mogen geen foto’s van de studenten gemaakt worden.', 'Er mogen geen foto’s van de studenten worden gemaakt.', 'Van de studenten die er werken.', 'Je mag geen foto’s van de studenten maken.', 'U mag geen foto’s van de studenten maken.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet een tijd van honderd jaar?', answer: 'de eeuw', accept: ['eeuw', 'een eeuw'] },
        { nl: 'Hoe heet iemand die toeristen door een stad of een gebouw brengt en erover vertelt?', answer: 'de gids', accept: ['gids', 'een gids'] },
        { nl: 'Hoe heet het hoogste deel van een kerk of een stadhuis, dat je al van ver ziet?', answer: 'de toren', accept: ['toren', 'een toren'] },
        { nl: 'Hoe heet een man, een vrouw of een dier van steen op een plein of in een park?', answer: 'het standbeeld', accept: ['standbeeld', 'een standbeeld'] },
        { nl: 'Hoe heet een bezoek aan een stad of een gebouw met iemand die alles uitlegt?', answer: 'de rondleiding', accept: ['rondleiding', 'een rondleiding'] },
        { nl: 'Hoe heet de tijd van ongeveer duizend jaar waarin veel oude kerken en torens zijn gebouwd?', answer: 'de middeleeuwen', accept: ['middeleeuwen'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning. “De lijdende vorm” is the passive.',
      items: [
        { nl: 'Soldaten hebben de oude brug verwoest.', task: 'Zeg het in de lijdende vorm, met is … door', answer: 'De oude brug is door soldaten verwoest.', accept: ['De oude brug is verwoest door soldaten.'] },
        { nl: 'Een rijke man stichtte deze school in 1900.', task: 'Zeg het in de lijdende vorm, met werd … door', answer: 'Deze school werd in 1900 door een rijke man gesticht.', accept: ['Deze school werd in 1900 gesticht door een rijke man.', 'Deze school werd door een rijke man in 1900 gesticht.', 'In 1900 werd deze school door een rijke man gesticht.'] },
        { nl: 'Na de brand hebben ze het station herbouwd.', task: 'Zeg het anders, met is', answer: 'Het station is na de brand herbouwd.', accept: ['Na de brand is het station herbouwd.'] },
        { nl: 'Je mag de toren op zondag niet bezoeken.', task: 'Zeg het anders, met mag niet … worden', answer: 'De toren mag op zondag niet bezocht worden.', accept: ['De toren mag op zondag niet worden bezocht.', 'Op zondag mag de toren niet bezocht worden.', 'Op zondag mag de toren niet worden bezocht.'] },
        { nl: 'Wij moeten deze oude boeken goed bewaren.', task: 'Zeg het anders, met moeten … worden', answer: 'Deze oude boeken moeten goed bewaard worden.', accept: ['Deze oude boeken moeten goed worden bewaard.'] },
        { nl: 'Een gids vertelde de geschiedenis van de kerk.', task: 'Zeg het in de lijdende vorm, met werd … door', answer: 'De geschiedenis van de kerk werd door een gids verteld.', accept: ['De geschiedenis van de kerk werd verteld door een gids.'] },
      ],
    },
  ],
};
