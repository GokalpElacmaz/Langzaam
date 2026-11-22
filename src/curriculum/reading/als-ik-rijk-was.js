// Lesson 105 · B1 · als-ik-rijk-was — Als ik meer tijd had …
// Reading part: a local newspaper article with figures: a hundred commuters in the station of Leuven, Bram among them. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Als ik een uur meer had …',
    instruction: 'The local paper talked to a hundred commuters in the station of Leuven, and one of them was Bram. Read the article one paragraph at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each paragraph’s English opens once its questions are answered. Watch the figures, and every als … had / was / werkte with zou.',
    paragraphs: [
      {
        nl: 'Elke ochtend pendelen duizenden mensen van Leuven naar Brussel, met de trein of met de auto. Onze krant heeft vorige week in het station van Leuven met honderd van hen gepraat. Wij hadden twee vragen. Wat zou u doen als u elke dag een uur meer vrije tijd had? En wat zou u doen als u rijk was? De antwoorden leest u hier.',
        en: 'Every morning thousands of people commute from Leuven to Brussels, by train or by car. Last week our paper talked to a hundred of them in the station of Leuven. We had two questions. What would you do if you had an hour more free time every day? And what would you do if you were rich? You can read the answers here.',
      },
      {
        nl: 'Eerst de cijfers. Van de honderd mensen pendelen er 62 met de trein en 38 met de auto. Wie de trein neemt, zit elke dag ongeveer twee uur in de trein, en met een vertraging nog langer. Wie met de auto gaat, staat ’s ochtends vaak een uur in de file. Meer dan de helft, 57 mensen, zegt dat zij ’s avonds te moe zijn om nog iets te doen. Toch zijn de meeste mensen blij met hun werk: 71 vinden hun baan goed, en 64 vinden hun loon goed.',
        en: 'First the figures. Of the hundred people, 62 commute by train and 38 by car. Those who take the train sit on the train for about two hours every day, and with a delay even longer. Those who go by car are often stuck in a traffic jam for an hour in the morning. More than half, 57 people, say that in the evening they are too tired to do anything else. Still, most people are happy with their work: 71 think their job is good, and 64 think their salary is good.',
      },
      {
        nl: 'Wat zouden zij doen met een uur meer? De meeste mensen dromen niet van een groot huis of een dure auto. 34 mensen zouden meer sporten, 28 zouden meer tijd aan hun gezin geven, 15 zouden meer lezen en 11 zouden langer slapen. De andere 12 hadden een ander antwoord. ‘Ik zou elke avond met mijn kinderen eten’, zegt een vrouw van 38. ‘Nu liggen ze vaak al in bed als ik thuiskom.’ Een jonge man lacht: ‘Als ik een uur meer had, zou ik eindelijk leren koken.’',
        en: 'What would they do with an extra hour? Most people do not dream of a big house or an expensive car. 34 people would do more sport, 28 would give more time to their family, 15 would read more and 11 would sleep longer. The other 12 had a different answer. ‘I would eat with my children every evening,’ says a woman of 38. ‘Now they are often already in bed when I come home.’ A young man laughs: ‘If I had an hour more, I would finally learn to cook.’',
      },
      {
        nl: 'Bram uit Leuven pendelt al jaren naar Brussel, waar hij voor een groot bedrijf werkt. ‘Mijn baan is goed en mijn loon ook’, zegt hij, ‘maar ik heb geen leven meer naast mijn werk. Als ik in Leuven werkte, zou ik met de fiets naar mijn werk kunnen gaan.’ Heeft hij een fiets? ‘Nee’, lacht hij, ‘maar dan zou ik er een kopen.’ Ontslag nemen wil hij nog niet. ‘Ik zou geen ontslag nemen als ik nog niets anders had. Maar ik droom er wel van.’',
        en: 'Bram from Leuven has been commuting to Brussels for years, where he works for a big company. ‘My job is good and so is my salary,’ he says, ‘but I no longer have a life besides my work. If I worked in Leuven, I could go to work by bike.’ Does he have a bike? ‘No,’ he laughs, ‘but then I would buy one.’ He does not want to resign yet. ‘I would not resign if I did not have anything else yet. But I do dream of it.’',
      },
      {
        nl: 'Wij vroegen ook: wat zou u doen als u een miljoen won? Het antwoord was een verrassing. 58 mensen zouden blijven werken, maar minder: drie of vier dagen per week. 22 zouden ontslag nemen en een reis rond de wereld maken. 12 zouden een eigen bedrijf beginnen, en 8 weten het niet. ‘Geld is geen geluk’, zegt een oudere man. ‘Met een miljoen zou ik niet anders leven. Ik zou wel een huis kopen dichtbij mijn werk, zodat ik niet meer hoef te pendelen.’',
        en: 'We also asked: what would you do if you won a million? The answer was a surprise. 58 people would keep working, but less: three or four days a week. 22 would resign and make a trip around the world. 12 would start a company of their own, and 8 do not know. ‘Money is not happiness,’ says an older man. ‘With a million I would not live differently. I would, though, buy a house close to my work, so that I no longer have to commute.’',
      },
      {
        nl: 'Kan er ook iets veranderen zonder miljoen? Een docent van de universiteit van Leuven denkt van wel. ‘Als meer werknemers twee dagen per week thuis mochten werken, zouden er minder files zijn, en de treinen zouden minder vol zitten. Mensen die dichtbij hun werk wonen, zijn gelukkiger. Dat weten wij al lang.’ Wat zou zij doen? ‘Als ik elke dag twee uur pendelde, zou ik eerst met mijn baas praten. Vraag het maar. De kans is groter dan u denkt.’',
        en: 'Can anything change without a million, too? A lecturer at the university of Leuven thinks so. ‘If more employees were allowed to work at home two days a week, there would be fewer traffic jams, and the trains would be less full. People who live close to their work are happier. We have known that for a long time.’ What would she do? ‘If I commuted two hours every day, I would first talk to my boss. Just ask. The chance is bigger than you think.’',
      },
      {
        nl: 'En u? Wat zou u doen als u een uur meer had? Stuur ons een mail voor vrijdag. De mooiste antwoorden komen volgende week in de krant.',
        en: 'And you? What would you do if you had an hour more? Send us an e-mail before Friday. The best answers will be in the paper next week.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een stuk in de krant', 'een brief van een baas', 'een mail van Bram'], answer: 'een stuk in de krant' },
      { paragraph: 0, nl: 'Met hoeveel mensen heeft de krant gepraat?', answer: 'Met honderd mensen.', accept: ['Honderd.', 'Met honderd.', 'Honderd mensen.', '100.', 'Met 100 mensen.', '100 mensen.', 'De krant heeft met honderd mensen gepraat.', 'De krant heeft met 100 mensen gepraat.'] },
      { paragraph: 1, nl: 'Hoeveel mensen pendelen met de auto?', answer: '38 mensen.', accept: ['38.', '38 mensen pendelen met de auto.', 'Er pendelen 38 mensen met de auto.', 'Er pendelen er 38 met de auto.'] },
      { paragraph: 2, nl: 'De vrouw van 38 heeft twee kinderen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 2, nl: 'Wat zou de jonge man doen als hij een uur meer had?', answer: 'Hij zou leren koken.', accept: ['Hij zou eindelijk leren koken.', 'Leren koken.', 'Eindelijk leren koken.', 'Dan zou hij leren koken.', 'Dan zou hij eindelijk leren koken.', 'De jonge man zou leren koken.', 'Hij zou koken.', 'Koken.'] },
      { paragraph: 3, nl: 'Hoe zou Bram naar zijn werk gaan als hij in Leuven werkte?', answer: 'Met de fiets.', accept: ['Hij zou met de fiets gaan.', 'Hij zou met de fiets naar zijn werk gaan.', 'Dan zou hij met de fiets naar zijn werk gaan.', 'Dan zou hij met de fiets gaan.', 'Hij zou met de fiets naar zijn werk kunnen gaan.', 'Bram zou met de fiets naar zijn werk gaan.', 'Met een fiets.'] },
      { paragraph: 3, nl: 'Wat is waar over Bram?', choices: ['Hij heeft ontslag genomen.', 'Hij wil eerst ander werk vinden.', 'Hij heeft een nieuwe fiets.'], answer: 'Hij wil eerst ander werk vinden.' },
      { paragraph: 4, nl: 'Wat zouden 22 mensen met een miljoen doen?', answer: 'Zij zouden ontslag nemen en een reis rond de wereld maken.', accept: ['Ontslag nemen en een reis rond de wereld maken.', 'Zij zouden ontslag nemen.', 'Ontslag nemen.', 'Een reis rond de wereld maken.', 'Zij zouden een reis rond de wereld maken.', 'Zij zouden ontslag nemen en rond de wereld reizen.', 'Ontslag nemen en rond de wereld reizen.', 'Een reis rond de wereld.'] },
      { paragraph: 4, nl: '“Geld is geen geluk.” Wat wil de man zeggen?', choices: ['Met geld ben je niet gelukkiger.', 'Hij heeft nooit geluk.', 'Hij wil geen miljoen winnen.'], answer: 'Met geld ben je niet gelukkiger.' },
      { paragraph: 5, nl: 'Wanneer zouden er minder files zijn?', choices: ['als meer mensen thuis werkten', 'als de treinen sneller reden', 'als iedereen een miljoen won'], answer: 'als meer mensen thuis werkten' },
      { paragraph: 5, nl: 'Wat zou de docent eerst doen als zij elke dag twee uur pendelde?', answer: 'Zij zou eerst met haar baas praten.', accept: ['Zij zou met haar baas praten.', 'Met haar baas praten.', 'Eerst met haar baas praten.', 'Dan zou zij eerst met haar baas praten.', 'Dan zou zij met haar baas praten.', 'Zij zou eerst met de baas praten.', 'Met de baas praten.', 'De docent zou eerst met haar baas praten.'] },
      { paragraph: 6, nl: 'Wanneer komen de mooiste antwoorden in de krant?', answer: 'Volgende week.', accept: ['De mooiste antwoorden komen volgende week in de krant.', 'Zij komen volgende week in de krant.', 'Volgende week komen zij in de krant.', 'Die komen volgende week in de krant.', 'In de krant van volgende week.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het geld dat je elke maand voor je werk krijgt?', answer: 'het loon', accept: ['loon', 'een loon'] },
        { nl: 'Hoe heet de man of de vrouw die in een bedrijf zegt wat de werknemers moeten doen?', answer: 'de baas', accept: ['baas', 'een baas'] },
        { nl: 'Er zijn te veel auto’s op de weg, en zij staan lang stil. Hoe heet dat?', answer: 'de file', accept: ['file', 'een file'] },
        { nl: 'Wat neem je als je niet meer voor je bedrijf wil werken?', answer: 'het ontslag', accept: ['ontslag', 'ontslag nemen', 'je ontslag', 'mijn ontslag'] },
        { nl: 'Wat zie je ’s nachts in je hoofd terwijl je slaapt?', answer: 'de droom', accept: ['droom', 'een droom', 'de dromen', 'dromen'] },
        { nl: 'Met een miljoen zou Bram met Lotte een lange reis maken rond …', answer: 'de wereld', accept: ['wereld', 'rond de wereld'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks: as something that is not real (als … had, zou …), as a wish (Had ik maar …, Ik wou dat …) or as advice (zou … moeten).',
      items: [
        { nl: 'Ik heb geen tijd. Daarom lees ik niet.', task: 'Zeg het anders: Als ik tijd had, zou …', answer: 'Als ik tijd had, zou ik lezen.' },
        { nl: 'Bram werkt niet in Leuven. Daarom gaat hij niet met de fiets.', task: 'Zeg het anders: Als Bram in Leuven werkte, zou …', answer: 'Als Bram in Leuven werkte, zou hij met de fiets gaan.' },
        { nl: 'Ik heb geen eigen huis.', task: 'Zeg het als een wens: Had ik maar …', answer: 'Had ik maar een eigen huis!' },
        { nl: 'Praat met je baas.', task: 'Geef advies: Als ik jou was, zou ik …', answer: 'Als ik jou was, zou ik met mijn baas praten.', accept: ['Als ik jou was, zou ik met je baas praten.', 'Als ik jou was, zou ik met de baas praten.'] },
        { nl: 'Neem een dag vrij.', task: 'Geef advies: Je zou eens … moeten …', answer: 'Je zou eens een dag vrij moeten nemen.' },
        { nl: 'Het is nog geen vrijdag.', task: 'Zeg het als een wens: Ik wou dat het al …', answer: 'Ik wou dat het al vrijdag was.', accept: ['Ik wou dat het al vrijdag was!'] },
      ],
    },
  ],
};
