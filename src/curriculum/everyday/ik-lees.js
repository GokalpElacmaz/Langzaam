// Everyday words folded into core lesson “ik-lees”. See docs/agent-briefs/everyday-author.md.
export default [
  { id: 'oké', english: 'okay',
    examples: [
      ['Oké, ik lees het.', 'Okay, I’ll read it.'],
      ['Het brood is oud, maar het is oké.', 'The bread is old, but it’s okay.'],
      ['Oké, ik drink thee, maar ik eet geen brood.', 'Okay, I’ll drink tea, but I won’t eat bread.'],
    ] },
  { id: 'hé', english: 'hey',
    examples: [
      ['Hé, Bram!', 'Hey, Bram!'],
      ['Hé, waar is mijn telefoon?', 'Hey, where is my phone?'],
      ['Hé Lotte, wat lees jij hier in de tuin?', 'Hey Lotte, what are you reading here in the garden?'],
    ] },
  { id: 'papa', article: 'de', english: 'dad',
    examples: [
      ['Papa is thuis.', 'Dad is at home.'],
      ['Mijn papa kookt graag.', 'My dad likes cooking.'],
      ['Mijn papa drinkt altijd koffie, maar hij eet nooit kaas.', 'My dad always drinks coffee, but he never eats cheese.'],
    ] },
  { id: 'mama', article: 'de', english: 'mum',
    examples: [
      ['Mama slaapt.', 'Mum is asleep.'],
      ['Waar is mama?', 'Where is Mum?'],
      ['Mijn mama leest graag in de tuin en zij drinkt altijd thee.', 'My mum likes reading in the garden and she always drinks tea.'],
    ] },
  { id: 'jongen', article: 'de', english: 'boy', laterForms: { 'twee-katten': ['jongens'] },
    examples: [
      ['De jongen speelt.', 'The boy is playing.'],
      ['De jongen heeft een hond.', 'The boy has a dog.'],
      ['De kleine jongen eet een appel en leest een boek.', 'The little boy is eating an apple and reading a book.', ['De kleine jongen eet een appel en hij leest een boek.']],
    ] },
  { id: 'ding', article: 'het', english: 'thing', laterForms: { 'twee-katten': ['dingen'] },
    examples: [
      ['Wat is dit ding?', 'What is this thing?'],
      ['Het ding is kapot.', 'The thing is broken.'],
      ['Bram heeft een nieuw ding, maar wat is het?', 'Bram has a new thing, but what is it?'],
    ] },
  { id: 'gewoon', english: 'just; simply',
    examples: [
      ['Ik ben gewoon moe.', 'I’m just tired.'],
      ['Het is gewoon water.', 'It’s just water.'],
      ['Bram werkt niet: hij zit gewoon thuis en leest een boek.', 'Bram isn’t working: he’s just sitting at home and reading a book.', ['Bram werkt niet: hij zit gewoon thuis en hij leest een boek.']],
    ] },
  { id: 'erg', english: 'very; terribly',
    examples: [
      ['Ik ben erg moe.', 'I’m very tired.'],
      ['Het huis is erg oud.', 'The house is very old.'],
      ['Lotte is erg blij: zij heeft een nieuwe fiets.', 'Lotte is very happy: she has a new bike.'],
    ] },
  { id: 'gek', english: 'crazy; mad', forms: ['gekke'],
    examples: [
      ['Ben jij gek?', 'Are you crazy?'],
      ['Wat een gek ding!', 'What a crazy thing!'],
      ['Bram heeft een gekke hond: hij slaapt altijd op de tafel.', 'Bram has a crazy dog: he always sleeps on the table.'],
    ] },
  { id: 'prima', english: 'fine; excellent',
    examples: [
      ['De koffie is prima.', 'The coffee is fine.'],
      ['Prima, ik wacht hier.', 'Fine, I’ll wait here.'],
      ['Wij hebben geen koffie, maar thee is ook prima.', 'We have no coffee, but tea is fine too.'],
    ] },
  { id: 'zelf', english: 'myself, yourself, himself … (not someone else)',
    examples: [
      ['Ik schrijf het zelf.', 'I’m writing it myself.'],
      ['Wij koken altijd zelf.', 'We always do the cooking ourselves.'],
      ['De tuin is groot, maar Lotte werkt altijd zelf in de tuin.', 'The garden is big, but Lotte always works in the garden herself.'],
    ] },
  { id: 'plek', article: 'de', english: 'spot; place (informal)', laterForms: { 'twee-katten': ['plekken'] },
    examples: [
      ['Dit is mijn plek.', 'This is my spot.'],
      ['De kat heeft een plek op het bed.', 'The cat has a spot on the bed.'],
      ['Wij hebben een mooie plek in de tuin en wij eten hier graag.', 'We have a beautiful spot in the garden and we like eating here.', ['Wij hebben een mooie plek in de tuin en wij eten graag hier.']],
    ] },
];
