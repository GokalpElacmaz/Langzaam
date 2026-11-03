// Lesson 180 · B2 · b2-ouderen — Opa gaat naar het rusthuis
// Reading part: the information brochure of the care home near Gent where Sofie's grandfather is going (Flemish setting).
const reading = {
  type: 'reading', title: 'Welkom in ons rusthuis',
  instruction: 'Before grandpa moves, Sofie reads the brochure of the care home near Gent that she picked up at the reception (the same text as on the home’s website). Read it one section at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the times, the prices, and what is and is not included.',
  paragraphs: [
    {
      nl: 'Welkom in ons rusthuis. Ons rusthuis ligt buiten het centrum van Gent, in een rustige straat met veel bomen, op tien minuten met de bus van het centrum. Wij hebben 84 kamers voor bejaarden die thuis niet meer alleen kunnen wonen, en zes kamers voor een kort verblijf: na een val of een ziekte, of als de mantelzorger een week vakantie nodig heeft. Hier leest u hoe het leven bij ons is, wat het kost en hoe u zich inschrijft. Hebt u na het lezen nog vragen? Kom dan kijken: elke woensdag om 14 uur geven wij een rondleiding.',
      en: 'Welcome to our care home. Our care home lies outside the centre of Ghent, in a quiet street with many trees, ten minutes by bus from the centre. We have 84 rooms for elderly people who can no longer live alone at home, and six rooms for a short stay: after a fall or an illness, or when the family carer needs a week’s holiday. Here you can read what life with us is like, what it costs and how you enrol. Do you still have questions after reading? Then come and look: every Wednesday at 14 o’clock we give a guided tour.',
    },
    {
      nl: 'De kamers. Elke bewoner heeft een grote eigen kamer, met een bed dat hoger en lager kan, een kast, een tafel, een badkamer met douche en een groot raam op de tuin of op de straat. Wij vragen u om uw eigen stoel, uw eigen foto’s en uw eigen lamp mee te brengen: een kamer wordt pas een thuis als er eigen spullen staan. Een televisie en een telefoon zijn er in elke kamer; een kleine koelkast kunt u huren. Honden en katten mogen niet blijven, maar zij mogen wel op bezoek komen.',
      en: 'The rooms. Every resident has a large room of their own, with a bed that can go higher and lower, a cupboard, a table, a bathroom with a shower and a big window onto the garden or the street. We ask you to bring your own chair, your own photos and your own lamp: a room only becomes a home when there are things of your own in it. There is a television and a telephone in every room; a small fridge can be rented. Dogs and cats may not stay, but they may come to visit.',
    },
    {
      nl: 'Een dag bij ons. Het ontbijt is tussen 8 en 9 uur, in het restaurant van het huis of, als u dat liever hebt, op uw kamer. Om 10 uur is er koffie in de grote zaal, en daarna is er elke dag iets anders: zingen, kaarten, een wandeling in de tuin, een les over de computer, een film. Wij eten ’s middags om 12 uur en ’s avonds om 18 uur. Wie ’s avonds laat nog honger heeft, vindt in de keuken altijd brood, fruit en soep. Elke bewoner kiest wat hij doet: wie liever de hele dag in zijn kamer leest, mag dat. Wij vragen alleen dat u ons zegt wanneer u naar buiten gaat, zodat wij weten waar u bent.',
      en: 'A day with us. Breakfast is between 8 and 9 o’clock, in the home’s restaurant or, if you prefer, in your room. At 10 there is coffee in the big hall, and after that there is something different every day: singing, cards, a walk in the garden, a lesson about the computer, a film. We eat at 12 o’clock at midday and at 18 o’clock in the evening. Anyone who is still hungry late in the evening always finds bread, fruit and soup in the kitchen. Every resident chooses what they do: anyone who would rather read in their room all day may do so. We only ask that you tell us when you go out, so that we know where you are.',
    },
    {
      nl: 'De zorg. Wie bij ons woont, heeft geen thuisverpleging meer nodig: onze verpleegsters en verplegers zijn dag en nacht in huis. Zij helpen met wassen en aankleden, geven medicijnen en meten elke week de bloeddruk. Een dokter komt op maandag en donderdag; u mag ook uw eigen huisarts houden, als die naar het rusthuis wil komen. Voor wie slecht hoort of ziet, is er elke maand een specialist voor de oren en de ogen. Een kapper komt op vrijdag. Wie met een rollator of een wandelstok loopt, kan overal in het gebouw komen: er zijn geen trappen, alleen liften.',
      en: 'Care. Anyone who lives with us no longer needs home nursing: our nurses are in the house day and night. They help with washing and dressing, give medicines and measure blood pressure every week. A doctor comes on Monday and Thursday; you may also keep your own GP, if they are willing to come to the home. For those who hear or see badly, there is a specialist for ears and eyes every month. A hairdresser comes on Friday. Anyone who walks with a walker or a walking stick can get everywhere in the building: there are no stairs, only lifts.',
    },
    {
      nl: 'Zelfstandigheid en familie. Veel bejaarden zijn bang dat zij in een rusthuis alles verliezen wat zij nog kunnen. Bij ons is het niet zo: wie zich kan wassen, wast zich; wie naar de winkel kan, gaat naar de winkel. Onze verpleegsters helpen alleen waar het nodig is. De familie blijft belangrijk. Bezoek is elke dag welkom van 10 tot 20 uur, en kleinkinderen mogen in de tuin spelen. Op zondag kunt u met uw familie in het restaurant van het rusthuis eten; vraag dat wel voor donderdag aan. Twee keer per jaar is er een feest voor de bewoners en hun familie, in juni in de tuin en in december in de grote zaal.',
      en: 'Independence and family. Many elderly people are afraid that in a care home they will lose everything they can still do. With us it is not like that: those who can wash themselves, wash themselves; those who can get to the shop, go to the shop. Our nurses only help where it is needed. The family remains important. Visitors are welcome every day from 10 to 20 o’clock, and grandchildren may play in the garden. On Sunday you can eat with your family in the home’s restaurant; do request that before Thursday. Twice a year there is a party for the residents and their families, in June in the garden and in December in the big hall.',
    },
    {
      nl: 'De prijs. Een kamer kost 68 euro per dag, dus ongeveer 2.070 euro per maand. In die prijs zitten de kamer, alle maaltijden, de was, de zorg door onze verpleegsters en alle lessen, films en feesten. Niet in de prijs zitten de dokter, de medicijnen, de kapper en de koelkast. Wie een laag pensioen heeft, kan bij de gemeente hulp vragen om een deel van de prijs te betalen; wij helpen u met die aanvraag. Een kamer voor een kort verblijf kost 75 euro per dag en kan niet langer dan zestig dagen per jaar.',
      en: 'The price. A room costs 68 euros a day, so about 2,070 euros a month. That price includes the room, all meals, the laundry, the care by our nurses and all lessons, films and parties. Not included are the doctor, the medicines, the hairdresser and the fridge. Anyone with a low pension can ask the municipality for help in paying part of the price; we help you with that application. A room for a short stay costs 75 euros a day and cannot be for longer than sixty days a year.',
    },
    {
      nl: 'Inschrijven. Er zijn nu meer vragen dan kamers, en wie zich vandaag inschrijft, wacht ongeveer vier maanden. Hoe vroeger u zich inschrijft, hoe sneller u een kamer krijgt; inschrijven kost niets, en u mag ook nee zeggen tegen een kamer en wachten op een volgende. Voor de inschrijving hebben wij uw identiteitskaart nodig, een brief van uw huisarts over uw gezondheid en de naam van iemand van uw familie die wij kunnen bellen. Bel ons op 09 123 45 67 of mail naar het rusthuis, en wij maken een afspraak met u en uw familie. Wij kijken ernaar uit u te leren kennen.',
      en: 'Enrolling. There are now more requests than rooms, and anyone who enrols today waits about four months. The earlier you enrol, the sooner you get a room; enrolling costs nothing, and you may also say no to a room and wait for the next one. For the enrolment we need your identity card, a letter from your GP about your health and the name of someone in your family whom we can call. Call us on 09 123 45 67 or e-mail the care home, and we will make an appointment with you and your family. We look forward to getting to know you.',
    },
  ],
  glossary: [
    { nl: 'verblijf', en: 'stay (het verblijf; een kort verblijf: a short stay)' },
    { nl: 'bewoner', en: 'resident (de bewoner)' },
    { nl: 'bewoners', en: 'residents (plural of de bewoner)' },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['de website van een rusthuis', 'een brief van een dokter', 'een artikel over bejaarden'], answer: 'de website van een rusthuis' },
    { paragraph: 0, nl: 'Hoeveel kamers heeft het rusthuis voor bejaarden die thuis niet meer alleen kunnen wonen?', answer: '84 kamers.', accept: ['84.', 'Het heeft 84 kamers.', 'Het rusthuis heeft 84 kamers.', '84 kamers, en zes voor een kort verblijf.', 'Het heeft er 84.'] },
    { paragraph: 0, nl: 'Wanneer is er een rondleiding?', answer: 'Elke woensdag om 14 uur.', accept: ['Op woensdag om 14 uur.', 'Elke woensdag om twee uur.', 'Er is elke woensdag om 14 uur een rondleiding.', 'Woensdag om 14 uur.', 'Elke woensdag om 14 uur is er een rondleiding.'] },
    { paragraph: 1, nl: 'Wat vraagt het rusthuis om mee te brengen?', answer: 'Uw eigen stoel, uw eigen foto’s en uw eigen lamp.', accept: ['Een eigen stoel, foto’s en een lamp.', 'Je eigen stoel, je eigen foto’s en je eigen lamp.', 'Eigen spullen: een stoel, foto’s en een lamp.', 'Uw eigen stoel, foto’s en lamp.', 'Een stoel, foto’s en een lamp.', 'Je eigen stoel, foto’s en lamp.'] },
    { paragraph: 1, nl: 'De hond van opa mag in het rusthuis blijven wonen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 2, nl: 'Wat moet een bewoner doen als hij naar buiten gaat?', choices: ['zeggen dat hij weggaat', 'een verpleegster meenemen', 'voor 18 uur terug zijn'], answer: 'zeggen dat hij weggaat' },
    { paragraph: 3, nl: 'Op welke dagen komt de dokter?', answer: 'Op maandag en donderdag.', accept: ['Maandag en donderdag.', 'De dokter komt op maandag en donderdag.', 'Op maandag en op donderdag.', 'Hij komt op maandag en donderdag.'] },
    { paragraph: 3, nl: 'Waarom kan iemand met een rollator overal in het gebouw komen?', choices: ['omdat er geen trappen zijn, alleen liften', 'omdat de verpleegsters helpen', 'omdat het gebouw klein is'], answer: 'omdat er geen trappen zijn, alleen liften' },
    { paragraph: 4, nl: 'Wanneer helpen de verpleegsters?', answer: 'Alleen waar het nodig is.', accept: ['Alleen als het nodig is.', 'Zij helpen alleen waar het nodig is.', 'Ze helpen alleen als het nodig is.', 'Waar het nodig is.', 'Alleen waar het nodig is, niet met alles.', 'Als het nodig is.'] },
    { paragraph: 4, nl: 'Tot wanneer moet u het eten met de familie op zondag aanvragen?', answer: 'Voor donderdag.', accept: ['U moet dat voor donderdag aanvragen.', 'Tot donderdag.', 'Je moet het voor donderdag vragen.', 'Dat moet voor donderdag.', 'Voor donderdag aanvragen.'] },
    { paragraph: 5, nl: 'Wat zit niet in de prijs?', choices: ['de dokter, de medicijnen en de kapper', 'de maaltijden en de was', 'de zorg door de verpleegsters'], answer: 'de dokter, de medicijnen en de kapper' },
    { paragraph: 5, nl: 'Hoeveel kost een kamer voor een kort verblijf per dag?', answer: '75 euro per dag.', accept: ['75 euro.', 'Een kamer voor een kort verblijf kost 75 euro per dag.', '75 euro per dag, voor niet langer dan zestig dagen per jaar.', 'Die kost 75 euro per dag.'] },
    { paragraph: 6, nl: 'Wat heeft het rusthuis nodig voor de inschrijving?', answer: 'Uw identiteitskaart, een brief van uw huisarts over uw gezondheid en de naam van iemand van uw familie.', accept: ['Een identiteitskaart, een brief van de huisarts en de naam van iemand van de familie.', 'Je identiteitskaart, een brief van je huisarts en de naam van iemand van je familie.', 'Een identiteitskaart, een brief van de huisarts en een naam van de familie.', 'De identiteitskaart, een brief van de huisarts en de naam van iemand van de familie die zij kunnen bellen.', 'Uw identiteitskaart, een brief van uw huisarts en de naam van iemand van uw familie.', 'De identiteitskaart, een brief van de huisarts over de gezondheid en de naam van iemand van de familie.'] },
    { paragraph: 6, nl: 'Wat wil het rusthuis zeggen met: hoe vroeger u zich inschrijft, hoe sneller u een kamer krijgt?', choices: ['wacht niet te lang met inschrijven', 'de kamers zijn snel klaar', 'inschrijven gaat snel'], answer: 'wacht niet te lang met inschrijven' },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
    items: [
      { nl: 'Hoe heet het huis waar oude mensen wonen die thuis niet meer alleen kunnen wonen?', answer: 'het rusthuis', accept: ['rusthuis', 'een rusthuis'] },
      { nl: 'Hoe heet het kleine apparaat in je oor waarmee je beter hoort?', answer: 'het gehoorapparaat', accept: ['gehoorapparaat', 'een gehoorapparaat'] },
      { nl: 'Waarmee loopt een oude man die niet goed meer kan lopen? Hij houdt het met twee handen vast, en het rijdt voor hem uit als een kleine kinderwagen zonder baby.', answer: 'de rollator', accept: ['rollator', 'een rollator', 'met een rollator'] },
      { nl: 'Hoe heet iemand uit de familie die voor een oude vader of moeder zorgt die ziek is, zonder loon?', answer: 'de mantelzorger', accept: ['mantelzorger', 'een mantelzorger'] },
      { nl: 'Hoe heet het papier waarin iemand schrijft wie zijn huis en zijn geld krijgt als hij er niet meer is?', answer: 'het testament', accept: ['testament', 'een testament'] },
      { nl: 'Hoe heet het kind van je kind?', answer: 'het kleinkind', accept: ['kleinkind', 'een kleinkind'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'De verpleegster helpt opa met wassen.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Opa wordt door de verpleegster met wassen geholpen.', accept: ['Opa wordt met wassen geholpen door de verpleegster.', 'Opa wordt door de verpleegster geholpen met wassen.', 'Opa wordt geholpen met wassen door de verpleegster.'] },
      { nl: 'De kleinkinderen hebben de wandelstok geërfd.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De wandelstok is door de kleinkinderen geërfd.', accept: ['De wandelstok is geërfd door de kleinkinderen.', 'De wandelstok werd door de kleinkinderen geërfd.', 'De wandelstok werd geërfd door de kleinkinderen.'] },
      { nl: 'Opa viel in de badkamer. Daarna ging hij naar het rusthuis.', task: 'Zeg het in één zin, met nadat', answer: 'Nadat opa in de badkamer was gevallen, ging hij naar het rusthuis.', accept: ['Opa ging naar het rusthuis nadat hij in de badkamer was gevallen.', 'Nadat opa in de badkamer gevallen was, ging hij naar het rusthuis.', 'Opa ging naar het rusthuis, nadat hij in de badkamer was gevallen.', 'Nadat hij in de badkamer was gevallen, ging opa naar het rusthuis.'] },
      { nl: 'Dit is het rusthuis. Opa woont er sinds maart.', task: 'Zeg het in één zin, met waar', answer: 'Dit is het rusthuis waar opa sinds maart woont.', accept: ['Dit is het rusthuis, waar opa sinds maart woont.'] },
      { nl: 'Opa zei: “Ik wil mijn zelfstandigheid niet verliezen.”', task: 'Zeg het in de indirecte rede, met zei dat', answer: 'Opa zei dat hij zijn zelfstandigheid niet wilde verliezen.', accept: ['Opa zei dat hij zijn zelfstandigheid niet wil verliezen.'] },
      { nl: 'Opa heeft een gehoorapparaat. Toch is hij bijna doof.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel opa een gehoorapparaat heeft, is hij bijna doof.', accept: ['Opa is bijna doof, hoewel hij een gehoorapparaat heeft.', 'Hoewel opa een gehoorapparaat heeft, is hij toch bijna doof.', 'Opa is bijna doof hoewel hij een gehoorapparaat heeft.'] },
    ],
  },
];

export default { reading, dutchOnly };
