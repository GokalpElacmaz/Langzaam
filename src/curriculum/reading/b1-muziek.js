// Lesson 131 · B1 · b1-muziek — Een band in de garage
// Reading part: the newspaper review of the band's festival concert in Oostende. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Duizend mensen zingen mee',
    instruction: 'The Monday after the festival, the newspaper prints a review of the concert Jonas’s band gave on the beach in Oostende. Read it one paragraph at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch what the reviewer liked and what he did not.',
    paragraphs: [
      {
        nl: 'Zaterdag, ’s avonds, op het festival aan zee in Oostende: het was warm, het podium stond op het strand, en voor het podium stonden duizend mensen. Zij waren gekomen voor een jonge groep uit Leuven die pas een jaar samen speelt, en die sinds de lente één kleine hit heeft. Kan deze band een uur lang duizend mensen blij maken? Ja, en het was beter dan ik had gedacht.',
        en: 'Saturday evening, at the seaside festival in Ostend: it was warm, the stage stood on the beach, and in front of the stage stood a thousand people. They had come for a young band from Leuven that has only been playing together for a year, and that has had one small hit since the spring. Can this band make a thousand people happy for an hour? Yes, and it was better than I had expected.',
      },
      {
        nl: 'De groep heeft vier muzikanten. Jonas, de pianist, schrijft de liedjes en zingt. Karim is de gitarist, Sarah zit achter het drumstel, en Ines speelt saxofoon. Zij repeteren elke vrijdag in de garage van de ouders van Jonas, en dat hoor je: alles is goed, elke noot is goed, en de vier spelen als één muzikant.',
        en: 'The band has four musicians. Jonas, the pianist, writes the songs and sings. Karim is the guitarist, Sarah sits behind the drum kit, and Ines plays the saxophone. They rehearse every Friday in the garage of Jonas’s parents, and you can hear it: everything is right, every note is right, and the four play like one musician.',
      },
      {
        nl: 'Het concert begon om negen uur met een langzaam liedje, met maar twee instrumenten: de piano en de saxofoon. Daarna werd het ritme sneller. Bij het derde liedje stond iedereen te dansen. De melodie van de liedjes is makkelijk maar mooi, en de refreinen zijn zo geschreven dat je ze na één keer mee kan zingen. Dat deden de mensen op het strand dan ook, van het eerste tot het laatste liedje.',
        en: 'The concert began at nine with a slow song, with only two instruments: the piano and the saxophone. Then the rhythm got faster. By the third song everyone was dancing. The melody of the songs is easy but beautiful, and the choruses are written so that you can sing along after hearing them once. And that is what the people on the beach did, from the first song to the last.',
      },
      {
        nl: 'Het mooiste deel kwam na een half uur. Ines speelde drie minuten op haar saxofoon, zonder de andere instrumenten, en de duizend mensen op het strand waren helemaal stil. Daarna begon Sarah weer op de trommels, en de mensen begonnen te klappen en te zingen. Ik heb op dit festival al veel concerten gezien, maar zo stil had ik het strand nog nooit gehoord.',
        en: 'The best part came after half an hour. Ines played her saxophone for three minutes, without the other instruments, and the thousand people on the beach were completely silent. Then Sarah started on the drums again, and the people began to clap and sing. I have seen many concerts at this festival, but I had never heard the beach so quiet.',
      },
      {
        nl: 'Niet alles was goed. De muziek stond te hard, zeker in de eerste twintig minuten, en daardoor waren de songteksten moeilijk te begrijpen. Dat vind ik niet goed, want de woorden van Jonas zijn mooi: hij schrijft over Leuven, over zijn vrienden en over een vrouw die hij elke dag in de trein ziet. En het concert was te kort: na vijftig minuten was het klaar, terwijl de mensen nog een liedje wilden.',
        en: 'Not everything was good. The music was too loud, certainly in the first twenty minutes, and because of that the lyrics were hard to understand. I do not think that is good, because Jonas’s words are beautiful: he writes about Leuven, about his friends and about a woman he sees on the train every day. And the concert was too short: after fifty minutes it was over, while the people still wanted one more song.',
      },
      {
        nl: 'Het laatste liedje was de hit die sinds maart elke dag op de radio gespeeld wordt. Duizend mensen zongen het refrein mee, van het eerste tot het laatste woord. Na het concert stonden honderden mensen te wachten bij de kleine winkel naast het podium: het eerste album van de groep was in een half uur uitverkocht.',
        en: 'The last song was the hit that has been played on the radio every day since March. A thousand people sang the chorus along, from the first word to the last. After the concert hundreds of people stood waiting at the small shop next to the stage: the band’s first album was sold out in half an hour.',
      },
      {
        nl: 'Wat ik ervan vind: vier sterren op vijf. Een jonge groep die al speelt als een grote. Als de muziek de volgende keer wat minder hard staat en het concert vijftien minuten langer is, geef ik vijf sterren. De groep speelt in oktober weer, in een zaal in Leuven. Tickets kosten 15 euro; u kan ze maandag al kopen.',
        en: 'My verdict: four stars out of five. A young band that already plays like a big one. If next time the music is a bit less loud and the concert is fifteen minutes longer, I will give five stars. The band plays again in October, in a hall in Leuven. Tickets cost 15 euros; you can buy them from Monday.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een stuk in de krant over een concert', 'een brief van Jonas aan zijn vrienden', 'een uitnodiging voor een festival'], answer: 'een stuk in de krant over een concert' },
      { paragraph: 0, nl: 'Waar stond het podium?', answer: 'Op het strand.', accept: ['Het podium stond op het strand.', 'Op het strand in Oostende.', 'Het stond op het strand.', 'Aan zee, op het strand.', 'Op het strand van Oostende.'] },
      { paragraph: 1, nl: 'Wie schrijft de liedjes van de groep?', answer: 'Jonas, de pianist.', accept: ['Jonas.', 'Jonas schrijft de liedjes.', 'De pianist.', 'De pianist, Jonas.', 'Jonas schrijft ze.', 'Jonas, de pianist, schrijft de liedjes.'] },
      { paragraph: 1, nl: 'De groep repeteert elke week.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
      { paragraph: 2, nl: 'Met welke instrumenten begon het concert?', answer: 'Met de piano en de saxofoon.', accept: ['De piano en de saxofoon.', 'Met maar twee instrumenten: de piano en de saxofoon.', 'Met piano en saxofoon.', 'Het begon met de piano en de saxofoon.', 'Met de saxofoon en de piano.', 'Met twee instrumenten, de piano en de saxofoon.'] },
      { paragraph: 3, nl: 'Waarom waren de duizend mensen op het strand helemaal stil?', answer: 'Omdat Ines drie minuten op haar saxofoon speelde, zonder de andere instrumenten.', accept: ['Omdat Ines op haar saxofoon speelde.', 'Ines speelde drie minuten op haar saxofoon.', 'Omdat Ines drie minuten saxofoon speelde.', 'Omdat Ines speelde zonder de andere instrumenten.', 'Omdat Ines saxofoon speelde.', 'Omdat Ines zonder de andere instrumenten speelde.'] },
      { paragraph: 4, nl: 'Wat was niet goed aan het concert?', choices: ['De muziek stond te hard en het was te kort.', 'De band speelde te langzaam.', 'De mensen wilden naar huis.'], answer: 'De muziek stond te hard en het was te kort.' },
      { paragraph: 4, nl: 'Waarover schrijft Jonas in zijn liedjes?', answer: 'Over Leuven, over zijn vrienden en over een vrouw die hij elke dag in de trein ziet.', accept: ['Over Leuven, zijn vrienden en een vrouw in de trein.', 'Over Leuven en over zijn vrienden.', 'Over Leuven, zijn vrienden en een vrouw die hij in de trein ziet.', 'Hij schrijft over Leuven, over zijn vrienden en over een vrouw.', 'Over zijn vrienden, Leuven en een vrouw in de trein.', 'Over Leuven, over zijn vrienden en over een vrouw.'] },
      { paragraph: 5, nl: 'Hoe snel was het eerste album uitverkocht?', answer: 'In een half uur.', accept: ['Het was in een half uur uitverkocht.', 'Een half uur.', 'Na een half uur.', 'Het album was in een half uur uitverkocht.', 'In dertig minuten.', 'In 30 minuten.'] },
      { paragraph: 5, nl: 'De hit wordt sinds maart elke dag op de radio gespeeld.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
      { paragraph: 6, nl: 'Wat vindt de krant van de groep?', choices: ['Zij is jong, maar speelt al heel goed.', 'Zij moet nog veel repeteren.', 'Zij is te oud voor een festival.'], answer: 'Zij is jong, maar speelt al heel goed.' },
      { paragraph: 6, nl: 'Waar speelt de groep in oktober?', answer: 'In een zaal in Leuven.', accept: ['In Leuven.', 'Zij speelt in een zaal in Leuven.', 'Ze speelt in een zaal in Leuven.', 'In oktober speelt de groep in een zaal in Leuven.', 'In een zaal.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet het deel van een liedje dat drie of vier keer terugkomt, en dat iedereen mee kan zingen?', answer: 'het refrein', accept: ['refrein', 'een refrein'] },
        { nl: 'Hoe heet iemand die muziek speelt, op een piano, een gitaar of een ander instrument?', answer: 'de muzikant', accept: ['muzikant', 'een muzikant'] },
        { nl: 'Hoe heet een groep mensen die samen zingt?', answer: 'het koor', accept: ['koor', 'een koor'] },
        { nl: 'Hoe heet een groot feest in de zomer, buiten, waar veel groepen spelen?', answer: 'het festival', accept: ['festival', 'een festival'] },
        { nl: 'Hoe heet een liedje dat iedereen kent en dat elke dag op de radio gespeeld wordt?', answer: 'de hit', accept: ['hit', 'een hit'] },
        { nl: 'Hoe heten de woorden van een liedje?', answer: 'de songtekst', accept: ['songtekst', 'een songtekst', 'de songteksten', 'songteksten'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Jonas schreef het eerste liedje.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het eerste liedje werd door Jonas geschreven.', accept: ['Het eerste liedje werd geschreven door Jonas.'] },
        { nl: 'De radio speelt het liedje elke dag.', task: 'Zeg het in de lijdende vorm, met wordt', answer: 'Het liedje wordt elke dag op de radio gespeeld.', accept: ['Het liedje wordt elke dag door de radio gespeeld.', 'Elke dag wordt het liedje op de radio gespeeld.', 'Het liedje wordt elke dag gespeeld op de radio.', 'Het liedje wordt elke dag gespeeld door de radio.'] },
        { nl: 'Dit is de garage. Zij repeteren erin.', task: 'Zeg het in één zin, met waarin', answer: 'Dit is de garage waarin zij repeteren.', accept: ['Dit is de garage waarin ze repeteren.', 'Dit is de garage waar zij in repeteren.', 'Dit is de garage waar ze in repeteren.'] },
        { nl: 'Dit is het liedje. Iedereen zingt het mee.', task: 'Zeg het in één zin, met dat', answer: 'Dit is het liedje dat iedereen mee zingt.' },
        { nl: 'Jonas is muzikant. Daarom is hij gelukkig.', task: 'Zeg het anders: Als Jonas geen …, zou …', answer: 'Als Jonas geen muzikant was, zou hij niet gelukkig zijn.', accept: ['Als Jonas geen muzikant zou zijn, zou hij niet gelukkig zijn.', 'Als Jonas geen muzikant was, was hij niet gelukkig.'] },
        { nl: 'Duizend mensen hebben het refrein gezongen.', task: 'Zeg het in de lijdende vorm, met is', answer: 'Het refrein is door duizend mensen gezongen.', accept: ['Het refrein is gezongen door duizend mensen.'] },
      ],
    },
  ],
};
