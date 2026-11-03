// Lesson 58 · A2 · a2-afspraak — Ik wil mijn afspraak verzetten
// Reading part: an appointment confirmation from the doctor’s practice in Leuven and the messages Lotte exchanges with it, as in an A2 reading exam.
export default {
  reading: {
    type: 'reading', title: 'Je afspraak in de praktijk',
    instruction: 'Exam style, A2: the confirmation Lotte receives from the doctor’s practice in Leuven, with its rules, and the messages she and the practice then exchange. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the days, the times and what you must do before the appointment.',
    paragraphs: [
      { nl: 'Beste Lotte, dit is de bevestiging van je afspraak in onze praktijk in Leuven: donderdag 20 maart om tien uur, bij de dokter. Kom tien minuten vroeger en ga naar de balie. Neem je identiteitskaart mee. Dan wacht je in de wachtkamer.', en: 'Dear Lotte, this is the confirmation of your appointment at our practice in Leuven: Thursday 20 March at ten o’clock, with the doctor. Come ten minutes early and go to the reception counter. Bring your identity card. Then you wait in the waiting room.' },
      { nl: 'Kan je niet komen? Wil je je afspraak verzetten? Bel dan naar de praktijk: 016 12 34 56, ’s ochtends tussen acht en twaalf uur. Bel de dag voor je afspraak. Heb je koorts, hoest je of nies je veel? Zeg dat aan de balie: dan wacht je niet in de wachtkamer, maar in de kleine kamer naast de balie.', en: 'Can you not come? Do you want to reschedule your appointment? Then ring the practice: 016 12 34 56, in the morning between eight and twelve. Ring the day before your appointment. Do you have a fever, are you coughing or sneezing a lot? Say so at the counter: then you do not wait in the waiting room, but in the small room next to the counter.' },
      { nl: 'In de praktijk werkt ook een verpleegkundige. Zij maakt een verband voor een wond en kijkt naar je knie, je schouder of je enkel. Heb je een recept? De apotheek naast de praktijk opent om acht uur en sluit om zes uur. De apotheker geeft je dan de pillen of de zalf.', en: 'A nurse also works at the practice. She makes a dressing for a wound and looks at your knee, your shoulder or your ankle. Do you have a prescription? The pharmacy next to the practice opens at eight and closes at six. The pharmacist then gives you the pills or the ointment.' },
      { nl: 'Lotte: Dag, ik ben Lotte. Ik heb donderdag om tien uur een afspraak, maar ik moet donderdag werken. Kan ik mijn afspraak verzetten naar vrijdag? De praktijk: Dag Lotte. Vrijdag om half elf kan. Heb je koorts of hoest je? Lotte: Nee, ik heb geen koorts en ik hoest niet. Mijn schouder doet pijn. Bedankt! Vrijdag om half elf.', en: 'Lotte: Hello, this is Lotte. I have an appointment on Thursday at ten, but I have to work on Thursday. Can I move my appointment to Friday? The practice: Hello Lotte. Friday at half past ten is possible. Do you have a fever or are you coughing? Lotte: No, I have no fever and I am not coughing. My shoulder hurts. Thank you! Friday at half past ten.' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een bevestiging van een afspraak', 'een recept van de dokter', 'een brief van de apotheek'], answer: 'een bevestiging van een afspraak' },
      { paragraph: 0, nl: 'Wat moet Lotte meenemen?', answer: 'Zij moet haar identiteitskaart meenemen.', accept: ['Haar identiteitskaart.', 'Een identiteitskaart.', 'Ze moet haar identiteitskaart meenemen.', 'De identiteitskaart.', 'Lotte moet haar identiteitskaart meenemen.'] },
      { paragraph: 1, nl: 'Wanneer kan je de praktijk bellen?', answer: 'Je kan ’s ochtends tussen acht en twaalf uur bellen.', accept: ['’s Ochtends tussen acht en twaalf uur.', 'Tussen acht en twaalf uur.', '’s Ochtends.', 'Tussen acht en twaalf uur ’s ochtends.', 'Je kan tussen acht en twaalf uur bellen.', 'De dag voor je afspraak, ’s ochtends tussen acht en twaalf uur.'] },
      { paragraph: 1, nl: 'Heb je koorts? Dan wacht je in de wachtkamer.', choices: ['Waar', 'Niet waar'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Hoe laat sluit de apotheek?', choices: ['om zes uur', 'om acht uur', 'om twaalf uur'], answer: 'om zes uur' },
      { paragraph: 3, nl: 'Wat wil Lotte?', choices: ['haar afspraak verzetten naar vrijdag', 'donderdag naar de dokter gaan', 'een recept halen'], answer: 'haar afspraak verzetten naar vrijdag' },
      { paragraph: 3, nl: 'Hoe laat is de nieuwe afspraak?', answer: 'De nieuwe afspraak is vrijdag om half elf.', accept: ['Vrijdag om half elf.', 'Om half elf.', 'Half elf.', 'Op vrijdag om half elf.', 'De afspraak is vrijdag om half elf.', 'Om half elf op vrijdag.'] },
      { paragraph: 3, nl: 'Waar heeft Lotte pijn?', answer: 'Haar schouder doet pijn.', accept: ['In haar schouder.', 'Haar schouder.', 'Zij heeft pijn in haar schouder.', 'Ze heeft pijn in haar schouder.', 'Lotte heeft pijn in haar schouder.', 'De schouder.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Antwoord in een zin', task: 'Antwoord in een zin',
      instruction: 'Dutch only. Answer each question about the confirmation and the lesson with a full Dutch sentence.',
      items: [
        { nl: 'Wanneer is de afspraak in de bevestiging?', answer: 'De afspraak is op donderdag 20 maart om tien uur.', accept: ['Donderdag 20 maart om tien uur.', 'Op donderdag om tien uur.', 'Donderdag om tien uur.', 'Op donderdag 20 maart.', 'Op 20 maart om tien uur.', 'Donderdag 20 maart.'] },
        { nl: 'Waar wacht Lotte in de praktijk?', answer: 'Zij wacht in de wachtkamer.', accept: ['In de wachtkamer.', 'Ze wacht in de wachtkamer.', 'Lotte wacht in de wachtkamer.', 'Bij de balie en dan in de wachtkamer.'] },
        { nl: 'Wat doet de verpleegkundige?', answer: 'Zij maakt een verband voor een wond en kijkt naar je knie, je schouder of je enkel.', accept: ['Zij maakt een verband.', 'Ze maakt een verband voor een wond.', 'Zij kijkt naar je knie, je schouder of je enkel.', 'Zij maakt een verband voor een wond.', 'Ze maakt een verband.', 'Ze maakt een verband en kijkt naar je knie, je schouder of je enkel.'] },
        { nl: 'Wie geeft je de pillen of de zalf?', answer: 'De apotheker geeft je de pillen of de zalf.', accept: ['De apotheker.', 'De apotheker geeft ze.', 'De apotheker in de apotheek naast de praktijk.', 'De apotheker geeft je de pillen.'] },
        { nl: 'Hoeveel mannen zitten in de wachtkamer, als Lotte komt?', answer: 'Er zitten twee mannen in de wachtkamer.', accept: ['Twee.', 'Twee mannen.', 'In de wachtkamer zitten twee mannen.', 'Er zitten twee mannen.', 'Er zitten er twee.'] },
        { nl: 'Wat vraagt Lotte aan de dokter?', answer: 'Zij vraagt of zij mag sporten.', accept: ['Mag ik sporten?', 'Ze vraagt: mag ik sporten?', 'Zij vraagt: Mag ik sporten?', 'Of zij mag sporten.', 'Ze vraagt of ze mag sporten.', 'Lotte vraagt of zij mag sporten.'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Rewrite as the cue says: gisteren (say it in the perfect tense, starting with gisteren), hij or wij (change the subject, and change the reflexive pronoun with it), vraag (make it a question), geen (make it negative).',
      items: [
        { nl: 'Lotte verzet haar afspraak.', task: 'gisteren', answer: 'Gisteren heeft Lotte haar afspraak verzet.', accept: ['Lotte heeft gisteren haar afspraak verzet.'] },
        { nl: 'Ik voel me vandaag beter.', task: 'hij', answer: 'Hij voelt zich vandaag beter.' },
        { nl: 'De dokter kijkt naar mijn schouder.', task: 'vraag', answer: 'Kijkt de dokter naar mijn schouder?' },
        { nl: 'Mijn knie doet pijn.', task: 'geen', answer: 'Mijn knie doet geen pijn.' },
        { nl: 'Ik hoest veel.', task: 'wij', answer: 'Wij hoesten veel.' },
        { nl: 'Lotte wacht bij de balie.', task: 'gisteren', answer: 'Gisteren heeft Lotte bij de balie gewacht.', accept: ['Lotte heeft gisteren bij de balie gewacht.'] },
      ],
    },
  ],
};
