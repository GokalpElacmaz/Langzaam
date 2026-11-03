// Lesson 59 · A2 · volgende-zomer — Volgende zomer gaan we naar zee
// Reading part: a letter from Emma about her summer job in the Netherlands and Lotte’s reply, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'Een plan voor volgende zomer',
    instruction: 'Exam style, A2: Emma writes Lotte a letter about her plan for next summer in the Netherlands, and Lotte writes back. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch zal/zullen, proberen … te, and over and na with times.',
    paragraphs: [
      { nl: 'Lieve Lotte, hoe voel je je? Is je hoofdpijn weg? Ik schrijf je een brief, want ik heb een plan! Volgende zomer ga ik twee maanden in Nederland werken, in een hotel aan zee. Het hotel staat in de duinen. Ik zal er in juli en augustus in de keuken werken.', en: 'Dear Lotte, how are you feeling? Is your headache gone? I am writing you a letter because I have a plan! Next summer I am going to work in the Netherlands for two months, in a hotel by the sea. The hotel stands in the dunes. I will work there in the kitchen in July and August.' },
      { nl: 'Ik zal proberen elke dag na het werk in de zee te zwemmen. De gasten van het hotel komen uit Nederland en uit Duitsland. En ik zal proberen in de zomer Spaans te leren, want jij begint na je examen met een cursus Spaans. Dan kunnen wij samen oefenen!', en: 'I will try to swim in the sea every day after work. The hotel’s guests come from the Netherlands and from Germany. And I will try to learn Spanish in the summer, because you are starting a Spanish course after your exam. Then we can practise together!' },
      { nl: 'Komen jullie in augustus een week naar Nederland? Over twee maanden weet ik zeker wanneer ik niet moet werken. Dan maken wij plannen. Er is een camping in de duinen, en met de trein ben je in drie uur aan zee. Bram kan elke dag zwemmen, en jij kan op het strand lezen. Vergeet jullie warme jassen niet: ’s avonds is het koud aan zee.', en: 'Will you come to the Netherlands for a week in August? In two months I will know for sure when I do not have to work. Then we will make plans. There is a campsite in the dunes, and by train you are at the seaside in three hours. Bram can swim every day, and you can read on the beach. Do not forget your warm coats: in the evening it is cold by the sea.' },
      { nl: 'Ik beloof dat ik elke week een brief zal schrijven. Schrijf jij ook? En bel me op na je examen! Dag Lotte, Emma', en: 'I promise that I will write a letter every week. Will you write too? And ring me after your exam! Bye Lotte, Emma' },
      { nl: 'Lotte schrijft aan Emma: Lieve Emma, wat een mooi plan! Wij komen zeker. Maar volgende zomer gaan Bram en ik ook twee weken naar Spanje, met het vliegtuig. Na Spanje komen wij naar Nederland. Bram zal elke dag zwemmen, dat beloof ik! Over drie weken heb ik mijn examen. Na het examen bel ik je op. Lotte', en: 'Lotte writes to Emma: Dear Emma, what a lovely plan! We will certainly come. But next summer Bram and I are also going to Spain for two weeks, by plane. After Spain we will come to the Netherlands. Bram will swim every day, I promise! In three weeks I have my exam. After the exam I will ring you. Lotte' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief van Emma aan Lotte', 'een brief van het hotel', 'een uitnodiging voor een feest'], answer: 'een brief van Emma aan Lotte' },
      { paragraph: 0, nl: 'Wat gaat Emma volgende zomer doen?', answer: 'Zij gaat twee maanden in Nederland werken, in een hotel aan zee.', accept: ['In een hotel in Nederland werken.', 'Ze gaat in Nederland werken.', 'Zij gaat twee maanden in een hotel werken.', 'In een hotel aan zee werken.', 'Ze gaat in een hotel aan zee werken.', 'Zij gaat in Nederland werken, in een hotel aan zee.', 'Werken in een hotel in Nederland.'] },
      { paragraph: 1, nl: 'Emma zal proberen Spaans te leren.', choices: ['Waar', 'Niet waar'], answer: 'Waar' },
      { paragraph: 2, nl: 'Wanneer weet Emma zeker wanneer ze niet moet werken?', answer: 'Over twee maanden weet zij het zeker.', accept: ['Over twee maanden.', 'Over 2 maanden.', 'Ze weet het over twee maanden.', 'Zij weet het over twee maanden zeker.', 'Dat weet ze over twee maanden.'] },
      { paragraph: 2, nl: 'Hoe lang is de reis met de trein naar zee?', choices: ['drie uur', 'twee uur', 'een half uur'], answer: 'drie uur' },
      { paragraph: 3, nl: 'Wat belooft Emma?', choices: ['elke week een brief schrijven', 'elke dag opbellen', 'naar Leuven komen'], answer: 'elke week een brief schrijven' },
      { paragraph: 4, nl: 'Wat gaan Bram en Lotte volgende zomer ook doen?', answer: 'Zij gaan twee weken naar Spanje, met het vliegtuig.', accept: ['Naar Spanje gaan.', 'Twee weken naar Spanje.', 'Ze gaan naar Spanje.', 'Zij gaan twee weken naar Spanje.', 'Ze gaan twee weken naar Spanje, met het vliegtuig.', 'Ze gaan met het vliegtuig naar Spanje.', 'Ze vliegen naar Spanje.'] },
      { paragraph: 4, nl: 'Wanneer heeft Lotte haar examen?', answer: 'Over drie weken heeft zij haar examen.', accept: ['Over drie weken.', 'Over 3 weken.', 'Ze heeft over drie weken haar examen.', 'Zij heeft haar examen over drie weken.', 'Lotte heeft over drie weken haar examen.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the letters and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Waar zal Emma in het hotel werken?', answer: 'Zij zal in de keuken werken.', accept: ['In de keuken.', 'Ze zal in de keuken werken.', 'Emma zal in de keuken werken.', 'In de keuken van het hotel.', 'Zij werkt in de keuken.'] },
        { nl: 'Wat zal Emma elke dag na het werk proberen?', answer: 'Zij zal proberen elke dag in de zee te zwemmen.', accept: ['In de zee zwemmen.', 'Ze zal proberen in de zee te zwemmen.', 'Zij zal proberen te zwemmen.', 'Elke dag in de zee zwemmen.', 'Zwemmen in de zee.', 'Ze zal proberen elke dag in de zee te zwemmen.'] },
        { nl: 'Wat moeten Bram en Lotte niet vergeten?', answer: 'Zij moeten hun warme jassen niet vergeten.', accept: ['Hun warme jassen.', 'Warme jassen.', 'Ze moeten hun warme jassen niet vergeten.', 'De warme jassen.', 'Een warme jas.'] },
        { nl: 'Wanneer belt Lotte Emma op?', answer: 'Zij belt Emma op na het examen.', accept: ['Na het examen.', 'Na haar examen.', 'Ze belt Emma na het examen op.', 'Na het examen belt zij Emma op.', 'Over drie weken.', 'Na haar examen belt ze Emma op.', 'Na het examen belt ze Emma op.'] },
        { nl: 'Waar gaan Bram en Lotte over twee maanden met de trein?', answer: 'Zij gaan met de trein naar Oostende.', accept: ['Naar Oostende.', 'Ze gaan naar Oostende.', 'Naar zee.', 'Naar Oostende, aan zee.', 'Over twee maanden gaan zij naar Oostende.', 'Ze gaan met de trein naar Oostende.'] },
        { nl: 'Vliegt Lotte graag?', answer: 'Nee, zij vliegt niet graag, want in een vliegtuig doet haar buik altijd pijn.', accept: ['Nee.', 'Nee, ze vliegt niet graag.', 'Nee, zij vliegt niet graag.', 'Nee, want haar buik doet pijn in het vliegtuig.', 'Nee, in een vliegtuig doet haar buik altijd pijn.', 'Nee, Lotte vliegt niet graag.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: morgen (say it in the future with zullen, starting with morgen), proberen (say that the person tries to do it, with proberen … te).',
      items: [
        { nl: 'Bram zwemt in de zee.', task: 'morgen', answer: 'Morgen zal Bram in de zee zwemmen.', accept: ['Bram zal morgen in de zee zwemmen.'] },
        { nl: 'Wij gaan naar Spanje.', task: 'morgen', answer: 'Morgen zullen wij naar Spanje gaan.', accept: ['Wij zullen morgen naar Spanje gaan.'] },
        { nl: 'Bram spreekt Spaans.', task: 'proberen', answer: 'Bram probeert Spaans te spreken.' },
        { nl: 'Ik kook beter.', task: 'proberen', answer: 'Ik probeer beter te koken.' },
        { nl: 'Lotte leert elke dag Spaans.', task: 'proberen', answer: 'Lotte probeert elke dag Spaans te leren.' },
        { nl: 'Het is koud aan zee.', task: 'morgen', answer: 'Morgen zal het koud zijn aan zee.', accept: ['Het zal morgen koud zijn aan zee.', 'Morgen zal het aan zee koud zijn.'] },
      ],
    },
  ],
};
