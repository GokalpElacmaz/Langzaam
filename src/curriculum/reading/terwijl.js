// Lesson 89 · B1 · terwijl — Terwijl Lotte studeert …
// Reading part: the minutes Lotte writes of the project group's Monday meeting. Flemish setting (Leuven).
export default {
  reading: {
    type: 'reading', title: 'Verslag van de vergadering',
    instruction: 'After the Monday meeting in the library, Lotte writes the minutes for her project group and mails them round. Read them one point at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each point’s English and glosses open once its questions are answered. Watch who does what, and every terwijl, zodra, voordat, totdat and hoewel.',
    paragraphs: [
      {
        nl: 'Verslag van de vergadering van maandag 10 maart, 14.00 uur, in de bibliotheek van de universiteit. Groep 4: Lotte, Ines, Pieter en Yasmine. Lotte heeft dit verslag geschreven en mailt het vanavond aan de groep. Lees het goed: hier staat wie wat doet, en wanneer.',
        en: 'Minutes of the meeting of Monday 10 March, 14.00, in the university library. Group 4: Lotte, Ines, Pieter and Yasmine. Lotte wrote these minutes and is mailing them to the group tonight. Read them carefully: here it says who does what, and when.',
      },
      {
        nl: '1. De deadline. Wij moeten het verslag op vrijdag 14 maart om vijf uur indienen. Pieter zegt dat wij weinig tijd hebben: vier dagen, en elke student heeft ook nog andere lessen. Daarom verdelen wij het werk vandaag, zodat elke student meteen kan beginnen.',
        en: '1. The deadline. We have to hand in the report on Friday 14 March at five o’clock. Pieter says we have little time: four days, and every student also has other classes. That is why we divide the work today, so that every student can start at once.',
      },
      {
        nl: '2. Het idee. Wij hebben twee ideeën besproken. Het eerste idee: een verslag over de talen van de studenten in Leuven. Wat spreken zij thuis, en hoe hebben zij Nederlands geleerd? Het tweede idee: een verslag over de prijzen van de kamers in de stad. Wij kiezen het eerste idee, want Ines kent veel studenten uit Spanje en Duitsland, en Lotte interesseert zich voor talen.',
        en: '2. The idea. We discussed two ideas. The first idea: a report on the languages of the students in Leuven. What do they speak at home, and how did they learn Dutch? The second idea: a report on the prices of rooms in the city. We choose the first idea, because Ines knows many students from Spain and Germany, and Lotte is interested in languages.',
      },
      {
        nl: '3. De delen. Ines maakt vandaag nog tien vragen, en zij praat dinsdag en woensdag met twintig studenten in de bibliotheek. Pieter telt de antwoorden en zet ze in een tabel. Lotte schrijft het lange deel over de talen: wat de studenten spreken, en wat zij van het Nederlands vinden. Yasmine schrijft het eerste en het laatste deel, en zij leest het hele verslag voordat wij het indienen. Zij kijkt dan ook of elke zin goed is.',
        en: '3. The parts. Ines makes ten questions today, and on Tuesday and Wednesday she talks with twenty students in the library. Pieter counts the answers and puts them in a table. Lotte writes the long part about the languages: what the students speak, and what they think of Dutch. Yasmine writes the first and the last part, and she reads the whole report before we hand it in. She then also checks whether every sentence is correct.',
      },
      {
        nl: '4. Afspraken. Ines stuurt de antwoorden op woensdag voor twaalf uur per mail naar Pieter. Zodra Pieter de tabel klaar heeft, mailt hij ze naar Lotte en Yasmine. Terwijl Ines met de studenten praat, schrijft Lotte al het eerste deel. Donderdag om zeven uur ’s avonds werken wij samen in de bibliotheek, totdat het verslag klaar is. Hoewel Pieter op donderdag tot zes uur les heeft, komt hij om zeven uur. Wie niet op tijd klaar is, stuurt meteen een mail aan de groep, zodat de groep het weet.',
        en: '4. Agreements. Ines sends the answers to Pieter by e-mail on Wednesday before twelve. As soon as Pieter has the table ready, he mails it to Lotte and Yasmine. While Ines talks with the students, Lotte already writes the first part. On Thursday at seven in the evening we work together in the library until the report is finished. Although Pieter has class until six on Thursday, he comes at seven. Whoever is not ready on time sends a mail to the group at once, so that the group knows.',
      },
      {
        nl: '5. Nog dit. Op donderdag doen wij elk uur tien minuten pauze; wie te lang praat tijdens het werk, haalt koffie voor de groep. Lotte zegt dat haar vriend Bram elke avond voor haar kookt terwijl zij schrijft: zo moet zij niet stoppen. Yasmine brengt donderdag koekjes mee. Sinds vorige week is de bibliotheek ’s avonds open tot elf uur, dus wij hebben genoeg tijd.',
        en: '5. One more thing. On Thursday we take a ten-minute break every hour; whoever talks too long during the work fetches coffee for the group. Lotte says that her boyfriend Bram cooks for her every evening while she writes: that way she does not have to stop. Yasmine brings biscuits on Thursday. Since last week the library has been open until eleven in the evening, so we have enough time.',
      },
      {
        nl: '6. De volgende vergadering. Donderdag 13 maart om 19.00 uur, in de bibliotheek, tweede verdieping, in de kleine zaal naast de trap. Vrijdag dient Lotte het verslag om vier uur in, een uur voor de deadline. Nadat de laatste les geëindigd is, gaan wij het vieren in het café bij het station. Bram, Emma en Jonas komen ook. Uiteindelijk hebben wij in één week een heel project gemaakt: dat moeten wij vieren!',
        en: '6. The next meeting. Thursday 13 March at 19.00, in the library, second floor, in the small room next to the stairs. On Friday Lotte hands in the report at four, an hour before the deadline. After the last class has ended, we go and celebrate in the café by the station. Bram, Emma and Jonas are coming too. In the end we will have made a whole project in one week: we have to celebrate that!',
      },
    ],
    glossary: [
      { nl: 'vergadering', en: 'meeting (de vergadering)' },
      { nl: 'tabel', en: 'table of figures (de tabel)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['het verslag van een vergadering', 'een mail van Pieter', 'een brief van de universiteit'], answer: 'het verslag van een vergadering' },
      { paragraph: 0, nl: 'Wie heeft het verslag geschreven?', answer: 'Lotte.', accept: ['Lotte heeft het verslag geschreven.', 'Lotte heeft het geschreven.', 'Het verslag is van Lotte.'] },
      { paragraph: 1, nl: 'Wanneer moeten zij het verslag indienen?', answer: 'Op vrijdag 14 maart om vijf uur.', accept: ['Vrijdag 14 maart om vijf uur.', 'Op vrijdag om vijf uur.', 'Vrijdag om vijf uur.', 'Op 14 maart om vijf uur.', 'Op vrijdag 14 maart.', 'Vrijdag om 5 uur.', 'Op vrijdag 14 maart om 5 uur.'] },
      { paragraph: 1, nl: 'Waarom verdelen zij het werk vandaag al?', choices: ['omdat zij weinig tijd hebben', 'omdat Pieter ziek is', 'omdat de bibliotheek sluit'], answer: 'omdat zij weinig tijd hebben' },
      { paragraph: 2, nl: 'Het verslag gaat over de prijzen van de kamers in Leuven.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Waarom kiezen zij het eerste idee?', answer: 'Omdat Ines veel studenten uit Spanje en Duitsland kent, en Lotte zich voor talen interesseert.', accept: ['Omdat Ines veel studenten uit Spanje en Duitsland kent.', 'Omdat Lotte zich voor talen interesseert.', 'Ines kent veel studenten uit Spanje en Duitsland, en Lotte interesseert zich voor talen.', 'Want Ines kent veel studenten uit Spanje en Duitsland.'] },
      { paragraph: 3, nl: 'Wat doet Pieter?', answer: 'Hij telt de antwoorden en zet ze in een tabel.', accept: ['Pieter telt de antwoorden en zet ze in een tabel.', 'Hij telt de antwoorden.', 'Hij maakt een tabel.', 'Hij zet de antwoorden in een tabel.', 'Pieter telt de antwoorden.', 'Pieter maakt de tabel.'] },
      { paragraph: 3, nl: 'Wie leest het hele verslag voordat zij het indienen?', choices: ['Lotte', 'Yasmine', 'Ines'], answer: 'Yasmine' },
      { paragraph: 4, nl: 'Hoe laat komt Pieter op donderdag naar de bibliotheek?', answer: 'Om zeven uur.', accept: ['Om zeven uur ’s avonds.', 'Om 7 uur.', 'Hij komt om zeven uur.', 'Pieter komt om zeven uur.', 'Zeven uur.'] },
      { paragraph: 4, nl: '“Wie niet op tijd klaar is, stuurt meteen een mail aan de groep.” Wat staat hier?', choices: ['Je mailt als je klaar bent.', 'Je mailt als je te laat bent.', 'Je mailt elke dag.'], answer: 'Je mailt als je te laat bent.' },
      { paragraph: 5, nl: 'Tot hoe laat is de bibliotheek ’s avonds open?', answer: 'Tot elf uur.', accept: ['Tot 11 uur.', 'De bibliotheek is open tot elf uur.', 'Elf uur.', '’s Avonds tot elf uur.', 'Tot elf uur ’s avonds.'] },
      { paragraph: 6, nl: 'Waar gaan zij het vrijdag vieren?', answer: 'In het café bij het station.', accept: ['In het café.', 'In een café bij het station.', 'Bij het station, in het café.', 'Zij gaan het vieren in het café bij het station.', 'Ze gaan het vieren in het café bij het station.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de dag en het uur waarop je het verslag moet indienen, en niet later?', answer: 'de deadline', accept: ['deadline', 'een deadline'] },
        { nl: 'Hoe heet het lange stuk dat de groep schrijft en op vrijdag indient?', answer: 'het verslag', accept: ['verslag', 'een verslag'] },
        { nl: 'Hoe heet de tien minuten waarin je niet werkt, maar koffie drinkt en even praat?', answer: 'de pauze', accept: ['pauze', 'een pauze'] },
        { nl: 'Hoe heet het werk dat de leraar aan de studenten geeft, met een deadline?', answer: 'de opdracht', accept: ['opdracht', 'een opdracht'] },
        { nl: 'Lotte, Ines, Pieter en Yasmine werken samen aan het project. Hoe heet dat: die vier studenten samen?', answer: 'de groep', accept: ['groep', 'een groep'] },
        { nl: 'Voordat je begint te schrijven, heb je dat nodig: wat je wilt schrijven, en waarover. Hoe heet dat?', answer: 'het idee', accept: ['idee', 'een idee'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each pair of sentences as one sentence, with the conjunction the task names. Keep the meaning and watch where the verb goes.',
      items: [
        { nl: 'Lotte schrijft. Bram kookt.', task: 'Zeg het in één zin, met terwijl', answer: 'Terwijl Lotte schrijft, kookt Bram.', accept: ['Bram kookt terwijl Lotte schrijft.', 'Terwijl Bram kookt, schrijft Lotte.', 'Lotte schrijft terwijl Bram kookt.'] },
        { nl: 'Het regent. Bram loopt naar het station.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel het regent, loopt Bram naar het station.', accept: ['Bram loopt naar het station hoewel het regent.'] },
        { nl: 'Bram neemt een paraplu mee. Hij blijft droog.', task: 'Zeg het in één zin, met zodat', answer: 'Bram neemt een paraplu mee zodat hij droog blijft.', accept: ['Bram neemt een paraplu mee, zodat hij droog blijft.'] },
        { nl: 'Lotte komt thuis. Daarna gaat zij meteen slapen.', task: 'Zeg het in één zin, met nadat', answer: 'Nadat Lotte thuisgekomen is, gaat zij meteen slapen.', accept: ['Nadat Lotte is thuisgekomen, gaat zij meteen slapen.', 'Nadat Lotte thuiskomt, gaat zij meteen slapen.', 'Lotte gaat meteen slapen nadat zij thuisgekomen is.', 'Lotte gaat meteen slapen nadat zij is thuisgekomen.'] },
        { nl: 'Halen wij de deadline? Pieter weet het niet.', task: 'Zeg het in één zin, met of', answer: 'Pieter weet niet of wij de deadline halen.', accept: ['Pieter weet niet of we de deadline halen.'] },
        { nl: 'De les eindigt. Dan gaan wij het vieren.', task: 'Zeg het in één zin, met zodra', answer: 'Zodra de les eindigt, gaan wij het vieren.', accept: ['Wij gaan het vieren zodra de les eindigt.'] },
      ],
    },
  ],
};
