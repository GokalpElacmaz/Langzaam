// Lesson 175 · B2 · b2-verzekering — Water door het plafond
// Reading part: two letters from Bram's insurer, the first refusing the claim, the second accepting it (Flemish setting, Leuven).
const reading = {
  type: 'reading', title: 'Twee brieven van de verzekeraar',
  instruction: 'After the water damage, Bram gets two letters from his insurer: the first, in February, refuses his claim; the second, a month later, comes after he has written back. Read the letters one paragraph at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the dates, the amounts and the reasons the insurer gives.',
  paragraphs: [
    {
      nl: 'Leuven, 12 februari. Geachte heer Claes, wij hebben uw melding van 2 februari goed ontvangen. U meldt waterschade in de badkamer van uw woning: water op het plafond, een kapotte kast en een natte muur. U schrijft ook dat de schade op zondag 1 februari begon en dat u ons de dag daarna hebt gebeld. Uw dossier heeft het nummer 4471; wilt u dat nummer in elke brief en elke mail aan ons schrijven? Wij hebben uw polis gelezen en uw foto’s gezien, en wij moeten u zeggen dat wij dit schadegeval niet kunnen vergoeden.',
      en: 'Leuven, 12 February. Dear Mr Claes, we have duly received your notification of 2 February. You report water damage in the bathroom of your home: water on the ceiling, a broken cupboard and a wet wall. You also write that the damage began on Sunday 1 February and that you called us the day after. Your file has the number 4471; would you write that number in every letter and every e-mail to us? We have read your policy and seen your photos, and we have to tell you that we cannot pay for this claim.',
    },
    {
      nl: 'De reden is de volgende. Uit uw melding begrijpen wij dat het water niet uit uw eigen leidingen komt, maar uit het appartement van uw buren boven u. Daar is een lek in de badkamer. Volgens artikel 7 van uw polis dekt uw brandverzekering alleen schade die in uw eigen woning begint. Schade door een lek bij iemand anders in het gebouw valt onder de aansprakelijkheid van die mensen en onder hun verzekering. U neemt dus het best contact op met uw buren en met hun verzekeraar, en u geeft hun het nummer van uw dossier.',
      en: 'The reason is the following. From your notification we understand that the water does not come from your own pipes, but from the flat of your neighbours above you. There is a leak in the bathroom there. According to article 7 of your policy, your fire insurance only covers damage that starts in your own home. Damage from a leak at someone else’s in the building falls under the liability of those people and under their insurance. So you had best contact your neighbours and their insurer, and give them the number of your file.',
    },
    {
      nl: 'Wij begrijpen dat dit antwoord niet is wat u hoopte. Als u het niet eens bent met ons antwoord, kunt u binnen dertig dagen met een brief antwoorden. Stuur dan alles mee wat bij uw vraag hoort: foto’s, de factuur van de loodgieter en, als u die hebt, een verklaring van uw buren. Uw dossier blijft open tot 15 maart. Met vriendelijke groeten, de dienst schadegevallen.',
      en: 'We understand that this answer is not what you hoped for. If you do not agree with our answer, you can reply by letter within thirty days. Then send along everything that belongs with your request: photos, the plumber’s invoice and, if you have one, a statement from your neighbours. Your file stays open until 15 March. Kind regards, the claims department.',
    },
    {
      nl: 'Leuven, 9 maart. Geachte heer Claes, in uw brief van 20 februari vraagt u ons om uw dossier 4471 nog eens te onderzoeken. U schrijft dat de verzekeraar van uw buren wel zegt dat hij moet betalen, maar dat hij pas betaalt als een expert de schade heeft gezien, en dat u nu al vijf weken zonder badkamer zit. U vraagt of wij de schade niet eerst kunnen vergoeden en het geld daarna van de verzekeraar van uw buren kunnen krijgen. Wij hebben uw dossier nog eens onderzocht, en wij hebben goed nieuws.',
      en: 'Leuven, 9 March. Dear Mr Claes, in your letter of 20 February you ask us to look into your file 4471 once more. You write that your neighbours’ insurer does say that it has to pay, but that it only pays once an assessor has seen the damage, and that you have now been without a bathroom for five weeks. You ask whether we could not pay for the damage first and get the money from your neighbours’ insurer afterwards. We have looked into your file once more, and we have good news.',
    },
    {
      nl: 'In uw polis staat sinds vorig jaar een nieuwe dekking, die u misschien niet kende: de dekking “snelle hulp”. Die dekking zegt dat wij een schadegeval van minder dan 5.000 euro eerst vergoeden als de aansprakelijkheid bij iemand anders ligt, en dat wij het geld daarna bij de andere verzekeraar halen. Onze expert is op 4 maart bij u geweest. Hij heeft de schade gezien, uw foto’s naast de schade gelegd en de waarde van de kapotte spullen berekend. Zijn verslag zit in de bijlage.',
      en: 'Since last year your policy contains a new cover, which you may not have known: the “quick help” cover. That cover says that we pay for a claim of less than 5,000 euros first if the liability lies with someone else, and that we then collect the money from the other insurer. Our assessor visited you on 4 March. He saw the damage, laid your photos next to the damage and calculated the value of the broken things. His report is in the attachment.',
    },
    {
      nl: 'De expert komt tot de volgende bedragen. Het plafond weer schilderen: 640 euro. De kast vervangen: 380 euro, want de kast was zes jaar oud en wij vergoeden niet de prijs van een nieuwe kast, maar de waarde op de dag van de schade. De natte muur droog maken en herstellen: 920 euro. De factuur van de loodgieter, 150 euro, betalen wij niet, want die loodgieter heeft het lek bij uw buren gerepareerd, en dat is hun kost. Samen vergoeden wij dus 1.940 euro. Van dat bedrag betalen wij 250 euro niet: dat is het deel van elk schadegeval dat u volgens uw polis altijd betaalt.',
      en: 'The assessor arrives at the following amounts. Repainting the ceiling: 640 euros. Replacing the cupboard: 380 euros, because the cupboard was six years old and we do not pay the price of a new cupboard, but the value on the day of the damage. Drying and repairing the wet wall: 920 euros. The plumber’s invoice, 150 euros, we do not pay, because that plumber repaired the leak at your neighbours’, and that is their cost. In total we therefore pay 1,940 euros. Of that amount we do not pay 250 euros: that is the part of every claim that you always pay according to your policy.',
    },
    {
      nl: 'Wij betalen 1.690 euro binnen tien dagen op uw bankrekening. U hoeft daarvoor niets meer te doen. Wilt u wel de facturen van de schilder en van het herstel van de muur bewaren? Wij kunnen ze later nog vragen. Nog iets: kijk elk jaar of uw inboedel nog goed verzekerd is. Veel mensen kopen nieuwe spullen, maar veranderen de waarde in hun polis nooit. Dan is de vergoeding bij een brand of een lek te laag. Hebt u nog vragen? Bel ons dan op 016 98 76 54, van maandag tot vrijdag. Met vriendelijke groeten, de dienst schadegevallen.',
      en: 'We will pay 1,690 euros into your bank account within ten days. You do not need to do anything more for that. Would you, though, keep the invoices of the painter and of the repair of the wall? We may still ask for them later. One more thing: check every year whether your contents are still well insured. Many people buy new things but never change the value in their policy. Then the compensation after a fire or a leak is too low. Do you have any questions? Then call us on 016 98 76 54, Monday to Friday. Kind regards, the claims department.',
    },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['twee brieven van een verzekeraar', 'een polis', 'een brief van Bram aan zijn buren'], answer: 'twee brieven van een verzekeraar' },
    { paragraph: 0, nl: 'Wat moet Bram in elke brief en elke mail aan de verzekeraar schrijven?', answer: 'Het nummer van zijn dossier, 4471.', accept: ['Het nummer van zijn dossier.', 'Nummer 4471.', '4471.', 'Hij moet het nummer van zijn dossier schrijven.', 'Het nummer 4471.', 'Het nummer van het dossier.'] },
    { paragraph: 1, nl: 'Waarom vergoedt de verzekeraar de schade eerst niet?', choices: ['omdat het lek bij de buren begon', 'omdat Bram geen foto’s stuurde', 'omdat Bram te laat belde'], answer: 'omdat het lek bij de buren begon' },
    { paragraph: 1, nl: 'Wat kan Bram volgens de verzekeraar het best doen?', answer: 'Contact opnemen met zijn buren en met hun verzekeraar.', accept: ['Hij neemt het best contact op met zijn buren en met hun verzekeraar.', 'Contact opnemen met zijn buren en hun verzekeraar.', 'Met zijn buren en met hun verzekeraar contact opnemen.', 'Contact opnemen met de buren en hun verzekeraar, en hun het nummer van zijn dossier geven.', 'Hij kan het best contact opnemen met zijn buren.', 'Contact opnemen met de buren en met hun verzekeraar.'] },
    { paragraph: 2, nl: 'Hoeveel tijd heeft Bram om met een brief te antwoorden?', answer: 'Dertig dagen.', accept: ['30 dagen.', 'Hij heeft dertig dagen.', 'Binnen dertig dagen.', 'Een maand.', 'Hij kan binnen dertig dagen antwoorden.', 'Hij heeft 30 dagen.'] },
    { paragraph: 2, nl: 'De buren van Bram hebben al een verklaring geschreven.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Staat er niet' },
    { paragraph: 3, nl: 'Hoe lang zit Bram al zonder badkamer?', answer: 'Al vijf weken.', accept: ['Vijf weken.', 'Hij zit al vijf weken zonder badkamer.', '5 weken.', 'Al 5 weken.', 'Hij zit al 5 weken zonder badkamer.'] },
    { paragraph: 3, nl: 'Wat vraagt Bram in zijn brief van 20 februari?', choices: ['dat zijn verzekeraar de schade eerst vergoedt', 'dat de buren een nieuwe badkamer betalen', 'dat de expert sneller komt'], answer: 'dat zijn verzekeraar de schade eerst vergoedt' },
    { paragraph: 4, nl: 'Welke schadegevallen vergoedt de verzekeraar eerst, met de dekking “snelle hulp”?', answer: 'Schadegevallen van minder dan 5.000 euro waarbij de aansprakelijkheid bij iemand anders ligt.', accept: ['Schadegevallen van minder dan 5.000 euro.', 'Een schadegeval van minder dan 5.000 euro als de aansprakelijkheid bij iemand anders ligt.', 'Schadegevallen van minder dan 5000 euro.', 'Een schadegeval van minder dan 5.000 euro.', 'Schade van minder dan 5.000 euro als de aansprakelijkheid bij iemand anders ligt.', 'Schadegevallen van minder dan 5.000 euro als de aansprakelijkheid bij iemand anders ligt.'] },
    { paragraph: 4, nl: 'Wanneer is de expert bij Bram geweest?', answer: 'Op 4 maart.', accept: ['4 maart.', 'De expert is op 4 maart bij Bram geweest.', 'Hij is op 4 maart bij hem geweest.', 'Op vier maart.', 'De expert is op 4 maart bij hem geweest.'] },
    { paragraph: 5, nl: 'Waarom vergoedt de verzekeraar voor de kast maar 380 euro?', choices: ['omdat de kast zes jaar oud was', 'omdat de kast niet kapot was', 'omdat de buren de kast betalen'], answer: 'omdat de kast zes jaar oud was' },
    { paragraph: 5, nl: 'Welk deel van elk schadegeval betaalt Bram volgens zijn polis altijd?', answer: '250 euro.', accept: ['Hij betaalt altijd 250 euro.', '250 euro van elk schadegeval.', 'De eerste 250 euro.', 'Hij betaalt 250 euro.'] },
    { paragraph: 6, nl: 'Wat moet Bram met de facturen van de schilder en van het herstel van de muur doen?', answer: 'Hij moet ze bewaren.', accept: ['Ze bewaren.', 'Bewaren.', 'Hij moet die facturen bewaren.', 'De facturen bewaren, want de verzekeraar kan ze later nog vragen.', 'Hij moet ze bewaren, want de verzekeraar kan ze later nog vragen.', 'Hij moet de facturen bewaren.'] },
    { paragraph: 6, nl: 'Waarom moet je elk jaar kijken of je inboedel nog goed verzekerd is?', choices: ['omdat de vergoeding anders te laag kan zijn', 'omdat de premie dan daalt', 'omdat de polis elk jaar stopt'], answer: 'omdat de vergoeding anders te laag kan zijn' },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
    items: [
      { nl: 'Hoe heet het bedrag dat je elke maand of elk jaar aan je verzekeraar betaalt?', answer: 'de premie', accept: ['premie', 'een premie'] },
      { nl: 'Hoe heet het papier van je verzekering waarin staat wat gedekt is en wat niet?', answer: 'de polis', accept: ['polis', 'een polis'] },
      { nl: 'Hoe heet alles wat in je huis staat: je tafels en stoelen, je kleren, je televisie?', answer: 'de inboedel', accept: ['inboedel'] },
      { nl: 'Hoe heet het gat in een leiding waardoor het water naar buiten komt?', answer: 'het lek', accept: ['lek', 'een lek'] },
      { nl: 'Hoe heet de man of de vrouw die voor de verzekeraar de schade komt zien en de waarde ervan berekent?', answer: 'de expert', accept: ['expert', 'een expert'] },
      { nl: 'Hoe heet het geld dat de verzekeraar je na een schadegeval betaalt?', answer: 'de vergoeding', accept: ['vergoeding', 'een vergoeding'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'De verzekeraar vergoedt de schade.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De schade wordt door de verzekeraar vergoed.', accept: ['De schade wordt vergoed door de verzekeraar.'] },
      { nl: 'De verzekeraar heeft de kast vervangen.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De kast is door de verzekeraar vervangen.', accept: ['De kast is vervangen door de verzekeraar.', 'De kast werd door de verzekeraar vervangen.', 'De kast werd vervangen door de verzekeraar.'] },
      { nl: 'Bram leest de polis. Daarin staat wat gedekt is.', task: 'Zeg het in één zin, met waarin', answer: 'Bram leest de polis, waarin staat wat gedekt is.', accept: ['Bram leest de polis waarin staat wat gedekt is.'] },
      { nl: 'De verzekeraar zei: “Wij kunnen dit schadegeval niet vergoeden.”', task: 'Zeg het in de indirecte rede, met zei dat', answer: 'De verzekeraar zei dat hij dit schadegeval niet kon vergoeden.', accept: ['De verzekeraar zei dat hij dit schadegeval niet kan vergoeden.', 'De verzekeraar zei dat zij dit schadegeval niet konden vergoeden.', 'De verzekeraar zei dat hij het schadegeval niet kon vergoeden.', 'De verzekeraar zei dat zij dit schadegeval niet kunnen vergoeden.'] },
      { nl: 'Het lek begon bij de buren. Daarom ligt de aansprakelijkheid bij hen.', task: 'Zeg het in één zin, met omdat', answer: 'De aansprakelijkheid ligt bij de buren, omdat het lek bij hen begon.', accept: ['Omdat het lek bij de buren begon, ligt de aansprakelijkheid bij hen.', 'De aansprakelijkheid ligt bij de buren omdat het lek bij hen begon.', 'Omdat het lek bij de buren begon, ligt de aansprakelijkheid bij de buren.', 'De aansprakelijkheid ligt bij hen, omdat het lek bij de buren begon.'] },
      { nl: 'Neem een betere verzekering.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou een betere verzekering moeten nemen.', accept: ['Je zou een betere verzekering moeten nemen, Bram.', 'Je zou beter een betere verzekering nemen.'] },
    ],
  },
];

export default { reading, dutchOnly };
