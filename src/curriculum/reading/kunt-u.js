// Lesson 99 · B1 · kunt-u — Kunt u mij even helpen?
// Reading part: the letter from the gemeente Leuven that tells Tom to register at his new address. Flemish setting; the institution writes u.
export default {
  reading: {
    type: 'reading', title: 'Een brief van de gemeente',
    instruction: 'Exam style, B1: this is the letter Tom finds in his letterbox after moving to Leuven. The municipality writes u. Read it one part at a time and answer in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch what Tom has to do, in which order, and what it costs. Each paragraph’s English and glosses open once its questions are answered.',
    paragraphs: [
      {
        nl: 'Leuven, 3 oktober. Beste meneer, u bent op 15 september verhuisd naar Leuven. Welkom in onze stad! Iedereen die in Leuven komt wonen, moet zich op zijn nieuwe adres inschrijven bij de gemeente. Dat moet binnen acht dagen nadat u verhuisd bent. In deze brief leest u hoe dat gaat, wat u moet meenemen en wat er daarna gebeurt.',
        en: 'Leuven, 3 October. Dear Sir, on 15 September you moved to Leuven. Welcome to our city! Everyone who comes to live in Leuven has to register at their new address with the municipality. That has to happen within eight days after you have moved. In this letter you can read how that works, what you have to bring and what happens afterwards.',
      },
      {
        nl: 'Maak eerst een afspraak. Dat kan op onze website, of u belt ons van maandag tot vrijdag tussen negen en twaalf uur. Het loket in het stadhuis is open van maandag tot vrijdag van negen tot twaalf en op dinsdag ook van twee tot zeven uur ’s avonds. Op zaterdag en zondag is het stadhuis gesloten. Zonder afspraak kunnen wij u niet helpen: dan moet u een andere dag terugkomen.',
        en: 'First make an appointment. You can do that on our website, or you call us from Monday to Friday between nine and twelve. The counter in the town hall is open from Monday to Friday from nine to twelve and on Tuesday also from two to seven in the evening. On Saturday and Sunday the town hall is closed. Without an appointment we cannot help you: then you have to come back another day.',
      },
      {
        nl: 'Wat neemt u mee? Uw identiteitskaart, en uw contract van het huis of het appartement dat u huurt. Woont u bij uw ouders of bij een vriend in huis? Breng dan een brief van hem of haar mee, met naam en handtekening. Een pasfoto hoeft u niet mee te nemen. Wij hebben de foto van uw identiteitskaart al.',
        en: 'What do you bring? Your identity card, and your contract for the house or the flat you rent. Do you live with your parents or with a friend? Then bring a letter from him or her, with name and signature. You do not need to bring a passport photo. We already have the photo from your identity card.',
      },
      {
        nl: 'Aan het loket vult u een formulier in: uw naam, uw vorige adres, uw nieuwe adres, uw telefoonnummer en de namen van de mensen die met u op dit adres wonen. Begrijpt u iets niet? Vraag het aan de bediende; zij legt het u graag uit. Vergeet niet het formulier te ondertekenen: zonder uw handtekening kunnen wij het niet gebruiken.',
        en: 'At the counter you fill in a form: your name, your previous address, your new address, your telephone number and the names of the people who live with you at this address. Is there something you do not understand? Ask the clerk; she will gladly explain it to you. Do not forget to sign the form: without your signature we cannot use it.',
      },
      {
        nl: 'Wat gebeurt er daarna? Binnen twee weken komt een politieagent bij u thuis kijken of u echt op dat adres woont. Hij belt niet eerst, dus doe open als hij aan de deur belt. Bent u niet thuis? Dan laat hij een kaart achter, en u belt hem terug. Als alles goed is, krijgt u van ons een brief. Dan komt u nog eens naar het loket, en wij zetten uw nieuwe adres op uw identiteitskaart. Dat kost 5 euro. Daarna bent u ingeschreven in Leuven.',
        en: 'What happens next? Within two weeks a police officer comes to your home to check whether you really live at that address. He does not phone first, so open the door when he rings. Are you not at home? Then he leaves a card, and you call him back. If everything is in order, you get a letter from us. Then you come to the counter once more, and we put your new address on your identity card. That costs 5 euros. After that you are registered in Leuven.',
      },
      {
        nl: 'Nog meer te doen. Zeg uw nieuwe adres ook aan uw bank, aan uw werkgever en aan uw dokter. Bij het postkantoor kunt u vragen dat zij uw brieven een jaar lang naar uw nieuwe adres sturen. En nog iets: vuilniszakken koopt u in Leuven in de supermarkt, en de vuilniszakken halen wij elke dinsdag op.',
        en: 'More to do. Also tell your bank, your employer and your doctor your new address. At the post office you can ask them to send your letters to your new address for a year. And one more thing: in Leuven you buy rubbish bags at the supermarket, and we collect the rubbish bags every Tuesday.',
      },
      {
        nl: 'Komt u niet binnen een maand? Dan sturen wij u een tweede brief. Komt u daarna nog niet, dan moet u 50 euro betalen. Hebt u een vraag? Bel ons, stuur een mail of kom naar het loket. Wij helpen u graag. Met vriendelijke groeten, de bediende van het loket, gemeente Leuven.',
        en: 'Do you not come within a month? Then we send you a second letter. If you still do not come after that, you have to pay 50 euros. Do you have a question? Call us, send an e-mail or come to the counter. We are glad to help you. Kind regards, the clerk at the counter, municipality of Leuven.',
      },
    ],
    glossary: [
      { nl: 'vriendelijke groeten', en: 'kind regards (met vriendelijke groeten: the usual closing of a letter)' },
    ],
    items: [
      { paragraph: 0, nl: 'Wat wil de gemeente?', choices: ['dat Tom zich op zijn nieuwe adres inschrijft', 'dat Tom naar een andere stad verhuist', 'dat Tom een pasfoto stuurt'], answer: 'dat Tom zich op zijn nieuwe adres inschrijft' },
      { paragraph: 0, nl: 'Hoe snel na het verhuizen moet u zich inschrijven?', answer: 'Binnen acht dagen.', accept: ['Binnen 8 dagen.', 'U moet zich binnen acht dagen inschrijven.', 'Binnen acht dagen nadat u verhuisd bent.', 'Je moet je binnen acht dagen inschrijven.', 'Binnen acht dagen na het verhuizen.'] },
      { paragraph: 1, nl: 'Wanneer is het loket op dinsdag open?', answer: 'Van negen tot twaalf en van twee tot zeven uur ’s avonds.', accept: ['Van negen tot twaalf en van twee tot zeven.', 'Van 9 tot 12 en van 2 tot 7.', 'Op dinsdag is het loket open van negen tot twaalf en van twee tot zeven.', '’s Ochtends van negen tot twaalf en ’s avonds van twee tot zeven.', 'Van negen tot twaalf uur en van twee tot zeven uur.', 'Van 9 tot 12 uur en van 2 tot 7 uur.'] },
      { paragraph: 1, nl: 'Zonder afspraak helpt de bediende u ook.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'U moet een pasfoto meenemen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
      { paragraph: 2, nl: 'Wat moet u meenemen als u bij uw ouders in huis woont?', answer: 'Een brief van hen, met naam en handtekening.', accept: ['Een brief van uw ouders.', 'Een brief van uw ouders, met naam en handtekening.', 'Een brief met naam en handtekening.', 'Een brief van hen.', 'Een brief van mijn ouders met hun naam en handtekening.', 'Dan moet u een brief van uw ouders meenemen.', 'Een brief van je ouders.'] },
      { paragraph: 3, nl: 'Wat mag u niet vergeten op het formulier?', answer: 'Uw handtekening.', accept: ['De handtekening.', 'Mijn handtekening.', 'Het formulier ondertekenen.', 'U mag uw handtekening niet vergeten.', 'U mag niet vergeten het formulier te ondertekenen.', 'Je handtekening.'] },
      { paragraph: 4, nl: 'Waarom komt een politieagent bij u thuis?', choices: ['om te kijken of u echt op dat adres woont', 'om uw identiteitskaart te maken', 'om 5 euro te vragen'], answer: 'om te kijken of u echt op dat adres woont' },
      { paragraph: 4, nl: 'Wat doet de politieagent als u niet thuis bent?', answer: 'Dan laat hij een kaart achter.', accept: ['Hij laat een kaart achter.', 'Hij laat een kaart achter, en u belt hem terug.', 'Hij laat een kaart achter en u belt hem terug.', 'Dan laat hij een kaart achter en belt u hem terug.'] },
      { paragraph: 5, nl: 'Hoe lang stuurt het postkantoor uw brieven naar uw nieuwe adres?', answer: 'Een jaar lang.', accept: ['Een jaar.', 'Eén jaar.', 'Eén jaar lang.', 'Het postkantoor stuurt uw brieven een jaar lang naar uw nieuwe adres.', 'Zij sturen de brieven een jaar lang.', 'Ze sturen de brieven een jaar lang.'] },
      { paragraph: 5, nl: '“Zeg uw nieuwe adres aan uw werkgever”: wie is uw werkgever?', choices: ['het bedrijf waar u werkt', 'de eigenaar van uw huis', 'uw dokter'], answer: 'het bedrijf waar u werkt' },
      { paragraph: 6, nl: 'Wat gebeurt er als u na de tweede brief nog niet komt?', answer: 'Dan moet u 50 euro betalen.', accept: ['U moet 50 euro betalen.', '50 euro betalen.', 'Dan betaalt u 50 euro.', 'U betaalt 50 euro.', '50 euro.', 'Dan moet je 50 euro betalen.'] },
    ],
  },
  dutchOnly: [
    {
      type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
      instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
      items: [
        { nl: 'Het papier dat u invult met uw naam en uw adres.', answer: 'het formulier', accept: ['formulier', 'een formulier'] },
        { nl: 'U schrijft uw naam onder het formulier: dat is uw …', answer: 'de handtekening', accept: ['handtekening', 'een handtekening'] },
        { nl: 'De kleine foto van uw gezicht op uw identiteitskaart.', answer: 'de pasfoto', accept: ['pasfoto', 'een pasfoto'] },
        { nl: 'Hier, in het stadhuis, zit de bediende en helpt zij u.', answer: 'het loket', accept: ['loket', 'een loket', 'aan het loket'] },
        { nl: 'De vrouw of de man die aan het loket werkt.', answer: 'de bediende', accept: ['bediende', 'een bediende'] },
        { nl: 'Leuven, Gent en Antwerpen zijn er drie van; u schrijft zich er in als u verhuist.', answer: 'de gemeente', accept: ['gemeente', 'een gemeente', 'de stad', 'stad'] },
      ],
    },
    {
      type: 'drill', title: 'Zeg het anders',
      instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
      items: [
        { nl: 'Kan je dit formulier invullen?', task: 'Zeg het beleefd, met u en zou', answer: 'Zou u dit formulier kunnen invullen?', accept: ['Zou u dit formulier even kunnen invullen?', 'Zou u dit formulier willen invullen?', 'Zou u dit formulier even willen invullen?'] },
        { nl: 'Ik wil graag een koffie.', task: 'Zeg het beleefd, met zou', answer: 'Ik zou graag een koffie willen.', accept: ['Ik zou graag een koffie willen, alstublieft.', 'Ik zou graag een koffie willen hebben.'] },
        { nl: 'Heb je je identiteitskaart bij je?', task: 'Zeg het met u', answer: 'Heeft u uw identiteitskaart bij u?', accept: ['Hebt u uw identiteitskaart bij u?'] },
        { nl: 'Kan je dat herhalen?', task: 'Zeg het beleefd, met u en even', answer: 'Kunt u dat even herhalen?', accept: ['Kan u dat even herhalen?', 'Zou u dat even kunnen herhalen?', 'Kunt u dat even herhalen, alstublieft?'] },
        { nl: 'Tom gaat naar de gemeente. Hij wil zich inschrijven.', task: 'Zeg het in één zin, met om … te', answer: 'Tom gaat naar de gemeente om zich in te schrijven.', accept: ['Om zich in te schrijven gaat Tom naar de gemeente.', 'Om zich in te schrijven, gaat Tom naar de gemeente.'] },
        { nl: 'Ga zitten.', task: 'Zeg het beleefd, met u en maar', answer: 'Gaat u maar zitten.', accept: ['Gaat u maar zitten, meneer.', 'Gaat u maar zitten, mevrouw.'] },
      ],
    },
  ],
};
