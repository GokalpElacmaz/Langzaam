// Lesson 121 · B1 · b1-materialen — Waarvan is het gemaakt?
// Reading part: the label and safety text on a bottle of glue made in Nederland (Dutch setting), which Lotte reads before Noor glues her cardboard bridge.
export default {
  reading: {
    type: 'reading', title: 'Lees eerst het etiket',
    instruction: 'Noor’s cardboard bridge has fallen apart, and Bram fetches a bottle of glue from the shed. Before Noor may use it, Lotte reads the label. Read it one section at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each section’s English and glosses open once its questions are answered. Watch what the glue can and cannot do, and the safety rules.',
    paragraphs: [
      {
        nl: 'Sterke lijm, waterdicht. 250 gram. Voor hout, karton, papier, klei en porselein. Gemaakt in Nederland. Wat is dit? Deze lijm is gemaakt voor hout en voor alles wat van hout gemaakt is: een stoel, een kast, een plank, een boekenrek. U kunt er ook karton, papier, klei en porselein mee plakken. Eén fles is genoeg voor ongeveer twintig stoelen. De lijm is wit als hij uit de fles komt en doorzichtig als hij droog is. Hij is waterdicht: een stoel die met deze lijm gerepareerd is, mag buiten in de regen staan. Hij plakt niet op metaal, glas of rubber; daarvoor hebt u een andere lijm nodig.',
        en: 'Strong glue, waterproof. 250 grams. For wood, cardboard, paper, clay and porcelain. Made in the Netherlands. What is this? This glue is made for wood and for everything that is made of wood: a chair, a cupboard, a shelf, a bookcase. You can also stick cardboard, paper, clay and porcelain with it. One bottle is enough for about twenty chairs. The glue is white when it comes out of the bottle and transparent when it is dry. It is waterproof: a chair that has been repaired with this glue may stand outside in the rain. It does not stick to metal, glass or rubber; for those you need a different glue.',
      },
      {
        nl: 'Hoe gebruikt u de lijm? Maak de twee stukken eerst schoon en droog. Een ruw stuk plakt beter dan een glad stuk: maak gladde stukken dus eerst een beetje ruw. Doe een dunne laag lijm op één van de twee stukken, niet op de twee. Druk de twee stukken dan stevig tegen elkaar, en houd ze dertig minuten tegen elkaar met een tang of met plakband. Na een uur kunt u het stuk voorzichtig gebruiken; na een dag is de lijm helemaal hard. Lijm die eruit komt, veegt u meteen weg met een natte doek.',
        en: 'How do you use the glue? First make the two pieces clean and dry. A rough piece sticks better than a smooth piece: so first make smooth pieces a little rough. Put a thin layer of glue on one of the two pieces, not on both. Then press the two pieces firmly together, and hold them together for thirty minutes with pliers or with sticky tape. After an hour you can use the piece carefully; after a day the glue is completely hard. Glue that comes out you wipe away immediately with a wet cloth.',
      },
      {
        nl: 'Hoe blijft de lijm goed? Sluit de fles na elk gebruik goed. Zet de lijm in een droge kast, tussen vijf en vijfentwintig graden. Bij vorst gaat de lijm kapot: zet de fles in de winter dus niet in de auto of in de schuur. Een gesloten fles blijft twee jaar goed; een open fles een jaar. De datum staat onder op de fles.',
        en: 'How does the glue stay good? Close the bottle well after each use. Put the glue in a dry cupboard, between five and twenty-five degrees. In frost the glue is ruined: so in winter do not put the bottle in the car or in the shed. A closed bottle stays good for two years; an open bottle for a year. The date is on the bottom of the bottle.',
      },
      {
        nl: 'Voorzichtig! Zet de lijm hoog, waar kinderen niet bij kunnen. Niet eten of drinken. Komt de lijm op uw huid? Was de huid dan met water en zeep. Komt de lijm in uw ogen? Was de ogen dan tien minuten met water en ga naar een dokter. Werk in een kamer met een open raam, want u mag de lijm niet lang ademen. Was uw handen goed na het werk.',
        en: 'Careful! Put the glue up high, where children cannot reach it. Do not eat or drink. Does the glue get on your skin? Then wash the skin with water and soap. Does the glue get in your eyes? Then wash the eyes for ten minutes with water and go to a doctor. Work in a room with an open window, because you must not breathe the glue for long. Wash your hands well after the work.',
      },
      {
        nl: 'Na gebruik. De lege fles mag in de vuilnisbak. Een fles waar nog lijm in zit, mag niet in de vuilnisbak: breng die terug naar de winkel. Doe de lijm nooit in de wastafel of in het toilet.',
        en: 'After use. The empty bottle may go in the rubbish bin. A bottle with glue still in it may not go in the rubbish bin: bring it back to the shop. Never put the glue in the washbasin or in the toilet.',
      },
      {
        nl: 'Hebt u een vraag of een klacht? Onze klantendienst is open van maandag tot vrijdag, van negen tot vijf uur, op 030 555 12 34. Houd de kassabon: zonder bon kunnen wij de fles niet ruilen.',
        en: 'Do you have a question or a complaint? Our customer service is open from Monday to Friday, from nine to five, on 030 555 12 34. Keep the till receipt: without a receipt we cannot exchange the bottle.',
      },
    ],
    glossary: [
      { nl: 'hout', en: 'wood (het hout)' },
    ],
    items: [
      { paragraph: 0, nl: 'Waar lees je dit?', choices: ['op het etiket van een fles lijm', 'in een brief van een winkel', 'in een boek over de natuur'], answer: 'op het etiket van een fles lijm' },
      { paragraph: 0, nl: 'Met deze lijm kan je glas plakken.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 0, nl: 'Is de lijm wit als hij droog is?', answer: 'Nee, dan is hij doorzichtig.', accept: ['Nee, doorzichtig.', 'Nee, hij is doorzichtig.', 'Nee, de lijm is doorzichtig als hij droog is.', 'Nee.', 'Nee, als hij droog is, is hij doorzichtig.', 'Nee, hij is dan doorzichtig.'] },
      { paragraph: 1, nl: 'Hoe lang moet je de twee stukken tegen elkaar houden?', answer: 'Dertig minuten.', accept: ['30 minuten.', 'Een half uur.', 'Je moet ze dertig minuten tegen elkaar houden.', 'Dertig minuten, met een tang of met plakband.'] },
      { paragraph: 1, nl: 'Waarom maak je een glad stuk eerst een beetje ruw?', answer: 'Omdat een ruw stuk beter plakt dan een glad stuk.', accept: ['Een ruw stuk plakt beter.', 'Omdat ruw beter plakt dan glad.', 'Omdat een ruw stuk beter plakt.', 'Want een ruw stuk plakt beter dan een glad stuk.', 'Omdat de lijm beter plakt op een ruw stuk.'] },
      { paragraph: 2, nl: 'Hoe lang blijft een open fles goed?', answer: 'Een jaar.', accept: ['Eén jaar.', 'Een open fles blijft een jaar goed.', '1 jaar.', 'Een jaar lang.'] },
      { paragraph: 2, nl: 'De fles mag in de winter in de schuur staan.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 3, nl: 'Wat moet je doen als er lijm in je ogen komt?', answer: 'De ogen tien minuten met water wassen en naar een dokter gaan.', accept: ['De ogen tien minuten met water wassen.', 'Naar een dokter gaan.', 'Je moet je ogen tien minuten met water wassen en naar een dokter gaan.', 'Tien minuten met water wassen en naar de dokter gaan.', 'De ogen wassen en naar een dokter gaan.', 'Je wast je ogen tien minuten met water en gaat naar een dokter.'] },
      { paragraph: 3, nl: 'Waarom moet je werken in een kamer met een open raam?', answer: 'Omdat je de lijm niet lang mag ademen.', accept: ['Je mag de lijm niet lang ademen.', 'Omdat je de lijm niet mag ademen.', 'Want je mag de lijm niet lang ademen.', 'Omdat de lijm slecht is om te ademen.'] },
      { paragraph: 4, nl: 'Wat doe je met een fles waar nog lijm in zit?', answer: 'Die breng je terug naar de winkel.', accept: ['Terug naar de winkel brengen.', 'Naar de winkel brengen.', 'Die breng je naar de winkel.', 'Je brengt hem terug naar de winkel.', 'Die mag niet in de vuilnisbak; je brengt hem terug naar de winkel.'] },
      { paragraph: 5, nl: 'Wat bedoelt het bedrijf met “zonder bon kunnen wij de fles niet ruilen”?', choices: ['Je moet de kassabon tonen als je de fles wilt ruilen.', 'De fles kan nooit geruild worden.', 'De bon zit in de fles.'], answer: 'Je moet de kassabon tonen als je de fles wilt ruilen.' },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Waarvan zijn de muren van een huis in België bijna altijd gemaakt? Het is rood of bruin en wordt in een oven gebakken.', answer: 'de baksteen', accept: ['baksteen', 'een baksteen'] },
        { nl: 'Waarvan is een nieuwe brug of de vloer van een garage gemaakt? Het is grijs en heel hard.', answer: 'het beton', accept: ['beton'] },
        { nl: 'Waarvan zijn de mooie borden van oma gemaakt? Het is wit en breekbaar.', answer: 'het porselein', accept: ['porselein'] },
        { nl: 'Waarvan zijn een mes, een brug en het aanrecht gemaakt? Het is sterk metaal.', answer: 'het staal', accept: ['staal'] },
        { nl: 'Waarvan maakt Noor een pot? Het is zacht en nat, en het wordt hard in de oven.', answer: 'de klei', accept: ['klei'] },
        { nl: 'Waarvan is een doos gemaakt? Het is dik, bruin papier.', answer: 'het karton', accept: ['karton'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Zij maken de brug van staal en beton.', task: 'Zeg het in de lijdende vorm, met wordt', answer: 'De brug wordt van staal en beton gemaakt.', accept: ['De brug wordt gemaakt van staal en beton.'] },
        { nl: 'Iemand maakt het aanrecht elke dag schoon.', task: 'Zeg het in de lijdende vorm, met wordt', answer: 'Het aanrecht wordt elke dag schoongemaakt.', accept: ['Elke dag wordt het aanrecht schoongemaakt.'] },
        { nl: 'Een bedrijf uit Gent bouwde de brug.', task: 'Zeg het in de lijdende vorm, met werd … door', answer: 'De brug werd door een bedrijf uit Gent gebouwd.', accept: ['De brug werd gebouwd door een bedrijf uit Gent.'] },
        { nl: 'Noor maakte een pot van klei.', task: 'Zeg het in de lijdende vorm, met werd … door', answer: 'Een pot van klei werd door Noor gemaakt.', accept: ['Er werd door Noor een pot van klei gemaakt.', 'Een pot van klei werd gemaakt door Noor.', 'De pot van klei werd door Noor gemaakt.'] },
        { nl: 'Een stoel van staal is stevig. Een stoel van karton is minder stevig.', task: 'Zeg het in één zin, met steviger', answer: 'Een stoel van staal is steviger dan een stoel van karton.', accept: ['Een stoel van staal is steviger dan een stoel van karton', 'Een stoel van staal is steviger dan een van karton.'] },
        { nl: 'De borden van oma zijn van porselein. Zij zijn breekbaar.', task: 'Zeg het in één zin, met die', answer: 'De borden van oma, die van porselein zijn, zijn breekbaar.', accept: ['De borden van oma die van porselein zijn, zijn breekbaar.', 'De borden van oma, die breekbaar zijn, zijn van porselein.', 'Oma heeft borden van porselein die breekbaar zijn.'] },
      ],
    },
  ],
};
