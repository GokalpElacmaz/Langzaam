// Everyday words folded into core lesson “vandaag”. See docs/agent-briefs/everyday-author.md.
export default [
  { id: 'straks', english: 'in a while; later today',
    examples: [
      ['Ik kom straks.', 'I’ll come in a while.'],
      ['Straks gaan wij naar de winkel.', 'In a while we’re going to the shop.'],
      ['Bram werkt nu thuis, maar straks gaat hij met Max naar het park.', 'Bram is working at home now, but in a while he’s going to the park with Max.', ['Bram werkt nu thuis, maar hij gaat straks met Max naar het park.']],
    ] },
  { id: 'onderweg', english: 'on the way',
    examples: [
      ['Ik ben onderweg.', 'I’m on my way.'],
      ['Bram is onderweg naar het station.', 'Bram is on his way to the station.'],
      ['Vandaag gaat Lotte met de trein naar Gent en onderweg leest zij een boek.', 'Today Lotte is going to Ghent by train and on the way she reads a book.', ['Vandaag gaat Lotte met de trein naar Gent en zij leest onderweg een boek.']],
    ] },
  { id: 'vanmorgen', english: 'this morning (the usual word)',
    examples: [
      ['Ik werk vanmorgen thuis.', 'I’m working at home this morning.'],
      ['Vanmorgen gaat Lotte naar de winkel.', 'This morning Lotte is going to the shop.'],
      ['Vanmorgen werkt Bram niet: hij gaat met Max naar het park.', 'This morning Bram isn’t working: he’s going to the park with Max.', ['Bram werkt vanmorgen niet: hij gaat met Max naar het park.']],
    ] },
  { id: 'vannacht', english: 'tonight (during the night)',
    examples: [
      ['Vannacht slaapt Max in de keuken.', 'Tonight Max is sleeping in the kitchen.'],
      ['De kat slaapt vannacht op mijn bed.', 'The cat is sleeping on my bed tonight.'],
      ['Ik ben moe, maar vannacht slaap ik thuis in mijn bed.', 'I’m tired, but tonight I’ll sleep at home in my bed.', ['Ik ben moe, maar ik slaap vannacht thuis in mijn bed.']],
    ] },
  { id: 'plaats', article: 'de', english: 'place; seat (a place to sit)', laterForms: { 'twee-katten': ['plaatsen'] },
    examples: [
      ['Het park is een mooie plaats.', 'The park is a beautiful place.'],
      ['Ik heb een plaats in de trein.', 'I have a seat on the train.'],
      ['Vandaag is de trein vol en Bram heeft geen plaats.', 'Today the train is full and Bram has no seat.', ['De trein is vandaag vol en Bram heeft geen plaats.']],
    ] },
  { id: 'moment', article: 'het', english: 'moment', laterForms: { 'twee-katten': ['momenten'] },
    examples: [
      ['Een moment!', 'One moment!'],
      ['Heb jij een moment?', 'Do you have a moment?'],
      ['Op dit moment is Bram in de winkel, maar straks komt hij naar huis.', 'At this moment Bram is in the shop, but in a while he’s coming home.', ['Op dit moment is Bram in de winkel, maar hij komt straks naar huis.']],
    ] },
  { id: 'net', english: 'just (a moment ago)',
    examples: [
      ['Ik ben net thuis.', 'I’ve just got home.'],
      ['Lotte komt net thuis.', 'Lotte is just coming home.'],
      ['Bram is net thuis, maar nu gaat hij met Max naar het park.', 'Bram has just got home, but now he’s going to the park with Max.', ['Bram is net thuis, maar hij gaat nu met Max naar het park.']],
    ] },
  { id: 'zoals', english: 'as; like (zoals altijd: as always)',
    examples: [
      ['Bram is moe, zoals altijd.', 'Bram is tired, as always.'],
      ['Tom werkt in Brussel, zoals Bram.', 'Tom works in Brussels, like Bram.'],
      ['Zoals altijd gaat Bram vandaag met de trein naar Brussel.', 'As always, Bram is going to Brussels by train today.', ['Vandaag gaat Bram zoals altijd met de trein naar Brussel.', 'Bram gaat vandaag zoals altijd met de trein naar Brussel.']],
    ] },
  { id: 'geweldig', english: 'great; fantastic', forms: ['geweldige'],
    examples: [
      ['Dit is geweldig!', 'This is great!'],
      ['Het nieuwe park is geweldig.', 'The new park is great.'],
      ['Morgen gaan wij naar Gent, een geweldige stad.', 'Tomorrow we’re going to Ghent, a great city.', ['Wij gaan morgen naar Gent, een geweldige stad.']],
    ] },
  { id: 'stom', english: 'stupid (of a thing or a mistake)', forms: ['stomme'],
    examples: [
      ['Dit is stom.', 'This is stupid.'],
      ['Mijn stomme fiets is kapot.', 'My stupid bike is broken.'],
      ['Wat stom: ik ben in de winkel, maar mijn portemonnee is thuis.', 'How stupid: I’m in the shop, but my wallet is at home.'],
    ] },
  { id: 'helaas', english: 'unfortunately',
    examples: [
      ['Ik heb helaas geen auto.', 'Unfortunately I have no car.'],
      ['Helaas is het brood oud.', 'Unfortunately the bread is old.'],
      ['Helaas komt Emma morgen niet naar Leuven: zij is ziek.', 'Unfortunately Emma isn’t coming to Leuven tomorrow: she is ill.', ['Emma komt morgen helaas niet naar Leuven: zij is ziek.', 'Morgen komt Emma helaas niet naar Leuven: zij is ziek.', 'Helaas komt Emma niet naar Leuven morgen: zij is ziek.']],
    ] },
  { id: 'tenminste', english: 'at least',
    examples: [
      ['Ik heb tenminste een fiets.', 'At least I have a bike.'],
      ['Het huis is klein, maar het is tenminste schoon.', 'The house is small, but at least it is clean.'],
      ['De trein is vol, maar wij hebben tenminste een plaats.', 'The train is full, but at least we have a seat.'],
    ] },
];
