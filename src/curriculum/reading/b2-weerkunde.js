// Lesson 239 · B2 · b2-weerkunde — Het weer voorspellen
// Reading part: a news article with figures from a newspaper at the Belgian coast about a stormy weekend, in which
// Lotte, who works at the weather station, explains the highs, lows and fronts behind it (Flemish setting).
// The deliberate error: the fourth paragraph says the air pressure rose by 30 hectopascal in one day, although Lotte
// in the same paragraph speaks of a fast fall and of a low coming in from the sea.
export default {
  reading: {
    type: 'reading', title: 'Een weekend vol weer aan de kust',
    instruction: 'A newspaper at the coast reports on a stormy weekend and asks Lotte, who works at the weather station, how it happened. Choose where there are buttons; type a full sentence where there is a box. Watch the figures and the order of the fronts. One statement in the article is wrong: find it.',
    paragraphs: [
      {
        nl: 'Oostende – Rijp, mist, storm, stortbuien en sneeuw: vorig weekend kreeg de kust bijna alle soorten weer in twee dagen. Er werden windstoten tot 110 kilometer per uur gemeten, en in één uur viel er 35 millimeter regen. De brandweer moest meer dan 120 keer komen helpen. Wij vroegen aan Lotte, die op het weerstation aan de kust werkt, hoe dat kon.',
        en: 'Ostend – Hoarfrost, fog, storm, downpours and snow: last weekend the coast got almost every kind of weather in two days. Gusts of up to 110 kilometres an hour were measured, and 35 millimetres of rain fell in one hour. The fire brigade had to come out to help more than 120 times. We asked Lotte, who works at the weather station on the coast, how that could happen.',
      },
      {
        nl: 'Lotte maakt elke ochtend de voorspelling voor de radio. Het weerstation meet elke tien minuten de luchtdruk, de temperatuur, de luchtvochtigheid, de windrichting en de neerslag. “Die metingen alleen zijn niet genoeg”, zegt ze. “Ik kijk ook naar de weerkaart, naar foto’s van satellieten en naar de neerslagradar. Daarna berekent een computer met een model hoe het weer de komende dagen verandert. Maar de computer heeft niet altijd gelijk. Daarom is er nog altijd een mens nodig die de gegevens leest.”',
        en: 'Lotte makes the forecast for the radio every morning. Every ten minutes the weather station measures the air pressure, the temperature, the humidity, the wind direction and the precipitation. “Those measurements alone are not enough,” she says. “I also look at the weather map, at satellite photos and at the rain radar. Then a computer uses a model to calculate how the weather will change over the coming days. But the computer is not always right. That is why a person who reads the data is still needed.”',
      },
      {
        nl: 'Zaterdag begon het weekend nog rustig. De nacht was windstil en helder, zodat het erg koud werd. ’s Ochtends lag er rijp op het gras en op de auto’s, en boven het water hing een dikke mist. De zichtbaarheid was op sommige plaatsen minder dan vijftig meter. “Dat is typisch voor een hogedrukgebied in de winter”, legt Lotte uit. “Zonder wind en zonder wolken verliest de grond ’s nachts veel warmte.”',
        en: 'On Saturday the weekend still began quietly. The night was still and clear, so that it became very cold. In the morning there was hoarfrost on the grass and on the cars, and a thick fog hung over the water. In some places the visibility was less than fifty metres. “That is typical of a high in winter,” Lotte explains. “Without wind and without clouds the ground loses a lot of heat at night.”',
      },
      {
        nl: 'Maar het hogedrukgebied trok weg. Op de barometer van het weerstation steeg de luchtdruk in één dag met 30 hectopascal. “Zo snel daalt de luchtdruk niet vaak”, zegt Lotte. “Er kwam een groot lagedrukgebied van de zee naar ons. Op de weerkaart van vrijdag was het al te zien.”',
        en: 'But the high moved away. On the weather station’s barometer the air pressure rose by 30 hectopascals in one day. “The air pressure does not often fall that fast,” says Lotte. “A large low was coming towards us from the sea. You could already see it on Friday’s weather map.”',
      },
      {
        nl: 'Eerst kwam het warmtefront. Zaterdag rond de middag begon het licht te regenen, en de temperatuur steeg van 1 naar 8 graden. De luchtvochtigheid was bijna 100 procent. Daarna draaide de wind naar het westen. In de nacht van zaterdag op zondag kwam het koufront, met een harde westenwind die van de zee kwam. Achter dat koufront werd het opnieuw koud.',
        en: 'First came the warm front. On Saturday around midday it began to rain lightly, and the temperature rose from 1 to 8 degrees. The humidity was almost 100 per cent. Then the wind turned to the west. In the night from Saturday to Sunday the cold front came, with a strong west wind that came from the sea. Behind that cold front it became cold again.',
      },
      {
        nl: 'Het koufront bracht ook de zwaarste stortbui van het weekend. Op de neerslagradar zag Lotte hem zondag ’s ochtends vanaf de zee naar de kust komen. Tussen acht en negen uur viel er 35 millimeter regen: zoveel als normaal in twee weken. Straten en kelders liepen onder water. Door de windstoten vielen er takken op de sporen van de kusttram, zodat de tram de hele ochtend niet reed. In 2.000 huizen was er twee uur stroomuitval. Gelukkig was er niemand gewond.',
        en: 'The cold front also brought the heaviest downpour of the weekend. On the rain radar Lotte saw it coming from the sea towards the coast on Sunday morning. Between eight and nine o’clock 35 millimetres of rain fell: as much as normally falls in two weeks. Streets and cellars were flooded. Because of the gusts, branches fell onto the tracks of the coastal tram, so that the tram did not run all morning. In 2,000 houses there was a power cut of two hours. Fortunately nobody was injured.',
      },
      {
        nl: 'Op de heuvels in Wallonië viel de neerslag als sneeuw. Daar werd tot 15 centimeter sneeuwval gemeten. Sommige snelwegen werden afgesloten, en er stonden lange files. Kinderen maakten sneeuwpoppen, maar voor wie met de auto moest rijden, was het een moeilijke dag: door de sneeuw en de ijzel waren de straten glad. Ook in Duitsland en Frankrijk was er veel sneeuw.',
        en: 'On the hills in Wallonia the precipitation fell as snow. Up to 15 centimetres of snowfall was measured there. Some motorways were closed, and there were long traffic jams. Children made snowmen, but for anyone who had to drive, it was a difficult day: because of the snow and the black ice the streets were slippery. In Germany and France there was also a lot of snow.',
      },
      {
        nl: 'Was de voorspelling dan fout? Sommige lezers vinden dat de waarschuwing te laat kwam. Lotte is het daar niet mee eens. “Wij hebben donderdag al gewaarschuwd voor storm en zware buien. Het probleem is dat veel mensen alleen naar het weer van vandaag kijken. Natuurlijk is een voorspelling nooit helemaal zeker. Wij weten waar een koufront naartoe gaat, maar niet altijd precies wanneer het aankomt, of waar de zwaarste stortbui valt. Hoe verder in de toekomst, hoe minder zeker de voorspelling.”',
        en: 'So was the forecast wrong? Some readers think the warning came too late. Lotte does not agree. “We already warned of storm and heavy showers on Thursday. The problem is that many people only look at today’s weather. Of course a forecast is never completely certain. We know where a cold front is going, but not always exactly when it will arrive, or where the heaviest downpour will fall. The further into the future, the less certain the forecast.”',
      },
      {
        nl: 'Voor de komende dagen ziet het er rustiger uit. Een nieuw hogedrukgebied brengt droog weer, met soms opklaringen. De nachten worden wel koud, met vorst en kans op ijzel. Volgens het model komt er pas volgende week weer een westenwind, met regen en een hogere temperatuur. Lotte heeft nog een tip voor wie met de fiets naar het werk gaat: “Kijk ’s ochtends eerst naar de neerslagradar. En neem een regenjas mee: aan de kust weet je het nooit.”',
        en: 'For the coming days things look calmer. A new high brings dry weather, with bright spells now and then. The nights will be cold, though, with frost and a chance of black ice. According to the model, a west wind will only come back next week, with rain and a higher temperature. Lotte has one more tip for anyone who cycles to work: “Look at the rain radar first thing in the morning. And take a raincoat: on the coast you never know.”',
      },
    ],
    glossary: [
      { nl: 'hectopascal', en: 'hectopascal (de hectopascal, hPa), the unit of air pressure' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een artikel in de krant', 'een brief van de gemeente', 'een verslag van een proef'], answer: 'een artikel in de krant' },
      { paragraph: 0, nl: 'Hoe sterk waren de windstoten?', answer: 'Tot 110 kilometer per uur.', accept: ['110 kilometer per uur.', 'De windstoten waren tot 110 kilometer per uur.', 'Er werden windstoten tot 110 kilometer per uur gemeten.', 'Er waren windstoten tot 110 kilometer per uur.'] },
      { paragraph: 1, nl: 'Waarom is er nog altijd een mens nodig die de gegevens leest?', answer: 'Omdat de computer niet altijd gelijk heeft.', accept: ['De computer heeft niet altijd gelijk.', 'Omdat een computer niet altijd gelijk heeft.', 'Een computer heeft niet altijd gelijk.', 'Omdat de computer niet altijd juist is.'] },
      { paragraph: 2, nl: 'Waarom lag er zaterdag ’s ochtends rijp op het gras?', answer: 'Omdat de nacht windstil en helder was, zodat het erg koud werd.', accept: ['Omdat de nacht windstil en helder was.', 'De nacht was windstil en helder.', 'Omdat het ’s nachts windstil en helder was.', 'Omdat het ’s nachts erg koud werd.', 'Omdat de grond ’s nachts veel warmte verloor.', 'De nacht was windstil en helder, zodat het erg koud werd.'] },
      { paragraph: 2, nl: 'De zichtbaarheid was overal minder dan vijftig meter.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'In deze alinea staat een fout. Wat klopt er niet?', answer: 'Er staat dat de luchtdruk steeg, maar hij daalde.', accept: ['De luchtdruk steeg niet, maar daalde.', 'De luchtdruk daalde, en steeg niet.', 'De luchtdruk daalde.', 'Er staat dat de luchtdruk steeg.', 'Dat de luchtdruk steeg: hij daalde.', 'De luchtdruk steeg niet met 30 hectopascal, maar daalde met 30 hectopascal.', 'Bij een lagedrukgebied daalt de luchtdruk, hij stijgt niet.'] },
      { paragraph: 4, nl: 'Hoe veranderde de temperatuur door het warmtefront?', answer: 'Zij steeg van 1 naar 8 graden.', accept: ['De temperatuur steeg van 1 naar 8 graden.', 'Ze steeg van 1 naar 8 graden.', 'Van 1 naar 8 graden.', 'Het werd warmer: van 1 naar 8 graden.', 'Hij steeg van 1 naar 8 graden.'] },
      { paragraph: 5, nl: 'Waarom reed de kusttram zondag ’s ochtends niet?', answer: 'Omdat er door de windstoten takken op de sporen vielen.', accept: ['Omdat er takken op de sporen vielen.', 'Door de windstoten vielen er takken op de sporen.', 'Er vielen takken op de sporen.', 'Door takken op de sporen.', 'Omdat er takken op de sporen lagen.', 'Er lagen takken op de sporen.'] },
      { paragraph: 6, nl: 'In Duitsland werden ook snelwegen afgesloten.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
      { paragraph: 6, nl: 'Hoeveel sneeuw viel er op de heuvels in Wallonië?', answer: 'Tot 15 centimeter.', accept: ['15 centimeter.', 'Er viel tot 15 centimeter sneeuw.', 'Daar werd tot 15 centimeter sneeuwval gemeten.', 'Er werd tot 15 centimeter sneeuwval gemeten.', 'Tot 15 centimeter sneeuw.'] },
      { paragraph: 7, nl: 'Wat denkt Lotte over de waarschuwing?', choices: ['Die kwam niet te laat.', 'Die kwam te laat.', 'Die was niet nodig.'], answer: 'Die kwam niet te laat.' },
      { paragraph: 7, nl: '“Lotte is het daar niet mee eens.” Dat wil zeggen:', choices: ['Lotte denkt er anders over.', 'Lotte weet het niet.', 'Lotte is er blij mee.'], answer: 'Lotte denkt er anders over.' },
      { paragraph: 7, nl: 'Wat weet Lotte niet altijd precies over een koufront?', answer: 'Wanneer het aankomt, en waar de zwaarste stortbui valt.', accept: ['Wanneer het aankomt.', 'Wanneer het aankomt, of waar de zwaarste stortbui valt.', 'Wanneer een koufront aankomt.', 'Wanneer het aankomt en waar de zwaarste stortbui valt.', 'Zij weet niet altijd precies wanneer het aankomt.', 'Ze weet niet altijd precies wanneer het aankomt.'] },
      { paragraph: 8, nl: 'Voor wie is de tip van Lotte?', choices: ['voor wie met de fiets gaat', 'voor wie met de auto gaat', 'voor wie thuis werkt'], answer: 'voor wie met de fiets gaat' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het apparaat waarop je ziet of de luchtdruk stijgt of daalt?', answer: 'de barometer', accept: ['barometer', 'een barometer'] },
        { nl: 'Hoe heet een groot gebied met een lage luchtdruk, dat vaak wolken en regen brengt?', answer: 'het lagedrukgebied', accept: ['lagedrukgebied', 'een lagedrukgebied'] },
        { nl: 'Hoe heet het witte ijs dat na een koude, windstille nacht op het gras en op de auto’s ligt?', answer: 'de rijp', accept: ['rijp'] },
        { nl: 'Hoe heet het woord voor hoe ver je kunt kijken? In de mist is die slecht.', answer: 'de zichtbaarheid', accept: ['zichtbaarheid'] },
        { nl: 'Hoe heet de wind die maar enkele seconden duurt, maar plotseling heel hard is?', answer: 'de windstoot', accept: ['windstoot', 'een windstoot'] },
        { nl: 'Hoe heet het moment waarop de zon na de regen even door de wolken komt?', answer: 'de opklaring', accept: ['opklaring', 'een opklaring'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Het weerstation meet de windrichting elke tien minuten.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De windrichting wordt elke tien minuten door het weerstation gemeten.', accept: ['De windrichting wordt door het weerstation elke tien minuten gemeten.', 'De windrichting wordt elke tien minuten gemeten door het weerstation.'] },
        { nl: 'De brandweer sloot de snelwegen af.', task: 'Zeg het in de lijdende vorm, in de verleden tijd, met door', answer: 'De snelwegen werden door de brandweer afgesloten.', accept: ['De snelwegen werden afgesloten door de brandweer.'] },
        { nl: 'De voorspelling was juist. Toch vonden sommige lezers de waarschuwing te laat.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel de voorspelling juist was, vonden sommige lezers de waarschuwing te laat.', accept: ['Sommige lezers vonden de waarschuwing te laat, hoewel de voorspelling juist was.'] },
        { nl: 'Dat is de barometer. Lotte kijkt elke ochtend naar de barometer.', task: 'Zeg het in één zin, met waar … naar', answer: 'Dat is de barometer waar Lotte elke ochtend naar kijkt.', accept: ['Dat is de barometer waarnaar Lotte elke ochtend kijkt.'] },
        { nl: 'de metingen die door het weerstation verzameld zijn', task: 'Zet het voltooid deelwoord voor het woord metingen', answer: 'de door het weerstation verzamelde metingen' },
        { nl: 'Neem een regenjas mee.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou een regenjas moeten meenemen.', accept: ['Je zou een regenjas mee moeten nemen.'] },
      ],
    },
  ],
};
