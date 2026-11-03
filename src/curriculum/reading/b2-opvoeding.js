// Lesson 179 · B2 · b2-opvoeding — Een baby en een puber
// Reading part: a parenting advice column in a magazine from the Netherlands — Ines's question and the expert's answer (Dutch setting).
const reading = {
  type: 'reading', title: 'Een baby, een puber en twee moede ouders',
  instruction: 'Ines writes to the parenting column of a family magazine in the Netherlands, and the magazine prints her question with the expert’s answer. Read it one paragraph at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch what the expert advises and why.',
  paragraphs: [
    {
      nl: 'Vraag van een lezer. Wij wonen in Nederland en hebben twee kinderen: een baby van drie maanden en een tiener van veertien. De baby slaapt slecht en huilt veel, en ik geef nog borstvoeding, dus ik ben moe. Mijn man en ik ruziën daardoor meer dan vroeger. Maar het grootste probleem is onze tiener. Sinds de baby er is, praat hij bijna niet meer met ons. Hij zit op zijn kamer met zijn gsm, hij komt te laat aan tafel en hij lacht om onze regels. Als ik zeg dat het bedtijd is, zegt hij dat hij geen kleuter meer is. Mijn ouders zeggen dat wij te streng zijn; mijn schoonmoeder zegt dat wij hem verwennen. Wie heeft gelijk? Ines, 36 jaar.',
      en: 'A reader’s question. We live in the Netherlands and have two children: a three-month-old baby and a teenager of fourteen. The baby sleeps badly and cries a lot, and I am still breastfeeding, so I am tired. Because of that my husband and I argue more than before. But the biggest problem is our teenager. Since the baby arrived, he hardly talks to us any more. He sits in his room with his phone, he comes to the table late and he laughs at our rules. When I say it is bedtime, he says he is not a toddler any more. My parents say we are too strict; my mother-in-law says we spoil him. Who is right? Ines, 36.',
    },
    {
      nl: 'Antwoord. Beste Ines, eerst dit: u bent niet alleen. Een baby en een puber in één huis is voor bijna elk gezin zwaar, en ruzie tussen de ouders hoort daarbij. Een baby van drie maanden slaapt nog niet door; dat verandert bij de meeste kinderen rond zes maanden. Vraag in die tijd hulp: een oppas voor een middag, een dag kinderopvang meer, een oma of opa die met de kinderwagen gaat wandelen. Slaap is belangrijk. Ouders die goed geslapen hebben, maken minder ruzie en hebben meer geduld met een puber.',
      en: 'Answer. Dear Ines, first this: you are not alone. A baby and an adolescent in one house is hard for almost every family, and arguments between the parents are part of it. A three-month-old baby does not sleep through the night yet; with most children that changes around six months. Ask for help in that time: a babysitter for an afternoon, one more day of day care, a grandmother or grandfather who goes for a walk with the pram. Sleep is important. Parents who have slept well argue less and have more patience with an adolescent.',
    },
    {
      nl: 'Dan uw tiener. Wat u beschrijft, doet bijna elke puber, en een nieuwe baby maakt het sterker. Veertien jaar lang was hij het kind van het huis; nu kijkt iedereen naar de baby. Hij doet niet zo omdat hij slecht is, maar omdat hij zoekt wie hij nu is. Dat hij zegt dat hij geen kleuter meer is, is een goed teken: hij wil dat u hem als een grote ziet. Geef hem dat, maar slim.',
      en: 'Then your teenager. What you describe, almost every adolescent does, and a new baby makes it stronger. For fourteen years he was the child of the house; now everyone looks at the baby. He does not act like that because he is bad, but because he is looking for who he is now. That he says he is no longer a toddler is a good sign: he wants you to see him as a big one. Give him that, but cleverly.',
    },
    {
      nl: 'Regels blijven belangrijk, maar het worden andere regels. Een bedtijd van tien uur voor een kind van veertien is streng; de meeste pubers hebben om half elf nog energie en slapen pas later in. Beter is een afspraak over de gsm: na tien uur ligt hij in de keuken, niet in de slaapkamer. Dan slaapt hij sneller. Aan tafel geen gsm, dat blijft; maar vraag hem ook iets, en luister naar het antwoord, ook als het over iets gaat dat u niet kent. Een puber die zich gehoord voelt, komt liever aan tafel.',
      en: 'Rules remain important, but they become different rules. A bedtime of ten o’clock for a fourteen-year-old is strict; most adolescents still have energy at half past ten and only fall asleep later. Better is an agreement about the phone: after ten it lies in the kitchen, not in the bedroom. Then he falls asleep faster. No phone at the table, that stays; but ask him something too, and listen to the answer, even when it is about something you do not know. An adolescent who feels heard comes to the table more willingly.',
    },
    {
      nl: 'Over belonen en straffen. Veel ouders beloven zakgeld als het kind helpt, en nemen het af als het kind niet helpt. Dat werkt kort, maar niet lang: het kind leert dan dat helpen iets is wat je verkoopt. Beter is een vaste taak, de afwas op dinsdag en donderdag, zonder beloning, en een vast zakgeld dat niets met die taak te maken heeft. Als hij een uur met de baby speelt zodat u kunt slapen, mag u wel iets meer geven: niet omdat hij werkte, maar omdat hij u hielp. Dat begrijpt een puber heel goed.',
      en: 'On rewarding and punishing. Many parents promise pocket money if the child helps, and take it away if the child does not help. That works for a short while, but not for long: the child then learns that helping is something you sell. Better is a fixed task, the washing-up on Tuesday and Thursday, without a reward, and a fixed pocket money that has nothing to do with that task. If he plays with the baby for an hour so that you can sleep, you may give something more: not because he worked, but because he helped you. An adolescent understands that very well.',
    },
    {
      nl: 'En oma en opa? Uw ouders vinden u te streng, uw schoonmoeder vindt dat u verwent: zij hebben alle twee een beetje gelijk, en alle twee ook niet, want zij zien elk maar een stuk van de dag. Oma en opa mogen verwennen; dat is hun taak, en kinderen weten dat de regels bij oma en opa anders zijn. Vraag hun wel om niet over uw regels te spreken waar de kinderen bij zijn. Discipline werkt alleen als de twee ouders samen de regels maken, en die regels maakt u, niet uw ouders.',
      en: 'And grandma and grandpa? Your parents find you too strict, your mother-in-law thinks you spoil him: both are a little right, and both also not, because each only sees a piece of the day. Grandma and grandpa may spoil; that is their job, and children know that the rules at grandma and grandpa’s are different. Do ask them not to talk about your rules when the children are present. Discipline only works if the two parents make the rules together, and those rules are made by you, not by your parents.',
    },
    {
      nl: 'Nog iets, als laatste. Plan elke week één uur alleen met uw tiener, zonder baby en zonder gsm: samen naar de winkel, een stuk fietsen, een film. Hij zal zeggen dat hij dat niet nodig heeft. Doe het toch. Over een jaar is de baby een peuter die overal aan zit, en dan hebt u een tiener nodig die aan uw kant staat. De oppas op zaterdag voor u en uw man is even belangrijk: de ouders dragen het gezin, en ouders die samen lachen, ruziën minder.',
      en: 'One more thing, lastly. Plan one hour a week alone with your teenager, without the baby and without phones: to the shop together, a bit of cycling, a film. He will say he does not need it. Do it anyway. In a year the baby will be a toddler who touches everything, and then you will need a teenager who is on your side. The babysitter on Saturday for you and your husband is just as important: the parents carry the family, and parents who laugh together argue less.',
    },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een vraag van een lezer en het antwoord', 'een brief van een school', 'een verslag van een dokter'], answer: 'een vraag van een lezer en het antwoord' },
    { paragraph: 0, nl: 'Waarom is Ines moe?', answer: 'Omdat de baby slecht slaapt en veel huilt, en zij nog borstvoeding geeft.', accept: ['Omdat de baby slecht slaapt.', 'Omdat de baby slecht slaapt en veel huilt.', 'Omdat zij nog borstvoeding geeft.', 'De baby slaapt slecht en huilt veel, en zij geeft nog borstvoeding.', 'Omdat de baby slecht slaapt en zij nog borstvoeding geeft.', 'Omdat de baby slecht slaapt en veel huilt en ze borstvoeding geeft.'] },
    { paragraph: 0, nl: 'De schoonmoeder van Ines vindt dat Ines en haar man te streng zijn.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 1, nl: 'Wanneer verandert het slapen van een baby bij de meeste kinderen?', answer: 'Rond zes maanden.', accept: ['Rond de zes maanden.', 'Bij zes maanden.', 'Als de baby zes maanden is.', 'Rond 6 maanden.', 'Dat verandert rond zes maanden.', 'Rond zes maanden slaapt de baby door.'] },
    { paragraph: 1, nl: 'Waarom moeten de ouders volgens de schrijver goed slapen?', choices: ['omdat zij dan minder ruzie maken en meer geduld hebben', 'omdat de baby dan beter slaapt', 'omdat de oppas dan niet nodig is'], answer: 'omdat zij dan minder ruzie maken en meer geduld hebben' },
    { paragraph: 2, nl: 'Waarom doet de tiener zo, volgens de schrijver?', answer: 'Omdat hij zoekt wie hij nu is.', accept: ['Hij zoekt wie hij nu is.', 'Omdat hij zoekt wie hij is.', 'Niet omdat hij slecht is, maar omdat hij zoekt wie hij nu is.', 'Omdat hij wil weten wie hij nu is.', 'Omdat iedereen nu naar de baby kijkt en hij zoekt wie hij is.'] },
    { paragraph: 2, nl: 'Wat is volgens de schrijver een goed teken?', choices: ['dat de tiener zegt dat hij geen kleuter meer is', 'dat de tiener op zijn kamer zit', 'dat de tiener lacht om de regels'], answer: 'dat de tiener zegt dat hij geen kleuter meer is' },
    { paragraph: 3, nl: 'Waar ligt de gsm na tien uur, volgens de schrijver?', answer: 'In de keuken, niet in de slaapkamer.', accept: ['In de keuken.', 'De gsm ligt na tien uur in de keuken.', 'Niet in de slaapkamer, maar in de keuken.', 'In de keuken en niet in de slaapkamer.', 'Hij ligt in de keuken.'] },
    { paragraph: 3, nl: 'Wat vindt de schrijver van een bedtijd van tien uur voor een kind van veertien?', choices: ['te streng', 'goed', 'te laat'], answer: 'te streng' },
    { paragraph: 4, nl: 'Waarom werkt zakgeld als beloning niet lang?', answer: 'Omdat het kind dan leert dat helpen iets is wat je verkoopt.', accept: ['Het kind leert dan dat helpen iets is wat je verkoopt.', 'Omdat het kind leert dat helpen iets is wat je verkoopt.', 'Omdat het kind dan denkt dat helpen iets is wat je verkoopt.', 'Het kind leert dat je helpen verkoopt.', 'Omdat het kind leert dat helpen iets is dat je verkoopt.'] },
    { paragraph: 4, nl: 'Wanneer mag Ines haar tiener wel iets meer geven?', answer: 'Als hij een uur met de baby speelt zodat zij kan slapen.', accept: ['Als hij met de baby speelt zodat zij kan slapen.', 'Als hij een uur met de baby speelt.', 'Als hij haar helpt met de baby.', 'Als hij met de baby speelt en zij kan slapen.', 'Als hij een uur met de baby speelt, zodat Ines kan slapen.', 'Als hij haar helpt.'] },
    { paragraph: 5, nl: 'Wie heeft gelijk: de ouders van Ines of haar schoonmoeder?', choices: ['alle twee een beetje', 'de ouders van Ines', 'de schoonmoeder'], answer: 'alle twee een beetje' },
    { paragraph: 5, nl: 'Wat mogen oma en opa niet doen?', answer: 'Over de regels van de ouders spreken waar de kinderen bij zijn.', accept: ['Zij mogen niet over de regels spreken waar de kinderen bij zijn.', 'Over de regels spreken waar de kinderen bij zijn.', 'Niet over de regels van Ines spreken waar de kinderen bij zijn.', 'Ze mogen niet over de regels van de ouders spreken waar de kinderen bij zijn.', 'Spreken over de regels waar de kinderen bij zijn.', 'Over de regels van Ines spreken waar de kinderen bij zijn.'] },
    { paragraph: 6, nl: 'Wat moet Ines elke week plannen?', answer: 'Eén uur alleen met haar tiener, zonder baby en zonder gsm.', accept: ['Eén uur alleen met haar tiener.', 'Een uur alleen met haar tiener.', 'Elke week een uur alleen met de tiener, zonder baby en zonder gsm.', 'Een uur met haar tiener, zonder baby en gsm.', 'Zij moet elke week één uur alleen met haar tiener plannen.', 'Een uur alleen met de tiener.'] },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
    items: [
      { nl: 'Hoe heet een kind van één tot drie jaar, dat pas kan lopen?', answer: 'de peuter', accept: ['peuter', 'een peuter'] },
      { nl: 'Hoe heet een kind van drie tot zes jaar?', answer: 'de kleuter', accept: ['kleuter', 'een kleuter'] },
      { nl: 'Hoe heet het geld dat een kind elke week van zijn ouders krijgt?', answer: 'het zakgeld', accept: ['zakgeld'] },
      { nl: 'Hoe heet de vrouw die een moeder helpt voor, tijdens en na de geboorte van een baby?', answer: 'de vroedvrouw', accept: ['vroedvrouw', 'een vroedvrouw'] },
      { nl: 'Hoe heet het gebouw waar kleine kinderen de hele dag spelen en slapen terwijl hun ouders werken?', answer: 'de kinderopvang', accept: ['kinderopvang', 'een kinderopvang'] },
      { nl: 'Hoe heet iemand die op de kinderen past als de ouders een avond uitgaan?', answer: 'de oppas', accept: ['oppas', 'een oppas'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'Opa en oma verwennen de kinderen.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De kinderen worden door opa en oma verwend.', accept: ['De kinderen worden verwend door opa en oma.'] },
      { nl: 'De vroedvrouw heeft de moeder geholpen.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De moeder is door de vroedvrouw geholpen.', accept: ['De moeder is geholpen door de vroedvrouw.', 'De moeder werd door de vroedvrouw geholpen.', 'De moeder werd geholpen door de vroedvrouw.'] },
      { nl: 'Dit is de kinderwagen. Ines wandelt ermee door het park.', task: 'Zeg het in één zin, met waarmee', answer: 'Dit is de kinderwagen waarmee Ines door het park wandelt.', accept: ['Dit is de kinderwagen, waarmee Ines door het park wandelt.'] },
      { nl: 'De tiener zei: “Ik ben geen kleuter meer.”', task: 'Zeg het in de indirecte rede, met zei dat', answer: 'De tiener zei dat hij geen kleuter meer was.', accept: ['De tiener zei dat hij geen kleuter meer is.'] },
      { nl: 'De tiener helpt niet. Toch krijgt hij zakgeld.', task: 'Zeg het in één zin, met hoewel', answer: 'Hoewel de tiener niet helpt, krijgt hij zakgeld.', accept: ['De tiener krijgt zakgeld, hoewel hij niet helpt.', 'Hoewel de tiener niet helpt, krijgt hij toch zakgeld.', 'De tiener krijgt zakgeld hoewel hij niet helpt.'] },
      { nl: 'Vraag hulp aan een oppas.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou hulp aan een oppas moeten vragen.', accept: ['Je zou aan een oppas hulp moeten vragen.', 'Je zou hulp moeten vragen aan een oppas.'] },
    ],
  },
];

export default { reading, dutchOnly };
