// Lesson 263 · B2 · b2-materiaal — Sterk materiaal
// Reading part: Bram's lab report on materials for the tubes of a new city bike at the company in Leuven (bending,
// torsion, fatigue, corrosion, hardness), with Sarah's comments (Flemish setting). The deliberate error: in test five
// Bram concludes that ceramics are tough because they are hard, although his own piece of ceramic broke into three
// pieces when he dropped it.
export default {
  reading: {
    type: 'reading', title: 'Verslag: welk materiaal voor de fiets?',
    instruction: 'Bram writes up the tests he did in the lab of his company in Leuven to choose a material for a new city bike, and his colleague Sarah adds her comments at the end. Read the report one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Check the science as you go: one conclusion in the report is wrong, and Bram’s own test shows it.',
    paragraphs: [
      {
        nl: 'Verslag van Bram, met opmerkingen van Sarah. Ons bedrijf in Leuven wil een nieuwe fiets voor de stad maken, die licht en sterk is en jaren goed blijft, ook aan zee. Mijn vraag: welk materiaal is het best voor de buizen van die fiets? We vergelijken aluminium, titanium, koolstofvezel en staal. Hypothese: ik denk dat koolstofvezel het best is, omdat het zo licht is.',
        en: 'Report by Bram, with comments by Sarah. Our company in Leuven wants to make a new city bike that is light and strong and stays in good condition for years, even at the seaside. My question: which material is best for the tubes of that bike? We compare aluminium, titanium, carbon fibre and steel. Hypothesis: I think carbon fibre is best, because it is so light.',
      },
      {
        nl: 'Methode. Van elk materiaal hebben we in het labo een balk van één meter lang. De balk van koolstofvezel is eigenlijk een composiet: vezels van koolstof in een kunststof. We doen vijf proeven: buigen, torsie, vermoeiing, corrosie en hardheid. Elke proef doen we drie keer, en we schrijven alle metingen in een tabel.',
        en: 'Method. In the lab we have a beam one metre long of each material. The carbon-fibre beam is really a composite: fibres of carbon in a plastic. We do five tests: bending, torsion, fatigue, corrosion and hardness. We do every test three times, and we write all the measurements in a table.',
      },
      {
        nl: 'Proef één: buigen. We leggen elke balk tussen twee tafels en hangen in het midden een gewicht. Met 20 kilo buigt de balk van aluminium 4 millimeter door. Als het gewicht weg is, komt de balk helemaal terug: dat is elasticiteit. Met 80 kilo blijft de balk ook zonder gewicht 6 millimeter doorgebogen: hij is plastisch vervormd. De balk van titanium buigt met 20 kilo 3 millimeter door en komt zelfs na 80 kilo helemaal terug. De balk van koolstofvezel buigt met 20 kilo maar 2 millimeter door, maar bij 80 kilo is hij plotseling gebarsten, zonder eerst te vervormen.',
        en: 'Test one: bending. We lay each beam between two tables and hang a weight in the middle. With 20 kilos the aluminium beam sags 4 millimetres. When the weight is gone, the beam comes all the way back: that is elasticity. With 80 kilos the beam stays bent by 6 millimetres even without the weight: it has been plastically deformed. The titanium beam sags 3 millimetres with 20 kilos and comes all the way back even after 80 kilos. The carbon-fibre beam sags only 2 millimetres with 20 kilos, but at 80 kilos it suddenly cracked, without deforming first.',
      },
      {
        nl: 'Proef twee: torsie. We draaien elke balk aan één kant, terwijl we de andere kant vasthouden, en meten hoe ver hij draait. Bij koolstofvezel hangt dat af van de richting van de vezels: als de vezels in verschillende richtingen liggen, is de balk heel sterk tegen torsie. Dat is het grote voordeel van een composiet: je kunt het materiaal sterk maken in de richting waarin de kracht komt.',
        en: 'Test two: torsion. We twist each beam at one end while we hold the other end, and measure how far it turns. With carbon fibre that depends on the direction of the fibres: if the fibres lie in different directions, the beam is very strong against torsion. That is the great advantage of a composite: you can make the material strong in the direction from which the force comes.',
      },
      {
        nl: 'Proef drie: vermoeiing. Een machine buigt elke balk een klein beetje, telkens opnieuw, honderd keer per seconde. De kracht is zo klein dat de balk elke keer helemaal terugkomt. Toch is de balk van aluminium na 2 miljoen keer gebarsten. De scheur begon heel klein, op een plaats waar we niets zagen. De balken van staal en titanium waren na 10 miljoen keer nog niet gebarsten. Daarom kan een fiets van aluminium na jaren plotseling breken.',
        en: 'Test three: fatigue. A machine bends each beam a little, again and again, a hundred times a second. The force is so small that the beam comes all the way back every time. Yet the aluminium beam cracked after 2 million times. The crack started very small, in a place where we saw nothing. The steel and titanium beams had still not cracked after 10 million times. That is why an aluminium bike can suddenly break after years.',
      },
      {
        nl: 'Proef vier: corrosie. We leggen een stuk van elk materiaal twee weken in zout water, zoals aan zee. Het staal roest: het wordt bruin. Het aluminium is een beetje wit geworden, maar het is nog sterk. Het titanium ziet er na twee weken nog uit als nieuw. Sarah toont ook een oude bel van brons, die al honderd jaar buiten hangt: brons is een legering van koper en tin, en het heeft weinig last van corrosie.',
        en: 'Test four: corrosion. We put a piece of each material in salt water for two weeks, as at the seaside. The steel rusts: it turns brown. The aluminium has turned a little white, but it is still strong. After two weeks the titanium still looks like new. Sarah also shows an old bronze bell that has been hanging outside for a hundred years: bronze is an alloy of copper and tin, and it suffers little from corrosion.',
      },
      {
        nl: 'Proef vijf: hardheid. We duwen altijd met dezelfde kracht een kleine punt in elk materiaal en meten hoe diep de punt gaat: hoe minder diep, hoe harder het materiaal. Als extra testen we ook een stuk keramiek. Aluminium is harder dan kunststof, titanium is harder dan aluminium, en staal is nog harder. Maar de keramiek is harder dan alles: de punt gaat er bijna niet in. Toen ik het stuk keramiek daarna op de grond liet vallen, brak het in drie stukken. Conclusie: omdat de keramiek zo hard is, is ze ook heel taai. Hoe harder een materiaal, hoe minder snel het breekt.',
        en: 'Test five: hardness. Always with the same force, we push a small point into each material and measure how deep the point goes: the less deep, the harder the material. As an extra we also test a piece of ceramic. Aluminium is harder than plastic, titanium is harder than aluminium, and steel is harder still. But the ceramic is harder than everything: the point hardly goes into it. When I then dropped the piece of ceramic on the floor, it broke into three pieces. Conclusion: because the ceramic is so hard, it is also very tough. The harder a material, the less quickly it breaks.',
      },
      {
        nl: 'Wat ik geleerd heb: een licht materiaal is niet altijd het beste. Koolstofvezel is licht en buigt weinig door, maar het kan barsten als je er hard op slaat, en een scheur zie je niet altijd. Aluminium is goedkoop, maar heeft last van vermoeiing. Titanium is taai en heeft geen last van corrosie, maar het is duur. Mijn advies: titanium voor de buizen, en een nieuwe legering van aluminium voor de delen die minder kracht krijgen.',
        en: 'What I have learned: a light material is not always the best. Carbon fibre is light and sags little, but it can crack if you hit it hard, and you do not always see a crack. Aluminium is cheap, but suffers from fatigue. Titanium is tough and does not suffer from corrosion, but it is expensive. My advice: titanium for the tubes, and a new aluminium alloy for the parts that take less force.',
      },
      {
        nl: 'Opmerkingen van Sarah: een goed verslag, Bram, met duidelijke metingen. Maar in proef vijf staat een fout. Je schrijft dat de keramiek heel taai is, omdat ze zo hard is. Dat is niet juist: hard is niet hetzelfde als taai. Een taai materiaal vervormt eerst voor het breekt. Je eigen proef zegt dat ook: de keramiek brak meteen in drie stukken toen je het stuk op de grond liet vallen. Keramiek is dus hard, maar bros. Voor volgende week: zoek uit hoeveel een fiets van titanium meer zou kosten dan een fiets van aluminium.',
        en: 'Comments by Sarah: a good report, Bram, with clear measurements. But there is a mistake in test five. You write that the ceramic is very tough because it is so hard. That is not correct: hard is not the same as tough. A tough material deforms first before it breaks. Your own test says so too: the ceramic broke into three pieces at once when you dropped the piece on the floor. So ceramic is hard, but brittle. For next week: find out how much more a titanium bike would cost than an aluminium one.',
      },
    ],
    glossary: [
      { nl: 'tin', en: 'tin (het tin, a soft grey metal)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een verslag van een proef', 'een stuk in de krant', 'een brief aan een klant'], answer: 'een verslag van een proef' },
      { paragraph: 0, nl: 'Waarom denkt Bram eerst dat koolstofvezel het best is?', answer: 'Omdat het zo licht is.', accept: ['Het is zo licht.', 'Omdat koolstofvezel zo licht is.', 'Omdat het licht is.', 'Hij denkt dat koolstofvezel het best is, omdat het zo licht is.', 'Omdat koolstofvezel licht is.'] },
      { paragraph: 1, nl: 'Waaruit bestaat de balk van koolstofvezel?', answer: 'Uit vezels van koolstof in een kunststof.', accept: ['Vezels van koolstof in een kunststof.', 'Het is een composiet: vezels van koolstof in een kunststof.', 'De balk bestaat uit vezels van koolstof in een kunststof.', 'Het is een composiet.'] },
      { paragraph: 2, nl: 'Wat gebeurt er met de balk van aluminium bij 80 kilo?', answer: 'Hij blijft 6 millimeter doorgebogen: hij is plastisch vervormd.', accept: ['Hij is plastisch vervormd.', 'Hij blijft 6 millimeter doorgebogen.', 'De balk blijft ook zonder gewicht 6 millimeter doorgebogen.', 'Hij komt niet meer helemaal terug.', 'Hij blijft doorgebogen.', 'De balk is plastisch vervormd.'] },
      { paragraph: 2, nl: 'De balk van titanium komt na 80 kilo helemaal terug.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
      { paragraph: 3, nl: 'Wat is het grote voordeel van een composiet?', choices: ['sterk in de richting van de kracht', 'goedkoper dan aluminium', 'zwaarder dan staal'], answer: 'sterk in de richting van de kracht' },
      { paragraph: 4, nl: 'Na hoeveel keer is de balk van aluminium gebarsten?', answer: 'Na 2 miljoen keer.', accept: ['2 miljoen keer.', 'Na twee miljoen keer.', 'De balk van aluminium is na 2 miljoen keer gebarsten.', 'Hij is na 2 miljoen keer gebarsten.'] },
      { paragraph: 4, nl: 'Waarom is vermoeiing gevaarlijk?', choices: ['Je ziet de scheur niet altijd.', 'Het gebeurt alleen aan zee.', 'Het maakt de fiets zwaar.'], answer: 'Je ziet de scheur niet altijd.' },
      { paragraph: 5, nl: 'Wat gebeurt er met het staal in zout water?', answer: 'Het roest: het wordt bruin.', accept: ['Het roest.', 'Het wordt bruin.', 'Het staal roest.', 'Het staal roest en wordt bruin.', 'Het roest en wordt bruin.'] },
      { paragraph: 6, nl: 'Wat gebeurde er toen Bram het stuk keramiek op de grond liet vallen?', answer: 'Het brak in drie stukken.', accept: ['Het stuk brak in drie stukken.', 'Het stuk keramiek brak in drie stukken.', 'Het brak.', 'Toen brak het in drie stukken.', 'De keramiek brak in drie stukken.'] },
      { paragraph: 7, nl: 'Welk materiaal kiest Bram voor de buizen?', answer: 'Titanium.', accept: ['Hij kiest titanium.', 'Bram kiest titanium voor de buizen.', 'Titanium voor de buizen.', 'Hij kiest titanium voor de buizen.'] },
      { paragraph: 8, nl: 'Hoe vindt Sarah het verslag?', choices: ['goed, met één fout', 'slecht', 'te kort'], answer: 'goed, met één fout' },
      { paragraph: 8, nl: 'Welke fout maakt Bram?', answer: 'Hij schrijft dat de keramiek heel taai is, omdat ze zo hard is.', accept: ['Hij schrijft dat keramiek taai is, omdat het hard is.', 'Bram schrijft dat de keramiek heel taai is, omdat ze zo hard is.', 'Keramiek is hard, maar niet taai.', 'Hard is niet hetzelfde als taai.', 'Hij schrijft: hoe harder een materiaal, hoe minder snel het breekt.', 'Hij denkt dat een hard materiaal ook taai is.'] },
      { paragraph: 8, nl: 'Wat is keramiek, volgens Sarah?', choices: ['hard, maar bros', 'zacht en taai', 'licht en taai'], answer: 'hard, maar bros' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each definition and type the word it defines, with de or het.',
      items: [
        { nl: 'Hoe heet een mengsel van twee of meer metalen, zoals brons?', answer: 'de legering', accept: ['legering', 'een legering'] },
        { nl: 'Hoe heet een materiaal dat uit twee materialen bestaat, zoals vezels in een kunststof?', answer: 'het composiet', accept: ['composiet', 'een composiet'] },
        { nl: 'Hoe heet het als een metaal barst nadat het miljoenen keren een beetje gebogen is?', answer: 'de vermoeiing', accept: ['vermoeiing'] },
        { nl: 'Hoe heet het als een metaal door water en zout langzaam kapot gaat?', answer: 'de corrosie', accept: ['corrosie'] },
        { nl: 'Hoe heet het als een balk na een kleine kracht weer helemaal terugkomt?', answer: 'de elasticiteit', accept: ['elasticiteit'] },
        { nl: 'Hoe heet het materiaal van tegels en borden, dat heel hard is maar bros?', answer: 'de keramiek', accept: ['keramiek'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Een machine buigt de balk telkens opnieuw.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De balk wordt telkens opnieuw door een machine gebogen.', accept: ['De balk wordt door een machine telkens opnieuw gebogen.', 'De balk wordt telkens opnieuw gebogen door een machine.'] },
        { nl: 'Bram heeft de hardheid van de nieuwe legering gemeten.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De hardheid van de nieuwe legering is door Bram gemeten.', accept: ['De hardheid van de nieuwe legering is gemeten door Bram.'] },
        { nl: 'Dit is de balk. We hebben er een gewicht aan gehangen.', task: 'Zeg het in één zin, met waaraan', answer: 'Dit is de balk waaraan we een gewicht hebben gehangen.', accept: ['Dit is de balk waaraan we een gewicht gehangen hebben.', 'Dit is de balk waar we een gewicht aan hebben gehangen.', 'Dit is de balk waar we een gewicht aan gehangen hebben.'] },
        { nl: 'Titanium is duur. Toch kiest Bram titanium voor de buizen.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel titanium duur is, kiest Bram titanium voor de buizen.', accept: ['Hoewel titanium duur is, kiest Bram het voor de buizen.', 'Bram kiest titanium voor de buizen, hoewel het duur is.', 'Bram kiest titanium voor de buizen, hoewel titanium duur is.'] },
        { nl: 'Het gewicht is weg. Meteen komt de balk terug.', task: 'Zeg het in één zin, met zodra', answer: 'Zodra het gewicht weg is, komt de balk terug.', accept: ['De balk komt terug zodra het gewicht weg is.', 'Zodra het gewicht weg is, komt de balk meteen terug.', 'De balk komt meteen terug zodra het gewicht weg is.'] },
        { nl: 'Sarah zegt: „Keramiek is hard, maar bros.”', task: 'Zeg het anders, met Sarah zegt dat …', answer: 'Sarah zegt dat keramiek hard, maar bros is.', accept: ['Sarah zegt dat keramiek hard is, maar bros.', 'Sarah zegt dat keramiek hard maar bros is.', 'Sarah zegt dat keramiek hard is, maar wel bros.'] },
      ],
    },
  ],
};
