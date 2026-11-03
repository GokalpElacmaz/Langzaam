// Lesson 173 · B2 · b2-loopbaan — Lotte zoekt een vaste baan
// Reading part: the letter from Lotte's new employer and the employment contract attached to it (Flemish setting, Leuven).
const reading = {
  type: 'reading', title: 'Uw arbeidscontract',
  instruction: 'Two weeks after the phone call, Lotte receives a letter from her new employer with the employment contract attached. Read the letter and the contract one section at a time and answer the questions in Dutch: choose where there are buttons, type a full sentence where there is a box. Watch the numbers and dates, and who may do what.',
  paragraphs: [
    {
      nl: 'Leuven, 3 maart. Geachte mevrouw, wij bevestigen u graag dat u de functie van projectleider op onze afdeling planning krijgt. Er waren twintig kandidaten, maar het sollicitatiegesprek met u was volgens iedereen het beste. Uw twee referenties hebben bevestigd wat wij al dachten: u werkt hard, u bent sterk in teamwerk en u hebt de competenties die wij zoeken. In de bijlage vindt u uw arbeidscontract. Wij vragen u om het contract twee keer te ondertekenen en één ondertekende kopie voor 15 maart terug te sturen naar de personeelsdienst. De andere kopie is voor u.',
      en: 'Leuven, 3 March. Dear Madam, we are pleased to confirm that you are getting the position of project leader in our planning department. There were twenty candidates, but according to everyone the interview with you was the best. Your two references have confirmed what we already thought: you work hard, you are strong in teamwork and you have the skills we are looking for. In the attachment you will find your employment contract. We ask you to sign the contract twice and to send one signed copy back to the HR department before 15 March. The other copy is for you.',
    },
    {
      nl: 'Wat u nog moet weten voor uw eerste dag. U begint op maandag 1 april om 9 uur. Uw leidinggevende wacht op u aan de ingang en toont u het gebouw. Uw werkplek is op de tweede verdieping, bij het raam, naast de andere mensen van de afdeling. De eerste week krijgt u een opleiding over onze computers en over hoe wij hier werken; daarna begint u met een eigen project. Hebt u nog vragen voor 1 april? Bel dan de personeelsdienst op 016 12 34 56, elke dag tussen 9 en 16 uur. Wij kijken ernaar uit om met u samen te werken. Met vriendelijke groeten, de personeelsdienst.',
      en: 'What you still need to know for your first day. You start on Monday 1 April at 9 o’clock. Your manager will wait for you at the entrance and show you the building. Your desk is on the second floor, by the window, next to the other people of the department. In the first week you get a training on our computers and on how we work here; after that you start with a project of your own. Do you have any questions before 1 April? Then call the HR department on 016 12 34 56, every day between 9 and 16 o’clock. We look forward to working with you. Kind regards, the HR department.',
    },
    {
      nl: 'ARBEIDSCONTRACT. Artikel 1: de functie. De werknemer werkt als projectleider op de afdeling planning. Zij werkt voltijds, 38 uur per week, van maandag tot en met vrijdag, tussen 8 en 18 uur. In deze functie is er geen ploegendienst. De werkgever kan de taken van de werknemer veranderen als het bedrijf dat nodig heeft, maar alleen na een gesprek met de werknemer en nooit naar een functie met een lager loon.',
      en: 'EMPLOYMENT CONTRACT. Article 1: the position. The employee works as project leader in the planning department. She works full-time, 38 hours a week, from Monday to Friday inclusive, between 8 and 18 o’clock. There is no shift work in this position. The employer may change the employee’s tasks if the company needs it, but only after a conversation with the employee and never to a position with a lower salary.',
    },
    {
      nl: 'Artikel 2: de duur van het contract. Dit is een vast contract. Het begint op 1 april. De eerste zes maanden zijn een proefperiode. Tijdens de proefperiode kunnen zowel de werkgever als de werknemer het contract stoppen met een opzegtermijn van zeven dagen. Na de proefperiode is de opzegtermijn langer: in het eerste jaar één maand, daarna drie maanden. De werkgever kan de werknemer alleen ontslaan met een reden, die hij in een brief geeft. Een werknemer die ontslagen wordt, krijgt haar loon tot het einde van de opzegtermijn.',
      en: 'Article 2: the duration of the contract. This is a permanent contract. It starts on 1 April. The first six months are a probation period. During the probation period both the employer and the employee can end the contract with a notice period of seven days. After the probation period the notice period is longer: one month in the first year, three months after that. The employer can only dismiss the employee with a reason, which he gives in a letter. An employee who is dismissed receives her salary until the end of the notice period.',
    },
    {
      nl: 'Artikel 3: het loon. Het loon is 3.450 euro bruto per maand. Het wordt betaald op de laatste dag van elke maand, op de bankrekening van de werknemer. Elk jaar in januari stijgt het loon mee met de prijzen. De werkgever betaalt ook het abonnement voor de trein, of 0,27 euro per kilometer als de werknemer met de fiets komt. In december is er een eerste beoordeling. Na die beoordeling kan de directie een bonus geven. De bonus hangt af van de beoordeling en van de winst van het bedrijf; hij is nooit hoger dan één maand loon.',
      en: 'Article 3: the salary. The salary is 3,450 euros gross a month. It is paid on the last day of every month, into the employee’s bank account. Every year in January the salary rises with prices. The employer also pays the train season ticket, or 0.27 euros per kilometre if the employee comes by bike. In December there is a first appraisal. After that appraisal the management can give a bonus. The bonus depends on the appraisal and on the company’s profit; it is never higher than one month’s salary.',
    },
    {
      nl: 'Artikel 4: vakantie en ziekte. De werknemer krijgt twintig vakantiedagen per jaar. Zij vraagt haar vakantie aan haar leidinggevende, en zij doet dat twee weken of meer voor de vakantie begint; de leidinggevende antwoordt binnen de week. Tussen 15 juli en 15 augustus mogen geen twee mensen van de afdeling samen vakantie nemen. Als de werknemer ziek is, belt zij haar leidinggevende voor 9 uur en stuurt zij binnen twee dagen een attest van de dokter naar de personeelsdienst. Zonder attest wordt de dag niet betaald.',
      en: 'Article 4: holiday and illness. The employee gets twenty days of leave a year. She asks her manager for her leave, and she does so two weeks or more before the holiday starts; the manager answers within the week. Between 15 July and 15 August two project leaders of the department may not take leave at the same time. If the employee is ill, she calls her manager before 9 o’clock and sends a doctor’s certificate to the HR department within two days. Without a certificate the day is not paid.',
    },
    {
      nl: 'Artikel 5: werken thuis en geheimen. Na de proefperiode mag de werknemer twee dagen per week thuis werken, als haar leidinggevende akkoord gaat. Het bedrijf geeft haar een laptop en een gsm; die blijven van het bedrijf en worden bij het einde van het contract teruggegeven. Alles wat de werknemer over klanten, prijzen en plannen van het bedrijf leert, blijft geheim, ook na het einde van het contract. Wie zich niet aan dit artikel houdt, kan meteen ontslagen worden.',
      en: 'Article 5: working from home and secrets. After the probation period the employee may work from home two days a week, if her manager agrees. The company gives her a laptop and a mobile phone; these remain the company’s and are returned at the end of the contract. Everything the employee learns about the company’s customers, prices and plans stays secret, also after the end of the contract. Anyone who does not keep to this article can be dismissed immediately.',
    },
    {
      nl: 'Artikel 6: de handtekening. Dit contract is in Leuven geschreven op 3 maart, in twee kopieën, en door de werkgever en de werknemer gelezen en ondertekend. Voor de werkgever: de directie. Voor de werknemer: Lotte. Datum en handtekening.',
      en: 'Article 6: the signature. This contract was written in Leuven on 3 March, in two copies, and read and signed by the employer and the employee. For the employer: the management. For the employee: Lotte. Date and signature.',
    },
  ],
  glossary: [
    { nl: 'projectleider', en: 'project leader, project manager (de projectleider)' },
    { nl: 'bruto', en: 'gross, before tax and social contributions' },
  ],
  items: [
    { paragraph: 0, nl: 'Wat lees je hier?', choices: ['een brief en een arbeidscontract', 'een vacature voor een baan', 'een brief van een kandidaat'], answer: 'een brief en een arbeidscontract' },
    { paragraph: 0, nl: 'Wat moet Lotte voor 15 maart doen?', answer: 'Zij moet één ondertekende kopie van het contract terugsturen naar de personeelsdienst.', accept: ['Het contract ondertekenen en een kopie terugsturen.', 'Een ondertekende kopie terugsturen naar de personeelsdienst.', 'Zij moet het contract twee keer ondertekenen en één kopie terugsturen.', 'Ze moet een kopie van het contract terugsturen.', 'Het contract ondertekenen en terugsturen.', 'Een kopie van het contract terugsturen.', 'Het contract twee keer ondertekenen en één kopie terugsturen naar de personeelsdienst.'] },
    { paragraph: 1, nl: 'Wat gebeurt er in de eerste week?', choices: ['Lotte krijgt een opleiding', 'Lotte begint een eigen project', 'Lotte werkt thuis'], answer: 'Lotte krijgt een opleiding' },
    { paragraph: 1, nl: 'Waar is de werkplek van Lotte?', answer: 'Op de tweede verdieping, bij het raam.', accept: ['Op de tweede verdieping.', 'Bij het raam.', 'Haar werkplek is op de tweede verdieping, bij het raam.', 'Op de tweede verdieping, bij het raam, naast de andere mensen van de afdeling.', 'Bij het raam op de tweede verdieping.', 'Op de tweede verdieping bij het raam.'] },
    { paragraph: 2, nl: 'In deze functie werkt Lotte in ploegendienst.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 2, nl: 'Wanneer mag de werkgever de taken van de werknemer veranderen?', answer: 'Als het bedrijf dat nodig heeft, maar alleen na een gesprek met de werknemer.', accept: ['Als het bedrijf dat nodig heeft.', 'Alleen na een gesprek met de werknemer.', 'Als het bedrijf dat nodig heeft en na een gesprek met de werknemer.', 'Na een gesprek met de werknemer, als het bedrijf dat nodig heeft.', 'Als het bedrijf het nodig heeft, na een gesprek met de werknemer.'] },
    { paragraph: 3, nl: 'Hoe lang is de opzegtermijn tijdens de proefperiode?', answer: 'Zeven dagen.', accept: ['7 dagen.', 'Een week.', 'De opzegtermijn is zeven dagen.', 'Tijdens de proefperiode is de opzegtermijn zeven dagen.', 'Zeven dagen, voor de werkgever en voor de werknemer.'] },
    { paragraph: 3, nl: 'Wat moet de werkgever doen als hij de werknemer ontslaat?', choices: ['een reden geven in een brief', 'een nieuw contract geven', 'de directie bellen'], answer: 'een reden geven in een brief' },
    { paragraph: 4, nl: 'Wanneer wordt het loon betaald?', answer: 'Op de laatste dag van elke maand.', accept: ['Op de laatste dag van de maand.', 'Het wordt op de laatste dag van elke maand betaald.', 'De laatste dag van de maand.', 'Het loon wordt betaald op de laatste dag van elke maand.', 'Elke maand op de laatste dag.', 'Het loon wordt op de laatste dag van de maand betaald.'] },
    { paragraph: 4, nl: 'Waarvan hangt de bonus af?', answer: 'Van de beoordeling en van de winst van het bedrijf.', accept: ['Van de beoordeling en de winst van het bedrijf.', 'De bonus hangt af van de beoordeling en van de winst van het bedrijf.', 'Van de beoordeling en de winst.', 'Van de beoordeling van Lotte en de winst van het bedrijf.', 'Hij hangt af van de beoordeling en van de winst van het bedrijf.', 'Van de beoordeling en van de winst.'] },
    { paragraph: 5, nl: 'Wat gebeurt er als Lotte ziek is en geen attest stuurt?', choices: ['die dag wordt niet betaald', 'zij wordt ontslagen', 'zij verliest een vakantiedag'], answer: 'die dag wordt niet betaald' },
    { paragraph: 5, nl: 'Tussen 15 juli en 15 augustus mogen twee mensen van de afdeling samen vakantie nemen.', choices: ['Waar', 'Niet waar', 'Staat er niet'], answer: 'Niet waar' },
    { paragraph: 6, nl: 'Wat moet Lotte bij het einde van het contract teruggeven?', answer: 'De laptop en de gsm.', accept: ['Haar laptop en haar gsm.', 'Zij moet de laptop en de gsm teruggeven.', 'Ze moet de laptop en de gsm teruggeven.', 'De laptop en de gsm van het bedrijf.', 'De gsm en de laptop.', 'Zij moet haar laptop en haar gsm teruggeven.'] },
    { paragraph: 6, nl: 'Hoe kan je ook zeggen: “wie zich niet aan dit artikel houdt”?', choices: ['wie niet doet wat in dit artikel staat', 'wie dit artikel niet leest', 'wie dit artikel niet ondertekent'], answer: 'wie niet doet wat in dit artikel staat' },
    { paragraph: 7, nl: 'Hoeveel kopieën van het contract zijn er?', answer: 'Twee.', accept: ['Er zijn twee kopieën.', 'Twee kopieën.', 'Er zijn er twee.', 'Het contract is in twee kopieën geschreven.', 'Er zijn twee kopieën van het contract.'] },
  ],
};

const dutchOnly = [
  {
    type: 'drill', title: 'Welk woord is het?', task: 'Noem het woord, met de of het',
    instruction: 'Dutch only. Read each description and type the word it describes, with de or het.',
    items: [
      { nl: 'Hoe heet iemand die solliciteert voor een baan en misschien wordt uitgenodigd?', answer: 'de kandidaat', accept: ['kandidaat', 'een kandidaat'] },
      { nl: 'Hoe heten de eerste maanden van een nieuw contract, waarin de werkgever en de werknemer nog snel kunnen stoppen?', answer: 'de proefperiode', accept: ['proefperiode', 'een proefperiode'] },
      { nl: 'Hoe heet de tijd tussen de dag waarop je zegt dat je vertrekt en je laatste dag op het werk?', answer: 'de opzegtermijn', accept: ['opzegtermijn', 'een opzegtermijn'] },
      { nl: 'Hoe heet de man of de vrouw op het werk die jou zegt wat je moet doen en die elk jaar je beoordeling schrijft?', answer: 'de leidinggevende', accept: ['leidinggevende', 'een leidinggevende'] },
      { nl: 'Hoe heet de dienst van een bedrijf die de contracten schrijft, de lonen betaalt en nieuwe mensen zoekt?', answer: 'de personeelsdienst', accept: ['personeelsdienst', 'een personeelsdienst'] },
      { nl: 'Hoe heet het geld dat je na een goede beoordeling krijgt, boven op je loon?', answer: 'de bonus', accept: ['bonus', 'een bonus'] },
    ],
  },
  {
    type: 'drill', title: 'Zeg het anders',
    instruction: 'Dutch only. Say each sentence differently, as the task beside it asks. Keep the meaning.',
    items: [
      { nl: 'De personeelsdienst stuurt het contract.', task: 'Zeg het in de lijdende vorm, met door', answer: 'Het contract wordt door de personeelsdienst gestuurd.', accept: ['Het contract wordt gestuurd door de personeelsdienst.'] },
      { nl: 'De werkgever heeft de werknemer ontslagen.', task: 'Zeg het in de lijdende vorm, met door', answer: 'De werknemer is door de werkgever ontslagen.', accept: ['De werknemer is ontslagen door de werkgever.', 'De werknemer werd door de werkgever ontslagen.', 'De werknemer werd ontslagen door de werkgever.'] },
      { nl: 'Lotte ondertekent het contract. In het contract staat dat de proefperiode zes maanden is.', task: 'Zeg het in één zin, met waarin', answer: 'Lotte ondertekent het contract, waarin staat dat de proefperiode zes maanden is.', accept: ['Lotte ondertekent het contract waarin staat dat de proefperiode zes maanden is.'] },
      { nl: 'De directie zei: “Lotte krijgt de baan.”', task: 'Zeg het in de indirecte rede, met zei dat', answer: 'De directie zei dat Lotte de baan kreeg.', accept: ['De directie zei dat Lotte de baan krijgt.', 'De directie zei dat Lotte de baan zou krijgen.'] },
      { nl: 'Lotte solliciteert bij een ander bedrijf. Zo kan zij een vaste baan krijgen.', task: 'Zeg het in één zin, met zodat', answer: 'Lotte solliciteert bij een ander bedrijf, zodat zij een vaste baan kan krijgen.', accept: ['Lotte solliciteert bij een ander bedrijf zodat zij een vaste baan kan krijgen.', 'Lotte solliciteert bij een ander bedrijf, zodat zij een vaste baan krijgt.'] },
      { nl: 'Vraag twee referenties.', task: 'Zeg het als een raad, met je zou … moeten', answer: 'Je zou twee referenties moeten vragen.', accept: ['Je zou om twee referenties moeten vragen.', 'Je zou twee referenties moeten vragen aan je oude werkgever.'] },
    ],
  },
];

export default { reading, dutchOnly };
