// Lesson 108 · B1 · b1-emoties — Wachten op het cijfer
// Reading part: Lotte's post on a forum for students the night before her mark, with replies from two students in Nederland and her own follow-up, as in a B1 reading exam. Dutch setting (a Dutch student forum; marks from 1 to 10); students write jij/je.
export default {
  reading: {
    type: 'reading', title: 'Stress voor het cijfer',
    instruction: 'The night before her mark comes, Lotte cannot sleep and writes on a forum for students. Two students in the Netherlands answer, and the next day Lotte writes again. Read one post at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each post’s English and glosses open once its questions are answered. Watch who writes what, and what each writer thinks about stress.',
    paragraphs: [
      {
        nl: 'Forum voor studenten in Nederland en Vlaanderen. Vraag van Lotte, dinsdag, 23.10 uur: Morgen krijg ik het cijfer voor mijn grote examen, en ik kan niet slapen. Ik heb drie maanden voor dit examen gestudeerd. Als ik niet slaag, moet ik het in augustus nog een keer doen, en dan heb ik geen vakantie. Ik heb geen honger, ik kan niet stil zitten en ik kijk de hele tijd naar mijn telefoon. Kent iemand dat? En wat doen jullie tegen de stress?',
        en: 'Forum for students in the Netherlands and Flanders. Question from Lotte, Tuesday, 23.10: Tomorrow I get the mark for my big exam, and I cannot sleep. I studied for this exam for three months. If I do not pass, I have to do it once more in August, and then I have no holiday. I am not hungry, I cannot sit still and I look at my phone all the time. Does anyone know that? And what do you do against the stress?',
      },
      {
        nl: 'Bram, mijn vriend, blijft heel kalm. Hij zegt dat ik geduld moet hebben, maar dat helpt mij niet: ik ben nu nog meer gestrest. Vanavond heb ik tegen hem geschreeuwd, om niets. Hij had mij enkel een kop thee gebracht! Nu schaam ik mij. Ik ben niet woedend op hem, ik ben bang. Mijn grootste angst is dat ik niet geslaagd ben. Had ik in mei maar wat meer gestudeerd!',
        en: 'Bram, my boyfriend, stays very calm. He says that I must have patience, but that does not help me: I am now even more stressed. This evening I shouted at him, over nothing. He had only brought me a cup of tea! Now I am ashamed. I am not furious with him, I am afraid. My biggest fear is that I have not passed. If only I had studied a bit more in May!',
      },
      {
        nl: 'Antwoord van Sanne, student in Nederland, 23.40 uur: Dag Lotte, ik ken dat heel goed. Vorig jaar wachtte ik op het cijfer van mijn laatste examen, en ik was in paniek. Ik had al tranen in mijn ogen voordat ik iets wist. En toen kreeg ik een zeven! Al dat verdriet was dus niet nodig. Leg je telefoon in een andere kamer en ga morgen naar buiten. Als ik jou was, zou ik een lange wandeling maken of gaan zwemmen. Wie sport, denkt minder. En zeg sorry tegen je vriend: hij wilde je enkel troosten.',
        en: 'Answer from Sanne, student in the Netherlands, 23.40: Hello Lotte, I know that very well. Last year I was waiting for the mark of my last exam, and I was in a panic. I already had tears in my eyes before I knew anything. And then I got a seven! So all that sorrow was not necessary. Put your phone in another room and go outside tomorrow. If I were you, I would go for a long walk or go swimming. Whoever exercises thinks less. And say sorry to your boyfriend: he only wanted to comfort you.',
      },
      {
        nl: 'Antwoord van Wouter, woensdag, 7.15 uur: Ik zie het anders dan Sanne. Stress is niet altijd slecht. Een beetje angst voor een examen helpt: je studeert meer en beter. Maar jouw examen is nu klaar, en aan het cijfer kan je niets meer veranderen. Je stress helpt je dus niet meer. Mijn docent zegt altijd: wacht met je verdriet tot het slechte cijfer er is. En als het cijfer slecht is? Dan hoef je je niet te schamen. Bij ons doet de helft van de studenten een examen twee keer.',
        en: 'Answer from Wouter, Wednesday, 7.15: I see it differently from Sanne. Stress is not always bad. A little fear before an exam helps: you study more and better. But your exam is finished now, and you cannot change anything about the mark any more. So your stress no longer helps you. My lecturer always says: wait with your sorrow until the bad mark is there. And if the mark is bad? Then you do not have to be ashamed. At our place half of the students do an exam twice.',
      },
      {
        nl: 'Lotte, woensdag, 16.20 uur: Dank jullie wel! Ik heb vandaag met de hond een wandeling van twee uur gemaakt, zonder telefoon. Daarna was ik veel kalmer. Om vier uur kwam het cijfer: zestien op twintig! Ik had tranen van vreugde in mijn ogen. Ik ben zo opgelucht. Ik heb sorry gezegd tegen Bram, en hij was niet boos. Maar hij keek een beetje stil, want zijn eigen examen van vorige maand was niet zo goed. Ik denk dat ik wat jaloezie zag, en daarvoor schaamde hij zich. Nu heb ik hem getroost.',
        en: 'Lotte, Wednesday, 16.20: Thank you all! Today I went for a two-hour walk with the dog, without my phone. After that I was much calmer. At four o’clock the mark came: sixteen out of twenty! I had tears of joy in my eyes. I am so relieved. I said sorry to Bram, and he was not angry. But he looked a little quiet, because his own exam of last month was not so good. I think I saw some jealousy, and he was ashamed of that. Now I have comforted him.',
      },
      {
        nl: 'Antwoord van Sanne, woensdag, 17.05 uur: Zestien op twintig? Wacht even. Bij ons in Nederland krijg je een cijfer van 1 tot 10, dus jij hebt hier een acht. Dat is een heel goed cijfer. Gefeliciteerd! En onthoud dit voor je volgende examen: wachten op een cijfer is vaak moeilijker dan het examen. Je humeur is nu zeker veel beter. Slaap goed!',
        en: 'Answer from Sanne, Wednesday, 17.05: Sixteen out of twenty? Wait a moment. Here in the Netherlands you get a mark from 1 to 10, so here you have an eight. That is a very good mark. Congratulations! And remember this for your next exam: waiting for a mark is often harder than the exam. Your mood is surely much better now. Sleep well!',
      },
    ],
    glossary: [
      { nl: 'Forum', en: 'forum, a website where people ask and answer questions (het forum)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['vragen en antwoorden op een forum', 'een brief van een docent', 'een stuk in de krant'], answer: 'vragen en antwoorden op een forum' },
      { paragraph: 0, nl: 'Wat wil Lotte?', choices: ['weten wat haar cijfer is', 'weten wat helpt tegen stress', 'in augustus een examen doen'], answer: 'weten wat helpt tegen stress' },
      { paragraph: 0, nl: 'Wat moet Lotte doen als zij niet slaagt?', answer: 'Zij moet het examen in augustus nog een keer doen.', accept: ['Het examen in augustus nog een keer doen.', 'Het examen nog een keer doen.', 'Zij moet het examen nog een keer doen.', 'Zij moet het in augustus nog een keer doen.', 'Dan moet zij het examen in augustus nog een keer doen.', 'Dan moet zij het examen nog een keer doen.', 'Dan moet zij het in augustus nog een keer doen.', 'Het in augustus nog een keer doen.', 'Lotte moet het examen in augustus nog een keer doen.'] },
      { paragraph: 1, nl: 'Waarom schaamt Lotte zich?', answer: 'Omdat zij tegen Bram heeft geschreeuwd.', accept: ['Omdat zij tegen Bram geschreeuwd heeft.', 'Omdat zij tegen haar vriend heeft geschreeuwd.', 'Omdat zij tegen haar vriend geschreeuwd heeft.', 'Omdat zij tegen hem heeft geschreeuwd.', 'Omdat zij tegen hem geschreeuwd heeft.', 'Omdat zij heeft geschreeuwd.', 'Omdat zij geschreeuwd heeft.', 'Zij heeft tegen Bram geschreeuwd.', 'Zij heeft tegen haar vriend geschreeuwd.', 'Zij heeft tegen hem geschreeuwd.', 'Want zij heeft tegen Bram geschreeuwd.', 'Want zij heeft tegen haar vriend geschreeuwd.'] },
      { paragraph: 2, nl: 'Welk cijfer kreeg Sanne vorig jaar?', answer: 'Zij kreeg een zeven.', accept: ['Een zeven.', 'Een 7.', 'Sanne kreeg een zeven.', 'Zij kreeg een 7.', 'Zij had een zeven.', 'Sanne had een zeven.', 'Vorig jaar kreeg zij een zeven.', 'Vorig jaar kreeg Sanne een zeven.'] },
      { paragraph: 2, nl: 'Wat zou Sanne doen, als zij Lotte was?', answer: 'Zij zou een lange wandeling maken of gaan zwemmen.', accept: ['Een lange wandeling maken of gaan zwemmen.', 'Zij zou een wandeling maken of gaan zwemmen.', 'Een wandeling maken of gaan zwemmen.', 'Sanne zou een lange wandeling maken of gaan zwemmen.', 'Als zij Lotte was, zou zij een lange wandeling maken of gaan zwemmen.', 'Als Sanne Lotte was, zou zij een lange wandeling maken of gaan zwemmen.', 'Zij zou een lange wandeling maken.', 'Een lange wandeling maken.', 'Zij zou gaan zwemmen.', 'Zij zou een lange wandeling maken of zwemmen.', 'Een lange wandeling maken of zwemmen.', 'Wandelen of zwemmen.'] },
      { paragraph: 3, nl: 'Wat vindt Wouter?', choices: ['Stress is altijd slecht.', 'Een beetje stress kan helpen.', 'Lotte moet zich schamen.'], answer: 'Een beetje stress kan helpen.' },
      { paragraph: 3, nl: 'Wouter heeft een examen twee keer gedaan.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 3, nl: 'Waarom helpt de stress Lotte nu niet meer?', answer: 'Omdat zij aan het cijfer niets meer kan veranderen.', accept: ['Omdat zij niets meer aan het cijfer kan veranderen.', 'Omdat zij niets meer kan veranderen.', 'Omdat het examen klaar is.', 'Omdat haar examen klaar is.', 'Omdat het examen nu klaar is.', 'Omdat haar examen nu klaar is.', 'Omdat het examen klaar is en zij niets meer kan veranderen.', 'Zij kan aan het cijfer niets meer veranderen.', 'Zij kan niets meer aan het cijfer veranderen.', 'Zij kan niets meer veranderen.', 'Het examen is klaar.', 'Haar examen is klaar.', 'Want zij kan aan het cijfer niets meer veranderen.'] },
      { paragraph: 4, nl: 'Waarom keek Bram een beetje stil?', answer: 'Omdat zijn eigen examen niet zo goed was.', accept: ['Omdat zijn examen niet zo goed was.', 'Omdat zijn eigen examen van vorige maand niet zo goed was.', 'Omdat zijn examen van vorige maand niet zo goed was.', 'Zijn eigen examen was niet zo goed.', 'Zijn examen was niet zo goed.', 'Want zijn eigen examen was niet zo goed.', 'Want zijn examen was niet zo goed.', 'Omdat hij jaloers was.', 'Hij was jaloers.', 'Omdat hij een beetje jaloers was.', 'Zijn eigen examen van vorige maand was niet zo goed.'] },
      { paragraph: 4, nl: 'Lotte schrijft: “Ik ben zo opgelucht.” Hoe is zij nu?', choices: ['bang voor het cijfer', 'boos op Bram', 'blij: haar angst is weg'], answer: 'blij: haar angst is weg' },
      { paragraph: 5, nl: 'Welk cijfer zou Lotte in Nederland hebben?', answer: 'Zij zou een acht hebben.', accept: ['Een acht.', 'Een 8.', 'Lotte zou een acht hebben.', 'Zij zou een 8 hebben.', 'In Nederland zou zij een acht hebben.', 'In Nederland zou Lotte een acht hebben.', 'Zij heeft een acht.', 'Lotte heeft een acht.', 'Zij zou in Nederland een acht hebben.', 'Lotte zou in Nederland een acht hebben.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de emotie van iemand die heel bang is?', answer: 'de angst', accept: ['angst'] },
        { nl: 'Hoe heet de emotie van iemand die heel boos is?', answer: 'de woede', accept: ['woede'] },
        { nl: 'Wat heb je nodig als je lang moet wachten en kalm wil blijven?', answer: 'het geduld', accept: ['geduld'] },
        { nl: 'Hoe heet het water dat uit je oog komt als je verdriet hebt?', answer: 'de traan', accept: ['traan', 'een traan', 'de tranen', 'tranen'] },
        { nl: 'Welke emotie heb je als een ander iets heeft wat jij ook wil hebben?', answer: 'de jaloezie', accept: ['jaloezie'] },
        { nl: 'Bram lacht en zingt de hele dag: hij is in een goed …', answer: 'het humeur', accept: ['humeur', 'een goed humeur', 'in een goed humeur'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks: an unreal condition with als and zou, a wish with maar, an order, a comparison with dan, an adjective before its noun, and zich schamen with another person. Keep the meaning.',
      items: [
        { nl: 'Ik ben niet kalm. Ik slaap slecht.', task: 'Zeg het anders: Als ik … was, zou ik …', answer: 'Als ik kalm was, zou ik goed slapen.', accept: ['Als ik kalm was, zou ik beter slapen.', 'Als ik kalm was, zou ik niet slecht slapen.', 'Als ik kalmer was, zou ik beter slapen.', 'Als ik kalmer was, zou ik goed slapen.'] },
        { nl: 'Ik heb zo veel angst voor het examen.', task: 'Zeg het als wens, met maar', answer: 'Had ik maar niet zo veel angst voor het examen!', accept: ['Had ik maar minder angst voor het examen!', 'Had ik maar geen angst voor het examen!'] },
        { nl: 'Je moet je vriendin troosten.', task: 'Zeg het korter, als bevel', answer: 'Troost je vriendin!', accept: ['Troost jouw vriendin!'] },
        { nl: 'Bram heeft veel geduld. Lotte heeft weinig geduld.', task: 'Zeg het in één zin, met meer … dan', answer: 'Bram heeft meer geduld dan Lotte.', accept: ['Bram heeft veel meer geduld dan Lotte.'] },
        { nl: 'De student is gestrest. Hij wacht op zijn cijfer.', task: 'Zeg het in één zin: De gestreste …', answer: 'De gestreste student wacht op zijn cijfer.', accept: ['De gestreste student wacht op het cijfer.'] },
        { nl: 'Ik schaam mij voor mijn slechte cijfer.', task: 'Zeg het met hij', answer: 'Hij schaamt zich voor zijn slechte cijfer.', accept: ['Hij schaamt zich voor het slechte cijfer.'] },
      ],
    },
  ],
};
