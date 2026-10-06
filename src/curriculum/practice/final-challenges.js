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
      say('wandelen', 'Tomorrow we are not cycling to school, but we are walking to the park.', 'Morgen fietsen wij niet naar school, maar wij wandelen naar het park.'),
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
      say('nat', 'On Monday at eight o’clock Lotte goes to school with a wet coat.', 'Op maandag om acht uur gaat Lotte met een natte jas naar school.'),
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
      say('februari', 'In February my brother works at home, but in March he goes to Brussels.', 'In februari werkt mijn broer thuis, maar in maart gaat hij naar Brussel.'),
      say('minuut', 'Can you wait ten minutes on Tuesday morning? (one person; use op dinsdag in de ochtend)', 'Kan jij op dinsdag in de ochtend tien minuten wachten?'),
      say('juli', 'In July we want to swim every day, but in December we cannot swim outside.', 'In juli willen wij elke dag zwemmen, maar in december kunnen wij niet buiten zwemmen.'),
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
      say('kruispunt', 'Tomorrow we cannot cycle at the crossroads: there is a lot of traffic.', 'Morgen kunnen wij niet op het kruispunt fietsen: er is veel verkeer.'),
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
      say('gebruiken', 'Today you cannot use my bicycle, but you can take the bus. (one person)', 'Vandaag kan jij mijn fiets niet gebruiken, maar jij kan de bus nemen.'),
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
      say('leraar', 'Can our teacher help with the exercise, or must we work at home?', 'Kan onze leraar met de oefening helpen of moeten wij thuis werken?'),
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
      say('vertrek', 'On Monday our departure is at eight o’clock and our arrival is at ten o’clock.', 'Op maandag is ons vertrek om acht uur en onze aankomst is om tien uur.'),
    ],
  ],
  'a1-beschrijven': [
    [
      rewrite('smal', 'De straat is smal.', 'Say we cycle in a narrow street tomorrow. Begin with morgen.', 'Morgen fietsen wij in een smalle straat.'),
      rewrite('zwaar', 'Ik draag een tas.', 'Change ik to jij, describe the bag as heavy, and ask a yes/no question.', 'Draag jij een zware tas?'),
      rewrite('moeilijk', 'De oefening is moeilijk.', 'Make oefening plural and make the sentence negative.', 'De oefeningen zijn niet moeilijk.'),
      rewrite('boos', 'Bram is boos.', 'Begin with vandaag, replace Bram with hij, and make it negative.', 'Vandaag is hij niet boos.'),
    ], [
      say('lang', 'Today we walk in a long, narrow street, but we do not walk fast.', 'Vandaag lopen wij in een lange, smalle straat, maar wij lopen niet snel.'),
      say('bang', 'The small child is afraid, but the big dog is sweet.', 'Het kleine kind is bang, maar de grote hond is lief.'),
      say('druk', 'Can your brother work in a busy office, or does he want to work at home? (use jouw)', 'Kan jouw broer in een druk kantoor werken of wil hij thuis werken?'),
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
      say('kelder', 'Yesterday we saw a flat with a small cellar and a big attic.', 'Gisteren hebben wij een appartement met een kleine kelder en een grote zolder gezien.'),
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
      say('boeket', 'Has your uncle bought a bouquet for the bride, or has he bought a book? (use jouw)', 'Heeft jouw oom een boeket voor de bruid gekocht of heeft hij een boek gekocht?'),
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
      say('knoflook', 'Have you cooked with garlic and onions, or have you made bread? (one person)', 'Heb jij met knoflook en uien gekookt of heb jij brood gemaakt?'),
      say('meloen', 'On Saturday Lotte went to the market, but she bought no melon.', 'Op zaterdag is Lotte naar de markt gegaan, maar zij heeft geen meloen gekocht.'),
      say('champignon', 'Today we must buy mushrooms, but yesterday we already bought broccoli.', 'Vandaag moeten wij champignons kopen, maar gisteren hebben wij al broccoli gekocht.'),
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
      say('fooi', 'If the soup is tasty, I want to give the waiter a tip.', 'Als de soep lekker is, wil ik de ober een fooi geven.'),
      say('bestelling', 'Have you asked for the bill, or must we still wait for our order? (one person)', 'Heb jij de rekening gevraagd of moeten wij nog op onze bestelling wachten?'),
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
      say('bevestiging', 'Yesterday we read the confirmation, but we still have to pay for the overnight stay.', 'Gisteren hebben wij de bevestiging gelezen, maar wij moeten de overnachting nog betalen.'),
      say('tweepersoonskamer', 'We want to reserve a double room because our children are coming too.', 'Wij willen een tweepersoonskamer reserveren omdat onze kinderen ook komen.'),
      say('receptie', 'If the hairdryer does not work, you must go to reception. (one person)', 'Als de haardroger niet werkt, moet jij naar de receptie gaan.'),
      say('identiteitskaart', 'Have you found your identity card in the safe, or must you look in your suitcase? (one person; use jouw)', 'Heb jij jouw identiteitskaart in de kluis gevonden of moet jij in jouw koffer zoeken?'),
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
      say('ketting', 'I think that the necklace is more expensive than the ring, but the earrings are the most beautiful.', 'Ik denk dat de ketting duurder is dan de ring, maar de oorbellen zijn het mooist.'),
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
      say('duin', 'When we were young, we walked in the dunes by the sea every summer.', 'Toen wij jong waren, liepen wij elke zomer in de duinen bij de zee.'),
      say('berg', 'Yesterday we saw a mountain that was bigger than the hills. (use two clauses with en: the mountain was higher)', 'Gisteren hebben wij een berg gezien en de berg was groter dan de heuvels.'),
      say('picknick', 'We wanted to have a picnic by the river, but it rained. (use een picknick maken)', 'Wij wilden een picknick bij de rivier maken, maar het regende.', ['Wij wilden bij de rivier een picknick maken, maar het regende.']),
      say('haven', 'Did you see the big ship in the harbour when you were on holiday? (one person; use the imperfect)', 'Zag jij het grote schip in de haven toen jij op vakantie was?'),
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
      say('schouder', 'Yesterday I called the practice because I had pain in my shoulder.', 'Gisteren heb ik de praktijk gebeld omdat ik pijn in mijn schouder had.'),
      say('recept', 'Have you read the prescription, or must your brother go to the pharmacy? (one person; use jouw)', 'Heb jij het recept gelezen of moet jouw broer naar de apotheek gaan?'),
      say('hoesten', 'If you cough a lot at night, you must make an appointment. (one person; use in de nacht)', 'Als jij in de nacht veel hoest, moet jij een afspraak maken.'),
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
      say('overstap', 'Tomorrow we will have to change trains in Brussels because there is a diversion. (use zullen moeten overstappen)', 'Morgen zullen wij in Brussel moeten overstappen omdat er een omleiding is.'),
      say('kaartautomaat', 'Two days ago I tried to buy a ticket at the ticket machine, but it did not work.', 'Twee dagen geleden heb ik geprobeerd een ticket bij de kaartautomaat te kopen, maar hij werkte niet.', ['Twee dagen geleden heb ik geprobeerd bij de kaartautomaat een ticket te kopen, maar hij werkte niet.']),
      say('buschauffeur', 'The bus driver says that we will arrive at the station in ten minutes.', 'De buschauffeur zegt dat wij over tien minuten bij het station zullen aankomen.'),
      say('controleur', 'Have you given the ticket to the inspector, or is it still in your bag? (one person; use jouw)', 'Heb jij het ticket aan de controleur gegeven of is het nog in jouw tas?'),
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
      say('tandarts', 'I have called the dentist because my sister has pain in her tooth.', 'Ik heb de tandarts gebeld omdat mijn zus pijn in haar tand heeft.'),
      say('werkgever', 'Our employer thinks that the new employee will work more than the painter.', 'Onze werkgever denkt dat de nieuwe werknemer meer zal werken dan de schilder.'),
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
      say('verlegen', 'The shy child has smiled, but she is still afraid to speak. (use verlegen)', 'Het verlegen kind heeft geglimlacht, maar zij is nog bang om te spreken.'),
    ],
  ],
  'a2-koken': [
    [
      rewrite('schillen', 'Jij schilt de appel.', 'Give an instruction without jij and use three apples.', 'Schil drie appels!'),
      rewrite('bakken', 'Bram bakt een pannenkoek.', 'Use the perfect, use six pancakes, and begin with gisteren.', 'Gisteren heeft Bram zes pannenkoeken gebakken.'),
      rewrite('mengen', 'Ik meng het meel en de melk.', 'Change ik to wij, use the perfect, and begin with dan.', 'Dan hebben wij het meel en de melk gemengd.'),
      rewrite('raspen', 'Jij raspt de kaas.', 'Use the perfect, add al, and ask a yes/no question.', 'Heb jij de kaas al geraspt?'),
    ], [
      say('honing', 'Yesterday we made pancakes with honey, but today we want to bake a cake with chocolate.', 'Gisteren hebben wij pannenkoeken met honing gebakken, maar vandaag willen wij een taart met chocolade bakken.'),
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
      say('scheermes', 'Yesterday Bram shaved with his new razor, but he did not wash his face.', 'Gisteren heeft Bram zich met zijn nieuwe scheermes geschoren, maar hij heeft zijn gezicht niet gewassen.'),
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
      say('onkruid', 'Yesterday Lotte worked by the hedge because there were a lot of weeds there.', 'Gisteren heeft Lotte bij de heg gewerkt omdat er veel onkruid was.'),
      say('tak', 'The branches of the tree that stands next to the shed are longer than the branches of the apple tree.', 'De takken van de boom die naast de schuur staat, zijn langer dan de takken van de appelboom.'),
      say('tuinslang', 'Have you watered the roses with the hose, or must I fetch the watering can? (one person)', 'Heb jij de rozen met de tuinslang water gegeven of moet ik de gieter halen?'),
    ],
  ],
  'a2-onweer': [
    [
      rewrite('onweer', 'Er komt onweer. Wij blijven binnen.', 'Make the first clause a condition with als and add zullen in the main clause.', 'Als er onweer komt, zullen wij binnen blijven.'),
      rewrite('weerbericht', 'Morgen is het kouder.', 'Begin with Het weerbericht zegt dat.', 'Het weerbericht zegt dat het morgen kouder is.'),
      rewrite('regenjas', 'Jij koopt jouw regenjas.', 'Use the perfect, add al, and ask a yes/no question.', 'Heb jij jouw regenjas al gekocht?', ['Heb jij je regenjas al gekocht?']),
      rewrite('plas', 'Er is een grote plas in de straat.', 'Use the imperfect and three bigger puddles.', 'Er waren drie grotere plassen in de straat.'),
    ], [
      say('vriezen', 'If it freezes tomorrow, we will stay at home because the road is not good.', 'Als het morgen vriest, zullen wij thuis blijven omdat de weg niet goed is.'),
      say('bliksem', 'Yesterday Lotte saw the lightning, but she was not afraid of the thunder. (use the perfect, then the imperfect)', 'Gisteren heeft Lotte de bliksem gezien, maar zij was niet bang voor de donder.'),
      say('graad', 'The forecast says that tomorrow it will be five degrees colder than today.', 'Het weerbericht zegt dat het morgen vijf graden kouder zal zijn dan vandaag.'),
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
      say('trainer', 'The trainer says that we must practise more because the team from Ghent is faster.', 'De trainer zegt dat wij meer moeten oefenen omdat het team uit Gent sneller is.'),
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
      say('kalkoen', 'At Christmas we eat turkey at my parents’, because my mother cooks very well.', 'Met kerstmis eten wij kalkoen bij mijn ouders, omdat mijn moeder heel goed kookt.'),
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
      say('sleutelbos', 'Bram forgot his keys at the office, so that he could not open the door. (use the perfect, then the imperfect)', 'Bram heeft zijn sleutelbos op kantoor vergeten, zodat hij de deur niet kon openen.'),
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
      say('boete', 'Tom has never had a fine, but now he has to pay fifty euros.', 'Tom heeft nog nooit een boete gekregen, maar nu moet hij vijftig euro betalen.'),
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
      say('jaloezie', 'Jealousy breaks a relationship. You should be proud of your partner.', 'Jaloezie maakt een relatie kapot. Je zou trots op je partner moeten zijn.'),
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
      say('pensioen', 'If my grandfather were retired, he would travel around the world.', 'Als mijn opa met pensioen was, zou hij rond de wereld reizen.'),
    ],
  ],
  'b1-technologie': [
    [
      rewrite('app', 'Dit is de app. Meneer Claes belt met de app naar zijn zus.', 'Make one sentence with waarmee.', 'Dit is de app waarmee meneer Claes naar zijn zus belt.'),
      rewrite('opladen', 'Bram laadt de laptop op. De batterij is bijna leeg.', 'Use the perfect for opladen and join with want, putting the battery in the simple past.', 'Bram heeft de laptop opgeladen, want de batterij was bijna leeg.'),
      rewrite('installeren', 'Heb jij de update al geïnstalleerd?', 'Ask it formally with u, and add nog niet in a negative answer: begin the answer with Nee, ik.', 'Heeft u de update al geïnstalleerd? Nee, ik heb de update nog niet geïnstalleerd.', ['Hebt u de update al geïnstalleerd? Nee, ik heb de update nog niet geïnstalleerd.']),
      rewrite('link', 'Klik op deze link.', 'Make it a warning in the negative with nooit, and add a reason with want: er zit misschien een virus achter.', 'Klik nooit op deze link, want er zit misschien een virus achter.'),
    ], [
      say('gebruikersnaam', 'Mr Claes has forgotten his user name, so Bram makes a new account.', 'Meneer Claes is zijn gebruikersnaam vergeten, dus Bram maakt een nieuw account.'),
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
      say('opwarming', 'Because of the warming the icebergs are getting smaller and the sea level is getting higher.', 'Door de opwarming worden de ijsbergen kleiner en wordt de zeespiegel hoger.'),
      say('kerncentrale', 'Electricity is made in a nuclear power station or with coal.', 'Elektriciteit wordt in een kerncentrale of met steenkool gemaakt.', ['Elektriciteit wordt in een kerncentrale gemaakt of met steenkool.']),
      say('zwerfvuil', 'Don’t leave any litter by the road; take it home!', 'Laat geen zwerfvuil naast de weg liggen, neem het mee naar huis!'),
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
      say('vaccin', 'Grandma gets a flu vaccine every year, but she is afraid of injections.', 'Oma krijgt elk jaar een vaccin tegen griep, maar zij is bang voor spuiten.'),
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
      say('festival', 'After the festival the drum kit was broken and had to be repaired.', 'Na het festival was het drumstel kapot en moest het gerepareerd worden.'),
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
      say('kalf', 'The calves were born in spring and now they no longer drink milk.', 'De kalveren zijn in de lente geboren en nu drinken zij geen melk meer.'),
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
      say('fluohesje', 'When it is dark, Bram always wears a high-visibility vest and a helmet.', 'Als het donker is, draagt Bram altijd een fluohesje en een fietshelm.'),
      say('versnelling', 'The racing bike that Tom gave her has seven gears.', 'De koersfiets die Tom haar gaf, heeft zeven versnellingen.', ['De koersfiets die Tom haar heeft gegeven, heeft zeven versnellingen.']),
      say('fietstocht', 'Before we went on the bike ride, Bram’s bike was repaired.', 'Voordat wij de fietstocht maakten, werd de fiets van Bram gerepareerd.'),
      say('bakfiets', 'In Leuven a lot of cargo bikes are used, because parents take their children to school in them.', 'In Leuven worden veel bakfietsen gebruikt, omdat ouders er hun kinderen mee naar school brengen.'),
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
      say('muurverf', 'We bought five litres of wall paint, but the wall is still wet.', 'Wij hebben vijf liter muurverf gekocht, maar de muur is nog nat.'),
    ],
  ],
  'b1-lichaam': [
    [
      rewrite('longen', 'Tom loopt elke dag. Hij wil sterke longen.', 'Join with om … te: begin with Tom loopt elke dag om.', 'Tom loopt elke dag om sterke longen te krijgen.', ['Tom loopt elke dag om sterke longen te hebben.']),
      rewrite('spier', 'Je moet niet elke dag je spieren gebruiken.', 'Say it with hoeven … te.', 'Je hoeft niet elke dag je spieren te gebruiken.'),
      rewrite('bot', 'Dit bot is lang. Dat bot is niet lang.', 'Join with maar and leave out the repeated words.', 'Dit bot is lang, maar dat niet.'),
      rewrite('vuist', 'Tom maakt een vuist. Hij slaat tegen de zak.', 'Join with om … te and put it in the simple past.', 'Tom maakte een vuist om tegen de zak te slaan.'),
    ], [
      say('zweet', 'After the class Tom’s shirt was wet with sweat, because he had run fast.', 'Na de les was het hemd van Tom nat van het zweet, want hij had snel gelopen.'),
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
      say('loonsverhoging', 'Everything that is more expensive costs us money, so we are asking for a pay rise.', 'Alles wat duurder is, kost ons geld, dus wij vragen een loonsverhoging.'),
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
      say('weiland', 'Before we walk in the meadow, Bram looks where the cows are.', 'Voordat wij in het weiland wandelen, kijkt Bram waar de koeien zijn.'),
      say('oever', 'We had a picnic on the river bank, so that we could see the ducks.', 'Wij hebben een picknick gemaakt aan de oever van de rivier, zodat wij de eenden konden zien.'),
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
      say('speelplaats', 'At break the children play in the playground, and the teacher watches them.', 'In de speeltijd spelen de kinderen op de speelplaats, en de juf kijkt naar hen.'),
    ],
  ],
  'b2-ruimte': [
    [
      rewrite('lancering', 'Zij bouwden de raket in Frankrijk. Wij keken naar de lancering.', 'Make the first sentence passive in the past, and join with en.', 'De raket werd in Frankrijk gebouwd, en wij keken naar de lancering.', ['De raket werd in Frankrijk gebouwd en wij keken naar de lancering.']),
      rewrite('telescoop', 'Dit is de telescoop. Noor heeft de kraters met de telescoop gezien.', 'Make one sentence with waarmee.', 'Dit is de telescoop waarmee Noor de kraters heeft gezien.', ['Dit is de telescoop waarmee Noor de kraters gezien heeft.']),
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
      say('chronisch', 'Diabetes is a chronic illness, but with a good treatment you can live well.', 'Diabetes is een chronische ziekte, maar met een goede behandeling kan je goed leven.'),
      say('erfelijk', 'The illness that his grandfather had is hereditary.', 'De ziekte die zijn opa had, is erfelijk.'),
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
      say('hangmat', 'There is a hammock in the garden, and Bram has been lying in it for two hours. (use er … in)', 'Er hangt een hangmat in de tuin, en Bram heeft er twee uur in gelegen.'),
      say('eettafel', 'The dining table is bigger than the coffee table, and at the dining table there are four chairs.', 'De eettafel is groter dan de salontafel, en aan de eettafel staan vier stoelen.'),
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
      say('gereedschap', 'Put the tools in the cupboard, because Max likes to play with the screwdriver. (one person)', 'Leg het gereedschap in de kast, want Max speelt graag met de schroevendraaier.'),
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
      say('wisselgeld', 'The man in the shop gives her the change, and she puts it in her piggy bank.', 'De man in de winkel geeft haar het wisselgeld, en zij stopt het in haar spaarpot.'),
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
      say('zangeres', 'Bram loves that singer, and he has two tickets for her concert.', 'Bram houdt van die zangeres, en hij heeft twee kaartjes voor haar concert.'),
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
      say('voicemail', 'There is a message on my voicemail from the man who repairs the bike.', 'Er staat een bericht op mijn voicemail van de man die de fiets repareert.'),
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
      say('samenwonen', 'Sofie and Wouter have lived together for two years, and in May they are getting married.', 'Sofie en Wouter wonen al twee jaar samen, en in mei trouwen zij.'),
      say('echtgenoot', 'The man who is giving her the ring is her husband now.', 'De man die haar de ring geeft, is nu haar echtgenoot.'),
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
