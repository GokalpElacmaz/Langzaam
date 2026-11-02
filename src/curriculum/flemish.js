/**
 * Spoken Flemish: one short box in every core lesson from A2 on, placed before the story. The learner learns to
 * recognise forms heard every day in Flanders (ge/gij, da's, allee, amai, zeker?) and to understand them in standard
 * Dutch; they are never asked to produce them. Forms that are not course vocabulary are listed in each page's
 * `glossary`, which the validator allows on that page only.
 *
 * { [coreLessonId]: [grammarPage, drillPage] } — pages get the ids `<lesson>-flemish` and `<lesson>-flemish-check`.
 */

/** Glosses that return on many pages. A page lists every spoken form it uses that is not course vocabulary. */
const G = {
  k: { nl: '’k', en: 'ik (I), shortened' },
  t: { nl: '’t', en: 'het (it / the), shortened' },
  m: { nl: '’m', en: 'hem (him / it), shortened' },
  das: { nl: 'da’s', en: 'dat is (that is)' },
  nie: { nl: 'nie', en: 'niet (not)' },
  da: { nl: 'da', en: 'dat (that)' },
  wa: { nl: 'wa', en: 'wat (what)' },
  ge: { nl: 'ge', en: 'je (you), Flemish' },
  gij: { nl: 'gij', en: 'jij (you), Flemish, stressed' },
  zijt: { nl: 'zijt', en: 'bent: ge zijt = je bent' },
  uw: { nl: 'uw', en: 'je / jouw (your), with ge' },
  u: { nl: 'u', en: 'je (you / yourself) as object of ge' },
  hebde: { nl: 'hebde', en: 'heb je (hebt + ge)' },
  zijde: { nl: 'zijde', en: 'ben je (zijt + ge)' },
  gade: { nl: 'gade', en: 'ga je (gaat + ge)' },
  kunde: { nl: 'kunde', en: 'kun je (kunt + ge)' },
  ne: { nl: 'ne', en: 'een, before a masculine noun' },
  nen: { nl: 'nen', en: 'een, masculine, before a word starting with a vowel, h, b, d or t' },
  e: { nl: 'e', en: 'een, before a feminine or neuter noun (spoken)' },
  mijne: { nl: 'mijne', en: 'mijn, before a masculine noun' },
  efkes: { nl: 'efkes', en: 'even (just, for a moment)' },
  seffens: { nl: 'seffens', en: 'zo, straks, meteen (in a moment)' },
  allee: { nl: 'allee', en: 'come on / well then / really?' },
  amai: { nl: 'amai', en: 'wow / oh dear' },
  goesting: { nl: 'goesting', en: 'zin (desire, appetite)' },
  plezant: { nl: 'plezant', en: 'leuk (fun, nice)' },
  content: { nl: 'content', en: 'blij, tevreden (pleased)' },
  moest: { nl: 'moest', en: '(at the start of a clause) if' },
  zoudt: { nl: 'zoudt', en: 'zou: ge zoudt = je zou' },
  moogt: { nl: 'moogt', en: 'mag: ge moogt = je mag' },
  zegde: { nl: 'zegde', en: 'zei (said)' },
  zegden: { nl: 'zegden', en: 'zeiden (said, plural)' },
  schoon: { nl: 'schoon', en: 'mooi (beautiful), in Flemish speech' },
  schone: { nl: 'schone', en: 'mooie (beautiful), in Flemish speech' },
  orde: { nl: 'in orde', en: 'fine, sorted, OK' },
  velo: { nl: 'velo', en: 'fiets (bike), informal' },
  frigo: { nl: 'frigo', en: 'koelkast (fridge)' },
  gelijk: { nl: 'gelijk', en: 'zoals, net als (like, as)' },
  es: { nl: 'es', en: 'eens (just, softening a request)' },
  ze: { nl: 'ze', en: '(at the very end) hoor — reassuring' },
  zenne: { nl: 'zenne', en: 'hoor (Brabant: Leuven, Brussel)' },
  he: { nl: 'hé', en: 'toch? / hoor (tag at the end)' },
};

const LISTEN = 'Listen to the spoken Flemish. Choose the standard Dutch sentence that means the same.';

export const flemishPages = {
  gisteren: [
    {
      type: 'grammar', title: 'Spoken Flemish: ’k and ’t',
      body: [
        'From now on, each lesson has a short box about the Dutch you will actually hear in Flanders. Flemings write standard Dutch and speak it at school, at work and on the news. At home, with friends, in shops and in Flemish TV series, most of them speak *tussentaal* (“in-between language”): standard Dutch with regional sounds, shortened words and a few words of its own. You do not need to speak it. The aim is to **recognise** it, so that a quick sentence from a neighbour or a shop assistant does not throw you.',
        'The first two shortenings are heard everywhere, in the Netherlands too: **’k** for *ik* and **’t** for *het*. The apostrophe marks the missing letters. *’k Heb gisteren gekookt* is simply *Ik heb gisteren gekookt*; *’t Is koud* is *Het is koud*.',
        '’k sticks to the next word, so it sounds like *kheb* or *kben*: listen for a k-sound in front of the verb — that is the subject. ’t can also be the object: *’k Heb ’t gezien* = *Ik heb het gezien*. In writing, ’k and ’t belong in chat messages; in a letter or a test, write ik and het.',
      ],
      examples: [
        { nl: '’k Heb gisteren gekookt.', en: 'Standard: Ik heb gisteren gekookt. — I cooked yesterday.' },
        { nl: '’t Is koud vandaag.', en: 'Standard: Het is koud vandaag. — It is cold today.' },
        { nl: '’k Heb ’t vorige week gekocht.', en: 'Standard: Ik heb het vorige week gekocht. — I bought it last week.' },
        { nl: '’k Ben zaterdag naar Gent gegaan.', en: 'Standard: Ik ben zaterdag naar Gent gegaan. — I went to Gent on Saturday.' },
      ],
      glossary: [G.k, G.t],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: '’k Heb ’t gekocht.', choices: ['Ik heb het gekocht.', 'Hij heeft het gekocht.', 'Ik heb het gekookt.'], answer: 'Ik heb het gekocht.' },
        { listen: '’t Is koud in de keuken.', choices: ['Is het koud in de keuken?', 'Het is koud in de keuken.', 'Het is warm in de keuken.'], answer: 'Het is koud in de keuken.' },
        { listen: '’k Ben gisteren naar de bioscoop gegaan.', choices: ['Ik ga morgen naar de bioscoop.', 'Zij is gisteren naar de bioscoop gegaan.', 'Ik ben gisteren naar de bioscoop gegaan.'], answer: 'Ik ben gisteren naar de bioscoop gegaan.' },
        { listen: '’k Heb ’t niet gezien.', choices: ['Ik heb het niet gezien.', 'Ik heb het gezien.', 'Ik heb geen film gezien.'], answer: 'Ik heb het niet gezien.' },
      ],
      glossary: [G.k, G.t],
    },
  ],

  omdat: [
    {
      type: 'grammar', title: 'Spoken Flemish: da’s and nie',
      body: [
        '**da’s** = *dat is*. One of the most frequent sounds in Flemish speech: *Da’s goed*, *Da’s moeilijk*. Standard Dutch writes dat is; da’s is fine in a chat message.',
        '**nie** = *niet*. In speech the final -t of niet very often disappears, and the same happens to *dat*, which becomes **da**: *Lotte denkt da ’t examen moeilijk is.* The t is not pronounced, but the word is the same.',
        '*’k Weet het nie* (often *’k weet ’t nie*) is perhaps the sentence you will hear most in Flanders: “I don’t know”. Notice that the word order does not change at all: omdat and dat still send the verb to the end — *’k Ga nie, omdat ’t regent.*',
      ],
      examples: [
        { nl: 'Da’s goed.', en: 'Standard: Dat is goed. — That’s fine.' },
        { nl: '’k Weet het nie.', en: 'Standard: Ik weet het niet. — I don’t know.' },
        { nl: '’k Ga nie, omdat ’t regent.', en: 'Standard: Ik ga niet, omdat het regent. — I’m not going, because it’s raining.' },
        { nl: 'Lotte denkt da ’t examen moeilijk is.', en: 'Standard: Lotte denkt dat het examen moeilijk is. — Lotte thinks the exam is difficult.' },
      ],
      glossary: [G.das, G.nie, G.da, G.k, G.t],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: '’k Weet het nie.', choices: ['Ik weet het.', 'Ik weet het niet.', 'Weet jij het niet?'], answer: 'Ik weet het niet.' },
        { listen: 'Da’s moeilijk.', choices: ['Dat is moeilijk.', 'Dat is makkelijk.', 'Het is niet moeilijk.'], answer: 'Dat is moeilijk.' },
        { listen: 'Lotte gaat nie, omdat ze moet leren.', choices: ['Lotte gaat, omdat ze niet moet leren.', 'Lotte gaat niet, want ze leert niet.', 'Lotte gaat niet, omdat ze moet leren.'], answer: 'Lotte gaat niet, omdat ze moet leren.' },
        { listen: '’k Hoop da ’t examen makkelijk is.', choices: ['Ik hoop dat het examen makkelijk is.', 'Ik denk dat het examen moeilijk is.', 'Hoop jij dat het examen makkelijk is?'], answer: 'Ik hoop dat het examen makkelijk is.' },
      ],
      glossary: [G.das, G.nie, G.da, G.k, G.t],
    },
  ],

  'ik-sta-op': [
    {
      type: 'grammar', title: 'Spoken Flemish: ge and gij',
      body: [
        'The textbook says *jij* for “you”. Listen to Flemings talking to each other and you will hear **ge** and **gij**: the old Southern Dutch pronouns, still used every day in most of Flanders, between friends, in families and among colleagues. **ge** is the unstressed form, like je; **gij** is stressed, like jij. Both can mean one person or several.',
        'With ge the verb takes -t, as with jij: *ge staat op, ge belt*. Unlike jij, ge keeps the -t in a question too: *Neemt ge de sleutel mee?* = *Neem je de sleutel mee?* And zijn has its own form: **ge zijt** = *je bent*.',
        'ge is not rude and not formal; it is simply how many Flemings say you. In class and in writing, you use jij / je.',
        '**’s morgens** is how most Flemings say *’s ochtends*. Both are standard. Careful: *morgen* on its own means tomorrow.',
      ],
      examples: [
        { nl: 'Ge zijt vroeg vandaag!', en: 'Standard: Je bent vroeg vandaag! — You’re early today!' },
        { nl: 'Gij staat ’s morgens altijd om zeven uur op.', en: 'Standard: Jij staat ’s ochtends altijd om zeven uur op. — You always get up at seven in the morning.' },
        { nl: 'Neemt ge de sleutel mee?', en: 'Standard: Neem je de sleutel mee? — Are you taking the key?' },
        { nl: '’s Morgens is Bram nog moe.', en: 'Standard: ’s Ochtends is Bram nog moe. — In the morning Bram is still tired.' },
      ],
      glossary: [G.ge, G.gij, G.zijt, { nl: '’s morgens', en: '’s ochtends (in the morning)' }],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Ge zijt laat!', choices: ['Ik ben laat!', 'Je bent laat!', 'Hij is laat!'], answer: 'Je bent laat!' },
        { listen: 'Gij staat ’s morgens vroeg op.', choices: ['Jij staat ’s ochtends vroeg op.', 'Jij staat morgen vroeg op.', 'Ik sta ’s ochtends vroeg op.'], answer: 'Jij staat ’s ochtends vroeg op.' },
        { listen: 'Neemt ge de sleutel mee?', choices: ['Neemt hij de sleutel mee?', 'Ik neem de sleutel mee.', 'Neem je de sleutel mee?'], answer: 'Neem je de sleutel mee?' },
        { listen: '’k Weet het nie, ’k ben nog moe.', choices: ['Ik weet het niet, ik ben nog moe.', 'Ik weet het, ik ben niet moe.', 'Hij weet het niet, hij is nog moe.'], answer: 'Ik weet het niet, ik ben nog moe.' },
      ],
      glossary: [G.ge, G.gij, G.zijt, { nl: '’s morgens', en: '’s ochtends (in the morning)' }, G.k, G.nie],
    },
  ],

  groter: [
    {
      type: 'grammar', title: 'Spoken Flemish: ne and nen',
      body: [
        'Standard Dutch has one word for “a”: een, for de-words and het-words alike. Flemish speech keeps an older system: before a **masculine** noun, een becomes **ne** or **nen**. *ne man, ne grote hond.*',
        'Which one depends on the next word, as with English a / an: **nen** before a vowel and before h, b, d and t; **ne** before other sounds: *nen hond, nen auto, nen trein* — but *ne man, ne snelle trein, ne grote stoel*. Before feminine and neuter nouns een stays, and often sounds like a short *e*.',
        'You do not need to know which nouns are masculine. When you hear ne or nen, think een. The rest of the sentence — comparatives included — is the Dutch you know: *Nen auto is duurder dan de trein.*',
      ],
      examples: [
        { nl: 'Max is ne grote hond.', en: 'Standard: Max is een grote hond. — Max is a big dog.' },
        { nl: 'Bram is ne lange man.', en: 'Standard: Bram is een lange man. — Bram is a tall man.' },
        { nl: 'Nen auto is duurder dan de trein.', en: 'Standard: Een auto is duurder dan de trein. — A car is more expensive than the train.' },
        { nl: 'Hebt ge nen hond?', en: 'Standard: Heb je een hond? — Do you have a dog?' },
      ],
      glossary: [G.ne, G.nen, G.ge],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Max is ne grote hond.', choices: ['Max is een grote hond.', 'Max is de grootste hond.', 'Max is groter dan een hond.'], answer: 'Max is een grote hond.' },
        { listen: 'Nen auto is duurder dan de trein.', choices: ['De auto is duurder dan de trein.', 'Een auto is goedkoper dan de trein.', 'Een auto is duurder dan de trein.'], answer: 'Een auto is duurder dan de trein.' },
        { listen: 'Hebt ge nen hond?', choices: ['Heb je een hond?', 'Heb je de hond?', 'Heeft hij een hond?'], answer: 'Heb je een hond?' },
        { listen: 'Da’s ne snelle trein.', choices: ['Dat is de snelste trein.', 'Dat is een snelle trein.', 'Is dat een snelle trein?'], answer: 'Dat is een snelle trein.' },
        { listen: 'Ge zijt groter dan ik.', choices: ['Je bent groter dan ik.', 'Ik ben groter dan jij.', 'Je bent kleiner dan ik.'], answer: 'Je bent groter dan ik.' },
      ],
      glossary: [G.ne, G.nen, G.ge, G.zijt, G.das],
    },
  ],

  toen: [
    {
      type: 'grammar', title: 'Spoken Flemish: hebde gij? zijde gij?',
      body: [
        'In a question, ge comes after the verb and melts into it: the -t of the verb and ge become **-de** (sometimes -te). *hebt ge* → **hebde**, *zijt ge* → **zijde**, *gaat ge* → **gade**. Usually gij follows as well — Flemish likes to say the pronoun twice: *Hebde gij dat gezien?* = *Heb jij dat gezien?*',
        'So a question that starts with a verb ending in -de is usually a ge-question: *Zijde gij moe?* = *Ben jij moe?* Some of these look exactly like a past tense (*woonde gij?*, *kende gij?*); the gij behind the verb and the context tell you it is the present.',
        'In the past, ge has its own forms too: **ge waart** = *je was*, **ge gingt** = *je ging*. *Toen ge klein waart, …* = *Toen je klein was, …*',
      ],
      examples: [
        { nl: 'Hebde gij de foto’s van opa gezien?', en: 'Standard: Heb jij de foto’s van opa gezien? — Have you seen grandpa’s photos?' },
        { nl: 'Zijde gij vroeger vaak naar zee gegaan?', en: 'Standard: Ben jij vroeger vaak naar zee gegaan? — Did you often go to the seaside when you were younger?' },
        { nl: 'Toen ge klein waart, woonde ge in Oostende.', en: 'Standard: Toen je klein was, woonde je in Oostende. — When you were little, you lived in Oostende.' },
        { nl: 'Gade gij morgen naar het strand?', en: 'Standard: Ga jij morgen naar het strand? — Are you going to the beach tomorrow?' },
      ],
      glossary: [G.hebde, G.zijde, G.gade, G.gij, G.ge, { nl: 'waart', en: 'was: ge waart = je was' }],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Hebde gij vroeger in Oostende gewoond?', choices: ['Heb jij vroeger in Oostende gewoond?', 'Heeft hij vroeger in Oostende gewoond?', 'Ik heb vroeger in Oostende gewoond.'], answer: 'Heb jij vroeger in Oostende gewoond?' },
        { listen: 'Zijde gij moe?', choices: ['Is hij moe?', 'Ben jij moe?', 'Ben ik moe?'], answer: 'Ben jij moe?' },
        { listen: 'Toen ge klein waart, gingt ge elke zomer naar zee.', choices: ['Toen hij klein was, ging hij elke zomer naar zee.', 'Als je klein bent, ga je elke zomer naar zee.', 'Toen je klein was, ging je elke zomer naar zee.'], answer: 'Toen je klein was, ging je elke zomer naar zee.' },
        { listen: 'Gade gij morgen mee naar ’t strand?', choices: ['Ga jij morgen mee naar het strand?', 'Ga ik morgen mee naar het strand?', 'Ben jij gisteren naar het strand gegaan?'], answer: 'Ga jij morgen mee naar het strand?' },
      ],
      glossary: [G.hebde, G.zijde, G.gade, G.gij, G.ge, { nl: 'waart', en: 'was: ge waart = je was' }, { nl: 'gingt', en: 'ging: ge gingt = je ging' }, G.t],
    },
  ],

  'ik-voel-me': [
    {
      type: 'grammar', title: 'Spoken Flemish: ge … u, and efkes',
      body: [
        'With ge, the reflexive pronoun is **u**: *Ge voelt u niet goed* = *Je voelt je niet goed*. *Ge moet u haasten* = *Je moet je haasten*. This u is not the polite u you will meet in the lesson “Kunt u mij even helpen?”; here it simply belongs to ge, as je belongs to jij.',
        'In a question the -t stays after the verb, as you saw in the lesson “Ik sta om zeven uur op”: *Voelt ge u beter?* = *Voel jij je beter?* *Herinnert ge u opa nog?* = *Herinner jij je opa nog?*',
        '**efkes** = *even*: just, for a moment. It makes a request softer, and you will hear it at the doctor’s, in shops and at home: *Ga efkes zitten* = *Ga even zitten*. *Wacht efkes* = *Wacht even*.',
      ],
      examples: [
        { nl: 'Ge voelt u niet goed.', en: 'Standard: Je voelt je niet goed. — You don’t feel well.' },
        { nl: 'Ge moet u nie haasten.', en: 'Standard: Je moet je niet haasten. — You needn’t hurry.' },
        { nl: 'Ga efkes zitten, de dokter komt.', en: 'Standard: Ga even zitten, de dokter komt. — Sit down for a moment, the doctor is coming.' },
        { nl: 'Herinnert ge u opa nog?', en: 'Standard: Herinner jij je opa nog? — Do you still remember grandpa?' },
      ],
      glossary: [G.ge, G.u, G.efkes, G.nie],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Ge moet u haasten!', choices: ['Je moet je haasten!', 'Ik moet me haasten!', 'Hij moet zich haasten!'], answer: 'Je moet je haasten!' },
        { listen: 'Wacht efkes, de dokter komt.', choices: ['Wacht niet, de dokter komt.', 'Wacht even, de dokter komt.', 'Wacht, de dokter komt niet.'], answer: 'Wacht even, de dokter komt.' },
        { listen: 'Voelt ge u beter?', choices: ['Voelt hij zich beter?', 'Voel ik me beter?', 'Voel jij je beter?'], answer: 'Voel jij je beter?' },
        { listen: '’k Weet het nie, ’k voel me nie goed.', choices: ['Ik weet het niet, ik voel me niet goed.', 'Ik weet het, ik voel me goed.', 'Ik weet het niet, hij voelt zich niet goed.'], answer: 'Ik weet het niet, ik voel me niet goed.' },
        { listen: 'Zijde gij ziek?', choices: ['Is zij ziek?', 'Ben jij ziek?', 'Ben ik ziek?'], answer: 'Ben jij ziek?' },
      ],
      glossary: [G.ge, G.u, G.efkes, G.k, G.nie, G.zijde, G.gij],
    },
  ],

  'volgende-zomer': [
    {
      type: 'grammar', title: 'Spoken Flemish: gaan for the future, and zeker?',
      body: [
        'Standard Dutch has two ways to talk about the future: **zullen** (this lesson) and **gaan** + infinitive. In Flemish speech gaan wins almost every time: *We gaan volgende zomer naar Spanje vliegen*, where a written text says *We zullen volgende zomer naar Spanje vliegen*. In speech zullen often sounds like a promise or a guess; gaan is the plain future.',
        'Even the weather goes: *’t Gaat morgen regenen* = *Het zal morgen regenen*. And watch for a double gaan: *’k Ga gaan* means “I’m going to go” — *Ik ga weg*.',
        '**zeker?** at the end of a sentence turns a statement into a guess you want confirmed: *Ge zijt moe, zeker?* — “You’re tired, I suppose?” Standard Dutch puts zeker inside the sentence: *Je bent zeker moe?* *Zeker!* on its own, as an answer, means “certainly”.',
      ],
      examples: [
        { nl: 'We gaan volgende zomer naar Spanje vliegen.', en: 'Standard: We zullen volgende zomer naar Spanje vliegen. — We will fly to Spain next summer.' },
        { nl: '’t Gaat morgen regenen.', en: 'Standard: Het zal morgen regenen. — It will rain tomorrow.' },
        { nl: 'Jullie gaan met het vliegtuig, zeker?', en: 'Standard: Jullie gaan zeker met het vliegtuig? — You’re flying, I suppose?' },
        { nl: '’k Ga gaan.', en: 'Standard: Ik ga weg. — I’m off.' },
      ],
      glossary: [G.t, G.k, G.ge, G.zijt, { nl: 'zeker?', en: '(at the end) I suppose? right?' }],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: '’t Gaat morgen regenen.', choices: ['Het zal morgen regenen.', 'Het regent vandaag.', 'Het heeft gisteren geregend.'], answer: 'Het zal morgen regenen.' },
        { listen: '’k Ga gaan, ’t is laat.', choices: ['Ik ga niet weg, het is laat.', 'Ik ga weg, het is laat.', 'Ik zal komen, het is laat.'], answer: 'Ik ga weg, het is laat.' },
        { listen: 'Ge zijt moe, zeker?', choices: ['Je bent niet moe.', 'Ik ben zeker niet moe.', 'Je bent zeker moe?'], answer: 'Je bent zeker moe?' },
        { listen: 'Gade gij volgende winter naar Oostende?', choices: ['Ga jij volgende winter naar Oostende?', 'Ben jij vorige winter naar Oostende gegaan?', 'Gaat hij volgende winter naar Oostende?'], answer: 'Ga jij volgende winter naar Oostende?' },
        { listen: 'Lotte gaat na haar examen ne nieuwe cursus beginnen.', choices: ['Lotte is na haar examen aan een nieuwe cursus begonnen.', 'Lotte zal na haar examen een nieuwe cursus beginnen.', 'Lotte zal na haar examen geen nieuwe cursus beginnen.'], answer: 'Lotte zal na haar examen een nieuwe cursus beginnen.' },
      ],
      glossary: [G.t, G.k, G.ge, G.zijt, G.gade, G.gij, G.ne, { nl: 'zeker?', en: '(at the end) I suppose? right?' }],
    },
  ],

  'die-dat': [
    {
      type: 'grammar', title: 'Spoken Flemish: da and wa',
      body: [
        'You know da from da’s. The -t of **dat** and **wat** drops in every function: **da** for dat, **wa** for wat. As a pointing word: *da boek*. As a conjunction: *Weet ge da Lotte studeert?* As a relative pronoun after a het-word: *’t boek da ge leest*. After a de-word you hear die, as in standard Dutch: *de man die daar woont*.',
        '*Wa zegt ge?* = *Wat zeg je?* *Wa is da?* = *Wat is dat?* — the most useful question in a new country.',
        'kennen and weten with ge: *Kent ge …?* and, in the melted form, **Kende gij …?** = *Ken jij …?* That kende is not the past of kennen: listen for gij behind it.',
      ],
      examples: [
        { nl: 'Wa leest de buurman?', en: 'Standard: Wat leest de buurman? — What is the neighbour reading?' },
        { nl: 'Kende gij de student die naast ons woont?', en: 'Standard: Ken jij de student die naast ons woont? — Do you know the student who lives next door?' },
        { nl: '’t Boek da ge leest, is van de buurvrouw.', en: 'Standard: Het boek dat je leest, is van de buurvrouw. — The book you are reading belongs to the neighbour.' },
        { nl: 'Weet ge da Lotte aan de universiteit studeert?', en: 'Standard: Weet je dat Lotte aan de universiteit studeert? — Do you know that Lotte studies at the university?' },
      ],
      glossary: [G.da, G.wa, G.ge, G.gij, { nl: 'kende', en: 'ken je (kent + ge)' }, G.t],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Wa zegt ge?', choices: ['Wat zegt hij?', 'Wat zeg je?', 'Wie zegt dat?'], answer: 'Wat zeg je?' },
        { listen: 'Kende gij die collega van Bram?', choices: ['Ken jij die collega van Bram?', 'Kent hij die collega van Bram?', 'Ik ken die collega van Bram.'], answer: 'Ken jij die collega van Bram?' },
        { listen: '’k Weet nie wa da is.', choices: ['Ik weet wat dat is.', 'Ik weet niet wie dat is.', 'Ik weet niet wat dat is.'], answer: 'Ik weet niet wat dat is.' },
        { listen: 'Da’s de student die ’t antwoord weet.', choices: ['Dat is de student die het antwoord weet.', 'Dat is de student die het antwoord niet weet.', 'Is dat de student die het antwoord weet?'], answer: 'Dat is de student die het antwoord weet.' },
        { listen: 'Hebde gij ’t antwoord?', choices: ['Heeft hij het antwoord?', 'Heb jij het antwoord?', 'Ik heb het antwoord.'], answer: 'Heb jij het antwoord?' },
      ],
      glossary: [G.da, G.wa, G.ge, G.gij, { nl: 'kende', en: 'ken je (kent + ge)' }, G.t, G.k, G.nie, G.das, G.hebde],
    },
  ],

  'hem-haar': [
    {
      type: 'grammar', title: 'Spoken Flemish: -ke, and content',
      body: [
        'Standard Dutch makes things small with **-je**: *een stukje taart*. Flemish speech uses **-ke** (after some sounds **-ske**): *e stukske taart, e boekske, e koffieke*. The meaning is the same: small, sweet, or just friendly.',
        'Recognise it by the k-sound at the end: *stukske* = *stukje*, *kaartske* = *kaartje*, *boekske* = *boekje*. Even a drink gets it: *e koffieke* is simply a (kindly offered) cup of coffee. Remember from the lesson “Groter, sneller, beter” that een often sounds like *e*: *e stukske* = *een stukje*.',
        '**content** (stress on the second syllable, kon-TENT, with the t pronounced) means *blij* or *tevreden*: *Lotte is content met haar cadeau*. It is informal, but you hear it all over Flanders.',
        'One more short form: **’m** = *hem*. *’k Geef ’m e kaartske* = *Ik geef hem een kaartje*.',
      ],
      examples: [
        { nl: 'Max krijgt e stukske taart.', en: 'Standard: Max krijgt een stukje taart. — Max gets a little piece of cake.' },
        { nl: 'Lotte is content met haar cadeau.', en: 'Standard: Lotte is blij met haar cadeau. — Lotte is pleased with her present.' },
        { nl: 'Wilt ge e koffieke?', en: 'Standard: Wil je een kopje koffie? — Would you like a coffee?' },
        { nl: 'Bram geeft haar e boekske en bloemen.', en: 'Standard: Bram geeft haar een boekje en bloemen. — Bram gives her a little book and flowers.' },
      ],
      glossary: [G.e, { nl: 'stukske', en: 'stukje (little piece)' }, G.content, G.ge, { nl: 'koffieke', en: 'een kopje koffie (a coffee), friendly' }, { nl: 'boekske', en: 'boekje (little book)' }],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Max heeft e stukske taart gekregen.', choices: ['Max heeft een grote taart gekregen.', 'Max heeft een stukje taart gekregen.', 'Max heeft geen taart gekregen.'], answer: 'Max heeft een stukje taart gekregen.' },
        { listen: 'Lotte is content.', choices: ['Lotte is blij.', 'Lotte is boos.', 'Lotte is moe.'], answer: 'Lotte is blij.' },
        { listen: 'Wa geeft ge haar?', choices: ['Wat geeft zij hem?', 'Wat geef je hem?', 'Wat geef je haar?'], answer: 'Wat geef je haar?' },
        { listen: 'Emma heeft haar e kaartske gestuurd.', choices: ['Emma heeft haar een kaart gestuurd.', 'Emma heeft hem een kaart gestuurd.', 'Zij heeft Emma een kaart gestuurd.'], answer: 'Emma heeft haar een kaart gestuurd.' },
        { listen: '’k Heb ’m nie gezien op ’t feest.', choices: ['Ik heb haar niet gezien op het feest.', 'Ik heb hem niet gezien op het feest.', 'Hij heeft mij niet gezien op het feest.'], answer: 'Ik heb hem niet gezien op het feest.' },
      ],
      glossary: [G.e, { nl: 'stukske', en: 'stukje (little piece)' }, { nl: 'kaartske', en: 'kaartje (little card)' }, G.content, G.wa, G.ge, G.k, G.m, G.nie, G.t],
    },
  ],

  'op-de-kast': [
    {
      type: 'grammar', title: 'Spoken Flemish: frigo, and uw',
      body: [
        '**frigo** = *koelkast* (fridge), from French. In Belgium it is the everyday word, at home and in shops; in careful writing, and in the Netherlands, the word is koelkast. *De melk staat in de frigo.*',
        '**uw** is the possessive that goes with ge: *uw lamp* = *je lamp*. *Waar zet ge uw kast?* = *Waar zet je je kast?* From the lesson “Kunt u mij even helpen?” you will also meet uw as the polite “your”; between friends, uw simply belongs to ge.',
        'The position verbs do not change in Flemish speech: things still *staan*, *liggen* and *hangen*. *Uw lamp ligt nog in de doos.*',
      ],
      examples: [
        { nl: 'De melk staat in de frigo.', en: 'Standard: De melk staat in de koelkast. — The milk is in the fridge.' },
        { nl: 'Waar zet ge uw kast?', en: 'Standard: Waar zet je je kast? — Where are you putting your cupboard?' },
        { nl: 'Uw lamp ligt nog in de doos.', en: 'Standard: Je lamp ligt nog in de doos. — Your lamp is still in the box.' },
        { nl: 'Leg da maar op de frigo.', en: 'Standard: Leg dat maar op de koelkast. — Just put that on the fridge.' },
      ],
      glossary: [G.frigo, G.ge, G.uw, G.da],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'De kaas ligt in de frigo.', choices: ['De kaas ligt op de koelkast.', 'De kaas ligt in de koelkast.', 'De kaas ligt naast de koelkast.'], answer: 'De kaas ligt in de koelkast.' },
        { listen: 'Hangt ge uw spiegel in de badkamer?', choices: ['Hang je je spiegel in de badkamer?', 'Hangt hij zijn spiegel in de badkamer?', 'Hang ik mijn spiegel in de badkamer?'], answer: 'Hang je je spiegel in de badkamer?' },
        { listen: 'Zet uw plant efkes in de hoek.', choices: ['Ik zet mijn plant in de hoek.', 'Zet je plant even op de kast.', 'Zet je plant even in de hoek.'], answer: 'Zet je plant even in de hoek.' },
        { listen: 'Da’s ne grote spiegel.', choices: ['Dat is een grote spiegel.', 'Dat is de grootste spiegel.', 'Is dat een grote spiegel?'], answer: 'Dat is een grote spiegel.' },
      ],
      glossary: [G.frigo, G.ge, G.uw, G.efkes, G.das, G.ne],
    },
  ],

  'hoeveel-kost': [
    {
      type: 'grammar', title: 'Spoken Flemish: amai and allee',
      body: [
        '**amai** shows surprise, good or bad: *Amai, da’s duur!* It is the Flemish “wow” or “oh dear”, and you will hear it from children and professors alike. Longer, for big surprises: *amaai*.',
        '**allee** (from French *allez*) is a small word with many jobs. “Come on”: *Allee, kom!* Disbelief, “really?”: *Allee, 750 euro?* And “well then”, to round off: *Allee, ’k betaal morgen.* The tone tells you which one it is.',
      ],
      examples: [
        { nl: 'Amai, 750 euro per maand!', en: 'Standard: Wauw, 750 euro per maand! — Wow, 750 euros a month!' },
        { nl: 'Allee, da’s te veel.', en: 'Standard: Kom nou, dat is te veel. — Come on, that’s too much.' },
        { nl: 'Amai, ge hebt veel gespaard!', en: 'Standard: Wauw, je hebt veel gespaard! — Wow, you’ve saved a lot!' },
        { nl: 'Allee, ’k betaal de waarborg morgen.', en: 'Standard: Goed, ik betaal de waarborg morgen. — Right, I’ll pay the deposit tomorrow.' },
      ],
      glossary: [G.amai, G.allee, G.das, G.ge, G.k],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Amai, da’s veel geld!', choices: ['Dat is niet veel geld.', 'Dat is veel geld!', 'Is dat veel geld?'], answer: 'Dat is veel geld!' },
        { listen: 'Allee, kom, we gaan betalen.', choices: ['Kom, we gaan betalen.', 'Kom, we hebben betaald.', 'We gaan niet betalen.'], answer: 'Kom, we gaan betalen.' },
        { listen: 'Hoeveel kost da? Amai, ’t is duur.', choices: ['Hoeveel kost dat? Het is goedkoop.', 'Wat kost dat? Het is niet duur.', 'Hoeveel kost dat? Het is duur.'], answer: 'Hoeveel kost dat? Het is duur.' },
        { listen: 'Hebde gij de huur al betaald?', choices: ['Heb jij de huur al betaald?', 'Heeft hij de huur al betaald?', 'Ik heb de huur al betaald.'], answer: 'Heb jij de huur al betaald?' },
      ],
      glossary: [G.amai, G.allee, G.das, G.da, G.t, G.hebde, G.gij],
    },
  ],

  'wachten-op': [
    {
      type: 'grammar', title: 'Spoken Flemish: goesting and plezant',
      body: [
        '**goesting** = *zin*. It takes the same preposition: *goesting hebben in iets*. *’k Heb goesting in een koffie* = *Ik heb zin in een koffie*. With er, exactly as you learnt it: *’k Heb er geen goesting in* = *Ik heb er geen zin in*. *Waar hebde gij goesting in?* = *Waar heb jij zin in?*',
        '**plezant** = *leuk*: *een plezante film*, *’t Was plezant!* It comes from French *plaisant*, but means simply fun or nice.',
        'Some phrases differ too. Where the textbook says *bang zijn voor*, Flemings very often say **schrik hebben van**: *Noor heeft geen schrik van Max* = *Noor is niet bang voor Max*.',
      ],
      examples: [
        { nl: 'Waar hebde gij goesting in?', en: 'Standard: Waar heb jij zin in? — What do you feel like?' },
        { nl: '’k Heb er geen goesting in.', en: 'Standard: Ik heb er geen zin in. — I don’t feel like it.' },
        { nl: 'Voetbal kijken is plezant.', en: 'Standard: Voetbal kijken is leuk. — Watching football is fun.' },
        { nl: 'Noor heeft geen schrik van Max.', en: 'Standard: Noor is niet bang voor Max. — Noor is not afraid of Max.' },
      ],
      glossary: [G.goesting, G.plezant, G.hebde, G.gij, G.k, { nl: 'schrik', en: 'schrik hebben van = bang zijn voor (to be afraid of)' }],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: '’k Heb goesting in een koffie.', choices: ['Ik heb geen zin in koffie.', 'Ik heb zin in een koffie.', 'Ik heb koffie gedronken.'], answer: 'Ik heb zin in een koffie.' },
        { listen: 'Waar hebde gij goesting in?', choices: ['Waar heb jij zin in?', 'Waar wacht jij op?', 'Waar heeft hij zin in?'], answer: 'Waar heb jij zin in?' },
        { listen: 'Die film was plezant.', choices: ['Die film was lang.', 'Die film was niet leuk.', 'Die film was leuk.'], answer: 'Die film was leuk.' },
        { listen: 'Noor heeft geen schrik van Max.', choices: ['Noor is niet bang voor Max.', 'Noor is bang voor Max.', 'Max is niet bang voor Noor.'], answer: 'Noor is niet bang voor Max.' },
        { listen: 'Tom luistert naar muziek. Da’s plezant, zegt hij.', choices: ['Tom luistert naar muziek. Dat is leuk, zegt hij.', 'Tom luistert niet naar muziek, zegt hij.', 'Tom kijkt naar televisie. Dat is leuk, zegt hij.'], answer: 'Tom luistert naar muziek. Dat is leuk, zegt hij.' },
      ],
      glossary: [G.goesting, G.plezant, G.hebde, G.gij, G.k, { nl: 'schrik', en: 'schrik hebben van = bang zijn voor (to be afraid of)' }, G.das],
    },
  ],

  terwijl: [
    {
      type: 'grammar', title: 'Spoken Flemish: seffens, and terwijl da',
      body: [
        '**seffens** = *zo*, *straks*: “in a moment”. *’k Kom seffens* = *Ik kom zo*. How soon depends on the speaker — anything from right away to later today — so do not take it as a promise of the exact time.',
        '**An extra da after a conjunction.** Flemish speech often adds da(t) after the word that opens a subclause: *terwijl da*, *zodra da*, *hoewel da*, *of da*, *wanneer da*. *’k Weet nie of da ge komt* = *Ik weet niet of je komt*. *Terwijl da Lotte studeert, kookt Bram* = *Terwijl Lotte studeert, kookt Bram*.',
        'This da adds no meaning; just skip it. The verb still goes to the end of the subclause, as you learnt in this lesson.',
      ],
      examples: [
        { nl: '’k Kom seffens.', en: 'Standard: Ik kom zo. — I’ll be there in a moment.' },
        { nl: 'Terwijl da Lotte studeert, kookt Bram.', en: 'Standard: Terwijl Lotte studeert, kookt Bram. — While Lotte studies, Bram cooks.' },
        { nl: '’k Weet nie of da we op tijd klaar zijn.', en: 'Standard: Ik weet niet of we op tijd klaar zijn. — I don’t know if we’ll be finished in time.' },
        { nl: 'Zodra da ’t project klaar is, gaan we feesten.', en: 'Standard: Zodra het project klaar is, gaan we feesten. — As soon as the project is finished, we’ll celebrate.' },
      ],
      glossary: [G.seffens, G.da, G.k, G.nie, G.t],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'We beginnen seffens.', choices: ['We zijn begonnen.', 'We beginnen zo.', 'We beginnen niet.'], answer: 'We beginnen zo.' },
        { listen: '’k Weet nie of da Emma komt.', choices: ['Ik weet niet of Emma komt.', 'Ik weet dat Emma komt.', 'Ik weet niet wanneer Emma komt.'], answer: 'Ik weet niet of Emma komt.' },
        { listen: 'Bel mij efkes zodra da ge thuis zijt.', choices: ['Bel mij even voordat je naar huis gaat.', 'Bel mij even als je niet thuis bent.', 'Bel mij even zodra je thuis bent.'], answer: 'Bel mij even zodra je thuis bent.' },
        { listen: 'Hoewel da ’t regent, fietst Bram naar ’t station.', choices: ['Hoewel het regent, fietst Bram naar het station.', 'Omdat het regent, fietst Bram naar het station.', 'Hoewel het regent, gaat Bram niet naar het station.'], answer: 'Hoewel het regent, fietst Bram naar het station.' },
        { listen: 'Wa doet ge terwijl da ’k studeer?', choices: ['Wat doe ik terwijl jij studeert?', 'Wat doe je terwijl ik studeer?', 'Wat doet hij terwijl ik studeer?'], answer: 'Wat doe je terwijl ik studeer?' },
      ],
      glossary: [G.seffens, G.da, G.k, G.nie, G.t, G.efkes, G.ge, G.zijt, G.wa],
    },
  ],

  'om-te': [
    {
      type: 'grammar', title: 'Spoken Flemish: ge moet nie, and the market',
      body: [
        'Standard Dutch says *Je hoeft niet te komen*: **hoeven** + niet or geen, with te. In Flemish speech you mostly hear **moeten** instead, without te: *Ge moet nie komen* = *Je hoeft niet te komen*. So *Ge moet niks meebrengen* means “you don’t have to bring anything”, not “you must not bring anything”.',
        'Listen for the context: from a host who says *ge moet niks meebrengen*, it is kindness, not a ban. For “you are not allowed to”, Flemings say *ge moogt nie* (= *je mag niet*).',
        'At the market, two vegetables have Flemish names: **patatten** = *aardappelen*, **ajuin** = *ui*. Recipes write the standard words; the stallholder will often say the Flemish ones. And a kilo is masculine: *ne kilo*.',
      ],
      examples: [
        { nl: 'Ge moet niks meebrengen.', en: 'Standard: Je hoeft niets mee te brengen. — You don’t need to bring anything.' },
        { nl: 'Ge moet nie koken, ’k maak soep.', en: 'Standard: Je hoeft niet te koken, ik maak soep. — You needn’t cook, I’m making soup.' },
        { nl: 'Ne kilo patatten en twee ajuinen, alstublieft.', en: 'Standard: Een kilo aardappelen en twee uien, alstublieft. — A kilo of potatoes and two onions, please.' },
        { nl: 'Ge moogt de vis nie aan Max geven.', en: 'Standard: Je mag de vis niet aan Max geven. — You mustn’t give the fish to Max.' },
      ],
      glossary: [G.ge, G.nie, { nl: 'niks', en: 'niets (nothing)' }, { nl: 'meebrengen', en: 'to bring (along)' }, G.k, G.ne, { nl: 'patatten', en: 'aardappelen (potatoes)' }, { nl: 'ajuinen', en: 'uien (onions)' }, G.moogt],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Ge moet nie komen helpen.', choices: ['Je moet komen helpen.', 'Je hoeft niet te komen helpen.', 'Je mag niet komen helpen.'], answer: 'Je hoeft niet te komen helpen.' },
        { listen: 'Twee kilo patatten, alstublieft.', choices: ['Twee kilo tomaten, alstublieft.', 'Twee kilo uien, alstublieft.', 'Twee kilo aardappelen, alstublieft.'], answer: 'Twee kilo aardappelen, alstublieft.' },
        { listen: 'Lotte snijdt de ajuin.', choices: ['Lotte snijdt de ui.', 'Lotte snijdt de aardappel.', 'Lotte snijdt het brood.'], answer: 'Lotte snijdt de ui.' },
        { listen: 'Ge moet geen soep meebrengen.', choices: ['Je moet soep meenemen.', 'Je mag geen soep meenemen.', 'Je hoeft geen soep mee te nemen.'], answer: 'Je hoeft geen soep mee te nemen.' },
        { listen: 'Amai, de tomaten zijn duur!', choices: ['De tomaten zijn duur!', 'De tomaten zijn goedkoop!', 'Zijn de tomaten duur?'], answer: 'De tomaten zijn duur!' },
      ],
      glossary: [G.ge, G.nie, { nl: 'meebrengen', en: 'to bring (along)' }, { nl: 'patatten', en: 'aardappelen (potatoes)' }, { nl: 'ajuin', en: 'ui (onion)' }, G.amai],
    },
  ],

  'had-gedaan': [
    {
      type: 'grammar', title: 'Spoken Flemish: lopen, and nooit geen',
      body: [
        '**lopen** in Flanders very often means *rennen*, to run. *Bram is naar de bus gelopen* — in Flemish speech, he ran. For walking, Flemings say *te voet gaan*, *stappen* or *wandelen*. So when a Fleming says *’k heb moeten lopen*, think: I had to run.',
        '**Double negation.** Standard Dutch uses one negative word. Flemish speech often uses two, and they still mean a single “no”: *Niemand heeft niks gezien* = *Niemand heeft iets gezien* (nobody saw anything). *’k Heb nooit geen tijd* = *Ik heb nooit tijd*. They never cancel each other out.',
      ],
      examples: [
        { nl: 'Bram is naar de bus gelopen, maar hij heeft ’m gemist.', en: 'Standard: Bram is naar de bus gerend, maar hij heeft hem gemist. — Bram ran for the bus, but he missed it.' },
        { nl: 'Niemand heeft niks gezien.', en: 'Standard: Niemand heeft iets gezien. — Nobody saw anything.' },
        { nl: '’k Heb mijn portemonnee nergens nie gevonden.', en: 'Standard: Ik heb mijn portemonnee nergens gevonden. — I couldn’t find my wallet anywhere.' },
        { nl: 'De trein was al weg; ’k heb voor niks gelopen.', en: 'Standard: De trein was al vertrokken; ik heb voor niets gerend. — The train had already left; I ran for nothing.' },
      ],
      glossary: [{ nl: 'gelopen', en: '(Flemish speech) run, as well as walked' }, G.m, G.k, G.nie],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Niemand heeft niks gezien.', choices: ['Iedereen heeft iets gezien.', 'Niemand heeft iets gezien.', 'Iemand heeft niets gezien.'], answer: 'Niemand heeft iets gezien.' },
        { listen: 'Bram heeft heel snel gelopen.', choices: ['Bram heeft heel snel gerend.', 'Bram is heel langzaam gelopen.', 'Bram heeft heel snel gezwommen.'], answer: 'Bram heeft heel snel gerend.' },
        { listen: '’k Heb nooit geen tijd.', choices: ['Ik heb altijd tijd.', 'Ik heb nu geen tijd.', 'Ik heb nooit tijd.'], answer: 'Ik heb nooit tijd.' },
        { listen: 'De bus was al weg toen da ’k aankwam.', choices: ['De bus was al vertrokken toen ik aankwam.', 'De bus vertrok nadat ik was aangekomen.', 'De bus was nog niet vertrokken toen ik aankwam.'], answer: 'De bus was al vertrokken toen ik aankwam.' },
        { listen: 'Hebde gij iets gezien?', choices: ['Heeft hij niets gezien?', 'Heb jij niets gezien?', 'Heb jij iets gezien?'], answer: 'Heb jij iets gezien?' },
      ],
      glossary: [{ nl: 'gelopen', en: '(Flemish speech) run, as well as walked' }, G.k, G.da, G.hebde, G.gij],
    },
  ],

  'kunt-u': [
    {
      type: 'grammar', title: 'Spoken Flemish: friendly u, and wablieft?',
      body: [
        'Now that you know the polite **u**, a warning: in Flanders u is also the object form of **ge** (you met it in the lesson “Ik voel me niet goed”). A friend who says *’k Zie u morgen* means *Ik zie je morgen* — nothing formal about it. And *’k Zie u graag* is the Flemish way to say “I love you” (= *Ik hou van je*).',
        'How do you tell them apart? By the subject. Polite speech has **u** as the subject: *Kunt u mij even helpen?* Friendly speech has **ge**: *Kunt ge mij efkes helpen?* or, melted, *Kunde gij …?* The clerk at the loket says u to you; your friend says ge, and u only as the object.',
        '**Wablieft?** (also *wablief?*) is the Flemish “Pardon?” when you did not hear something. It is polite enough for the town hall: it comes from *Wat belieft u?*',
      ],
      examples: [
        { nl: 'Kunde gij mij efkes helpen?', en: 'Standard: Kun jij me even helpen? — Can you give me a hand? (a friend)' },
        { nl: 'Wablieft? Kunt u dat herhalen?', en: 'Standard: Pardon? Kunt u dat herhalen? — Sorry? Could you repeat that?' },
        { nl: '’k Zie u morgen.', en: 'Standard: Ik zie je morgen. — See you tomorrow.' },
        { nl: '’k Zie u graag.', en: 'Standard: Ik hou van je. — I love you.' },
      ],
      glossary: [G.kunde, G.gij, G.efkes, { nl: 'wablieft', en: 'pardon? (sorry, what did you say?)' }, G.k, G.u],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Wablieft?', choices: ['Pardon?', 'Alstublieft.', 'Dank u.'], answer: 'Pardon?' },
        { listen: 'Kunde gij da formulier invullen?', choices: ['Kan hij dat formulier invullen?', 'Kun jij dat formulier invullen?', 'Ik kan dat formulier invullen.'], answer: 'Kun jij dat formulier invullen?' },
        { listen: '’k Zie u graag.', choices: ['Ik zie je morgen.', 'Ik help je graag.', 'Ik hou van je.'], answer: 'Ik hou van je.' },
        { listen: 'Hebde gij uw identiteitskaart bij?', choices: ['Heb jij je identiteitskaart bij je?', 'Heeft zij haar identiteitskaart bij zich?', 'Heb ik mijn identiteitskaart bij me?'], answer: 'Heb jij je identiteitskaart bij je?' },
        { listen: 'Ge moet nie lang wachten, ’t is seffens aan u.', choices: ['Je moet lang wachten.', 'Je hoeft niet lang te wachten, het is zo aan jou.', 'U mag niet lang wachten.'], answer: 'Je hoeft niet lang te wachten, het is zo aan jou.' },
      ],
      glossary: [{ nl: 'wablieft', en: 'pardon? (sorry, what did you say?)' }, G.kunde, G.gij, G.da, G.k, G.u, G.hebde, G.uw, G.ge, G.nie, G.t, G.seffens],
    },
  ],

  'als-ik-rijk-was': [
    {
      type: 'grammar', title: 'Spoken Flemish: moest ik rijk zijn',
      body: [
        'Flemish has its own way of saying “if I were”: **moest** + subject + infinitive at the end. *Moest ik rijk zijn, ’k zou nie meer werken* = *Als ik rijk was, zou ik niet meer werken*. This moest has nothing to do with “had to”: it is an old conditional, like English “Were I rich …” or “Should you need …”.',
        'The second half often starts with its own subject instead of inversion: *Moest ik in Leuven werken, ’k zou elke dag fietsen.* The form is so common in Belgium that you will also meet it in informal writing; in your own Dutch, use als … zou.',
        'The ge-form of zou is **zoudt**: *Wa zoudt ge doen?* = *Wat zou je doen?* And while you dream: **job** is the usual Belgian word for *baan*.',
      ],
      examples: [
        { nl: 'Moest ik rijk zijn, ’k zou een huis aan zee kopen.', en: 'Standard: Als ik rijk was, zou ik een huis aan zee kopen. — If I were rich, I would buy a house by the sea.' },
        { nl: 'Moest ge meer tijd hebben, wa zoudt ge doen?', en: 'Standard: Als je meer tijd had, wat zou je doen? — If you had more time, what would you do?' },
        { nl: 'Moest Bram in Leuven werken, hij zou nie meer met de trein moeten.', en: 'Standard: Als Bram in Leuven werkte, zou hij niet meer met de trein moeten. — If Bram worked in Leuven, he wouldn’t need the train any more.' },
        { nl: 'Ge zoudt ne nieuwe job moeten zoeken.', en: 'Standard: Je zou een nieuwe baan moeten zoeken. — You should look for a new job.' },
      ],
      glossary: [G.moest, G.k, G.nie, G.ge, G.zoudt, G.wa, G.ne, { nl: 'job', en: 'baan (job)' }],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Moest ik rijk zijn, ’k zou nie meer werken.', choices: ['Als ik rijk was, zou ik niet meer werken.', 'Ik moest rijk zijn, dus ik werkte niet meer.', 'Als ik rijk ben, werk ik niet meer.'], answer: 'Als ik rijk was, zou ik niet meer werken.' },
        { listen: 'Moest ge in Leuven wonen, ge zoudt met de fiets gaan.', choices: ['Je moest in Leuven wonen en met de fiets gaan.', 'Als je in Leuven woonde, zou je met de fiets gaan.', 'Als je in Leuven woont, ga je met de fiets.'], answer: 'Als je in Leuven woonde, zou je met de fiets gaan.' },
        { listen: 'Ge zoudt meer moeten slapen.', choices: ['Je zou meer moeten slapen.', 'Je moest meer slapen.', 'Je zult meer slapen.'], answer: 'Je zou meer moeten slapen.' },
        { listen: 'Hebde gij goesting in ne nieuwe job?', choices: ['Heb jij een nieuwe baan?', 'Heeft hij zin in een nieuwe baan?', 'Heb jij zin in een nieuwe baan?'], answer: 'Heb jij zin in een nieuwe baan?' },
      ],
      glossary: [G.moest, G.k, G.nie, G.ge, G.zoudt, G.hebde, G.gij, G.goesting, G.ne, { nl: 'job', en: 'baan (job)' }],
    },
  ],

  sollicitatie: [
    {
      type: 'grammar', title: 'Spoken Flemish: in orde, and da’s goed',
      body: [
        '**in orde** means “fine, sorted, as it should be”: *Uw cv is in orde* = your CV is fine. *Is da in orde?* = Is that OK? *’k Breng da in orde* = I’ll sort it out. In Belgium in orde is ordinary standard Dutch, heard in offices as much as at home.',
        '**Da’s goed** / **’t is goed** is the Belgian “OK”: agreed, fine. It is not a judgement of quality. *Zullen we om acht uur beginnen? — Da’s goed.*',
        'Remember **moest** from the lesson “Als ik meer tijd had …” for “if”: *Moest ge vragen hebben, bel mij* = *Als je vragen hebt, bel me*. You will hear it at the end of many friendly messages — and in some letters too.',
      ],
      examples: [
        { nl: 'Uw cv is in orde.', en: 'Standard: Je cv is goed. — Your CV is fine.' },
        { nl: '’t Is in orde, ’k stuur de brief morgen.', en: 'Standard: Het is goed, ik stuur de brief morgen. — It’s fine, I’ll send the letter tomorrow.' },
        { nl: 'Zullen we de brief samen schrijven? — Da’s goed.', en: 'Standard: Zullen we de brief samen schrijven? — Goed. — Shall we write the letter together? — OK.' },
        { nl: 'Moest ge vragen hebben, bel mij.', en: 'Standard: Als je vragen hebt, bel me. — If you have any questions, call me.' },
      ],
      glossary: [G.uw, G.orde, G.t, G.k, G.das, G.moest, G.ge, G.da],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Da’s goed, ’k kom om acht uur.', choices: ['Goed, ik kom om acht uur.', 'Ik kom niet om acht uur.', 'Het is acht uur, ik kom.'], answer: 'Goed, ik kom om acht uur.' },
        { listen: 'Is da in orde?', choices: ['Wat is dat?', 'Is dat goed?', 'Waar is dat?'], answer: 'Is dat goed?' },
        { listen: 'Moest ge vragen hebben, bel mij.', choices: ['Je moest mij bellen met je vragen.', 'Ik heb vragen, bel mij.', 'Als je vragen hebt, bel mij.'], answer: 'Als je vragen hebt, bel mij.' },
        { listen: 'Wa zet ge in uw brief?', choices: ['Wat zet je in je brief?', 'Wat zet hij in zijn brief?', 'Wat zet ik in mijn brief?'], answer: 'Wat zet je in je brief?' },
        { listen: 'Amai, ge hebt veel ervaring!', choices: ['Je hebt weinig ervaring.', 'Je hebt veel ervaring!', 'Heb jij veel ervaring?'], answer: 'Je hebt veel ervaring!' },
      ],
      glossary: [G.das, G.k, G.da, G.orde, G.moest, G.ge, G.wa, G.uw, G.amai],
    },
  ],

  'wordt-gebouwd': [
    {
      type: 'grammar', title: 'Spoken Flemish: mijne velo is gepikt',
      body: [
        '**velo** (from French *vélo*) = *fiets*, heard across much of Flanders. **pikken** = *stelen*, informally (the Dutch say it too): *gepikt* = *gestolen*. So *Mijne velo is gepikt!* = *Mijn fiets is gestolen!* — the passive you know, with Flemish words.',
        'Like een → ne, *mijn* can get an ending before a masculine noun: **mijne velo**, *mijnen auto*. It is the same word.',
        '**voetpad** = *stoep*: the pavement. In Belgium voetpad is the normal word, also in the news; stoep sounds Dutch. *Ge moogt nie op ’t voetpad fietsen* = *Je mag niet op de stoep fietsen*.',
      ],
      examples: [
        { nl: 'Mijne velo is gepikt!', en: 'Standard: Mijn fiets is gestolen! — My bike has been stolen!' },
        { nl: 'Het voetpad wordt vernieuwd.', en: 'Standard: De stoep wordt vernieuwd. — The pavement is being renewed.' },
        { nl: 'De dief is gefilmd, maar de velo is nog nie gevonden.', en: 'Standard: De dief is gefilmd, maar de fiets is nog niet gevonden. — The thief was filmed, but the bike hasn’t been found yet.' },
        { nl: 'Ge moogt hier nie op ’t voetpad fietsen.', en: 'Standard: Je mag hier niet op de stoep fietsen. — You’re not allowed to cycle on the pavement here.' },
      ],
      glossary: [G.mijne, G.velo, { nl: 'gepikt', en: 'gestolen (stolen), informal' }, { nl: 'voetpad', en: 'stoep (pavement)' }, G.nie, G.ge, G.moogt, G.t],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'De velo van Lotte is gepikt.', choices: ['De fiets van Lotte is gerepareerd.', 'De fiets van Lotte is gestolen.', 'Lotte heeft een fiets gestolen.'], answer: 'De fiets van Lotte is gestolen.' },
        { listen: 'Het voetpad wordt gerepareerd.', choices: ['De stoep wordt gerepareerd.', 'De brug wordt gerepareerd.', 'De stoep is gerepareerd.'], answer: 'De stoep wordt gerepareerd.' },
        { listen: 'Niemand heeft niks gezien, zegt de politie.', choices: ['Iemand heeft iets gezien, zegt de politie.', 'De politie heeft niets gezien.', 'Niemand heeft iets gezien, zegt de politie.'], answer: 'Niemand heeft iets gezien, zegt de politie.' },
        { listen: 'Moest ge de dief zien, bel de politie.', choices: ['Als je de dief ziet, bel de politie.', 'Je moest de dief zien en de politie bellen.', 'De dief wordt door de politie gezien.'], answer: 'Als je de dief ziet, bel de politie.' },
      ],
      glossary: [G.velo, { nl: 'gepikt', en: 'gestolen (stolen), informal' }, { nl: 'voetpad', en: 'stoep (pavement)' }, G.moest, G.ge],
    },
  ],

  'is-gebouwd': [
    {
      type: 'grammar', title: 'Spoken Flemish: schoon and proper',
      body: [
        '**schoon** in Flemish speech usually means *mooi*, beautiful — not clean. *Wa ne schone toren!* = *Wat een mooie toren!* A tourist guide in Leuven may well call the town hall *schoon*.',
        'For “clean”, Flemings say **proper**: *De kerk is proper* = *De kerk is schoon*. So the same sentence can mean two things: *’t Is schoon* from a Fleming is “it’s beautiful”; from a Dutch speaker, “it’s clean”.',
        '**wa ne / wa nen / wa e** = *wat een* in an exclamation, with the ne, nen and e you know: *Wa nen hoop toeristen!* *Wa e schoon gebouw!*',
      ],
      examples: [
        { nl: 'Wa ne schone toren!', en: 'Standard: Wat een mooie toren! — What a beautiful tower!' },
        { nl: 'De bibliotheek is na de oorlog schoon herbouwd.', en: 'Standard: De bibliotheek is na de oorlog mooi herbouwd. — The library was beautifully rebuilt after the war.' },
        { nl: 'Amai, wa e schoon gebouw!', en: 'Standard: Wat een mooi gebouw! — What a beautiful building!' },
        { nl: 'De kerk is nu weer proper.', en: 'Standard: De kerk is nu weer schoon. — The church is clean again now.' },
      ],
      glossary: [G.wa, G.ne, G.e, G.schone, G.schoon, { nl: 'proper', en: 'schoon (clean)' }, G.amai],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Wa ne schone tuin!', choices: ['Wat een schone tuin!', 'Wat een mooie tuin!', 'Is dat een mooie tuin?'], answer: 'Wat een mooie tuin!' },
        { listen: 'Het stadhuis is proper.', choices: ['Het stadhuis is schoon.', 'Het stadhuis is mooi.', 'Het stadhuis is oud.'], answer: 'Het stadhuis is schoon.' },
        { listen: 'Da’s ne schone gsm.', choices: ['Dat is een schone gsm.', 'Dat is een nieuwe gsm.', 'Dat is een mooie gsm.'], answer: 'Dat is een mooie gsm.' },
        { listen: 'Is de kerk herbouwd? ’k Weet het nie.', choices: ['Is de kerk herbouwd? Ik weet het niet.', 'De kerk is herbouwd, ik weet het.', 'Wordt de kerk herbouwd? Ik weet het niet.'], answer: 'Is de kerk herbouwd? Ik weet het niet.' },
      ],
      glossary: [G.wa, G.ne, G.schone, { nl: 'proper', en: 'schoon (clean)' }, G.das, G.k, G.nie],
    },
  ],

  laten: [
    {
      type: 'grammar', title: 'Spoken Flemish: de chef, and laten maken',
      body: [
        '**chef** is the usual Belgian word for *baas*: the person you work for, in any job. *Mijne chef* = *mijn baas*. Sarah is Bram’s chef. (In a restaurant the word means the cook, as in English.)',
        '**maken** very often means *repareren*: *’k Laat mijne velo maken* = *Ik laat mijn fiets repareren*. *Kunt ge da maken?* = *Kun je dat repareren?* Only context tells you whether something is being made or mended: *’k heb mijne velo laten maken* is almost always a repair.',
        'And the ge-form of jouw before a masculine noun is **uwe**: *uwe chef* = *je baas*.',
      ],
      examples: [
        { nl: 'Mijne chef laat mij ’t prototype testen.', en: 'Standard: Mijn baas laat mij het prototype testen. — My boss lets me test the prototype.' },
        { nl: '’k Laat mijne velo maken.', en: 'Standard: Ik laat mijn fiets repareren. — I’m having my bike repaired.' },
        { nl: 'Kunt ge mijne gsm maken?', en: 'Standard: Kun je mijn gsm repareren? — Can you fix my phone?' },
        { nl: 'Uwe chef zit te bellen.', en: 'Standard: Je baas zit te bellen. — Your boss is on the phone.' },
      ],
      glossary: [G.mijne, { nl: 'chef', en: 'baas (boss)' }, G.t, G.k, G.velo, G.ge, { nl: 'uwe', en: 'je / jouw, before a masculine noun' }],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: '’k Heb mijne velo laten maken.', choices: ['Ik heb mijn fiets laten repareren.', 'Ik heb een fiets laten maken.', 'Ik heb mijn fiets gerepareerd.'], answer: 'Ik heb mijn fiets laten repareren.' },
        { listen: 'Uwe chef zit te bellen.', choices: ['Je baas gaat bellen.', 'Je baas zit te bellen.', 'Jouw collega zit te bellen.'], answer: 'Je baas zit te bellen.' },
        { listen: 'Allee, laat maar, ’k doe ’t wel.', choices: ['Laat maar, ik doe het wel.', 'Laat het, jij doet het wel.', 'Ik laat het doen.'], answer: 'Laat maar, ik doe het wel.' },
        { listen: 'Karim heeft nooit geen tijd.', choices: ['Karim heeft altijd tijd.', 'Karim heeft nu tijd.', 'Karim heeft nooit tijd.'], answer: 'Karim heeft nooit tijd.' },
      ],
      glossary: [G.k, G.mijne, G.velo, { nl: 'uwe', en: 'je / jouw, before a masculine noun' }, { nl: 'chef', en: 'baas (boss)' }, G.allee, G.t],
    },
  ],

  mening: [
    {
      type: 'grammar', title: 'Spoken Flemish: akkoord, and ’t is te zeggen',
      body: [
        '**akkoord** is a target of this lesson; notice how Belgian it is. *Ik ben akkoord* is how Flemings say “I agree”, in speech and in writing — it is Belgian standard Dutch; in the Netherlands you will hear *Ik ben het ermee eens*. *Akkoord gaan met* is used in both countries. *Akkoord!* on its own means “agreed, OK”.',
        '**’t is te zeggen** (“that is to say”) is the Flemish hedge before a “but”: *Is de autovrije stad goed? — ’t Is te zeggen …* = “Well, it depends …”. Expect a nuance after it.',
        'In a heated debate, listen for **allee** from the lesson “Hoeveel kost het?” — disbelief this time: *Allee, ge meent da nie!* = *Kom nou, dat meen je niet!*',
      ],
      examples: [
        { nl: '’k Ben akkoord met u.', en: 'Standard: Ik ben het met je eens. — I agree with you.' },
        { nl: 'Akkoord, we gaan met de fiets.', en: 'Standard: Goed, we gaan met de fiets. — Agreed, we’ll go by bike.' },
        { nl: 'Is ’t goed voor de winkels? ’t Is te zeggen …', en: 'Standard: Is het goed voor de winkels? Dat hangt ervan af … — Is it good for the shops? Well, it depends …' },
        { nl: 'Allee, ge meent da nie!', en: 'Standard: Kom nou, dat meen je niet! — Come on, you don’t mean that!' },
      ],
      glossary: [G.k, G.u, G.t, { nl: '’t is te zeggen', en: 'well, it depends / that is to say' }, G.allee, G.ge, { nl: 'meent', en: 'mean: ge meent = je meent' }, G.da, G.nie],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: '’k Ben daar nie mee akkoord.', choices: ['Ik ben het daar niet mee eens.', 'Ik ben het daar mee eens.', 'Hij is het daar niet mee eens.'], answer: 'Ik ben het daar niet mee eens.' },
        { listen: 'Is de autovrije stad goed? ’t Is te zeggen …', choices: ['Is de autovrije stad goed? Dat is zeker.', 'Is de autovrije stad goed? Dat hangt ervan af.', 'De autovrije stad is niet goed.'], answer: 'Is de autovrije stad goed? Dat hangt ervan af.' },
        { listen: 'Gij hebt gelijk, Emma.', choices: ['Jij hebt gelijk, Emma.', 'Jij hebt geen gelijk, Emma.', 'Emma heeft gelijk.'], answer: 'Jij hebt gelijk, Emma.' },
        { listen: 'Allee, da’s nie waar!', choices: ['Ja, dat is waar!', 'Nee, dat is niet waar!', 'Is dat niet waar?'], answer: 'Nee, dat is niet waar!' },
      ],
      glossary: [G.k, G.nie, G.t, { nl: '’t is te zeggen', en: 'well, it depends / that is to say' }, G.gij, G.allee, G.das],
    },
  ],

  'hoe-meer': [
    {
      type: 'grammar', title: 'Spoken Flemish: keiwarm and wreed goed',
      body: [
        'Flemish speech has its own words for *heel* (very). The prefix **kei-** — *keiwarm, keigoed, keiveel* — is everywhere, especially among young people. And **wreed** (literally “cruel”) means “very” before an adjective: *wreed warm, wreed schoon*. *De zomer was keiwarm* = *De zomer was heel warm*.',
        'The bin also has a Belgian name: **vuilbak** = *vuilnisbak*. Plastic and cans go in the blue bag, not in the vuilbak.',
        'The extra da from the lesson “Terwijl Lotte studeert …” turns up in hoe … hoe too: *Hoe meer da we fietsen, hoe beter* = *Hoe meer we fietsen, hoe beter*.',
      ],
      examples: [
        { nl: 'De zomer was keiwarm en keidroog.', en: 'Standard: De zomer was heel warm en heel droog. — The summer was really hot and really dry.' },
        { nl: 'Da’s wreed goed voor ’t milieu.', en: 'Standard: Dat is heel goed voor het milieu. — That’s really good for the environment.' },
        { nl: '’t Plastic moet in de blauwe zak, nie in de vuilbak.', en: 'Standard: Het plastic moet in de blauwe zak, niet in de vuilnisbak. — Plastic goes in the blue bag, not in the bin.' },
        { nl: 'Hoe meer da we fietsen, hoe beter.', en: 'Standard: Hoe meer we fietsen, hoe beter. — The more we cycle, the better.' },
      ],
      glossary: [{ nl: 'keiwarm', en: 'heel warm' }, { nl: 'keidroog', en: 'heel droog' }, { nl: 'wreed', en: '(before an adjective) heel, very' }, G.das, G.t, G.nie, { nl: 'vuilbak', en: 'vuilnisbak (bin)' }, G.da],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: '’t Was keiwarm deze zomer.', choices: ['Het was een beetje warm deze zomer.', 'Het was heel warm deze zomer.', 'Het was koud deze zomer.'], answer: 'Het was heel warm deze zomer.' },
        { listen: 'Gooi da nie in de vuilbak!', choices: ['Gooi dat niet in de vuilnisbak!', 'Gooi dat in de vuilnisbak!', 'Gooi dat niet op straat!'], answer: 'Gooi dat niet in de vuilnisbak!' },
        { listen: 'Hoe meer da ge fietst, hoe gezonder da ge zijt.', choices: ['Hoe minder je fietst, hoe gezonder je bent.', 'Als je fietst, ben je gezond.', 'Hoe meer je fietst, hoe gezonder je bent.'], answer: 'Hoe meer je fietst, hoe gezonder je bent.' },
        { listen: 'De zonnepanelen van de buurman zijn wreed schoon.', choices: ['De zonnepanelen van de buurman zijn heel mooi.', 'De zonnepanelen van de buurman zijn heel schoon.', 'De zonnepanelen van de buurman zijn niet mooi.'], answer: 'De zonnepanelen van de buurman zijn heel mooi.' },
      ],
      glossary: [G.t, { nl: 'keiwarm', en: 'heel warm' }, G.da, G.nie, { nl: 'vuilbak', en: 'vuilnisbak (bin)' }, G.ge, G.zijt, { nl: 'wreed', en: '(before an adjective) heel, very' }, G.schoon],
    },
  ],

  'volgens-de-krant': [
    {
      type: 'grammar', title: 'Spoken Flemish: de gazet, and zegde',
      body: [
        '**gazet** = *krant*, from French *gazette*: *Ge staat in de gazet!* Older Flemings in particular say it; on the newsstand the word is krant.',
        '**zegde** = *zei*. Flemings often give zeggen a regular past: *ze zegde, ze zegden*. (zegde is even in the official word list, but it sounds Belgian and a little formal in writing.) *Ze zegde da ze ’t druk had* = *Ze zei dat ze het druk had*. Reported speech in tussentaal is full of zegde and da.',
        '**kot**, the student room of this lesson, is Belgian standard Dutch, not tussentaal: you can write it in your thesis.',
      ],
      examples: [
        { nl: 'Lotte staat in de gazet!', en: 'Standard: Lotte staat in de krant! — Lotte is in the paper!' },
        { nl: 'De journalist zegde da de huur ging stijgen.', en: 'Standard: De journalist zei dat de huur zou stijgen. — The journalist said that the rent would rise.' },
        { nl: 'Ze zegde da ’t cijfer nie klopte.', en: 'Standard: Ze zei dat het cijfer niet klopte. — She said the figure was not correct.' },
        { nl: 'Hoeveel betaalt ge voor uw kot?', en: 'Standard: Hoeveel betaal je voor je kot? — How much do you pay for your student room?' },
      ],
      glossary: [{ nl: 'gazet', en: 'krant (newspaper)' }, G.zegde, G.da, G.t, G.nie, G.ge, G.uw],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Wa zegde Lotte?', choices: ['Wat zegt Lotte?', 'Wat zei Lotte?', 'Wat zei Bram?'], answer: 'Wat zei Lotte?' },
        { listen: 'Ze zegden da de koten duurder worden.', choices: ['Ze zeiden dat de koten duurder worden.', 'Ze zeggen dat de koten duurder worden.', 'Ze zeiden dat de koten goedkoper worden.'], answer: 'Ze zeiden dat de koten duurder worden.' },
        { listen: 'Ge staat in de gazet!', choices: ['Je leest de krant!', 'Je staat op de foto!', 'Je staat in de krant!'], answer: 'Je staat in de krant!' },
        { listen: 'Volgens de gazet gaan de huren stijgen.', choices: ['Volgens de krant zullen de huren stijgen.', 'Volgens de krant zijn de huren gestegen.', 'Volgens de krant zullen de huren dalen.'], answer: 'Volgens de krant zullen de huren stijgen.' },
      ],
      glossary: [G.wa, G.zegde, G.zegden, G.da, G.ge, { nl: 'gazet', en: 'krant (newspaper)' }],
    },
  ],

  'had-ik-maar': [
    {
      type: 'grammar', title: 'Spoken Flemish: moest ik da geweten hebben',
      body: [
        'In the lesson “Als ik meer tijd had …” you met **moest** for “if”. It works in the past too, with *hebben* or *zijn* + participle at the end: *Moest ik da geweten hebben, ’k was eerder vertrokken* = *Als ik dat had geweten, was ik eerder vertrokken*. On its own it is a wish: *Moest ik da geweten hebben!* = *Had ik dat maar geweten!*',
        '**spijtig** = *jammer*: *’t Is spijtig da ge nie gekomen zijt* = *Het is jammer dat je niet gekomen bent*. Spijtig is standard Dutch too, but in Flanders it is the everyday word. Do not confuse it with *spijt hebben*, to regret: *’t is spijtig* is about the situation, not about your own guilt.',
      ],
      examples: [
        { nl: 'Moest ik da geweten hebben, ’k was eerder vertrokken.', en: 'Standard: Als ik dat had geweten, was ik eerder vertrokken. — If I had known that, I would have left earlier.' },
        { nl: 'Moest Tom ja gezegd hebben, hij zou nu in Spanje wonen.', en: 'Standard: Als Tom ja had gezegd, zou hij nu in Spanje wonen. — If Tom had said yes, he would be living in Spain now.' },
        { nl: '’t Is spijtig, maar ’t is nu te laat.', en: 'Standard: Het is jammer, maar het is nu te laat. — It’s a pity, but it’s too late now.' },
        { nl: 'Spijtig da Bram nie eerder uit Brussel weggegaan is.', en: 'Standard: Jammer dat Bram niet eerder uit Brussel is weggegaan. — A pity Bram didn’t leave Brussel sooner.' },
      ],
      glossary: [G.moest, G.da, G.k, G.t, { nl: 'spijtig', en: 'jammer (a pity)' }, G.nie],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Moest ik da geweten hebben!', choices: ['Ik moest dat weten!', 'Had ik dat maar geweten!', 'Ik heb dat geweten.'], answer: 'Had ik dat maar geweten!' },
        { listen: '’t Is spijtig.', choices: ['Het is jammer.', 'Ik heb spijt.', 'Het is fout.'], answer: 'Het is jammer.' },
        { listen: 'Moest ge twijfelen, bel mij efkes.', choices: ['Je moest twijfelen en me even bellen.', 'Als je niet twijfelt, bel me even.', 'Mocht je twijfelen, bel me even.'], answer: 'Mocht je twijfelen, bel me even.' },
        { listen: 'Tom zegde da ’t aanbod schoon was.', choices: ['Tom zei dat het aanbod mooi was.', 'Tom zegt dat het aanbod mooi is.', 'Tom zei dat het aanbod schoon was.'], answer: 'Tom zei dat het aanbod mooi was.' },
      ],
      glossary: [G.moest, G.da, G.t, { nl: 'spijtig', en: 'jammer (a pity)' }, G.ge, G.efkes, G.zegde, G.schoon],
    },
  ],

  belgie: [
    {
      type: 'grammar', title: 'Spoken Flemish: what is tussentaal?',
      body: [
        'Flanders has a whole range of Dutch. At one end are the **dialects** — West-Vlaams, Limburgs, Antwerps — which even Flemings from another province may struggle with. At the other is **standard Dutch**: school, news, law, your textbooks. In between is **tussentaal**, which most Flemings speak at home and with friends and which Flemish TV fiction uses. Its marks are the ones in these boxes: ge / gij, -de forms, ne / nen, ’k ’t da nie, -ke, moest.',
        '**Belgian standard Dutch** is something else: words that differ from the Netherlands but are correct in Belgium, in speech and in writing — *gsm* (mobile phone), *kot* (student room), *proficiat* (congratulations), *voetpad* (pavement), *vuilbak* (bin), *ik ben akkoord* (I agree). Use these freely.',
        'One more spoken form: **es** = *eens*. Like efkes, it softens a request: *Kunde gij da es uitleggen?* = *Kun jij dat eens uitleggen?* *Zeg es …* = *Zeg eens …*',
      ],
      examples: [
        { nl: 'Kunde gij da es uitleggen?', en: 'Standard: Kun jij dat eens uitleggen? — Could you explain that?' },
        { nl: 'Zeg es, hoeveel officiële talen hebben jullie?', en: 'Standard: Zeg eens, hoeveel officiële talen hebben jullie? — Tell me, how many official languages do you have?' },
        { nl: 'Ge moet gaan stemmen, ’t is verplicht.', en: 'Standard: Je moet gaan stemmen, het is verplicht. — You have to go and vote, it’s compulsory.' },
        { nl: 'In Brussel hoort ge Frans en Nederlands, zeker?', en: 'Standard: In Brussel hoor je zeker Frans en Nederlands? — In Brussel you hear French and Dutch, I suppose?' },
      ],
      glossary: [G.kunde, G.gij, G.da, G.es, G.ge, G.t, { nl: 'zeker?', en: '(at the end) I suppose? right?' }],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Zeg es, wa is de hoofdstad van Vlaanderen?', choices: ['Zeg eens, wat is de hoofdstad van Vlaanderen?', 'Zeg eens, waar is de hoofdstad van Vlaanderen?', 'Zeg, wat is de hoofdstad van België?'], answer: 'Zeg eens, wat is de hoofdstad van Vlaanderen?' },
        { listen: 'Hebde gij al gestemd?', choices: ['Heeft hij al gestemd?', 'Heb jij al gestemd?', 'Moet jij nog stemmen?'], answer: 'Heb jij al gestemd?' },
        { listen: 'Moest ge in Brussel wonen, ge zoudt twee talen horen.', choices: ['Je moest in Brussel wonen en twee talen horen.', 'Als je in Brussel woont, hoor je twee talen.', 'Als je in Brussel woonde, zou je twee talen horen.'], answer: 'Als je in Brussel woonde, zou je twee talen horen.' },
        { listen: 'Julia zegde da België ingewikkeld is.', choices: ['Julia zei dat België ingewikkeld is.', 'Julia zegt dat België niet ingewikkeld is.', 'Julia vroeg of België ingewikkeld is.'], answer: 'Julia zei dat België ingewikkeld is.' },
        { listen: '’k Weet nie of da de koning da beslist.', choices: ['Ik weet dat de koning dat beslist.', 'Ik weet niet of de koning dat beslist.', 'De koning weet niet wat hij beslist.'], answer: 'Ik weet niet of de koning dat beslist.' },
      ],
      glossary: [G.es, G.wa, G.hebde, G.gij, G.moest, G.ge, G.zoudt, G.zegde, G.da, G.k, G.nie],
    },
  ],

  college: [
    {
      type: 'grammar', title: 'Spoken Flemish: blokken and buizen',
      body: [
        'Flemish students have their own words, and several are fine in Belgian standard Dutch. **blokken** = to study hard for exams (*de blok* is the study period before the exams). **buizen** = to fail: *Hij is gebuisd voor statistiek*; *een buis* is a fail mark. The **prof** is the professor.',
        '*les* is used for university lectures too: *’k Heb les tot vier uur* = *Ik heb college tot vier uur*. College is the word in the Netherlands and in some course guides; Flemish students simply say les.',
        'Earlier forms come back here: *seffens*, *efkes*, *hebde gij* — a lecture hall before nine is full of them.',
      ],
      examples: [
        { nl: '’k Moet nog drie weken blokken.', en: 'Standard: Ik moet nog drie weken hard studeren. — I still have three weeks of cramming ahead.' },
        { nl: 'Ze is gebuisd voor dat vak.', en: 'Standard: Ze is niet geslaagd voor dat vak. — She failed that course.' },
        { nl: 'De prof gaf veel voorbeelden.', en: 'Standard: De professor gaf veel voorbeelden. — The professor gave a lot of examples.' },
        { nl: 'Hebde gij de notities van de les van gisteren?', en: 'Standard: Heb jij de notities van het college van gisteren? — Do you have the notes from yesterday’s lecture?' },
      ],
      glossary: [G.k, { nl: 'gebuisd', en: 'niet geslaagd (failed)' }, { nl: 'prof', en: 'professor' }, G.hebde, G.gij],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Lotte is nie gebuisd.', choices: ['Lotte is geslaagd.', 'Lotte is niet naar het college gegaan.', 'Lotte heeft niet geblokt.'], answer: 'Lotte is geslaagd.' },
        { listen: 'De prof legt ’t begrip uit.', choices: ['De student legt het begrip uit.', 'De professor legt het begrip uit.', 'De professor begrijpt het niet.'], answer: 'De professor legt het begrip uit.' },
        { listen: 'We zitten seffens in de aula.', choices: ['We zaten in de aula.', 'We zitten niet in de aula.', 'We zitten zo in de aula.'], answer: 'We zitten zo in de aula.' },
        { listen: '’k Heb heel de week geblokt.', choices: ['Ik heb de hele week hard gestudeerd.', 'Ik heb de hele week niet gestudeerd.', 'Ik moet de hele week studeren.'], answer: 'Ik heb de hele week hard gestudeerd.' },
      ],
      glossary: [G.nie, { nl: 'gebuisd', en: 'niet geslaagd (failed)' }, { nl: 'prof', en: 'professor' }, G.t, G.seffens, G.k, { nl: 'heel de', en: 'de hele (the whole)' }],
    },
  ],

  betoog: [
    {
      type: 'grammar', title: 'Spoken Flemish: from Bram’s speech to Lotte’s essay',
      body: [
        'Lotte writes; Bram talks. To turn speech into an essay, swap every spoken form for its written partner: ge → je (or u), uw → je, da → dat, nie → niet, ne / nen → een, ’k → ik, moest → als … zou, schoon → mooi, content → tevreden, spijtig → jammer.',
        'Two more speech words that never reach an essay. **gelijk** often means *zoals* or *net als*: *Gelijk da ’k zeg* = *Zoals ik zeg*; *Ge schrijft gelijk ne professor* = *Je schrijft als een professor*. (In standard Dutch gelijk means “equal”, or “right” in gelijk hebben.)',
        '**awel** = *wel*, *nou*: it opens a reaction. You hear it most in East and West Flanders. *Awel, da’s een goed argument* = *Wel, dat is een goed argument*.',
      ],
      examples: [
        { nl: 'Gelijk da ’k zeg: studenten betalen te veel.', en: 'Standard: Zoals ik zeg: studenten betalen te veel. — As I say, students pay too much.' },
        { nl: 'Awel, da’s een goed argument.', en: 'Standard: Wel, dat is een goed argument. — Well, that’s a good argument.' },
        { nl: 'Ge schrijft gelijk ne professor.', en: 'Standard: Je schrijft als een professor. — You write like a professor.' },
        { nl: 'Wa denkt ge van mijn stelling?', en: 'Standard: Wat denk je van mijn stelling? — What do you think of my thesis statement?' },
      ],
      glossary: [G.gelijk, G.da, G.k, { nl: 'awel', en: 'wel, nou (well)' }, G.das, G.ge, G.ne, G.wa],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Ge schrijft gelijk ne professor.', choices: ['Je schrijft voor een professor.', 'Je schrijft als een professor.', 'Je schrijft aan een professor.'], answer: 'Je schrijft als een professor.' },
        { listen: 'Awel, ’k ben content met mijn inleiding.', choices: ['Wel, ik ben niet tevreden met mijn inleiding.', 'Wel, ik ben tevreden met mijn inleiding.', 'Wel, ik heb mijn inleiding geschreven.'], answer: 'Wel, ik ben tevreden met mijn inleiding.' },
        { listen: 'Da’s ne schone tekst.', choices: ['Dat is een schone tekst.', 'Dat is een lange tekst.', 'Dat is een mooie tekst.'], answer: 'Dat is een mooie tekst.' },
        { listen: '’t Is spijtig da ge geen bewijs hebt.', choices: ['Het is jammer dat je geen bewijs hebt.', 'Je hebt spijt dat je geen bewijs hebt.', 'Het is jammer dat je bewijs hebt.'], answer: 'Het is jammer dat je geen bewijs hebt.' },
      ],
      glossary: [G.gelijk, G.da, G.ge, { nl: 'awel', en: 'wel, nou (well)' }, G.k, G.content, G.das, G.ne, G.schone, G.t, { nl: 'spijtig', en: 'jammer (a pity)' }],
    },
  ],

  'onderzoek-doen': [
    {
      type: 'grammar', title: 'Spoken Flemish: ne hoop, and serieus',
      body: [
        '**ne hoop** (literally “a heap”) = *veel*: *ne hoop studenten* = *veel studenten*; *’t is ne hoop geld* = *het is veel geld*. The verb agrees with what is counted: *Ne hoop studenten betalen te veel*.',
        '**serieus** strengthens a verb or adjective: *De huren zijn serieus gestegen* = *De huren zijn sterk gestegen*. *Serieus?* on its own = *Echt?*',
        'Lotte will write *sterk* and *veel* in her thesis; in the corridor she will say serieus and ne hoop.',
      ],
      examples: [
        { nl: 'Ne hoop studenten betalen meer dan een derde van hun budget.', en: 'Standard: Veel studenten betalen meer dan een derde van hun budget. — Many students pay more than a third of their budget.' },
        { nl: 'De huren zijn serieus gestegen.', en: 'Standard: De huren zijn sterk gestegen. — Rents have risen sharply.' },
        { nl: 'Vierhonderd deelnemers? Serieus?', en: 'Standard: Vierhonderd deelnemers? Echt? — Four hundred participants? Really?' },
        { nl: 'Da’s ne hoop gegevens.', en: 'Standard: Dat zijn veel gegevens. — That’s a lot of data.' },
      ],
      glossary: [G.ne, { nl: 'hoop', en: 'ne hoop: a lot of, many' }, { nl: 'serieus', en: '(here) sterk, flink, a lot; serieus? = echt?' }, G.das],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Ne hoop deelnemers wonen op kot.', choices: ['Veel deelnemers wonen op kot.', 'Weinig deelnemers wonen op kot.', 'Geen deelnemers wonen op kot.'], answer: 'Veel deelnemers wonen op kot.' },
        { listen: 'De prijzen zijn serieus gestegen.', choices: ['De prijzen zijn een beetje gestegen.', 'De prijzen zijn sterk gestegen.', 'De prijzen zijn gedaald.'], answer: 'De prijzen zijn sterk gestegen.' },
        { listen: 'Uit de gegevens blijkt da ge gelijk hebt.', choices: ['Uit de gegevens blijkt dat je gelijk hebt.', 'Uit de gegevens blijkt dat je geen gelijk hebt.', 'De gegevens tonen niet dat je gelijk hebt.'], answer: 'Uit de gegevens blijkt dat je gelijk hebt.' },
        { listen: 'Moest ge meer tijd hebben, ge zoudt meer gegevens verzamelen.', choices: ['Als je meer tijd had, zou je meer gegevens verzamelen.', 'Je moest meer tijd hebben en meer gegevens verzamelen.', 'Als je meer tijd hebt, verzamel je meer gegevens.'], answer: 'Als je meer tijd had, zou je meer gegevens verzamelen.' },
      ],
      glossary: [G.ne, { nl: 'hoop', en: 'ne hoop: a lot of, many' }, { nl: 'serieus', en: '(here) sterk, a lot' }, G.da, G.ge, G.moest, G.zoudt],
    },
  ],

  presentatie: [
    {
      type: 'grammar', title: 'Spoken Flemish: hé, and ze or zenne',
      body: [
        'Standard Dutch adds tone with toch, hoor and he. Flemish speech has its own particles at the end of the sentence.',
        '**hé**: with a rising voice it asks for agreement, like *toch?*: *De vragen waren moeilijk, hé?* = *De vragen waren moeilijk, toch?* Said falling, it adds warmth: *Goed gedaan, hé!*',
        '**zenne** (Brabant: Leuven, Brussel), often shortened to **ze** (also in Antwerp), reassures or insists, like standard *hoor*: *’t Was echt goed, ze!* = *Het was echt goed, hoor!* Do not mistake this ze for the pronoun ze (she / they): the particle comes at the very end and is never the subject.',
      ],
      examples: [
        { nl: 'Da was toch goed, hé!', en: 'Standard: Dat was toch goed, hoor! — That was really good, you know!' },
        { nl: 'Ge hebt da schoon gedaan, zenne.', en: 'Standard: Je hebt dat mooi gedaan, hoor. — You did that beautifully, really.' },
        { nl: 'De vragen waren moeilijk, hé?', en: 'Standard: De vragen waren moeilijk, toch? — The questions were difficult, weren’t they?' },
        { nl: '’k Was zenuwachtig, ze.', en: 'Standard: Ik was zenuwachtig, hoor. — I was nervous, you know.' },
      ],
      glossary: [G.da, G.he, G.ge, G.schoon, G.zenne, G.k, G.ze],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: '’t Was goed, ze!', choices: ['Zij was goed!', 'Het was goed, hoor!', 'Was het goed?'], answer: 'Het was goed, hoor!' },
        { listen: 'Ge zijt moe, hé?', choices: ['Je bent moe, toch?', 'Hij is moe.', 'Je bent niet moe.'], answer: 'Je bent moe, toch?' },
        { listen: 'Amai, ne hoop vragen!', choices: ['Wat veel vragen!', 'Wat weinig vragen!', 'Heb je vragen?'], answer: 'Wat veel vragen!' },
        { listen: '’t Lijkt erop da ge gelijk had, zenne.', choices: ['Het lijkt erop dat je gelijk had, hoor.', 'Het lijkt erop dat je geen gelijk had.', 'Het lijkt erop dat ik gelijk had, hoor.'], answer: 'Het lijkt erop dat je gelijk had, hoor.' },
      ],
      glossary: [G.t, G.ze, G.ge, G.zijt, G.he, G.amai, G.ne, { nl: 'hoop', en: 'ne hoop: a lot of, many' }, G.da, G.zenne],
    },
  ],

  uitdrukkingen: [
    {
      type: 'grammar', title: 'Spoken Flemish: zijn plan trekken',
      body: [
        'Some of Karim’s idioms are Flemish only. **zijn plan trekken** = to manage, to cope on your own (standard: *zich redden*). *Trek uw plan!* = “Sort it out yourself!” It is so common that you will read it in Belgian newspapers too.',
        '**op uw gemak** = calmly, without hurry (the textbook says *op je gemak*): *Doe maar op uw gemak* = *Doe maar rustig aan*, take your time.',
        '**Moet ik er een tekeningske bij maken?** — “Do I have to draw you a picture?”, said with a smile when someone does not get the point. Note the -ke from the lesson “Ik geef hem een cadeau”.',
      ],
      examples: [
        { nl: 'Tom trekt zijn plan wel.', en: 'Standard: Tom redt zich wel. — Tom will manage.' },
        { nl: 'Ge moet uw plan trekken.', en: 'Standard: Je moet je redden. — You have to manage on your own.' },
        { nl: 'Doe maar op uw gemak.', en: 'Standard: Doe maar rustig aan. — Take your time.' },
        { nl: 'Moet ik er een tekeningske bij maken?', en: 'Standard: Moet ik het nog eens uitleggen? — Do I have to spell it out?' },
      ],
      glossary: [{ nl: 'trekt', en: 'zijn plan trekken: to manage' }, { nl: 'plan', en: 'zijn plan trekken: to manage' }, G.ge, G.uw, { nl: 'trekken', en: 'zijn plan trekken: to manage' }, { nl: 'gemak', en: 'op uw gemak: calmly, take your time' }, { nl: 'tekeningske', en: 'little drawing' }],
    },
    {
      type: 'drill', title: 'Spoken Flemish: what did you hear?', instruction: LISTEN,
      items: [
        { listen: 'Trek uw plan!', choices: ['Red je maar!', 'Maak een plan!', 'Trek je jas aan!'], answer: 'Red je maar!' },
        { listen: 'Ge moogt op uw gemak beslissen.', choices: ['Je moet snel beslissen.', 'Je mag rustig beslissen.', 'Je mag niet beslissen.'], answer: 'Je mag rustig beslissen.' },
        { listen: 'Moest ge hulp nodig hebben, bel mij efkes.', choices: ['Mocht je hulp nodig hebben, bel me even.', 'Je moest hulp hebben en me bellen.', 'Als je geen hulp nodig hebt, bel me even.'], answer: 'Mocht je hulp nodig hebben, bel me even.' },
        { listen: 'Karim zegde da ’t e spreekwoord was.', choices: ['Karim zegt dat het een spreekwoord is.', 'Karim zei dat het een spreekwoord was.', 'Karim zei dat het geen spreekwoord was.'], answer: 'Karim zei dat het een spreekwoord was.' },
      ],
      glossary: [{ nl: 'trek', en: 'zijn plan trekken: to manage' }, { nl: 'plan', en: 'zijn plan trekken: to manage' }, G.uw, G.ge, G.moogt, { nl: 'gemak', en: 'op uw gemak: calmly' }, G.moest, G.efkes, G.zegde, G.da, G.t, G.e],
    },
  ],

  afstuderen: [
    {
      type: 'grammar', title: 'Spoken Flemish: proficiat, fuif and santé',
      body: [
        '**proficiat**, a target of this lesson, is the Belgian standard word for congratulations: *Proficiat met uw diploma!* The Netherlands prefer *gefeliciteerd*, which Flemings understand perfectly.',
        'A **fuif** is a party with music and dancing — the Belgian word, from student parties to village halls. And when glasses are raised, a Fleming says **santé!** (from French).',
        'Family speech has one more form: **ons** + a name or a family word, *ons Lotte, ons moeder*, for someone close: “our Lotte”. This is the last box. You do not have to speak like this — but now you can follow a Flemish party.',
      ],
      examples: [
        { nl: 'Proficiat, Lotte! Ge hebt da schoon gedaan.', en: 'Standard: Proficiat, Lotte! Je hebt dat mooi gedaan. — Congratulations, Lotte! You did that beautifully.' },
        { nl: 'Zaterdag is ’t fuif bij ons.', en: 'Standard: Zaterdag is er een feest bij ons. — On Saturday there’s a party at our place.' },
        { nl: 'Santé! Op ons Lotte!', en: 'Standard: Proost! Op Lotte! — Cheers! To our Lotte!' },
        { nl: 'Volgend jaar heeft ze ne job, zeker?', en: 'Standard: Volgend jaar heeft ze zeker een baan? — She’ll have a job next year, I suppose?' },
      ],
      glossary: [G.ge, G.da, G.schoon, G.t, { nl: 'fuif', en: 'feest (a party with music and dancing)' }, { nl: 'santé', en: 'cheers! (proost)' }, { nl: 'ons Lotte', en: 'our (dear) Lotte' }, G.ne, { nl: 'job', en: 'baan (job)' }, { nl: 'zeker?', en: '(at the end) I suppose? right?' }],
    },
    {
      type: 'drill', title: 'Spoken Flemish: the whole party', instruction: LISTEN,
      items: [
        { listen: 'Proficiat, ge zijt afgestudeerd!', choices: ['Proficiat, hij is afgestudeerd!', 'Proficiat, je bent afgestudeerd!', 'Ben je afgestudeerd?'], answer: 'Proficiat, je bent afgestudeerd!' },
        { listen: 'Hebde gij goesting om naar de fuif te gaan?', choices: ['Heb jij zin om naar het feest te gaan?', 'Ga jij naar het feest?', 'Heeft hij zin om naar het feest te gaan?'], answer: 'Heb jij zin om naar het feest te gaan?' },
        { listen: 'Moest ik da geweten hebben, ’k was eerder gekomen.', choices: ['Ik moest dat weten, dus ik kwam eerder.', 'Als ik dat had geweten, was ik eerder gekomen.', 'Als ik dat weet, kom ik eerder.'], answer: 'Als ik dat had geweten, was ik eerder gekomen.' },
        { listen: 'Amai, ’t was plezant, zenne!', choices: ['Het was niet leuk.', 'Was het leuk?', 'Het was echt leuk, hoor!'], answer: 'Het was echt leuk, hoor!' },
        { listen: '’k Zie u graag, ons Lotte.', choices: ['Ik zie je morgen, Lotte.', 'Ik hou van je, Lotte.', 'Ik help je graag, Lotte.'], answer: 'Ik hou van je, Lotte.' },
      ],
      glossary: [G.ge, G.zijt, G.hebde, G.gij, G.goesting, { nl: 'fuif', en: 'feest (party)' }, G.moest, G.da, G.k, G.amai, G.t, G.plezant, G.zenne, G.u, { nl: 'ons Lotte', en: 'our (dear) Lotte' }],
    },
  ],
};

/** Insert a lesson's Flemish pages before its story (the first page of the Read part). */
export function addFlemishPages(pages, lessonId) {
  const box = flemishPages[lessonId];
  if (!box) return pages;
  const at = pages.findIndex((page) => page.part === 'Read');
  if (at < 0) throw new Error('No Read part for the Flemish box: ' + lessonId);
  const [explain, check] = box;
  return [...pages.slice(0, at), { ...explain, id: `${lessonId}-flemish` }, { ...check, id: `${lessonId}-flemish-check` }, ...pages.slice(at)];
}
