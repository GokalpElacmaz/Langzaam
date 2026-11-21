/**
 * English cues for word recall, where the taught gloss alone would fit two course words (town hall: stadhuis or
 * gemeentehuis). The gloss a word was taught with stays as it is; only the prompt that asks the learner to type
 * the word says which one is meant. The cue tells the words apart by meaning, register or region, never by spelling.
 * `tests/recall-cues.test.js` fails when two typed prompts read the same and want different answers.
 *
 * { [wordId]: cue }
 */
export const recallCues = {
  // Same English word, different meaning.
  mei: 'May (the month)', mogen: 'to be allowed to; may',
  zullen: 'will; shall (the verb)', testament: 'will (the legal document)',
  verhuizen: 'to move (house)', bewegen: 'to move (not stand still)',
  solliciteren: 'to apply (for a job)', toepassen: 'to apply (a rule, a method)',
  plein: 'square (in a town)', vierkant: 'square (the shape)',
  nummer: 'number (of a phone, a house, a bus)', getal: 'number (in maths)',
  tweede: 'second (after the first)', seconde: 'second (unit of time)',
  patiënt: 'patient (a sick person)', geduldig: 'patient (able to wait)',
  herinnering: 'memory (something you remember)', geheugen: 'memory (the ability to remember)',
  kraag: 'collar (of a shirt)', halsband: 'collar (of a dog or cat)',
  dienstregeling: 'timetable (of trains and buses)', lesrooster: 'timetable (of lessons)',
  dirigent: 'conductor (of an orchestra)', geleider: 'conductor (of electricity)',
  vloeistof: 'liquid (noun)', vloeibaar: 'liquid (adjective)',
  bezorgen: 'to deliver (bring to someone’s door)', leveren: 'to deliver; to supply (goods, a service)',
  kwast: 'paintbrush (broad, for walls and doors)', penseel: 'paintbrush (fine, for a painting)',
  vriend: 'friend (male)', vriendin: 'friend (female)',
  buurman: 'neighbour (man)', buurvrouw: 'neighbour (woman)',
  blij: 'happy (glad, pleased)',
  onafhankelijk: 'independent (free, not ruled by others)', zelfstandig: 'independent (able to do things alone)',
  fout: 'mistake (the general word; also: wrong)', vergissing: 'mistake (a slip: you were mistaken)',
  beslissing: 'decision (the everyday word)', besluit: 'decision (the formal word, also of a council)',
  schatting: 'estimate (the general word)', raming: 'estimate (formal, of costs or figures)',
  brein: 'brain (singular; also the mind)', hersenen: 'brain (the organ; a plural word)',
  onweer: 'thunderstorm (thunder and lightning in general)', onweersbui: 'thunderstorm (one storm that passes)',
  lek: 'leak (the short word: the hole)', lekkage: 'leak (the longer word: the leaking)',
  big: 'piglet', biggetje: 'piglet (diminutive)',
  dekbed: 'duvet (the general word)', donsdeken: 'duvet (filled with down)',
  welterusten: 'good night (one word)',
  // Same thing, two words: everyday or official, short or long.
  stadhuis: 'town hall (of a city)', gemeentehuis: 'town hall (of a municipality)',
  stoplicht: 'traffic light (the everyday word)', verkeerslicht: 'traffic light (the official word)',
  vliegveld: 'airport (the everyday word)', luchthaven: 'airport (the official word)',
  flitspaal: 'speed camera (the everyday word)', snelheidscamera: 'speed camera (the official word)',
  arbeidscontract: 'employment contract (the everyday word)', arbeidsovereenkomst: 'employment contract (the legal word)',
  kindergeld: 'child benefit (the everyday word)', kinderbijslag: 'child benefit (the official word)',
  leraar: 'teacher (the usual word, a man)', leerkracht: 'teacher (the neutral word, man or woman)',
  agent: 'police officer (the short word)', politieagent: 'police officer (the full word)',
  spits: 'rush hour (the short word)', spitsuur: 'rush hour (the longer word)',
  ketting: 'necklace (the short word; also: chain)', halsketting: 'necklace (the longer word)',
  loep: 'magnifying glass (the short word)', vergrootglas: 'magnifying glass (the longer word)',
  kolen: 'coal (the short word, a plural)', steenkool: 'coal (the full word)',
  weide: 'meadow; pasture (the short word)', weiland: 'meadow; pasture (the longer word)',
  optocht: 'parade; procession (the general word)', stoet: 'parade; procession (the short word)',
  spoedgevallen: 'accident and emergency (A&E), as on the sign', spoedafdeling: 'accident and emergency (A&E), the department',
  recept: 'prescription (also: recipe)', voorschrift: 'prescription (also: rule, instruction)',
  fantasie: 'imagination (also: fantasy)', verbeelding: 'imagination (the Dutch word, not the loan)',
  ambulance: 'ambulance (the international word)', ziekenwagen: 'ambulance (the Dutch word)',
  boardingpas: 'boarding pass (the English loan)', instapkaart: 'boarding pass (the Dutch word)',
  database: 'database (the English form)', databank: 'database (the Dutch form)',
  kalibreren: 'to calibrate (the international word)', ijken: 'to calibrate (the short Dutch word)',
  reparatie: 'repair (the international word)', herstelling: 'repair (the word used in Flanders)',
  fysiotherapeut: 'physiotherapist (the international word)', kinesist: 'physiotherapist (the word used in Flanders)',
  // Same thing, one word for each side of the border.
  politiekantoor: 'police station (in Flanders)', politiebureau: 'police station (in the Netherlands)',
  wachtzaal: 'waiting room (in Flanders)', wachtkamer: 'waiting room (the standard word)',
  haag: 'hedge (in Flanders)', heg: 'hedge (in the Netherlands)',
  schop: 'spade; shovel (in Flanders)', schep: 'spade; shovel (in the Netherlands)',
  serre: 'greenhouse (in Flanders)', kas: 'greenhouse (in the Netherlands)',
  koersfiets: 'racing bike (in Flanders)', renfiets: 'racing bike (the standard word)',
};

/** The prompt for typing a word from its meaning: its own cue, or `fallback` (the gloss it was taught with). */
export const recallCue = (word, fallback = word.english) => recallCues[word.id] || fallback;
