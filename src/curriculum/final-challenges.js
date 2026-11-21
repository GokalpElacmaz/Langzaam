/** Final production for core lessons whose mixed review ended in isolated recall.
 * Earlier drills and their progress IDs remain in place; these pages combine skills.
 */
const change = (nl, task, answer, image, accept = []) => ({ nl, task, answer, image, accept });
const say = (en, answer, image, accept = []) => ({ en, answer, image, accept });
export const coreFinalChallenges = {
  'ik-woon': [
    [
      change('Ik werk thuis.', 'Change ik to jij, make it negative, and ask a yes/no question.', 'Werk jij niet thuis?', 'woman-working'),
      change('Het kind speelt in huis.', 'Replace het kind with a pronoun and make it negative.', 'Het speelt niet in huis.', 'child-playing', ['Hij speelt niet in huis.', 'Zij speelt niet in huis.']),
      change('Bram en Lotte wonen in Leuven.', 'Ask where they live, using one plural subject pronoun.', 'Waar wonen zij?', 'people-home'),
    ], [
      say('Do you work at home, and do you live in Leuven? (one person)', 'Werk jij thuis en woon jij in Leuven?', 'woman-working'),
      say('The child is not sleeping. She is playing, and the man is waiting.', 'Het kind slaapt niet. Zij speelt en de man wacht.', 'child-playing'),
      say('Where do Bram and Lotte work? They work in the house, and they are not tired.', 'Waar werken Bram en Lotte? Zij werken in het huis en zij zijn niet moe.', 'people-home', ['Waar werken Bram en Lotte? Zij werken in huis en zij zijn niet moe.']),
    ],
  ],
  'hem-haar': [
    [
      change('Bram geeft Lotte een cadeau.', 'Replace Lotte with an object pronoun, use the perfect, and begin with gisteren.', 'Gisteren heeft Bram haar een cadeau gegeven.', 'birthday'),
      change('Lotte stuurt haar ouders een kaart.', 'Replace haar ouders with hun, use the perfect, and ask a yes/no question.', 'Heeft Lotte hun een kaart gestuurd?', 'birthday'),
      change('Tom koopt de taart. Hij wil Lotte verrassen.', 'Use the perfect in the first clause and join with omdat, replacing Lotte with haar.', 'Tom heeft de taart gekocht omdat hij haar wil verrassen.', 'birthday'),
    ], [
      say('Yesterday I gave her the flowers that my mother has bought.', 'Gisteren heb ik haar de bloemen gegeven die mijn moeder heeft gekocht.', 'birthday', ['Gisteren heb ik haar de bloemen gegeven die mijn moeder gekocht heeft.']),
      say('If you come to his birthday, you must bring him a card. (one person)', 'Als jij naar zijn verjaardag komt, moet jij hem een kaart meenemen.', 'birthday', ['Als jij naar zijn verjaardag komt, moet jij een kaart voor hem meenemen.']),
      say('Our friends have sent us a present because they cannot come to the party tomorrow.', 'Onze vrienden hebben ons een cadeau gestuurd omdat zij morgen niet naar het feest kunnen komen.', 'birthday'),
    ],
  ],
  'op-de-kast': [
    [
      change('Tom zet de lamp naast het bed.', 'Use the perfect, begin with gisteren, and replace de lamp with haar.', 'Gisteren heeft Tom haar naast het bed gezet.', 'flat'),
      change('De boeken liggen op tafel. Lotte heeft de boeken gekocht.', 'Join with a relative clause after De boeken and replace op tafel with daar.', 'De boeken die Lotte heeft gekocht, liggen daar.', 'flat', ['De boeken die Lotte gekocht heeft, liggen daar.']),
      change('Jij hangt de spiegel boven de wastafel.', 'Use the perfect, add al, and ask a yes/no question.', 'Heb jij de spiegel al boven de wastafel gehangen?', 'flat'),
    ], [
      say('Yesterday we put the boxes under the stairs because the bedroom was full.', 'Gisteren hebben wij de dozen onder de trap gezet omdat de slaapkamer vol was.', 'flat', ['Wij hebben de dozen gisteren onder de trap gezet omdat de slaapkamer vol was.']),
      say('The picture that my aunt has given me hangs between the window and the cupboard.', 'Het schilderij dat mijn tante mij heeft gegeven, hangt tussen het raam en de kast.', 'flat', ['Het schilderij dat mijn tante mij gegeven heeft, hangt tussen het raam en de kast.']),
      say('If you move to the flat, I will help you put the books on the shelf. (one person; use zullen helpen and leggen)', 'Als jij naar het appartement verhuist, zal ik jou helpen de boeken op de plank te leggen.', 'flat', ['Als jij naar het appartement verhuist, zal ik je helpen de boeken op de plank te leggen.']),
    ],
  ],
  'hoeveel-kost': [
    [
      change('Tom heeft drie rekeningen betaald.', 'Replace three bills with er drie and begin with gisteren.', 'Gisteren heeft Tom er drie betaald.', 'money'),
      change('Ik leen tweehonderd euro. Ik wil de waarborg betalen.', 'Join with omdat and change ik to wij throughout.', 'Wij lenen tweehonderd euro omdat wij de waarborg willen betalen.', 'money'),
      change('Jij huurt een appartement voor 750 euro.', 'Use the perfect, add per maand, and ask a yes/no question.', 'Heb jij een appartement voor 750 euro per maand gehuurd?', 'flat'),
    ], [
      say('On the first of October Tom must pay the rent, but he has only saved five hundred euros. (write the date and amount in words)', 'Op één oktober moet Tom de huur betalen, maar hij heeft maar vijfhonderd euro gespaard.', 'money', ['Tom moet op één oktober de huur betalen, maar hij heeft maar vijfhonderd euro gespaard.', 'Tom moet de huur op één oktober betalen, maar hij heeft maar vijfhonderd euro gespaard.']),
      say('I have paid two bills, but my sister has paid three. (replace the repeated bills with er)', 'Ik heb twee rekeningen betaald, maar mijn zus heeft er drie betaald.', 'money'),
      say('If the owner asks for a higher amount, we will look for a cheaper flat.', 'Als de eigenaar een hoger bedrag vraagt, zullen wij een goedkoper appartement zoeken.', 'flat'),
    ],
  ],
  'wachten-op': [
    [
      change('Tom luistert naar de muziek.', 'Replace naar de muziek with ernaar, use the perfect, and begin with gisteren.', 'Gisteren heeft Tom ernaar geluisterd.', 'hospital'),
      change('Lotte is geïnteresseerd in de muziek.', 'Ask what she is interested in, beginning with waar, then put it after Ik weet niet.', 'Ik weet niet waarin Lotte geïnteresseerd is.', 'students-group', ['Ik weet niet waar Lotte in geïnteresseerd is.']),
      change('Bram wacht op de buurman.', 'Replace the neighbour with hem, use the perfect, and ask a yes/no question.', 'Heeft Bram op hem gewacht?', 'old-man'),
    ], [
      say('The patient whom Tom has helped is not afraid of the hospital.', 'De patiënt die Tom heeft geholpen, is niet bang voor het ziekenhuis.', 'hospital', ['De patiënt die Tom geholpen heeft, is niet bang voor het ziekenhuis.']),
      say('I have listened to it because my sister says that the music is beautiful. (use ernaar)', 'Ik heb ernaar geluisterd omdat mijn zus zegt dat de muziek mooi is.', 'hospital'),
      say('What are you waiting for, and whom do you want to talk to after work? (one person)', 'Waar wacht jij op en met wie wil jij na het werk praten?', 'hospital', ['Waarop wacht jij en met wie wil jij na het werk praten?']),
    ],
  ],
  'terwijl': [
    [
      change('De les is geëindigd. Wij gaan naar huis.', 'Join with nadat, putting the lesson first and keeping the perfect tense.', 'Nadat de les is geëindigd, gaan wij naar huis.', 'students-group', ['Nadat de les geëindigd is, gaan wij naar huis.']),
      change('Lotte is moe. Zij wil aan het project werken.', 'Join with hoewel, putting the tiredness first.', 'Hoewel Lotte moe is, wil zij aan het project werken.', 'students-group'),
      change('Komt Tom op tijd? Bram weet het niet.', 'Turn the question into an embedded question after Bram weet niet of.', 'Bram weet niet of Tom op tijd komt.', 'students-group'),
    ], [
      say('While Lotte works on the project, Bram cooks so that they can eat together later.', 'Terwijl Lotte aan het project werkt, kookt Bram zodat zij later samen kunnen eten.', 'students-group'),
      say('Although we have already read the report, we do not know whether the teacher can read it today.', 'Hoewel wij het verslag al hebben gelezen, weten wij niet of de leraar het vandaag kan lezen.', 'students-group', ['Hoewel wij het verslag al gelezen hebben, weten wij niet of de leraar het vandaag kan lezen.']),
      say('As soon as the lesson has ended, I want to phone my sister before she goes to work.', 'Zodra de les is geëindigd, wil ik mijn zus opbellen voordat zij naar haar werk gaat.', 'students-group', ['Zodra de les geëindigd is, wil ik mijn zus opbellen voordat zij naar haar werk gaat.']),
    ],
  ],
  'om-te': [
    [
      change('Bram gaat naar de markt. Hij wil verse vis kopen.', 'Join with om … te and put yesterday’s trip in the perfect.', 'Bram is gisteren naar de markt gegaan om verse vis te kopen.', 'market'),
      change('Jij moet deze groenten snijden.', 'Say that it is not necessary: use hoeven, and begin with vandaag.', 'Vandaag hoef jij deze groenten niet te snijden.', 'market'),
      change('Die tomaten zijn goedkoper. Lotte koopt die tomaten.', 'Make the price a reason with omdat and replace the second die tomaten with ze.', 'Lotte koopt ze omdat die tomaten goedkoper zijn.', 'market'),
    ], [
      say('While Bram cuts these vegetables, Lotte goes to the market to buy the fish that we need.', 'Terwijl Bram deze groenten snijdt, gaat Lotte naar de markt om de vis te kopen die wij nodig hebben.', 'market', ['Terwijl Bram deze groenten snijdt, gaat Lotte naar de markt om de vis die wij nodig hebben, te kopen.']),
      say('You do not have to bring those eggs because I have already bought six. (one person; use er for the repeated eggs)', 'Jij hoeft die eieren niet mee te brengen omdat ik er al zes heb gekocht.', 'market', ['Jij hoeft die eieren niet mee te brengen omdat ik er al zes gekocht heb.']),
      say('Although the soup is hotter than yesterday, we can eat it without waiting. (use zonder te)', 'Hoewel de soep warmer is dan gisteren, kunnen wij haar eten zonder te wachten.', 'market', ['Hoewel de soep warmer is dan gisteren, kunnen wij die eten zonder te wachten.']),
    ],
  ],
  'had-gedaan': [
    [
      change('Bram komt op het station aan. De trein is al vertrokken.', 'Tell this in the past: begin with Toen, use the imperfect for arrival and the pluperfect for departure.', 'Toen Bram op het station aankwam, was de trein al vertrokken.', 'man-running'),
      change('Ik verlies mijn portemonnee. Ik kan mijn ticket niet betalen.', 'Use the pluperfect for the loss and the imperfect for payment; join with omdat, starting with Ik kon.', 'Ik kon mijn ticket niet betalen omdat ik mijn portemonnee had verloren.', 'man-running', ['Ik kon mijn ticket niet betalen omdat ik mijn portemonnee verloren had.']),
      change('Iemand heeft de tas gezien.', 'Use the pluperfect and say that nobody had seen it, replacing de tas with haar.', 'Niemand had haar gezien.', 'man-running'),
    ], [
      say('After I had missed the bus, I ran to the station, but the train had already left.', 'Nadat ik de bus had gemist, rende ik naar het station, maar de trein was al vertrokken.', 'man-running', ['Nadat ik de bus gemist had, rende ik naar het station, maar de trein was al vertrokken.']),
      say('Nobody knew that Bram had lost his wallet, although he had looked for it everywhere.', 'Niemand wist dat Bram zijn portemonnee had verloren, hoewel hij er overal naar had gezocht.', 'man-running', ['Niemand wist dat Bram zijn portemonnee verloren had, hoewel hij er overal naar gezocht had.']),
      say('The woman who had found the wallet gave it back to him, so that he did not have to borrow money any more.', 'De vrouw die de portemonnee had gevonden, gaf hem die terug, zodat hij geen geld meer hoefde te lenen.', 'man-running', ['De vrouw die de portemonnee gevonden had, gaf hem die terug, zodat hij geen geld meer hoefde te lenen.']),
    ],
  ],
  'kunt-u': [
    [
      change('Jij vult jouw adres op het formulier in.', 'Address the person formally and turn this into a polite request with Zou … kunnen.', 'Zou u uw adres op het formulier kunnen invullen?', 'town-hall'),
      change('Jij hebt je op het nieuwe adres ingeschreven.', 'Address the person formally, add al, and ask a yes/no question.', 'Heeft u zich al op het nieuwe adres ingeschreven?', 'town-hall', ['Hebt u zich al op het nieuwe adres ingeschreven?']),
      change('Ik begrijp de brief niet. Jij moet dat herhalen.', 'Keep the first sentence and replace the second with a polite question using Kunt u … even.', 'Ik begrijp de brief niet. Kunt u dat even herhalen?', 'town-hall'),
    ], [
      say('Could you explain where I must sign the form that I filled in yesterday? (formal; begin Zou u)', 'Zou u kunnen uitleggen waar ik het formulier moet ondertekenen dat ik gisteren heb ingevuld?', 'town-hall', ['Zou u kunnen uitleggen waar ik het formulier dat ik gisteren heb ingevuld, moet ondertekenen?']),
      say('I would like to make an appointment because I have moved and must register at my new address.', 'Ik zou graag een afspraak maken omdat ik verhuisd ben en mij op mijn nieuwe adres moet inschrijven.', 'town-hall', ['Ik zou graag een afspraak maken omdat ik ben verhuisd en mij op mijn nieuwe adres moet inschrijven.', 'Ik zou graag een afspraak willen maken omdat ik verhuisd ben en mij op mijn nieuwe adres moet inschrijven.']),
      say('Have you brought your identity card, or would you like to come back tomorrow? (formal)', 'Heeft u uw identiteitskaart meegenomen of zou u morgen willen terugkomen?', 'town-hall', ['Hebt u uw identiteitskaart meegenomen of zou u morgen willen terugkomen?']),
    ],
  ],
  'als-ik-rijk-was': [
    [
      change('Bram heeft meer tijd. Hij zoekt een andere baan.', 'Make this an unreal present condition: als + imperfect, then zou + infinitive.', 'Als Bram meer tijd had, zou hij een andere baan zoeken.', 'man-dreaming'),
      change('Jij moet met jouw werkgever praten.', 'Give tentative advice with zou … moeten and add over jouw loon.', 'Jij zou met jouw werkgever over jouw loon moeten praten.', 'man-dreaming', ['Jij zou over jouw loon met jouw werkgever moeten praten.']),
      change('Ik heb geen kans om in Leuven te werken.', 'Turn this into a wish beginning Had ik maar; express the positive wish.', 'Had ik maar een kans om in Leuven te werken!', 'man-dreaming'),
    ], [
      say('If I worked at the company that Lotte has found, I would not have to take the train every day.', 'Als ik bij het bedrijf werkte dat Lotte heeft gevonden, zou ik niet elke dag de trein hoeven te nemen.', 'man-dreaming', ['Als ik bij het bedrijf dat Lotte heeft gevonden, werkte, zou ik niet elke dag de trein hoeven te nemen.']),
      say('If I were you, I would talk to the employer before you signed the contract. (use present ondertekent)', 'Als ik jou was, zou ik met de werkgever praten voordat jij het contract ondertekent.', 'man-dreaming'),
      say('I wish I had more free time, so that I could help my sister with the project she is doing. (begin Had ik maar)', 'Had ik maar meer vrije tijd, zodat ik mijn zus zou kunnen helpen met het project dat zij doet.', 'man-dreaming', ['Had ik maar meer vrije tijd, zodat ik mijn zus kon helpen met het project dat zij doet.']),
    ],
  ],
};

export function addCoreFinalChallenges(pages, plan) {
  const ending = coreFinalChallenges[plan.id];
  if (!ending) return pages;
  return [
    ...pages.slice(0, -1),
    ...ending.map((items, index) => ({
      id: `${plan.id}-challenge-${index}`, type: 'drill', part: 'Everything together', responseLines: 3,
      title: index === 0 ? 'Change the situation' : 'Put it all together',
      instruction: index === 0
        ? 'Write the complete new sentence. Apply every change in the task.'
        : 'Write the whole Dutch message. Keep every detail and begin with the same subject or opening clause as the English, unless the task asks otherwise.',
      grammar: plan.grammar,
      items,
    })),
    { ...pages.at(-1), id: pages.at(-1).id || `${plan.id}-${String(pages.length).padStart(2, '0')}` },
  ];
}
