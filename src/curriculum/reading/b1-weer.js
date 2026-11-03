// Lesson 86 · B1 · b1-weer — Een jaar met de weerman
// Reading part: the weather page of a Dutch newspaper, which Bram reads online before a winter week. Dutch setting.
export default {
  reading: {
    type: 'reading', title: 'Het weer deze week',
    instruction: 'Bram does not only watch the weatherman: in January he also reads the weather page of a newspaper from Nederland online. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English and glosses open once its questions are answered. Watch the days, the degrees and the dates.',
    paragraphs: [
      {
        nl: 'Het weer, donderdag 23 januari. Vandaag is het koud in Nederland. ’s Ochtends ligt er ijzel op de straten en op de fietspaden, zeker ver van de zee. De temperatuur ligt bij het begin van de dag twee graden onder het vriespunt. In de loop van de ochtend komt er motregen, en het is mistig: in de mist zie je de auto voor je niet meer. ’s Middags is het drie graden, met een ijzige wind. De zon zie je vandaag niet.',
        en: 'The weather, Thursday 23 January. Today it is cold in the Netherlands. In the morning there is black ice on the streets and on the cycle paths, certainly far from the sea. At the start of the day the temperature is two degrees below freezing. In the course of the morning drizzle comes, and it is foggy: in the fog you no longer see the car in front of you. In the afternoon it is three degrees, with an icy wind. You will not see the sun today.',
      },
      {
        nl: 'Morgen en het weekend. Vrijdag is het droog en bewolkt, met een beetje zonneschijn aan de kust. ’s Middags is het vier graden, ’s nachts vriest het weer. Zaterdag komt de dooi: de temperatuur gaat naar zeven graden, en de sneeuw in het midden van het land smelt. Maar met de dooi komt ook de regen: zaterdag na de middag is er bui na bui, en zondag is het de hele dag nat. Het weekend is geen weekend voor een wandeling aan zee.',
        en: 'Tomorrow and the weekend. Friday is dry and cloudy, with a little sunshine on the coast. In the afternoon it is four degrees, at night it freezes again. On Saturday the thaw comes: the temperature goes up to seven degrees, and the snow in the middle of the country melts. But with the thaw comes the rain too: on Saturday afternoon there is shower after shower, and on Sunday it is wet all day. The weekend is no weekend for a walk by the sea.',
      },
      {
        nl: 'De week na het weekend. Van maandag is het weer stormachtig. Aan de kust staat er windkracht acht, en dan blijf je beter van de pier en de dijk weg. Ver van de zee is de wind minder sterk, maar fietsen is niet leuk. Dinsdag en woensdag zijn vochtig en grijs, met motregen in de ochtend. Donderdag is het beter: de wind gaat liggen, en er komt een beetje zon. Het blijft wel koud: niet meer dan vijf graden.',
        en: 'The week after the weekend. From Monday the weather is stormy. On the coast there is wind force eight, and then you had better stay away from the pier and the sea wall. Far from the sea the wind is less strong, but cycling is no fun. Tuesday and Wednesday are damp and grey, with drizzle in the morning. Thursday is better: the wind dies down, and a little sun comes. It does stay cold, though: no more than five degrees.',
      },
      {
        nl: 'De weerman legt uit: ijzel. Veel mensen vragen ons wat ijzel is. Ijzel komt als het regent en de straat kouder is dan het vriespunt. De druppels zijn nog water als zij uit de wolken komen, maar op de straat zijn zij in een minuut ijs. Zo ligt er in een half uur dun ijs op de straat, en dat zie je niet goed. Zo is ijzel slechter dan sneeuw: bij sneeuw zie je het wit, bij ijzel zie je het niet. Moet je vandaag met de auto? Rijd langzaam, en neem de trein als dat kan. Ga je met de fiets? Blijf op het fietspad, en rijd niet snel op de hoek van de straat.',
        en: 'The weatherman explains: black ice. Many people ask us what black ice is. Black ice comes when it rains and the street is colder than freezing point. The drops are still water when they come out of the clouds, but on the street they are ice within a minute. So in half an hour there is thin ice on the street, and you cannot see it well. That is why black ice is worse than snow: with snow you see the white, with black ice you do not see it. Do you have to take the car today? Drive slowly, and take the train if you can. Are you going by bike? Stay on the cycle path, and do not ride fast at the corner of the street.',
      },
      {
        nl: 'Vraag van de week. Wanneer begint de zomertijd? De zomertijd begint in Nederland en in België op de laatste zondag van maart, om twee uur ’s nachts: het is dan niet twee uur, maar drie uur. De wintertijd begint op de laatste zondag van oktober. Dit jaar is dat 30 maart en 26 oktober. Je slaapt in maart een uur minder, maar van dan zijn de avonden langer licht.',
        en: 'Question of the week. When does summer time begin? Summer time begins in the Netherlands and in Belgium on the last Sunday of March, at two o’clock at night: it is then not two o’clock, but three. Winter time begins on the last Sunday of October. This year that is 30 March and 26 October. In March you sleep an hour less, but from then on the evenings are light for longer.',
      },
      {
        nl: 'Het weer van vorig jaar. Vorig jaar was warm en nat. In juli was er een hittegolf van negen dagen, met 36 graden op de warmste dag. In augustus kwam er een wolkbreuk: op één avond kwam er in het midden van het land meer regen dan in de maanden mei en juni samen, en veel kelders stonden onder water. De winter was zacht: er hingen maar weinig ijspegels aan de daken, en kinderen hebben maar twee dagen op het ijs kunnen schaatsen. Sneeuwvlokken? Die zagen wij vorig jaar in het hele land maar één keer.',
        en: 'Last year’s weather. Last year was warm and wet. In July there was a heatwave of nine days, with 36 degrees on the warmest day. In August there was a cloudburst: in one evening more rain came down in the middle of the country than in the months of May and June together, and many cellars were under water. The winter was mild: only a few icicles hung from the roofs, and children could skate on the ice for only two days. Snowflakes? We saw those only once in the whole country last year.',
      },
    ],
    glossary: [
      { nl: 'temperatuur', en: 'temperature (de temperatuur)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['het weerbericht in een krant', 'een brief van de weerman', 'een bericht van Bram'], answer: 'het weerbericht in een krant' },
      { paragraph: 0, nl: 'Hoe koud is het bij het begin van de dag?', answer: 'Twee graden onder het vriespunt.', accept: ['Twee graden onder nul.', '2 graden onder het vriespunt.', 'Het is twee graden onder het vriespunt.', 'De temperatuur ligt twee graden onder het vriespunt.'] },
      { paragraph: 1, nl: 'Wanneer komt de dooi?', answer: 'Zaterdag.', accept: ['Op zaterdag.', 'Zaterdag komt de dooi.', 'De dooi komt zaterdag.', 'De dooi komt op zaterdag.'] },
      { paragraph: 1, nl: 'Zondag is een goede dag voor een wandeling aan zee.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Waar blijf je maandag beter weg?', answer: 'Van de pier en de dijk.', accept: ['Van de pier en de dijk aan de kust.', 'Je blijft beter van de pier en de dijk weg.', 'Van de pier.', 'Van de dijk.', 'Van de pier en van de dijk.', 'Van de kust.'] },
      { paragraph: 2, nl: '“De wind gaat liggen.” Wat staat hier?', choices: ['De wind is sterker.', 'Er is minder wind.', 'De wind komt van de zee.'], answer: 'Er is minder wind.' },
      { paragraph: 3, nl: 'Wanneer komt er ijzel?', answer: 'Als het regent en de straat kouder is dan het vriespunt.', accept: ['Als het regent en de straat kouder is dan het vriespunt.', 'Als het regent en de straat onder het vriespunt is.', 'Als het regent op een straat die kouder is dan het vriespunt.', 'Als de straat kouder is dan het vriespunt en het regent.', 'Als het regent en de straat koud is.'] },
      { paragraph: 3, nl: 'Waarom is ijzel slechter dan sneeuw?', choices: ['omdat ijzel kouder is', 'omdat je ijzel niet goed ziet', 'omdat ijzel langer blijft'], answer: 'omdat je ijzel niet goed ziet' },
      { paragraph: 4, nl: 'Wanneer begint de zomertijd dit jaar?', answer: 'Op 30 maart.', accept: ['30 maart.', 'Op dertig maart.', 'Dertig maart.', 'De zomertijd begint op 30 maart.', 'Op 30 maart om twee uur ’s nachts.', 'Op de laatste zondag van maart.'] },
      { paragraph: 4, nl: 'In maart slaap je een uur meer.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 5, nl: 'Hoe lang was de hittegolf vorig jaar?', answer: 'Negen dagen.', accept: ['9 dagen.', 'De hittegolf was negen dagen lang.', 'Negen dagen lang.', 'De hittegolf was negen dagen.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het dunne ijs op de straat dat komt als het regent en de straat kouder is dan het vriespunt?', answer: 'de ijzel', accept: ['ijzel'] },
        { nl: 'Hoe heet het als het na de vorst weer warm is en de sneeuw smelt?', answer: 'de dooi', accept: ['dooi'] },
        { nl: 'Hoe heet het als het in de zomer veel dagen heel warm is, meer dan dertig graden?', answer: 'de hittegolf', accept: ['hittegolf', 'een hittegolf'] },
        { nl: 'Hoe heet het als er op één avond heel veel regen komt, zo veel dat de kelders onder water staan?', answer: 'de wolkbreuk', accept: ['wolkbreuk', 'een wolkbreuk'] },
        { nl: 'Hoe heet nul graden: niet warmer, en water is dan ijs?', answer: 'het vriespunt', accept: ['vriespunt'] },
        { nl: 'Hoe heet regen met heel kleine druppels, die je niet heel nat maakt?', answer: 'de motregen', accept: ['motregen'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Bram kijkt naar de weerman.', task: 'Zeg het anders, met hem', answer: 'Bram kijkt naar hem.', accept: ['Hij kijkt naar hem.'] },
        { nl: 'De weerman praat over de ijzel.', task: 'Maak de vraag, met waar … over', answer: 'Waar praat de weerman over?', accept: ['Waarover praat de weerman?', 'Waar praat hij over?'] },
        { nl: 'In januari is het koud. In juli is het warm.', task: 'Zeg het in één zin, met warmer', answer: 'In juli is het warmer dan in januari.', accept: ['Het is in juli warmer dan in januari.', 'In januari is het kouder dan in juli.'] },
        { nl: 'De sneeuw smelt in maart.', task: 'Zeg het in de verleden tijd, met is', answer: 'De sneeuw is in maart gesmolten.', accept: ['In maart is de sneeuw gesmolten.'] },
        { nl: 'Lotte is bang. Er is bliksem.', task: 'Zeg het in één zin, met bang voor', answer: 'Lotte is bang voor de bliksem.', accept: ['Lotte is bang voor bliksem.', 'Zij is bang voor de bliksem.'] },
        { nl: 'Het is een avond. De avond is stormachtig.', task: 'Zeg het in één zin, met stormachtige', answer: 'Het is een stormachtige avond.' },
      ],
    },
  ],
};
