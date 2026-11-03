// Lesson 162 · B2 · b2-stroom — De energiefactuur
// Reading part: Sofie and Jonas's yearly energy bill with its explanation page (Flemish setting, Gent).
export default {
  reading: {
    type: 'reading', title: 'Uw energiefactuur',
    instruction: 'Sofie and Jonas receive the yearly bill for electricity and gas from their supplier, with the explanation pages that come with it. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English opens once its questions are answered. Follow the figures: they add up.',
    paragraphs: [
      {
        nl: 'Energiefactuur voor het jaar van 1 maart vorig jaar tot 28 februari dit jaar. Klant: Sofie en Jonas, Gent. Nummer van de klant: 48 21 77. Dit is uw factuur voor stroom en gas voor één jaar. Elke maand heeft u al een voorschot betaald; op deze factuur ziet u hoeveel u echt verbruikt heeft, en wat u nog moet betalen. Nog te betalen: 602 euro, voor 15 april, op onze rekening, met uw nummer als bericht. Verder in deze factuur leggen wij uit hoe wij dat bedrag berekend hebben. Op het einde leest u waarom uw factuur hoger is dan vorig jaar, en wat u kan doen om volgend jaar minder te betalen.',
        en: 'Energy bill for the year from 1 March last year to 28 February this year. Customer: Sofie and Jonas, Ghent. Customer number: 48 21 77. This is your bill for electricity and gas for one year. Every month you have already paid an advance; on this bill you see how much you really used, and what you still have to pay. Still to pay: 602 euros, before 15 April, into our account, with your number as the message. Further on in this bill we explain how we calculated that amount. At the end you read why your bill is higher than last year, and what you can do to pay less next year.',
      },
      {
        nl: 'Stroom. De meter op 1 maart vorig jaar: 41.250. De meter op 28 februari dit jaar: 44.650. Verbruik: 3.400 kilowattuur. Prijs: 0,24 euro per kilowattuur, dat is 816 euro. Kosten voor het stroomnet: 290 euro. Belastingen: 110 euro. Stroom samen: 1.216 euro. Uw verbruik van stroom is bijna even hoog als vorig jaar; de prijs per kilowattuur is een beetje gedaald. Dat komt omdat er in België steeds meer stroom met windenergie en met zonnepanelen wordt opgewekt, en minder met gas.',
        en: 'Electricity. The meter on 1 March last year: 41,250. The meter on 28 February this year: 44,650. Consumption: 3,400 kilowatt-hours. Price: 0.24 euros per kilowatt-hour, which is 816 euros. Costs for the power grid: 290 euros. Taxes: 110 euros. Electricity in total: 1,216 euros. Your electricity consumption is almost as high as last year; the price per kilowatt-hour has dropped a little. That is because in Belgium more and more electricity is being generated with wind power and with solar panels, and less with gas.',
      },
      {
        nl: 'Gas. De meter op 1 maart vorig jaar: 12.300. De meter op 28 februari dit jaar: 14.200. Verbruik: 1.900 kubieke meter, dat is 19.950 kilowattuur. Prijs: 0,08 euro per kilowattuur, dat is 1.596 euro. Kosten voor de leidingen van het gas: 220 euro. Belastingen: 90 euro. Gas samen: 1.906 euro. Vorig jaar verbruikte u 1.700 kubieke meter gas; dit jaar dus 200 meer.',
        en: 'Gas. The meter on 1 March last year: 12,300. The meter on 28 February this year: 14,200. Consumption: 1,900 cubic metres, which is 19,950 kilowatt-hours. Price: 0.08 euros per kilowatt-hour, which is 1,596 euros. Costs for the gas pipes: 220 euros. Taxes: 90 euros. Gas in total: 1,906 euros. Last year you used 1,700 cubic metres of gas; so this year 200 more.',
      },
      {
        nl: 'Wat u al betaald heeft en wat u nog moet betalen. Stroom en gas samen: 3.122 euro. Voorschotten die u al betaald heeft: twaalf keer 210 euro, dat is 2.520 euro. Nog te betalen: 3.122 euro, en daarvan heeft u al 2.520 euro betaald, dus 602 euro. Nieuw voorschot, te beginnen in april: 260 euro per maand. Wij hebben dat bedrag berekend op uw verbruik van dit jaar en op de prijzen van vandaag, zodat u volgend jaar op het einde niet weer zo veel moet betalen. Vindt u het nieuwe voorschot te hoog of te laag? Op onze website kan u het veranderen.',
        en: 'What you have already paid and what you still have to pay. Electricity and gas together: 3,122 euros. Advances you have already paid: twelve times 210 euros, which is 2,520 euros. Still to pay: 3,122 euros, of which you have already paid 2,520 euros, so 602 euros. New advance, starting in April: 260 euros a month. We calculated that amount on your consumption of this year and on today’s prices, so that next year you do not have to pay so much again at the end. Do you find the new advance too high or too low? You can change it on our website.',
      },
      {
        nl: 'Hoe leest u deze factuur? Elke maand betaalt u een voorschot: een bedrag dat wij berekenen op het verbruik van het jaar ervoor. Eén keer per jaar kijken wij naar de meter. Heeft u een nieuwe meter, dan stuurt de meter de cijfers naar ons. Heeft u nog een oude meter, dan typt u de cijfers van de meter in op onze website, en als u dat niet doet, berekenen wij uw verbruik op het jaar ervoor. Wat u echt verbruikt heeft, en wat u daarvan al betaald heeft, staat op deze factuur. Heeft u meer betaald dan u verbruikt heeft, dan storten wij dat geld binnen twee weken op uw rekening terug.',
        en: 'How do you read this bill? Every month you pay an advance: an amount we calculate on the consumption of the year before. Once a year we look at the meter. If you have a new meter, the meter sends the figures to us. If you still have an old meter, you type the meter’s figures in on our website, and if you do not do that, we calculate your consumption on the year before. What you really used, and what you have already paid of it, is on this bill. If you have paid more than you used, we transfer that money back to your account within two weeks.',
      },
      {
        nl: 'Waarom is uw factuur hoger dan vorig jaar? Vorig jaar betaalde u voor stroom en gas samen 2.650 euro, dit jaar 3.122 euro. Waarom? De eerste reden is de winter: in januari was het bijna elke dag onder nul, en een oud huis dat niet goed geïsoleerd is, verbruikt dan veel gas. De tweede reden is de prijs: gas is in de hele wereld duurder geworden, en de prijs per kilowattuur is gestegen van 0,06 naar 0,08 euro. Hoe kouder de winter, hoe hoger de factuur: dat zag u dit jaar.',
        en: 'Why is your bill higher than last year? Last year you paid 2,650 euros for electricity and gas together, this year 3,122 euros. Why? The first reason is the winter: in January it was below zero almost every day, and an old house that is not well insulated then uses a lot of gas. The second reason is the price: gas has become more expensive all over the world, and the price per kilowatt-hour has risen from 0.06 to 0.08 euros. The colder the winter, the higher the bill: you saw that this year.',
      },
      {
        nl: 'Wat kan u doen? Isoleren is de beste besparing: een goed geïsoleerd dak bespaart tot een derde van het gas. Een warmtepomp maakt het huis warm met stroom en niet met gas, en een zonneboiler maakt warm water met de zon. Vlaanderen geeft daar geld voor; op onze website leest u hoeveel. Zet de thermostaat één graad lager: dat bespaart elk jaar meer dan honderd euro. Heeft u een laadpaal, laad uw auto dan ’s nachts: stroom is dan goedkoper. En hoe minder u verbruikt, hoe kleiner uw volgende factuur.',
        en: 'What can you do? Insulating is the best saving: a well-insulated roof saves up to a third of the gas. A heat pump heats the house with electricity and not with gas, and a solar water heater makes hot water with the sun. Flanders gives money for that; on our website you read how much. Turn the thermostat one degree lower: that saves more than a hundred euros every year. If you have a charging point, charge your car at night: electricity is cheaper then. And the less you use, the smaller your next bill.',
      },
      {
        nl: 'Kan u het bedrag van 602 euro niet in één keer betalen? Bel onze klantendienst voor 15 april, dan betaalt u in drie keer. Heeft u een vraag over deze factuur? U kan ons van maandag tot vrijdag bellen tussen acht en zes uur, of een mail sturen; wij antwoorden binnen drie dagen. Met vriendelijke groeten, uw leverancier van stroom en gas.',
        en: 'Can you not pay the amount of 602 euros in one go? Call our customer service before 15 April, then you pay in three instalments. Do you have a question about this bill? You can call us from Monday to Friday between eight and six, or send an e-mail; we reply within three days. Kind regards, your supplier of electricity and gas.',
      },
    ],
    glossary: [
      { nl: 'kilowattuur', en: 'kilowatt-hour, the unit on an energy bill (het kilowattuur, kWh)' },
      { nl: 'voorschot (voorschotten)', en: 'advance payment: the fixed amount you pay every month before the yearly bill (het voorschot)' },
      { nl: 'kubieke', en: 'kubieke meter: cubic metre, the unit for gas (m³)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een factuur voor stroom en gas', 'een brief van de bank', 'een bericht uit de krant'], answer: 'een factuur voor stroom en gas' },
      { paragraph: 0, nl: 'Hoeveel moeten Sofie en Jonas nog betalen, en voor wanneer?', answer: '602 euro, voor 15 april.', accept: ['602 euro voor 15 april.', 'Zij moeten nog 602 euro betalen, voor 15 april.', 'Ze moeten nog 602 euro betalen, voor 15 april.', 'Nog 602 euro, voor 15 april.', '602 euro, voor vijftien april.'] },
      { paragraph: 1, nl: 'Hoeveel stroom hebben zij in een jaar verbruikt?', answer: '3.400 kilowattuur.', accept: ['3400 kilowattuur.', 'Zij hebben 3.400 kilowattuur verbruikt.', 'Ze hebben 3.400 kilowattuur verbruikt.', 'Hun verbruik is 3.400 kilowattuur.'] },
      { paragraph: 1, nl: 'Waarom is de prijs per kilowattuur een beetje gedaald?', choices: ['omdat er meer stroom met wind en zon wordt opgewekt', 'omdat de winter koud was', 'omdat zij minder stroom verbruikten'], answer: 'omdat er meer stroom met wind en zon wordt opgewekt' },
      { paragraph: 2, nl: 'Hoeveel kubieke meter gas verbruikten zij vorig jaar?', answer: '1.700 kubieke meter.', accept: ['1700 kubieke meter.', 'Vorig jaar verbruikten zij 1.700 kubieke meter.', 'Vorig jaar verbruikten ze 1.700 kubieke meter.', '1.700.', 'Zij verbruikten 1.700 kubieke meter gas.', 'Ze verbruikten 1.700 kubieke meter gas.'] },
      { paragraph: 3, nl: 'Hoeveel is het nieuwe voorschot per maand?', answer: '260 euro per maand.', accept: ['260 euro.', 'Het nieuwe voorschot is 260 euro per maand.', 'Het is 260 euro per maand.', 'Het nieuwe voorschot is 260 euro.'] },
      { paragraph: 3, nl: 'Het nieuwe voorschot kan niet veranderd worden.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 4, nl: 'Wat doet de leverancier als u met een oude meter de cijfers niet op de website typt?', answer: 'Dan berekent hij uw verbruik op het jaar ervoor.', accept: ['Hij berekent uw verbruik op het jaar ervoor.', 'Dan berekent de leverancier uw verbruik op het jaar ervoor.', 'Dan berekent hij het verbruik op het jaar ervoor.', 'Hij berekent het verbruik op het jaar ervoor.', 'Dan wordt uw verbruik berekend op het jaar ervoor.', 'Dan berekent hij mijn verbruik op het jaar ervoor.'] },
      { paragraph: 4, nl: 'Wanneer krijgt u geld terug?', choices: ['als u meer betaald heeft dan u verbruikt heeft', 'als de winter koud was', 'als u een nieuwe meter heeft'], answer: 'als u meer betaald heeft dan u verbruikt heeft' },
      { paragraph: 5, nl: 'Waarom is de factuur hoger dan vorig jaar? Geef de eerste en de tweede reden.', answer: 'De koude winter en de hogere prijs van gas.', accept: ['De winter en de prijs.', 'De koude winter en de prijs van gas.', 'De winter was koud en gas is duurder geworden.', 'De winter en de prijs van gas.', 'Het was een koude winter en de prijs van gas is gestegen.', 'De koude winter en de hoge prijs van gas.'] },
      { paragraph: 5, nl: 'Hoe kouder de winter, hoe hoger de factuur. Wat bedoelt de leverancier?', choices: ['In een koude winter verbruikt u meer gas.', 'In de winter is gas duurder.', 'De factuur komt altijd in de winter.'], answer: 'In een koude winter verbruikt u meer gas.' },
      { paragraph: 6, nl: 'Wat is volgens de leverancier de beste besparing?', answer: 'Isoleren.', accept: ['Isoleren is de beste besparing.', 'Het huis isoleren.', 'Het dak isoleren.', 'Een goed geïsoleerd dak.', 'Isolatie.'] },
      { paragraph: 6, nl: 'Wanneer laadt u uw auto het best, en waarom?', answer: '’s Nachts, want dan is stroom goedkoper.', accept: ['’s Nachts, omdat stroom dan goedkoper is.', '’s Nachts.', 'In de nacht, want dan is stroom goedkoper.', '’s Nachts, want stroom is dan goedkoper.', 'U laadt uw auto het best ’s nachts, want dan is stroom goedkoper.'] },
      { paragraph: 7, nl: 'Wat kan u doen als u de 602 euro niet in één keer kan betalen?', answer: 'De klantendienst bellen voor 15 april, dan betaalt u in drie keer.', accept: ['De klantendienst bellen.', 'De klantendienst bellen voor 15 april.', 'In drie keer betalen.', 'U belt de klantendienst voor 15 april, dan betaalt u in drie keer.', 'Bellen, dan betaalt u in drie keer.', 'U kan de klantendienst bellen en in drie keer betalen.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het apparaat dat het huis warm maakt met stroom en niet met gas?', answer: 'de warmtepomp', accept: ['warmtepomp', 'een warmtepomp'] },
        { nl: 'Hoe heet het apparaat op het dak dat warm water maakt met de zon?', answer: 'de zonneboiler', accept: ['zonneboiler', 'een zonneboiler'] },
        { nl: 'Hoe heet wat op straat of voor het huis staat, waar je een elektrische auto laadt?', answer: 'de laadpaal', accept: ['laadpaal', 'een laadpaal'] },
        { nl: 'Hoe heet het als er in de hele straat geen stroom meer is?', answer: 'de stroomuitval', accept: ['stroomuitval', 'een stroomuitval'] },
        { nl: 'Hoe heet alles wat je in een jaar aan stroom en gas gebruikt?', answer: 'het verbruik', accept: ['verbruik'] },
        { nl: 'Hoe heet wat een auto nodig heeft om te rijden: diesel of benzine?', answer: 'de brandstof', accept: ['brandstof', 'een brandstof'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'De zon maakt het water warm.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het water wordt door de zon warm gemaakt.', accept: ['Het water wordt warm gemaakt door de zon.'] },
        { nl: 'Dit is de factuur. Sofie heeft hem gisteren gekregen.', task: 'Zeg het in één zin, met die', answer: 'Dit is de factuur die Sofie gisteren gekregen heeft.', accept: ['Dit is de factuur die Sofie gisteren heeft gekregen.'] },
        { nl: 'Als het huis beter geïsoleerd is, is de factuur lager.', task: 'Zeg het anders, met hoe … hoe', answer: 'Hoe beter het huis geïsoleerd is, hoe lager de factuur.', accept: ['Hoe beter het huis geïsoleerd is, hoe lager de factuur is.'] },
        { nl: 'Jonas wil een warmtepomp. Dan hebben zij geen gas meer nodig.', task: 'Zeg het in één zin, met zodat', answer: 'Jonas wil een warmtepomp, zodat zij geen gas meer nodig hebben.', accept: ['Jonas wil een warmtepomp zodat zij geen gas meer nodig hebben.'] },
        { nl: 'Wij hebben geen warmtepomp. Daarom betalen wij veel.', task: 'Zeg het als een droom, met als … hadden, … zouden', answer: 'Als wij een warmtepomp hadden, zouden wij minder betalen.', accept: ['Als wij een warmtepomp hadden, zouden wij niet zo veel betalen.', 'Wij zouden minder betalen als wij een warmtepomp hadden.', 'Als wij een warmtepomp hadden, zouden wij niet veel betalen.'] },
        { nl: 'Stroom is duur. Toch is de factuur voor stroom lager dan vorig jaar.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel stroom duur is, is de factuur voor stroom lager dan vorig jaar.', accept: ['De factuur voor stroom is lager dan vorig jaar, hoewel stroom duur is.'] },
      ],
    },
  ],
};
