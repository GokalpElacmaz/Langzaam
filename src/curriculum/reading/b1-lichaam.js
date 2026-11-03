// Lesson 94 · B1 · b1-lichaam — Tom in de sportschool
// Reading part: the membership contract of Tom's gym in Leuven, as in a B1 reading exam. Flemish setting.
export default {
  reading: {
    type: 'reading', title: 'Het contract van de sportschool',
    instruction: 'Exam style, B1: Tom signs up at a gym in Leuven and gets this contract. Read it one part at a time and answer in Dutch: choose an answer where there are buttons, type a full sentence where there is a box. Watch the prices, the times and what you have to do yourself. Each paragraph’s English opens once its questions are answered.',
    paragraphs: [
      {
        nl: 'Welkom in de sportschool! Dit is het contract van Tom. Hij woont in Leuven en wil elke week sporten om gezond te blijven. Het contract begint op 1 september en loopt één jaar, tot 31 augustus. Tom kiest het programma voor het hele jaar: hij mag elke dag komen, hij mag naar de lessen in groep komen en hij mag het zwembad gebruiken.',
        en: 'Welcome to the gym! This is Tom’s contract. He lives in Leuven and wants to exercise every week to stay healthy. The contract starts on 1 September and runs for one year, until 31 August. Tom chooses the programme for the whole year: he may come every day, he may come to the group classes and he may use the swimming pool.',
      },
      {
        nl: 'Wat kost het? Een jaar in de sportschool kost 35 euro per maand. Wil je enkel in de ochtend komen, voor tien uur? Dan betaal je 25 euro per maand. Een maand zonder contract kost 50 euro. Studenten betalen 5 euro minder per maand: toon je kaart van de universiteit aan de balie. In de prijs zit dit allemaal: de oefeningen met de trainer, de lessen in groep, het zwembad, de douche en de kleedkamer. Een handdoek breng je mee, of je huurt er een aan de balie voor 2 euro. Voor de kast in de kleedkamer vraag je een sleutel aan de balie.',
        en: 'What does it cost? A year at the gym costs 35 euros a month. Do you only want to come in the morning, before ten? Then you pay 25 euros a month. A month without a contract costs 50 euros. Students pay 5 euros less a month: show your university card at the desk. All of this is included in the price: the exercises with the trainer, the group classes, the swimming pool, the shower and the changing room. You bring a towel along, or you hire one at the desk for 2 euros. For the locker in the changing room you ask for a key at the desk.',
      },
      {
        nl: 'Hoe betaal je? Je betaalt elke maand met een overschrijving, voor de vijfde dag van de maand. De eerste maand betaal je aan de balie, met je bankkaart of contant. Betaal je te laat? Dan sturen wij je een mail. Na twee mails sluiten wij je kaart tot je betaald hebt. Je kan dan niet binnen.',
        en: 'How do you pay? You pay every month by bank transfer, before the fifth day of the month. The first month you pay at the desk, with your bank card or in cash. Do you pay late? Then we send you an e-mail. After two e-mails we block your card until you have paid. You cannot get in then.',
      },
      {
        nl: 'De sportschool is open van maandag tot vrijdag van zeven uur ’s ochtends tot tien uur ’s avonds. Op zaterdag en zondag zijn wij open van negen tot zes. Het zwembad sluit elke dag een half uur vroeger. De lessen in groep vind je op de website en op het bord bij de ingang. Voor een les in groep reserveer je op de website; dat kan tot een uur voor de les.',
        en: 'The gym is open from Monday to Friday from seven in the morning until ten in the evening. On Saturday and Sunday we are open from nine to six. The swimming pool closes half an hour earlier every day. You find the group classes on the website and on the board by the entrance. For a group class you book on the website; that is possible up to an hour before the class.',
      },
      {
        nl: 'Onze afspraken. Draag schone schoenen voor de sport en neem altijd een handdoek mee. Leg je tas en je jas in een kast in de kleedkamer, niet in de zaal. Ben je nieuw? Vraag het aan de trainer: hij toont je hoe je de oefeningen goed doet. Zo doe je je rug, je knieën en je gewrichten geen pijn. Heb je pijn in je borst of ben je ziek? Sport dan niet, en ga naar de dokter. Kinderen onder zestien jaar mogen de zaal niet gebruiken, maar wel het zwembad, samen met hun ouders.',
        en: 'Our rules. Wear clean sports shoes and always bring a towel. Put your bag and your coat in a locker in the changing room, not in the hall. Are you new? Ask the trainer: he shows you how to do the exercises properly. That way you do not hurt your back, your knees and your joints. Do you have pain in your chest or are you ill? Then do not exercise, and go to the doctor. Children under sixteen may not use the hall, but they may use the pool, together with their parents.',
      },
      {
        nl: 'Wil je stoppen? Het contract eindigt na één jaar. Wil je daarna blijven, dan hoef je geen brief te sturen: het contract blijft lopen, maand na maand, tot je het stopt. Stoppen doe je met een brief of een mail; een maand later stopt het contract. Wil je vroeger stoppen? Dat kan als je verhuist naar een andere stad, of als je lang ziek bent. Dan vragen wij een brief van de dokter. Je betaalt dan niet meer voor de maanden die nog komen.',
        en: 'Do you want to stop? The contract ends after one year. If you want to stay on after that, you do not have to send a letter: the contract keeps running, month after month, until you stop it. You stop with a letter or an e-mail; a month later the contract ends. Do you want to stop earlier? That is possible if you move to another town, or if you are ill for a long time. Then we ask for a letter from the doctor. You then no longer pay for the months still to come.',
      },
      {
        nl: 'Vragen? Bel ons of kom naar de balie. Wij helpen je graag. Tot snel in de sportschool! Naam: Tom. Geboren: 12 maart. Adres: Leuven. Datum: 1 september.',
        en: 'Questions? Call us or come to the desk. We are happy to help you. See you soon at the gym! Name: Tom. Born: 12 March. Address: Leuven. Date: 1 September.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een contract van een sportschool', 'een brief van de dokter', 'een mail van Tom'], answer: 'een contract van een sportschool' },
      { paragraph: 0, nl: 'Hoe lang loopt het contract?', answer: 'Het contract loopt één jaar.', accept: ['Eén jaar.', 'Een jaar.', 'Het loopt één jaar.', 'Het loopt een jaar.', 'Van 1 september tot 31 augustus.', 'Het contract loopt een jaar, van 1 september tot 31 augustus.', 'Tot 31 augustus.'] },
      { paragraph: 1, nl: 'Een student die elke dag komt, betaalt 30 euro per maand.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
      { paragraph: 1, nl: 'Wat vraag je aan de balie voor de kast in de kleedkamer?', answer: 'Je vraagt een sleutel aan de balie.', accept: ['Een sleutel.', 'Je vraagt een sleutel.', 'Voor de kast vraag je een sleutel aan de balie.', 'Je vraagt aan de balie een sleutel.', 'Een sleutel voor de kast.'] },
      { paragraph: 2, nl: 'Je betaalt de eerste maand contant. Hoe betaal je dan?', choices: ['met munten en biljetten', 'met je bankkaart', 'met een overschrijving'], answer: 'met munten en biljetten' },
      { paragraph: 2, nl: 'Wat gebeurt er als je twee keer te laat betaalt?', answer: 'Dan sluiten zij je kaart tot je betaald hebt.', accept: ['Zij sluiten je kaart.', 'Ze sluiten je kaart.', 'Dan sluiten ze je kaart.', 'Dan sluiten zij je kaart.', 'Ze sluiten je kaart tot je betaald hebt.', 'Dan kan je niet binnen.', 'Je kan dan niet binnen.', 'Na twee mails sluiten zij je kaart tot je betaald hebt.'] },
      { paragraph: 3, nl: 'Tot hoe laat is de sportschool op zaterdag open?', answer: 'Op zaterdag is de sportschool open tot zes uur.', accept: ['Tot zes uur.', 'Tot 6 uur.', 'Op zaterdag is hij open tot zes uur.', 'Van negen tot zes.', 'Op zaterdag is de sportschool tot zes uur open.', 'De sportschool is op zaterdag open tot zes uur.'] },
      { paragraph: 3, nl: 'Op zondag sluit het zwembad om half zes.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Waar' },
      { paragraph: 4, nl: 'Waarom vraag je het aan de trainer als je nieuw bent?', choices: ['Zo doe je je gewrichten geen pijn.', 'Dan is de les goedkoper.', 'Omdat de trainer dat graag heeft.'], answer: 'Zo doe je je gewrichten geen pijn.' },
      { paragraph: 4, nl: 'Wat mogen kinderen onder zestien jaar wel gebruiken?', answer: 'Zij mogen het zwembad gebruiken, samen met hun ouders.', accept: ['Het zwembad.', 'Het zwembad, samen met hun ouders.', 'Ze mogen het zwembad gebruiken.', 'Zij mogen het zwembad gebruiken.', 'Kinderen mogen het zwembad gebruiken, samen met hun ouders.', 'Het zwembad, met hun ouders.'] },
      { paragraph: 5, nl: 'Wat moet je sturen als je na een jaar wil blijven?', answer: 'Je hoeft geen brief te sturen.', accept: ['Geen brief.', 'Je hoeft geen brief te sturen: het contract blijft lopen.', 'Je moet geen brief sturen.', 'Je hoeft geen brief of mail te sturen.', 'Je hoeft geen brief te sturen, het contract blijft lopen.'] },
      { paragraph: 5, nl: 'Wanneer mag je vroeger stoppen?', answer: 'Als je verhuist naar een andere stad, of als je lang ziek bent.', accept: ['Als je verhuist of lang ziek bent.', 'Als je verhuist of als je lang ziek bent.', 'Als je naar een andere stad verhuist of lang ziek bent.', 'Als je lang ziek bent of verhuist.', 'Als je verhuist.', 'Als je lang ziek bent.', 'Als je verhuist naar een andere stad of lang ziek bent.'] },
      { paragraph: 6, nl: 'Wat kan je doen als je een vraag hebt?', answer: 'Je kan bellen of naar de balie komen.', accept: ['Bellen of naar de balie komen.', 'Je kan bellen.', 'Je kan naar de balie komen.', 'Bel of kom naar de balie.', 'Je belt of je komt naar de balie.', 'Je kan hen bellen of naar de balie komen.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Het water op je voorhoofd als je hard sport of als het heel warm is.', answer: 'het zweet', accept: ['zweet'] },
        { nl: 'Je ademt met deze twee delen van je lichaam; zij zitten in je borst.', answer: 'de longen', accept: ['longen'] },
        { nl: 'Het is rood; als je een wond hebt, komt het uit je lichaam.', answer: 'het bloed', accept: ['bloed'] },
        { nl: 'Je sluit je hand en slaat ermee tegen de zak: wat maak je dan?', answer: 'de vuist', accept: ['vuist', 'een vuist'] },
        { nl: 'Het deel van je gezicht boven je ogen en je wenkbrauwen.', answer: 'het voorhoofd', accept: ['voorhoofd'] },
        { nl: 'Je knie en je elleboog zijn er twee van.', answer: 'het gewricht', accept: ['gewricht', 'een gewricht', 'de gewrichten', 'gewrichten'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Tom gaat naar de sportschool. Hij wil gezond blijven.', task: 'Zeg het in één zin, met om … te', answer: 'Tom gaat naar de sportschool om gezond te blijven.', accept: ['Om gezond te blijven gaat Tom naar de sportschool.', 'Om gezond te blijven, gaat Tom naar de sportschool.'] },
        { nl: 'Je moet niet snel gaan.', task: 'Zeg het anders, met hoeven', answer: 'Je hoeft niet snel te gaan.', accept: ['Jij hoeft niet snel te gaan.'] },
        { nl: 'Je moet een handdoek meenemen.', task: 'Zeg het als een opdracht, zonder je', answer: 'Neem een handdoek mee!', accept: ['Neem een handdoek mee.', 'Neem altijd een handdoek mee!', 'Neem altijd een handdoek mee.'] },
        { nl: 'Tom sport vandaag niet. Zijn duim doet pijn.', task: 'Zeg het in één zin, met omdat', answer: 'Tom sport vandaag niet omdat zijn duim pijn doet.', accept: ['Tom sport vandaag niet, omdat zijn duim pijn doet.', 'Omdat zijn duim pijn doet, sport Tom vandaag niet.', 'Tom sport niet vandaag omdat zijn duim pijn doet.', 'Omdat zijn duim pijn doet, sport Tom niet vandaag.'] },
        { nl: 'De spier doet pijn.', task: 'Zeg het in het meervoud', answer: 'De spieren doen pijn.', accept: [] },
        { nl: 'Tom is blij. Sport is goed voor je hersenen.', task: 'Zeg het in één zin, met want', answer: 'Tom is blij, want sport is goed voor je hersenen.', accept: ['Tom is blij want sport is goed voor je hersenen.'] },
      ],
    },
  ],
};
