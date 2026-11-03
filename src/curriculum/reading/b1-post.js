// Lesson 119 · B1 · b1-post — Post voor Lotte
// Reading part: the note the post office leaves for Lotte about a parcel from Emma that could not be delivered (Flemish setting).
export default {
  reading: {
    type: 'reading', title: 'Een pakje voor u',
    instruction: 'A few days after the postman’s Saturday visit, Lotte finds a letter from the post office in her letterbox: a parcel from Emma could not be delivered. Read it one paragraph at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Each paragraph’s English opens once its questions are answered. Watch the dates, the three options and every passive.',
    paragraphs: [
      {
        nl: 'Geachte mevrouw, op donderdag 6 november om 11.20 uur is onze postbode bij u aan de deur geweest met een pakje. Er was niemand thuis, en het pakje was te groot voor uw brievenbus. Daarom hebben wij het pakje meegenomen naar het postkantoor. In deze brief leest u waar uw pakje nu is, hoe u het kunt krijgen en wat u moet meenemen.',
        en: 'Dear Madam, on Thursday 6 November at 11.20 our postman was at your door with a parcel. There was nobody at home, and the parcel was too big for your letterbox. That is why we took the parcel along to the post office. In this letter you can read where your parcel is now, how you can get it and what you need to bring.',
      },
      {
        nl: 'Het pakje werd verstuurd uit Spanje. De afzender is Emma. Het pakje is groot en zwaar: bijna twee kilo. Het nummer van het pakje is 7391 2246 0018. Met dat nummer kunt u op onze website zien waar het pakje is en wanneer het bezorgd wordt. Het pakje is niet aangetekend; u hoeft dus niet te tekenen als u het ontvangt.',
        en: 'The parcel was sent from Spain. The sender is Emma. The parcel is big and heavy: almost two kilos. The number of the parcel is 7391 2246 0018. With that number you can see on our website where the parcel is and when it will be delivered. The parcel is not registered; so you do not have to sign when you receive it.',
      },
      {
        nl: 'Wat kunt u doen? Kies een van deze drie. Eén: u haalt het pakje af in het postkantoor. Twee: u kiest op onze website een nieuwe dag, en de postbode komt dan nog een keer. Dat kost niets. Drie: de postbode geeft het pakje aan een buurman of een buurvrouw. Schrijf dan de naam en het adres van die buurman of buurvrouw op het formulier onder deze brief, en hang het formulier aan uw voordeur.',
        en: 'What can you do? Choose one of these three. One: you collect the parcel at the post office. Two: you choose a new day on our website, and the postman comes once more. That costs nothing. Three: the postman gives the parcel to a neighbour. In that case write the name and the address of that neighbour on the form at the bottom of this letter, and hang the form on your front door.',
      },
      {
        nl: 'Haalt u het pakje af in het postkantoor? Dan moet u deze brief en uw identiteitskaart meenemen. Haalt iemand anders het pakje voor u af? Dan heeft hij of zij deze brief nodig, uw identiteitskaart en zijn of haar eigen identiteitskaart. Het pakje blijft veertien dagen in het postkantoor, tot en met 20 november. Daarna wordt het teruggestuurd naar de afzender, en de afzender moet dan nog een keer betalen om het pakje te versturen.',
        en: 'Are you collecting the parcel at the post office? Then you must bring this letter and your identity card. Is someone else collecting the parcel for you? Then he or she needs this letter, your identity card and his or her own identity card. The parcel stays at the post office for fourteen days, up to and including 20 November. After that it is sent back to the sender, and the sender then has to pay once more to send the parcel.',
      },
      {
        nl: 'Er is ook een aangetekende brief voor u. Die brief komt van een bedrijf in Leuven. Een aangetekende brief geven wij aan de ontvanger, en aan niemand anders; u moet tekenen als u hem ontvangt. Een aangetekende brief kan niet bij een buurman bezorgd worden. Ook deze brief blijft veertien dagen in het postkantoor. Komt u hem niet halen, dan gaat hij terug naar het bedrijf.',
        en: 'There is also a registered letter for you. That letter comes from a company in Leuven. A registered letter we give to the addressee, and to nobody else; you must sign when you receive it. A registered letter cannot be delivered to a neighbour. This letter too stays at the post office for fourteen days. If you do not come and collect it, it goes back to the company.',
      },
      {
        nl: 'Nog dit. Werkt u, en bent u vaak niet thuis? Op onze website kunt u uw gsm-nummer invullen. Dan sturen wij u een sms als de postbode komt, en kunt u meteen een andere dag of een ander adres kiezen. Zo hoeft u nooit naar het postkantoor te komen voor een pakje. Hebt u een vraag? Bel ons op 02 201 23 45, van maandag tot vrijdag van acht tot zeven uur en op zaterdag tot twaalf uur. Met vriendelijke groeten, het postkantoor van Leuven.',
        en: 'One more thing. Do you work, and are you often not at home? On our website you can fill in your mobile number. Then we send you a text message when the postman is coming, and you can choose another day or another address straight away. That way you never have to come to the post office for a parcel. Do you have a question? Call us on 02 201 23 45, Monday to Friday from eight to seven and on Saturday until twelve. Kind regards, the Leuven post office.',
      },
    ],
    items: [
      { paragraph: 0, nl: 'Waarom schrijft het postkantoor deze brief?', choices: ['Een pakje kon niet bezorgd worden.', 'Lotte heeft een pakje verstuurd.', 'De postbode is ziek.'], answer: 'Een pakje kon niet bezorgd worden.' },
      { paragraph: 0, nl: 'Waarom heeft de postbode het pakje niet in de brievenbus gedaan?', answer: 'Omdat het pakje te groot was voor de brievenbus.', accept: ['Het pakje was te groot.', 'Omdat het te groot was.', 'Het was te groot voor de brievenbus.', 'Omdat er niemand thuis was en het pakje te groot was.', 'Omdat het pakje te groot was.'] },
      { paragraph: 1, nl: 'Wie is de afzender van het pakje, en uit welk land komt het?', answer: 'Emma is de afzender, en het pakje komt uit Spanje.', accept: ['Emma, uit Spanje.', 'Emma. Het komt uit Spanje.', 'De afzender is Emma en het komt uit Spanje.', 'Emma, en het komt uit Spanje.', 'Het pakje komt van Emma uit Spanje.'] },
      { paragraph: 1, nl: 'Lotte moet tekenen als zij het pakje ontvangt.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Wat kost het als de postbode nog een keer komt?', answer: 'Dat kost niets.', accept: ['Niets.', 'Het kost niets.', 'Dat kost niets', 'Nul euro.'] },
      { paragraph: 2, nl: 'Wat moet Lotte doen als de postbode het pakje aan de buurvrouw mag geven?', answer: 'De naam en het adres van de buurvrouw op het formulier schrijven en het formulier aan haar voordeur hangen.', accept: ['Het formulier invullen en aan de voordeur hangen.', 'Zij schrijft de naam en het adres van de buurvrouw op het formulier en hangt het aan de voordeur.', 'Het formulier aan haar voordeur hangen.', 'De naam en het adres van de buurvrouw op het formulier schrijven.', 'Ze moet het formulier invullen en aan de voordeur hangen.', 'Het formulier invullen en aan de deur hangen.'] },
      { paragraph: 3, nl: 'Wat moet Lotte meenemen naar het postkantoor?', answer: 'Deze brief en haar identiteitskaart.', accept: ['De brief en haar identiteitskaart.', 'Haar identiteitskaart en de brief.', 'Zij moet de brief en haar identiteitskaart meenemen.', 'De brief en de identiteitskaart.', 'Haar identiteitskaart en deze brief.'] },
      { paragraph: 3, nl: 'Wat gebeurt er met het pakje na 20 november?', answer: 'Dan wordt het teruggestuurd naar de afzender.', accept: ['Het wordt teruggestuurd naar de afzender.', 'Het gaat terug naar de afzender.', 'Het wordt teruggestuurd naar Emma.', 'Het gaat terug naar Emma.', 'Het wordt teruggestuurd.', 'Dan gaat het terug naar Spanje.'] },
      { paragraph: 4, nl: 'De aangetekende brief kan bij de buurman bezorgd worden.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 4, nl: 'Van wie komt de aangetekende brief?', answer: 'Van een bedrijf in Leuven.', accept: ['Een bedrijf in Leuven.', 'Van een bedrijf.', 'Die komt van een bedrijf in Leuven.', 'De brief komt van een bedrijf in Leuven.'] },
      { paragraph: 5, nl: 'Wat bedoelt het postkantoor met “Zo hoeft u nooit naar het postkantoor te komen”?', choices: ['Met een sms kiest u meteen een andere dag of een ander adres.', 'Het postkantoor is gesloten.', 'De postbode komt nooit meer.'], answer: 'Met een sms kiest u meteen een andere dag of een ander adres.' },
      { paragraph: 5, nl: 'Tot hoe laat kan je op zaterdag bellen?', answer: 'Tot twaalf uur.', accept: ['Tot 12 uur.', 'Op zaterdag tot twaalf uur.', 'Je kan tot twaalf uur bellen.', 'Tot twaalf uur ’s middags.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Hoe heet de man of de vrouw die een brief of een pakje verstuurt?', answer: 'de afzender', accept: ['afzender', 'een afzender'] },
        { nl: 'Hoe heet de man of de vrouw die een brief of een pakje krijgt?', answer: 'de ontvanger', accept: ['ontvanger', 'een ontvanger'] },
        { nl: 'Hoe heet het kleine papier dat je op een envelop plakt voordat je hem verstuurt?', answer: 'de postzegel', accept: ['postzegel', 'een postzegel'] },
        { nl: 'Hoe heet de kaart met een foto die je van op vakantie verstuurt?', answer: 'de briefkaart', accept: ['briefkaart', 'een briefkaart'] },
        { nl: 'Hoe heet in België de kleine telefoon die je in je zak draagt?', answer: 'de gsm', accept: ['gsm', 'een gsm'] },
        { nl: 'Hoe heet het papier waar je een brief in doet voordat je hem verstuurt?', answer: 'de envelop', accept: ['envelop', 'een envelop'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'De postbode bezorgt het pakje.', task: 'Zeg het in de verleden tijd, met heeft', answer: 'De postbode heeft het pakje bezorgd.', accept: ['De postbode heeft het pakje bezorgd'] },
        { nl: 'Lotte belt haar moeder terug.', task: 'Zeg het in de verleden tijd, met heeft', answer: 'Lotte heeft haar moeder teruggebeld.', accept: ['Zij heeft haar moeder teruggebeld.', 'Ze heeft haar moeder teruggebeld.'] },
        { nl: 'Lotte geeft de brief aan Tom.', task: 'Zeg het anders, met hem', answer: 'Lotte geeft hem de brief.', accept: ['Zij geeft hem de brief.', 'Ze geeft hem de brief.', 'Lotte geeft de brief aan hem.'] },
        { nl: 'Emma stuurt een briefkaart. Op de briefkaart staat een foto van de zee.', task: 'Zeg het in één zin, met waarop', answer: 'Emma stuurt een briefkaart waarop een foto van de zee staat.', accept: ['Emma stuurt een briefkaart waar een foto van de zee op staat.'] },
        { nl: 'Lotte neemt de telefoon niet op.', task: 'Zeg het in de verleden tijd, met heeft', answer: 'Lotte heeft de telefoon niet opgenomen.', accept: ['Zij heeft de telefoon niet opgenomen.', 'Ze heeft de telefoon niet opgenomen.'] },
        { nl: 'De postbode gaf Lotte een pakje van de ouders van Bram.', task: 'Zeg het anders, met haar', answer: 'De postbode gaf haar een pakje van de ouders van Bram.', accept: ['De postbode gaf haar een pakje van de ouders van Bram'] },
      ],
    },
  ],
};
