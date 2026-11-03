// Lesson 104 · B1 · b1-verbouwen — Het huis wordt verbouwd
// Reading part: the contractor's quote for Bram and Lotte's renovation, as in a B1 reading exam. Flemish setting (Leuven); the contractor writes u.
export default {
  reading: {
    type: 'reading', title: 'De offerte van de aannemer',
    instruction: 'Exam style, B1: a week after his visit, the contractor sends Bram and Lotte this quote. Read it one part at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the prices, what is and is not included, and the dates. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      {
        nl: 'Leuven, 2 maart. Offerte voor de verbouwing van uw huis. Beste meneer, beste mevrouw, dank voor uw telefoon en voor het bezoek aan uw huis op 24 februari. U wilt uw oude huis verbouwen: de keuken is te klein, er is een lekkage in de badkamer, en u wilt nieuwe radiatoren. Tijdens het bezoek heb ik ook gezien dat de leidingen oud zijn, dat de kozijnen oud en kapot zijn en dat de dakgoot aan de kant van de tuin kapot is. In deze offerte leest u wat wij doen, wat het kost en wanneer wij kunnen beginnen.',
        en: 'Leuven, 2 March. Quote for the renovation of your house. Dear Sir, dear Madam, thank you for your call and for the visit to your house on 24 February. You want to renovate your old house: the kitchen is too small, there is a leak in the bathroom, and you want new radiators. During the visit I also saw that the pipes are old, that the window frames are old and broken and that the gutter on the garden side is broken. In this quote you can read what we do, what it costs and when we can start.',
      },
      {
        nl: 'De badkamer. Wij halen de oude tegels en de oude leidingen weg en leggen nieuwe leidingen voor water. Daarna komen er nieuwe tegels op de vloer en op de muren, een nieuwe douche en een nieuwe wastafel. Prijs: 9.800 euro. De keuken. Wij breken de muur tussen de keuken en de kleine kamer ernaast, zodat de keuken twee keer zo groot is. Er komt een nieuwe vloer van tegels en nieuwe leidingen voor water en nieuwe stopcontacten. Prijs: 7.400 euro. De kast en het fornuis zitten niet in deze prijs: die kiest u in de winkel.',
        en: 'The bathroom. We remove the old tiles and the old pipes and lay new water pipes. Then new tiles go on the floor and on the walls, plus a new shower and a new washbasin. Price: 9,800 euros. The kitchen. We break down the wall between the kitchen and the small room next to it, so that the kitchen is twice as big. There will be a new tiled floor and new water pipes and new sockets. Price: 7,400 euros. The cupboard and the cooker are not included in this price: you choose those in the shop.',
      },
      {
        nl: 'Buiten. Voor het huis komt een steiger. Wij vervangen de dakgoot aan de kant van de tuin en de vijf oude kozijnen aan de kant van de straat. De nieuwe kozijnen zijn even mooi als de oude, maar zij houden het huis veel warmer. Prijs: 11.200 euro. Binnen. Wij vervangen de zes oude radiatoren en de leidingen van de verwarming. Prijs: 4.600 euro. In de woonkamer leggen wij een nieuwe vloer. U kiest: parket kost 3.900 euro, laminaat kost 1.700 euro. Laminaat is goedkoper, maar parket gaat langer mee en is mooier. Bij de vloer komen nieuwe plinten; die zitten in de prijs.',
        en: 'Outside. Scaffolding goes up in front of the house. We replace the gutter on the garden side and the five old window frames on the street side. The new frames are as handsome as the old ones, but they keep the house much warmer. Price: 11,200 euros. Inside. We replace the six old radiators and the heating pipes. Price: 4,600 euros. In the living room we lay a new floor. You choose: parquet costs 3,900 euros, laminate costs 1,700 euros. Laminate is cheaper, but parquet lasts longer and is more beautiful. New skirting boards come with the floor; they are included in the price.',
      },
      {
        nl: 'Het hele bedrag is dus 33.000 euro met parket, of 30.800 euro met laminaat. In deze prijs zit al het werk, de leidingen, de tegels, de kozijnen, de radiatoren en de vloer. Wilt u ook nieuw behang of nieuwe muurverf in de slaapkamers? Dat kunnen wij doen voor 45 euro per uur; het behang en de muurverf koopt u dan in de winkel. Zegt u mij dan welke kamers.',
        en: 'So the total amount is 33,000 euros with parquet, or 30,800 euros with laminate. This price includes all the work, the pipes, the tiles, the window frames, the radiators and the floor. Would you also like new wallpaper or new wall paint in the bedrooms? We can do that for 45 euros an hour; you then buy the wallpaper and the paint in the shop. Tell me which rooms in that case.',
      },
      {
        nl: 'Wanneer? Wij kunnen op 5 mei beginnen. Het werk is na ongeveer drie maanden klaar. Eerst doen wij de badkamer en de keuken, dan de kozijnen en de dakgoot, en als laatste de radiatoren en de vloer. Tijdens de eerste zes weken kunt u de badkamer en de keuken niet gebruiken; veel klanten slapen dan bij familie. Wij werken van maandag tot vrijdag van half acht tot vier uur, en wij maken veel lawaai. Op zaterdag en zondag werken wij niet.',
        en: 'When? We can start on 5 May. The work is finished after about three months. First we do the bathroom and the kitchen, then the window frames and the gutter, and last the radiators and the floor. During the first six weeks you cannot use the bathroom and the kitchen; many customers sleep at relatives’ then. We work from Monday to Friday from half past seven to four, and we make a lot of noise. On Saturday and Sunday we do not work.',
      },
      {
        nl: 'Hoe betaalt u? U betaalt een derde van het bedrag voordat wij beginnen, een derde na zes weken en het laatste deel als alles klaar is en goed is. Deze offerte is goed tot 30 april. Daarna kunnen de prijzen van de kozijnen en de tegels hoger zijn. Wilt u deze offerte? Onderteken dan de tweede kopie en stuur ze terug naar ons kantoor. Hebt u nog vragen, of wilt u iets meer of iets minder? Bel mij gerust. Met vriendelijke groeten, Wouter, aannemer.',
        en: 'How do you pay? You pay a third of the amount before we start, a third after six weeks and the last part when everything is finished and in order. This quote is valid until 30 April. After that the prices of the window frames and the tiles may be higher. Do you want this quote? Then sign the second copy and send it back to our office. Do you have any questions, or do you want something more or something less? Feel free to call me. Kind regards, Wouter, contractor.',
      },
    ],
    glossary: [
      { nl: 'lawaai', en: 'noise (het lawaai)' },
      { nl: 'vriendelijke groeten', en: 'kind regards (met vriendelijke groeten: the usual closing of a letter)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een offerte van een aannemer', 'een brief van de gemeente', 'een contract van de bank'], answer: 'een offerte van een aannemer' },
      { paragraph: 0, nl: 'Wat heeft de aannemer tijdens het bezoek nog gezien?', answer: 'Dat de leidingen oud zijn, dat de kozijnen oud en kapot zijn en dat de dakgoot kapot is.', accept: ['De leidingen zijn oud, de kozijnen zijn kapot en de dakgoot is kapot.', 'Dat de leidingen oud zijn.', 'Dat de kozijnen oud en kapot zijn.', 'Dat de dakgoot kapot is.', 'De leidingen zijn oud en de kozijnen en de dakgoot zijn kapot.', 'Dat de leidingen oud zijn en dat de kozijnen en de dakgoot kapot zijn.', 'Oude leidingen, kapotte kozijnen en een kapotte dakgoot.'] },
      { paragraph: 1, nl: 'Hoeveel kost de nieuwe badkamer?', answer: 'De badkamer kost 9.800 euro.', accept: ['9.800 euro.', '9800 euro.', 'De nieuwe badkamer kost 9.800 euro.', 'Zij kost 9.800 euro.', 'Ze kost 9.800 euro.'] },
      { paragraph: 1, nl: 'De kast en het fornuis van de keuken zitten in de prijs.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Wat zegt de aannemer over parket?', choices: ['Het gaat langer mee en het is mooier.', 'Het is goedkoper dan laminaat.', 'Het komt zonder plinten.'], answer: 'Het gaat langer mee en het is mooier.' },
      { paragraph: 2, nl: 'Hoeveel kozijnen vervangt de aannemer?', answer: 'Hij vervangt vijf kozijnen.', accept: ['Vijf.', 'Vijf kozijnen.', '5 kozijnen.', 'De vijf oude kozijnen aan de kant van de straat.', 'De aannemer vervangt vijf kozijnen.', 'Hij vervangt de vijf oude kozijnen.'] },
      { paragraph: 3, nl: 'Hoeveel kost de hele verbouwing met laminaat?', answer: 'Met laminaat kost de verbouwing 30.800 euro.', accept: ['30.800 euro.', '30800 euro.', 'De hele verbouwing kost 30.800 euro.', 'Het hele bedrag is 30.800 euro.', 'Zij kost 30.800 euro.', 'Ze kost 30.800 euro.'] },
      { paragraph: 4, nl: 'Wanneer kunnen Bram en Lotte de badkamer en de keuken niet gebruiken?', answer: 'Tijdens de eerste zes weken.', accept: ['De eerste zes weken.', 'De eerste zes weken van de verbouwing.', 'Zes weken.', 'Tijdens de eerste 6 weken.', 'In de eerste zes weken.', 'Zij kunnen ze de eerste zes weken niet gebruiken.', 'Ze kunnen ze de eerste zes weken niet gebruiken.'] },
      { paragraph: 4, nl: 'Waarom slapen veel klanten bij familie?', choices: ['Omdat zij de badkamer en de keuken niet kunnen gebruiken.', 'Omdat de aannemer in hun huis slaapt.', 'Omdat het huis te koud is.'], answer: 'Omdat zij de badkamer en de keuken niet kunnen gebruiken.' },
      { paragraph: 5, nl: 'Wat moet u doen als u de offerte wilt?', answer: 'De tweede kopie ondertekenen en terugsturen naar het kantoor.', accept: ['De tweede kopie ondertekenen en terugsturen.', 'U ondertekent de tweede kopie en stuurt ze terug.', 'U moet de tweede kopie ondertekenen en terugsturen naar het kantoor.', 'De tweede kopie ondertekenen.', 'Dan ondertekent u de tweede kopie en stuurt u ze terug naar het kantoor.', 'De kopie ondertekenen en terugsturen.'] },
      { paragraph: 5, nl: '“Bel mij gerust”: wat bedoelt Wouter?', choices: ['U mag bellen; dat vindt hij goed.', 'U moet stil praten aan de telefoon.', 'U mag niet bellen op zondag.'], answer: 'U mag bellen; dat vindt hij goed.' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'De man of de vrouw die uw huis verbouwt.', answer: 'de aannemer', accept: ['aannemer', 'een aannemer'] },
        { nl: 'De brief met de prijs van het werk, die u krijgt voordat de aannemer begint.', answer: 'de offerte', accept: ['offerte', 'een offerte'] },
        { nl: 'Er loopt water uit een oude leiding in de badkamer. Wat is er?', answer: 'de lekkage', accept: ['lekkage', 'een lekkage'] },
        { nl: 'Daarmee zet u het licht aan en uit.', answer: 'de schakelaar', accept: ['schakelaar', 'een schakelaar'] },
        { nl: 'Dit staat voor het huis als de aannemer aan het dak of de kozijnen werkt; hij staat erop.', answer: 'de steiger', accept: ['steiger', 'een steiger'] },
        { nl: 'De plank onder het raam, boven de verwarming, waar Lotte planten op zet.', answer: 'de vensterbank', accept: ['vensterbank', 'een vensterbank'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Kan je ons een offerte sturen?', task: 'Zeg het beleefd, met u en zou', answer: 'Zou u ons een offerte kunnen sturen?', accept: ['Zou u ons een offerte willen sturen?', 'Zou u ons even een offerte kunnen sturen?'] },
        { nl: 'Laminaat is goedkoop. Parket is duur.', task: 'Zeg het in één zin, met goedkoper', answer: 'Laminaat is goedkoper dan parket.', accept: [] },
        { nl: 'Bram wil laminaat. Laminaat is goedkoper.', task: 'Zeg het in één zin, met want', answer: 'Bram wil laminaat, want het is goedkoper.', accept: ['Bram wil laminaat, want laminaat is goedkoper.', 'Bram wil laminaat want het is goedkoper.', 'Bram wil laminaat, want dat is goedkoper.'] },
        { nl: 'De radiator is oud.', task: 'Zeg het in het meervoud', answer: 'De radiatoren zijn oud.', accept: [] },
        { nl: 'Vervang ook de oude radiatoren.', task: 'Zeg het beleefd, met u en zou', answer: 'Zou u ook de oude radiatoren kunnen vervangen?', accept: ['Zou u ook de oude radiatoren willen vervangen?', 'Zou u de oude radiatoren ook kunnen vervangen?', 'Zou u de oude radiatoren ook willen vervangen?'] },
        { nl: 'De keuken is klein. Daarom willen Bram en Lotte verbouwen.', task: 'Zeg het in één zin, met omdat', answer: 'Bram en Lotte willen verbouwen omdat de keuken klein is.', accept: ['Bram en Lotte willen verbouwen, omdat de keuken klein is.', 'Omdat de keuken klein is, willen Bram en Lotte verbouwen.'] },
      ],
    },
  ],
};
