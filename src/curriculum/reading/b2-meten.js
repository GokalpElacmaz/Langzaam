// Lesson 237 · B2 · b2-meten — Meten in het labo
// Reading part: a news article with figures from a Flemish newspaper about the inspection of scales, petrol pumps and
// speed cameras, starting from Sofie's kilo of tomatoes at the market in Gent, with Bram in a school laboratory in
// Leuven as the expert on units and measurement errors (Flemish setting).
export default {
  reading: {
    type: 'reading', title: 'Klopt de weegschaal op de markt?',
    instruction: 'A Flemish newspaper writes about scales, petrol stations and speed cameras that do not measure correctly; Sofie and Bram are quoted. Read the article one paragraph at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the figures closely: several questions need a small calculation or a comparison of two numbers.',
    paragraphs: [
      {
        nl: 'Klopt de weegschaal op de markt? Sofie kocht vorige maand op de markt in Gent een kilo tomaten. Thuis legde zij de tomaten op haar eigen weegschaal: 920 gram. ‘Ik dacht eerst dat mijn weegschaal niet juist was,’ zegt zij. ‘Maar ook op de weegschaal van de buren was het 920 gram. Ik betaalde dus voor 80 gram die ik niet kreeg.’ Sofie is niet de enige. Een dienst van de overheid die weegschalen, flitspalen en tankstations controleert, heeft vorig jaar in Vlaanderen 3200 weegschalen gecontroleerd. 260 daarvan, of 8 procent, waren niet juist.',
        en: 'Are the scales at the market right? Last month Sofie bought a kilo of tomatoes at the market in Gent. At home she put the tomatoes on her own scales: 920 grams. ‘At first I thought my scales were wrong,’ she says. ‘But on the neighbours’ scales it was 920 grams too. So I paid for 80 grams that I did not get.’ Sofie is not the only one. A government service that checks scales, speed cameras and petrol stations checked 3200 scales in Flanders last year. 260 of them, or 8 per cent, were not correct.',
      },
      {
        nl: 'Elke weegschaal in een winkel of op de markt moet geijkt zijn. Bij het ijken legt men op de weegschaal een gewicht waarvan men precies weet hoe zwaar het is, bijvoorbeeld 1 kilo. Toont de weegschaal iets anders, dan wordt zij juist gezet. Een weegschaal die niet geijkt is, mag een handelaar niet gebruiken. Wie het toch doet, kan een boete krijgen.',
        en: 'Every set of scales in a shop or at the market must be calibrated. When scales are calibrated, a weight whose exact mass is known, for example 1 kilo, is put on them. If the scales show something else, they are set right. A trader may not use scales that have not been calibrated. Anyone who does so anyway can get a fine.',
      },
      {
        nl: 'Niet elke meetfout gebeurt bewust. Een weegschaal die buiten op de markt staat, in de zon, de regen en de wind, wordt na enkele jaren minder nauwkeurig. Volgens de dienst waren de meeste van de 260 weegschalen gewoon oud of vuil. Een klein verschil mag: op 1 kilo is 5 gram te veel of te weinig geen probleem. Maar bij 40 weegschalen was het verschil groter dan 50 gram per kilo. Die handelaars kregen een boete.',
        en: 'Not every measurement error is deliberate. Scales that stand outside at the market, in the sun, the rain and the wind, become less accurate after a few years. According to the service, most of the 260 scales were simply old or dirty. A small difference is allowed: on 1 kilo, 5 grams too much or too little is no problem. But with 40 scales the difference was larger than 50 grams per kilo. Those traders got a fine.',
      },
      {
        nl: 'Ook aan de tankstations wordt gemeten. Bij een controle doet men 20 liter benzine in een grote maatcilinder, die zelf heel nauwkeurig geijkt is. Men leest het volume af en kijkt of er echt 20 liter in zit. De wet zegt dat de meetfout niet groter mag zijn dan 0,5 procent: op 20 liter is dat 0,1 liter. Van de tankstations die vorig jaar gecontroleerd werden, gaf 1 op 50 te weinig benzine.',
        en: 'Measuring is done at petrol stations too. During a check, 20 litres of petrol are put into a large measuring cylinder, which has itself been calibrated very accurately. The volume is read off, and the inspectors check whether there really are 20 litres in it. The law says that the measurement error may not be larger than 0.5 per cent: on 20 litres that is 0.1 litres. Of the petrol stations that were checked last year, 1 in 50 gave too little petrol.',
      },
      {
        nl: 'En dan de flitspalen. Een flitspaal moet elk jaar geijkt worden. Is dat niet gebeurd, dan hoef je de boete niet te betalen. Bovendien trekt de politie altijd 6 kilometer per uur van je snelheid af, voor de meetfout: wie 58 rijdt waar 50 mag, krijgt een boete voor 52. Op sommige plaatsen meet men de tijd tussen twee flitspalen. Liggen ze 2 kilometer uit elkaar en rijd je die afstand in 100 seconden, dan moet je omrekenen: 2 kilometer in 100 seconden is 0,02 kilometer per seconde, en dat is 72 kilometer per uur.',
        en: 'And then the speed cameras. A speed camera must be calibrated every year. If that has not been done, you do not have to pay the fine. Moreover, the police always subtract 6 kilometres per hour from your speed, for the measurement error: someone who drives at 58 where 50 is allowed gets a fine for 52. In some places the time between two speed cameras is measured. If they are 2 kilometres apart and you cover that distance in 100 seconds, you have to convert: 2 kilometres in 100 seconds is 0.02 kilometres per second, and that is 72 kilometres per hour.',
      },
      {
        nl: 'Wat een meetfout is, leren leerlingen op school. In het laboratorium van een school in Leuven geeft Bram, een ingenieur, les aan leerlingen van zestien. ‘Lengte, massa en tijd zijn grootheden, en elke grootheid heeft een eenheid,’ zegt hij. ‘Massa meet je in kilo, tijd in seconden, kracht in newton en energie in joule. Een lamp van 60 watt gebruikt elke seconde 60 joule.’ Hij laat zien hoe nauwkeurig je kunt meten. Met een liniaal is de kleinste schaalverdeling een millimeter. Met een schuifmaat lees je 0,1 millimeter af, en met een micrometer zelfs 0,01 millimeter. Daarna meten de leerlingen het volume van een steen: zij lezen de maatcilinder af, leggen de steen erin en lezen opnieuw af. Zo kunnen zij de dichtheid van de steen berekenen.',
        en: 'Pupils learn at school what a measurement error is. In the laboratory of a school in Leuven, Bram, an engineer, teaches sixteen-year-olds. ‘Length, mass and time are quantities, and every quantity has a unit,’ he says. ‘You measure mass in kilos, time in seconds, force in newtons and energy in joules. A 60-watt lamp uses 60 joules every second.’ He shows how precisely you can measure. With a ruler the smallest scale division is a millimetre. With a vernier calliper you read off 0.1 millimetre, and with a micrometer even 0.01 millimetre. Then the pupils measure the volume of a stone: they read the measuring cylinder, put the stone in it and read it again. That way they can calculate the density of the stone.',
      },
      {
        nl: '‘Een meting zonder meetfout bestaat niet,’ zegt Bram. ‘Wie met de hand een stopwatch gebruikt, is altijd iets te laat, vaak 0,2 seconden. Daarom meten wij alles drie keer.’ Aan het einde van de les ijkt hij de weegschaal van het laboratorium met een gewicht van 1 kilo, zodat zij de volgende dag weer juist is. ‘Op de markt zou het net zo moeten gaan,’ zegt hij.',
        en: '‘A measurement without a measurement error does not exist,’ says Bram. ‘Anyone who uses a stopwatch by hand is always a little late, often 0.2 seconds. That is why we measure everything three times.’ At the end of the lesson he calibrates the laboratory scales with a 1-kilo weight, so that they are right again the next day. ‘It ought to work just like that at the market,’ he says.',
      },
      {
        nl: 'Wat kun je zelf doen? Kijk of de weegschaal op nul staat voor de handelaar er iets op legt, en lees het getal op het scherm zelf af. Leg wat je gekocht hebt thuis op je eigen weegschaal, en meld een groot verschil bij de dienst van de overheid; dat kan op internet. Sofie deed dat. Twee weken later kreeg de handelaar bezoek. Zijn weegschaal toonde 1 kilo als er maar 920 gram op lag. Hij kreeg een boete, en zijn weegschaal werd opnieuw geijkt.',
        en: 'What can you do yourself? Check that the scales are at zero before the trader puts anything on them, and read the number on the display yourself. At home, put what you have bought on your own scales, and report a big difference to the government service; you can do that online. Sofie did that. Two weeks later the trader had a visit. His scales showed 1 kilo when there were only 920 grams on them. He got a fine, and his scales were calibrated again.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een stuk uit de krant', 'een brief van de overheid', 'een verslag van een les'], answer: 'een stuk uit de krant' },
      { paragraph: 0, nl: 'Hoeveel weegschalen waren vorig jaar niet juist?', answer: '260, of 8 procent.', accept: ['260.', '260 weegschalen.', '8 procent.', '260 weegschalen waren niet juist.', '260 van de 3200 weegschalen.', '260 weegschalen, of 8 procent, waren niet juist.'] },
      { paragraph: 1, nl: 'Wat legt men bij het ijken op de weegschaal?', answer: 'Een gewicht waarvan men precies weet hoe zwaar het is.', accept: ['Een gewicht van 1 kilo.', 'Een gewicht.', 'Men legt er een gewicht op waarvan men precies weet hoe zwaar het is.', 'Een gewicht waarvan je precies weet hoe zwaar het is.', 'Een gewicht van bijvoorbeeld 1 kilo.'] },
      { paragraph: 2, nl: 'De meeste handelaars met een weegschaal die niet juist was, kregen een boete.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Krijgt de handelaar van Sofie volgens de regels een boete?', choices: ['Ja: meer dan 50 gram verschil', 'Nee: dat verschil mag', 'Nee: zijn weegschaal is oud'], answer: 'Ja: meer dan 50 gram verschil' },
      { paragraph: 3, nl: 'Hoe groot mag de meetfout op 20 liter benzine zijn?', answer: 'Niet groter dan 0,1 liter.', accept: ['0,1 liter.', 'Niet meer dan 0,1 liter.', 'Niet groter dan 0,5 procent, dus 0,1 liter.', 'De meetfout mag niet groter zijn dan 0,1 liter.', '0,5 procent: 0,1 liter.'] },
      { paragraph: 4, nl: 'Wanneer hoef je de boete van een flitspaal niet te betalen?', answer: 'Als de flitspaal niet elk jaar geijkt is.', accept: ['Als hij niet elk jaar geijkt is.', 'Als de flitspaal niet geijkt is.', 'Als de flitspaal niet elk jaar geijkt wordt.', 'Als het ijken niet gebeurd is.', 'Als de flitspaal dat jaar niet geijkt is.'] },
      { paragraph: 4, nl: 'Je rijdt 58 kilometer per uur waar 50 mag. Voor welke snelheid krijg je een boete?', answer: 'Voor 52 kilometer per uur.', accept: ['52 kilometer per uur.', '52.', 'Voor 52.', 'Ik krijg een boete voor 52 kilometer per uur.', 'Je krijgt een boete voor 52 kilometer per uur.'] },
      { paragraph: 5, nl: 'Wat is de eenheid van energie?', choices: ['de joule', 'de watt', 'de newton'], answer: 'de joule' },
      { paragraph: 6, nl: 'Waarom meten de leerlingen alles drie keer?', answer: 'Omdat een meting zonder meetfout niet bestaat.', accept: ['Een meting zonder meetfout bestaat niet.', 'Omdat elke meting een meetfout heeft.', 'Omdat wie met de hand een stopwatch gebruikt, altijd iets te laat is.', 'Omdat je met een stopwatch altijd iets te laat bent.', 'Omdat er altijd een meetfout is.'] },
      { paragraph: 6, nl: '‘Op de markt zou het net zo moeten gaan.’ Wat bedoelt Bram?', choices: ['Ook daar moet men ijken.', 'De markt is te duur.', 'Op de markt meet men beter.'], answer: 'Ook daar moet men ijken.' },
      { paragraph: 7, nl: 'Wat moet je doen voor de handelaar iets op de weegschaal legt?', answer: 'Kijken of de weegschaal op nul staat.', accept: ['Kijk of de weegschaal op nul staat.', 'Je moet kijken of de weegschaal op nul staat.', 'Kijken of hij op nul staat.', 'Kijken of zij op nul staat.', 'Je moet kijken of de weegschaal op nul staat voor de handelaar er iets op legt.'] },
      { paragraph: 7, nl: 'Wat wil de krant met dit stuk?', choices: ['laten zien wat je zelf kunt doen', 'reclame maken voor weegschalen', 'handelaars op de markt helpen'], answer: 'laten zien wat je zelf kunt doen' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each definition and type the term it defines, with de or het.',
      items: [
        { nl: 'Hoe heet het apparaat waarmee je met de hand de tijd meet, bijvoorbeeld bij een wedstrijd?', answer: 'de stopwatch', accept: ['stopwatch', 'een stopwatch'] },
        { nl: 'Hoe heet de kleine fout die er bij elke meting is?', answer: 'de meetfout', accept: ['meetfout', 'een meetfout'] },
        { nl: 'Hoe heet de eenheid waarin je kracht meet?', answer: 'de newton', accept: ['newton', 'een newton'] },
        { nl: 'Waarmee meet je in het laboratorium het volume van water of van een steen?', answer: 'de maatcilinder', accept: ['maatcilinder', 'een maatcilinder', 'met een maatcilinder', 'met de maatcilinder'] },
        { nl: 'Hoe heet de massa van iets, gedeeld door het volume?', answer: 'de dichtheid', accept: ['dichtheid'] },
        { nl: 'Op een liniaal is dat meestal een millimeter. Hoe heet het?', answer: 'de schaalverdeling', accept: ['schaalverdeling', 'een schaalverdeling', 'de kleinste schaalverdeling'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'De dienst controleert de weegschalen op de markt.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De weegschalen op de markt worden door de dienst gecontroleerd.', accept: ['De weegschalen op de markt worden gecontroleerd door de dienst.'] },
        { nl: 'Bram heeft de weegschaal van het laboratorium geijkt.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De weegschaal van het laboratorium is door Bram geijkt.', accept: ['De weegschaal van het laboratorium is geijkt door Bram.'] },
        { nl: 'Men legt er een gewicht op. Men weet precies hoe zwaar het is.', task: 'Zeg het in één zin, met waarvan', answer: 'Men legt er een gewicht op waarvan men precies weet hoe zwaar het is.', accept: ['Men legt er een gewicht op, waarvan men precies weet hoe zwaar het is.'] },
        { nl: 'De handelaar laat zijn weegschaal ijken. Zijn klanten krijgen weer een echte kilo.', task: 'Zeg het in één zin, met zodat', answer: 'De handelaar laat zijn weegschaal ijken, zodat zijn klanten weer een echte kilo krijgen.', accept: ['De handelaar laat zijn weegschaal ijken zodat zijn klanten weer een echte kilo krijgen.'] },
        { nl: 'De weegschaal is oud. Toch is zij nog juist.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel de weegschaal oud is, is zij nog juist.', accept: ['De weegschaal is nog juist, hoewel zij oud is.', 'Hoewel de weegschaal oud is, is ze nog juist.', 'De weegschaal is nog juist, hoewel ze oud is.'] },
        { nl: 'Meet alles drie keer.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou alles drie keer moeten meten.', accept: ['Je zou alles drie keer moeten meten, want elke meting heeft een meetfout.'] },
      ],
    },
  ],
};
