/** Authored cumulative tasks: pictures anchor the topic; prompts supply every required fact.
 * Each pair ends with independent production, after multi-operation rewrites.
 * Keep vocabulary/grammar within the lesson's place in the published course.
 */
const rewrite = (word, nl, task, answer, accept = []) => ({ word, nl, task, answer, accept });
const say = (word, en, answer, accept = []) => ({ word, en, answer, accept });
export const finalChallenges = {
  'a1-thuis': [
    [
      rewrite('kamer', 'De kamer is groot. De keuken is klein.', 'Join with en, keeping both subjects.', 'De kamer is groot en de keuken is klein.'),
      rewrite('bed', 'Het bed is nieuw.', 'Replace het bed with its pronoun and make the sentence negative.', 'Het is niet nieuw.'),
      rewrite('douche', 'Dit is een douche.', 'Say no: this is not a shower, it is a toilet. Write two sentences, starting with Nee.', 'Nee, dit is geen douche. Dit is een toilet.'),
      rewrite('lamp', 'De lamp is mooi. Het gordijn is mooi.', 'Replace both subjects together with one plural pronoun.', 'Ze zijn mooi.', ['Zij zijn mooi.']),
    ], [
      say('slaapkamer', 'Is the bedroom small, and is the living room big?', 'Is de slaapkamer klein en is de woonkamer groot?'),
      say('spiegel', 'This is not a window. This is a mirror, and it is old.', 'Dit is geen raam. Dit is een spiegel en hij is oud.'),
      say('balkon', 'The balcony is not big, and the garden is not small.', 'Het balkon is niet groot en de tuin is niet klein.'),
      say('badkamer', 'Is this a bathroom? No, this is a kitchen. The kitchen is beautiful.', 'Is dit een badkamer? Nee, dit is een keuken. De keuken is mooi.'),
    ],
  ],
  'a1-kleding': [
    [
      rewrite('broek', 'Ik heb een broek.', 'Change ik to jij, describe the trousers as new, and ask a yes/no question.', 'Heb jij een nieuwe broek?'),
      rewrite('rugzak', 'Lotte heeft een rugzak.', 'Describe the backpack as small and make the sentence negative.', 'Lotte heeft geen kleine rugzak.'),
      rewrite('hemd', 'Het hemd is mooi.', 'Ask whether Bram has a beautiful shirt. Use een.', 'Heeft Bram een mooi hemd?'),
      rewrite('portemonnee', 'Jij hebt een portemonnee. Jij hebt een horloge.', 'Join with en and make both possessions negative. Keep jij in both clauses.', 'Jij hebt geen portemonnee en jij hebt geen horloge.'),
    ], [
      say('jurk', 'Lotte has a new dress, but she does not have a hat.', 'Lotte heeft een nieuwe jurk, maar zij heeft geen hoed.'),
      say('bril', 'Do you have my glasses or my small bag? (one person)', 'Heb jij mijn bril of mijn kleine tas?'),
      say('sjaal', 'The old man has a beautiful scarf and a big umbrella.', 'De oude man heeft een mooie sjaal en een grote paraplu.'),
      say('vest', 'I do not have a new cardigan, but my shirt is beautiful.', 'Ik heb geen nieuw vest, maar mijn hemd is mooi.', ['Ik heb geen nieuw vest, maar mijn shirt is mooi.']),
    ],
  ],
  'a1-kleuren': [
    [
      rewrite('groen', 'Ik heb een hemd.', 'Change ik to jij, add green, and ask a yes/no question.', 'Heb jij een groen hemd?'),
      rewrite('rood', 'Lotte heeft een rode jas.', 'Deny red and contrast it with blue. Use geen … maar een.', 'Lotte heeft geen rode jas, maar een blauwe jas.', ['Lotte heeft geen rode jas, maar een blauwe.']),
      rewrite('kapot', 'Het horloge is kapot.', 'Replace het horloge with its pronoun and make it negative.', 'Het is niet kapot.'),
      rewrite('leeg', 'De kast is leeg. De tas is vol.', 'Join with maar and turn both adjectives into negatives.', 'De kast is niet leeg, maar de tas is niet vol.'),
    ], [
      say('wit', 'Does the old man have a white shirt or a grey cardigan?', 'Heeft de oude man een wit hemd of een grijs vest?', ['Heeft de oude man een wit shirt of een grijs vest?']),
      say('schoon', 'My green skirt is clean, but my yellow coat is dirty.', 'Mijn groene rok is schoon, maar mijn gele jas is vuil.'),
      say('zacht', 'Lotte has a soft jumper and a black hat.', 'Lotte heeft een zachte trui en een zwarte hoed.'),
      say('donker', 'The room is dark, but the new lamp is not broken.', 'De kamer is donker, maar de nieuwe lamp is niet kapot.'),
    ],
  ],
  'a1-eten': [
    [
      rewrite('kopen', 'Ik koop melk.', 'Change ik to jij, add altijd, and ask a yes/no question.', 'Koop jij altijd melk?'),
      rewrite('peer', 'Bram eet een peer.', 'Describe the pear as green and say that Bram never eats it. Keep een.', 'Bram eet nooit een groene peer.'),
      rewrite('rijst', 'Lotte kookt rijst.', 'Change Lotte to wij and say that we like doing this.', 'Wij koken graag rijst.'),
      rewrite('boter', 'Jij hebt boter. Jij hebt kaas.', 'Join with maar; deny the butter, keep the cheese. Keep jij twice.', 'Jij hebt geen boter, maar jij hebt kaas.'),
    ], [
      say('sap', 'Does the child always drink milk, or does he like drinking juice?', 'Drinkt het kind altijd melk of drinkt hij graag sap?'),
      say('pasta', 'Bram likes cooking pasta, but Lotte never eats meat.', 'Bram kookt graag pasta, maar Lotte eet nooit vlees.'),
      say('suiker', 'I have no sugar, but I like drinking coffee.', 'Ik heb geen suiker, maar ik drink graag koffie.'),
      say('tomaat', 'Where do you buy a red tomato and a yellow banana? (one person)', 'Waar koop jij een rode tomaat en een gele banaan?'),
    ],
  ],
  'a1-doen': [
    [
      rewrite('fietsen', 'Ik fiets naar school.', 'Change ik to jij and add morgen at the beginning.', 'Morgen fiets jij naar school.'),
      rewrite('tekenen', 'Bram tekent een boom.', 'Add vandaag at the beginning and make the object negative.', 'Vandaag tekent Bram geen boom.'),
      rewrite('luisteren', 'Lotte luistert naar de radio.', 'Change Lotte to jullie and ask a yes/no question with nu.', 'Luisteren jullie nu naar de radio?'),
      rewrite('dragen', 'Het kind draagt een tas.', 'Add morgen at the beginning and describe the bag as new.', 'Morgen draagt het kind een nieuwe tas.'),
    ], [
      say('krant', 'Today Lotte is reading the newspaper at home, but Bram is walking to the station.', 'Vandaag leest Lotte thuis de krant, maar Bram loopt naar het station.', ['Vandaag leest Lotte de krant thuis, maar Bram loopt naar het station.']),
      say('wandelen', 'Tomorrow we are not cycling to school, but we are walking to the park.', 'Morgen fietsen wij niet naar school, maar wij wandelen naar het park.', ['Morgen fietsen wij niet naar school, maar wandelen wij naar het park.']),
      say('potlood', 'Where are you looking for my new pencil today? (one person)', 'Waar zoek jij vandaag mijn nieuwe potlood?'),
      say('fles', 'Now Bram fetches a bottle of water, and then he opens the door.', 'Nu haalt Bram een fles water en dan opent hij de deur.'),
    ],
  ],
  'a1-stad': [
    [
      rewrite('bakker', 'Ik ga naar de bakker.', 'Change ik to jij; begin with morgen and make the destination negative.', 'Morgen ga jij niet naar de bakker.'),
      rewrite('bus', 'Lotte gaat met de bus naar het museum.', 'Add vandaag and ask a yes/no question.', 'Gaat Lotte vandaag met de bus naar het museum?'),
      rewrite('markt', 'Bram koopt kaas op de markt.', 'Begin with vandaag and say he buys no cheese.', 'Vandaag koopt Bram geen kaas op de markt.'),
      rewrite('restaurant', 'Het restaurant is klein.', 'Say that we are going to a small restaurant tomorrow. Begin with morgen.', 'Morgen gaan wij naar een klein restaurant.'),
    ], [
      say('supermarkt', 'Today we buy bread at the supermarket, and then we go to the station.', 'Vandaag kopen wij brood in de supermarkt en dan gaan wij naar het station.'),
      say('tram', 'Are you going to the hospital by tram tomorrow? (one person)', 'Ga jij morgen met de tram naar het ziekenhuis?'),
      say('bioscoop', 'Tomorrow Lotte is not going to the cinema, but to the museum.', 'Morgen gaat Lotte niet naar de bioscoop, maar naar het museum.'),
      say('café', 'Where do you like drinking coffee: in the café or at home? (one person)', 'Waar drink jij graag koffie: in het café of thuis?'),
    ],
  ],
  'a1-spullen': [
    [
      rewrite('bord', 'Er is een bord op tafel.', 'Use four plates and describe them as white.', 'Er zijn vier witte borden op tafel.'),
      rewrite('kom', 'Ik heb een kom.', 'Change ik to jij, use three small bowls, and ask a yes/no question.', 'Heb jij drie kleine kommen?'),
      rewrite('mes', 'Het mes is schoon.', 'Make mes plural and make the sentence negative.', 'De messen zijn niet schoon.'),
      rewrite('wasmachine', 'Bram heeft een wasmachine.', 'Begin with thuis and say he has no washing machine.', 'Thuis heeft Bram geen wasmachine.'),
    ], [
      say('kop', 'In the kitchen there are three clean cups and two dirty bowls.', 'In de keuken zijn er drie schone koppen en twee vuile kommen.', ['In de keuken zijn drie schone koppen en twee vuile kommen.']),
      say('lepel', 'How many spoons do you have in the bag? (one person)', 'Hoeveel lepels heb jij in de tas?'),
      say('handdoek', 'Today Lotte buys two soft towels, but she buys no soap.', 'Vandaag koopt Lotte twee zachte handdoeken, maar zij koopt geen zeep.'),
      say('koelkast', 'There is no milk in the fridge, but there are three apples.', 'Er is geen melk in de koelkast, maar er zijn drie appels.'),
    ],
  ],
  'a1-kennismaken': [
    [
      rewrite('voornaam', 'Mijn voornaam is Lotte.', 'Ask the other person for their first name and surname. Begin with wat and use jouw before each noun.', 'Wat is jouw voornaam en jouw achternaam?'),
      rewrite('adres', 'Bram en Lotte hebben een nieuw adres.', 'Ask whether their address is new. Begin with Is hun.', 'Is hun adres nieuw?'),
      rewrite('taal', 'Mijn broer leert een taal.', 'Change mijn broer to mijn zus and ask a yes/no question.', 'Leert mijn zus een taal?'),
      rewrite('woonplaats', 'Mijn woonplaats is Leuven.', 'Change mijn to onze or ons, then make a yes/no question.', 'Is onze woonplaats Leuven?'),
    ], [
      say('achternaam', 'What is your surname, and where does your sister live? (one person; use jouw)', 'Wat is jouw achternaam en waar woont jouw zus?'),
      say('postcode', 'Our address is new, but our postcode is not new.', 'Ons adres is nieuw, maar onze postcode is niet nieuw.'),
      say('leeftijd', 'My name is Noor and I am five years old.', 'Mijn naam is Noor en ik ben vijf jaar oud.', ['Ik heet Noor en ik ben vijf jaar oud.']),
      say('nummer', 'Does your brother have my number or my address? (one person; use jouw)', 'Heeft jouw broer mijn nummer of mijn adres?'),
    ],
  ],
  'a1-lichaam': [
    [
      rewrite('hand', 'Mijn hand is klein.', 'Make hand plural, then ask a yes/no question.', 'Zijn mijn handen klein?'),
      rewrite('dokter', 'Bram gaat naar de dokter.', 'Begin with morgen and add moeten.', 'Morgen moet Bram naar de dokter gaan.'),
      rewrite('been', 'Ik heb pijn in mijn been.', 'Change ik to wij and make been plural.', 'Wij hebben pijn in onze benen.'),
      rewrite('medicijn', 'Jij koopt een medicijn.', 'Ask a yes/no question with mogen and add hier.', 'Mag jij hier een medicijn kopen?'),
    ], [
      say('rug', 'Today my father cannot work, but he has no pain in his back.', 'Vandaag kan mijn vader niet werken, maar hij heeft geen pijn in zijn rug.'),
      say('apotheek', 'Tomorrow we must buy medicine at the pharmacy. (use een medicijn)', 'Morgen moeten wij een medicijn in de apotheek kopen.', ['Morgen moeten wij in de apotheek een medicijn kopen.']),
      say('voet', 'Can your sister walk well, or does she have pain in her feet? (use jouw)', 'Kan jouw zus goed lopen of heeft zij pijn in haar voeten?'),
      say('oog', 'The doctor wants to look at my eyes and my ears.', 'De dokter wil naar mijn ogen en mijn oren kijken.'),
    ],
  ],
  'a1-weer': [
    [
      rewrite('winter', 'Ik ga naar school.', 'Change ik to jij, begin with in de winter, and add a warm coat using met.', 'In de winter ga jij met een warme jas naar school.'),
      rewrite('regenen', 'Het regent op maandag.', 'Ask a yes/no question and replace maandag with dinsdag.', 'Regent het op dinsdag?'),
      rewrite('wolk', 'Er is een wolk.', 'Begin with vandaag, use many clouds, and describe them as dark.', 'Vandaag zijn er veel donkere wolken.'),
      rewrite('buiten', 'Bram werkt buiten.', 'Begin with op vrijdag and add kunnen plus a negative.', 'Op vrijdag kan Bram niet buiten werken.'),
    ], [
      say('zomer', 'In summer we like swimming, but in winter we stay inside. (use zijn for stay)', 'In de zomer zwemmen wij graag, maar in de winter zijn wij binnen.'),
      say('wind', 'Today there is a lot of wind, but it is not cold.', 'Vandaag is er veel wind, maar het is niet koud.'),
      say('nat', 'On Monday at eight o’clock Lotte goes to school with a wet coat.', 'Op maandag om acht uur gaat Lotte met een natte jas naar school.', ['Op maandag om acht uur gaat Lotte naar school met een natte jas.', 'Op maandag gaat Lotte om acht uur met een natte jas naar school.', 'Op maandag gaat Lotte om acht uur naar school met een natte jas.']),
      say('sneeuw', 'Can your brother cycle in the snow, or does he want to walk? (use jouw)', 'Kan jouw broer in de sneeuw fietsen of wil hij lopen?'),
    ],
  ],
  'a1-winkelen': [
    [
      rewrite('betalen', 'Ik betaal met de kaart.', 'Change ik to jij, add kunnen, and ask a yes/no question.', 'Kan jij met de kaart betalen?'),
      rewrite('prijs', 'De prijs is goed.', 'Make prijs plural and make the sentence negative.', 'De prijzen zijn niet goed.'),
      rewrite('kassa', 'Lotte gaat naar de kassa.', 'Begin with nu and add moeten.', 'Nu moet Lotte naar de kassa gaan.'),
      rewrite('winkelmandje', 'Ik heb een winkelmandje nodig.', 'Change ik to wij and say that we need no basket.', 'Wij hebben geen winkelmandje nodig.'),
    ], [
      say('korting', 'Today the shop is open, and we can buy a coat with a discount.', 'Vandaag is de winkel open en wij kunnen een jas met korting kopen.', ['Vandaag is de winkel open en wij kunnen met korting een jas kopen.']),
      say('contant', 'Must I pay in cash, or can I pay by card?', 'Moet ik contant betalen of kan ik met de kaart betalen?', ['Moet ik contant betalen of kan ik met kaart betalen?']),
      say('genoeg', 'I want to buy the cheap shoes, but I do not have enough money.', 'Ik wil de goedkope schoenen kopen, maar ik heb niet genoeg geld.'),
      say('bon', 'How much does the red coat cost, and where is my receipt?', 'Hoeveel kost de rode jas en waar is mijn bon?'),
    ],
  ],
  'a1-tellen': [
    [
      rewrite('dertien', 'Er is een stoel in de kamer.', 'Use thirteen chairs and describe them as new.', 'Er zijn dertien nieuwe stoelen in de kamer.'),
      rewrite('twintig', 'Jij hebt twintig euro.', 'Ask how much money the other person has. Start with hoeveel geld.', 'Hoeveel geld heb jij?'),
      rewrite('vijftig', 'Ik koop een boek.', 'Change ik to wij, add fifty books, and begin with morgen.', 'Morgen kopen wij vijftig boeken.'),
      rewrite('helft', 'Ik betaal twintig euro.', 'Change ik to jij, say half rather than twenty euros, and ask a yes/no question.', 'Betaal jij de helft?'),
    ], [
      say('veertien', 'In the kitchen there are fourteen clean plates and sixteen cups.', 'In de keuken zijn er veertien schone borden en zestien koppen.', ['In de keuken zijn veertien schone borden en zestien koppen.']),
      say('dertig', 'Tomorrow I must pay thirty euros, but I only have twenty euros. (use maar for only)', 'Morgen moet ik dertig euro betalen, maar ik heb maar twintig euro.'),
      say('honderd', 'Do you want to buy a hundred red coats or fifty yellow coats? (one person)', 'Wil jij honderd rode jassen of vijftig gele jassen kopen?'),
      say('achttien', 'The coat costs eighteen euros and the bag costs nineteen euros.', 'De jas kost achttien euro en de tas kost negentien euro.'),
    ],
  ],
  'a1-kalender': [
    [
      rewrite('januari', 'Ik werk in Brussel.', 'Change ik to jij and add in januari at the beginning.', 'In januari werk jij in Brussel.'),
      rewrite('ochtend', 'Bram gaat naar school.', 'Begin with op maandag and add in de ochtend before the destination.', 'Op maandag gaat Bram in de ochtend naar school.'),
      rewrite('maand', 'Er is een maand.', 'Ask whether there are twelve months in a year.', 'Zijn er twaalf maanden in een jaar?'),
      rewrite('avond', 'Lotte moet in de avond werken.', 'Ask a yes/no question and make werken negative.', 'Moet Lotte in de avond niet werken?', ['Moet Lotte niet in de avond werken?']),
    ], [
      say('februari', 'In February my brother works at home, but in March he goes to Brussels.', 'In februari werkt mijn broer thuis, maar in maart gaat hij naar Brussel.', ['In februari werkt mijn broer thuis, maar hij gaat in maart naar Brussel.']),
      say('minuut', 'Can you wait ten minutes on Tuesday morning? (one person; use op dinsdag in de ochtend)', 'Kan jij op dinsdag in de ochtend tien minuten wachten?'),
      say('juli', 'In July we want to swim every day, but in December we cannot swim outside.', 'In juli willen wij elke dag zwemmen, maar in december kunnen wij niet buiten zwemmen.', ['In juli willen wij elke dag zwemmen, maar wij kunnen in december niet buiten zwemmen.', 'In juli willen wij elke dag zwemmen, maar in december kunnen wij buiten niet zwemmen.']),
      say('datum', 'What is the date, and at what time must your mother work? (use jouw)', 'Wat is de datum en hoe laat moet jouw moeder werken?'),
    ],
  ],
  'a1-de-weg': [
    [
      rewrite('naast', 'De apotheek is naast het station.', 'Ask where the pharmacy is, then answer with the original sentence.', 'Waar is de apotheek? De apotheek is naast het station.'),
      rewrite('brug', 'Ik ga naar de brug.', 'Change ik to jij, begin with morgen, and add moeten.', 'Morgen moet jij naar de brug gaan.'),
      rewrite('rechts', 'Lotte gaat rechts bij het stoplicht.', 'Ask a yes/no question and replace rechts with links.', 'Gaat Lotte links bij het stoplicht?'),
      rewrite('ingang', 'De ingang is voor het huis.', 'Deny voor and contrast it with achter using maar.', 'De ingang is niet voor het huis, maar achter het huis.'),
    ], [
      say('tegenover', 'The bakery is opposite the station, but the pharmacy is next to the hospital.', 'De bakker is tegenover het station, maar de apotheek is naast het ziekenhuis.'),
      say('rechtdoor', 'Today you must go straight ahead, and then you can go left. (one person)', 'Vandaag moet jij rechtdoor gaan en dan kan jij links gaan.'),
      say('tussen', 'Are there two trees between the entrance and the exit?', 'Zijn er twee bomen tussen de ingang en de uitgang?'),
      say('kruispunt', 'Tomorrow we cannot cycle at the crossroads: there is a lot of traffic.', 'Morgen kunnen wij niet op het kruispunt fietsen: er is veel verkeer.', ['Morgen kunnen wij op het kruispunt niet fietsen: er is veel verkeer.']),
    ],
  ],
  'a1-elke-dag': [
    [
      rewrite('wassen', 'Lotte wast haar handen.', 'Change Lotte to wij and begin with nu. Keep the possessive consistent.', 'Nu wassen wij onze handen.'),
      rewrite('nemen', 'Bram neemt de trein.', 'Add morgen and moeten, then ask a yes/no question.', 'Moet Bram morgen de trein nemen?'),
      rewrite('sluiten', 'Lotte sluit de deur.', 'Change Lotte to wij, begin with om acht uur, and make it negative.', 'Om acht uur sluiten wij de deur niet.'),
      rewrite('geven', 'Ik geef mijn moeder een pen.', 'Change ik to wij, keeping the possessive consistent, and add morgen at the beginning.', 'Morgen geven wij onze moeder een pen.'),
    ], [
      say('poetsen', 'In the morning we wash our faces, and then we brush our teeth.', 'In de ochtend wassen wij ons gezicht en dan poetsen wij onze tanden.'),
      say('beginnen', 'At what time does your brother begin, and at what time must he stop? (use jouw)', 'Hoe laat begint jouw broer en hoe laat moet hij stoppen?'),
      say('bezoeken', 'On Sunday we want to visit our mother, but she must work.', 'Op zondag willen wij onze moeder bezoeken, maar zij moet werken.'),
      say('gebruiken', 'Today you cannot use my bicycle, but you can take the bus. (one person)', 'Vandaag kan jij mijn fiets niet gebruiken, maar jij kan de bus nemen.', ['Vandaag kan jij mijn fiets niet gebruiken, maar jij kunt de bus nemen.']),
    ],
  ],
  'a1-school-werk': [
    [
      rewrite('huiswerk', 'Ik maak mijn huiswerk.', 'Change ik to wij, add moeten, and begin with in de avond.', 'In de avond moeten wij ons huiswerk maken.'),
      rewrite('collega', 'Mijn collega heeft een laptop.', 'Begin with morgen, add moeten kopen, and describe the laptop as new.', 'Morgen moet mijn collega een nieuwe laptop kopen.'),
      rewrite('examen', 'Jij hebt op vrijdag een examen.', 'Ask a yes/no question and describe the exam as new.', 'Heb jij op vrijdag een nieuw examen?'),
      rewrite('agenda', 'De agenda is in mijn tas.', 'Replace de agenda with a possessive for Bram and ask where it is.', 'Waar is zijn agenda?'),
    ], [
      say('cursus', 'Tomorrow my sister begins a new course, but she has no computer.', 'Morgen begint mijn zus een nieuwe cursus, maar zij heeft geen computer.'),
      say('leraar', 'Can our teacher help with the exercise, or must we work at home?', 'Kan onze leraar met de oefening helpen of moeten wij thuis werken?', ['Kan onze leraar helpen met de oefening of moeten wij thuis werken?']),
      say('kantoor', 'At the office there are three students, and they must work on their laptops.', 'Op kantoor zijn er drie studenten en zij moeten op hun laptops werken.', ['Op het kantoor zijn er drie studenten en zij moeten op hun laptops werken.']),
      say('toets', 'At what time is the test, and where is my new notebook?', 'Hoe laat is de toets en waar is mijn nieuwe schrift?'),
    ],
  ],
  'a1-op-reis': [
    [
      rewrite('ticket', 'Ik koop een ticket.', 'Change ik to wij, use two tickets, add moeten, and begin with morgen.', 'Morgen moeten wij twee tickets kopen.'),
      rewrite('koffer', 'Jij hebt een koffer.', 'Describe the suitcase as big and ask a yes/no question.', 'Heb jij een grote koffer?'),
      rewrite('reserveren', 'Bram reserveert een kamer.', 'Say that Bram cannot reserve a room today. Start with vandaag.', 'Vandaag kan Bram geen kamer reserveren.'),
      rewrite('vliegtuig', 'Lotte gaat met het vliegtuig.', 'Ask how she is travelling using hoe, then answer with the original sentence.', 'Hoe gaat Lotte? Lotte gaat met het vliegtuig.'),
    ], [
      say('paspoort', 'Tomorrow we want to travel, but my brother does not have his passport.', 'Morgen willen wij reizen, maar mijn broer heeft zijn paspoort niet.'),
      say('vertraging', 'The train is delayed, and we must wait on the platform. (use heeft vertraging)', 'De trein heeft vertraging en wij moeten op het perron wachten.'),
      say('huren', 'Can you rent two bicycles at the hotel, or must we walk? (one person)', 'Kan jij twee fietsen bij het hotel huren of moeten wij lopen?', ['Kan jij bij het hotel twee fietsen huren of moeten wij lopen?']),
      say('vertrek', 'On Monday our departure is at eight o’clock and our arrival is at ten o’clock.', 'Op maandag is ons vertrek om acht uur en onze aankomst is om tien uur.', ['Op maandag is ons vertrek om acht uur en is onze aankomst om tien uur.']),
    ],
  ],
  'a1-beschrijven': [
    [
      rewrite('smal', 'De straat is smal.', 'Say we cycle in a narrow street tomorrow. Begin with morgen.', 'Morgen fietsen wij in een smalle straat.'),
      rewrite('zwaar', 'Ik draag een tas.', 'Change ik to jij, describe the bag as heavy, and ask a yes/no question.', 'Draag jij een zware tas?'),
      rewrite('moeilijk', 'De oefening is moeilijk.', 'Make oefening plural and make the sentence negative.', 'De oefeningen zijn niet moeilijk.'),
      rewrite('boos', 'Bram is boos.', 'Begin with vandaag, replace Bram with hij, and make it negative.', 'Vandaag is hij niet boos.'),
    ], [
      say('lang', 'Today we walk in a long, narrow street, but we do not walk fast.', 'Vandaag lopen wij in een lange, smalle straat, maar wij lopen niet snel.', ['Vandaag wandelen wij in een lange, smalle straat, maar wij wandelen niet snel.']),
      say('bang', 'The small child is afraid, but the big dog is sweet.', 'Het kleine kind is bang, maar de grote hond is lief.'),
      say('druk', 'Can your brother work in a busy office, or does he want to work at home? (use jouw)', 'Kan jouw broer in een druk kantoor werken of wil hij thuis werken?', ['Kan jouw broer werken in een druk kantoor of wil hij thuis werken?']),
      say('lekker', 'The rice is tasty, but the bread is hard and the coffee is cold.', 'De rijst is lekker, maar het brood is hard en de koffie is koud.'),
    ],
  ],
};

Object.assign(finalChallenges, {
  'a2-wonen': [
    [
      rewrite('appartement', 'Emma ziet een klein appartement.', 'Use the perfect tense and begin with gisteren.', 'Gisteren heeft Emma een klein appartement gezien.'),
      rewrite('contract', 'Jij leest het contract.', 'Use the perfect tense, describe the contract as new, and ask a yes/no question.', 'Heb jij het nieuwe contract gelezen?'),
      rewrite('lift', 'Wij gaan met de lift naar de verdieping.', 'Use the perfect tense and begin with gisteren.', 'Gisteren zijn wij met de lift naar de verdieping gegaan.'),
      rewrite('waarborg', 'Bram heeft de waarborg.', 'Add moeten betalen, make the payment negative, and begin with vandaag.', 'Vandaag moet Bram de waarborg niet betalen.'),
    ], [
      say('kelder', 'Yesterday we saw a flat with a small cellar and a big attic.', 'Gisteren hebben wij een appartement met een kleine kelder en een grote zolder gezien.', ['Gisteren hebben wij een appartement gezien met een kleine kelder en een grote zolder.']),
      say('verwarming', 'Have you seen the heating, or must we go to the flat? (one person)', 'Heb jij de verwarming gezien of moeten wij naar het appartement gaan?'),
      say('voordeur', 'In the morning Lotte went to the front door, but she found no parcel.', 'In de ochtend is Lotte naar de voordeur gegaan, maar zij heeft geen pakket gevonden.'),
      say('terras', 'On Saturday we worked on the terrace, and then we drank coffee in the garden.', 'Op zaterdag hebben wij op het terras gewerkt en dan hebben wij koffie in de tuin gedronken.', ['Op zaterdag hebben wij op het terras gewerkt en dan hebben wij in de tuin koffie gedronken.']),
    ],
  ],
  'a2-familie-feest': [
    [
      rewrite('cadeau', 'Ik koop een cadeau voor mijn tante.', 'Change ik to wij, use the perfect, and begin with gisteren.', 'Gisteren hebben wij een cadeau voor onze tante gekocht.'),
      rewrite('gast', 'Er komt een gast naar het feest.', 'Use three guests and put the sentence in the perfect.', 'Er zijn drie gasten naar het feest gekomen.'),
      rewrite('taart', 'Jij maakt een taart voor jouw oma.', 'Use the perfect tense, add al, and ask a yes/no question.', 'Heb jij al een taart voor jouw oma gemaakt?', ['Heb jij al een taart voor je oma gemaakt?']),
      rewrite('uitnodiging', 'Bram leest de uitnodiging.', 'Use the perfect tense and say not yet with nog niet.', 'Bram heeft de uitnodiging nog niet gelezen.'),
    ], [
      say('bruiloft', 'On Saturday our aunt went to the wedding by train.', 'Op zaterdag is onze tante met de trein naar de bruiloft gegaan.'),
      say('kaars', 'Yesterday I bought twelve candles, but my sister made the cake.', 'Gisteren heb ik twaalf kaarsen gekocht, maar mijn zus heeft de taart gemaakt.'),
      say('boeket', 'Has your uncle bought a bouquet for the bride, or has he bought a book? (use jouw)', 'Heeft jouw oom een boeket voor de bruid gekocht of heeft hij een boek gekocht?', ['Heeft jouw oom voor de bruid een boeket gekocht of heeft hij een boek gekocht?', 'Heeft jouw oom een boeket gekocht voor de bruid of heeft hij een boek gekocht?']),
      say('verjaardag', 'On my birthday our family ate in the garden and drank tea. (use gezin)', 'Op mijn verjaardag heeft ons gezin in de tuin gegeten en thee gedronken.', ['Op mijn verjaardag heeft ons gezin in de tuin gegeten en heeft het thee gedronken.']),
    ],
  ],
  'a2-markt': [
    [
      rewrite('aardbei', 'Ik koop een aardbei.', 'Use the perfect, change ik to wij, use twelve strawberries, and begin with gisteren.', 'Gisteren hebben wij twaalf aardbeien gekocht.'),
      rewrite('ui', 'Bram kookt met een ui.', 'Use the perfect and two onions.', 'Bram heeft met twee uien gekookt.'),
      rewrite('spinazie', 'Jij eet spinazie.', 'Use the perfect tense, add al, and ask a yes/no question.', 'Heb jij al spinazie gegeten?'),
      rewrite('citroen', 'Lotte koopt citroenen.', 'Use the perfect, begin with vandaag, and say she bought no lemons.', 'Vandaag heeft Lotte geen citroenen gekocht.'),
    ], [
      say('paprika', 'Yesterday we bought three red peppers and two green courgettes at the market.', 'Gisteren hebben wij drie rode paprika’s en twee groene courgettes op de markt gekocht.', ['Gisteren hebben wij op de markt drie rode paprika’s en twee groene courgettes gekocht.']),
      say('knoflook', 'Have you cooked with garlic and onions, or have you made bread? (one person)', 'Heb jij met knoflook en uien gekookt of heb jij brood gemaakt?', ['Heb jij gekookt met knoflook en uien of heb jij brood gemaakt?']),
      say('meloen', 'On Saturday Lotte went to the market, but she bought no melon.', 'Op zaterdag is Lotte naar de markt gegaan, maar zij heeft geen meloen gekocht.'),
      say('champignon', 'Today we must buy mushrooms, but yesterday we already bought broccoli.', 'Vandaag moeten wij champignons kopen, maar gisteren hebben wij al broccoli gekocht.', ['Vandaag moeten wij champignons kopen, maar wij hebben gisteren al broccoli gekocht.']),
    ],
  ],
  'a2-restaurant': [
    [
      rewrite('soep', 'Bram bestelt soep. Hij heeft honger.', 'Join with omdat, keeping Bram first.', 'Bram bestelt soep omdat hij honger heeft.'),
      rewrite('rekening', 'Jij ziet de rekening.', 'Use the perfect, add al, and ask a yes/no question.', 'Heb jij de rekening al gezien?'),
      rewrite('nagerecht', 'Lotte wil een nagerecht bestellen.', 'Begin with Ik denk dat and make the dessert negative.', 'Ik denk dat Lotte geen nagerecht wil bestellen.', ['Ik denk dat Lotte geen nagerecht bestellen wil.']),
      rewrite('menukaart', 'Wij lezen de menukaart. Wij bestellen.', 'Make the first clause a condition using als, then keep the second clause.', 'Als wij de menukaart lezen, bestellen wij.'),
    ], [
      say('ober', 'The waiter says that the main course is hot, but we have not received any cutlery yet. (use hebben for received)', 'De ober zegt dat het hoofdgerecht warm is, maar wij hebben nog geen bestek.'),
      say('salade', 'Yesterday I ordered a salad because I do not want to eat meat.', 'Gisteren heb ik een salade besteld omdat ik geen vlees wil eten.'),
      say('fooi', 'If the soup is tasty, I want to give the waiter a tip.', 'Als de soep lekker is, wil ik de ober een fooi geven.', ['Als de soep lekker is, dan wil ik de ober een fooi geven.']),
      say('bestelling', 'Have you asked for the bill, or must we still wait for our order? (one person)', 'Heb jij de rekening gevraagd of moeten wij nog op onze bestelling wachten?', ['Heb jij om de rekening gevraagd of moeten wij nog op onze bestelling wachten?', 'Heb jij de rekening gevraagd of moeten wij nog wachten op onze bestelling?', 'Heb jij om de rekening gevraagd of moeten wij nog wachten op onze bestelling?']),
    ],
  ],
  'a2-vrije-tijd': [
    [
      rewrite('gitaar', 'Lotte oefent op de gitaar. Zij wil een lied spelen.', 'Join with omdat, keeping Lotte first.', 'Lotte oefent op de gitaar omdat zij een lied wil spelen.'),
      rewrite('wedstrijd', 'Ons team wint de wedstrijd.', 'Use the perfect and begin with gisteren.', 'Gisteren heeft ons team de wedstrijd gewonnen.'),
      rewrite('concert', 'Wij gaan naar het concert. Wij zijn niet moe.', 'Begin with the condition Als wij niet moe zijn.', 'Als wij niet moe zijn, gaan wij naar het concert.'),
      rewrite('fotograferen', 'Jij fotografeert een schilderij.', 'Use the perfect, describe the painting as beautiful, and ask a yes/no question.', 'Heb jij een mooi schilderij gefotografeerd?'),
    ], [
      say('bibliotheek', 'Tomorrow I want to go to the library because I must practise Dutch.', 'Morgen wil ik naar de bibliotheek gaan omdat ik Nederlands moet oefenen.'),
      say('tennis', 'If it rains on Saturday, we cannot play tennis outside.', 'Als het op zaterdag regent, kunnen wij niet buiten tennis spelen.'),
      say('piano', 'My sister has played the piano, but she has never played the violin.', 'Mijn zus heeft piano gespeeld, maar zij heeft nooit viool gespeeld.', ['Mijn zus heeft op de piano gespeeld, maar zij heeft nooit op de viool gespeeld.']),
      say('theater', 'Do you think that our friends want to go to the theatre on Saturday? (one person)', 'Denk jij dat onze vrienden op zaterdag naar het theater willen gaan?'),
    ],
  ],
  'a2-hotel': [
    [
      rewrite('reservering', 'Bram maakt de reservering. Hij wil een kamer.', 'Join with omdat, keeping Bram first.', 'Bram maakt de reservering omdat hij een kamer wil.'),
      rewrite('sleutelkaart', 'Jij vindt de sleutelkaart.', 'Use the perfect, add al, and ask a yes/no question.', 'Heb jij de sleutelkaart al gevonden?'),
      rewrite('ontbijt', 'Wij eten het ontbijt in het hotel.', 'Use the perfect and begin with in de ochtend.', 'In de ochtend hebben wij het ontbijt in het hotel gegeten.', ['In de ochtend hebben wij in het hotel het ontbijt gegeten.']),
      rewrite('airconditioning', 'De airconditioning werkt niet.', 'Begin with De receptionist zegt dat.', 'De receptionist zegt dat de airconditioning niet werkt.'),
    ], [
      say('bevestiging', 'Yesterday we read the confirmation, but we still have to pay for the overnight stay.', 'Gisteren hebben wij de bevestiging gelezen, maar wij moeten de overnachting nog betalen.', ['Gisteren hebben wij de bevestiging gelezen, maar wij moeten nog de overnachting betalen.', 'Gisteren hebben wij de bevestiging gelezen, maar wij moeten nog voor de overnachting betalen.']),
      say('tweepersoonskamer', 'We want to reserve a double room because our children are coming too.', 'Wij willen een tweepersoonskamer reserveren omdat onze kinderen ook komen.'),
      say('receptie', 'If the hairdryer does not work, you must go to reception. (one person)', 'Als de haardroger niet werkt, moet jij naar de receptie gaan.'),
      say('identiteitskaart', 'Have you found your identity card in the safe, or must you look in your suitcase? (one person; use jouw)', 'Heb jij jouw identiteitskaart in de kluis gevonden of moet jij in jouw koffer zoeken?', ['Heb jij jouw identiteitskaart gevonden in de kluis of moet jij in jouw koffer zoeken?', 'Heb jij jouw identiteitskaart in de kluis gevonden of moet jij in jouw koffer kijken?', 'Heb jij jouw identiteitskaart gevonden in de kluis of moet jij in jouw koffer kijken?']),
    ],
  ],
  'a2-huishouden': [
    [
      rewrite('opruimen', 'Ik ruim de keuken op.', 'Change ik to wij, use the perfect, and begin with gisteren.', 'Gisteren hebben wij de keuken opgeruimd.'),
      rewrite('afwassen', 'Bram wil de borden afwassen. De vaatwasser is kapot.', 'Join with omdat, keeping Bram first.', 'Bram wil de borden afwassen omdat de vaatwasser kapot is.'),
      rewrite('afdrogen', 'Jij hebt de koppen afgedroogd.', 'Add al and ask a yes/no question.', 'Heb jij de koppen al afgedroogd?'),
      rewrite('stofzuigen', 'Lotte stofzuigt de woonkamer.', 'Begin with Ik denk dat, add moeten, and keep woonkamer.', 'Ik denk dat Lotte de woonkamer moet stofzuigen.'),
    ], [
      say('wasgoed', 'Yesterday I ironed the laundry, but I have not put the iron away yet. (use opgeruimd)', 'Gisteren heb ik het wasgoed gestreken, maar ik heb het strijkijzer nog niet opgeruimd.'),
      say('dweilen', 'If you mop the floor, you must use a bucket of water. (one person)', 'Als jij de vloer dweilt, moet jij een emmer water gebruiken.'),
      say('schoonmaken', 'Bram says that he has cleaned the kitchen with a sponge.', 'Bram zegt dat hij de keuken met een spons heeft schoongemaakt.', ['Bram zegt dat hij de keuken met een spons schoongemaakt heeft.']),
      say('wasrek', 'Tomorrow we must buy a clothes horse because our washing machine is broken.', 'Morgen moeten wij een wasrek kopen omdat onze wasmachine kapot is.'),
    ],
  ],
  'a2-kleding-kiezen': [
    [
      rewrite('mouw', 'Mijn mouw is lang.', 'Make mouw plural and compare with your sleeves using langer dan jouw mouwen.', 'Mijn mouwen zijn langer dan jouw mouwen.'),
      rewrite('passen', 'Jij past een trui.', 'Use the perfect, describe the jumper as blue, and ask a yes/no question.', 'Heb jij een blauwe trui gepast?'),
      rewrite('katoen', 'De broek is goedkoop. De stof is katoen.', 'Use the superlative in the first sentence: it is the cheapest pair of trousers. Keep the second sentence.', 'De broek is de goedkoopste broek. De stof is katoen.'),
      rewrite('rits', 'Lotte koopt de jas niet. De rits is kapot.', 'Join with omdat, keeping Lotte first.', 'Lotte koopt de jas niet omdat de rits kapot is.'),
    ], [
      say('wol', 'This jumper is warmer than my shirt, and the fabric is wool. (start De trui)', 'De trui is warmer dan mijn hemd en de stof is wol.', ['De trui is warmer dan mijn shirt en de stof is wol.']),
      say('paskamer', 'Yesterday Lotte tried on a skirt in the fitting room, but the size is not good.', 'Gisteren heeft Lotte een rok in de paskamer gepast, maar de maat is niet goed.', ['Gisteren heeft Lotte in de paskamer een rok gepast, maar de maat is niet goed.']),
      say('ketting', 'I think that the necklace is more expensive than the ring, but the earrings are the most beautiful.', 'Ik denk dat de ketting duurder is dan de ring, maar de oorbellen zijn het mooist.', ['Ik denk dat de ketting duurder is dan de ring, maar de oorbellen zijn het mooiste.', 'Ik denk dat de ketting duurder dan de ring is, maar de oorbellen zijn het mooist.', 'Ik denk dat de ketting duurder dan de ring is, maar de oorbellen zijn het mooiste.']),
      say('zak', 'Do you want to buy the jacket with the biggest pockets because it is cheaper? (one person)', 'Wil jij de jas met de grootste zakken kopen omdat hij goedkoper is?'),
    ],
  ],
  'a2-buiten': [
    [
      rewrite('bos', 'Wij lopen in het bos.', 'Use the imperfect and begin with Toen ik klein was. Keep wij in the main clause.', 'Toen ik klein was, liepen wij in het bos.'),
      rewrite('tent', 'Ik slaap in een tent op de camping.', 'Change ik to wij and use the imperfect.', 'Wij sliepen in een tent op de camping.'),
      rewrite('rivier', 'De rivier is lang.', 'Use the imperfect and compare with the river in Leuven using langer dan.', 'De rivier was langer dan de rivier in Leuven.'),
      rewrite('boot', 'Jij gaat met de boot naar het eiland.', 'Use the perfect and ask a yes/no question.', 'Ben jij met de boot naar het eiland gegaan?'),
    ], [
      say('duin', 'When we were young, we walked in the dunes by the sea every summer.', 'Toen wij jong waren, liepen wij elke zomer in de duinen bij de zee.', ['Toen wij jong waren, liepen wij elke zomer in de duinen aan zee.', 'Toen wij jong waren, liepen wij elke zomer in de duinen aan de zee.']),
      say('berg', 'Yesterday we saw a mountain that was bigger than the hills. (use two clauses with en: the mountain was higher)', 'Gisteren hebben wij een berg gezien en de berg was groter dan de heuvels.'),
      say('picknick', 'We wanted to have a picnic by the river, but it rained. (use een picknick maken)', 'Wij wilden een picknick bij de rivier maken, maar het regende.', ['Wij wilden bij de rivier een picknick maken, maar het regende.']),
      say('haven', 'Did you see the big ship in the harbour when you were on holiday? (one person; use the imperfect)', 'Zag jij het grote schip in de haven toen jij op vakantie was?', ['Zag jij het grote schip in de haven toen jij met vakantie was?']),
    ],
  ],
  'a2-afspraak': [
    [
      rewrite('verzetten', 'Ik verzet mijn afspraak. Ik voel me ziek.', 'Join with omdat and change ik to wij throughout.', 'Wij verzetten onze afspraak omdat wij ons ziek voelen.'),
      rewrite('pleister', 'Jij koopt een pleister voor jouw knie.', 'Use the perfect, add al, and ask a yes/no question.', 'Heb jij al een pleister voor jouw knie gekocht?', ['Heb jij al een pleister voor je knie gekocht?']),
      rewrite('wachtkamer', 'Bram staat op in de wachtkamer.', 'Use the perfect and begin with om half tien.', 'Om half tien is Bram in de wachtkamer opgestaan.'),
      rewrite('zalf', 'Jij gebruikt de zalf.', 'Give an instruction without jij and add op jouw knie.', 'Gebruik de zalf op jouw knie!', ['Gebruik de zalf op je knie!']),
    ], [
      say('verpleegkundige', 'The nurse says that I must sit in the waiting room because the doctor is busy.', 'De verpleegkundige zegt dat ik in de wachtkamer moet zitten omdat de dokter het druk heeft.'),
      say('schouder', 'Yesterday I called the practice because I had pain in my shoulder.', 'Gisteren heb ik de praktijk gebeld omdat ik pijn in mijn schouder had.', ['Gisteren heb ik de praktijk gebeld omdat ik pijn had in mijn schouder.', 'Gisteren heb ik de praktijk gebeld omdat ik pijn aan mijn schouder had.', 'Gisteren heb ik naar de praktijk gebeld omdat ik pijn in mijn schouder had.']),
      say('recept', 'Have you read the prescription, or must your brother go to the pharmacy? (one person; use jouw)', 'Heb jij het recept gelezen of moet jouw broer naar de apotheek gaan?'),
      say('hoesten', 'If you cough a lot at night, you must make an appointment. (one person; use in de nacht)', 'Als jij in de nacht veel hoest, moet jij een afspraak maken.', ['Als jij in de nacht veel hoest, dan moet jij een afspraak maken.', 'Als jij veel hoest in de nacht, moet jij een afspraak maken.', 'Als jij veel hoest in de nacht, dan moet jij een afspraak maken.']),
    ],
  ],
  'a2-digitaal': [
    [
      rewrite('bestand', 'Ik sla het bestand op.', 'Use the perfect and begin with gisteren.', 'Gisteren heb ik het bestand opgeslagen.'),
      rewrite('printer', 'De printer is kapot. De printer staat op mijn tafel.', 'Join with a relative clause after De printer.', 'De printer die op mijn tafel staat, is kapot.'),
      rewrite('inloggen', 'Jij logt in op de website.', 'Begin with Ik weet dat and use the perfect.', 'Ik weet dat jij op de website hebt ingelogd.', ['Ik weet dat jij op de website ingelogd hebt.']),
      rewrite('bijlage', 'Lotte heeft de bijlage afgedrukt.', 'Make it negative with nog niet, keeping Lotte first.', 'Lotte heeft de bijlage nog niet afgedrukt.'),
    ], [
      say('bericht', 'I have saved the message that my sister sent yesterday. (use gestuurd heeft in the relative clause)', 'Ik heb het bericht dat mijn zus gisteren gestuurd heeft, opgeslagen.', ['Ik heb het bericht dat mijn zus gisteren heeft gestuurd, opgeslagen.']),
      say('wachtwoord', 'Do you know the password that I need to log in? (one person)', 'Ken jij het wachtwoord dat ik nodig heb om in te loggen?', ['Weet jij het wachtwoord dat ik nodig heb om in te loggen?']),
      say('oplader', 'The charger that is on the table belongs to the smartphone that I bought yesterday. (use is van)', 'De oplader die op tafel is, is van de smartphone die ik gisteren heb gekocht.', ['De oplader die op tafel is, is van de smartphone die ik gisteren gekocht heb.']),
      say('verbinding', 'If the connection does not work, I cannot download the file that I have received.', 'Als de verbinding niet werkt, kan ik het bestand dat ik heb ontvangen, niet downloaden.', ['Als de verbinding niet werkt, kan ik het bestand dat ik ontvangen heb, niet downloaden.']),
    ],
  ],
  'a2-onderweg': [
    [
      rewrite('overstappen', 'Wij stappen in Brussel over.', 'Use the perfect and begin with gisteren.', 'Gisteren zijn wij in Brussel overgestapt.'),
      rewrite('dienstregeling', 'Jij leest de dienstregeling.', 'Add proberen with te, use the future with zullen, and ask a yes/no question.', 'Zul jij proberen de dienstregeling te lezen?'),
      rewrite('zitplaats', 'Ik vind een zitplaats.', 'Use the perfect, make it negative, and begin with in de spits.', 'In de spits heb ik geen zitplaats gevonden.'),
      rewrite('storing', 'Er is een storing. De trein komt later.', 'Make the first clause a condition with als, and use zullen in the second.', 'Als er een storing is, zal de trein later komen.'),
    ], [
      say('overstap', 'Tomorrow we will have to change trains in Brussels because there is a diversion. (use zullen moeten overstappen)', 'Morgen zullen wij in Brussel moeten overstappen omdat er een omleiding is.', ['Morgen zullen wij moeten overstappen in Brussel omdat er een omleiding is.']),
      say('kaartautomaat', 'Two days ago I tried to buy a ticket at the ticket machine, but it did not work.', 'Twee dagen geleden heb ik geprobeerd een ticket bij de kaartautomaat te kopen, maar hij werkte niet.', ['Twee dagen geleden heb ik geprobeerd bij de kaartautomaat een ticket te kopen, maar hij werkte niet.']),
      say('buschauffeur', 'The bus driver says that we will arrive at the station in ten minutes.', 'De buschauffeur zegt dat wij over tien minuten bij het station zullen aankomen.', ['De buschauffeur zegt dat wij over tien minuten aan het station zullen aankomen.', 'De buschauffeur zegt dat wij over tien minuten op het station zullen aankomen.']),
      say('controleur', 'Have you given the ticket to the inspector, or is it still in your bag? (one person; use jouw)', 'Heb jij het ticket aan de controleur gegeven of is het nog in jouw tas?', ['Heb jij de controleur het ticket gegeven of is het nog in jouw tas?', 'Heb jij het ticket aan de controleur gegeven of zit het nog in jouw tas?', 'Heb jij de controleur het ticket gegeven of zit het nog in jouw tas?']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'a2-dieren': [
    [
      rewrite('konijn', 'Het konijn is wit. Het konijn zit in de tuin.', 'Join with a relative clause after Het konijn, then make konijn plural.', 'De konijnen die in de tuin zitten, zijn wit.'),
      rewrite('paard', 'De boer heeft een paard.', 'Use the imperfect and describe the horse as bigger than Max.', 'De boer had een paard dat groter was dan Max.'),
      rewrite('geit', 'Noor geeft de geit brood.', 'Use the perfect and make geit plural.', 'Noor heeft de geiten brood gegeven.'),
      rewrite('eend', 'Er zwemt een eend bij de rivier.', 'Use three ducks, the imperfect, and begin with vroeger.', 'Vroeger zwommen er drie eenden bij de rivier.'),
    ], [
      say('olifant', 'The elephant that we saw yesterday was bigger than the horses on the farm.', 'De olifant die wij gisteren hebben gezien, was groter dan de paarden op de boerderij.', ['De olifant die wij gisteren gezien hebben, was groter dan de paarden op de boerderij.']),
      say('staart', 'The fox has a longer tail than the rabbit that lives in our garden.', 'De vos heeft een langere staart dan het konijn dat in onze tuin woont.'),
      say('boerderij', 'When I was small, my grandfather had a farm with cows and sheep.', 'Toen ik klein was, had mijn opa een boerderij met koeien en schapen.'),
      say('vlinder', 'Have you photographed the yellow butterfly that was sitting on the tree? (one person)', 'Heb jij de gele vlinder gefotografeerd die op de boom zat?', ['Heb jij de gele vlinder die op de boom zat, gefotografeerd?']),
    ],
  ],
  'a2-beroepen': [
    [
      rewrite('loodgieter', 'De loodgieter komt morgen. De loodgieter heeft de douche gemaakt.', 'Join with a relative clause after De loodgieter and add zullen to the main clause.', 'De loodgieter die de douche heeft gemaakt, zal morgen komen.', ['De loodgieter die de douche gemaakt heeft, zal morgen komen.']),
      rewrite('kok', 'De kok heeft een gerecht gemaakt.', 'Begin with Lotte zegt dat, retaining the perfect tense.', 'Lotte zegt dat de kok een gerecht heeft gemaakt.', ['Lotte zegt dat de kok een gerecht gemaakt heeft.']),
      rewrite('salaris', 'Mijn werknemer heeft een salaris.', 'Make werknemer plural and describe the salary as good.', 'Mijn werknemers hebben een goed salaris.'),
      rewrite('kapper', 'Jij gaat morgen naar de kapper.', 'Add moeten and ask a yes/no question.', 'Moet jij morgen naar de kapper gaan?'),
    ], [
      say('elektricien', 'The electrician who came yesterday says that the cable is broken.', 'De elektricien die gisteren is gekomen, zegt dat de kabel kapot is.', ['De elektricien die gisteren gekomen is, zegt dat de kabel kapot is.']),
      say('postbode', 'Tomorrow the postman will have the parcel that my aunt has sent.', 'Morgen zal de postbode het pakket hebben dat mijn tante heeft gestuurd.', ['Morgen zal de postbode het pakket dat mijn tante heeft gestuurd, hebben.']),
      say('tandarts', 'I have called the dentist because my sister has pain in her tooth.', 'Ik heb de tandarts gebeld omdat mijn zus pijn in haar tand heeft.', ['Ik heb de tandarts gebeld omdat mijn zus pijn heeft in haar tand.', 'Ik heb naar de tandarts gebeld omdat mijn zus pijn in haar tand heeft.', 'Ik heb naar de tandarts gebeld omdat mijn zus pijn heeft in haar tand.']),
      say('werkgever', 'Our employer thinks that the new employee will work more than the painter.', 'Onze werkgever denkt dat de nieuwe werknemer meer zal werken dan de schilder.', ['Onze werkgever denkt dat de nieuwe werknemer meer dan de schilder zal werken.']),
    ],
  ],
  'a2-karakter': [
    [
      rewrite('geduldig', 'De leraar is geduldig.', 'Add niet before geduldig and begin with Ik denk dat.', 'Ik denk dat de leraar niet geduldig is.'),
      rewrite('bezorgd', 'Mijn moeder is bezorgd. Ik voel me ziek.', 'Join with omdat and change ik to wij in the reason.', 'Mijn moeder is bezorgd omdat wij ons ziek voelen.'),
      rewrite('glimlachen', 'Het verlegen kind glimlacht.', 'Use the perfect and begin with vandaag.', 'Vandaag heeft het verlegen kind geglimlacht.'),
      rewrite('eerlijk', 'Noor is een eerlijk kind.', 'Change Noor to mijn vrienden and make the rest of the sentence plural.', 'Mijn vrienden zijn eerlijke kinderen.'),
    ], [
      say('eenzaam', 'Yesterday Lotte felt lonely because her friends could not come.', 'Gisteren voelde Lotte zich eenzaam omdat haar vrienden niet konden komen.'),
      say('vrolijk', 'I think that the cheerful teacher is friendlier than our strict neighbour.', 'Ik denk dat de vrolijke leraar aardiger is dan onze strenge buurman.', ['Ik denk dat de vrolijke leraar aardiger is dan onze strenge buurvrouw.']),
      say('teleurgesteld', 'Are you disappointed because you have not won the match? (one person)', 'Ben jij teleurgesteld omdat jij de wedstrijd niet hebt gewonnen?', ['Ben jij teleurgesteld omdat jij de wedstrijd niet gewonnen hebt?']),
      say('verlegen', 'The shy child has smiled, but she is still afraid to speak. (use verlegen)', 'Het verlegen kind heeft geglimlacht, maar zij is nog bang om te spreken.', ['Het verlegen kind heeft geglimlacht, maar zij is nog bang om te praten.', 'Het verlegen kind heeft geglimlacht, maar zij is nog altijd bang om te spreken.', 'Het verlegen kind heeft geglimlacht, maar zij is nog altijd bang om te praten.']),
    ],
  ],
  'a2-koken': [
    [
      rewrite('schillen', 'Jij schilt de appel.', 'Give an instruction without jij and use three apples.', 'Schil drie appels!'),
      rewrite('bakken', 'Bram bakt een pannenkoek.', 'Use the perfect, use six pancakes, and begin with gisteren.', 'Gisteren heeft Bram zes pannenkoeken gebakken.'),
      rewrite('mengen', 'Ik meng het meel en de melk.', 'Change ik to wij, use the perfect, and begin with dan.', 'Dan hebben wij het meel en de melk gemengd.'),
      rewrite('raspen', 'Jij raspt de kaas.', 'Use the perfect, add al, and ask a yes/no question.', 'Heb jij de kaas al geraspt?'),
    ], [
      say('honing', 'Yesterday we made pancakes with honey, but today we want to bake a cake with chocolate.', 'Gisteren hebben wij pannenkoeken met honing gebakken, maar vandaag willen wij een taart met chocolade bakken.', ['Gisteren hebben wij pannenkoeken met honing gemaakt, maar vandaag willen wij een taart met chocolade bakken.', 'Gisteren hebben wij pannenkoeken met honing gebakken, maar wij willen vandaag een taart met chocolade bakken.', 'Gisteren hebben wij pannenkoeken met honing gemaakt, maar wij willen vandaag een taart met chocolade bakken.']),
      say('gram', 'Mix a hundred grams of flour with a litre of milk, and then stir well.', 'Meng honderd gram meel met een liter melk en roer dan goed.'),
      say('waterkoker', 'Have you cleaned the kettle, or must I still do that? (one person; use schoongemaakt)', 'Heb jij de waterkoker schoongemaakt of moet ik dat nog doen?'),
      say('koekje', 'The biscuits that Lotte has baked are better than the cake from the shop.', 'De koekjes die Lotte heeft gebakken, zijn beter dan de taart uit de winkel.', ['De koekjes die Lotte gebakken heeft, zijn beter dan de taart uit de winkel.']),
    ],
  ],
  'a2-verzorging': [
    [
      rewrite('scheren', 'Ik scheer me aan de wastafel.', 'Change ik to wij, use the perfect, and begin with in de ochtend.', 'In de ochtend hebben wij ons aan de wastafel geschoren.'),
      rewrite('vinger', 'Jij wast jouw vinger.', 'Give an instruction without jij, use all your fingers, and use jouw.', 'Was al jouw vingers!'),
      rewrite('tandenborstel', 'Bram neemt zijn tandenborstel mee.', 'Use the perfect and ask a yes/no question.', 'Heeft Bram zijn tandenborstel meegenomen?'),
      rewrite('nek', 'Ik heb pijn in mijn nek.', 'Use the imperfect, change ik to zij (plural), and keep the possessive consistent.', 'Zij hadden pijn in hun nek.'),
    ], [
      say('scheermes', 'Yesterday Bram shaved with his new razor, but he did not wash his face.', 'Gisteren heeft Bram zich met zijn nieuwe scheermes geschoren, maar hij heeft zijn gezicht niet gewassen.', ['Gisteren heeft Bram zich geschoren met zijn nieuwe scheermes, maar hij heeft zijn gezicht niet gewassen.']),
      say('tandpasta', 'If the toothpaste has run out, you must buy new toothpaste. (one person)', 'Als de tandpasta op is, moet jij nieuwe tandpasta kopen.'),
      say('badjas', 'I have had a shower, but my bathrobe is still in the bedroom.', 'Ik heb gedoucht, maar mijn badjas is nog in de slaapkamer.'),
      say('pols', 'Have you called the doctor because your wrist hurts? (one person; use pijn doet and jouw)', 'Heb jij de dokter gebeld omdat jouw pols pijn doet?'),
    ],
  ],
  'a2-tuin': [
    [
      rewrite('maaien', 'Ik maai het gazon.', 'Use the perfect, change ik to wij, and begin with gisteren.', 'Gisteren hebben wij het gazon gemaaid.'),
      rewrite('roos', 'De roos is rood. Lotte heeft de roos geplukt.', 'Join with a relative clause and make roos plural.', 'De rozen die Lotte heeft geplukt, zijn rood.', ['De rozen die Lotte geplukt heeft, zijn rood.']),
      rewrite('gieter', 'Jij geeft de tulpen water met de gieter.', 'Give an instruction without jij and make tulpen into zonnebloemen.', 'Geef de zonnebloemen water met de gieter!'),
      rewrite('groeien', 'De appelboom groeit.', 'Use the perfect and add veel.', 'De appelboom is veel gegroeid.'),
    ], [
      say('grasmaaier', 'Tomorrow we will use the lawnmower that our neighbour has bought.', 'Morgen zullen wij de grasmaaier gebruiken die onze buurman heeft gekocht.', ['Morgen zullen wij de grasmaaier die onze buurman heeft gekocht, gebruiken.', 'Morgen zullen wij de grasmaaier gebruiken die onze buurvrouw heeft gekocht.']),
      say('onkruid', 'Yesterday Lotte worked by the hedge because there were a lot of weeds there.', 'Gisteren heeft Lotte bij de heg gewerkt omdat er veel onkruid was.', ['Gisteren heeft Lotte bij de heg gewerkt omdat er veel onkruid stond.']),
      say('tak', 'The branches of the tree that stands next to the shed are longer than the branches of the apple tree.', 'De takken van de boom die naast de schuur staat, zijn langer dan de takken van de appelboom.'),
      say('tuinslang', 'Have you watered the roses with the hose, or must I fetch the watering can? (one person)', 'Heb jij de rozen met de tuinslang water gegeven of moet ik de gieter halen?', ['Heb jij de rozen water gegeven met de tuinslang of moet ik de gieter halen?']),
    ],
  ],
  'a2-onweer': [
    [
      rewrite('onweer', 'Er komt onweer. Wij blijven binnen.', 'Make the first clause a condition with als and add zullen in the main clause.', 'Als er onweer komt, zullen wij binnen blijven.'),
      rewrite('weerbericht', 'Morgen is het kouder.', 'Begin with Het weerbericht zegt dat.', 'Het weerbericht zegt dat het morgen kouder is.'),
      rewrite('regenjas', 'Jij koopt jouw regenjas.', 'Use the perfect, add al, and ask a yes/no question.', 'Heb jij jouw regenjas al gekocht?', ['Heb jij je regenjas al gekocht?']),
      rewrite('plas', 'Er is een grote plas in de straat.', 'Use the imperfect and three bigger puddles.', 'Er waren drie grotere plassen in de straat.'),
    ], [
      say('vriezen', 'If it freezes tomorrow, we will stay at home because the road is not good.', 'Als het morgen vriest, zullen wij thuis blijven omdat de weg niet goed is.', ['Als het morgen vriest, zullen wij thuisblijven omdat de weg niet goed is.', 'Als het morgen vriest, dan zullen wij thuis blijven omdat de weg niet goed is.', 'Als het morgen vriest, dan zullen wij thuisblijven omdat de weg niet goed is.']),
      say('bliksem', 'Yesterday Lotte saw the lightning, but she was not afraid of the thunder. (use the perfect, then the imperfect)', 'Gisteren heeft Lotte de bliksem gezien, maar zij was niet bang voor de donder.'),
      say('graad', 'The forecast says that tomorrow it will be five degrees colder than today.', 'Het weerbericht zegt dat het morgen vijf graden kouder zal zijn dan vandaag.', ['Het weerbericht zegt dat het morgen vijf graden kouder dan vandaag zal zijn.']),
      say('regenboog', 'Have you seen the rainbow that appeared after the thunderstorm? (one person; use er was)', 'Heb jij de regenboog gezien die er na het onweer was?', ['Heb jij de regenboog die er na het onweer was, gezien?']),
    ],
  ],
  'a2-sport': [
    [
      rewrite('hardlopen', 'Ik loop hard in het park.', 'Use the perfect, change ik to wij, and begin with gisteren.', 'Gisteren hebben wij in het park hardgelopen.'),
      rewrite('training', 'Bram gaat naar de training. Hij wil sneller lopen.', 'Join with omdat, keeping Bram first.', 'Bram gaat naar de training omdat hij sneller wil lopen.'),
      rewrite('vangen', 'Jij vangt de bal.', 'Use the perfect, add al, and ask a yes/no question.', 'Heb jij de bal al gevangen?'),
      rewrite('helm', 'Lotte draagt een helm.', 'Begin with Als Lotte fietst and add moeten in the main clause; use zij there.', 'Als Lotte fietst, moet zij een helm dragen.'),
    ], [
      say('trainer', 'The trainer says that we must practise more because the team from Ghent is faster.', 'De trainer zegt dat wij meer moeten oefenen omdat het team uit Gent sneller is.', ['De trainer zegt dat wij meer moeten oefenen omdat het team van Gent sneller is.']),
      say('stadion', 'Yesterday we went to the stadium, but we could not find a seat. (use the perfect, then the imperfect)', 'Gisteren zijn wij naar het stadion gegaan, maar wij konden geen zitplaats vinden.'),
      say('medaille', 'The champion who won the medal can run faster than my brother.', 'De kampioen die de medaille heeft gewonnen, kan sneller hardlopen dan mijn broer.', ['De kampioen die de medaille gewonnen heeft, kan sneller hardlopen dan mijn broer.']),
      say('springen', 'Have you caught the ball, or must I jump again? (one person)', 'Heb jij de bal gevangen of moet ik weer springen?'),
    ],
  ],
});

// B1 vocabulary practice (volumes three and four).
Object.assign(finalChallenges, {
  'b1-feestdagen': [
    [
      rewrite('versieren', 'Lotte versiert de kerstboom.', 'Use the perfect, begin with gisteren, and replace de kerstboom with a pronoun.', 'Gisteren heeft Lotte hem versierd.'),
      rewrite('verkleden', 'Noor verkleedt zich als kat.', 'Change Noor to wij and use the perfect.', 'Wij hebben ons als kat verkleed.'),
      rewrite('kerstkaart', 'Oma stuurt Lotte een kerstkaart.', 'Replace Lotte with a pronoun and use zullen.', 'Oma zal haar een kerstkaart sturen.'),
      rewrite('vuurwerk', 'Max is bang. Er is vuurwerk.', 'Join with omdat, keeping Max first.', 'Max is bang, omdat er vuurwerk is.'),
    ], [
      say('kalkoen', 'At Christmas we eat turkey at my parents’, because my mother cooks very well.', 'Met kerstmis eten wij kalkoen bij mijn ouders, omdat mijn moeder heel goed kookt.', ['Met kerstmis eten wij bij mijn ouders kalkoen, omdat mijn moeder heel goed kookt.']),
      say('Sinterklaas', 'When Noor was small, Saint Nicholas brought her a bike.', 'Toen Noor klein was, bracht Sinterklaas haar een fiets.'),
      say('optocht', 'The parade that comes through our street is longer than last year.', 'De optocht die door onze straat komt, is langer dan vorig jaar.'),
      say('paasei', 'At Easter Noor found ten Easter eggs, and she gave her brother two. (use the perfect)', 'Met Pasen heeft Noor tien paaseieren gevonden, en zij heeft haar broer er twee gegeven.', ['Met Pasen heeft Noor tien paaseieren gevonden, en zij heeft er haar broer twee gegeven.']),
    ],
  ],
  'b1-studie': [
    [
      rewrite('slagen', 'Lotte slaagt voor haar examen. Zij heeft hard gewerkt.', 'Use the perfect for slagen and join with omdat.', 'Lotte is voor haar examen geslaagd, omdat zij hard gewerkt heeft.', ['Lotte is voor haar examen geslaagd, omdat zij hard heeft gewerkt.', 'Lotte is geslaagd voor haar examen, omdat zij hard gewerkt heeft.']),
      rewrite('kopiëren', 'Pieter kopieert de opdracht. Lotte leest.', 'Join with terwijl, putting Lotte’s clause first.', 'Terwijl Lotte leest, kopieert Pieter de opdracht.'),
      rewrite('woordenboek', 'Ik zoek het woord in het woordenboek.', 'Begin with Voordat ik het woord gebruik, and keep the rest.', 'Voordat ik het woord gebruik, zoek ik het in het woordenboek.', ['Voordat ik het woord gebruik, zoek ik het woord in het woordenboek.']),
      rewrite('rekenmachine', 'Mag ik jouw rekenmachine gebruiken?', 'Begin with Pieter vraagt of, and change ik to hij and jouw to haar.', 'Pieter vraagt of hij haar rekenmachine mag gebruiken.'),
    ], [
      say('werkgroep', 'Although the study group works on Tuesday, Lotte is in the laboratory that day.', 'Hoewel de werkgroep op dinsdag werkt, is Lotte die dag in het laboratorium.'),
      say('bijles', 'Lotte gives Noor extra lessons, so that she gets better marks.', 'Lotte geeft Noor bijles, zodat zij betere cijfers krijgt.'),
      say('onthouden', 'As soon as I have read the assignment, I cannot remember the words any more.', 'Zodra ik de opdracht gelezen heb, kan ik de woorden niet meer onthouden.', ['Zodra ik de opdracht heb gelezen, kan ik de woorden niet meer onthouden.']),
      say('docent', 'The lecturer who writes on the blackboard does not know whether we have understood it.', 'De docent die op het schoolbord schrijft, weet niet of wij het begrepen hebben.', ['De docent die op het schoolbord schrijft, weet niet of wij het hebben begrepen.']),
    ],
  ],
  'b1-kantoor': [
    [
      rewrite('scannen', 'Bram scant het contract. Hij gaat naar huis.', 'Use voordat, putting the going home first, and keep Bram as the subject of both.', 'Voordat Bram naar huis gaat, scant hij het contract.'),
      rewrite('memo', 'Bram hangt het memo op het prikbord.', 'Use the perfect, replace het memo with a pronoun, and begin with gisteren.', 'Gisteren heeft Bram het op het prikbord gehangen.'),
      rewrite('kopie', 'Bram maakt een kopie. Zijn collega leest het contract.', 'Join with zodat, keeping Bram first.', 'Bram maakt een kopie, zodat zijn collega het contract leest.'),
      rewrite('nietje', 'Er zitten nietjes in de nietmachine.', 'Make it negative with geen … meer and ask a yes/no question.', 'Zitten er geen nietjes meer in de nietmachine?'),
    ], [
      say('dossier', 'While Bram reads the file, his colleague types the letter that the customer has asked for.', 'Terwijl Bram het dossier leest, typt zijn collega de brief die de klant heeft gevraagd.', ['Terwijl Bram het dossier leest, typt zijn collega de brief die de klant gevraagd heeft.']),
      say('ordner', 'Although the binders are heavy, Bram puts them in the cupboard.', 'Hoewel de ordners zwaar zijn, zet Bram ze in de kast.'),
      say('sleutelbos', 'Bram forgot his keys at the office, so that he could not open the door. (use the perfect, then the imperfect)', 'Bram heeft zijn sleutelbos op kantoor vergeten, zodat hij de deur niet kon openen.', ['Bram is zijn sleutelbos op kantoor vergeten, zodat hij de deur niet kon openen.']),
      say('vulpen', 'Give me the fountain pen that lies next to the stapler, please. (one person)', 'Geef mij de vulpen die naast de nietmachine ligt, alsjeblieft.'),
    ],
  ],
  'b1-klachten': [
    [
      rewrite('vervangen', 'De winkel vervangt het apparaat.', 'Ask it as a polite question to the shopkeeper with Zou u … kunnen, and describe the appliance as defect.', 'Zou u het defecte apparaat kunnen vervangen?'),
      rewrite('beschadigd', 'De doos is beschadigd. Bram krijgt de doos.', 'Begin with Toen Bram de doos kreeg, and use the pluperfect with al.', 'Toen Bram de doos kreeg, was hij al beschadigd.', ['Toen Bram de doos kreeg, was die al beschadigd.']),
      rewrite('klagen', 'Bram klaagt bij de klantendienst over de levering.', 'Use the perfect and begin with gisteren.', 'Gisteren heeft Bram bij de klantendienst over de levering geklaagd.'),
      rewrite('ruilen', 'Jij wilt de trui ruilen. Jij hebt de kassabon.', 'Address the person formally and join with omdat.', 'U wilt de trui ruilen, omdat u de kassabon heeft.', ['U wilt de trui ruilen, omdat u de kassabon hebt.']),
    ], [
      say('klacht', 'Good afternoon, madam. I have a complaint: the lamp that I bought here is faulty.', 'Goedemiddag, mevrouw. Ik heb een klacht: de lamp die ik hier heb gekocht, is defect.', ['Goedemiddag, mevrouw. Ik heb een klacht: de lamp die ik hier gekocht heb, is defect.']),
      say('terugsturen', 'Nobody had told me that I could send the machine back.', 'Niemand had mij gezegd dat ik het apparaat kon terugsturen.'),
      say('solden', 'In the sales Lotte bought a coat, but the quality was not good.', 'In de solden heeft Lotte een jas gekocht, maar de kwaliteit was niet goed.', ['In de solden kocht Lotte een jas, maar de kwaliteit was niet goed.']),
      say('apparaat', 'The shopkeeper says sorry and gives him a new appliance.', 'De winkelier zegt sorry en geeft hem een nieuw apparaat.'),
    ],
  ],
  'b1-verkeer': [
    [
      rewrite('inhalen', 'Tom haalt de bus in. Hij rijdt te snel.', 'Use the perfect for inhalen and join with omdat, putting the speed in the past.', 'Tom heeft de bus ingehaald, omdat hij te snel reed.'),
      rewrite('flitspaal', 'Tom ziet de flitspaal. Het is al te laat.', 'Tell it in the past: begin with Toen Tom de flitspaal zag.', 'Toen Tom de flitspaal zag, was het al te laat.'),
      rewrite('benzine', 'De auto heeft nog benzine.', 'Make it negative with geen … meer and begin with na tweehonderd kilometer.', 'Na tweehonderd kilometer heeft de auto geen benzine meer.'),
      rewrite('verkeersbord', 'Iemand had het verkeersbord gezien.', 'Make it negative with niemand and ask it as a question to Tom, beginning with Had.', 'Had niemand het verkeersbord gezien?'),
    ], [
      say('rijbewijs', 'May I see your driving licence, sir? You have driven too fast. (formal)', 'Mag ik uw rijbewijs zien, meneer? U heeft te snel gereden.', ['Mag ik uw rijbewijs zien, meneer? U hebt te snel gereden.']),
      say('wegenwerken', 'Because there were roadworks on the motorway, Tom arrived in Brussels too late.', 'Omdat er wegenwerken op de snelweg waren, kwam Tom te laat in Brussel aan.', ['Omdat er wegenwerken op de snelweg waren, is Tom te laat in Brussel aangekomen.']),
      say('remmen', 'The driver had braked, but the cyclist had not seen the car.', 'De chauffeur had geremd, maar de fietser had de auto niet gezien.'),
      say('boete', 'Tom has never had a fine, but now he has to pay fifty euros.', 'Tom heeft nog nooit een boete gekregen, maar nu moet hij vijftig euro betalen.', ['Tom heeft nog nooit een boete gehad, maar nu moet hij vijftig euro betalen.', 'Tom heeft nog nooit een boete gekregen, maar hij moet nu vijftig euro betalen.', 'Tom heeft nog nooit een boete gehad, maar hij moet nu vijftig euro betalen.']),
    ],
  ],
  'b1-luchthaven': [
    [
      rewrite('instappen', 'Wij stappen laat in. Het vliegtuig heeft vertraging.', 'Put the first sentence in the perfect and the second in the simple past, and join them with omdat.', 'Wij zijn laat ingestapt, omdat het vliegtuig vertraging had.'),
      rewrite('vlucht', 'Ik ben rijk. Ik neem altijd de snelste vlucht.', 'Make it unreal: begin with Als ik rijk was.', 'Als ik rijk was, zou ik altijd de snelste vlucht nemen.'),
      rewrite('opstijgen', 'Bram komt bij de gate aan. Het vliegtuig is al opgestegen.', 'Tell it in the past with the pluperfect: begin with Toen Bram bij de gate aankwam.', 'Toen Bram bij de gate aankwam, was het vliegtuig al opgestegen.'),
      rewrite('boardingpas', 'Iemand had de boardingpas van Bram gevonden.', 'Make it negative with niemand and ask it as a question, beginning with Had.', 'Had niemand de boardingpas van Bram gevonden?'),
    ], [
      say('handbagage', 'If I were you, I would only take hand luggage.', 'Als ik jou was, zou ik enkel handbagage meenemen.', ['Als ik jou was, zou ik enkel handbagage mee nemen.']),
      say('annuleren', 'They have cancelled our flight, because it was snowing in Brussels.', 'Zij hebben onze vlucht geannuleerd, omdat het in Brussel sneeuwde.', ['Zij hebben onze vlucht geannuleerd, want het sneeuwde in Brussel.']),
      say('landen', 'When we landed in Spain, it was already dark and warm.', 'Toen wij in Spanje landden, was het al donker en warm.'),
      say('bagageband', 'You should wait at the baggage carousel, because your suitcase is not there yet.', 'Je zou bij de bagageband moeten wachten, want je koffer is er nog niet.', ['Je zou bij de bagageband moeten wachten, omdat je koffer er nog niet is.']),
    ],
  ],
  'b1-emoties': [
    [
      rewrite('geduld', 'Lotte is gestrest. Zij heeft te weinig geduld.', 'Make it unreal: begin with Als Lotte meer geduld had, and use zou … minder.', 'Als Lotte meer geduld had, zou zij minder gestrest zijn.'),
      rewrite('schamen', 'Bram schaamt zich. Hij heeft geschreeuwd.', 'Put it in the past: schamen in the simple past, schreeuwen in the pluperfect, and join with omdat.', 'Bram schaamde zich, omdat hij had geschreeuwd.', ['Bram schaamde zich, omdat hij geschreeuwd had.']),
      rewrite('troosten', 'Lotte troost haar vriendin. Zij heeft veel verdriet.', 'Put the first sentence in the perfect and the second in the simple past, and join them with omdat.', 'Lotte heeft haar vriendin getroost, omdat zij veel verdriet had.'),
      rewrite('humeur', 'Tom heeft een slecht humeur. Zijn trein heeft vertraging.', 'Join with want and put the second sentence in the simple past.', 'Tom heeft een slecht humeur, want zijn trein had vertraging.'),
    ], [
      say('paniek', 'Don’t panic! If I were you, I would stay calm.', 'Geen paniek! Als ik jou was, zou ik kalm blijven.'),
      say('opgelucht', 'Lotte was relieved, because she had passed.', 'Lotte was opgelucht, omdat zij geslaagd was.', ['Lotte was opgelucht, want zij was geslaagd.', 'Lotte was opgelucht, omdat zij was geslaagd.']),
      say('traan', 'These are tears of joy, not tears of sorrow.', 'Dit zijn tranen van vreugde, geen tranen van verdriet.', ['Het zijn tranen van vreugde, geen tranen van verdriet.', 'Dit zijn tranen van vreugde, niet van verdriet.']),
      say('jaloezie', 'Jealousy breaks a relationship. You should be proud of your partner.', 'Jaloezie maakt een relatie kapot. Je zou trots op je partner moeten zijn.', ['Jaloezie maakt een relatie kapot. Je zou trots moeten zijn op je partner.']),
    ],
  ],
  'b1-dieren': [
    [
      rewrite('walvis', 'Ik zie een walvis. De walvis is het grootste dier van de wereld.', 'Make one sentence with a relative clause.', 'Ik zie een walvis die het grootste dier van de wereld is.'),
      rewrite('vleugel', 'Ik ben een meeuw. Ik heb grote vleugels.', 'Make it unreal: begin with Als ik een meeuw was.', 'Als ik een meeuw was, zou ik grote vleugels hebben.'),
      rewrite('nest', 'De vogel maakt een nest. Het nest ligt hoog in de boom.', 'Make one sentence with a relative clause.', 'De vogel maakt een nest dat hoog in de boom ligt.'),
      rewrite('haas', 'De haas is snel. De hond is minder snel.', 'Compare them with dan and put the sentence in the simple past.', 'De haas was sneller dan de hond.'),
    ], [
      say('tijger', 'The tiger that walks in the tall grass has orange and black stripes.', 'De tijger die in het hoge gras loopt, heeft oranje en zwarte strepen.', ['De tijger die in het hoge gras loopt heeft oranje en zwarte strepen.']),
      say('dolfijn', 'If I were a dolphin, I would swim in the sea all day.', 'Als ik een dolfijn was, zou ik de hele dag in de zee zwemmen.', ['Als ik een dolfijn was, zou ik de hele dag in zee zwemmen.']),
      say('giraf', 'The giraffe is taller than the elephant, but the whale is the biggest animal.', 'De giraf is hoger dan de olifant, maar de walvis is het grootste dier.', ['De giraf is groter dan de olifant, maar de walvis is het grootste dier.']),
      say('egel', 'If only there were a hedgehog in our garden!', 'Was er maar een egel in onze tuin!', ['Woonde er maar een egel in onze tuin!']),
    ],
  ],
  'b1-werk': [
    [
      rewrite('fabriek', 'Dit is de fabriek. Mijn vader werkte vroeger in de fabriek.', 'Make one sentence with waar.', 'Dit is de fabriek waar mijn vader vroeger werkte.'),
      rewrite('directeur', 'Dat is de directeur. Bram heeft een brief aan de directeur geschreven.', 'Make one sentence with aan wie.', 'Dat is de directeur aan wie Bram een brief heeft geschreven.', ['Dat is de directeur aan wie Bram een brief geschreven heeft.']),
      rewrite('voltijds', 'Ik werk voltijds. Ik heb weinig tijd voor mijn kinderen.', 'Make it unreal with deeltijds: begin with Als ik deeltijds werkte, and use zou … meer.', 'Als ik deeltijds werkte, zou ik meer tijd voor mijn kinderen hebben.'),
      rewrite('staking', 'Er is een staking. De arbeiders krijgen te weinig loon.', 'Join with omdat and put both parts in the simple past.', 'Er was een staking, omdat de arbeiders te weinig loon kregen.'),
    ], [
      say('uitzendkantoor', 'Karim, who has been unemployed for three months, goes to a temping agency.', 'Karim, die al drie maanden werkloos is, gaat naar een uitzendkantoor.'),
      say('ziekteverlof', 'Tom was on sick leave, so Bram did a lot of overtime.', 'Tom was met ziekteverlof, dus Bram heeft veel overuren gedaan.', ['Tom was met ziekteverlof, dus Bram deed veel overuren.']),
      say('personeel', 'Everything the staff need is in the canteen.', 'Alles wat het personeel nodig heeft, is in de kantine.', ['Alles wat het personeel nodig heeft is in de kantine.']),
      say('pensioen', 'If my grandfather were retired, he would travel around the world.', 'Als mijn opa met pensioen was, zou hij rond de wereld reizen.', ['Als mijn opa met pensioen was, dan zou hij rond de wereld reizen.']),
    ],
  ],
  'b1-technologie': [
    [
      rewrite('app', 'Dit is de app. Meneer Claes belt met de app naar zijn zus.', 'Make one sentence with waarmee.', 'Dit is de app waarmee meneer Claes naar zijn zus belt.'),
      rewrite('opladen', 'Bram laadt de laptop op. De batterij is bijna leeg.', 'Use the perfect for opladen and join with want, putting the battery in the simple past.', 'Bram heeft de laptop opgeladen, want de batterij was bijna leeg.'),
      rewrite('installeren', 'Heb jij de update al geïnstalleerd?', 'Ask it formally with u, and add nog niet in a negative answer: begin the answer with Nee, ik.', 'Heeft u de update al geïnstalleerd? Nee, ik heb de update nog niet geïnstalleerd.', ['Hebt u de update al geïnstalleerd? Nee, ik heb de update nog niet geïnstalleerd.']),
      rewrite('link', 'Klik op deze link.', 'Make it a warning in the negative with nooit, and add a reason with want: er zit misschien een virus achter.', 'Klik nooit op deze link, want er zit misschien een virus achter.'),
    ], [
      say('gebruikersnaam', 'Mr Claes has forgotten his user name, so Bram makes a new account.', 'Meneer Claes is zijn gebruikersnaam vergeten, dus Bram maakt een nieuw account.', ['Meneer Claes is zijn gebruikersnaam vergeten, dus maakt Bram een nieuw account.']),
      say('verwijderen', 'Delete everything that you don’t need any more.', 'Verwijder alles wat je niet meer nodig hebt.'),
      say('webcam', 'The webcam with which we call is broken, and the microphone does not work either.', 'De webcam waarmee wij bellen is kapot, en de microfoon werkt ook niet.', ['De webcam waarmee wij bellen, is kapot, en de microfoon werkt ook niet.']),
      say('uitloggen', 'After the call Mr Claes has logged out, because he is tired.', 'Na het bellen is meneer Claes uitgelogd, omdat hij moe is.', ['Na het bellen is meneer Claes uitgelogd, want hij is moe.']),
    ],
  ],
  'b1-stad': [
    [
      rewrite('belfort', 'Zij bouwden het belfort in de middeleeuwen.', 'Make it passive in the perfect (is + participle).', 'Het belfort is in de middeleeuwen gebouwd.'),
      rewrite('voetpad', 'Zij moeten het voetpad vernieuwen.', 'Make it passive with moeten, and add a reason with want: het is kapot.', 'Het voetpad moet vernieuwd worden, want het is kapot.'),
      rewrite('wijk', 'Dit is de wijk. In de wijk wordt een nieuwe speeltuin gebouwd.', 'Make one sentence with waar.', 'Dit is de wijk waar een nieuwe speeltuin wordt gebouwd.', ['Dit is de wijk waar een nieuwe speeltuin gebouwd wordt.']),
      rewrite('kathedraal', 'De kathedraal is gesloten. Iemand repareert de toren.', 'Join with omdat and make the second part passive.', 'De kathedraal is gesloten, omdat de toren wordt gerepareerd.', ['De kathedraal is gesloten, omdat de toren gerepareerd wordt.']),
    ], [
      say('burgemeester', 'The new fountain was opened by the mayor last week.', 'De nieuwe fontein werd vorige week door de burgemeester geopend.', ['De nieuwe fontein is vorige week door de burgemeester geopend.']),
      say('plattegrond', 'If I had a street map, I would find the beguinage.', 'Als ik een plattegrond had, zou ik het begijnhof vinden.'),
      say('binnenstad', 'The city centre is closed to cars, so we leave the car in a car park.', 'De binnenstad is gesloten voor auto’s, dus wij zetten de auto in een parkeergarage.', ['De binnenstad is gesloten voor auto’s, dus zetten wij de auto in een parkeergarage.']),
      say('poort', 'The old gate that was destroyed in the war has been rebuilt.', 'De oude poort die in de oorlog werd verwoest, is herbouwd.', ['De oude poort die in de oorlog verwoest werd, is herbouwd.', 'De oude poort die in de oorlog is verwoest, is herbouwd.']),
    ],
  ],
  'b1-misdaad': [
    [
      rewrite('arresteren', 'De politie arresteerde de zakkenroller in de trein.', 'Make it passive in the past and keep the police with door.', 'De zakkenroller werd in de trein door de politie gearresteerd.', ['De zakkenroller werd door de politie in de trein gearresteerd.']),
      rewrite('inbreken', 'Iemand breekt in bij de buren. Het alarm werkt niet.', 'Make the first part an impersonal passive in the perfect (Er is …), and join with omdat in the simple past.', 'Er is bij de buren ingebroken, omdat het alarm niet werkte.'),
      rewrite('verdachte', 'Dat is de verdachte. De politie heeft hem gisteren gearresteerd.', 'Make one sentence with die and a passive in the perfect.', 'Dat is de verdachte die gisteren is gearresteerd.', ['Dat is de verdachte die gisteren gearresteerd is.']),
      rewrite('rechter', 'De rechter moet de slachtoffers nog horen.', 'Make it passive with moeten and keep the judge with door.', 'De slachtoffers moeten nog door de rechter gehoord worden.'),
    ], [
      say('slachtoffer', 'The victim of the robbery had already gone to the police station.', 'Het slachtoffer van de overval was al naar het politiekantoor gegaan.'),
      say('vingerafdruk', 'The fingerprints that were found on the glass are from the suspect.', 'De vingerafdrukken die op het glas werden gevonden, zijn van de verdachte.', ['De vingerafdrukken die op het glas gevonden werden, zijn van de verdachte.', 'De vingerafdrukken die op het glas zijn gevonden, zijn van de verdachte.']),
      say('onschuldig', 'The man says that he is innocent, but the judge finds him guilty.', 'De man zegt dat hij onschuldig is, maar de rechter vindt hem schuldig.', ['De man zegt dat hij onschuldig is, maar de rechter vindt dat hij schuldig is.']),
      say('diefstal', 'After the theft of her bike Lotte went to the police station.', 'Na de diefstal van haar fiets is Lotte naar het politiekantoor gegaan.', ['Na de diefstal van haar fiets ging Lotte naar het politiekantoor.']),
    ],
  ],
  'b1-geschiedenis': [
    [
      rewrite('opgraven', 'Archeologen hebben het zwaard in een veld opgegraven.', 'Make it passive in the past and keep the archaeologists with door.', 'Het zwaard werd door archeologen in een veld opgegraven.', ['Het zwaard werd in een veld door archeologen opgegraven.']),
      rewrite('keizer', 'De keizer was rijk. Hij had een groot leger.', 'Make it unreal in the present: begin with Als ik de keizer was, and use zou … hebben.', 'Als ik de keizer was, zou ik een groot leger hebben.'),
      rewrite('kroon', 'Dit is de kroon. De koningin droeg de kroon.', 'Make one sentence with die.', 'Dit is de kroon die de koningin droeg.'),
      rewrite('revolutie', 'Er komt een revolutie. Het land wordt onafhankelijk.', 'Tell it in the past with na: begin with Na de revolutie.', 'Na de revolutie werd het land onafhankelijk.'),
    ], [
      say('uitvinding', 'The lamp is an important invention that changed the world.', 'De lamp is een belangrijke uitvinding die de wereld heeft veranderd.', ['De lamp is een belangrijke uitvinding die de wereld veranderd heeft.', 'De lamp is een belangrijke uitvinding die de wereld veranderde.']),
      say('ridder', 'When the knights arrived, the battle had already started.', 'Toen de ridders aankwamen, was de slag al begonnen.'),
      say('vrede', 'After the war everyone wanted to live in peace.', 'Na de oorlog wilde iedereen in vrede leven.'),
      say('piramide', 'The pyramids were built thousands of years ago by a whole people.', 'De piramides werden duizenden jaren geleden door een heel volk gebouwd.', ['De piramides zijn duizenden jaren geleden door een heel volk gebouwd.']),
    ],
  ],
  'b1-milieu': [
    [
      rewrite('isoleren', 'Wij moeten het dak isoleren. Het huis is in de winter koud.', 'Make the first sentence passive with moeten and join with omdat.', 'Het dak moet geïsoleerd worden, omdat het huis in de winter koud is.'),
      rewrite('sorteren', 'Zij sorteren het glas en het papier.', 'Make it passive in the perfect (zijn + participle) and add al: begin with Het glas en het papier.', 'Het glas en het papier zijn al gesorteerd.'),
      rewrite('zuinig', 'Wij zijn niet zuinig. Wij verspillen veel elektriciteit.', 'Make it unreal: begin with Als wij zuiniger waren, and use zou … minder … verspillen.', 'Als wij zuiniger waren, zouden wij minder elektriciteit verspillen.'),
      rewrite('glasbak', 'Breng de fles naar de glasbak.', 'Make it passive with moeten: begin with De fles.', 'De fles moet naar de glasbak gebracht worden.'),
    ], [
      say('opwarming', 'Because of the warming the icebergs are getting smaller and the sea level is getting higher.', 'Door de opwarming worden de ijsbergen kleiner en wordt de zeespiegel hoger.', ['Door de opwarming worden de ijsbergen kleiner en de zeespiegel wordt hoger.']),
      say('kerncentrale', 'Electricity is made in a nuclear power station or with coal.', 'Elektriciteit wordt in een kerncentrale of met steenkool gemaakt.', ['Elektriciteit wordt in een kerncentrale gemaakt of met steenkool.']),
      say('zwerfvuil', 'Don’t leave any litter by the road; take it home!', 'Laat geen zwerfvuil naast de weg liggen, neem het mee naar huis!', ['Laat geen zwerfvuil liggen naast de weg, neem het mee naar huis!', 'Laat geen zwerfvuil naast de weg liggen, neem het naar huis mee!', 'Laat geen zwerfvuil liggen naast de weg, neem het naar huis mee!']),
      say('duurzaam', 'A bike is more sustainable than a car, because it makes no exhaust fumes.', 'Een fiets is duurzamer dan een auto, omdat hij geen uitlaatgassen maakt.', ['Een fiets is duurzamer dan een auto, want hij maakt geen uitlaatgassen.']),
    ],
  ],
  'b1-ongeluk': [
    [
      rewrite('uitglijden', 'Lotte glijdt uit. Het heeft de hele nacht gevroren.', 'Put the first part in the perfect, the second in the pluperfect, and join them with omdat.', 'Lotte is uitgegleden, omdat het de hele nacht had gevroren.', ['Lotte is uitgegleden, omdat het de hele nacht gevroren had.']),
      rewrite('gewond', 'Iemand is gewond. Iets is kapot.', 'Make both parts negative with niemand and niets, and join them with en.', 'Niemand is gewond en niets is kapot.', ['Niemand is gewond, en niets is kapot.']),
      rewrite('takelwagen', 'Bram komt aan. De takelwagen heeft de auto al meegenomen.', 'Tell it in the past with the pluperfect: begin with Toen Bram aankwam.', 'Toen Bram aankwam, had de takelwagen de auto al meegenomen.'),
      rewrite('breken', 'Bram breekt zijn been. Hij moet met krukken lopen.', 'Put the first part in the perfect and join with omdat: begin with Bram moet met krukken lopen.', 'Bram moet met krukken lopen, omdat hij zijn been heeft gebroken.', ['Bram moet met krukken lopen, omdat hij zijn been gebroken heeft.']),
    ], [
      say('brandweer', 'The fire brigade had already rescued the cat when we arrived.', 'De brandweer had de kat al gered, toen wij aankwamen.', ['Toen wij aankwamen, had de brandweer de kat al gered.']),
      say('ambulance', 'Somebody called the ambulance, but nobody was injured.', 'Iemand heeft de ambulance gebeld, maar niemand was gewond.', ['Iemand belde de ambulance, maar niemand was gewond.']),
      say('schade', 'The damage to the car is not big: the car still drives.', 'De schade aan de auto is niet groot: de auto rijdt nog.', ['De schade aan de auto is niet groot, de auto rijdt nog.']),
      say('verstuiken', 'Lotte had sprained her wrist while she was playing football.', 'Lotte had haar pols verstuikt, terwijl zij voetbal speelde.'),
    ],
  ],
  'b1-gezondheid': [
    [
      rewrite('huisarts', 'Kun jij morgen naar de huisarts gaan?', 'Ask it politely and formally with zou and u.', 'Zou u morgen naar de huisarts kunnen gaan?'),
      rewrite('duizelig', 'Tom is duizelig. Hij heeft de hele dag niets gegeten.', 'Put the first part in the simple past and the second in the pluperfect, and join them with omdat.', 'Tom was duizelig, omdat hij de hele dag niets had gegeten.', ['Tom was duizelig, omdat hij de hele dag niets gegeten had.']),
      rewrite('opereren', 'De specialist opereert de knie van Sofie.', 'Change to the perfect and add gisteren.', 'De specialist heeft gisteren de knie van Sofie geopereerd.', ['De specialist heeft de knie van Sofie gisteren geopereerd.']),
      rewrite('allergie', 'Heb jij een allergie voor katten?', 'Ask it formally with u, then answer it in the negative: begin the answer with Nee, ik heb.', 'Heeft u een allergie voor katten? Nee, ik heb geen allergie voor katten.', ['Hebt u een allergie voor katten? Nee, ik heb geen allergie voor katten.']),
    ], [
      say('antibiotica', 'Antibiotics don’t help against the flu; you have to rest, sir.', 'Antibiotica helpen niet tegen griep, u moet rusten, meneer.', ['Antibiotica helpen niet tegen griep. U moet rusten, meneer.']),
      say('voorschrift', 'Could you give me a prescription for my stomach, doctor?', 'Zou u mij een voorschrift voor mijn maag kunnen geven, dokter?'),
      say('mutualiteit', 'After the operation Tom got money back from the health insurance fund.', 'Na de operatie kreeg Tom geld terug van de mutualiteit.'),
      say('vaccin', 'Grandma gets a flu vaccine every year, but she is afraid of injections.', 'Oma krijgt elk jaar een vaccin tegen griep, maar zij is bang voor spuiten.', ['Oma krijgt elk jaar een vaccin tegen de griep, maar zij is bang voor spuiten.']),
    ],
  ],
  'b1-mode': [
    [
      rewrite('handtas', 'Ik ben rijk. Ik koop die gestreepte handtas.', 'Make it unreal: begin with Als ik rijk was, and add meteen.', 'Als ik rijk was, zou ik die gestreepte handtas meteen kopen.'),
      rewrite('laarzen', 'De laarzen zijn mooi. De laarzen zijn uitverkocht.', 'Make one sentence with die: begin with De mooie laarzen.', 'De mooie laarzen zijn uitverkocht.', ['De laarzen die mooi zijn, zijn uitverkocht.']),
      rewrite('stropdas', 'Bram draagt een stropdas. Hij gaat naar zijn werk.', 'Give Bram advice with zou … moeten: begin with Je zou.', 'Je zou een stropdas moeten dragen, als je naar je werk gaat.', ['Je zou een stropdas moeten dragen als je naar je werk gaat.']),
      rewrite('kapsel', 'Ik heb geen mooi kapsel.', 'Wish the opposite with maar: begin with Had ik maar.', 'Had ik maar een mooi kapsel!'),
    ], [
      say('ontwerper', 'The designer who drew this elegant dress lives in Antwerp.', 'De ontwerper die deze elegante jurk heeft getekend, woont in Antwerpen.', ['De ontwerper die deze elegante jurk tekende, woont in Antwerpen.', 'De ontwerper die deze elegante jurk getekend heeft, woont in Antwerpen.']),
      say('zijde', 'A dress made of silk is more expensive than a dress made of cotton.', 'Een jurk van zijde is duurder dan een jurk van katoen.'),
      say('sieraad', 'Grandma gave me this piece of jewellery to wear at the party.', 'Oma gaf mij dit sieraad om op het feest te dragen.', ['Oma heeft mij dit sieraad gegeven om op het feest te dragen.']),
      say('zonnebril', 'If it were sunny, I would wear my new sunglasses.', 'Als het zonnig was, zou ik mijn nieuwe zonnebril dragen.'),
    ],
  ],
  'b1-muziek': [
    [
      rewrite('album', 'Zij namen het album in een kleine garage op.', 'Make it passive in the past (werd + participle).', 'Het album werd in een kleine garage opgenomen.'),
      rewrite('gitarist', 'Dat is de gitarist. Sarah heeft met hem gerepeteerd.', 'Make one sentence with met wie.', 'Dat is de gitarist met wie Sarah heeft gerepeteerd.', ['Dat is de gitarist met wie Sarah gerepeteerd heeft.']),
      rewrite('hit', 'Ons liedje is een hit. Wij spelen op elk festival.', 'Make it unreal: begin with Als ons liedje een hit was.', 'Als ons liedje een hit was, zouden wij op elk festival spelen.'),
      rewrite('songtekst', 'Jonas schrijft de songteksten. Karim schrijft de melodie.', 'Make both parts passive in the present, keep the writers with door, and join them with en.', 'De songteksten worden door Jonas geschreven en de melodie wordt door Karim geschreven.', ['De songteksten worden door Jonas geschreven, en de melodie wordt door Karim geschreven.']),
    ], [
      say('refrein', 'The chorus that everyone can sing was written in ten minutes.', 'Het refrein dat iedereen kan zingen, werd in tien minuten geschreven.', ['Het refrein dat iedereen kan zingen, is in tien minuten geschreven.']),
      say('instrument', 'Which instrument would you play if you were in a band?', 'Welk instrument zou jij spelen, als je in een band zat?', ['Welk instrument zou je spelen, als je in een band zat?']),
      say('koor', 'Grandma has been singing in the church choir for forty years.', 'Oma zingt al veertig jaar in het koor van de kerk.'),
      say('festival', 'After the festival the drum kit was broken and had to be repaired.', 'Na het festival was het drumstel kapot en moest het gerepareerd worden.', ['Na het festival was het drumstel kapot en moest het worden gerepareerd.', 'Na het festival was het drumstel kapot en het moest gerepareerd worden.', 'Na het festival was het drumstel kapot en het moest worden gerepareerd.']),
    ],
  ],
  'b1-voeding': [
    [
      rewrite('witloof', 'Zij bakken het witloof met kaas in de oven.', 'Make it passive in the present (wordt + participle).', 'Het witloof wordt met kaas in de oven gebakken.'),
      rewrite('vezels', 'Volkoren brood heeft veel vezels. Wit brood heeft weinig vezels.', 'Compare them in one sentence with meer … dan: begin with Volkoren brood heeft.', 'Volkoren brood heeft meer vezels dan wit brood.'),
      rewrite('dieet', 'Tom gaat op dieet. Hij heeft te veel vet gegeten.', 'Put the first part in the simple past and the reason in the pluperfect, and join them with omdat.', 'Tom ging op dieet, omdat hij te veel vet had gegeten.', ['Tom ging op dieet, omdat hij te veel vet gegeten had.']),
      rewrite('peulvruchten', 'Bonen zijn peulvruchten. Bonen geven veel eiwitten.', 'Make one sentence with die: begin with Bonen zijn peulvruchten.', 'Bonen zijn peulvruchten die veel eiwitten geven.'),
    ], [
      say('ontbijtgranen', 'Cereal with a lot of sugar is less healthy than porridge.', 'Ontbijtgranen met veel suiker zijn minder gezond dan havermout.'),
      say('vegetarisch', 'If every meal were vegetarian, Wouter would not be happy.', 'Als elke maaltijd vegetarisch was, zou Wouter niet blij zijn.'),
      say('biologisch', 'The organic vegetables that we bought at the market have to be washed.', 'De biologische groenten die wij op de markt hebben gekocht, moeten gewassen worden.', ['De biologische groenten die wij op de markt gekocht hebben, moeten gewassen worden.', 'De biologische groenten die wij op de markt kochten, moeten gewassen worden.']),
      say('portie', 'The portions in this restaurant are bigger than at home.', 'De porties in dit restaurant zijn groter dan thuis.'),
    ],
  ],
  'b1-keuken': [
    [
      rewrite('dunschiller', 'Ik neem de dunschiller. Ik schil de wortels.', 'Join with om … te and put nemen in the perfect: begin with Ik heb.', 'Ik heb de dunschiller genomen om de wortels te schillen.'),
      rewrite('ovenwant', 'Je moet geen ovenwant gebruiken. De ovenschotel is niet warm.', 'Say the first part with hoeven … te and join with want.', 'Je hoeft geen ovenwant te gebruiken, want de ovenschotel is niet warm.'),
      rewrite('deksel', 'Dit deksel past op deze pot.', 'Make it plural.', 'Deze deksels passen op deze potten.'),
      rewrite('theedoek', 'Bram wast de borden af. Lotte droogt ze af met een theedoek.', 'Join with terwijl: begin with Terwijl Bram.', 'Terwijl Bram de borden afwast, droogt Lotte ze af met een theedoek.', ['Terwijl Bram de borden afwast, droogt Lotte ze met een theedoek af.']),
    ], [
      say('microgolfoven', 'You don’t have to cook the soup again: put it in the microwave.', 'Je hoeft de soep niet weer te koken: zet hem in de microgolfoven.', ['Je hoeft de soep niet weer te koken, zet hem in de microgolfoven.']),
      say('weegschaal', 'Which scales are better, these or those?', 'Welke weegschaal is beter, deze of die?'),
      say('broodrooster', 'This toaster is older than that microwave.', 'Deze broodrooster is ouder dan die microgolfoven.'),
      say('maatbeker', 'Put half a litre of milk in the measuring jug to make the soup.', 'Doe een halve liter melk in de maatbeker om de soep te maken.'),
    ],
  ],
  'b1-materialen': [
    [
      rewrite('staal', 'Zij maakten de nieuwe brug van staal en beton.', 'Make it passive in the past (werd + participle).', 'De nieuwe brug werd van staal en beton gemaakt.'),
      rewrite('porselein', 'Deze borden zijn van porselein. Zij zijn breekbaar.', 'Join with omdat: begin with Deze borden zijn breekbaar.', 'Deze borden zijn breekbaar, omdat zij van porselein zijn.'),
      rewrite('waterdicht', 'De laarzen zijn van rubber. Zij zijn waterdicht.', 'Make one sentence with die: begin with De laarzen die.', 'De laarzen die van rubber zijn, zijn waterdicht.'),
      rewrite('baksteen', 'De arbeiders bouwen de muur van baksteen.', 'Make it passive in the present and keep the workers with door.', 'De muur wordt door de arbeiders van baksteen gebouwd.', ['De muur wordt van baksteen gebouwd door de arbeiders.']),
    ], [
      say('marmer', 'Marble is colder and smoother than brick.', 'Marmer is kouder en gladder dan baksteen.'),
      say('karton', 'Noor made a bridge out of cardboard, but it was not sturdy.', 'Noor maakte een brug van karton, maar hij was niet stevig.', ['Noor heeft een brug van karton gemaakt, maar hij was niet stevig.']),
      say('zilver', 'The silver spoons that are in the cupboard belong to grandma.', 'De lepels van zilver die in de kast liggen, zijn van oma.'),
      say('buigzaam', 'Rubber is flexible, but glass is fragile.', 'Rubber is buigzaam, maar glas is breekbaar.'),
    ],
  ],
  'b1-boerderij': [
    [
      rewrite('melken', 'Bram komt in de schuur. De boerin melkt de koeien.', 'Tell it in the past with toen, put the milking in the pluperfect, and add al.', 'Toen Bram in de schuur kwam, had de boerin de koeien al gemolken.'),
      rewrite('kudde', 'Iemand heeft de kudde in de weide gezien.', 'Make it negative with niemand and put it in the pluperfect.', 'Niemand had de kudde in de weide gezien.'),
      rewrite('zaaien', 'De boer zaait de maïs. Daarna regent het.', 'Tell it in the past with nadat: begin with Nadat de boer de maïs had gezaaid.', 'Nadat de boer de maïs had gezaaid, regende het.', ['Nadat de boer de maïs gezaaid had, regende het.']),
      rewrite('hooi', 'Er is nog hooi voor de paarden.', 'Make it negative with geen … meer and put it in the past.', 'Er was geen hooi meer voor de paarden.'),
    ], [
      say('tractor', 'Nobody had seen the tractor, but it was in the barn.', 'Niemand had de tractor gezien, maar hij stond in de schuur.'),
      say('kalf', 'The calves were born in spring and now they no longer drink milk.', 'De kalveren zijn in de lente geboren en nu drinken zij geen melk meer.', ['De kalveren zijn geboren in de lente en nu drinken zij geen melk meer.', 'De kalveren zijn in de lente geboren en zij drinken nu geen melk meer.', 'De kalveren zijn geboren in de lente en zij drinken nu geen melk meer.']),
      say('akker', 'Before the farmer sowed the wheat, he had ploughed the field.', 'Voordat de boer de tarwe zaaide, had hij de akker geploegd.', ['Voordat de boer de tarwe zaaide, had hij de akker al geploegd.']),
      say('ezel', 'The donkey eats everything: hay, apples and bread.', 'De ezel eet alles: hooi, appels en brood.'),
    ],
  ],
  'b1-weer': [
    [
      rewrite('weerman', 'Bram luistert naar de weerman. De weerman praat over ijzel.', 'Join with omdat and use hij for the second weerman.', 'Bram luistert naar de weerman, omdat hij over ijzel praat.'),
      rewrite('smelten', 'De sneeuw smelt. De zon schijnt.', 'Put the melting in the perfect and join with want.', 'De sneeuw is gesmolten, want de zon schijnt.'),
      rewrite('ijspegel', 'Er hangt een ijspegel aan het dak. Hij is lang.', 'Make one sentence: put lang before ijspegel and make it plural.', 'Er hangen lange ijspegels aan het dak.'),
      rewrite('onweersbui', 'Lotte is bang voor de onweersbui.', 'Put it in the past and add a reason with want: de nacht was stormachtig.', 'Lotte was bang voor de onweersbui, want de nacht was stormachtig.'),
    ], [
      say('hittegolf', 'In the heatwave Bram did not feel like working.', 'In de hittegolf had Bram geen zin in werken.'),
      say('zomertijd', 'In March summer time begins and it stays light longer.', 'In maart begint de zomertijd en blijft het langer licht.', ['In maart begint de zomertijd en het blijft langer licht.']),
      say('mistig', 'It is foggy and damp, and we are waiting for the sunshine.', 'Het is mistig en vochtig, en wij wachten op de zonneschijn.'),
      say('dooi', 'After the frost comes the thaw, and the icicles melt.', 'Na de vorst komt de dooi, en de ijspegels smelten.'),
    ],
  ],
  'b1-fiets': [
    [
      rewrite('binnenband', 'Tom repareerde de binnenband van Bram.', 'Make it passive in the past and keep Tom with door.', 'De binnenband van Bram werd door Tom gerepareerd.'),
      rewrite('kettingslot', 'Lotte heeft een kettingslot. Haar fiets wordt niet meer gestolen.', 'Join with zodat: begin with Lotte heeft een kettingslot.', 'Lotte heeft een kettingslot, zodat haar fiets niet meer wordt gestolen.', ['Lotte heeft een kettingslot, zodat haar fiets niet meer gestolen wordt.']),
      rewrite('wielrenner', 'Een wielrenner stopte. Hij hielp ons met de fietspomp.', 'Make one sentence with die: begin with Een wielrenner die.', 'Een wielrenner die stopte, hielp ons met de fietspomp.'),
      rewrite('fietsenstalling', 'Zij bouwen een nieuwe fietsenstalling aan het station.', 'Make it passive in the present (wordt + participle).', 'Aan het station wordt een nieuwe fietsenstalling gebouwd.', ['Een nieuwe fietsenstalling wordt aan het station gebouwd.']),
    ], [
      say('fluohesje', 'When it is dark, Bram always wears a high-visibility vest and a helmet.', 'Als het donker is, draagt Bram altijd een fluohesje en een fietshelm.', ['Wanneer het donker is, draagt Bram altijd een fluohesje en een fietshelm.', 'Als het donker is, draagt Bram altijd een fluohesje en een helm.', 'Wanneer het donker is, draagt Bram altijd een fluohesje en een helm.']),
      say('versnelling', 'The racing bike that Tom gave her has seven gears.', 'De koersfiets die Tom haar gaf, heeft zeven versnellingen.', ['De koersfiets die Tom haar heeft gegeven, heeft zeven versnellingen.']),
      say('fietstocht', 'Before we went on the bike ride, Bram’s bike was repaired.', 'Voordat wij de fietstocht maakten, werd de fiets van Bram gerepareerd.'),
      say('bakfiets', 'In Leuven a lot of cargo bikes are used, because parents take their children to school in them.', 'In Leuven worden veel bakfietsen gebruikt, omdat ouders er hun kinderen mee naar school brengen.', ['In Leuven worden er veel bakfietsen gebruikt, omdat ouders er hun kinderen mee naar school brengen.', 'In Leuven worden veel bakfietsen gebruikt, omdat ouders hun kinderen ermee naar school brengen.', 'In Leuven worden er veel bakfietsen gebruikt, omdat ouders hun kinderen ermee naar school brengen.']),
    ],
  ],
  'b1-zee': [
    [
      rewrite('strandstoel', 'Hoeveel strandstoelen hebben jullie gehuurd? Wij hebben drie strandstoelen gehuurd.', 'Answer with er instead of repeating strandstoelen.', 'Wij hebben er drie gehuurd.'),
      rewrite('garnalenkroket', 'Een garnalenkroket kost zeven euro. Bram eet drie garnalenkroketten.', 'Say how much Bram pays: begin with Bram betaalt.', 'Bram betaalt eenentwintig euro.'),
      rewrite('zeehond', 'De zeehond ligt op de zandbank. Bram ziet de zeehond.', 'Join with en and replace the second zeehond with a pronoun.', 'De zeehond ligt op de zandbank en Bram ziet hem.', ['De zeehond ligt op de zandbank, en Bram ziet hem.']),
      rewrite('windscherm', 'Bram zet het windscherm achter de strandstoelen.', 'Change the sentence to the perfect tense.', 'Bram heeft het windscherm achter de strandstoelen gezet.'),
    ], [
      say('kusttram', 'On the twentieth of August we took the coastal tram to Ostend.', 'Op twintig augustus hebben wij de kusttram naar Oostende genomen.', ['Op twintig augustus namen wij de kusttram naar Oostende.']),
      say('strandwacht', 'The lifeguard sits on a high chair and looks at the sea.', 'De strandwacht zit op een hoge stoel en kijkt naar de zee.'),
      say('vloed', 'At high tide the waves are high, and Noor has to wear a life jacket.', 'Bij vloed zijn de golven hoog, en Noor moet een zwemvest dragen.', ['Bij vloed zijn de golven hoog en moet Noor een zwemvest dragen.']),
      say('paardenvisser', 'The shrimp fisher rides his horse into the sea at low tide.', 'De paardenvisser rijdt bij eb met zijn paard in de zee.'),
    ],
  ],
  'b1-voetbal': [
    [
      rewrite('kopbal', 'De nieuwe speler scoort met een kopbal.', 'Change it to the perfect tense and begin with Na de hoekschop.', 'Na de hoekschop heeft de nieuwe speler met een kopbal gescoord.'),
      rewrite('toeschouwer', 'De toeschouwers wachten op het laatste fluitje.', 'Ask what the spectators are waiting for: begin with Waar.', 'Waar wachten de toeschouwers op?'),
      rewrite('blessure', 'De speler heeft een blessure. De trainer doet een wissel.', 'Join with omdat: begin with De trainer doet een wissel.', 'De trainer doet een wissel, omdat de speler een blessure heeft.'),
      rewrite('finale', 'Tom kijkt naar de finale. Hij houdt van voetbal.', 'Put both parts in the simple past and join them with want.', 'Tom keek naar de finale, want hij hield van voetbal.'),
    ], [
      say('doelman', 'The goalkeeper held the ball, and the spectators sang.', 'De doelman hield de bal, en de toeschouwers zongen.'),
      say('gelijkspel', 'It was not a draw: Ghent won the final.', 'Het was geen gelijkspel: Gent heeft de finale gewonnen.'),
      say('buitenspel', 'The striker scored, but the referee said: offside!', 'De aanvaller scoorde, maar de scheidsrechter zei: buitenspel!', ['De aanvaller heeft gescoord, maar de scheidsrechter zei: buitenspel!']),
      say('kleedkamer', 'After the final the players are singing in the changing room.', 'Na de finale zingen de spelers in de kleedkamer.'),
    ],
  ],
  'b1-verbouwen': [
    [
      rewrite('offerte', 'Stuur ons een offerte.', 'Make it a polite question with zou and u.', 'Zou u ons een offerte kunnen sturen?'),
      rewrite('verbouwing', 'De verbouwing is klaar. Het huis is groter.', 'Begin with Na de verbouwing, put it in the simple past and add veel.', 'Na de verbouwing was het huis veel groter.'),
      rewrite('laminaat', 'Laminaat is goedkoop. Parket is duur.', 'Make one comparison with dan: begin with Parket is.', 'Parket is duurder dan laminaat.'),
      rewrite('lekkage', 'Er is een lekkage. Wij bellen de aannemer.', 'Join with omdat: begin with Wij bellen de aannemer.', 'Wij bellen de aannemer, omdat er een lekkage is.'),
    ], [
      say('radiator', 'Could you also replace the old radiators, sir?', 'Zou u ook de oude radiatoren kunnen vervangen, meneer?'),
      say('aannemer', 'The contractor says that the pipes and the window frames are old.', 'De aannemer zegt dat de leidingen en de kozijnen oud zijn.'),
      say('vensterbank', 'After the renovation Lotte put plants on the new windowsill.', 'Na de verbouwing heeft Lotte planten op de nieuwe vensterbank gezet.', ['Na de verbouwing zette Lotte planten op de nieuwe vensterbank.']),
      say('muurverf', 'We bought five litres of wall paint, but the wall is still wet.', 'Wij hebben vijf liter muurverf gekocht, maar de muur is nog nat.', ['Wij hebben vijf liter muurverf gekocht, maar de muur is nog altijd nat.']),
    ],
  ],
  'b1-lichaam': [
    [
      rewrite('longen', 'Tom loopt elke dag. Hij wil sterke longen.', 'Join with om … te: begin with Tom loopt elke dag om.', 'Tom loopt elke dag om sterke longen te krijgen.', ['Tom loopt elke dag om sterke longen te hebben.']),
      rewrite('spier', 'Je moet niet elke dag je spieren gebruiken.', 'Say it with hoeven … te.', 'Je hoeft niet elke dag je spieren te gebruiken.'),
      rewrite('bot', 'Dit bot is lang. Dat bot is niet lang.', 'Join with maar and leave out the repeated words.', 'Dit bot is lang, maar dat niet.'),
      rewrite('vuist', 'Tom maakt een vuist. Hij slaat tegen de zak.', 'Join with om … te and put it in the simple past.', 'Tom maakte een vuist om tegen de zak te slaan.'),
    ], [
      say('zweet', 'After the class Tom’s shirt was wet with sweat, because he had run fast.', 'Na de les was het hemd van Tom nat van het zweet, want hij had snel gelopen.', ['Na de les was het shirt van Tom nat van het zweet, want hij had snel gelopen.', 'Na de les was het hemd van Tom nat van het zweet, omdat hij snel had gelopen.', 'Na de les was het shirt van Tom nat van het zweet, omdat hij snel had gelopen.']),
      say('hersenen', 'You don’t have to run every day: sport is also good for your brain if you walk.', 'Je hoeft niet elke dag te lopen: sport is ook goed voor je hersenen als je wandelt.'),
      say('wenkbrauw', 'Which eyebrow hurts, this one or that one?', 'Welke wenkbrauw doet pijn, deze of die?'),
      say('gewricht', 'Grandpa goes to the doctor because his joints hurt.', 'Opa gaat naar de dokter, omdat zijn gewrichten pijn doen.', ['Opa gaat naar de dokter, want zijn gewrichten doen pijn.']),
    ],
  ],
  'b1-economie': [
    [
      rewrite('investering', 'Wij kopen een nieuw apparaat. Wij maken met het apparaat sneller fietsen.', 'Make one sentence with waarmee: begin with Wij kopen een nieuw apparaat.', 'Wij kopen een nieuw apparaat waarmee wij sneller fietsen maken.'),
      rewrite('leverancier', 'Dat is de leverancier. Mevrouw Janssens heeft hem een brief geschreven.', 'Make one sentence with aan wie.', 'Dat is de leverancier aan wie mevrouw Janssens een brief heeft geschreven.', ['Dat is de leverancier aan wie mevrouw Janssens een brief geschreven heeft.']),
      rewrite('zaakvoerder', 'Ben jij de zaakvoerder van deze winkel?', 'Ask it formally with u, then add a polite second question: Zou ik u iets mogen vragen?', 'Bent u de zaakvoerder van deze winkel? Zou ik u iets mogen vragen?'),
      rewrite('omzet', 'De omzet groeit. Er is veel export.', 'Put the first part in the perfect and join with omdat.', 'De omzet is gegroeid, omdat er veel export is.'),
    ], [
      say('concurrentie', 'Because the competition is big, the prices are not high.', 'Omdat de concurrentie groot is, zijn de prijzen niet hoog.'),
      say('loonsverhoging', 'Everything that is more expensive costs us money, so we are asking for a pay rise.', 'Alles wat duurder is, kost ons geld, dus wij vragen een loonsverhoging.', ['Alles wat duurder is, kost ons geld, dus vragen wij een loonsverhoging.', 'Alles wat duurder is, kost ons geld, dus wij vragen om een loonsverhoging.', 'Alles wat duurder is, kost ons geld, dus vragen wij om een loonsverhoging.']),
      say('crisis', 'In a crisis the company that has no budget goes bankrupt.', 'In een crisis gaat het bedrijf dat geen budget heeft failliet.'),
      say('export', 'The export to Germany is bigger than the import.', 'De export naar Duitsland is groter dan de import.'),
    ],
  ],
  'b1-landschap': [
    [
      rewrite('waterval', 'Lotte maakt foto’s van de waterval. Bram zoekt de weg.', 'Join with terwijl and put both parts in the simple past.', 'Terwijl Lotte foto’s van de waterval maakte, zocht Bram de weg.'),
      rewrite('vijver', 'Het water is koud. Bram zwemt in de vijver.', 'Join with hoewel: begin with Hoewel.', 'Hoewel het water koud is, zwemt Bram in de vijver.'),
      rewrite('woud', 'Zij hebben een kaart. Zij weten in het woud de weg niet.', 'Join with hoewel: begin with Hoewel zij een kaart hebben.', 'Hoewel zij een kaart hebben, weten zij in het woud de weg niet.'),
      rewrite('grot', 'Het regent. Zij wachten in de grot.', 'Join with sinds, put both parts in the simple past, and begin with Sinds.', 'Sinds het regende, wachtten zij in de grot.'),
    ], [
      say('vallei', 'As soon as the sun comes out, we walk to the valley.', 'Zodra de zon komt, wandelen wij naar de vallei.'),
      say('helling', 'Before we go up the slope, we eat some bread.', 'Voordat wij de helling op gaan, eten wij brood.'),
      say('weiland', 'Before we walk in the meadow, Bram looks where the cows are.', 'Voordat wij in het weiland wandelen, kijkt Bram waar de koeien zijn.', ['Voor wij in het weiland wandelen, kijkt Bram waar de koeien zijn.', 'Voordat wij in het weiland lopen, kijkt Bram waar de koeien zijn.', 'Voor wij in het weiland lopen, kijkt Bram waar de koeien zijn.']),
      say('oever', 'We had a picnic on the river bank, so that we could see the ducks.', 'Wij hebben een picknick gemaakt aan de oever van de rivier, zodat wij de eenden konden zien.', ['Wij hebben aan de oever van de rivier een picknick gemaakt, zodat wij de eenden konden zien.', 'Wij hebben een picknick gemaakt op de oever van de rivier, zodat wij de eenden konden zien.', 'Wij hebben op de oever van de rivier een picknick gemaakt, zodat wij de eenden konden zien.']),
    ],
  ],
  'b1-kamperen': [
    [
      rewrite('opzetten', 'Wij zetten de tent op. Het regent.', 'Put the first part in the perfect, the second in the simple past, and join them with omdat.', 'Wij hebben de tent opgezet, omdat het regende.'),
      rewrite('slaapzak', 'Lotte legt de slaapzak op het luchtbed.', 'Say where it is now, and make both slaapzak and luchtbed plural.', 'De slaapzakken liggen op de luchtbedden.'),
      rewrite('veldfles', 'Tom zet de veldfles naast de tent.', 'Say where it was, with staan in the simple past.', 'De veldfles stond naast de tent.'),
      rewrite('verdwalen', 'Wij verdwalen in het bos.', 'Change the sentence to the perfect tense and add gisteren.', 'Wij zijn gisteren in het bos verdwaald.', ['Gisteren zijn wij in het bos verdwaald.']),
    ], [
      say('kampvuur', 'That evening we sat by the campfire, and a camper played the guitar.', 'Die avond zaten wij bij het kampvuur, en een kampeerder speelde gitaar.'),
      say('haring', 'The tent pegs are not in the bag; they are lying under the tent.', 'De haringen zitten niet in de zak, zij liggen onder de tent.', ['De haringen zitten niet in de zak. Zij liggen onder de tent.']),
      say('wandelschoenen', 'Put your hiking boots under the bed, not on the table!', 'Zet je wandelschoenen onder het bed, niet op de tafel!'),
      say('route', 'Bram chooses a short route, because the hike is hard.', 'Bram kiest een korte route, want de trektocht is zwaar.', ['Bram kiest een korte route, omdat de trektocht zwaar is.']),
    ],
  ],
  'b1-school': [
    [
      rewrite('brooddoos', 'Noor geeft haar vriendin de brooddoos.', 'Replace haar vriendin with a pronoun, then put the sentence in the perfect.', 'Noor heeft haar de brooddoos gegeven.'),
      rewrite('rapport', 'De juf geeft de ouders het rapport.', 'Replace both de ouders and het rapport with pronouns.', 'De juf geeft het hun.'),
      rewrite('schoolreis', 'Gaan jullie in mei op schoolreis?', 'Answer yes with wij, and change mei to juni.', 'Ja, wij gaan in juni op schoolreis.'),
      rewrite('meester', 'De meester stuurt Noor een kaart. Noor is jarig.', 'Join with want and replace the first Noor with a pronoun.', 'De meester stuurt haar een kaart, want Noor is jarig.'),
    ], [
      say('klasgenoot', 'Noor gives her classmates a cake, because it is her birthday.', 'Noor geeft haar klasgenoten een taart, want het is haar verjaardag.', ['Noor geeft haar klasgenoten een taart, omdat het haar verjaardag is.']),
      say('juf', 'The teacher wishes her a happy birthday and gives her a present.', 'De juf wenst haar een fijne verjaardag en geeft haar een cadeau.'),
      say('opvang', 'After school Noor goes to after-school care, and her father picks her up at six.', 'Na school gaat Noor naar de opvang, en haar vader haalt haar om zes uur.'),
      say('speelplaats', 'At break the children play in the playground, and the teacher watches them.', 'In de speeltijd spelen de kinderen op de speelplaats, en de juf kijkt naar hen.', ['In de speeltijd spelen de kinderen op de speelplaats, en de juf kijkt naar ze.']),
    ],
  ],
  'b2-ruimte': [
    [
      rewrite('lancering', 'Zij bouwden de raket in Frankrijk. Wij keken naar de lancering.', 'Make the first sentence passive in the past, and join with en.', 'De raket werd in Frankrijk gebouwd, en wij keken naar de lancering.', ['De raket werd in Frankrijk gebouwd en wij keken naar de lancering.']),
      rewrite('telescoop', 'Dit is de telescoop. Noor heeft de melkweg met de telescoop gezien.', 'Make one sentence with waarmee.', 'Dit is de telescoop waarmee Noor de melkweg heeft gezien.', ['Dit is de telescoop waarmee Noor de melkweg gezien heeft.']),
      rewrite('zuurstof', 'Er is geen zuurstof in de ruimte. De astronauten dragen een ruimtepak.', 'Join with omdat: begin with De astronauten dragen een ruimtepak.', 'De astronauten dragen een ruimtepak, omdat er geen zuurstof in de ruimte is.'),
      rewrite('planeet', 'Ik heb een raket. Ik vlieg naar een andere planeet.', 'Make it unreal: begin with Als ik een raket had.', 'Als ik een raket had, zou ik naar een andere planeet vliegen.'),
    ], [
      say('ruimtestation', 'The space station, which was built by many countries, flies round the world.', 'Het ruimtestation, dat door veel landen werd gebouwd, vliegt rond de wereld.', ['Het ruimtestation, dat door veel landen is gebouwd, vliegt rond de wereld.']),
      say('zwaartekracht', 'On the moon gravity is weaker than on the world, so you can jump higher.', 'Op de maan is de zwaartekracht kleiner dan op de wereld, dus je kan hoger springen.', ['Op de maan is de zwaartekracht kleiner dan op de wereld, dus kan je hoger springen.']),
      say('meteoriet', 'The meteorite that was found in a field is millions of years old.', 'De meteoriet die in een veld werd gevonden, is miljoenen jaren oud.', ['De meteoriet die in een veld is gevonden, is miljoenen jaren oud.']),
      say('melkweg', 'On a dark night you see the Milky Way better than in the city.', 'Op een donkere nacht zie je de melkweg beter dan in de stad.'),
    ],
  ],
  'b2-persoonlijkheid': [
    [
      rewrite('betweter', 'Pieter is een betweter. Hij weet altijd alles beter.', 'Make one sentence with die: begin with Pieter is een betweter die.', 'Pieter is een betweter die altijd alles beter weet.'),
      rewrite('zelfzeker', 'Yasmine is niet zelfzeker. Zij spreekt niet in de groep.', 'Make it unreal: begin with Als Yasmine zelfzekerder was.', 'Als Yasmine zelfzekerder was, zou zij in de groep spreken.'),
      rewrite('arrogant', 'De nieuwe baas is arrogant.', 'Give him advice with zou … moeten and bescheidener: begin with U zou.', 'U zou bescheidener moeten zijn.'),
      rewrite('zorgzaam', 'Sofie is zorgzamer dan al haar vriendinnen.', 'Say it with the superlative: begin with Sofie is de.', 'Sofie is de zorgzaamste van al haar vriendinnen.'),
    ], [
      say('humor', 'Humour is the most important thing I look for in a friend.', 'Humor is het belangrijkste wat ik in een vriend zoek.'),
      say('impulsief', 'Bram is more impulsive than Lotte, because he buys stuff he doesn’t need.', 'Bram is impulsiever dan Lotte, omdat hij spullen koopt die hij niet nodig heeft.'),
      say('eigenschap', 'What are the qualities that a good teacher should have?', 'Wat zijn de eigenschappen die een goede leraar zou moeten hebben?'),
      say('koppig', 'Karim is so stubborn that he always says no.', 'Karim is zo koppig dat hij altijd nee zegt.'),
    ],
  ],
  'b2-geneeskunde': [
    [
      rewrite('diagnose', 'De huisarts vraagt een bloedonderzoek. Daarna komt de diagnose.', 'Tell it in the past with nadat and the pluperfect: begin with Nadat de huisarts.', 'Nadat de huisarts een bloedonderzoek had gevraagd, kwam de diagnose.', ['Nadat de huisarts een bloedonderzoek gevraagd had, kwam de diagnose.']),
      rewrite('röntgenfoto', 'Zij maken een röntgenfoto van de knie.', 'Make it passive with moeten: begin with Er moet.', 'Er moet een röntgenfoto van de knie gemaakt worden.'),
      rewrite('genezen', 'Dit is een ziekte. Je kan deze ziekte niet genezen.', 'Make one sentence with die.', 'Dit is een ziekte die je niet kan genezen.', ['Dit is een ziekte die je niet genezen kan.']),
      rewrite('fysiotherapeut', 'Tom gaat naar de fysiotherapeut. Zijn knie is hersteld.', 'Join with totdat.', 'Tom gaat naar de fysiotherapeut, totdat zijn knie is hersteld.', ['Tom gaat naar de fysiotherapeut, totdat zijn knie hersteld is.']),
    ], [
      say('bijwerking', 'These pills have fewer side effects than the old pills.', 'Deze pillen hebben minder bijwerkingen dan de oude pillen.'),
      say('besmettelijk', 'If the flu were not contagious, Tom would go to work.', 'Als de griep niet besmettelijk was, zou Tom gaan werken.', ['Als de griep niet besmettelijk was, zou Tom naar zijn werk gaan.']),
      say('chronisch', 'Diabetes is a chronic illness, but with a good treatment you can live well.', 'Diabetes is een chronische ziekte, maar met een goede behandeling kan je goed leven.', ['Diabetes is een chronische ziekte, maar met een goede behandeling kun je goed leven.', 'Diabetes is een chronische ziekte, maar je kan met een goede behandeling goed leven.', 'Diabetes is een chronische ziekte, maar je kunt met een goede behandeling goed leven.']),
      say('erfelijk', 'The illness that his grandfather had is hereditary.', 'De ziekte die zijn opa had, is erfelijk.'),
    ],
  ],
  'b2-communicatie': [
    [
      rewrite('verontschuldigen', 'Bram verontschuldigt zich. Daarna vergeeft Lotte hem.', 'Tell it in the past with nadat and the pluperfect: begin with Nadat Bram.', 'Nadat Bram zich had verontschuldigd, vergaf Lotte hem.', ['Nadat Bram zich verontschuldigd had, vergaf Lotte hem.']),
      rewrite('toegeven', 'Bram moet toegeven. Hij luisterde niet goed.', 'Join with dat and put the second part in the pluperfect: begin with Bram moet toegeven dat.', 'Bram moet toegeven dat hij niet goed had geluisterd.', ['Bram moet toegeven dat hij niet goed geluisterd had.']),
      rewrite('geheim', 'Dat is het geheim. Noor heeft het geheim aan Lotte gefluisterd.', 'Make one sentence with dat.', 'Dat is het geheim dat Noor aan Lotte heeft gefluisterd.', ['Dat is het geheim dat Noor aan Lotte gefluisterd heeft.']),
      rewrite('onderbreken', 'Je onderbreekt mij.', 'Tell one person not to do it (imperative), and add a reason with want: ik ben nog niet klaar.', 'Onderbreek mij niet, want ik ben nog niet klaar.'),
    ], [
      say('compromis', 'After they had negotiated for a long time, they found a good compromise.', 'Nadat zij lang hadden onderhandeld, vonden zij een goed compromis.', ['Nadat zij lang onderhandeld hadden, vonden zij een goed compromis.']),
      say('beschuldigen', 'He was accused of theft, but it was a misunderstanding.', 'Hij werd van diefstal beschuldigd, maar het was een misverstand.'),
      say('roddel', 'The gossip that the neighbours tell is not true.', 'De roddels die de buren vertellen, zijn niet waar.', ['De roddels die de buren vertellen zijn niet waar.']),
      say('zwijgen', 'Lotte was silent all evening, because Bram had interrupted her.', 'Lotte zweeg de hele avond, omdat Bram haar had onderbroken.', ['Lotte zweeg de hele avond, omdat Bram haar onderbroken had.']),
    ],
  ],
  'b2-architectuur': [
    [
      rewrite('glasraam', 'Zij maakten de glasramen in de middeleeuwen.', 'Make it passive in the past (werden + participle).', 'De glasramen werden in de middeleeuwen gemaakt.'),
      rewrite('bouwvergunning', 'De gemeente moet de bouwvergunning nog geven.', 'Make it passive with moeten and keep the council with door.', 'De bouwvergunning moet nog door de gemeente gegeven worden.'),
      rewrite('architect', 'Dit is de architect. Emma heeft met hem gepraat.', 'Make one sentence with met wie.', 'Dit is de architect met wie Emma heeft gepraat.', ['Dit is de architect met wie Emma gepraat heeft.']),
      rewrite('wolkenkrabber', 'De wolkenkrabber is hoog. Hij is hoger dan alle andere gebouwen.', 'Make one sentence with the superlative: begin with Dit is het hoogste.', 'Dit is het hoogste gebouw.'),
    ], [
      say('restaureren', 'The old town hall, which was built in the fifteenth century, is being restored.', 'Het oude stadhuis, dat in de vijftiende eeuw werd gebouwd, wordt gerestaureerd.', ['Het oude stadhuis, dat in de vijftiende eeuw is gebouwd, wordt gerestaureerd.']),
      say('gotisch', 'A Gothic church has higher arches than a modern church.', 'Een gotische kerk heeft hogere bogen dan een moderne kerk.'),
      say('erfgoed', 'Everything that is heritage must be preserved.', 'Alles wat erfgoed is, moet bewaard worden.'),
      say('maquette', 'Emma shows the scale model that she made for school.', 'Emma toont de maquette die zij voor school heeft gemaakt.', ['Emma toont de maquette die zij voor school gemaakt heeft.', 'Emma toont de maquette die zij voor school maakte.']),
    ],
  ],
  'b2-tradities': [
    [
      rewrite('stoet', 'De stoet komt. Iedereen begint te dansen.', 'Join with zodra and put both parts in the simple past: begin with Zodra.', 'Zodra de stoet kwam, begon iedereen te dansen.'),
      rewrite('volksfeest', 'Zij vierden het volksfeest al in de middeleeuwen.', 'Make it passive in the past (werd + participle).', 'Het volksfeest werd al in de middeleeuwen gevierd.'),
      rewrite('legende', 'Dit is de legende. Opa vertelt de legende elk jaar.', 'Make one sentence with die.', 'Dit is de legende die opa elk jaar vertelt.'),
      rewrite('dialect', 'Opa spreekt dialect. Bram begrijpt hem niet.', 'Join with omdat: begin with Bram begrijpt opa niet.', 'Bram begrijpt opa niet, omdat hij dialect spreekt.'),
    ], [
      say('reus', 'The giants that are carried through the streets are very tall.', 'De reuzen die door de straten worden gedragen, zijn heel hoog.', ['De reuzen die door de straten gedragen worden, zijn heel hoog.']),
      say('ambacht', 'Making baskets is an old craft that hardly anyone knows any more.', 'Manden maken is een oud ambacht dat bijna niemand nog kent.'),
      say('kermis', 'As soon as the funfair comes to the village, Noor wants to go to it.', 'Zodra de kermis in het dorp komt, wil Noor naar de kermis gaan.', ['Zodra de kermis naar het dorp komt, wil Noor naar de kermis gaan.']),
      say('traditie', 'This tradition has been celebrated in our region for centuries.', 'Deze traditie wordt al eeuwen in onze streek gevierd.'),
    ],
  ],
  'b2-socialemedia': [
    [
      rewrite('filmpje', 'Duizenden mensen hebben het filmpje geliket.', 'Make it passive in the perfect and keep the people with door.', 'Het filmpje is door duizenden mensen geliket.'),
      rewrite('scrollen', 'Bram scrolt te veel. Hij slaapt slecht.', 'Give advice with zou … moeten and join with omdat: begin with Je zou minder moeten scrollen.', 'Je zou minder moeten scrollen, omdat je slecht slaapt.'),
      rewrite('screenshot', 'Dit is de screenshot. Iemand heeft hem gepost.', 'Make one sentence with die and make the second part passive in the perfect.', 'Dit is de screenshot die is gepost.', ['Dit is de screenshot die gepost is.']),
      rewrite('blokkeren', 'Emma blokkeert de mensen die haar pesten. Zij ziet hun berichten niet meer.', 'Put the first part in the perfect and join with zodat.', 'Emma heeft de mensen die haar pesten geblokkeerd, zodat zij hun berichten niet meer ziet.'),
    ], [
      say('nepnieuws', 'Although the message was fake news, it went viral.', 'Hoewel het bericht nepnieuws was, ging het viraal.'),
      say('algoritme', 'The algorithm chooses everything you see on your timeline.', 'Het algoritme kiest alles wat je op je tijdlijn ziet.'),
      say('privacy', 'As soon as she thought about her privacy, her address was no longer on her profile.', 'Zodra zij aan haar privacy dacht, stond haar adres niet meer op haar profiel.', ['Zodra zij dacht aan haar privacy, stond haar adres niet meer op haar profiel.']),
      say('influencer', 'If I were an influencer, I would have a lot of followers.', 'Als ik een influencer was, zou ik veel volgers hebben.'),
    ],
  ],
  'b2-recht': [
    [
      rewrite('veroordelen', 'De rechter veroordeelde de dief tot twee jaar gevangenis.', 'Make it passive in the past and keep the judge with door.', 'De dief werd door de rechter tot twee jaar gevangenis veroordeeld.', ['De dief werd tot twee jaar gevangenis veroordeeld door de rechter.']),
      rewrite('vrijspreken', 'De rechter spreekt Karim vrij. Karim belt zijn moeder.', 'Join with zodra, begin with Zodra, and bring the two parts of the verb together.', 'Zodra de rechter Karim vrijspreekt, belt Karim zijn moeder.', ['Zodra de rechter Karim vrijspreekt, belt hij zijn moeder.']),
      rewrite('getuigenis', 'Dit is de getuigenis. De advocaat heeft lang op de getuigenis gewacht.', 'Make one sentence with waarop.', 'Dit is de getuigenis waarop de advocaat lang heeft gewacht.', ['Dit is de getuigenis waarop de advocaat lang gewacht heeft.']),
      rewrite('vooroordeel', 'De agent heeft vooroordelen. Hij stopt Karim. Karim is onschuldig.', 'Make one sentence: begin with Hoewel Karim onschuldig is and use omdat for the prejudice.', 'Hoewel Karim onschuldig is, stopt de agent hem omdat hij vooroordelen heeft.'),
    ], [
      say('rechtszaak', 'The trial was long, but after the acquittal Karim was free.', 'De rechtszaak was lang, maar na de vrijspraak was Karim vrij.'),
      say('discriminatie', 'The lawyer says that Karim was stopped because of discrimination.', 'De advocaat zegt dat Karim door discriminatie werd gestopt.', ['De advocaat zegt dat Karim door discriminatie gestopt werd.', 'De advocaat zegt dat Karim gestopt werd door discriminatie.']),
      say('gelijkheid', 'Freedom and equality are human rights for everyone.', 'Vrijheid en gelijkheid zijn mensenrechten voor iedereen.'),
      say('plicht', 'It is your duty to tell the judge what you have seen.', 'Het is je plicht om de rechter te vertellen wat je hebt gezien.', ['Het is je plicht om de rechter te vertellen wat je gezien hebt.', 'Het is jouw plicht om de rechter te vertellen wat je hebt gezien.', 'Het is jouw plicht om de rechter te vertellen wat je gezien hebt.']),
    ],
  ],
  'b2-rampen': [
    [
      rewrite('evacueren', 'De politie evacueerde het dorp na de aardbeving.', 'Make it passive in the past and keep the police with door.', 'Het dorp werd na de aardbeving door de politie geëvacueerd.', ['Het dorp werd door de politie na de aardbeving geëvacueerd.', 'Na de aardbeving werd het dorp door de politie geëvacueerd.']),
      rewrite('instorten', 'Het huis stort in. Pieter hoort een kind in het puin.', 'Join with nadat in the perfect: begin with Nadat het huis is ingestort.', 'Nadat het huis is ingestort, hoort Pieter een kind in het puin.', ['Nadat het huis ingestort is, hoort Pieter een kind in het puin.']),
      rewrite('overleven', 'Het kind heeft de aardbeving overleefd. Pieter vond het kind.', 'Make one sentence with dat and put the second part in the passive: begin with Het kind dat de aardbeving heeft overleefd.', 'Het kind dat de aardbeving heeft overleefd, werd door Pieter gevonden.', ['Het kind dat de aardbeving overleefd heeft, werd door Pieter gevonden.', 'Het kind dat de aardbeving heeft overleefd, werd gevonden door Pieter.']),
      rewrite('rook', 'Er is veel rook. De reddingswerkers zoeken verder. Zij willen iedereen vinden.', 'Make one sentence: begin with Hoewel and use om … te.', 'Hoewel er veel rook is, zoeken de reddingswerkers verder om iedereen te vinden.'),
    ], [
      say('vluchteling', 'After the hurricane the refugees slept in tents.', 'Na de orkaan sliepen de vluchtelingen in tenten.'),
      say('vulkaan', 'As soon as the volcano erupted, the village was evacuated.', 'Zodra de vulkaan een uitbarsting had, werd het dorp geëvacueerd.', ['Zodra de vulkaan een uitbarsting had, is het dorp geëvacueerd.']),
      say('natuurramp', 'If there were no rescue workers, nobody would survive a natural disaster.', 'Als er geen reddingswerkers waren, zou niemand een natuurramp overleven.'),
      say('noodhulp', 'The emergency aid that was brought by plane helps a lot of people.', 'De noodhulp die met het vliegtuig werd gebracht, helpt veel mensen.', ['De noodhulp die met het vliegtuig is gebracht, helpt veel mensen.']),
    ],
  ],
  'b2-woningmarkt': [
    [
      rewrite('bod', 'De makelaar las ons bod. Hij belde de eigenaar.', 'Make the first part passive in the past and join with nadat: begin with Nadat ons bod door de makelaar.', 'Nadat ons bod door de makelaar was gelezen, belde hij de eigenaar.', ['Nadat ons bod door de makelaar gelezen was, belde hij de eigenaar.']),
      rewrite('opknapper', 'Dat is de opknapper. Wij hebben er een bod op gedaan.', 'Make one sentence with waarop.', 'Dat is de opknapper waarop wij een bod hebben gedaan.', ['Dat is de opknapper waarop wij een bod gedaan hebben.']),
      rewrite('isolatie', 'Het huis heeft geen isolatie. Zij kopen het. Zij willen het energiezuinig maken.', 'Make one sentence: begin with Hoewel and use omdat for the last part.', 'Hoewel het huis geen isolatie heeft, kopen zij het omdat zij het energiezuinig willen maken.', ['Hoewel het huis geen isolatie heeft, kopen zij het, omdat zij het energiezuinig willen maken.']),
      rewrite('akte', 'De notaris heeft de akte geschreven. Wij tekenen de akte morgen.', 'Make one sentence with die: begin with Wij tekenen morgen de akte die.', 'Wij tekenen morgen de akte die de notaris heeft geschreven.', ['Wij tekenen morgen de akte die de notaris geschreven heeft.', 'Wij tekenen morgen de akte die door de notaris is geschreven.']),
    ], [
      say('woningmarkt', 'Although the housing market is difficult, they want to buy a house.', 'Hoewel de woningmarkt moeilijk is, willen zij een huis kopen.'),
      say('bieden', 'If we had more money, we would offer more.', 'Als wij meer geld hadden, zouden wij meer bieden.'),
      say('hypotheek', 'They are going to the bank to ask for a mortgage.', 'Zij gaan naar de bank om een hypotheek te vragen.'),
      say('bezichtigen', 'The house that we viewed on Saturday already has a new owner.', 'Het huis dat wij zaterdag hebben bezichtigd, heeft al een nieuwe eigenaar.', ['Het huis dat wij zaterdag bezichtigd hebben, heeft al een nieuwe eigenaar.']),
    ],
  ],
  'b2-media': [
    [
      rewrite('publiceren', 'De krant publiceerde de reportage. De eigenaar van de fabriek belde.', 'Make the first part passive in the past and join with nadat: begin with Nadat de reportage.', 'Nadat de reportage was gepubliceerd, belde de eigenaar van de fabriek.', ['Nadat de reportage gepubliceerd was, belde de eigenaar van de fabriek.', 'Nadat de reportage door de krant was gepubliceerd, belde de eigenaar van de fabriek.']),
      rewrite('redacteur', 'Dit is de redacteur. Wouter heeft zijn reportage naar hem gestuurd.', 'Make one sentence with naar wie.', 'Dit is de redacteur naar wie Wouter zijn reportage heeft gestuurd.', ['Dit is de redacteur naar wie Wouter zijn reportage gestuurd heeft.']),
      rewrite('censuur', 'De eigenaar wil censuur. De redacteur publiceert de reportage toch.', 'Join with hoewel: begin with Hoewel and leave out toch.', 'Hoewel de eigenaar censuur wil, publiceert de redacteur de reportage.'),
      rewrite('uitzending', 'Kunt u na de uitzending een vraag beantwoorden?', 'Make it more polite with zou: begin with Zou u.', 'Zou u na de uitzending een vraag willen beantwoorden?', ['Zou u na de uitzending een vraag kunnen beantwoorden?']),
    ], [
      say('persvrijheid', 'Without freedom of the press the report could not be published.', 'Zonder persvrijheid kon de reportage niet gepubliceerd worden.', ['Zonder persvrijheid kon de reportage niet worden gepubliceerd.', 'Zonder persvrijheid zou de reportage niet gepubliceerd kunnen worden.']),
      say('fotograaf', 'The photographer who works for the newspaper took photos of the dirty water.', 'De fotograaf die voor de krant werkt, maakte foto’s van het vuile water.', ['De fotograaf die voor de krant werkt, nam foto’s van het vuile water.']),
      say('lezer', 'As soon as the newspaper was in the shops, thousands of readers sent messages.', 'Zodra de krant in de winkels lag, stuurden duizenden lezers berichten.'),
      say('abonnement', 'If I had a subscription, I would read the newspaper every day.', 'Als ik een abonnement had, zou ik elke dag de krant lezen.', ['Als ik een abonnement had, zou ik de krant elke dag lezen.', 'Als ik een abonnement had, dan zou ik elke dag de krant lezen.']),
    ],
  ],
  'b2-wildernis': [
    [
      rewrite('beschermen', 'Wij moeten de neushoorns beschermen, anders kunnen zij uitsterven.', 'Make the first part passive with moeten and keep anders: begin with De neushoorns moeten.', 'De neushoorns moeten beschermd worden, anders kunnen zij uitsterven.', ['De neushoorns moeten worden beschermd, anders kunnen zij uitsterven.']),
      rewrite('reservaat', 'Dit is het reservaat. De stropers komen er ’s nachts. Ines werkt er.', 'Make one sentence: begin with Dit is het reservaat waar Ines werkt and add the poachers with en.', 'Dit is het reservaat waar Ines werkt en waar de stropers ’s nachts komen.', ['Dit is het reservaat waar Ines werkt en waar ’s nachts de stropers komen.']),
      rewrite('uitsterven', 'De ijsbeer kan uitsterven. Wij doen niets.', 'Join with als and begin with De ijsbeer kan uitsterven.', 'De ijsbeer kan uitsterven als wij niets doen.'),
      rewrite('broeden', 'De vogels broeden. Niemand mag in het natuurgebied komen.', 'Join with als: begin with Als and keep the verb order right.', 'Als de vogels broeden, mag niemand in het natuurgebied komen.'),
    ], [
      say('stroper', 'Although the poachers come at night, Ines sees them.', 'Hoewel de stropers ’s nachts komen, ziet Ines hen.', ['Hoewel de stropers ’s nachts komen, ziet Ines ze.']),
      say('soort', 'There are fewer species than a hundred years ago.', 'Er zijn minder soorten dan honderd jaar geleden.'),
      say('jager', 'If I were a hunter, I would go to the forest early.', 'Als ik een jager was, zou ik vroeg naar het bos gaan.', ['Als ik jager was, zou ik vroeg naar het bos gaan.']),
      say('biodiversiteit', 'Ines goes to the nature area every day to protect the biodiversity.', 'Ines gaat elke dag naar het natuurgebied om de biodiversiteit te beschermen.'),
    ],
  ],
  'b2-mentaal': [
    [
      rewrite('ontspannen', 'Je werkt te veel. Je ontspant je te weinig.', 'Give advice with zou … moeten for both parts: begin with Je zou minder moeten werken en.', 'Je zou minder moeten werken en je meer moeten ontspannen.'),
      rewrite('piekeren', 'Lotte piekerde elke nacht. Zij werd uitgeput.', 'Join with omdat: begin with Lotte werd uitgeput omdat.', 'Lotte werd uitgeput omdat zij elke nacht piekerde.'),
      rewrite('psycholoog', 'Dit is de psycholoog. Lotte gaat elke week naar haar.', 'Make one sentence with naar wie.', 'Dit is de psycholoog naar wie Lotte elke week gaat.'),
      rewrite('werkdruk', 'De werkdruk is hoog. Lotte blijft werken. Zij is uitgeput.', 'Make one sentence: begin with Hoewel Lotte uitgeput is and use omdat for the pressure.', 'Hoewel Lotte uitgeput is, blijft zij werken omdat de werkdruk hoog is.', ['Hoewel Lotte uitgeput is, blijft zij werken, omdat de werkdruk hoog is.']),
    ], [
      say('uitputting', 'Although mental exhaustion is an illness, it is still a taboo for many people.', 'Hoewel mentale uitputting een ziekte is, is het voor veel mensen nog een taboe.', ['Hoewel mentale uitputting een ziekte is, is het nog een taboe voor veel mensen.', 'Hoewel mentale uitputting een ziekte is, is het voor veel mensen nog altijd een taboe.', 'Hoewel mentale uitputting een ziekte is, is het nog altijd een taboe voor veel mensen.']),
      say('meditatie', 'As soon as she does a meditation, she worries less.', 'Zodra zij een meditatie doet, piekert zij minder.'),
      say('dagboek', 'Before she goes to sleep, she writes in her diary.', 'Voordat zij gaat slapen, schrijft zij in haar dagboek.'),
      say('slapeloosheid', 'If I had insomnia, I would go to a psychologist.', 'Als ik slapeloosheid had, zou ik naar een psycholoog gaan.'),
    ],
  ],
  'b2-religie': [
    [
      rewrite('moskee', 'Dat is de moskee. Karim bidt daar op vrijdag. Hij woont ernaast.', 'Make one sentence: begin with Dat is de moskee waar Karim op vrijdag bidt and add the last part with en.', 'Dat is de moskee waar Karim op vrijdag bidt en waarnaast hij woont.', ['Dat is de moskee waar Karim op vrijdag bidt en naast welke hij woont.']),
      rewrite('vasten', 'Karim zegt: “Ik heb vorig jaar voor het eerst gevast.”', 'Report it with dat: begin with Karim zegt dat hij.', 'Karim zegt dat hij vorig jaar voor het eerst heeft gevast.', ['Karim zegt dat hij vorig jaar voor het eerst gevast heeft.']),
      rewrite('atheïst', 'De leraar is atheïst. Hij vindt religie belangrijk.', 'Join with hoewel: begin with Hoewel.', 'Hoewel de leraar atheïst is, vindt hij religie belangrijk.'),
      rewrite('doop', 'De familie viert de doop op zondag.', 'Make it passive and keep the family with door.', 'De doop wordt op zondag door de familie gevierd.', ['De doop wordt door de familie op zondag gevierd.', 'Op zondag wordt de doop door de familie gevierd.']),
    ], [
      say('bidden', 'As soon as it is evening, Karim prays and eats.', 'Zodra het avond is, bidt Karim en eet hij.', ['Zodra het avond is, bidt en eet Karim.']),
      say('geloven', 'Grandma believes, but Pieter does not.', 'Oma gelooft, maar Pieter niet.'),
      say('begrafenis', 'After the funeral, which was in the old church, the family drank coffee.', 'Na de begrafenis, die in de oude kerk was, dronk de familie koffie.'),
      say('godsdienst', 'If I were a teacher, I would talk about every religion.', 'Als ik leraar was, zou ik over elke godsdienst praten.', ['Als ik een leraar was, zou ik over elke godsdienst praten.', 'Als ik leraar was, zou ik over elke religie praten.']),
    ],
  ],
  'b2-gezin': [
    [
      rewrite('adopteren', 'Zij adopteerden Jonas. Hij was een jaar oud.', 'Make the first part passive in the past and join with toen: begin with Jonas werd geadopteerd toen.', 'Jonas werd geadopteerd toen hij een jaar oud was.'),
      rewrite('scheiding', 'Haar ouders gingen uit elkaar. Daarna kreeg Sofie een halfbroer.', 'Use the noun scheiding: begin with Na de scheiding van haar ouders.', 'Na de scheiding van haar ouders kreeg Sofie een halfbroer.'),
      rewrite('opvoeden', 'Oma heeft vijf kinderen opgevoed. Zij is al tien jaar weduwe.', 'Make one sentence with die: begin with Oma, die al tien jaar weduwe is.', 'Oma, die al tien jaar weduwe is, heeft vijf kinderen opgevoed.'),
      rewrite('pleegkind', 'Het pleegkind was bang geweest. Nu lacht het elke dag.', 'Join with hoewel: begin with Hoewel het pleegkind.', 'Hoewel het pleegkind bang was geweest, lacht het nu elke dag.', ['Hoewel het pleegkind bang geweest was, lacht het nu elke dag.']),
    ], [
      say('zwanger', 'Although Sofie is pregnant, she still cycles to work every day.', 'Hoewel Sofie zwanger is, fietst zij nog elke dag naar het werk.', ['Hoewel Sofie zwanger is, fietst zij elke dag nog naar het werk.']),
      say('geboorte', 'As soon as the baby was born, they sent a card.', 'Zodra de baby geboren was, stuurden zij een kaartje.', ['Zodra de baby was geboren, stuurden zij een kaartje.']),
      say('voogd', 'If something happens, Yasmine will be the guardian of our child.', 'Als er iets gebeurt, wordt Yasmine de voogd van ons kind.', ['Als er iets gebeurt, zal Yasmine de voogd van ons kind zijn.']),
      say('stiefmoeder', 'Her stepmother, who lives in Ghent, reads books to her half-brother.', 'Haar stiefmoeder, die in Gent woont, leest boeken voor aan haar halfbroer.', ['Haar stiefmoeder, die in Gent woont, leest haar halfbroer boeken voor.']),
    ],
  ],
  'b2-migratie': [
    [
      rewrite('gastarbeider', 'Opa kwam als gastarbeider naar België. Hij was nog nooit in een grote stad geweest.', 'Join with toen and keep the pluperfect: begin with Toen opa als gastarbeider naar België kwam.', 'Toen opa als gastarbeider naar België kwam, was hij nog nooit in een grote stad geweest.'),
      rewrite('asielzoeker', 'De asielzoeker zegt: “Ik ben zonder familie naar België gekomen.”', 'Report it with dat: begin with De asielzoeker zegt dat hij.', 'De asielzoeker zegt dat hij zonder familie naar België is gekomen.', ['De asielzoeker zegt dat hij zonder familie naar België gekomen is.']),
      rewrite('verblijfsvergunning', 'Hij heeft nog geen verblijfsvergunning. Hij gaat al naar een taalcursus.', 'Join with hoewel: begin with Hoewel.', 'Hoewel hij nog geen verblijfsvergunning heeft, gaat hij al naar een taalcursus.'),
      rewrite('tolk', 'Dit is de tolk. De dokter heeft met haar gepraat.', 'Make one sentence with met wie.', 'Dit is de tolk met wie de dokter heeft gepraat.', ['Dit is de tolk met wie de dokter gepraat heeft.']),
    ], [
      say('heimwee', 'Although grandpa was homesick, he stayed in Belgium.', 'Hoewel opa heimwee had, bleef hij in België.'),
      say('visum', 'You go to the embassy to get a visa.', 'Je gaat naar de ambassade om een visum te krijgen.'),
      say('integreren', 'If I lived in another country, I would want to integrate quickly.', 'Als ik in een ander land woonde, zou ik snel willen integreren.', ['Als ik in een ander land woonde, dan zou ik snel willen integreren.', 'Als ik in een ander land woonde, zou ik me snel willen integreren.', 'Als ik in een ander land woonde, zou ik mij snel willen integreren.']),
      say('moedertaal', 'The children who speak another language at home learn Dutch at school.', 'De kinderen die thuis een andere taal spreken, leren Nederlands op school.', ['De kinderen die thuis een andere taal spreken, leren op school Nederlands.']),
    ],
  ],
  'b2-oorlog': [
    [
      rewrite('aanvallen', 'In 1914 viel het leger van Duitsland België aan. De bondgenoten hielpen.', 'Make the first part passive in the past and join with nadat in the pluperfect: begin with Nadat België was aangevallen.', 'Nadat België was aangevallen, hielpen de bondgenoten.', ['Nadat België aangevallen was, hielpen de bondgenoten.']),
      rewrite('loopgraaf', 'Dit is de loopgraaf. Zijn oom is hier gesneuveld.', 'Make one sentence with waar.', 'Dit is de loopgraaf waar zijn oom is gesneuveld.', ['Dit is de loopgraaf waar zijn oom gesneuveld is.']),
      rewrite('vechten', 'De soldaten waren moe. Zij vochten vier jaar.', 'Join with hoewel: begin with Hoewel de soldaten moe waren.', 'Hoewel de soldaten moe waren, vochten zij vier jaar.'),
      rewrite('wapenstilstand', 'De wapenstilstand werd getekend. De mensen dansten op straat.', 'Join with zodra in the past: begin with Zodra de wapenstilstand.', 'Zodra de wapenstilstand getekend was, dansten de mensen op straat.', ['Zodra de wapenstilstand was getekend, dansten de mensen op straat.', 'Zodra de wapenstilstand getekend werd, dansten de mensen op straat.']),
    ], [
      say('klaproos', 'Now poppies grow where the soldiers fought.', 'Nu groeien er klaprozen waar de soldaten vochten.', ['Nu groeien er klaprozen waar de soldaten hebben gevochten.', 'Nu groeien er klaprozen waar de soldaten gevochten hebben.']),
      say('gifgas', 'The soldiers who wore a mask survived the poison gas.', 'De soldaten die een masker droegen, overleefden het gifgas.'),
      say('bevrijding', 'After the liberation there was a big party in every village.', 'Na de bevrijding was er een groot feest in elk dorp.'),
      say('herdenking', 'Every evening people go to the remembrance ceremony to think of the soldiers.', 'Elke avond gaan mensen naar de herdenking om aan de soldaten te denken.', ['Elke avond gaan er mensen naar de herdenking om aan de soldaten te denken.']),
    ],
  ],
  'b2-literatuur': [
    [
      rewrite('vertalen', 'Zij vertaalden de roman in vijf talen. Hij werd een bestseller.', 'Make the first part passive in the pluperfect and join with nadat: begin with Nadat de roman.', 'Nadat de roman in vijf talen was vertaald, werd hij een bestseller.', ['Nadat de roman in vijf talen vertaald was, werd hij een bestseller.']),
      rewrite('hoofdpersoon', 'De hoofdpersoon is een dichter. Hij verliest al zijn gedichten.', 'Make one sentence with die.', 'De hoofdpersoon is een dichter die al zijn gedichten verliest.'),
      rewrite('spannend', 'Haar eerste roman is spannend. Haar tweede roman is nog spannender.', 'Use the superlative: begin with Haar tweede roman is haar.', 'Haar tweede roman is haar spannendste roman.', ['Haar tweede roman is haar spannendste.']),
      rewrite('uitgeverij', 'De uitgeverij had nog niets gezegd. Sarah schreef al verder.', 'Join with hoewel: begin with Hoewel de uitgeverij.', 'Hoewel de uitgeverij nog niets had gezegd, schreef Sarah al verder.', ['Hoewel de uitgeverij nog niets gezegd had, schreef Sarah al verder.']),
    ], [
      say('gedicht', 'The poem that grandpa likes most is very short.', 'Het gedicht dat opa het liefst heeft, is heel kort.', ['Het gedicht waarvan opa het meest houdt, is heel kort.']),
      say('einde', 'As soon as I had read the ending, I read the whole book once more.', 'Zodra ik het einde had gelezen, las ik het hele boek nog een keer.', ['Zodra ik het einde gelezen had, las ik het hele boek nog een keer.']),
      say('strip', 'Comics are often funnier than novels.', 'Strips zijn vaak grappiger dan romans.'),
      say('titel', 'If I wrote a book, I would look for a short title.', 'Als ik een boek schreef, zou ik een korte titel zoeken.'),
    ],
  ],
  'b2-wetenschap': [
    [
      rewrite('experiment', 'Emma begon het experiment. Na drie weken zag zij iets anders.', 'Join with nadat in the pluperfect: begin with Nadat Emma het experiment.', 'Nadat Emma het experiment was begonnen, zag zij na drie weken iets anders.', ['Nadat Emma het experiment begonnen was, zag zij na drie weken iets anders.']),
      rewrite('bacterie', 'De bacteriën zaten in de blauwe vloeistof. Zij groeiden niet.', 'Make one sentence with die: begin with De bacteriën die.', 'De bacteriën die in de blauwe vloeistof zaten, groeiden niet.'),
      rewrite('meting', 'De laborant deed elke ochtend een meting.', 'Make it passive in the past and keep the lab assistant with door.', 'Elke ochtend werd er door de laborant een meting gedaan.', ['Elke ochtend werd een meting door de laborant gedaan.', 'Er werd elke ochtend door de laborant een meting gedaan.']),
      rewrite('ontdekking', 'De ontdekking is klein. Zij kan tegen ziektes helpen.', 'Join with hoewel and imagine it with zou: begin with Hoewel de ontdekking klein is.', 'Hoewel de ontdekking klein is, zou zij tegen ziektes kunnen helpen.'),
    ], [
      say('berekenen', 'As soon as she had calculated everything, she called her brother.', 'Zodra zij alles had berekend, belde zij haar broer.', ['Zodra zij alles berekend had, belde zij haar broer.']),
      say('genie', 'Tom, who loves maths, thinks his sister is a genius.', 'Tom, die van wiskunde houdt, vindt zijn zus een genie.', ['Tom, die van wiskunde houdt, denkt dat zijn zus een genie is.']),
      say('wiskunde', 'If I were better at maths, I would study physics.', 'Als ik beter was in wiskunde, zou ik natuurkunde studeren.'),
      say('cel', 'Everything you see under the microscope is made of cells.', 'Alles wat je onder de microscoop ziet, is gemaakt van cellen.'),
    ],
  ],
  'b2-anatomie': [
    [
      rewrite('nier', 'De nieren maakten het bloed schoon. Het ging verder door het lichaam.', 'Make the first part passive in the past and join with nadat in the pluperfect: begin with Nadat het bloed door de nieren.', 'Nadat het bloed door de nieren was schoongemaakt, ging het verder door het lichaam.', ['Nadat het bloed door de nieren schoongemaakt was, ging het verder door het lichaam.']),
      rewrite('slagader', 'Dit is de slagader. Het bloed gaat erdoor naar het hoofd.', 'Make one sentence with waardoor.', 'Dit is de slagader waardoor het bloed naar het hoofd gaat.'),
      rewrite('ademhaling', 'Tom ontspant zich. Zijn ademhaling wordt langzaam.', 'Join with zodra: begin with Zodra Tom.', 'Zodra Tom zich ontspant, wordt zijn ademhaling langzaam.'),
      rewrite('rib', 'Hij had een rib gebroken. Hij liep toch naar huis.', 'Join with hoewel: begin with Hoewel and leave out toch.', 'Hoewel hij een rib had gebroken, liep hij naar huis.', ['Hoewel hij een rib gebroken had, liep hij naar huis.']),
    ], [
      say('lever', 'The liver, which is on the right side of the belly, helps with digestion.', 'De lever, die rechts in de buik zit, helpt bij de spijsvertering.', ['De lever, die rechts in de buik ligt, helpt bij de spijsvertering.']),
      say('hartslag', 'After he had run for an hour, his pulse was high.', 'Nadat hij een uur had gelopen, was zijn hartslag hoog.', ['Nadat hij een uur gelopen had, was zijn hartslag hoog.']),
      say('skelet', 'Tom looks at the skeleton to learn all the bones.', 'Tom kijkt naar het skelet om alle botten te leren.'),
      say('bloedsomloop', 'If you went walking every day, your circulation would be better.', 'Als je elke dag ging wandelen, zou je bloedsomloop beter zijn.'),
    ],
  ],
  'b2-fraude': [
    [
      rewrite('hacken', 'Een hacker hackte de computer. Hij had toegang tot alle foto’s.', 'Make the first part passive in the pluperfect and join with nadat: begin with Nadat de computer.', 'Nadat de computer was gehackt, had de hacker toegang tot alle foto’s.', ['Nadat de computer gehackt was, had de hacker toegang tot alle foto’s.', 'Nadat de computer door een hacker was gehackt, had hij toegang tot alle foto’s.']),
      rewrite('nepwebsite', 'Dit is de nepwebsite. Oma moest er haar code geven.', 'Make one sentence with waar.', 'Dit is de nepwebsite waar oma haar code moest geven.'),
      rewrite('waarschuwen', 'Bram zegt: “Klik nooit op een link in een sms.”', 'Report it with dat: begin with Bram zegt dat oma.', 'Bram zegt dat oma nooit op een link in een sms moet klikken.', ['Bram zegt dat oma nooit op een link in een sms mag klikken.']),
      rewrite('verdacht', 'Het bericht was verdacht. Oma belde eerst Bram.', 'Join with omdat: begin with Oma belde eerst Bram omdat.', 'Oma belde eerst Bram omdat het bericht verdacht was.'),
    ], [
      say('oplichter', 'Although the scammer was very friendly, grandma did not give her code.', 'Hoewel de oplichter heel vriendelijk was, gaf oma haar code niet.'),
      say('beveiligen', 'Bram protects her mobile so that nobody has access.', 'Bram beveiligt haar gsm, zodat niemand toegang heeft.'),
      say('code', 'You should choose a new code every month.', 'Je zou elke maand een nieuwe code moeten kiezen.'),
      say('bankgegevens', 'Never give your bank details to someone who calls you!', 'Geef je bankgegevens nooit aan iemand die je belt!', ['Geef nooit je bankgegevens aan iemand die je belt!', 'Geef je bankgegevens nooit aan iemand die jou belt!']),
    ],
  ],
  'b2-stroom': [
    [
      rewrite('opwekken', 'Wij moeten meer stroom met wind opwekken.', 'Make it passive with moeten: begin with Er moet meer stroom.', 'Er moet meer stroom met wind opgewekt worden.', ['Er moet meer stroom met wind worden opgewekt.']),
      rewrite('warmtepomp', 'Wij hebben geen warmtepomp. Wij verbruiken veel gas.', 'Imagine the opposite with als and zou: begin with Als wij een warmtepomp hadden.', 'Als wij een warmtepomp hadden, zouden wij minder gas verbruiken.', ['Als wij een warmtepomp hadden, zouden wij niet zo veel gas verbruiken.']),
      rewrite('stroomuitval', 'Er was een stroomuitval. Sofie zocht een kaars.', 'Join with toen: begin with Toen er.', 'Toen er een stroomuitval was, zocht Sofie een kaars.'),
      rewrite('laadpaal', 'Dit is de laadpaal. Jonas heeft er een jaar op gewacht.', 'Make one sentence with waarop.', 'Dit is de laadpaal waarop Jonas een jaar heeft gewacht.', ['Dit is de laadpaal waarop Jonas een jaar gewacht heeft.']),
    ], [
      say('energiefactuur', 'Although the energy bill is high, they keep the heating on.', 'Hoewel de energiefactuur hoog is, houden zij de verwarming aan.'),
      say('diesel', 'The neighbour, who drives on diesel, says that fuel is expensive.', 'De buurman, die met diesel rijdt, zegt dat brandstof duur is.'),
      say('verbruik', 'In winter the usage is higher than in summer.', 'In de winter is het verbruik hoger dan in de zomer.'),
      say('zonneboiler', 'They put a solar water heater on the roof so that hot water is cheaper.', 'Zij zetten een zonneboiler op het dak, zodat warm water goedkoper is.', ['Zij installeren een zonneboiler op het dak, zodat warm water goedkoper is.']),
    ],
  ],
  'b2-gevoelens': [
    [
      rewrite('opluchting', 'De jury had lang gepraat. Noor voelde een grote opluchting. Zij had gewonnen.', 'Make one sentence: begin with Nadat de jury lang had gepraat, and add the reason with omdat.', 'Nadat de jury lang had gepraat, voelde Noor een grote opluchting, omdat zij had gewonnen.', ['Nadat de jury lang gepraat had, voelde Noor een grote opluchting omdat zij gewonnen had.', 'Nadat de jury lang had gepraat, voelde Noor een grote opluchting omdat zij had gewonnen.']),
      rewrite('medelijden', 'Dat is Yasmine. Noor heeft medelijden met haar.', 'Make one sentence with met wie: begin with Dat is Yasmine.', 'Dat is Yasmine, met wie Noor medelijden heeft.', ['Dat is Yasmine met wie Noor medelijden heeft.']),
      rewrite('wrok', 'Yasmine had verloren. Zij had geen wrok.', 'Join with hoewel: begin with Hoewel Yasmine.', 'Hoewel Yasmine had verloren, had zij geen wrok.', ['Hoewel Yasmine verloren had, had zij geen wrok.']),
      rewrite('ongeduld', 'Noor wacht op de jury. Zij is heel ongeduldig.', 'Use the noun with met: begin with Met veel ongeduld.', 'Met veel ongeduld wacht Noor op de jury.'),
    ], [
      say('ontroering', 'Grandma, who is sitting next to Bram, cries because she is so moved.', 'Oma, die naast Bram zit, huilt van ontroering.'),
      say('teleurstelling', 'After last year’s disappointment she played the piano every day.', 'Na de teleurstelling van vorig jaar speelde zij elke dag piano.'),
      say('respect', 'Yasmine says that she has a lot of respect for Noor.', 'Yasmine zegt dat zij veel respect voor Noor heeft.', ['Yasmine zegt dat zij veel respect heeft voor Noor.']),
      say('wraak', 'Revenge makes nothing better, so she shakes her hand.', 'Wraak maakt niets beter, dus zij geeft haar een hand.'),
    ],
  ],
  'b2-avontuur': [
    [
      rewrite('zandstorm', 'De zandstorm stopte. De kamelen liepen verder naar de oase.', 'Join with nadat in the pluperfect: begin with Nadat de zandstorm.', 'Nadat de zandstorm was gestopt, liepen de kamelen verder naar de oase.', ['Nadat de zandstorm gestopt was, liepen de kamelen verder naar de oase.']),
      rewrite('landkaart', 'Mijn landkaart is oud. Ik zoek de weg.', 'Make it a wish with had … maar and a better map: begin with Had ik maar.', 'Had ik maar een betere landkaart!', ['Had ik maar een nieuwe landkaart!', 'Had ik maar een betere landkaart.']),
      rewrite('savanne', 'Dit is de savanne. Tom zag er leeuwen.', 'Make one sentence with waar.', 'Dit is de savanne waar Tom leeuwen zag.'),
      rewrite('gletsjer', 'Het was koud. Tom liep naar de gletsjer. Hij wilde hem zien.', 'Make one sentence: begin with Hoewel het koud was and use om … te.', 'Hoewel het koud was, liep Tom naar de gletsjer om hem te zien.'),
    ], [
      say('backpacker', 'The backpacker who slept next to Tom came from Spain.', 'De backpacker die naast Tom sliep, kwam uit Spanje.'),
      say('oerwoud', 'In the jungle, where it rained every day, he slept in a canoe.', 'In het oerwoud, waar het elke dag regende, sliep hij in een kano.'),
      say('souvenir', 'As soon as he was home, he gave grandma a souvenir.', 'Zodra hij thuis was, gaf hij oma een souvenir.'),
      say('avonturier', 'If I were an adventurer, I would travel through the desert on a camel.', 'Als ik een avonturier was, zou ik met een kameel door de woestijn reizen.', ['Als ik avonturier was, zou ik met een kameel door de woestijn reizen.']),
    ],
  ],
  'b2-koers': [
    [
      rewrite('valpartij', 'Er was een valpartij op de kasseien. Er zaten nog twintig renners in de kopgroep.', 'Join with nadat in the pluperfect: begin with Nadat er een valpartij.', 'Nadat er een valpartij op de kasseien was geweest, zaten er nog twintig renners in de kopgroep.', ['Nadat er een valpartij op de kasseien geweest was, zaten er nog twintig renners in de kopgroep.']),
      rewrite('sprinter', 'Hij is een snelle sprinter. In het peloton is niemand sneller.', 'Use the superlative: begin with Hij is de.', 'Hij is de snelste sprinter van het peloton.', ['Hij is de snelste sprinter in het peloton.']),
      rewrite('ontsnapping', 'Dit is de helling. De klimmer begon er zijn ontsnapping.', 'Make one sentence with waar.', 'Dit is de helling waar de klimmer zijn ontsnapping begon.'),
      rewrite('renfiets', 'Ik heb geen renfiets. Ik fiets elke dag.', 'Make it unreal: begin with Als ik een renfiets had.', 'Als ik een renfiets had, zou ik elke dag fietsen.'),
    ], [
      say('klimmer', 'Although the climber is small, he is the fastest on the hill.', 'Hoewel de klimmer klein is, is hij de snelste op de helling.', ['Hoewel de klimmer klein is, is hij het snelst op de helling.', 'Hoewel de klimmer klein is, is hij op de helling de snelste.', 'Hoewel de klimmer klein is, is hij op de helling het snelst.']),
      say('ploegleider', 'The team manager, who is sitting in the car, talks to his riders.', 'De ploegleider, die in de auto zit, praat met zijn renners.'),
      say('wereldkampioen', 'As soon as he had won, he became world champion.', 'Zodra hij had gewonnen, werd hij wereldkampioen.', ['Zodra hij gewonnen had, werd hij wereldkampioen.']),
      say('peloton', 'The peloton is faster than the leading group.', 'Het peloton is sneller dan de kopgroep.'),
    ],
  ],
  'b2-klimaat': [
    [
      rewrite('vervuilen', 'Fabrieken vervuilden de rivier. Er waren geen vissen meer.', 'Make the first part passive in the pluperfect and join with nadat: begin with Nadat de rivier.', 'Nadat de rivier door fabrieken was vervuild, waren er geen vissen meer.', ['Nadat de rivier door fabrieken vervuild was, waren er geen vissen meer.', 'Nadat de rivier was vervuild, waren er geen vissen meer.']),
      rewrite('klimaatakkoord', 'Veel landen moeten het klimaatakkoord tekenen.', 'Make it passive with moeten: begin with Het klimaatakkoord moet.', 'Het klimaatakkoord moet door veel landen getekend worden.', ['Het klimaatakkoord moet door veel landen worden getekend.']),
      rewrite('poolijs', 'De klimaatactivist zegt: “Het poolijs is vorig jaar kleiner geworden.”', 'Report it with dat: begin with De klimaatactivist zegt dat.', 'De klimaatactivist zegt dat het poolijs vorig jaar kleiner is geworden.', ['De klimaatactivist zegt dat het poolijs vorig jaar kleiner geworden is.']),
      rewrite('herbruikbaar', 'Noor heeft een fles. De fles is herbruikbaar. Zij koopt geen water meer in de winkel.', 'Make one sentence: begin with Omdat Noor een herbruikbare fles heeft.', 'Omdat Noor een herbruikbare fles heeft, koopt zij geen water meer in de winkel.'),
    ], [
      say('klimaatmars', 'Although it was raining, thousands of people joined the climate march.', 'Hoewel het regende, liepen duizenden mensen mee in de klimaatmars.', ['Hoewel het regende, liepen er duizenden mensen mee in de klimaatmars.']),
      say('fossiel', 'If we needed fewer fossil fuels, there would be less carbon dioxide.', 'Als wij minder fossiele brandstoffen nodig hadden, zou er minder koolstofdioxide zijn.', ['Als wij minder fossiele brandstoffen nodig hadden, dan zou er minder koolstofdioxide zijn.']),
      say('compost', 'Grandma makes compost so that her plants grow better.', 'Oma maakt compost, zodat haar planten beter groeien.'),
      say('klimaatverandering', 'Because of climate change the summer is warmer now than in the past.', 'Door de klimaatverandering is de zomer nu warmer dan vroeger.', ['De zomer is nu warmer dan vroeger door de klimaatverandering.']),
    ],
  ],
  'b2-film': [
    [
      rewrite('opname', 'De opnames waren klaar. De montage begon. Zij was heel moeilijk.', 'Make one sentence: begin with Nadat de opnames klaar waren and add the last part with die.', 'Nadat de opnames klaar waren, begon de montage, die heel moeilijk was.'),
      rewrite('scenario', 'Sarah en een scenarist hebben het scenario geschreven.', 'Make it passive in the perfect and keep Sarah and the screenwriter with door.', 'Het scenario is door Sarah en een scenarist geschreven.', ['Het scenario is geschreven door Sarah en een scenarist.']),
      rewrite('auditie', 'Zij ging naar tien audities. Zij kreeg de hoofdrol.', 'Join with nadat in the pluperfect: begin with Nadat zij naar tien audities.', 'Nadat zij naar tien audities was gegaan, kreeg zij de hoofdrol.', ['Nadat zij naar tien audities gegaan was, kreeg zij de hoofdrol.']),
      rewrite('filmfestival', 'Dit is het filmfestival. De première was er.', 'Make one sentence with waar.', 'Dit is het filmfestival waar de première was.'),
    ], [
      say('bijrol', 'Although her supporting role was small, Sarah was very happy.', 'Hoewel haar bijrol klein was, was Sarah heel blij.'),
      say('stuntman', 'The stuntman who jumps through the window is never afraid.', 'De stuntman die door het raam springt, is nooit bang.'),
      say('trailer', 'As soon as the trailer was on the internet, thousands of people watched it.', 'Zodra de trailer op internet was, keken duizenden mensen ernaar.'),
      say('ondertitels', 'The film is shown with subtitles in five languages.', 'De film wordt met ondertitels in vijf talen getoond.', ['De film wordt getoond met ondertitels in vijf talen.']),
    ],
  ],
  'b2-landbouw': [
    [
      rewrite('melkmachine', 'De boer melkte de koeien met de hand. Nu doet een melkmachine het werk.', 'Make the first part passive in the past and join with vroeger … nu: begin with Vroeger werden de koeien.', 'Vroeger werden de koeien met de hand gemolken, nu doet een melkmachine het werk.', ['Vroeger werden de koeien met de hand gemolken, maar nu doet een melkmachine het werk.']),
      rewrite('irrigatie', 'De zomer is droog. Zonder irrigatie groeit er weinig.', 'Join with omdat: begin with Zonder irrigatie groeit er weinig omdat.', 'Zonder irrigatie groeit er weinig omdat de zomer droog is.', ['Zonder irrigatie groeit er weinig, omdat de zomer droog is.']),
      rewrite('boomgaard', 'Dit is de boomgaard. De fruitteler plukt er appels.', 'Make one sentence with waar.', 'Dit is de boomgaard waar de fruitteler appels plukt.'),
      rewrite('veeteelt', 'Veeteelt is zwaar werk. Haar oom wil niets anders doen.', 'Join with hoewel and use zou … willen: begin with Hoewel veeteelt.', 'Hoewel veeteelt zwaar werk is, zou haar oom niets anders willen doen.'),
    ], [
      say('kunstmest', 'If farmers needed less fertiliser, the water would be better.', 'Als boeren minder kunstmest nodig hadden, zou het water beter zijn.', ['Als de boeren minder kunstmest nodig hadden, zou het water beter zijn.']),
      say('oogstmachine', 'As soon as the grain is yellow, the combine harvester comes.', 'Zodra het graan geel is, komt de oogstmachine.'),
      say('boerderijwinkel', 'In the farm shop, which is open on Saturday, you can buy dairy.', 'In de boerderijwinkel, die op zaterdag open is, kun je zuivel kopen.', ['In de boerderijwinkel, die op zaterdag open is, kan je zuivel kopen.']),
      say('biggetje', 'The piglets that sleep in the straw are ten days old.', 'De biggetjes die in het stro slapen, zijn tien dagen oud.'),
    ],
  ],
  'b2-gemeente': [
    [
      rewrite('adreswijziging', 'Je moet de adreswijziging binnen acht dagen aanvragen. Anders krijg je een boete.', 'Make the first part passive with moet and keep anders: begin with De adreswijziging moet.', 'De adreswijziging moet binnen acht dagen aangevraagd worden, anders krijg je een boete.', ['De adreswijziging moet binnen acht dagen worden aangevraagd, anders krijg je een boete.']),
      rewrite('geboorteakte', 'De baby was geboren. Jonas ging naar het gemeentehuis voor de geboorteakte.', 'Join with nadat: begin with Nadat de baby.', 'Nadat de baby was geboren, ging Jonas naar het gemeentehuis voor de geboorteakte.', ['Nadat de baby geboren was, ging Jonas naar het gemeentehuis voor de geboorteakte.']),
      rewrite('ambtenaar', 'Dit is de ambtenaar. Wij hebben het attest van haar gekregen.', 'Make one sentence with van wie.', 'Dit is de ambtenaar van wie wij het attest hebben gekregen.', ['Dit is de ambtenaar van wie wij het attest gekregen hebben.']),
      rewrite('vergunning', 'De buurman heeft een vergunning aangevraagd. Hij wacht al drie maanden.', 'Join with hoewel: begin with Hoewel de buurman.', 'Hoewel de buurman een vergunning heeft aangevraagd, wacht hij al drie maanden.', ['Hoewel de buurman een vergunning aangevraagd heeft, wacht hij al drie maanden.']),
    ], [
      say('volgnummer', 'As soon as you have a queue number, you can sit down.', 'Zodra je een volgnummer hebt, kun je gaan zitten.'),
      say('kinderbijslag', 'They have applied for child benefit for the baby.', 'Zij hebben kinderbijslag aangevraagd voor de baby.', ['Zij hebben voor de baby kinderbijslag aangevraagd.']),
      say('wachtrij', 'If the queue were shorter, we would be home already.', 'Als de wachtrij korter was, zouden wij al thuis zijn.'),
      say('ziekenfonds', 'Every child who lives in Belgium has to be with a health insurance fund.', 'Elk kind dat in België woont, moet bij een ziekenfonds zijn.'),
    ],
  ],
  'b2-brein': [
    [
      rewrite('dementie', 'De dokter zegt: “Uw moeder heeft het begin van dementie.”', 'Report it with dat to Noor’s father: begin with De dokter zegt dat zijn moeder.', 'De dokter zegt dat zijn moeder het begin van dementie heeft.'),
      rewrite('vergeetachtig', 'Oma is vergeetachtig. Zij weet niet meer wat zij gisteren deed. Zij weet nog alles van vroeger.', 'Make one sentence: begin with Hoewel oma niet meer weet wat zij gisteren deed.', 'Hoewel oma niet meer weet wat zij gisteren deed, weet zij nog alles van vroeger.'),
      rewrite('concentreren', 'Noor kan zich niet concentreren. Zij is moe.', 'Join with omdat and put it in the past: begin with Noor kon zich niet concentreren.', 'Noor kon zich niet concentreren omdat zij moe was.', ['Noor kon zich niet concentreren, omdat zij moe was.']),
      rewrite('brein', 'Dat is het boek. Noor heeft er alles over het brein in gelezen.', 'Make one sentence with waarin.', 'Dat is het boek waarin Noor alles over het brein heeft gelezen.', ['Dat is het boek waarin Noor alles over het brein gelezen heeft.']),
    ], [
      say('slaapwandelen', 'As soon as it is dark, grandma sometimes goes sleepwalking.', 'Zodra het donker is, gaat oma soms slaapwandelen.'),
      say('intuïtie', 'Grandma, who was always extroverted, still has a strong intuition.', 'Oma, die altijd extravert was, heeft nog een sterke intuïtie.'),
      say('nachtmerrie', 'After the film the child had nightmares.', 'Na de film had het kind nachtmerries.'),
      say('creativiteit', 'Although her memory is bad, her creativity is still great.', 'Hoewel haar geheugen slecht is, is haar creativiteit nog groot.'),
    ],
  ],
  'b1-meubels': [
    [
      rewrite('schemerlamp', 'Tom zet de schemerlamp naast de zetel.', 'Use the perfect, begin with gisteren, and replace de schemerlamp with a pronoun.', 'Gisteren heeft Tom hem naast de zetel gezet.'),
      rewrite('tapijt', 'Het tapijt ligt voor de haard.', 'Make Bram put it there in the perfect: begin with Bram heeft.', 'Bram heeft het tapijt voor de haard gelegd.'),
      rewrite('boekenrek', 'In het boekenrek staan veel boeken.', 'Ask a yes/no question and replace in het boekenrek with er … in.', 'Staan er veel boeken in?'),
      rewrite('fauteuil', 'De fauteuil is oud. De zetel is ouder.', 'Make one sentence: begin with De zetel is and compare.', 'De zetel is ouder dan de fauteuil.'),
    ], [
      say('kledingkast', 'The wardrobe that Tom bought on Saturday stands in the bedroom, next to the bed.', 'De kledingkast die Tom op zaterdag heeft gekocht, staat in de slaapkamer, naast het bed.', ['De kledingkast die Tom op zaterdag gekocht heeft, staat in de slaapkamer, naast het bed.']),
      say('kapstok', 'Hang your coat on the coat rack and put your keys in the drawer. (one person)', 'Hang je jas aan de kapstok en leg je sleutels in de lade.', ['Hang jouw jas aan de kapstok en leg jouw sleutels in de lade.']),
      say('hangmat', 'There is a hammock in the garden, and Bram has been lying in it for two hours. (use er … in)', 'Er hangt een hangmat in de tuin, en Bram heeft er twee uur in gelegen.', ['Er is een hangmat in de tuin, en Bram heeft er twee uur in gelegen.']),
      say('eettafel', 'The dining table is bigger than the coffee table, and at the dining table there are four chairs.', 'De eettafel is groter dan de salontafel, en aan de eettafel staan vier stoelen.', ['De eettafel is groter dan de salontafel, en aan de eettafel staan er vier stoelen.', 'De eettafel is groter dan de salontafel, en er staan vier stoelen aan de eettafel.']),
    ],
  ],
  'b1-gereedschap': [
    [
      rewrite('boren', 'Bram boort een gat in de muur.', 'Add moeten, begin with morgen, and make the hole two holes.', 'Morgen moet Bram twee gaten in de muur boren.'),
      rewrite('ladder', 'Jij zet de ladder tegen de muur.', 'Make it an order, then say where the ladder stands afterwards in a second sentence.', 'Zet de ladder tegen de muur. De ladder staat tegen de muur.', ['Zet de ladder tegen de muur. Hij staat tegen de muur.']),
      rewrite('schilderen', 'Lotte schildert de keuken. Zij heeft tijd.', 'Use the perfect in the first sentence and join with omdat.', 'Lotte heeft de keuken geschilderd, omdat zij tijd heeft.'),
      rewrite('hamer', 'Geef mij de hamer.', 'Replace mij with Tom and de hamer with a pronoun, and put Tom after aan.', 'Geef hem aan Tom.'),
    ], [
      say('meetlint', 'Lotte measures the wall with a tape measure, and Bram drills a hole that is not too big.', 'Lotte meet de muur met een meetlint, en Bram boort een gat dat niet te groot is.'),
      say('spijker', 'The painting that Tom bought hangs on a nail above the sofa.', 'Het schilderij dat Tom heeft gekocht, hangt aan een spijker boven de zetel.', ['Het schilderij dat Tom gekocht heeft, hangt aan een spijker boven de zetel.']),
      say('gereedschap', 'Put the tools in the cupboard, because Max likes to play with the screwdriver. (one person)', 'Leg het gereedschap in de kast, want Max speelt graag met de schroevendraaier.', ['Leg het gereedschap in de kast, omdat Max graag met de schroevendraaier speelt.', 'Doe het gereedschap in de kast, want Max speelt graag met de schroevendraaier.', 'Doe het gereedschap in de kast, omdat Max graag met de schroevendraaier speelt.']),
      say('timmeren', 'Grandpa built a bench, and now it is in the garden. (use the perfect)', 'Opa heeft een bank getimmerd, en nu staat hij in de tuin.', ['Opa heeft een bank getimmerd, en nu staat die in de tuin.']),
    ],
  ],
  'b1-bank': [
    [
      rewrite('biljet', 'Bram heeft vier biljetten van twintig euro.', 'Replace vier biljetten with er + the number and ask a yes/no question.', 'Heeft Bram er vier van twintig euro?'),
      rewrite('lening', 'De bankier geeft Tom een lening.', 'Replace Tom with a pronoun, use the perfect, and begin with vorige week.', 'Vorige week heeft de bankier hem een lening gegeven.'),
      rewrite('storten', 'Ik stort 300 euro op mijn rekening.', 'Use the perfect, write the amount in words, and begin with gisteren.', 'Gisteren heb ik driehonderd euro op mijn rekening gestort.'),
      rewrite('factuur', 'Tom betaalt de factuur. Hij heeft geld.', 'Join with omdat and put the date op twintig mei in the first part, after betaalt.', 'Tom betaalt de factuur op twintig mei, omdat hij geld heeft.'),
    ], [
      say('spaarrekening', 'Lotte has more money on her savings account than Bram, because she saves every month.', 'Lotte heeft meer geld op haar spaarrekening dan Bram, omdat zij elke maand spaart.'),
      say('kredietkaart', 'I have forgotten my credit card, but I have two banknotes. (use er for the notes)', 'Ik heb mijn kredietkaart vergeten, maar ik heb er twee biljetten.', ['Ik heb mijn kredietkaart vergeten, maar ik heb twee biljetten.']),
      say('afschrift', 'On the bank statement that I got yesterday there are three payments.', 'Op het afschrift dat ik gisteren heb gekregen, staan drie betalingen.', ['Op het afschrift dat ik gisteren gekregen heb, staan drie betalingen.']),
      say('wisselgeld', 'The man in the shop gives her the change, and she puts it in her piggy bank.', 'De man in de winkel geeft haar het wisselgeld, en zij stopt het in haar spaarpot.', ['De man in de winkel geeft haar het wisselgeld, en zij doet het in haar spaarpot.']),
    ],
  ],
  'b1-cultuur': [
    [
      rewrite('orkest', 'Lotte luistert naar het orkest.', 'Replace naar het orkest with er … naar, add graag, and use the perfect.', 'Lotte heeft er graag naar geluisterd.'),
      rewrite('zanger', 'De mensen wachten op de zanger.', 'Ask a question about the person with op wie.', 'Op wie wachten de mensen?'),
      rewrite('klappen', 'Alle mensen klappen. De voorstelling is mooi.', 'Join with omdat and use the perfect for klappen.', 'Alle mensen hebben geklapt, omdat de voorstelling mooi is.'),
      rewrite('kostuum', 'Emma draagt een kostuum. Het kostuum is rood.', 'Make one sentence with a relative clause: begin with Het kostuum dat Emma draagt.', 'Het kostuum dat Emma draagt, is rood.'),
    ], [
      say('toneelstuk', 'We have been looking forward to the play for a week, because Emma is acting in it. (use er … zin in, and speelt erin)', 'Wij hebben er al een week zin in, want Emma speelt erin.', ['Wij hebben al een week zin in het toneelstuk, want Emma speelt erin.']),
      say('dirigent', 'All the people look at the conductor who stands in front of the orchestra.', 'Alle mensen kijken naar de dirigent die voor het orkest staat.'),
      say('zangeres', 'Bram loves that singer, and he has two tickets for her concert.', 'Bram houdt van die zangeres, en hij heeft twee kaartjes voor haar concert.', ['Bram houdt van die zangeres, en hij heeft twee tickets voor haar concert.']),
      say('repetitie', 'What is Emma thinking about? About the rehearsal on Friday.', 'Waar denkt Emma aan? Aan de repetitie op vrijdag.', ['Waaraan denkt Emma? Aan de repetitie op vrijdag.']),
    ],
  ],
  'b1-post': [
    [
      rewrite('pakje', 'De postbode bezorgt het pakje bij Lotte.', 'Use the perfect and begin with gisteren.', 'Gisteren heeft de postbode het pakje bij Lotte bezorgd.'),
      rewrite('terugbellen', 'Ik bel mijn moeder terug.', 'Add moeten, begin with vanavond, and replace mijn moeder with a pronoun.', 'Vanavond moet ik haar terugbellen.'),
      rewrite('briefkaart', 'Emma stuurt Lotte een briefkaart.', 'Replace Lotte with a pronoun, use the simple past, and begin with vorige week.', 'Vorige week stuurde Emma haar een briefkaart.'),
      rewrite('doorsturen', 'Tom stuurt de foto naar zijn zus door.', 'Use the perfect and ask a yes/no question.', 'Heeft Tom de foto naar zijn zus doorgestuurd?'),
    ], [
      say('opnemen', 'Lotte does not answer the phone, because she is opening the parcel that her parents have sent.', 'Lotte neemt de telefoon niet op, omdat zij het pakje opent dat haar ouders hebben gestuurd.', ['Lotte neemt de telefoon niet op, omdat zij het pakje opent dat haar ouders gestuurd hebben.']),
      say('aangetekend', 'The registered letter that I sent yesterday is not here yet. (use the perfect)', 'De aangetekende brief die ik gisteren heb verstuurd, is er nog niet.', ['De aangetekende brief die ik gisteren verstuurd heb, is er nog niet.']),
      say('voicemail', 'There is a message on my voicemail from the man who repairs the bike.', 'Er staat een bericht op mijn voicemail van de man die de fiets repareert.', ['Er is een bericht op mijn voicemail van de man die de fiets repareert.', 'Er staat op mijn voicemail een bericht van de man die de fiets repareert.']),
      say('adresboek', 'Grandma writes all addresses in her old address book, but I have them on my mobile phone.', 'Oma schrijft alle adressen in haar oude adresboek, maar ik heb ze op mijn gsm.'),
    ],
  ],
  'b1-relaties': [
    [
      rewrite('trouwen', 'Sofie trouwt met Wouter.', 'Use the perfect and begin with vorige maand.', 'Vorige maand is Sofie met Wouter getrouwd.'),
      rewrite('trouwring', 'Wouter geeft Sofie de trouwring.', 'Replace Sofie with a pronoun, use the perfect, and begin with gisteren.', 'Gisteren heeft Wouter haar de trouwring gegeven.'),
      rewrite('getuige', 'Bram is de getuige. Hij schrijft zijn naam in het boek.', 'Join with a relative clause: begin with Bram is de getuige die.', 'Bram is de getuige die zijn naam in het boek schrijft.'),
      rewrite('vertrouwen', 'Ik vertrouw Sofie en Wouter.', 'Replace Sofie en Wouter with a pronoun, make it negative, and ask a yes/no question with jij.', 'Vertrouw jij ze niet?', ['Vertrouw jij hen niet?']),
    ], [
      say('schoonmoeder', 'Her mother-in-law is very sweet, because she always gives her flowers.', 'Haar schoonmoeder is heel lief, omdat zij haar altijd bloemen geeft.'),
      say('ruzie', 'Yesterday Bram and Lotte quarrelled about the food, but now Bram is giving her a hug. (use ruzie maken)', 'Gisteren hebben Bram en Lotte ruzie gemaakt over het eten, maar nu geeft Bram haar een knuffel.', ['Gisteren maakten Bram en Lotte ruzie over het eten, maar nu geeft Bram haar een knuffel.']),
      say('samenwonen', 'Sofie and Wouter have lived together for two years, and in May they are getting married.', 'Sofie en Wouter wonen al twee jaar samen, en in mei trouwen zij.', ['Sofie en Wouter wonen al twee jaar samen, en zij trouwen in mei.']),
      say('echtgenoot', 'The man who is giving her the ring is her husband now.', 'De man die haar de ring geeft, is nu haar echtgenoot.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-loopbaan': [
    [
      rewrite('ontslaan', 'De directie ontslaat dertig mensen.', 'Make it passive in the perfect: begin with Dertig mensen.', 'Dertig mensen zijn ontslagen.', ['Dertig mensen zijn door de directie ontslagen.']),
      rewrite('kandidaat', 'Dat is de kandidaat. Wij hebben gisteren met haar gepraat.', 'Make one sentence with met wie.', 'Dat is de kandidaat met wie wij gisteren hebben gepraat.', ['Dat is de kandidaat met wie wij gisteren gepraat hebben.']),
      rewrite('proefperiode', 'Lotte zegt: “Mijn proefperiode was goed.”', 'Report it with dat: begin with Lotte zegt dat haar.', 'Lotte zegt dat haar proefperiode goed was.'),
      rewrite('leidinggevende', 'Mijn leidinggevende geeft mij een bonus. Ik werk hard.', 'Join with omdat and put it in the past: begin with Mijn leidinggevende gaf.', 'Mijn leidinggevende gaf mij een bonus, omdat ik hard werkte.', ['Mijn leidinggevende gaf mij een bonus omdat ik hard werkte.', 'Mijn leidinggevende gaf me een bonus, omdat ik hard werkte.', 'Mijn leidinggevende gaf me een bonus omdat ik hard werkte.']),
    ], [
      say('werkloosheid', 'Although unemployment is high, Lotte has found a permanent job.', 'Hoewel de werkloosheid hoog is, heeft Lotte een vaste baan gevonden.', ['Hoewel de werkloosheid hoog is, vond Lotte een vaste baan.']),
      say('arbeidscontract', 'The employment contract that she has signed is temporary.', 'Het arbeidscontract dat zij heeft getekend, is tijdelijk.', ['Het arbeidscontract dat zij getekend heeft, is tijdelijk.', 'Het arbeidscontract dat ze heeft getekend, is tijdelijk.']),
      say('ploegendienst', 'If you work shifts, you should sleep enough.', 'Als je in ploegendienst werkt, zou je genoeg moeten slapen.'),
      say('freelancer', 'As a freelancer he has no fixed desk.', 'Als freelancer heeft hij geen vaste werkplek.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-verzekering': [
    [
      rewrite('vergoeden', 'De verzekeraar vergoedt de nieuwe kast.', 'Make it passive in the perfect: begin with De nieuwe kast.', 'De nieuwe kast is vergoed.', ['De nieuwe kast is door de verzekeraar vergoed.']),
      rewrite('expert', 'Dat is de expert. Bram heeft gisteren met hem gebeld.', 'Make one sentence with met wie.', 'Dat is de expert met wie Bram gisteren heeft gebeld.', ['Dat is de expert met wie Bram gisteren gebeld heeft.']),
      rewrite('premie', 'De premie is hoog. Bram neemt een betere verzekering.', 'Join with hoewel and put it in the past: begin with Hoewel de premie.', 'Hoewel de premie hoog was, nam Bram een betere verzekering.'),
      rewrite('polis', 'De verzekeraar zegt: “Uw polis dekt geen glasbreuk.”', 'Report it to Bram with dat: begin with De verzekeraar zegt dat zijn.', 'De verzekeraar zegt dat zijn polis geen glasbreuk dekt.'),
    ], [
      say('waterschade', 'If there is water damage, you should call your insurer straight away.', 'Als er waterschade is, zou je meteen je verzekeraar moeten bellen.', ['Als er waterschade is, zou je je verzekeraar meteen moeten bellen.']),
      say('lek', 'The leak that the plumber found was behind the wall.', 'Het lek dat de loodgieter vond, zat achter de muur.', ['Het lek dat de loodgieter heeft gevonden, zat achter de muur.', 'Het lek dat de loodgieter gevonden heeft, zat achter de muur.']),
      say('inboedel', 'Our contents were insured, so we got a payment.', 'Onze inboedel was verzekerd, dus wij kregen een vergoeding.', ['Onze inboedel was verzekerd, dus we kregen een vergoeding.']),
      say('hospitalisatie', 'After the accident the insurance paid for his hospital stay.', 'Na het ongeluk betaalde de verzekering zijn hospitalisatie.', ['Na het ongeluk heeft de verzekering zijn hospitalisatie betaald.', 'Na het ongeluk vergoedde de verzekering zijn hospitalisatie.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-kunst': [
    [
      rewrite('veiling', 'Op de veiling koopt een rijke man het meesterwerk.', 'Make it passive in the past: begin with Het meesterwerk.', 'Het meesterwerk werd op de veiling door een rijke man gekocht.', ['Het meesterwerk werd op de veiling gekocht.', 'Het meesterwerk werd door een rijke man op de veiling gekocht.']),
      rewrite('atelier', 'Dat is het atelier. Sofie heeft er tien jaar in gewerkt.', 'Make one sentence with waarin.', 'Dat is het atelier waarin Sofie tien jaar heeft gewerkt.', ['Dat is het atelier waarin Sofie tien jaar gewerkt heeft.', 'Dat is het atelier waar Sofie tien jaar heeft gewerkt.']),
      rewrite('vervalsing', 'De expert zegt: “Dit portret is een vervalsing.”', 'Report it with dat: begin with De expert zegt dat.', 'De expert zegt dat dit portret een vervalsing is.'),
      rewrite('abstract', 'Sofie maakt abstracte kunst. Haar vader begrijpt het niet.', 'Join with hoewel: begin with Hoewel haar vader.', 'Hoewel haar vader het niet begrijpt, maakt Sofie abstracte kunst.'),
    ], [
      say('restauratie', 'After the restoration the portrait was beautiful again.', 'Na de restauratie was het portret weer mooi.'),
      say('beeldhouwen', 'Jonas would like to learn to sculpt.', 'Jonas zou graag willen leren beeldhouwen.', ['Jonas wil graag leren beeldhouwen.', 'Jonas zou graag leren beeldhouwen.']),
      say('schets', 'The sketch that she made yesterday is better than the painting.', 'De schets die zij gisteren heeft gemaakt, is beter dan het schilderij.', ['De schets die zij gisteren maakte, is beter dan het schilderij.', 'De schets die zij gisteren gemaakt heeft, is beter dan het schilderij.']),
      say('verkopen', 'If I sold my paintings, I would buy a bigger studio.', 'Als ik mijn schilderijen zou verkopen, zou ik een groter atelier kopen.', ['Als ik mijn schilderijen verkocht, zou ik een groter atelier kopen.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-universiteit': [
    [
      rewrite('plagiaat', 'De docent vindt plagiaat in de thesis.', 'Make it passive in the perfect: begin with Er is.', 'Er is plagiaat in de thesis gevonden.', ['Er is door de docent plagiaat in de thesis gevonden.']),
      rewrite('faculteit', 'Dat is de faculteit. Noor heeft er vijf jaar gestudeerd.', 'Make one sentence with waar.', 'Dat is de faculteit waar Noor vijf jaar heeft gestudeerd.', ['Dat is de faculteit waar Noor vijf jaar gestudeerd heeft.']),
      rewrite('herexamen', 'Jonas zegt: “Ik heb twee herexamens.”', 'Report it with dat: begin with Jonas zegt dat hij.', 'Jonas zegt dat hij twee herexamens heeft.'),
      rewrite('blokken', 'Jonas blokt elke dag. Hij is moe.', 'Join with hoewel and put it in the past: begin with Hoewel Jonas moe was.', 'Hoewel Jonas moe was, blokte hij elke dag.'),
    ], [
      say('studiebeurs', 'If I had a student grant, I would study in Leuven.', 'Als ik een studiebeurs had, zou ik in Leuven studeren.', ['Als ik een studiebeurs zou hebben, zou ik in Leuven studeren.']),
      say('thesis', 'The thesis that Jonas wrote is about the sea.', 'De thesis die Jonas schreef, gaat over de zee.', ['De thesis die Jonas heeft geschreven, gaat over de zee.', 'De thesis die Jonas geschreven heeft, gaat over de zee.']),
      say('lesrooster', 'As soon as the timetable is ready, the students get an email.', 'Zodra het lesrooster klaar is, krijgen de studenten een mail.'),
      say('studentenkot', 'My student room is smaller than my room at home.', 'Mijn studentenkot is kleiner dan mijn kamer thuis.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-opvoeding': [
    [
      rewrite('verwennen', 'Opa en oma verwennen de peuter.', 'Make it passive in the perfect: begin with De peuter.', 'De peuter is verwend.', ['De peuter is door opa en oma verwend.']),
      rewrite('kinderopvang', 'Dat is de kinderopvang. Ines heeft er vroeger gewerkt.', 'Make one sentence with waar.', 'Dat is de kinderopvang waar Ines vroeger heeft gewerkt.', ['Dat is de kinderopvang waar Ines vroeger gewerkt heeft.']),
      rewrite('bedtijd', 'Pieter zegt: “Het is bedtijd.”', 'Report it with dat: begin with Pieter zegt dat.', 'Pieter zegt dat het bedtijd is.'),
      rewrite('ruziën', 'De tiener ruziet met zijn ouders. Hij is moe.', 'Join with omdat and put it in the past: begin with De tiener ruziede.', 'De tiener ruziede met zijn ouders, omdat hij moe was.', ['De tiener ruziede met zijn ouders omdat hij moe was.']),
    ], [
      say('beloning', 'If you tidy your room, you get a reward.', 'Als je je kamer opruimt, krijg je een beloning.', ['Als jij je kamer opruimt, krijg je een beloning.']),
      say('zakgeld', 'When I was a teenager, I got five euros of pocket money a week.', 'Toen ik een tiener was, kreeg ik vijf euro zakgeld per week.', ['Toen ik een tiener was, kreeg ik per week vijf euro zakgeld.', 'Toen ik tiener was, kreeg ik vijf euro zakgeld per week.', 'Toen ik tiener was, kreeg ik per week vijf euro zakgeld.']),
      say('vroedvrouw', 'The midwife who helped at the birth is coming tomorrow.', 'De vroedvrouw die bij de geboorte hielp, komt morgen.', ['De vroedvrouw die bij de geboorte heeft geholpen, komt morgen.', 'De vroedvrouw die bij de geboorte geholpen heeft, komt morgen.']),
      say('discipline', 'Although discipline is important, you should also reward children.', 'Hoewel discipline belangrijk is, zou je kinderen ook moeten belonen.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-ouderen': [
    [
      rewrite('verpleegster', 'De verpleegster brengt de medicijnen.', 'Make it passive in the past: begin with De medicijnen.', 'De medicijnen werden door de verpleegster gebracht.', ['De medicijnen werden gebracht.', 'De medicijnen werden gebracht door de verpleegster.']),
      rewrite('rusthuis', 'Dat is het rusthuis. Opa heeft er drie jaar gewoond.', 'Make one sentence with waar.', 'Dat is het rusthuis waar opa drie jaar heeft gewoond.', ['Dat is het rusthuis waar opa drie jaar gewoond heeft.']),
      rewrite('testament', 'Opa zegt: “Mijn testament ligt bij de notaris.”', 'Report it with dat: begin with Opa zegt dat zijn.', 'Opa zegt dat zijn testament bij de notaris ligt.'),
      rewrite('afhankelijk', 'Opa is afhankelijk van zijn familie. Hij wil thuis wonen.', 'Join with hoewel: begin with Hoewel opa.', 'Hoewel opa afhankelijk van zijn familie is, wil hij thuis wonen.', ['Hoewel opa van zijn familie afhankelijk is, wil hij thuis wonen.']),
    ], [
      say('mantelzorger', 'If you are a carer, you should rest too.', 'Als je mantelzorger bent, zou je ook moeten rusten.'),
      say('gehoorapparaat', 'Without his hearing aid grandpa doesn\'t hear the bell.', 'Zonder zijn gehoorapparaat hoort opa de bel niet.'),
      say('overlijden', 'After grandma had died, grandpa lived with us.', 'Nadat oma was overleden, woonde opa bij ons.', ['Nadat oma overleden was, woonde opa bij ons.']),
      say('kleinkind', 'The grandchildren who visit every Sunday make grandpa happy.', 'De kleinkinderen die elke zondag op bezoek komen, maken opa blij.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-taal': [
    [
      rewrite('vertaler', 'De vertaler heeft het boek vertaald.', 'Make it passive in the perfect: begin with Het boek.', 'Het boek is vertaald.', ['Het boek is door de vertaler vertaald.']),
      rewrite('woordenschat', 'Karim leest elke dag. Zijn woordenschat wordt groter.', 'Join with zodat: begin with Karim leest elke dag.', 'Karim leest elke dag, zodat zijn woordenschat groter wordt.', ['Karim leest elke dag zodat zijn woordenschat groter wordt.']),
      rewrite('uitspraak', 'De leraar zegt: “Je uitspraak wordt beter.”', 'Report it to Karim with dat: begin with De leraar zegt dat zijn.', 'De leraar zegt dat zijn uitspraak beter wordt.'),
      rewrite('synoniem', 'Dat is het woordenboek. Karim zoekt er synoniemen in.', 'Make one sentence with waarin.', 'Dat is het woordenboek waarin Karim synoniemen zoekt.'),
    ], [
      say('spelling', 'If your spelling is bad, you should read more.', 'Als je spelling slecht is, zou je meer moeten lezen.', ['Als jouw spelling slecht is, zou je meer moeten lezen.']),
      say('letterlijk', 'He translated the sentence literally, but it was meant figuratively.', 'Hij vertaalde de zin letterlijk, maar hij was figuurlijk bedoeld.', ['Hij heeft de zin letterlijk vertaald, maar hij was figuurlijk bedoeld.', 'Hij vertaalde de zin letterlijk, maar het was figuurlijk bedoeld.']),
      say('klinken', 'His Dutch sounds better than last year.', 'Zijn Nederlands klinkt beter dan vorig jaar.'),
      say('correct', 'The teacher said that the answer was correct.', 'De leraar zei dat het antwoord correct was.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-garage': [
    [
      rewrite('garagist', 'De garagist heeft de auto hersteld.', 'Make it passive in the perfect: begin with De auto.', 'De auto is hersteld.', ['De auto is door de garagist hersteld.']),
      rewrite('sleepdienst', 'Dat is de sleepdienst. Wij hebben hem gisteren gebeld.', 'Make one sentence with die.', 'Dat is de sleepdienst die wij gisteren hebben gebeld.', ['Dat is de sleepdienst die wij gisteren gebeld hebben.']),
      rewrite('keuring', 'De garagist zegt: “De auto slaagt voor de keuring.”', 'Report it with dat: begin with De garagist zegt dat.', 'De garagist zegt dat de auto voor de keuring slaagt.'),
      rewrite('accu', 'De accu is leeg. De auto start niet.', 'Join with omdat and put it in the past: begin with De auto startte niet.', 'De auto startte niet, omdat de accu leeg was.', ['De auto startte niet omdat de accu leeg was.']),
    ], [
      say('onderhoud', 'Your car should get a service every year.', 'Je auto zou elk jaar onderhoud moeten krijgen.', ['Jouw auto zou elk jaar onderhoud moeten krijgen.']),
      say('kofferbak', 'The boot of the new car is bigger.', 'De kofferbak van de nieuwe auto is groter.'),
      say('deuk', 'The dent in the door was made by a bike.', 'De deuk in de deur werd door een fiets gemaakt.', ['De deuk in de deur is door een fiets gemaakt.']),
      say('ruitenwisser', 'When it rains, the wipers have to work.', 'Als het regent, moeten de ruitenwissers werken.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-fotografie': [
    [
      rewrite('statief', 'Emma zet de camera op een statief.', 'Make it passive in the perfect: begin with De camera.', 'De camera is op een statief gezet.', ['De camera is door Emma op een statief gezet.']),
      rewrite('lens', 'Dat is de lens. Emma heeft er de zee mee gefotografeerd.', 'Make one sentence with waarmee.', 'Dat is de lens waarmee Emma de zee heeft gefotografeerd.', ['Dat is de lens waarmee Emma de zee gefotografeerd heeft.']),
      rewrite('wazig', 'De foto is wazig. De hond liep.', 'Join with omdat: begin with De foto is wazig.', 'De foto is wazig, omdat de hond liep.', ['De foto is wazig omdat de hond liep.']),
      rewrite('poseren', 'De fotograaf zegt: “Jullie moeten niet poseren.”', 'Report it with dat: begin with De fotograaf zegt dat wij.', 'De fotograaf zegt dat wij niet moeten poseren.'),
    ], [
      say('bewerken', 'If I edited the photo, it would be better.', 'Als ik de foto zou bewerken, zou hij beter zijn.', ['Als ik de foto bewerkte, zou hij beter zijn.']),
      say('achtergrond', 'The sea that you see in the background is very blue.', 'De zee die je op de achtergrond ziet, is heel blauw.'),
      say('zwartwit', 'My grandpa\'s photos are in black and white.', 'De foto’s van mijn opa zijn in zwartwit.', ['De foto\'s van mijn opa zijn in zwartwit.']),
      say('schaduw', 'In the afternoon we sat in the shade.', 'In de middag zaten wij in de schaduw.', ['In de middag zaten we in de schaduw.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-oordelen': [
    [
      rewrite('populair', 'Dat is het restaurant. Het is heel populair.', 'Make one sentence with dat.', 'Dat is het restaurant dat heel populair is.'),
      rewrite('ingewikkeld', 'De uitleg is ingewikkeld. Tom begrijpt hem.', 'Join with hoewel: begin with Hoewel de uitleg.', 'Hoewel de uitleg ingewikkeld is, begrijpt Tom hem.'),
      rewrite('interessant', 'Het museum is interessant. Het park is nog interessanter.', 'Make one sentence: begin with Het park is.', 'Het park is interessanter dan het museum.'),
      rewrite('bekend', 'Noor zegt: “Die zanger is bekend.”', 'Report it with dat: begin with Noor zegt dat.', 'Noor zegt dat die zanger bekend is.'),
    ], [
      say('handig', 'If I had a map, it would be handy.', 'Als ik een kaart had, zou het handig zijn.', ['Als ik een kaart zou hebben, zou het handig zijn.']),
      say('raar', 'It\'s weird that nobody is at home.', 'Het is raar dat er niemand thuis is.', ['Het is raar dat niemand thuis is.']),
      say('prachtig', 'The town hall that we visited is beautiful.', 'Het stadhuis dat wij hebben bezocht, is prachtig.', ['Het stadhuis dat wij bezocht hebben, is prachtig.', 'Het stadhuis dat we hebben bezocht, is prachtig.']),
      say('serieus', 'You should take the doctor seriously.', 'Je zou de dokter serieus moeten nemen.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-wiskunde': [
    [
      rewrite('berekening', 'Noor heeft de berekening gemaakt.', 'Make it passive in the perfect: begin with De berekening.', 'De berekening is gemaakt.', ['De berekening is door Noor gemaakt.']),
      rewrite('getal', 'Dat is het getal. Jonas heeft het op het bord geschreven.', 'Make one sentence with dat.', 'Dat is het getal dat Jonas op het bord heeft geschreven.', ['Dat is het getal dat Jonas op het bord geschreven heeft.']),
      rewrite('uitkomst', 'Jonas zegt: “De uitkomst is twaalf.”', 'Report it with dat: begin with Jonas zegt dat.', 'Jonas zegt dat de uitkomst twaalf is.'),
      rewrite('rechthoek', 'De rechthoek is groot. Het vierkant is klein.', 'Make one sentence with a comparison: begin with De rechthoek is.', 'De rechthoek is groter dan het vierkant.'),
    ], [
      say('rekenen', 'When I was young, I couldn\'t do sums well.', 'Toen ik jong was, kon ik niet goed rekenen.'),
      say('breuk', 'If you understood fractions, the exam would be easy.', 'Als je breuken zou begrijpen, zou het examen makkelijk zijn.', ['Als je breuken begreep, zou het examen makkelijk zijn.']),
      say('cirkel', 'The circle that you drew is not round.', 'De cirkel die je hebt getekend, is niet rond.', ['De cirkel die je getekend hebt, is niet rond.', 'De cirkel die jij hebt getekend, is niet rond.']),
      say('oppervlakte', 'You should calculate the area first.', 'Je zou eerst de oppervlakte moeten berekenen.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-insecten': [
    [
      rewrite('steken', 'Een wesp heeft Bram gestoken.', 'Make it passive in the perfect: begin with Bram.', 'Bram is door een wesp gestoken.', ['Bram is gestoken.']),
      rewrite('imker', 'Dat is de imker. Wij kopen honing bij hem.', 'Make one sentence with bij wie.', 'Dat is de imker bij wie wij honing kopen.'),
      rewrite('cocon', 'Lotte zegt: “Uit de cocon komt een vlinder.”', 'Report it with dat: begin with Lotte zegt dat.', 'Lotte zegt dat er uit de cocon een vlinder komt.', ['Lotte zegt dat uit de cocon een vlinder komt.']),
      rewrite('jeuk', 'Lotte heeft jeuk. Zij is geprikt.', 'Join with omdat and put it in the past: begin with Lotte had jeuk.', 'Lotte had jeuk, omdat zij geprikt was.', ['Lotte had jeuk omdat zij geprikt was.', 'Lotte had jeuk, omdat zij was geprikt.']),
    ], [
      say('zwerm', 'If a swarm flew over the house, I would stay inside.', 'Als er een zwerm over het huis zou vliegen, zou ik binnen blijven.', ['Als er een zwerm over het huis vloog, zou ik binnen blijven.']),
      say('spinnenweb', 'The cobweb that hangs in the shed is very big.', 'Het spinnenweb dat in de schuur hangt, is heel groot.'),
      say('wesp', 'You shouldn\'t eat outside when there are wasps.', 'Je zou niet buiten moeten eten als er wespen zijn.'),
      say('worm', 'The bird that is in the garden is eating a worm.', 'De vogel die in de tuin zit, eet een worm.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-bouwwerf': [
    [
      rewrite('slopen', 'De bouwvakkers hebben de schuur gesloopt.', 'Make it passive in the perfect: begin with De schuur.', 'De schuur is gesloopt.', ['De schuur is door de bouwvakkers gesloopt.']),
      rewrite('hijskraan', 'Dat is de hijskraan. De balken gaan ermee naar boven.', 'Make one sentence with waarmee.', 'Dat is de hijskraan waarmee de balken naar boven gaan.'),
      rewrite('fundering', 'De architect zegt: “De fundering moet beter zijn.”', 'Report it with dat: begin with De architect zegt dat.', 'De architect zegt dat de fundering beter moet zijn.'),
      rewrite('veiligheidshelm', 'Hij draagt geen veiligheidshelm. Hij werkt op de bouwwerf.', 'Join with hoewel: begin with Hoewel hij op de bouwwerf werkt.', 'Hoewel hij op de bouwwerf werkt, draagt hij geen veiligheidshelm.'),
    ], [
      say('metselen', 'If I could lay bricks, I would build a wall in the garden.', 'Als ik kon metselen, zou ik een muur in de tuin bouwen.', ['Als ik zou kunnen metselen, zou ik een muur in de tuin bouwen.']),
      say('kruiwagen', 'The wheelbarrow that is full of sand is very heavy.', 'De kruiwagen die vol zand is, is heel zwaar.'),
      say('graafmachine', 'The children watched the digger for an hour.', 'De kinderen keken een uur naar de graafmachine.'),
      say('dakpan', 'After the storm the roof tiles were replaced.', 'Na de storm werden de dakpannen vervangen.', ['Na de storm zijn de dakpannen vervangen.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-naaien': [
    [
      rewrite('vermaken', 'De naaister heeft de jas vermaakt.', 'Make it passive in the perfect: begin with De jas.', 'De jas is vermaakt.', ['De jas is door de naaister vermaakt.']),
      rewrite('kleermaker', 'Dat is de kleermaker. Mijn vader koopt zijn pakken bij hem.', 'Make one sentence with bij wie.', 'Dat is de kleermaker bij wie mijn vader zijn pakken koopt.'),
      rewrite('naad', 'De naad is gescheurd. Tom is gevallen.', 'Join with omdat and put it in the past: begin with De naad was gescheurd.', 'De naad was gescheurd, omdat Tom was gevallen.', ['De naad was gescheurd omdat Tom was gevallen.', 'De naad was gescheurd, omdat Tom gevallen was.']),
      rewrite('breien', 'Oma breit een sjaal. Zij kijkt televisie.', 'Join with terwijl: begin with Terwijl oma.', 'Terwijl oma televisie kijkt, breit zij een sjaal.'),
    ], [
      say('naaimachine', 'If I had a sewing machine, I would make my own clothes.', 'Als ik een naaimachine had, zou ik mijn eigen kleren maken.', ['Als ik een naaimachine zou hebben, zou ik mijn eigen kleren maken.']),
      say('speld', 'Careful: there are pins in the fabric.', 'Pas op: er zitten spelden in de stof.'),
      say('handwerk', 'Knitting and embroidery are handiwork that takes a lot of time.', 'Breien en borduren is handwerk dat veel tijd kost.', ['Breien en borduren zijn handwerk dat veel tijd kost.']),
      say('lint', 'The present she gave has a red ribbon.', 'Het cadeau dat zij gaf, heeft een rood lint.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-computer': [
    [
      rewrite('toepassing', 'De programmeur heeft de toepassing gemaakt.', 'Make it passive in the perfect: begin with De toepassing.', 'De toepassing is gemaakt.', ['De toepassing is door de programmeur gemaakt.']),
      rewrite('server', 'Dat is de server. De website staat erop.', 'Make one sentence with waarop.', 'Dat is de server waarop de website staat.'),
      rewrite('crashen', 'Wouter zegt: “De computer is gecrasht.”', 'Report it with dat: begin with Wouter zegt dat.', 'Wouter zegt dat de computer gecrasht is.', ['Wouter zegt dat de computer is gecrasht.']),
      rewrite('bug', 'De toepassing werkt niet. Er zit een bug in.', 'Join with omdat: begin with De toepassing werkt niet.', 'De toepassing werkt niet, omdat er een bug in zit.', ['De toepassing werkt niet omdat er een bug in zit.']),
    ], [
      say('opslag', 'If my phone had more storage, I would take more photos.', 'Als mijn gsm meer opslag had, zou ik meer foto’s maken.', ['Als mijn gsm meer opslag zou hebben, zou ik meer foto’s maken.', 'Als mijn gsm meer opslag had, zou ik meer foto\'s maken.']),
      say('herstarten', 'You should restart the laptop.', 'Je zou de laptop moeten herstarten.'),
      say('gebruiker', 'The users who have the old version get a message.', 'De gebruikers die de oude versie hebben, krijgen een bericht.'),
      say('online', 'Since I have been buying online, I go to the shop less often.', 'Sinds ik online koop, ga ik minder naar de winkel.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-basis': [
    [
      rewrite('lijst', 'Haar zoon heeft de lijst gemaakt.', 'Make it passive in the perfect: begin with De lijst.', 'De lijst is gemaakt.', ['De lijst is door haar zoon gemaakt.']),
      rewrite('dochter', 'Dat is de dochter. Ik ga met haar naar de film.', 'Make one sentence with met wie.', 'Dat is de dochter met wie ik naar de film ga.'),
      rewrite('duren', 'De film duurde lang. De kinderen sliepen.', 'Join with omdat: begin with De kinderen sliepen.', 'De kinderen sliepen, omdat de film lang duurde.', ['De kinderen sliepen omdat de film lang duurde.']),
      rewrite('ooit', 'Sarah vraagt: “Heb je ooit een taart gebakken?”', 'Report it with of: begin with Sarah vraagt of ik.', 'Sarah vraagt of ik ooit een taart heb gebakken.', ['Sarah vraagt of ik ooit een taart gebakken heb.']),
    ], [
      say('mislukken', 'If the cake failed, we would buy one.', 'Als de taart zou mislukken, zouden wij er een kopen.', ['Als de taart mislukte, zouden wij er een kopen.', 'Als de taart zou mislukken, zouden we er een kopen.']),
      say('telkens', 'Every time I call, she is not at home.', 'Telkens als ik bel, is zij niet thuis.', ['Telkens als ik bel, is ze niet thuis.']),
      say('sommige', 'Some children like vegetables.', 'Sommige kinderen houden van groenten.'),
      say('onveilig', 'You shouldn\'t cycle on an unsafe road.', 'Je zou niet op een onveilige weg moeten fietsen.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-vogels': [
    [
      rewrite('vogelhuisje', 'Opa heeft het vogelhuisje gemaakt.', 'Make it passive in the perfect: begin with Het vogelhuisje.', 'Het vogelhuisje is gemaakt.', ['Het vogelhuisje is door opa gemaakt.']),
      rewrite('kooi', 'Dat is de kooi. De papegaai woont erin.', 'Make one sentence with waarin.', 'Dat is de kooi waarin de papegaai woont.'),
      rewrite('ooievaar', 'Opa zegt: “De ooievaar is terug.”', 'Report it with dat: begin with Opa zegt dat.', 'Opa zegt dat de ooievaar terug is.'),
      rewrite('verrekijker', 'Noor zag de adelaar. Zij had een verrekijker.', 'Join with omdat: begin with Noor zag de adelaar.', 'Noor zag de adelaar, omdat zij een verrekijker had.', ['Noor zag de adelaar omdat zij een verrekijker had.']),
    ], [
      say('vogeltrek', 'The bird migration is a long journey for small birds.', 'De vogeltrek is een lange reis voor kleine vogels.'),
      say('specht', 'The woodpecker that lives in our garden makes a lot of noise.', 'De specht die in onze tuin woont, maakt veel lawaai.'),
      say('fluiten', 'When it is spring, the birds sing the whole day.', 'Als het lente is, fluiten de vogels de hele dag.'),
      say('papegaai', 'You shouldn\'t keep a parrot in a small cage.', 'Je zou een papegaai niet in een kleine kooi moeten houden.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-theater': [
    [
      rewrite('premiere', 'Veel bekende mensen bezochten de premiere.', 'Make it passive in the past: begin with De premiere.', 'De premiere werd door veel bekende mensen bezocht.', ['De premiere werd bezocht door veel bekende mensen.']),
      rewrite('toneelschrijver', 'Dat is de toneelschrijver. Ik heb met hem gepraat.', 'Make one sentence with met wie.', 'Dat is de toneelschrijver met wie ik heb gepraat.', ['Dat is de toneelschrijver met wie ik gepraat heb.']),
      rewrite('recensent', 'De recensent schrijft: “De tragedie is te lang.”', 'Report it with dat: begin with De recensent schrijft dat.', 'De recensent schrijft dat de tragedie te lang is.'),
      rewrite('improviseren', 'De acteur vergat zijn woorden. Hij improviseerde.', 'Join with omdat: begin with De acteur improviseerde.', 'De acteur improviseerde, omdat hij zijn woorden vergat.', ['De acteur improviseerde omdat hij zijn woorden vergat.']),
    ], [
      say('applaudisseren', 'After the musical everyone applauded for ten minutes.', 'Na de musical applaudisseerde iedereen tien minuten.', ['Na de musical heeft iedereen tien minuten geapplaudisseerd.']),
      say('scène', 'The scene I like best is very short.', 'De scène die ik het mooiste vind, is heel kort.'),
      say('opera', 'If I had money, I would go to the opera every week.', 'Als ik geld had, zou ik elke week naar de opera gaan.', ['Als ik geld zou hebben, zou ik elke week naar de opera gaan.']),
      say('schmink', 'Make-up is important for an actor.', 'Schmink is belangrijk voor een acteur.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-bakken': [
    [
      rewrite('gebak', 'De banketbakker heeft het gebak gemaakt.', 'Make it passive in the perfect: begin with Het gebak.', 'Het gebak is gemaakt.', ['Het gebak is door de banketbakker gemaakt.']),
      rewrite('bakvorm', 'Dat is de bakvorm. Ik bak er brownies in.', 'Make one sentence with waarin.', 'Dat is de bakvorm waarin ik brownies bak.'),
      rewrite('gist', 'Bram zegt: “Er zit te weinig gist in het deeg.”', 'Report it with dat: begin with Bram zegt dat er.', 'Bram zegt dat er te weinig gist in het deeg zit.'),
      rewrite('kneden', 'Het brood is hard. Hij heeft het deeg niet gekneed.', 'Join with omdat: begin with Het brood is hard.', 'Het brood is hard, omdat hij het deeg niet heeft gekneed.', ['Het brood is hard omdat hij het deeg niet heeft gekneed.', 'Het brood is hard, omdat hij het deeg niet gekneed heeft.']),
    ], [
      say('slagroom', 'If I were a pastry chef, I would put cream on everything.', 'Als ik banketbakker was, zou ik overal slagroom op doen.', ['Als ik banketbakker zou zijn, zou ik overal slagroom op doen.']),
      say('wafel', 'The waffles that grandma makes are the best.', 'De wafels die oma maakt, zijn de beste.'),
      say('kaneel', 'You should put a little cinnamon on the apples.', 'Je zou een beetje kaneel op de appels moeten doen.'),
      say('versiering', 'The decoration on the cake was made by the children.', 'De versiering op de taart werd door de kinderen gemaakt.', ['De versiering op de taart is door de kinderen gemaakt.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-slaap': [
    [
      rewrite('nachtlampje', 'Bram heeft het nachtlampje gekocht.', 'Make it passive in the perfect: begin with Het nachtlampje.', 'Het nachtlampje is gekocht.', ['Het nachtlampje is door Bram gekocht.']),
      rewrite('donsdeken', 'Dat is de donsdeken. Ik slaap eronder.', 'Make one sentence with waaronder.', 'Dat is de donsdeken waaronder ik slaap.'),
      rewrite('jetlag', 'Karim zegt: “Ik heb een jetlag.”', 'Report it with dat: begin with Karim zegt dat hij.', 'Karim zegt dat hij een jetlag heeft.'),
      rewrite('woelen', 'Lotte woelt. Bram snurkt.', 'Join with omdat: begin with Lotte woelt.', 'Lotte woelt, omdat Bram snurkt.', ['Lotte woelt omdat Bram snurkt.']),
    ], [
      say('dutje', 'If I were tired, I would take a nap.', 'Als ik moe was, zou ik een dutje doen.', ['Als ik moe zou zijn, zou ik een dutje doen.']),
      say('slaperig', 'You shouldn\'t drive when you are sleepy.', 'Je zou niet moeten rijden als je slaperig bent.'),
      say('wekken', 'The alarm clock that woke me was too loud.', 'De wekker die mij wekte, was te hard.', ['De wekker die me wekte, was te hard.']),
      say('geeuwen', 'Every time he yawns, I yawn too.', 'Telkens als hij geeuwt, geeuw ik ook.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-brandweer': [
    [
      rewrite('ziekenwagen', 'Dat is de ziekenwagen. De oude vrouw zit erin.', 'Make one sentence with waarin.', 'Dat is de ziekenwagen waarin de oude vrouw zit.'),
      rewrite('blussen', 'De brandweer heeft de brand geblust.', 'Make it passive in the perfect: begin with De brand.', 'De brand is geblust.', ['De brand is door de brandweer geblust.']),
      rewrite('rookmelder', 'De brandweerman zegt: “Uw rookmelder werkt niet.”', 'Report it to Tom with dat: begin with De brandweerman zegt dat zijn.', 'De brandweerman zegt dat zijn rookmelder niet werkt.'),
      rewrite('ontsnappen', 'De nooduitgang was open. Iedereen kon ontsnappen.', 'Join with omdat: begin with Iedereen kon ontsnappen.', 'Iedereen kon ontsnappen, omdat de nooduitgang open was.', ['Iedereen kon ontsnappen omdat de nooduitgang open was.']),
    ], [
      say('brandkraan', 'If there were no hydrant, the fire brigade would have no water.', 'Als er geen brandkraan was, zou de brandweer geen water hebben.', ['Als er geen brandkraan zou zijn, zou de brandweer geen water hebben.']),
      say('kortsluiting', 'The short circuit was in the lamp that hung in the kitchen.', 'De kortsluiting was in de lamp die in de keuken hing.'),
      say('vlam', 'The flames that came out of the window were very high.', 'De vlammen die uit het raam kwamen, waren heel hoog.'),
      say('hoogwerker', 'The old woman was rescued with the aerial platform.', 'De oude vrouw werd met de hoogwerker gered.', ['De oude vrouw is met de hoogwerker gered.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-spellen': [
    [
      rewrite('schaakbord', 'Opa heeft het schaakbord gemaakt.', 'Make it passive in the perfect: begin with Het schaakbord.', 'Het schaakbord is gemaakt.', ['Het schaakbord is door opa gemaakt.']),
      rewrite('tegenstander', 'Dat is de tegenstander. Noor heeft tegen haar gespeeld.', 'Make one sentence with tegen wie.', 'Dat is de tegenstander tegen wie Noor heeft gespeeld.', ['Dat is de tegenstander tegen wie Noor gespeeld heeft.']),
      rewrite('toernooi', 'Noor zegt: “Ik speel in een toernooi.”', 'Report it with dat: begin with Noor zegt dat zij.', 'Noor zegt dat zij in een toernooi speelt.'),
      rewrite('loper', 'Opa won. Noor verloor haar loper.', 'Join with omdat: begin with Opa won.', 'Opa won, omdat Noor haar loper verloor.', ['Opa won omdat Noor haar loper verloor.']),
    ], [
      say('gokken', 'You shouldn\'t gamble, because it costs a lot of money.', 'Je zou niet moeten gokken, want het kost veel geld.'),
      say('beurt', 'It\'s your turn, but you have to throw the die.', 'Het is jouw beurt, maar je moet de dobbelsteen gooien.'),
      say('kaartspel', 'The card game that grandpa likes best is very old.', 'Het kaartspel dat opa het liefst speelt, is heel oud.'),
      say('schudden', 'Before the game, the cards are shuffled.', 'Voor het spel worden de kaarten geschud.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-tandarts': [
    [
      rewrite('beugel', 'De tandarts heeft de beugel gemaakt.', 'Make it passive in the perfect: begin with De beugel.', 'De beugel is gemaakt.', ['De beugel is door de tandarts gemaakt.']),
      rewrite('loep', 'Dat is de loep. Opa leest er de krant mee.', 'Make one sentence with waarmee.', 'Dat is de loep waarmee opa de krant leest.'),
      rewrite('oogarts', 'De oogarts zegt: “U hebt oogdruppels nodig.”', 'Report it to grandpa with dat: begin with De oogarts zegt dat hij.', 'De oogarts zegt dat hij oogdruppels nodig heeft.'),
      rewrite('gaatje', 'Tom heeft een gaatje. Hij eet te veel suiker.', 'Join with omdat: begin with Tom heeft een gaatje.', 'Tom heeft een gaatje, omdat hij te veel suiker eet.', ['Tom heeft een gaatje omdat hij te veel suiker eet.']),
    ], [
      say('contactlenzen', 'If I wore contact lenses, I wouldn\'t need glasses.', 'Als ik contactlenzen droeg, zou ik geen bril nodig hebben.', ['Als ik contactlenzen zou dragen, zou ik geen bril nodig hebben.']),
      say('opticien', 'The optician\'s shop is next to the bank.', 'De winkel van de opticien is naast de bank.'),
      say('brillenglas', 'The lens was broken by the ball.', 'Het brillenglas werd door de bal gebroken.', ['Het brillenglas is door de bal gebroken.']),
      say('verdoving', 'After the anaesthetic you shouldn\'t eat for an hour.', 'Na de verdoving zou je een uur niet moeten eten.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-kapper': [
    [
      rewrite('kapster', 'De kapster heeft mijn haar geknipt.', 'Make it passive in the perfect: begin with Mijn haar.', 'Mijn haar is geknipt.', ['Mijn haar is door de kapster geknipt.']),
      rewrite('kapsalon', 'Dat is de kapsalon. Ik heb er tien jaar gewerkt.', 'Make one sentence with waar.', 'Dat is de kapsalon waar ik tien jaar heb gewerkt.', ['Dat is de kapsalon waar ik tien jaar gewerkt heb.']),
      rewrite('uitgroei', 'De kapster zegt: “Je uitgroei is grijs.”', 'Report it to Lotte with dat: begin with De kapster zegt dat haar.', 'De kapster zegt dat haar uitgroei grijs is.'),
      rewrite('baard', 'Bram heeft geen baard meer. Lotte vond hem niet mooi.', 'Join with omdat: begin with Bram heeft geen baard meer.', 'Bram heeft geen baard meer, omdat Lotte hem niet mooi vond.', ['Bram heeft geen baard meer omdat Lotte hem niet mooi vond.']),
    ], [
      say('föhnen', 'If I had more time, I would blow-dry my hair every day.', 'Als ik meer tijd had, zou ik elke dag mijn haar föhnen.', ['Als ik meer tijd zou hebben, zou ik elke dag mijn haar föhnen.']),
      say('roodharig', 'The red-haired girl who sits next to me is my sister.', 'Het roodharige meisje dat naast mij zit, is mijn zus.', ['Het roodharige meisje dat naast me zit, is mijn zus.']),
      say('vlecht', 'You should make a plait when you do sport.', 'Je zou een vlecht moeten maken als je sport.'),
      say('snor', 'Grandpa, who had a moustache, was a tailor.', 'Opa, die een snor had, was kleermaker.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-huisdieren': [
    [
      rewrite('chip', 'De dierenarts heeft de chip gevonden.', 'Make it passive in the perfect: begin with De chip.', 'De chip is gevonden.', ['De chip is door de dierenarts gevonden.']),
      rewrite('aquarium', 'Dat is het aquarium. De goudvissen zwemmen erin.', 'Make one sentence with waarin.', 'Dat is het aquarium waarin de goudvissen zwemmen.'),
      rewrite('castreren', 'De dierenarts zegt: “Uw kat moet gecastreerd worden.”', 'Report it to Lotte with dat: begin with De dierenarts zegt dat haar.', 'De dierenarts zegt dat haar kat gecastreerd moet worden.', ['De dierenarts zegt dat haar kat moet worden gecastreerd.']),
      rewrite('blaffen', 'Max blaft. Er is iemand aan de deur.', 'Join with omdat: begin with Max blaft.', 'Max blaft, omdat er iemand aan de deur is.', ['Max blaft omdat er iemand aan de deur is.']),
    ], [
      say('kattenbak', 'You should clean the litter tray every day.', 'Je zou de kattenbak elke dag moeten schoonmaken.'),
      say('konijnenhok', 'If we had a rabbit, Bram would make a hutch.', 'Als wij een konijn hadden, zou Bram een konijnenhok maken.', ['Als we een konijn hadden, zou Bram een konijnenhok maken.', 'Als wij een konijn zouden hebben, zou Bram een konijnenhok maken.']),
      say('miauwen', 'The cat that miaows at the door wants to go outside.', 'De kat die bij de deur miauwt, wil naar buiten.'),
      say('aaien', 'Every time I stroke Mimi, she is happy.', 'Telkens als ik Mimi aai, is zij blij.', ['Telkens als ik Mimi aai, is ze blij.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-beweging': [
    [
      rewrite('botsen', 'De auto\'s botsten. Het was glad.', 'Join with omdat: begin with De auto\'s botsten.', 'De auto\'s botsten, omdat het glad was.', ['De auto\'s botsten omdat het glad was.']),
      rewrite('katrol', 'Dat is de katrol. Bram trekt de emmer ermee naar boven.', 'Make one sentence with waarmee.', 'Dat is de katrol waarmee Bram de emmer naar boven trekt.'),
      rewrite('luchtweerstand', 'De leerkracht zegt: “Een veer heeft veel luchtweerstand.”', 'Report it with dat: begin with De leerkracht zegt dat.', 'De leerkracht zegt dat een veer veel luchtweerstand heeft.'),
      rewrite('vertragen', 'Iemand heeft de trein vertraagd.', 'Make it passive in the perfect: begin with De trein.', 'De trein is vertraagd.'),
    ], [
      say('evenwicht', 'You should keep your balance on the bike.', 'Je zou op de fiets je evenwicht moeten houden.', ['Je zou je evenwicht op de fiets moeten houden.']),
      say('versnellen', 'If the car sped up, we would be in Ghent faster.', 'Als de auto versnelde, zouden wij sneller in Gent zijn.', ['Als de auto versnelde, zouden we sneller in Gent zijn.', 'Als de auto zou versnellen, zouden wij sneller in Gent zijn.']),
      say('traagheid', 'The ball that keeps moving because of inertia is heavy.', 'De bal die door de traagheid blijft bewegen, is zwaar.'),
      say('richting', 'Every time the wind changes direction, the boat moves.', 'Telkens als de wind van richting verandert, beweegt de boot.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-elektriciteit': [
    [
      rewrite('aantrekken', 'De magneet heeft de spijkers aangetrokken.', 'Make it passive in the perfect: begin with De spijkers.', 'De spijkers zijn door de magneet aangetrokken.', ['De spijkers zijn aangetrokken.']),
      rewrite('isolator', 'Dat is het rubber. Het werkt als isolator.', 'Make one sentence with dat.', 'Dat is het rubber dat als isolator werkt.'),
      rewrite('noordpool', 'De leerkracht zegt: “De noordpool van de magneet is rood.”', 'Report it with dat: begin with De leerkracht zegt dat.', 'De leerkracht zegt dat de noordpool van de magneet rood is.'),
      rewrite('lading', 'De ballon heeft een lading. Hij blijft aan de muur hangen.', 'Join with omdat: begin with De ballon blijft.', 'De ballon blijft aan de muur hangen, omdat hij een lading heeft.', ['De ballon blijft aan de muur hangen omdat hij een lading heeft.']),
    ], [
      say('geleiden', 'You should know that water conducts electricity.', 'Je zou moeten weten dat water stroom geleidt.'),
      say('weerstand', 'If the resistance were smaller, more current would go through the wire.', 'Als de weerstand kleiner was, zou er meer stroom door de draad gaan.', ['Als de weerstand kleiner zou zijn, zou er meer stroom door de draad gaan.']),
      say('statisch', 'The balloon that sticks to the wall has static electricity.', 'De ballon die aan de muur plakt, heeft statische elektriciteit.'),
      say('afstoten', 'Every time Noor brings the two north poles together, they repel each other.', 'Telkens als Noor de twee noordpolen bij elkaar brengt, stoten zij elkaar af.', ['Telkens als Noor de twee noordpolen bij elkaar brengt, stoten ze elkaar af.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-golven': [
    [
      rewrite('weerkaatsen', 'De muur heeft het geluid weerkaatst.', 'Make it passive in the perfect: begin with Het geluid.', 'Het geluid is door de muur weerkaatst.', ['Het geluid is weerkaatst.']),
      rewrite('prisma', 'Dat is het prisma. Het licht gaat erdoor.', 'Make one sentence with waardoor.', 'Dat is het prisma waardoor het licht gaat.'),
      rewrite('toonhoogte', 'De leerkracht zegt: “Een dunne snaar heeft een hogere toonhoogte.”', 'Report it with dat: begin with De leerkracht zegt dat.', 'De leerkracht zegt dat een dunne snaar een hogere toonhoogte heeft.'),
      rewrite('echo', 'Wij hoorden een echo. Wij waren in de bergen.', 'Join with omdat: begin with Wij hoorden een echo.', 'Wij hoorden een echo, omdat wij in de bergen waren.', ['Wij hoorden een echo omdat wij in de bergen waren.', 'We hoorden een echo, omdat we in de bergen waren.']),
    ], [
      say('lichtsnelheid', 'You should know that nothing is faster than the speed of light.', 'Je zou moeten weten dat niets sneller is dan de lichtsnelheid.'),
      say('golflengte', 'If the wavelength were longer, the light would be red.', 'Als de golflengte langer was, zou het licht rood zijn.', ['Als de golflengte langer zou zijn, zou het licht rood zijn.']),
      say('hertz', 'The string that vibrates at 440 hertz is new.', 'De snaar die met 440 hertz trilt, is nieuw.'),
      say('breking', 'Every time light goes through water, it changes direction because of refraction.', 'Telkens als licht door water gaat, verandert het door breking van richting.', ['Telkens als licht door water gaat, verandert het van richting door breking.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-warmte': [
    [
      rewrite('verdampen', 'De zon heeft de plassen verdampt.', 'Make it passive in the perfect: begin with De plassen.', 'De plassen zijn door de zon verdampt.', ['De plassen zijn verdampt.']),
      rewrite('kookpunt', 'Dat is het kookpunt. Water verandert daarbij in stoom.', 'Make one sentence with waarbij.', 'Dat is het kookpunt waarbij water in stoom verandert.'),
      rewrite('kelvin', 'De leerkracht zegt: “Nul kelvin is het koudste.”', 'Report it with dat: begin with De leerkracht zegt dat.', 'De leerkracht zegt dat nul kelvin het koudste is.'),
      rewrite('nulpunt', 'Noor draagt een dikke jas. De thermometer staat onder het nulpunt.', 'Join with omdat: begin with Noor draagt een dikke jas.', 'Noor draagt een dikke jas, omdat de thermometer onder het nulpunt staat.', ['Noor draagt een dikke jas omdat de thermometer onder het nulpunt staat.']),
    ], [
      say('afkoelen', 'You should wait until the soup has cooled down.', 'Je zou moeten wachten tot de soep afgekoeld is.', ['Je zou moeten wachten tot de soep is afgekoeld.']),
      say('uitzetten', 'If the bridge could not expand, it would break.', 'Als de brug niet kon uitzetten, zou hij kapot gaan.', ['Als de brug niet zou kunnen uitzetten, zou hij kapot gaan.']),
      say('vloeibaar', 'The chocolate that has become liquid is in the pan.', 'De chocolade die vloeibaar is geworden, staat in de pan.', ['De chocolade die vloeibaar geworden is, staat in de pan.']),
      say('condenseren', 'Every time warm water vapour comes against the cold window, it condenses.', 'Telkens als warme waterdamp tegen het koude raam komt, condenseert hij.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-meetkunde': [
    [
      rewrite('passer', 'Noor heeft de cirkel met de passer getekend.', 'Make it passive in the perfect: begin with De cirkel.', 'De cirkel is door Noor met de passer getekend.', ['De cirkel is met de passer getekend.', 'De cirkel is getekend.']),
      rewrite('middelpunt', 'Dat is het middelpunt. Je zet de passer erin.', 'Make one sentence with waarin.', 'Dat is het middelpunt waarin je de passer zet.'),
      rewrite('bol', 'De leerkracht zegt: “Een bol heeft geen hoekpunten.”', 'Report it with dat: begin with De leerkracht zegt dat.', 'De leerkracht zegt dat een bol geen hoekpunten heeft.'),
      rewrite('loodrecht', 'De lijnen maken een rechte hoek. Ze staan loodrecht op elkaar.', 'Join with omdat: begin with De lijnen maken een rechte hoek.', 'De lijnen maken een rechte hoek, omdat ze loodrecht op elkaar staan.', ['De lijnen maken een rechte hoek omdat ze loodrecht op elkaar staan.', 'De lijnen maken een rechte hoek, omdat zij loodrecht op elkaar staan.']),
    ], [
      say('kubus', 'You should know that a cube has six squares.', 'Je zou moeten weten dat een kubus zes vierkanten heeft.'),
      say('straal', 'If the radius were bigger, the circle would be bigger.', 'Als de straal groter was, zou de cirkel groter zijn.', ['Als de straal groter zou zijn, zou de cirkel groter zijn.']),
      say('diagonaal', 'The diagonal that Noor draws makes two triangles.', 'De diagonaal die Noor tekent, maakt twee driehoeken.'),
      say('zeshoek', 'Six triangles together make a hexagon.', 'Zes driehoeken samen maken een zeshoek.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-algebra': [
    [
      rewrite('optellen', 'Noor heeft alle getallen opgeteld.', 'Make it passive in the perfect: begin with Alle getallen.', 'Alle getallen zijn door Noor opgeteld.', ['Alle getallen zijn opgeteld.']),
      rewrite('teller', 'Dat is de breuk. De teller ervan is drie.', 'Make one sentence with waarvan.', 'Dat is de breuk waarvan de teller drie is.'),
      rewrite('vierkantswortel', 'De leerkracht zegt: “De vierkantswortel van negen is drie.”', 'Report it with dat: begin with De leerkracht zegt dat.', 'De leerkracht zegt dat de vierkantswortel van negen drie is.'),
      rewrite('afronden', 'Bram rondt het getal af. Het is te lang.', 'Join with omdat: begin with Bram rondt het getal af.', 'Bram rondt het getal af, omdat het te lang is.', ['Bram rondt het getal af omdat het te lang is.']),
    ], [
      say('haakje', 'You should calculate what is between the brackets first.', 'Je zou eerst moeten berekenen wat tussen de haakjes staat.'),
      say('macht', 'If you calculated two to the fourth power, you would get sixteen.', 'Als je twee tot de vierde macht berekende, zou je zestien krijgen.', ['Als je twee tot de vierde macht zou berekenen, zou je zestien krijgen.']),
      say('variabele', 'The variable that is in the formula is a letter.', 'De variabele die in de formule staat, is een letter.'),
      say('priemgetal', 'Every time Noor finds a prime number, she writes it on the board.', 'Telkens als Noor een priemgetal vindt, schrijft zij het op het bord.', ['Telkens als Noor een priemgetal vindt, schrijft ze het op het bord.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-kansen': [
    [
      rewrite('voorspellen', 'De weerman heeft de regen voorspeld.', 'Make it passive in the perfect: begin with De regen.', 'De regen is door de weerman voorspeld.', ['De regen is voorspeld.']),
      rewrite('rij', 'Dat is de rij. Wij stonden erin.', 'Make one sentence with waarin.', 'Dat is de rij waarin wij stonden.'),
      rewrite('oneindig', 'De leerkracht zegt: “Het heelal is misschien oneindig.”', 'Report it with dat: begin with De leerkracht zegt dat.', 'De leerkracht zegt dat het heelal misschien oneindig is.'),
      rewrite('afwijking', 'De meting is goed. De afwijking is klein.', 'Join with omdat: begin with De meting is goed.', 'De meting is goed, omdat de afwijking klein is.', ['De meting is goed omdat de afwijking klein is.']),
    ], [
      say('schatten', 'You should estimate how many people are in the room.', 'Je zou moeten schatten hoeveel mensen er in de kamer zijn.'),
      say('waarschijnlijkheid', 'If the probability were bigger, Noor would win more.', 'Als de waarschijnlijkheid groter was, zou Noor meer winnen.', ['Als de waarschijnlijkheid groter zou zijn, zou Noor meer winnen.']),
      say('kolom', 'The column that is on the left has the names.', 'De kolom die links staat, heeft de namen.'),
      say('maximum', 'As soon as you know the maximum, you can calculate the difference.', 'Zodra je het maximum kent, kan je het verschil berekenen.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-lesgeven': [
    [
      rewrite('toepassen', 'Tom heeft de formule toegepast.', 'Make it passive in the perfect: begin with De formule.', 'De formule is door Tom toegepast.', ['De formule is toegepast.']),
      rewrite('niveau', 'Dat is het niveau. Tom werkt erop.', 'Make one sentence with waarop.', 'Dat is het niveau waarop Tom werkt.'),
      rewrite('tarief', 'Lotte zegt: “Mijn tarief is twintig euro.”', 'Report it with dat: begin with Lotte zegt dat haar.', 'Lotte zegt dat haar tarief twintig euro is.'),
      rewrite('inzicht', 'Tom snapt de som. Hij heeft veel inzicht.', 'Join with omdat: begin with Tom snapt de som.', 'Tom snapt de som, omdat hij veel inzicht heeft.', ['Tom snapt de som omdat hij veel inzicht heeft.']),
    ], [
      say('lesgeven', 'You should teach slowly.', 'Je zou langzaam moeten lesgeven.'),
      say('uurloon', 'If her hourly wage were higher, Lotte would give more lessons.', 'Als haar uurloon hoger was, zou Lotte meer lessen geven.', ['Als haar uurloon hoger zou zijn, zou Lotte meer lessen geven.']),
      say('moeilijkheid', 'The difficulty Tom talks about is big.', 'De moeilijkheid waarover Tom praat, is groot.'),
      say('verbetering', 'Every time Lotte sees an improvement, she tells Tom.', 'Telkens als Lotte een verbetering ziet, zegt zij het tegen Tom.', ['Telkens als Lotte een verbetering ziet, zegt ze het tegen Tom.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-atoom': [
    [
      rewrite('splitsen', 'De reactor heeft de kern gesplitst.', 'Make it passive in the perfect: begin with De kern.', 'De kern is door de reactor gesplitst.', ['De kern is gesplitst.']),
      rewrite('reactor', 'Dat is de reactor. Het uraan zit erin.', 'Make one sentence with waarin.', 'Dat is de reactor waarin het uraan zit.'),
      rewrite('isotoop', 'De leerkracht zegt: “Deze isotoop is radioactief.”', 'Report it with dat: begin with De leerkracht zegt dat.', 'De leerkracht zegt dat deze isotoop radioactief is.'),
      rewrite('verval', 'De kern geeft straling. Er is verval.', 'Join with omdat: begin with De kern geeft straling.', 'De kern geeft straling, omdat er verval is.', ['De kern geeft straling omdat er verval is.']),
    ], [
      say('materie', 'You should know that all matter is made of atoms.', 'Je zou moeten weten dat alle materie van atomen gemaakt is.', ['Je zou moeten weten dat alle materie van atomen is gemaakt.']),
      say('kernfusie', 'If we could use nuclear fusion, we would have a lot of electricity.', 'Als wij kernfusie konden gebruiken, zouden wij veel stroom hebben.', ['Als we kernfusie konden gebruiken, zouden we veel stroom hebben.', 'Als wij kernfusie zouden kunnen gebruiken, zouden wij veel stroom hebben.']),
      say('foton', 'The photon that the lamp gives off moves at the speed of light.', 'Het foton dat de lamp geeft, beweegt met de lichtsnelheid.'),
      say('geigerteller', 'Every time the Geiger counter measures radiation, it makes a sound.', 'Telkens als de geigerteller straling meet, maakt hij geluid.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-techniek': [
    [
      rewrite('monteren', 'De technici hebben de robot gemonteerd.', 'Make it passive in the perfect: begin with De robot.', 'De robot is door de technici gemonteerd.', ['De robot is gemonteerd.']),
      rewrite('schema', 'Dat is het schema. Bram werkt ermee.', 'Make one sentence with waarmee.', 'Dat is het schema waarmee Bram werkt.'),
      rewrite('norm', 'De projectleider zegt: “De robot haalt elke norm.”', 'Report it with dat: begin with De projectleider zegt dat.', 'De projectleider zegt dat de robot elke norm haalt.'),
      rewrite('controle', 'De robot stopt. Er is een controle.', 'Join with omdat: begin with De robot stopt.', 'De robot stopt, omdat er een controle is.', ['De robot stopt omdat er een controle is.']),
    ], [
      say('sensor', 'You should calibrate the sensor every month.', 'Je zou de sensor elke maand moeten kalibreren.'),
      say('patent', 'If we had a patent, nobody could copy our robot.', 'Als wij een patent hadden, zou niemand onze robot kunnen kopiëren.', ['Als we een patent hadden, zou niemand onze robot kunnen kopiëren.', 'Als wij een patent zouden hebben, zou niemand onze robot kunnen kopiëren.']),
      say('afmeting', 'The dimension that is on the diagram is wrong.', 'De afmeting die op het schema staat, is niet juist.'),
      say('productie', 'As soon as the inspection is finished, production starts.', 'Zodra de controle klaar is, begint de productie.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-loon': [
    [
      rewrite('aanslag', 'Iemand heeft de aanslag betaald.', 'Make it passive in the perfect: begin with De aanslag.', 'De aanslag is betaald.'),
      rewrite('arbeidsovereenkomst', 'Dat is de arbeidsovereenkomst. De opzegtermijn staat erin.', 'Make one sentence with waarin.', 'Dat is de arbeidsovereenkomst waarin de opzegtermijn staat.'),
      rewrite('maaltijdcheques', 'Bram zegt: “Ik krijg maaltijdcheques.”', 'Report it with dat: begin with Bram zegt dat hij.', 'Bram zegt dat hij maaltijdcheques krijgt.'),
      rewrite('inkomen', 'Lotte spaart veel. Haar inkomen is goed.', 'Join with omdat: begin with Lotte spaart veel.', 'Lotte spaart veel, omdat haar inkomen goed is.', ['Lotte spaart veel omdat haar inkomen goed is.']),
    ], [
      say('btw', 'You should calculate the VAT.', 'Je zou de btw moeten berekenen.'),
      say('bedrijfswagen', 'If Bram didn\'t have a company car, he would cycle more.', 'Als Bram geen bedrijfswagen had, zou hij meer fietsen.', ['Als Bram geen bedrijfswagen zou hebben, zou hij meer fietsen.']),
      say('toelage', 'The allowance that students get is small.', 'De toelage die studenten krijgen, is klein.'),
      say('vakantiegeld', 'As soon as the holiday pay arrives, we book a trip.', 'Zodra het vakantiegeld er is, boeken wij een reis.', ['Zodra het vakantiegeld er is, boeken we een reis.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-buren': [
    [
      rewrite('bemiddelen', 'De wijkagent heeft bemiddeld. De ruzie is over.', 'Join with omdat: begin with De ruzie is over.', 'De ruzie is over, omdat de wijkagent heeft bemiddeld.', ['De ruzie is over omdat de wijkagent heeft bemiddeld.', 'De ruzie is over, omdat de wijkagent bemiddeld heeft.']),
      rewrite('tuinmuur', 'Dat is de tuinmuur. De buurman zit erachter.', 'Make one sentence with waarachter.', 'Dat is de tuinmuur waarachter de buurman zit.'),
      rewrite('vredesrechter', 'Lotte zegt: “De vredesrechter helpt ons.”', 'Report it with dat: begin with Lotte zegt dat.', 'Lotte zegt dat de vredesrechter ons helpt.'),
      rewrite('geur', 'De buurman maakt een barbecue. De geur is sterk.', 'Join with omdat: begin with De geur is sterk.', 'De geur is sterk, omdat de buurman een barbecue maakt.', ['De geur is sterk omdat de buurman een barbecue maakt.']),
    ], [
      say('storen', 'You should never disturb the neighbours after ten o\'clock.', 'Je zou de buren na tien uur nooit moeten storen.'),
      say('overlast', 'If the dog didn\'t bark, there would be no nuisance.', 'Als de hond niet blafte, zou er geen overlast zijn.', ['Als de hond niet zou blaffen, zou er geen overlast zijn.']),
      say('stilte', 'The silence that comes after the party is beautiful.', 'De stilte die na het feest komt, is mooi.'),
      say('hinder', 'Every time there are roadworks, there is a lot of inconvenience.', 'Telkens als er werken zijn, is er veel hinder.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-analyse': [
    [
      rewrite('afgeleide', 'Noor heeft de afgeleide berekend.', 'Make it passive in the perfect: begin with De afgeleide.', 'De afgeleide is door Noor berekend.', ['De afgeleide is berekend.']),
      rewrite('assenstelsel', 'Dat is het assenstelsel. De grafiek staat erin.', 'Make one sentence with waarin.', 'Dat is het assenstelsel waarin de grafiek staat.'),
      rewrite('logaritme', 'De leerkracht zegt: “De logaritme geeft de macht.”', 'Report it with dat: begin with De leerkracht zegt dat.', 'De leerkracht zegt dat de logaritme de macht geeft.'),
      rewrite('continu', 'Je kan de grafiek in één lijn tekenen. De functie is continu.', 'Join with omdat: begin with Je kan de grafiek in één lijn tekenen.', 'Je kan de grafiek in één lijn tekenen, omdat de functie continu is.', ['Je kan de grafiek in één lijn tekenen omdat de functie continu is.']),
    ], [
      say('richtingscoëfficiënt', 'You should calculate the slope first.', 'Je zou eerst de richtingscoëfficiënt moeten berekenen.'),
      say('limiet', 'If the function had no limit, it would go to infinity.', 'Als de functie geen limiet had, zou zij naar oneindig gaan.', ['Als de functie geen limiet had, zou ze naar oneindig gaan.', 'Als de functie geen limiet zou hebben, zou zij naar oneindig gaan.']),
      say('periode', 'The wave that has a long period is slow.', 'De golf die een lange periode heeft, is langzaam.'),
      say('snijpunt', 'As soon as you find the intersection, the sum is done.', 'Zodra je het snijpunt vindt, is de som klaar.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-programmeren': [
    [
      rewrite('debuggen', 'Bram heeft het programma gedebugd.', 'Make it passive in the perfect: begin with Het programma.', 'Het programma is door Bram gedebugd.', ['Het programma is gedebugd.']),
      rewrite('dataset', 'Dat is de dataset. Het model is ermee getraind.', 'Make one sentence with waarmee.', 'Dat is de dataset waarmee het model getraind is.', ['Dat is de dataset waarmee het model is getraind.']),
      rewrite('invoer', 'De leerkracht zegt: “De invoer is niet juist.”', 'Report it with dat: begin with De leerkracht zegt dat.', 'De leerkracht zegt dat de invoer niet juist is.'),
      rewrite('versleuteling', 'De hacker kan niets lezen. Er is versleuteling.', 'Join with omdat: begin with De hacker kan niets lezen.', 'De hacker kan niets lezen, omdat er versleuteling is.', ['De hacker kan niets lezen omdat er versleuteling is.']),
    ], [
      say('compileren', 'You should compile the code before you start the robot.', 'Je zou de code moeten compileren, voordat je de robot start.', ['Je zou de code moeten compileren voordat je de robot start.']),
      say('chatbot', 'If the chatbot were better, the clients would be happier.', 'Als de chatbot beter was, zouden de klanten blijer zijn.', ['Als de chatbot beter zou zijn, zouden de klanten blijer zijn.']),
      say('interface', 'The interface that Lotte made is simple.', 'De interface die Lotte maakte, is eenvoudig.'),
      say('transistor', 'Every time a transistor changes, a bit changes.', 'Telkens als een transistor verandert, verandert een bit.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-chemie': [
    [
      rewrite('destilleren', 'De leerkracht heeft het water gedestilleerd.', 'Make it passive in the perfect: begin with Het water.', 'Het water is door de leerkracht gedestilleerd.', ['Het water is gedestilleerd.']),
      rewrite('labo', 'Dat is het labo. Noor werkt erin.', 'Make one sentence with waarin.', 'Dat is het labo waarin Noor werkt.'),
      rewrite('katalysator', 'De leerkracht zegt: “Een katalysator maakt het sneller.”', 'Report it with dat: begin with De leerkracht zegt dat.', 'De leerkracht zegt dat een katalysator het sneller maakt.'),
      rewrite('neerslag', 'Er valt een neerslag. De twee vloeistoffen zijn gemengd.', 'Join with omdat: begin with Er valt een neerslag.', 'Er valt een neerslag, omdat de twee vloeistoffen gemengd zijn.', ['Er valt een neerslag omdat de twee vloeistoffen gemengd zijn.', 'Er valt een neerslag, omdat de twee vloeistoffen zijn gemengd.']),
    ], [
      say('pipet', 'You should use a pipette.', 'Je zou een pipet moeten gebruiken.'),
      say('verbranding', 'If there were no oxygen, there would be no combustion.', 'Als er geen zuurstof was, zou er geen verbranding zijn.', ['Als er geen zuurstof zou zijn, zou er geen verbranding zijn.']),
      say('kristal', 'The crystal that Noor found is very beautiful.', 'Het kristal dat Noor vond, is heel mooi.'),
      say('oxidatie', 'Every time iron gets wet, oxidation starts.', 'Telkens als ijzer nat wordt, begint de oxidatie.', ['Telkens als ijzer nat wordt, begint er een oxidatie.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-vereniging': [
    [
      rewrite('inzameling', 'Iemand heeft de inzameling georganiseerd.', 'Make it passive in the perfect: begin with De inzameling.', 'De inzameling is georganiseerd.'),
      rewrite('buurthuis', 'Dat is het buurthuis. Lotte werkt erin.', 'Make one sentence with waarin.', 'Dat is het buurthuis waarin Lotte werkt.'),
      rewrite('voorzitter', 'Bram zegt: “De voorzitter stopt.”', 'Report it with dat: begin with Bram zegt dat.', 'Bram zegt dat de voorzitter stopt.'),
      rewrite('tombola', 'Bram is blij. Hij wint de tombola.', 'Join with omdat: begin with Bram is blij.', 'Bram is blij, omdat hij de tombola wint.', ['Bram is blij omdat hij de tombola wint.']),
    ], [
      say('lid', 'You should become a member of the club.', 'Je zou lid van de vereniging moeten worden.', ['Je zou lid moeten worden van de vereniging.']),
      say('vrijwilliger', 'If there were more volunteers, we would organise more events.', 'Als er meer vrijwilligers waren, zouden wij meer evenementen organiseren.', ['Als er meer vrijwilligers waren, zouden we meer evenementen organiseren.', 'Als er meer vrijwilligers zouden zijn, zouden wij meer evenementen organiseren.']),
      say('actie', 'The campaign that the school runs is for the hospital.', 'De actie die de school doet, is voor het ziekenhuis.'),
      say('wafelverkoop', 'Every time there is a waffle sale, the neighbours eat waffles.', 'Telkens als er een wafelverkoop is, eten de buren wafels.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-spoed': [
    [
      rewrite('echografie', 'De dokter heeft een echografie gemaakt.', 'Make it passive in the perfect: begin with Een echografie.', 'Een echografie is door de dokter gemaakt.', ['Een echografie is gemaakt.']),
      rewrite('ziekenhuisbed', 'Dat is het ziekenhuisbed. Bram sliep erin.', 'Make one sentence with waarin.', 'Dat is het ziekenhuisbed waarin Bram sliep.'),
      rewrite('narcose', 'De chirurg zegt: “Bram krijgt narcose.”', 'Report it with dat: begin with De chirurg zegt dat.', 'De chirurg zegt dat Bram narcose krijgt.'),
      rewrite('kinesist', 'Bram gaat naar de kinesist. Zijn spier is nog zwak.', 'Join with omdat: begin with Bram gaat naar de kinesist.', 'Bram gaat naar de kinesist, omdat zijn spier nog zwak is.', ['Bram gaat naar de kinesist omdat zijn spier nog zwak is.']),
    ], [
      say('zwachtel', 'You should wear the bandage for a week.', 'Je zou de zwachtel een week moeten dragen.'),
      say('bloedafname', 'If there were no blood test, the doctor wouldn\'t know what is wrong.', 'Als er geen bloedafname was, zou de dokter niet weten wat er is.', ['Als er geen bloedafname zou zijn, zou de dokter niet weten wat er is.']),
      say('spoedafdeling', 'The A&E department where Bram waited was very busy.', 'De spoedafdeling waar Bram wachtte, was heel druk.'),
      say('sportarts', 'As soon as the sports doctor says yes, Bram does sport again.', 'Zodra de sportarts ja zegt, sport Bram weer.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-fabriek': [
    [
      rewrite('automatiseren', 'Het bedrijf heeft de productielijn geautomatiseerd.', 'Make it passive in the perfect: begin with De productielijn.', 'De productielijn is door het bedrijf geautomatiseerd.', ['De productielijn is geautomatiseerd.']),
      rewrite('magazijn', 'Dat is het magazijn. De pallets staan erin.', 'Make one sentence with waarin.', 'Dat is het magazijn waarin de pallets staan.'),
      rewrite('lasser', 'De projectleider zegt: “De lasser draagt een masker.”', 'Report it with dat: begin with De projectleider zegt dat.', 'De projectleider zegt dat de lasser een masker draagt.'),
      rewrite('oorbescherming', 'Bram draagt oorbescherming. De machines maken veel lawaai.', 'Join with omdat: begin with Bram draagt oorbescherming.', 'Bram draagt oorbescherming, omdat de machines veel lawaai maken.', ['Bram draagt oorbescherming omdat de machines veel lawaai maken.']),
    ], [
      say('veiligheidsschoenen', 'You should always wear safety shoes in the workshop.', 'Je zou in de werkplaats altijd veiligheidsschoenen moeten dragen.', ['Je zou altijd veiligheidsschoenen moeten dragen in de werkplaats.']),
      say('voorraad', 'If the stock were bigger, we could help the clients faster.', 'Als de voorraad groter was, zouden wij de klanten sneller kunnen helpen.', ['Als de voorraad groter was, zouden we de klanten sneller kunnen helpen.', 'Als de voorraad groter zou zijn, zouden wij de klanten sneller kunnen helpen.']),
      say('reparatie', 'The repair that the technician did took an hour.', 'De reparatie die de technicus deed, duurde een uur.'),
      say('heftruck', 'Every time the forklift drives, you have to be careful.', 'Telkens als de heftruck rijdt, moet je voorzichtig zijn.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-spoor': [
    [
      rewrite('vervangbus', 'Het station stuurde een vervangbus.', 'Make it passive in the past: begin with Er werd.', 'Er werd een vervangbus gestuurd.', ['Er werd door het station een vervangbus gestuurd.']),
      rewrite('rijtuig', 'Dat is het rijtuig. Lotte zit erin.', 'Make one sentence with waarin.', 'Dat is het rijtuig waarin Lotte zit.'),
      rewrite('conducteur', 'De conducteur zegt: “De sneltrein is afgeschaft.”', 'Report it with dat: begin with De conducteur zegt dat.', 'De conducteur zegt dat de sneltrein afgeschaft is.', ['De conducteur zegt dat de sneltrein is afgeschaft.']),
      rewrite('drukte', 'Lotte neemt de vroege trein. Ze houdt niet van de drukte.', 'Join with omdat: begin with Lotte neemt de vroege trein.', 'Lotte neemt de vroege trein, omdat ze niet van de drukte houdt.', ['Lotte neemt de vroege trein omdat ze niet van de drukte houdt.']),
    ], [
      say('spitsuur', 'You should leave before rush hour.', 'Je zou voor het spitsuur moeten vertrekken.'),
      say('stiptheid', 'If punctuality were better, Lotte wouldn\'t miss her connection.', 'Als de stiptheid beter was, zou Lotte haar aansluiting niet missen.', ['Als de stiptheid beter zou zijn, zou Lotte haar aansluiting niet missen.']),
      say('locomotief', 'The locomotive that used to run here is now in a museum.', 'De locomotief die hier vroeger reed, staat nu in een museum.', ['De locomotief die vroeger hier reed, staat nu in een museum.']),
      say('slagboom', 'As soon as the barrier goes down, the cars stop.', 'Zodra de slagboom naar beneden gaat, stoppen de auto\'s.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-consument': [
    [
      rewrite('terugbetalen', 'De winkel heeft het geld terugbetaald.', 'Make it passive in the perfect: begin with Het geld.', 'Het geld is door de winkel terugbetaald.', ['Het geld is terugbetaald.']),
      rewrite('winkelkar', 'Dat is de winkelkar. Bram doet er boodschappen mee.', 'Make one sentence with waarmee.', 'Dat is de winkelkar waarmee Bram boodschappen doet.'),
      rewrite('herroepingsrecht', 'De verkoper zegt: “Online heb je een herroepingsrecht.”', 'Report it with dat: begin with De verkoper zegt dat.', 'De verkoper zegt dat je online een herroepingsrecht hebt.'),
      rewrite('vervallen', 'Lotte gooit de melk weg. Ze is vervallen.', 'Join with omdat: begin with Lotte gooit de melk weg.', 'Lotte gooit de melk weg, omdat ze vervallen is.', ['Lotte gooit de melk weg omdat ze vervallen is.']),
    ], [
      say('domiciliëring', 'You should stop the direct debit at the bank.', 'Je zou de domiciliëring bij de bank moeten stoppen.'),
      say('oplichting', 'If Bram had read the reviews, he would have seen that it was a scam.', 'Als Bram de recensies had gelezen, zou hij gezien hebben dat het oplichting was.', ['Als Bram de recensies gelezen had, zou hij gezien hebben dat het oplichting was.', 'Als Bram de recensies had gelezen, had hij gezien dat het oplichting was.']),
      say('leveren', 'The cupboard that was delivered yesterday is damaged.', 'De kast die gisteren geleverd werd, is beschadigd.', ['De kast die gisteren werd geleverd, is beschadigd.']),
      say('stilzwijgend', 'As soon as the year ends, the subscription is renewed automatically.', 'Zodra het jaar eindigt, wordt het abonnement stilzwijgend verlengd.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-vectoren': [
    [
      rewrite('eigenvector', 'De leerling heeft de eigenvectoren gevonden.', 'Make it passive in the perfect: begin with De eigenvectoren.', 'De eigenvectoren zijn door de leerling gevonden.', ['De eigenvectoren zijn gevonden.']),
      rewrite('oorsprong', 'Dat is de oorsprong. De assen snijden elkaar daar.', 'Make one sentence with waar.', 'Dat is de oorsprong waar de assen elkaar snijden.'),
      rewrite('inverse', 'Bram zegt: “Deze matrix heeft geen inverse.”', 'Report it with dat: begin with Bram zegt dat.', 'Bram zegt dat deze matrix geen inverse heeft.'),
      rewrite('rotatie', 'De lengte blijft hetzelfde. Het is een rotatie.', 'Join with omdat: begin with De lengte blijft hetzelfde.', 'De lengte blijft hetzelfde, omdat het een rotatie is.', ['De lengte blijft hetzelfde omdat het een rotatie is.']),
    ], [
      say('projectie', 'You should draw the projection first.', 'Je zou eerst de projectie moeten tekenen.', ['Je zou de projectie eerst moeten tekenen.']),
      say('determinant', 'If the determinant were zero, the matrix would have no inverse.', 'Als de determinant nul was, zou de matrix geen inverse hebben.', ['Als de determinant nul zou zijn, zou de matrix geen inverse hebben.']),
      say('spiegeling', 'The reflection that the pupil drew is correct.', 'De spiegeling die de leerling tekende, is juist.', ['De spiegeling die de leerling getekend heeft, is juist.', 'De spiegeling die de leerling heeft getekend, is juist.']),
      say('lineair', 'As soon as the graph is a straight line, the relationship is linear.', 'Zodra de grafiek een rechte lijn is, is het verband lineair.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-conditie': [
    [
      rewrite('trainingsschema', 'De trainer heeft het trainingsschema gemaakt.', 'Make it passive in the perfect: begin with Het trainingsschema.', 'Het trainingsschema is door de trainer gemaakt.', ['Het trainingsschema is gemaakt.']),
      rewrite('hometrainer', 'Dat is de hometrainer. Lotte fietst erop.', 'Make one sentence with waarop.', 'Dat is de hometrainer waarop Lotte fietst.'),
      rewrite('marathon', 'Lotte zegt: “Ik loop in april een marathon.”', 'Report it with dat: begin with Lotte zegt dat ze.', 'Lotte zegt dat ze in april een marathon loopt.'),
      rewrite('hijgen', 'Bram hijgt. Hij heeft gesprint.', 'Join with omdat: begin with Bram hijgt.', 'Bram hijgt, omdat hij gesprint heeft.', ['Bram hijgt omdat hij gesprint heeft.', 'Bram hijgt, omdat hij heeft gesprint.']),
    ], [
      say('stretchen', 'You should stretch after running.', 'Je zou na het lopen moeten stretchen.'),
      say('conditie', 'If Bram were fitter, he would run the marathon too.', 'Als Bram een betere conditie had, zou hij ook de marathon lopen.', ['Als Bram een betere conditie zou hebben, zou hij ook de marathon lopen.']),
      say('halter', 'The dumbbell that Bram uses is twenty kilos.', 'De halter die Bram gebruikt, is twintig kilo.'),
      say('rustdag', 'After Lotte had run the marathon, she took two rest days.', 'Nadat Lotte de marathon gelopen had, nam ze twee rustdagen.', ['Nadat Lotte de marathon had gelopen, nam ze twee rustdagen.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-licht': [
    [
      rewrite('verblinden', 'De felle lampen hebben de chauffeur verblind.', 'Make it passive in the perfect: begin with De chauffeur.', 'De chauffeur is door de felle lampen verblind.', ['De chauffeur is verblind.', 'De chauffeur is verblind door de felle lampen.']),
      rewrite('vergrootglas', 'Dat is het vergrootglas. Bram zoekt er het brandpunt mee.', 'Make one sentence with waarmee.', 'Dat is het vergrootglas waarmee Bram het brandpunt zoekt.'),
      rewrite('kernschaduw', 'De leraar zegt: “In de kernschaduw komt geen licht.”', 'Report it with dat: begin with De leraar zegt dat.', 'De leraar zegt dat er in de kernschaduw geen licht komt.', ['De leraar zegt dat in de kernschaduw geen licht komt.']),
      rewrite('pupil', 'De pupil wordt kleiner. Het licht is fel.', 'Join with omdat: begin with De pupil wordt kleiner.', 'De pupil wordt kleiner, omdat het licht fel is.', ['De pupil wordt kleiner omdat het licht fel is.']),
    ], [
      say('fel', 'You should never look into the bright sun.', 'Je zou nooit in de felle zon moeten kijken.'),
      say('glasvezel', 'If we had glass fibre, the internet would be faster.', 'Als wij glasvezel hadden, zou het internet sneller zijn.', ['Als we glasvezel hadden, zou het internet sneller zijn.', 'Als wij glasvezel zouden hebben, zou het internet sneller zijn.']),
      say('spiegelbeeld', 'The reflection that Lotte sees in the window is unclear.', 'Het spiegelbeeld dat Lotte in het raam ziet, is wazig.'),
      say('terugkaatsen', 'As soon as the beam hits the mirror, it is reflected.', 'Zodra de lichtbundel op de spiegel valt, wordt hij teruggekaatst.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-meten': [
    [
      rewrite('ijken', 'De leraar heeft de weegschaal geijkt.', 'Make it passive in the perfect: begin with De weegschaal.', 'De weegschaal is door de leraar geijkt.', ['De weegschaal is geijkt.']),
      rewrite('schuifmaat', 'Dat is de schuifmaat. Bram meet er de munt mee.', 'Make one sentence with waarmee.', 'Dat is de schuifmaat waarmee Bram de munt meet.'),
      rewrite('eenheid', 'De leraar zegt: “Zonder eenheid is het antwoord niet juist.”', 'Report it with dat: begin with De leraar zegt dat.', 'De leraar zegt dat het antwoord zonder eenheid niet juist is.'),
      rewrite('meetfout', 'Lotte meet drie keer. Elke meting heeft een meetfout.', 'Join with omdat: begin with Lotte meet drie keer.', 'Lotte meet drie keer, omdat elke meting een meetfout heeft.', ['Lotte meet drie keer omdat elke meting een meetfout heeft.']),
    ], [
      say('aflezen', 'You should not read off the measuring cylinder from above.', 'Je zou de maatcilinder niet van boven moeten aflezen.'),
      say('nauwkeurigheid', 'If the ruler had a smaller scale division, the precision would be higher.', 'Als de liniaal een kleinere schaalverdeling had, zou de nauwkeurigheid groter zijn.', ['Als de liniaal een kleinere schaalverdeling zou hebben, zou de nauwkeurigheid groter zijn.']),
      say('dichtheid', 'The density that Lotte calculated is correct.', 'De dichtheid die Lotte berekende, is juist.', ['De dichtheid die Lotte berekend heeft, is juist.', 'De dichtheid die Lotte heeft berekend, is juist.']),
      say('omrekenen', 'Before you calculate the density, you have to convert the units.', 'Voordat je de dichtheid berekent, moet je de eenheden omrekenen.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-onderneming': [
    [
      rewrite('voorstel', 'Iedereen heeft het voorstel gelezen.', 'Make it passive in the perfect: begin with Het voorstel.', 'Het voorstel is door iedereen gelezen.', ['Het voorstel is gelezen.']),
      rewrite('doelgroep', 'Dat is de doelgroep. De app is ervoor gemaakt.', 'Make one sentence with waarvoor.', 'Dat is de doelgroep waarvoor de app gemaakt is.', ['Dat is de doelgroep waarvoor de app is gemaakt.']),
      rewrite('boekhouder', 'Lotte zegt: “De boekhouder is heel goed.”', 'Report it with dat: begin with Lotte zegt dat.', 'Lotte zegt dat de boekhouder heel goed is.'),
      rewrite('concurrent', 'Lotte zoekt nieuwe klanten. De concurrent is goedkoper.', 'Join with omdat: begin with Lotte zoekt nieuwe klanten.', 'Lotte zoekt nieuwe klanten, omdat de concurrent goedkoper is.', ['Lotte zoekt nieuwe klanten omdat de concurrent goedkoper is.']),
    ], [
      say('investeren', 'You shouldn\'t invest money that you need.', 'Je zou geen geld moeten investeren dat je nodig hebt.'),
      say('rendabel', 'If the machine were cost-effective, Lotte would buy it.', 'Als de machine rendabel was, zou Lotte haar kopen.', ['Als de machine rendabel zou zijn, zou Lotte haar kopen.', 'Als de machine rendabel was, zou Lotte ze kopen.']),
      say('slogan', 'The slogan that Bram wrote is on every invoice.', 'De slogan die Bram schreef, staat op elke factuur.', ['De slogan die Bram geschreven heeft, staat op elke factuur.', 'De slogan die Bram heeft geschreven, staat op elke factuur.']),
      say('kwartaal', 'As soon as the quarter is over, Lotte pays the VAT.', 'Zodra het kwartaal om is, betaalt Lotte de btw.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-geologie': [
    [
      rewrite('lava', 'De lava heeft drie dorpen verwoest.', 'Make it passive in the perfect: begin with Drie dorpen.', 'Drie dorpen zijn door de lava verwoest.', ['Drie dorpen zijn verwoest.']),
      rewrite('krater', 'Dat is de krater. Er ligt nu een meer in.', 'Make one sentence with waarin.', 'Dat is de krater waarin nu een meer ligt.'),
      rewrite('epicentrum', 'De leraar zegt: “Het epicentrum lag in de zee.”', 'Report it with dat: begin with De leraar zegt dat.', 'De leraar zegt dat het epicentrum in de zee lag.'),
      rewrite('graniet', 'Mensen gebruiken graniet voor trappen. Het is heel hard.', 'Join with omdat: begin with Mensen gebruiken graniet voor trappen.', 'Mensen gebruiken graniet voor trappen, omdat het heel hard is.', ['Mensen gebruiken graniet voor trappen omdat het heel hard is.']),
    ], [
      say('zandsteen', 'You shouldn\'t clean a sandstone wall with a hard brush.', 'Je zou een muur van zandsteen niet met een harde borstel moeten poetsen.'),
      say('uitbarsten', 'If the volcano erupted, the people would have to leave.', 'Als de vulkaan uitbarstte, zouden de mensen moeten vertrekken.', ['Als de vulkaan zou uitbarsten, zouden de mensen moeten vertrekken.']),
      say('sediment', 'The sediment that the river carries to the sea becomes sandstone.', 'Het sediment dat de rivier naar zee brengt, wordt zandsteen.'),
      say('ijstijd', 'As soon as the ice age was over, the ice melted.', 'Zodra de ijstijd gedaan was, smolt het ijs.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-weerkunde': [
    [
      rewrite('voorspelling', 'Lotte heeft de voorspelling gemaakt.', 'Make it passive in the perfect: begin with De voorspelling.', 'De voorspelling is door Lotte gemaakt.', ['De voorspelling is gemaakt.']),
      rewrite('neerslagradar', 'Dat is de neerslagradar. Bram kijkt er elke dag naar.', 'Make one sentence with waarnaar.', 'Dat is de neerslagradar waarnaar Bram elke dag kijkt.'),
      rewrite('westenwind', 'De weerman zegt: “De westenwind brengt regen.”', 'Report it with dat: begin with De weerman zegt dat.', 'De weerman zegt dat de westenwind regen brengt.'),
      rewrite('zichtbaarheid', 'De auto\'s rijden langzaam. De zichtbaarheid is slecht.', 'Join with omdat: begin with De auto\'s rijden langzaam.', 'De auto\'s rijden langzaam, omdat de zichtbaarheid slecht is.', ['De auto\'s rijden langzaam omdat de zichtbaarheid slecht is.']),
    ], [
      say('barometer', 'If the barometer shows low pressure, you should take an umbrella.', 'Als de barometer een lage druk toont, zou je een paraplu moeten meenemen.'),
      say('hogedrukgebied', 'If a high stayed over us, it would stay dry.', 'Als er een hogedrukgebied boven ons bleef, zou het droog blijven.', ['Als er een hogedrukgebied boven ons zou blijven, zou het droog blijven.']),
      say('stortbui', 'The downpour that fell yesterday flooded the cellar.', 'De stortbui die gisteren viel, zette de kelder onder water.'),
      say('sneeuwval', 'As soon as the snowfall stops, the buses run again.', 'Zodra de sneeuwval stopt, rijden de bussen weer.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-zorg': [
    [
      rewrite('doktersbriefje', 'De dokter heeft het doktersbriefje geschreven.', 'Make it passive in the perfect: begin with Het doktersbriefje.', 'Het doktersbriefje is door de dokter geschreven.', ['Het doktersbriefje is geschreven.']),
      rewrite('wachtapotheek', 'Dat is de wachtapotheek. Lotte kocht er de siroop.', 'Make one sentence with waar.', 'Dat is de wachtapotheek waar Lotte de siroop kocht.'),
      rewrite('generiek', 'De apotheker zegt: “Het generieke geneesmiddel is goedkoper.”', 'Report it with dat: begin with De apotheker zegt dat.', 'De apotheker zegt dat het generieke geneesmiddel goedkoper is.'),
      rewrite('slikken', 'Bram eet niets. Hij kan niet slikken.', 'Join with omdat: begin with Bram eet niets.', 'Bram eet niets, omdat hij niet kan slikken.', ['Bram eet niets omdat hij niet kan slikken.']),
    ], [
      say('kuur', 'You should always take the course to the end.', 'Je zou de kuur altijd tot het einde moeten nemen.'),
      say('hospitalisatieverzekering', 'If Bram had no hospital insurance, the hospital would be very expensive.', 'Als Bram geen hospitalisatieverzekering had, zou het ziekenhuis heel duur zijn.', ['Als Bram geen hospitalisatieverzekering zou hebben, zou het ziekenhuis heel duur zijn.']),
      say('bijsluiter', 'The leaflet that comes with the pills shows the side effects.', 'De bijsluiter die bij de pillen zit, toont de bijwerkingen.', ['In de bijsluiter die bij de pillen zit, staan de bijwerkingen.']),
      say('inenting', 'As soon as autumn begins, grandma gets her jab.', 'Zodra de herfst begint, krijgt oma haar inenting.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-krachten': [
    [
      rewrite('krachtmoment', 'Bram heeft het krachtmoment berekend.', 'Make it passive in the perfect: begin with Het krachtmoment.', 'Het krachtmoment is door Bram berekend.', ['Het krachtmoment is berekend.']),
      rewrite('kogellager', 'Dat is de fiets. Er zitten kogellagers in.', 'Make one sentence with waarin.', 'Dat is de fiets waarin kogellagers zitten.'),
      rewrite('valversnelling', 'De leraar zegt: “Op de maan is de valversnelling kleiner.”', 'Report it with dat: begin with De leraar zegt dat.', 'De leraar zegt dat de valversnelling op de maan kleiner is.'),
      rewrite('rendement', 'Het rendement is kleiner dan één. Er is altijd wrijving.', 'Join with omdat: begin with Het rendement is kleiner dan één.', 'Het rendement is kleiner dan één, omdat er altijd wrijving is.', ['Het rendement is kleiner dan één omdat er altijd wrijving is.']),
    ], [
      say('verwaarlozen', 'You should only neglect friction if it is very small.', 'Je zou de wrijving pas moeten verwaarlozen als ze heel klein is.', ['Je zou de wrijving alleen moeten verwaarlozen als ze heel klein is.', 'Je zou de wrijving enkel moeten verwaarlozen als ze heel klein is.']),
      say('hellend', 'If the inclined plane were higher, you would need more force.', 'Als het hellend vlak hoger was, zou je meer kracht nodig hebben.', ['Als het hellende vlak hoger was, zou je meer kracht nodig hebben.']),
      say('tandwiel', 'The gearwheel that turns fastest is the smallest.', 'Het tandwiel dat het snelst draait, is het kleinste.'),
      say('trillingstijd', 'As soon as the pendulum is longer, the period gets bigger.', 'Zodra de slinger langer is, wordt de trillingstijd groter.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-buitenland': [
    [
      rewrite('rondreis', 'Het reisbureau heeft de rondreis gemaakt.', 'Make it passive in the perfect: begin with De rondreis.', 'De rondreis is door het reisbureau gemaakt.', ['De rondreis is gemaakt.']),
      rewrite('huurauto', 'Dat is de huurauto. Ze rijden ermee door Zwitserland.', 'Make one sentence with waarmee.', 'Dat is de huurauto waarmee ze door Zwitserland rijden.'),
      rewrite('valuta', 'Bram zegt: “Zwitserland heeft een andere valuta.”', 'Report it with dat: begin with Bram zegt dat.', 'Bram zegt dat Zwitserland een andere valuta heeft.'),
      rewrite('omweg', 'Ze maken een omweg. Er is een file.', 'Join with omdat: begin with Ze maken een omweg.', 'Ze maken een omweg, omdat er een file is.', ['Ze maken een omweg omdat er een file is.']),
    ], [
      say('reisverzekering', 'You should take out travel insurance before you leave.', 'Je zou een reisverzekering moeten afsluiten voordat je vertrekt.'),
      say('wisselkoers', 'If the exchange rate were better, the trip would be cheaper.', 'Als de wisselkoers beter was, zou de reis goedkoper zijn.', ['Als de wisselkoers beter zou zijn, zou de reis goedkoper zijn.']),
      say('instapkaart', 'The boarding pass that is on my phone doesn\'t work.', 'De instapkaart die op mijn telefoon staat, werkt niet.'),
      say('douanier', 'As soon as the customs officer has seen the passport, they may go on.', 'Zodra de douanier het paspoort gezien heeft, mogen ze verder.', ['Zodra de douanier het paspoort heeft gezien, mogen ze verder.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-mobiliteit': [
    [
      rewrite('fietsstraat', 'De stad heeft de straat een fietsstraat gemaakt.', 'Make it passive in the perfect: begin with De straat.', 'De straat is door de stad een fietsstraat gemaakt.', ['De straat is een fietsstraat gemaakt.']),
      rewrite('rijschool', 'Dat is de rijschool. Bram neemt er les.', 'Make one sentence with waar.', 'Dat is de rijschool waar Bram les neemt.'),
      rewrite('voorrang', 'De leraar zegt: “Een auto van rechts heeft voorrang.”', 'Report it with dat: begin with De leraar zegt dat.', 'De leraar zegt dat een auto van rechts voorrang heeft.'),
      rewrite('afrit', 'Bram moest verder rijden. Hij had de afrit gemist.', 'Join with omdat: begin with Bram moest verder rijden.', 'Bram moest verder rijden, omdat hij de afrit gemist had.', ['Bram moest verder rijden omdat hij de afrit gemist had.', 'Bram moest verder rijden, omdat hij de afrit had gemist.']),
    ], [
      say('ochtendspits', 'You should leave before the morning rush.', 'Je zou voor de ochtendspits moeten vertrekken.'),
      say('carpoolen', 'If more people carpooled, there would be fewer traffic jams.', 'Als meer mensen zouden carpoolen, zouden er minder files zijn.', ['Als meer mensen carpoolden, zouden er minder files zijn.']),
      say('snelheidscamera', 'The speed camera that stands by the school flashes many cars.', 'De snelheidscamera die aan de school staat, flitst veel auto\'s.'),
      say('rijexamen', 'As soon as Lotte has passed her driving test, she buys a car.', 'Zodra Lotte voor haar rijexamen geslaagd is, koopt ze een auto.', ['Zodra Lotte voor haar rijexamen is geslaagd, koopt ze een auto.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-biologie': [
    [
      rewrite('chromosoom', 'De leerling heeft de chromosomen getekend.', 'Make it passive in the perfect: begin with De chromosomen.', 'De chromosomen zijn door de leerling getekend.', ['De chromosomen zijn getekend.']),
      rewrite('celkern', 'Dat is de celkern. Het DNA zit erin.', 'Make one sentence with waarin.', 'Dat is de celkern waarin het DNA zit.'),
      rewrite('fotosynthese', 'De leraar zegt: “Voor fotosynthese is licht nodig.”', 'Report it with dat: begin with De leraar zegt dat.', 'De leraar zegt dat voor fotosynthese licht nodig is.', ['De leraar zegt dat er voor fotosynthese licht nodig is.']),
      rewrite('aanpassing', 'Je ziet de ijsbeer in de sneeuw bijna niet. Zijn witte kleur is een aanpassing.', 'Join with omdat: begin with Je ziet de ijsbeer in de sneeuw bijna niet.', 'Je ziet de ijsbeer in de sneeuw bijna niet, omdat zijn witte kleur een aanpassing is.', ['Je ziet de ijsbeer in de sneeuw bijna niet omdat zijn witte kleur een aanpassing is.']),
    ], [
      say('membraan', 'You should draw the membrane around the whole cell.', 'Je zou het membraan om de hele cel moeten tekenen.'),
      say('enzym', 'If there were no enzymes, the stomach would work much more slowly.', 'Als er geen enzymen waren, zou de maag veel langzamer werken.', ['Als er geen enzymen zouden zijn, zou de maag veel langzamer werken.']),
      say('parasiet', 'The parasite that sits on the dog is a flea.', 'De parasiet die op de hond zit, is een vlo.'),
      say('celdeling', 'As soon as the cell has divided, there are two cells.', 'Zodra de celdeling klaar is, zijn er twee cellen.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-logica': [
    [
      rewrite('axioma', 'Euclides heeft de axioma\'s beschreven.', 'Make it passive in the perfect: begin with De axioma\'s.', 'De axioma\'s zijn door Euclides beschreven.', ['De axioma\'s zijn beschreven.']),
      rewrite('domein', 'Dat is het domein. Je mag die getallen erin invullen.', 'Make one sentence with waarin.', 'Dat is het domein waarin je die getallen mag invullen.'),
      rewrite('implicatie', 'De leraar zegt: “Een implicatie werkt in één richting.”', 'Report it with dat: begin with De leraar zegt dat.', 'De leraar zegt dat een implicatie in één richting werkt.'),
      rewrite('unie', 'De unie is groot. Alle getallen uit de twee verzamelingen zitten erin.', 'Join with omdat: begin with De unie is groot.', 'De unie is groot, omdat alle getallen uit de twee verzamelingen erin zitten.', ['De unie is groot omdat alle getallen uit de twee verzamelingen erin zitten.']),
    ], [
      say('afleiden', 'You should derive the second formula from the first.', 'Je zou de tweede formule uit de eerste moeten afleiden.'),
      say('aanname', 'If the assumption were correct, there would be no contradiction.', 'Als de aanname juist was, zou er geen tegenspraak zijn.', ['Als de aanname juist zou zijn, zou er geen tegenspraak zijn.']),
      say('deelverzameling', 'The set that lies inside the other is a subset.', 'De verzameling die in de andere zit, is een deelverzameling.'),
      say('ongelijkheid', 'As soon as you multiply by a negative number, the sign of the inequality flips.', 'Zodra je met een negatief getal vermenigvuldigt, draait het teken van de ongelijkheid om.', ['Zodra je vermenigvuldigt met een negatief getal, draait het teken van de ongelijkheid om.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-vloeistoffen': [
    [
      rewrite('onderzeeër', 'De fabriek heeft de onderzeeër gebouwd.', 'Make it passive in the perfect: begin with De onderzeeër.', 'De onderzeeër is door de fabriek gebouwd.', ['De onderzeeër is gebouwd.']),
      rewrite('buis', 'Dat is de buis. Het gas gaat erdoor.', 'Make one sentence with waardoor.', 'Dat is de buis waardoor het gas gaat.'),
      rewrite('oppervlaktespanning', 'De leraar zegt: “Zeep maakt de oppervlaktespanning kleiner.”', 'Report it with dat: begin with De leraar zegt dat.', 'De leraar zegt dat zeep de oppervlaktespanning kleiner maakt.'),
      rewrite('stroming', 'Je mag hier niet zwemmen. De stroming is te sterk.', 'Join with omdat: begin with Je mag hier niet zwemmen.', 'Je mag hier niet zwemmen, omdat de stroming te sterk is.', ['Je mag hier niet zwemmen omdat de stroming te sterk is.']),
    ], [
      say('pomp', 'You should start the pump before it rains.', 'Je zou de pomp moeten starten voordat het regent.'),
      say('vacuüm', 'If there were a vacuum in the bottle, you would hear nothing.', 'Als er een vacuüm in de fles was, zou je niets horen.', ['Als er een vacuüm in de fles zou zijn, zou je niets horen.']),
      say('zuiger', 'The piston that moves in the cylinder is made of steel.', 'De zuiger die in de cilinder beweegt, is van staal.'),
      say('waterdruk', 'As soon as you go further under water, the water pressure becomes greater.', 'Zodra je verder onder water gaat, wordt de waterdruk groter.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-ethiek': [
    [
      rewrite('leugen', 'Iedereen heeft de leugen gehoord.', 'Make it passive in the perfect: begin with De leugen.', 'De leugen is door iedereen gehoord.', ['De leugen is gehoord.']),
      rewrite('principe', 'Dat is het principe. Hij gelooft erin.', 'Make one sentence with waarin.', 'Dat is het principe waarin hij gelooft.'),
      rewrite('integriteit', 'De burgemeester zegt: “Integriteit is het belangrijkste.”', 'Report it with dat: begin with De burgemeester zegt dat.', 'De burgemeester zegt dat integriteit het belangrijkste is.'),
      rewrite('egoïstisch', 'Niemand wil met hem werken. Hij is egoïstisch.', 'Join with omdat: begin with Niemand wil met hem werken.', 'Niemand wil met hem werken, omdat hij egoïstisch is.', ['Niemand wil met hem werken omdat hij egoïstisch is.']),
    ], [
      say('empathie', 'You should show more empathy.', 'Je zou meer empathie moeten tonen.'),
      say('onrecht', 'If there were no injustice, we would not need judges.', 'Als er geen onrecht was, zouden we geen rechters nodig hebben.', ['Als er geen onrecht zou zijn, zouden we geen rechters nodig hebben.']),
      say('verraad', 'The friend who is guilty of the betrayal asks for forgiveness.', 'De vriend die schuldig is aan het verraad, vraagt om vergeving.'),
      say('menselijkheid', 'As soon as the war stopped, humanity returned.', 'Zodra de oorlog stopte, kwam de menselijkheid terug.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-elektronica': [
    [
      rewrite('printplaat', 'De fabriek heeft de printplaat gemaakt.', 'Make it passive in the perfect: begin with De printplaat.', 'De printplaat is door de fabriek gemaakt.', ['De printplaat is gemaakt.']),
      rewrite('spanningsbron', 'Dat is de spanningsbron. De draden hangen eraan.', 'Make one sentence with waaraan.', 'Dat is de spanningsbron waaraan de draden hangen.'),
      rewrite('aarding', 'De elektricien zegt: “De aarding is goed.”', 'Report it with dat: begin with De elektricien zegt dat.', 'De elektricien zegt dat de aarding goed is.'),
      rewrite('versterker', 'We horen niets. De versterker staat uit.', 'Join with omdat: begin with We horen niets.', 'We horen niets, omdat de versterker uit staat.', ['We horen niets omdat de versterker uit staat.']),
    ], [
      say('soldeerbout', 'You should always put the soldering iron back.', 'Je zou de soldeerbout altijd terug moeten leggen.'),
      say('condensator', 'If the capacitor were full, the lamp would light up.', 'Als de condensator vol was, zou het lampje branden.', ['Als de condensator vol zou zijn, zou het lampje branden.']),
      say('oscilloscoop', 'The oscilloscope that is on the table is new.', 'De oscilloscoop die op de tafel staat, is nieuw.'),
      say('parallel', 'As soon as the lamps are in parallel, each lamp gets the same voltage.', 'Zodra de lampen parallel staan, krijgt elke lamp dezelfde spanning.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-gebaren': [
    [
      rewrite('gebaar', 'Iedereen heeft het gebaar gezien.', 'Make it passive in the perfect: begin with Het gebaar.', 'Het gebaar is door iedereen gezien.', ['Het gebaar is gezien.']),
      rewrite('kraken', 'Dat is de vloer. Iedereen loopt erover.', 'Make one sentence with waarover.', 'Dat is de vloer waarover iedereen loopt.'),
      rewrite('stamelen', 'De leraar zegt: “Hij stamelt van de stress.”', 'Report it with dat: begin with De leraar zegt dat.', 'De leraar zegt dat hij van de stress stamelt.'),
      rewrite('snikken', 'Het kind snikt. Het is zijn bal kwijt.', 'Join with omdat: begin with Het kind snikt.', 'Het kind snikt, omdat het zijn bal kwijt is.', ['Het kind snikt omdat het zijn bal kwijt is.']),
    ], [
      say('tikken', 'You should not tap your fingers on the table.', 'Je zou niet met je vingers op de tafel moeten tikken.'),
      say('zwaaien', 'If you saw her, would you wave?', 'Als je haar zag, zou je dan zwaaien?', ['Als je haar zou zien, zou je dan zwaaien?']),
      say('sissen', 'The meat that sizzles in the pan is almost ready.', 'Het vlees dat in de pan sist, is bijna klaar.'),
      say('gillen', 'As soon as she saw the mouse, she screamed.', 'Zodra ze de muis zag, gilde ze.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-reeksen': [
    [
      rewrite('permutatie', 'De leerling heeft alle permutaties geschreven.', 'Make it passive in the perfect: begin with Alle permutaties.', 'Alle permutaties zijn door de leerling geschreven.', ['Alle permutaties zijn geschreven.']),
      rewrite('eenheidscirkel', 'Dat is de eenheidscirkel. Het punt ligt erop.', 'Make one sentence with waarop.', 'Dat is de eenheidscirkel waarop het punt ligt.'),
      rewrite('recursief', 'De leraar zegt: “Deze formule is recursief.”', 'Report it with dat: begin with De leraar zegt dat.', 'De leraar zegt dat deze formule recursief is.'),
      rewrite('modulus', 'De modulus is vijf. De afstand tot nul is vijf.', 'Join with omdat: begin with De modulus is vijf.', 'De modulus is vijf, omdat de afstand tot nul vijf is.', ['De modulus is vijf omdat de afstand tot nul vijf is.']),
    ], [
      say('combinatie', 'You should first check whether the order matters.', 'Je zou eerst moeten kijken of de volgorde belangrijk is.'),
      say('groeifactor', 'If the growth factor were smaller than one, the terms would get smaller.', 'Als de groeifactor kleiner dan één was, zouden de termen kleiner worden.', ['Als de groeifactor kleiner dan één zou zijn, zouden de termen kleiner worden.']),
      say('quotiënt', 'The quotient that you calculate is always the same.', 'Het quotiënt dat je berekent, is altijd hetzelfde.'),
      say('imaginair', 'As soon as you take the root of a negative number, you get an imaginary number.', 'Zodra je de wortel van een negatief getal neemt, krijg je een imaginair getal.', ['Zodra je de wortel uit een negatief getal neemt, krijg je een imaginair getal.', 'Zodra je de wortel neemt van een negatief getal, krijg je een imaginair getal.', 'Zodra je de wortel uit een negatief getal trekt, krijg je een imaginair getal.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-koken': [
    [
      rewrite('pureren', 'De kok heeft de soep gepureerd.', 'Make it passive in the perfect: begin with De soep.', 'De soep is door de kok gepureerd.', ['De soep is gepureerd.']),
      rewrite('kruiden', 'Dat is de pot. De kruiden zitten erin.', 'Make one sentence with waarin.', 'Dat is de pot waarin de kruiden zitten.'),
      rewrite('sudderen', 'De kok zegt: “De saus moet een uur sudderen.”', 'Report it with dat: begin with De kok zegt dat.', 'De kok zegt dat de saus een uur moet sudderen.', ['De kok zegt dat de saus een uur sudderen moet.']),
      rewrite('rauw', 'Je mag de kip nog niet eten. Ze is nog rauw.', 'Join with omdat: begin with Je mag de kip nog niet eten.', 'Je mag de kip nog niet eten, omdat ze nog rauw is.', ['Je mag de kip nog niet eten omdat ze nog rauw is.']),
    ], [
      say('afgieten', 'You should drain the pasta first.', 'Je zou eerst de pasta moeten afgieten.', ['Je zou de pasta eerst moeten afgieten.']),
      say('invriezen', 'If you froze the soup, you could eat it next month.', 'Als je de soep invroor, zou je ze volgende maand kunnen eten.', ['Als je de soep zou invriezen, zou je ze volgende maand kunnen eten.']),
      say('pocheren', 'The egg that you poach must be very fresh.', 'Het ei dat je pocheert, moet heel vers zijn.'),
      say('gratineren', 'As soon as the cheese is brown, the gratin is ready.', 'Zodra de kaas bruin is, is het gegratineerde gerecht klaar.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-was': [
    [
      rewrite('wasverzachter', 'Lotte heeft de wasverzachter gekocht.', 'Make it passive in the perfect: begin with De wasverzachter.', 'De wasverzachter is door Lotte gekocht.', ['De wasverzachter is gekocht.']),
      rewrite('waslijn', 'Dat is de waslijn. De lakens hangen eraan.', 'Make one sentence with waaraan.', 'Dat is de waslijn waaraan de lakens hangen.'),
      rewrite('droogkast', 'Mijn moeder zegt: “Wol mag niet in de droogkast.”', 'Report it with dat: begin with Mijn moeder zegt dat.', 'Mijn moeder zegt dat wol niet in de droogkast mag.'),
      rewrite('slijten', 'Ik koop een nieuwe broek. Mijn oude broek is gesleten.', 'Join with omdat: begin with Ik koop een nieuwe broek.', 'Ik koop een nieuwe broek, omdat mijn oude broek gesleten is.', ['Ik koop een nieuwe broek omdat mijn oude broek gesleten is.', 'Ik koop een nieuwe broek, omdat mijn oude broek is gesleten.']),
    ], [
      say('handwas', 'You should wash this jumper by hand.', 'Je zou deze trui met de handwas moeten wassen.'),
      say('kleurecht', 'If the jumper were colourfast, the towels would still be white.', 'Als de trui kleurecht was, zouden de handdoeken nog wit zijn.', ['Als de trui kleurecht zou zijn, zouden de handdoeken nog wit zijn.']),
      say('vlek', 'The stain that is on my shirt is coffee.', 'De vlek die op mijn hemd zit, is koffie.'),
      say('opvouwen', 'As soon as the laundry is dry, I fold it up.', 'Zodra de was droog is, ga ik ze opvouwen.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-materiaal': [
    [
      rewrite('keramiek', 'De kunstenaar heeft het bord van keramiek gemaakt.', 'Make it passive in the perfect: begin with Het bord.', 'Het bord is door de kunstenaar van keramiek gemaakt.', ['Het bord is van keramiek gemaakt.']),
      rewrite('composiet', 'Dat is het composiet. De vleugel is ervan gemaakt.', 'Make one sentence with waarvan.', 'Dat is het composiet waarvan de vleugel gemaakt is.', ['Dat is het composiet waarvan de vleugel is gemaakt.']),
      rewrite('torsie', 'De ingenieur zegt: “De as staat onder torsie.”', 'Report it with dat: begin with De ingenieur zegt dat.', 'De ingenieur zegt dat de as onder torsie staat.'),
      rewrite('doorbuigen', 'Ik leg minder boeken op de plank. Ze gaat doorbuigen.', 'Join with omdat: begin with Ik leg minder boeken op de plank.', 'Ik leg minder boeken op de plank, omdat ze gaat doorbuigen.', ['Ik leg minder boeken op de plank omdat ze gaat doorbuigen.']),
    ], [
      say('brons', 'You should clean the bronze statue carefully.', 'Je zou het beeld van brons voorzichtig moeten schoonmaken.'),
      say('taai', 'If the metal were tough, it would not break so quickly.', 'Als het metaal taai was, zou het niet zo snel breken.', ['Als het metaal taai zou zijn, zou het niet zo snel breken.']),
      say('kunststof', 'The plastic that lies in the sea stays there for a long time.', 'De kunststof die in de zee ligt, blijft daar lang.'),
      say('vervormen', 'As soon as the force is too great, the metal deforms.', 'Zodra de kracht te groot is, vervormt het metaal.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-moestuin': [
    [
      rewrite('composthoop', 'Bram heeft de composthoop gemaakt.', 'Make it passive in the perfect: begin with De composthoop.', 'De composthoop is door Bram gemaakt.', ['De composthoop is gemaakt.']),
      rewrite('potgrond', 'Dat is de zak. De potgrond zit erin.', 'Make one sentence with waarin.', 'Dat is de zak waarin de potgrond zit.'),
      rewrite('bladluis', 'De buurvrouw zegt: “Er zitten bladluizen op de rozen.”', 'Report it with dat: begin with De buurvrouw zegt dat.', 'De buurvrouw zegt dat er bladluizen op de rozen zitten.'),
      rewrite('knop', 'De roos bloeit nog niet. De knoppen zijn nog niet open.', 'Join with omdat: begin with De roos bloeit nog niet.', 'De roos bloeit nog niet, omdat de knoppen nog niet open zijn.', ['De roos bloeit nog niet omdat de knoppen nog niet open zijn.']),
    ], [
      say('spade', 'You should use a spade.', 'Je zou een spade moeten gebruiken.'),
      say('moestuin', 'If we had a vegetable garden, we would eat more vegetables.', 'Als we een moestuin hadden, zouden we meer groenten eten.', ['Als we een moestuin zouden hebben, zouden we meer groenten eten.']),
      say('kweken', 'The herbs that she grows are on the balcony.', 'De kruiden die ze kweekt, staan op het balkon.'),
      say('schoffel', 'As soon as I see weeds, I take the hoe.', 'Zodra ik onkruid zie, neem ik de schoffel.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-trends': [
    [
      rewrite('dieptepunt', 'Iedereen heeft het dieptepunt gezien.', 'Make it passive in the perfect: begin with Het dieptepunt.', 'Het dieptepunt is door iedereen gezien.', ['Het dieptepunt is gezien.']),
      rewrite('verloop', 'Dat is het verloop. De dokter is er blij mee.', 'Make one sentence with waarmee.', 'Dat is het verloop waarmee de dokter blij is.'),
      rewrite('horizontaal', 'De bouwvakker zegt: “De vloer is horizontaal.”', 'Report it with dat: begin with De bouwvakker zegt dat.', 'De bouwvakker zegt dat de vloer horizontaal is.'),
      rewrite('verlaging', 'Meer mensen kopen een auto. Er is een verlaging van de prijs.', 'Join with omdat: begin with Meer mensen kopen een auto.', 'Meer mensen kopen een auto, omdat er een verlaging van de prijs is.', ['Meer mensen kopen een auto omdat er een verlaging van de prijs is.']),
    ], [
      say('schommelen', 'You should not look at one day, because the price fluctuates.', 'Je zou niet naar één dag moeten kijken, omdat de prijs schommelt.', ['Je zou niet moeten kijken naar één dag, omdat de prijs schommelt.']),
      say('halveren', 'If we halved the price, we would sell more.', 'Als we de prijs halveerden, zouden we meer verkopen.', ['Als we de prijs zouden halveren, zouden we meer verkopen.']),
      say('daling', 'The fall that we see in the graph is small.', 'De daling die we in de grafiek zien, is klein.'),
      say('verticaal', 'As soon as the wall is vertical, you may continue.', 'Zodra de muur verticaal staat, mag je verder werken.', ['Zodra de muur verticaal is, mag je verder werken.']),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-toetsen': [
    [
      rewrite('puntentabel', 'De leraar heeft de puntentabel gemaakt.', 'Make it passive in the perfect: begin with De puntentabel.', 'De puntentabel is door de leraar gemaakt.', ['De puntentabel is gemaakt.']),
      rewrite('studiekeuze', 'Dat is de studiekeuze. Ze praat er elke dag over.', 'Make one sentence with waarover.', 'Dat is de studiekeuze waarover ze elke dag praat.'),
      rewrite('slaagpercentage', 'De directeur zegt: “Het slaagpercentage is hoger.”', 'Report it with dat: begin with De directeur zegt dat.', 'De directeur zegt dat het slaagpercentage hoger is.'),
      rewrite('voldoende', 'Ze is blij. Ze heeft een voldoende.', 'Join with omdat: begin with Ze is blij.', 'Ze is blij, omdat ze een voldoende heeft.', ['Ze is blij omdat ze een voldoende heeft.']),
    ], [
      say('instuderen', 'You should not study everything the evening before.', 'Je zou niet alles de avond ervoor moeten instuderen.'),
      say('spieken', 'If you cheated, you would learn nothing.', 'Als je spiekte, zou je niets leren.', ['Als je zou spieken, zou je niets leren.']),
      say('rapportcijfer', 'The report mark that she got is good.', 'Het rapportcijfer dat ze kreeg, is goed.', ['Het rapportcijfer dat ze gekregen heeft, is goed.']),
      say('herkansing', 'As soon as the resit is over, he goes on holiday.', 'Zodra de herkansing gedaan is, gaat hij op vakantie.'),
    ],
  ],
});

Object.assign(finalChallenges, {
  'b2-moderne': [
    [
      rewrite('golffunctie', 'Schrödinger heeft de formule voor de golffunctie gevonden.', 'Make it passive in the perfect: begin with De formule voor de golffunctie.', 'De formule voor de golffunctie is door Schrödinger gevonden.', ['De formule voor de golffunctie is gevonden.']),
      rewrite('ruimtetijd', 'Dat is de ruimtetijd. De golf beweegt erdoor.', 'Make one sentence with waardoor.', 'Dat is de ruimtetijd waardoor de golf beweegt.'),
      rewrite('waarnemer', 'De leraar zegt: “Elke waarnemer meet dezelfde lichtsnelheid.”', 'Report it with dat: begin with De leraar zegt dat.', 'De leraar zegt dat elke waarnemer dezelfde lichtsnelheid meet.'),
      rewrite('antimaterie', 'Je ziet bijna geen antimaterie. Ze wordt meteen licht als ze met materie botst.', 'Join with omdat: begin with Je ziet bijna geen antimaterie.', 'Je ziet bijna geen antimaterie, omdat ze meteen licht wordt als ze met materie botst.', ['Je ziet bijna geen antimaterie omdat ze meteen licht wordt als ze met materie botst.']),
    ], [
      say('interferentie', 'You should send the light through two narrow slits.', 'Je zou het licht door twee smalle gaten moeten sturen.'),
      say('superpositie', 'If you did not measure, the superposition would remain.', 'Als je niet mat, zou de superpositie blijven.', ['Als je niet zou meten, zou de superpositie blijven.']),
      say('verstrengeling', 'The particles that belong together through entanglement are far apart.', 'De deeltjes die door verstrengeling bij elkaar horen, zijn ver uit elkaar.', ['De deeltjes die door verstrengeling bij elkaar horen, zijn ver van elkaar.']),
      say('tunneleffect', 'As soon as the wall is less thick, the tunnel effect becomes stronger.', 'Zodra de muur minder dik is, wordt het tunneleffect groter.'),
    ],
  ],
});

export function buildFinalChallenges(module) {
  const authored = finalChallenges[module.id];
  if (!authored) throw new Error('Missing final challenges: ' + module.id);
  return authored.map((items, index) => ({
    id: `${module.id}-challenge-${index}`,
    part: 'Everything together',
    type: 'drill',
    responseLines: 3,
    title: index === 0 ? 'Change the situation' : 'Put it all together',
    instruction: index === 0
      ? 'Write the complete new sentence. Apply every change in the task: meaning, word order, endings and articles.'
      : 'Write the complete Dutch message, including every detail. Keep the opening time phrase or subject of each English sentence. Pictures show the topic; the prompt gives the facts.',
    grammar: module.reviewGrammar,
    items: items.map(({ word, ...item }) => ({ ...item, image: module.entries.find(entry => entry.word.dutch === word)?.word.image || module.image })),
  }));
}
