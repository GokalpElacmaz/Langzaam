/**
 * Pronunciation lessons: short A1 lessons about the sounds of Dutch. Like the speaking and writing lessons they
 * teach no vocabulary and sit right after the lesson in `after`. Their pages use the ordinary page types; the
 * example words they need (maan, man, buik …) are listed in each page's `glossary` with an English meaning, and the
 * validator allows exactly those words on that page.
 *
 * Lesson fields: id ('sounds-…'), after, image, title, subtitle, pages.
 */

/** A hear-and-choose item: the recording plays `word`; the learner taps it among `choices`. */
const hear = (word, ...choices) => ({ listen: word, choices, answer: word });
const g = (nl, en) => ({ nl, en });
const choose = 'Listen and choose the word you hear. Replay it as often as you like.';

export const soundLessons = [
  // ——— 1 · after “Wat is dit?” — long and short vowels ———
  {
    id: 'sounds-long-short',
    after: 'wat-is-dit',
    image: 'window',
    title: 'Man or maan?',
    subtitle: 'Short and long vowels — and the spelling rule that tells you which is which.',
    pages: [
      {
        part: 'Listen', type: 'grammar', title: 'Short and long vowels',
        instruction: 'Play every word and say it after the voice.',
        body: [
          'Dutch vowels come in pairs: a **short** one and a **long** one. The difference is not decoration — it changes the word. *man* is a man; *maan* is the moon.',
          'A short vowel is clipped off quickly by the consonant after it. A long vowel is held a little longer and sounds tenser and clearer.',
          'You already know both kinds: *man*, *bank* and *kind* have short vowels; *raam*, *straat* and *boom* have long ones.',
        ],
        examples: [g('man', 'man'), g('maan', 'moon'), g('bank', 'bench'), g('raam', 'window'), g('kind', 'child'), g('boom', 'tree')],
        glossary: [g('maan', 'moon')],
      },
      {
        type: 'grammar', title: 'a and aa',
        instruction: 'Listen to each pair several times. Then say both words, one after the other.',
        body: [
          'Short **a** (*man*, *bank*) is made far back in the mouth and cut off quickly. It is close to the *o* of American English *hot*: Dutch *man* sounds nearer to “mon” than to English *man*.',
          'Long **aa** (*maan*, *raam*, *straat*) is made further forward and held longer — brighter than the *a* of *father*, but not as far forward as the *a* of *cat*.',
          'In a syllable that ends in a consonant the long sound is written with two letters: *aa*. (Why, you will see at the end of this lesson.)',
        ],
        examples: [g('man', 'man'), g('maan', 'moon'), g('tak', 'branch'), g('taak', 'task'), g('zak', 'bag, pocket'), g('zaak', 'shop, business')],
        glossary: [g('maan', 'moon'), g('tak', 'branch'), g('taak', 'task'), g('zak', 'bag, pocket'), g('zaak', 'shop, business')],
      },
      {
        part: 'Practise', type: 'drill', title: 'a or aa?',
        instruction: choose,
        items: [hear('maan', 'man', 'maan'), hear('tak', 'tak', 'taak'), hear('zaak', 'zak', 'zaak'), hear('man', 'man', 'maan'),
          hear('taak', 'tak', 'taak'), hear('raam', 'ram', 'raam'), hear('zak', 'zak', 'zaak'), hear('ram', 'ram', 'raam')],
        explanation: 'Short a is dark and clipped; long aa is brighter and held. A ram is a male sheep.',
        glossary: [g('maan', 'moon'), g('tak', 'branch'), g('taak', 'task'), g('zak', 'bag, pocket'), g('zaak', 'shop, business'), g('ram', 'ram (male sheep)')],
      },
      {
        part: 'Listen', type: 'grammar', title: 'e and ee, o and oo',
        instruction: 'Listen to each pair, then say both words.',
        body: [
          'Short **e** (*wet*, *vel*) is the *e* of English *pen* — no surprise there. Long **ee** (*weet*, *veel*, *nee*) is close to the *ay* of English *day*, but without the slide towards “ee” at the end. Belgian speakers hold it steady; in the Netherlands it slides a little.',
          'Short **o** (*bot*, *rok*) is the *o* of British *hot*, with rounded lips. Long **oo** (*boot*, *rook*, *boom*) is close to the *o* of *go*, again held steady rather than sliding into “w”.',
          'At the very end of a word a single *e* is never ee: it is the weak “uh” of *de*. That is why ee keeps both letters even at the end of a word: *nee*, *twee* (two).',
        ],
        examples: [g('wet', 'law'), g('weet', '(I) know'), g('hel', 'hell'), g('heel', 'very; whole'), g('bot', 'bone'), g('boot', 'boat'), g('rok', 'skirt'), g('rook', 'smoke')],
        glossary: [g('wet', 'law'), g('weet', '(I) know'), g('vel', 'sheet; skin'), g('veel', 'a lot, much'), g('hel', 'hell'), g('heel', 'very; whole'),
          g('bot', 'bone'), g('boot', 'boat'), g('rok', 'skirt'), g('rook', 'smoke'), g('twee', 'two')],
      },
      {
        part: 'Practise', type: 'drill', title: 'e or ee, o or oo?',
        instruction: choose,
        items: [hear('weet', 'wet', 'weet'), hear('vel', 'vel', 'veel'), hear('heel', 'hel', 'heel'), hear('wet', 'wet', 'weet'), hear('boot', 'bot', 'boot'),
          hear('rok', 'rok', 'rook'), hear('poot', 'pot', 'poot'), hear('bot', 'bot', 'boot'), hear('veel', 'vel', 'veel'), hear('boom', 'bom', 'boom')],
        explanation: 'Short e and o are clipped; ee and oo are held steady. A pot is a pot, a poot an animal’s paw; a bom is a bomb.',
        glossary: [g('wet', 'law'), g('weet', '(I) know'), g('vel', 'sheet; skin'), g('veel', 'a lot, much'), g('hel', 'hell'), g('heel', 'very; whole'),
          g('bot', 'bone'), g('boot', 'boat'), g('rok', 'skirt'), g('rook', 'smoke'), g('pot', 'pot'), g('poot', 'paw'), g('bom', 'bomb')],
      },
      {
        part: 'Listen', type: 'grammar', title: 'u and uu, i and ie',
        instruction: 'Listen closely: these four have no exact English match except short i.',
        body: [
          'Short **u** (*bus*, *zus*) is never the *u* of English *bus*. Say the *i* of *bit* and round your lips: you end up close to the vowel of British *hurt*, but short.',
          'Long **uu** (*nu*, *buur*) is the hard one. Say “ee”, keep your tongue exactly there, and round your lips tightly as if for “oo”. French *tu* and German *über* have it. True u/uu pairs are rare, so compare *bus* with *buur* and *zus* with *nu*.',
          'Short **i** (*kind*, *dit*, *vis*) is the *i* of English *bit*. Its partner is written **ie** (*vies*, *lied*): the *ee* of English *see*, said short and tense. Before an r it becomes longer: *bier* (beer).',
          'Strictly, uu and ie are hardly longer than u and i — they differ above all in tongue and lips. What matters is that you never swap them: *vis* is a fish, *vies* means dirty.',
        ],
        examples: [g('bus', 'bus'), g('buur', 'neighbour'), g('zus', 'sister'), g('nu', 'now'), g('kind', 'child'), g('vis', 'fish'), g('vies', 'dirty'), g('lid', 'member'), g('lied', 'song')],
        glossary: [g('bus', 'bus'), g('buur', 'neighbour'), g('zus', 'sister'), g('nu', 'now'), g('vis', 'fish'), g('vies', 'dirty'), g('lid', 'member'), g('lied', 'song'), g('bier', 'beer')],
      },
      {
        part: 'Practise', type: 'drill', title: 'i or ie?',
        instruction: choose,
        items: [hear('vies', 'vis', 'vies'), hear('lid', 'lid', 'lied'), hear('rit', 'rit', 'riet'), hear('vis', 'vis', 'vies'), hear('lied', 'lid', 'lied'), hear('riet', 'rit', 'riet')],
        explanation: 'i is the relaxed i of “bit”; ie is tense, with spread lips. A rit is a ride, riet is reed.',
        glossary: [g('vis', 'fish'), g('vies', 'dirty'), g('lid', 'member'), g('lied', 'song'), g('rit', 'ride, trip'), g('riet', 'reed')],
      },
      {
        part: 'Listen', type: 'grammar', title: 'One letter or two? The spelling rule',
        instruction: 'This rule decides the spelling of thousands of words. Listen to each pair.',
        body: [
          'Split a word into syllables. A syllable that **ends in a consonant** is *closed*: *man*, *raam*, *bot*. A syllable that **ends in a vowel** is *open*: the *ra* of *ra-men*, or *ja*.',
          'In a **closed** syllable, one letter means short and two letters mean long: *man – maan*, *bot – boot*.',
          'In an **open** syllable a, o and u are always long, and so is a stressed e, so one letter is enough: *raam* → *ra-men* (windows), *boom* → *bo-men* (trees), *straat* → *stra-ten* (streets). Writing “raamen” is a mistake.',
          'To keep a short vowel short when the word grows, double the consonant after it, so that the syllable stays closed: *man* → *man-nen* (men), *bot* → *bot-ten* (bones). Compare *ma-nen* (moons) with *man-nen* (men).',
          'The i does not follow this rule: its partner is written *ie* (*vis – vies*). And an e in a weak, unstressed syllable is often not ee but the short “uh” — more about that in a later lesson.',
        ],
        examples: [g('raam', 'window'), g('ramen', 'windows'), g('boom', 'tree'), g('bomen', 'trees'), g('straat', 'street'), g('straten', 'streets'),
          g('man', 'man'), g('mannen', 'men'), g('maan', 'moon'), g('manen', 'moons')],
        glossary: [g('ramen', 'windows'), g('bomen', 'trees'), g('straten', 'streets'), g('mannen', 'men'), g('maan', 'moon'), g('manen', 'moons'), g('bot', 'bone'), g('botten', 'bones'), g('vis', 'fish'), g('vies', 'dirty')],
      },
      {
        part: 'Practise', type: 'drill', title: 'Hear it, spell it',
        instruction: 'Listen and type the word. Use the rule: one letter in an open syllable, two in a closed one, a double consonant to keep a vowel short.',
        items: [{ listen: 'ramen' }, { listen: 'bomen' }, { listen: 'mannen' }, { listen: 'straten' }, { listen: 'manen' }, { listen: 'boot' }, { listen: 'botten' }, { listen: 'veel' }, { listen: 'heel' }],
        explanation: 'ra-men, bo-men, stra-ten, ma-nen: open syllables, one letter. man-nen, bot-ten: a double consonant keeps the vowel short.',
        glossary: [g('ramen', 'windows'), g('bomen', 'trees'), g('mannen', 'men'), g('straten', 'streets'), g('manen', 'moons'), g('boot', 'boat'), g('botten', 'bones'), g('veel', 'a lot, much'), g('heel', 'very; whole')],
      },
      {
        type: 'drill', title: 'Words you know',
        instruction: 'Short and long vowels in words you already know. Listen and type.',
        items: [{ listen: 'de straat' }, { listen: 'het raam' }, { listen: 'de man' }, { listen: 'een boom' }, { listen: 'het kind' }, { listen: 'de bank' }, { listen: 'nee' }, { listen: 'Is dit de straat?' }],
      },
      {
        type: 'drill', title: 'All the pairs',
        instruction: choose,
        items: [hear('maan', 'man', 'maan'), hear('tak', 'tak', 'taak'), hear('weet', 'wet', 'weet'), hear('vel', 'vel', 'veel'), hear('boot', 'bot', 'boot'),
          hear('rok', 'rok', 'rook'), hear('vies', 'vis', 'vies'), hear('lid', 'lid', 'lied'), hear('zaak', 'zak', 'zaak'), hear('hel', 'hel', 'heel')],
        explanation: 'Every pair differs in one vowel only. If you hesitated, go back and replay the pair.',
        glossary: [g('maan', 'moon'), g('tak', 'branch'), g('taak', 'task'), g('wet', 'law'), g('weet', '(I) know'), g('vel', 'sheet; skin'), g('veel', 'a lot, much'),
          g('bot', 'bone'), g('boot', 'boat'), g('rok', 'skirt'), g('rook', 'smoke'), g('vis', 'fish'), g('vies', 'dirty'), g('lid', 'member'), g('lied', 'song'),
          g('zak', 'bag, pocket'), g('zaak', 'shop, business'), g('hel', 'hell'), g('heel', 'very; whole')],
      },
      {
        type: 'complete', title: 'Short and long',
        instruction: 'You can now hear — and spell — the difference between man and maan. Whenever you meet a new word, ask yourself: is the vowel short or long, and does the spelling follow the rule?',
      },
    ],
  },

  // ——— 2 · after “Ik ben moe” — the vowels English lacks ———
  {
    id: 'sounds-new-vowels',
    after: 'ik-ben',
    image: 'house',
    title: 'Huis, deur, blij',
    subtitle: 'ui, eu, ij and ei, ou and au, oe and ie — the vowels English does not have.',
    pages: [
      {
        part: 'Listen', type: 'grammar', title: 'Sounds English does not have',
        instruction: 'Play every word and say it after the voice.',
        body: [
          'English and Dutch share many sounds, but these have no exact English match: **ui** (*huis*), **eu** (*deur*), **ij** and **ei** (*blij*, *klein*), **ou** and **au** (*oud*, *vrouw*), **oe** (*moe*) and **ie** (*ziek*). You already know a word with each of them.',
          'For each one there is a nearest English sound, and it is never quite right. Use the English hint to find the area, then copy the recording, not the hint.',
          'Two pairs of spellings share one sound: **ij** and **ei** sound exactly the same, and so do **ou** and **au**. You simply learn which spelling each word takes.',
        ],
        examples: [g('huis', 'house'), g('deur', 'door'), g('blij', 'happy'), g('klein', 'small'), g('oud', 'old'), g('vrouw', 'woman'), g('moe', 'tired'), g('ziek', 'ill')],
      },
      {
        type: 'grammar', title: 'ui',
        instruction: 'Listen to ui many times. Watch your lips in a mirror if you can.',
        body: [
          '**ui** is the best-known Dutch sound, and English has nothing like it. Start from the vowel of British *hurt*, with rounded lips, then let your tongue glide forward towards a rounded “ee” (the uu of *nu*). The lips stay rounded the whole time.',
          'If it sounds like English *how*, your tongue is too far back — that is the Dutch *ou*. If it sounds like *hay*, your lips are not rounded — that is the Dutch *ij*.',
        ],
        examples: [g('huis', 'house'), g('uit', 'out'), g('buik', 'belly'), g('huid', 'skin'), g('Luik', 'Liège'), g('Het huis is klein.', 'The house is small.')],
        glossary: [g('uit', 'out'), g('buik', 'belly'), g('huid', 'skin'), g('Luik', 'Liège')],
      },
      {
        type: 'grammar', title: 'eu',
        instruction: 'Listen, then say eu while you round your lips slowly.',
        body: [
          '**eu** (*deur*) is a long, steady vowel. Say the *ay* of *day* without sliding, then round your lips as if to whistle: that is eu. French *peu* and German *schön* are close.',
          'Keep the tongue forward while you round the lips. If it slides back you get oo — and *deur* (door) becomes *door* (through).',
          'As with ee and oo, Belgian speakers hold eu steady; in the Netherlands it glides a little. *Leuven* has it too.',
        ],
        examples: [g('deur', 'door'), g('door', 'through'), g('neus', 'nose'), g('leuk', 'nice, fun'), g('reus', 'giant'), g('roos', 'rose'), g('De deur is oud.', 'The door is old.')],
        glossary: [g('door', 'through'), g('neus', 'nose'), g('leuk', 'nice, fun'), g('reus', 'giant'), g('roos', 'rose')],
      },
      {
        part: 'Practise', type: 'drill', title: 'ui, ou or eu?',
        instruction: choose,
        items: [hear('uit', 'uit', 'oud'), hear('hout', 'huid', 'hout'), hear('buik', 'buik', 'beuk'), hear('leuk', 'Luik', 'leuk'), hear('door', 'deur', 'door'),
          hear('oud', 'uit', 'oud'), hear('huid', 'huid', 'hout'), hear('reus', 'reus', 'roos'), hear('deur', 'deur', 'door'), hear('Luik', 'Luik', 'leuk')],
        explanation: 'ui: round lips, tongue forward. ou: close to English “ow”. eu: an “ay” with round lips. oo: the tongue further back. Hout is wood, a beuk a beech tree.',
        glossary: [g('uit', 'out'), g('huid', 'skin'), g('hout', 'wood'), g('buik', 'belly'), g('beuk', 'beech'), g('Luik', 'Liège'), g('leuk', 'nice, fun'),
          g('door', 'through'), g('reus', 'giant'), g('roos', 'rose')],
      },
      {
        part: 'Listen', type: 'grammar', title: 'ij and ei: one sound',
        instruction: 'Listen: wij and wei sound exactly the same.',
        body: [
          '**ij** (*blij*, *wij*, *zij*) and **ei** (*klein*) are two spellings of one sound. In standard Dutch nobody can hear the difference (only some dialects, for example in West Flanders, keep them apart); you learn the spelling with the word. When Dutch speakers spell a word aloud they often say “lange ij” for ij and “korte ei” for ei — a name for the letters, not a difference in sound.',
          'The sound starts at the *e* of *bed* and glides towards “ee” — somewhere between English *day* and *die*. In Flanders it stays closer to *day*; in the Netherlands it is often wider, nearer to *die*.',
          'Do not confuse it with **ie**: *wij* (we) and *wie* (who) are different words, and so are *zij* (she, they) and *zie* (see).',
        ],
        examples: [g('blij', 'happy'), g('klein', 'small'), g('wij', 'we'), g('wei', 'meadow'), g('wie', 'who'), g('zij', 'she, they'), g('zie', '(I) see')],
        glossary: [g('wei', 'meadow'), g('wie', 'who'), g('zie', '(I) see')],
      },
      {
        type: 'grammar', title: 'ou and au, oe',
        instruction: 'Listen to each word and say it after the voice.',
        body: [
          '**ou** (*oud*, *vrouw*) and **au** (*blauw*) are also one sound with two spellings. It is close to the *ow* of English *now*, but starts a little further back, with rounder lips. At the end of a word you usually see *ouw* or *auw*: *vrouw*, *blauw*.',
          '**oe** (*moe*) is the *oo* of English *food*, but short and tense, with the lips rounded and pushed forward. Before an r it is longer: *boer* (farmer).',
          'English speakers tend to read the letter **u** as “oo”. In Dutch it never is: *doen* (to do) has oe, *dun* (thin) has a short u, *buur* (neighbour) has uu.',
        ],
        examples: [g('oud', 'old'), g('vrouw', 'woman'), g('blauw', 'blue'), g('moe', 'tired'), g('doen', 'to do'), g('dun', 'thin'), g('boer', 'farmer'), g('buur', 'neighbour')],
        glossary: [g('blauw', 'blue'), g('doen', 'to do'), g('dun', 'thin'), g('boer', 'farmer'), g('buur', 'neighbour')],
      },
      {
        type: 'grammar', title: 'ie, uu, oe: three lip shapes',
        instruction: 'Say vier, vuur, voer slowly, one after the other, and feel what moves.',
        body: [
          'Three vowels sit very close together; only the tongue and the lips tell them apart.',
          '**ie** (*ziek*, *lief*): tongue forward, lips spread as in a smile. **uu** (*vuur*): tongue in exactly the same place, lips tightly rounded. **oe** (*voer*): tongue pulled back, lips rounded.',
          'Try it: say *vier* (four), keep your tongue still and round your lips — you get *vuur* (fire). Now pull your tongue back: *voer* (animal feed).',
          'Two words you know run two sounds together: *nieuw* is ie + w, and *mooi* is oo + i.',
        ],
        examples: [g('vier', 'four'), g('vuur', 'fire'), g('voer', 'animal feed'), g('ziek', 'ill'), g('lief', 'sweet, kind'), g('nieuw', 'new'), g('mooi', 'beautiful')],
        glossary: [g('vier', 'four'), g('vuur', 'fire'), g('voer', 'animal feed')],
      },
      {
        part: 'Practise', type: 'drill', title: 'ij or ie? oe or uu?',
        instruction: choose,
        items: [hear('wie', 'wij', 'wie'), hear('zij', 'zij', 'zie'), hear('bui', 'bij', 'bui'), hear('vuur', 'vier', 'vuur', 'voer'), hear('boer', 'boer', 'buur'),
          hear('wij', 'wij', 'wie'), hear('dun', 'doen', 'dun'), hear('voer', 'vier', 'vuur', 'voer'), hear('bij', 'bij', 'bui'), hear('buur', 'boer', 'buur'),
          hear('vier', 'vier', 'vuur', 'voer'), hear('zie', 'zij', 'zie')],
        explanation: 'A bij is a bee, a bui a rain shower. ie, uu, oe: spread lips, round lips with the tongue forward, round lips with the tongue back.',
        glossary: [g('wie', 'who'), g('zie', '(I) see'), g('bij', 'bee'), g('bui', 'shower (of rain)'), g('vier', 'four'), g('vuur', 'fire'), g('voer', 'animal feed'),
          g('boer', 'farmer'), g('buur', 'neighbour'), g('doen', 'to do'), g('dun', 'thin')],
      },
      {
        type: 'drill', title: 'Words you know',
        instruction: 'Listen and type. Remember which spelling each word takes: blij with ij, klein with ei; oud with ou, vrouw with ouw.',
        items: [{ listen: 'het huis' }, { listen: 'de deur' }, { listen: 'klein' }, { listen: 'nieuw' }, { listen: 'mooi' }, { listen: 'Ik ben moe.' },
          { listen: 'Wij zijn blij.' }, { listen: 'De vrouw is lief.' }, { listen: 'Het huis is oud.' }, { listen: 'Zij is niet ziek.' }],
      },
      {
        type: 'drill', title: 'All the new vowels',
        instruction: choose,
        items: [hear('huid', 'huid', 'hout'), hear('leuk', 'Luik', 'leuk'), hear('roos', 'reus', 'roos'), hear('wie', 'wij', 'wie'), hear('voer', 'vier', 'vuur', 'voer'),
          hear('buik', 'buik', 'beuk'), hear('uit', 'uit', 'oud'), hear('buur', 'boer', 'buur'), hear('doen', 'doen', 'dun'), hear('bui', 'bij', 'bui')],
        explanation: 'If two of these still sound alike to you, go back to their page and replay them side by side. It takes weeks, not minutes.',
        glossary: [g('huid', 'skin'), g('hout', 'wood'), g('Luik', 'Liège'), g('leuk', 'nice, fun'), g('reus', 'giant'), g('roos', 'rose'), g('wie', 'who'),
          g('vier', 'four'), g('vuur', 'fire'), g('voer', 'animal feed'), g('buik', 'belly'), g('beuk', 'beech'), g('uit', 'out'), g('boer', 'farmer'),
          g('buur', 'neighbour'), g('doen', 'to do'), g('dun', 'thin'), g('bij', 'bee'), g('bui', 'shower (of rain)')],
      },
      {
        type: 'complete', title: 'Huis, deur, blij',
        instruction: 'These vowels take time: English gives your ear nothing to hold on to. Keep replaying words with ui, eu and uu in every lesson, and say them out loud — your mouth learns them before your ear is sure.',
      },
    ],
  },

  // ——— 3 · after “Waar woon jij?” — consonants ———
  {
    id: 'sounds-consonants',
    after: 'ik-woon',
    image: 'couple-talking',
    title: 'The Dutch g',
    subtitle: 'g and ch, sch, final d and b, v and z, w, r — and the quiet n of -en.',
    pages: [
      {
        part: 'Listen', type: 'grammar', title: 'g and ch: soft in Flanders, hard in the Netherlands',
        instruction: 'Play each word several times. Listen to which voice you get.',
        body: [
          'In Dutch words **g** is never the *g* of English *go*. It is a friction sound made at the back of the mouth, like the *ch* of Scottish *loch* or German *Bach*. **ch** is the same kind of sound, always without voice: *acht* (eight), *nacht* (night). At the end of a word g and ch sound identical: *dag* (day).',
          'How hard it is depends on where you are. **In Flanders** (and the south of the Netherlands) the g is *soft*: voiced, and made further forward, a gentle hiss near the roof of the mouth; ch stays voiceless. **In the north of the Netherlands** it is *hard*: voiceless and scraped further back, near the throat, and g and ch sound the same.',
          'This course uses two computer voices: **Ellen**, a Belgian voice, and **Xander**, a Netherlands voice. Ellen’s g leans towards the softer Flemish g, Xander’s towards the hard one. You cannot choose which voice reads a word, so replay words and listen for the difference. Living in Flanders, aim for the soft g you hear around you.',
        ],
        examples: [g('geen', 'no, not a'), g('groot', 'big'), g('gordijn', 'curtain'), g('Gent', 'Ghent'), g('acht', 'eight'), g('nacht', 'night'), g('dag', 'day')],
        glossary: [g('acht', 'eight'), g('nacht', 'night'), g('dag', 'day')],
      },
      {
        type: 'grammar', title: 'g is not k, sch is not sh',
        instruction: 'Listen to each pair, then say both words.',
        body: [
          'English speakers often turn Dutch g into a k or an English g. That changes words: *goud* is gold, *koud* is cold; *geel* is yellow, *keel* is throat.',
          'Dutch **k**, **p** and **t** are softer than English ones: no puff of air after them. Hold your hand in front of your mouth and say *kat*: you should feel almost nothing.',
          '**sch** is **s + ch**, never English “sh”: *school* is “s-chool”. Only in *-isch* at the end of a word is the ch silent: *logisch* (logical) ends in a plain s, “lo-gies”. The real “sh” sound occurs mostly in borrowed words, such as *douche*.',
        ],
        examples: [g('goud', 'gold'), g('koud', 'cold'), g('geel', 'yellow'), g('keel', 'throat'), g('gat', 'hole'), g('kat', 'cat'), g('school', 'school'), g('schoon', 'clean'), g('douche', 'shower')],
        glossary: [g('goud', 'gold'), g('koud', 'cold'), g('geel', 'yellow'), g('keel', 'throat'), g('gat', 'hole'), g('kat', 'cat'), g('school', 'school'), g('schoon', 'clean'), g('logisch', 'logical')],
      },
      {
        part: 'Practise', type: 'drill', title: 'g or k?',
        instruction: choose,
        items: [hear('koud', 'goud', 'koud'), hear('geel', 'geel', 'keel'), hear('gat', 'gat', 'kat'), hear('graag', 'graag', 'kraag'), hear('goud', 'goud', 'koud'),
          hear('keel', 'geel', 'keel'), hear('kat', 'gat', 'kat'), hear('kraag', 'graag', 'kraag')],
        explanation: 'k stops the air completely; g lets it hiss through. Graag means gladly, a kraag is a collar.',
        glossary: [g('goud', 'gold'), g('koud', 'cold'), g('geel', 'yellow'), g('keel', 'throat'), g('gat', 'hole'), g('kat', 'cat'), g('graag', 'gladly'), g('kraag', 'collar')],
      },
      {
        part: 'Listen', type: 'grammar', title: 'd and b at the end sound like t and p',
        instruction: 'Listen to the end of each word.',
        body: [
          'At the end of a word Dutch takes the voice out of b, d, v, z and g. So a final **d** sounds like **t**, and a final **b** like **p**: *kind* and *oud* end in “t”, *hond* (dog) sounds like “hont”, *web* like “wep”.',
          'The spelling keeps the d or b because it comes back when the word grows: *kind – kinderen* (children), *hond – honden* (dogs), *web – webben* (webs).',
          'So when you hear a final t and are not sure how to write it, think of a longer form of the word: *wachten* keeps its t, *honden* has a d.',
        ],
        examples: [g('kind', 'child'), g('kinderen', 'children'), g('hond', 'dog'), g('honden', 'dogs'), g('het bed', 'the bed'), g('web', 'web'), g('webben', 'webs')],
        glossary: [g('kinderen', 'children'), g('hond', 'dog'), g('honden', 'dogs'), g('web', 'web'), g('webben', 'webs')],
      },
      {
        part: 'Practise', type: 'drill', title: 't or d? p or b?',
        instruction: 'Listen and type. Each item has a word that ends in a t- or p-sound; the spelling comes from what you know about the word.',
        items: [{ listen: 'het kind' }, { listen: 'de hond' }, { listen: 'het bed' }, { listen: 'oud' }, { listen: 'het web' }, { listen: 'de kast' }, { listen: 'ik wacht' }, { listen: 'Hij woont hier.' }],
        explanation: 'kind, hond, bed, oud: written d, heard t. web: written b, heard p. kast, wacht, woont: a real t.',
        glossary: [g('hond', 'dog'), g('web', 'web')],
      },
      {
        part: 'Listen', type: 'grammar', title: 'v and f, z and s',
        instruction: 'Listen for the buzz of v and z.',
        body: [
          '**v** and **z** are voiced, like English v and z; **f** and **s** are not. In Flanders the difference is clear: *vrouw*, *vloer*, *zij* and *ziek* begin with a real v and z.',
          'In the Netherlands many speakers soften v and z at the start of a word towards f and s, so *vier* can sound close to “fier”. You may notice it with the Netherlands voice. It is normal there; in Flanders keep the v and z voiced.',
          'At the end of a word Dutch writes only **f** and **s**, never v or z. When the word grows, the v or z often comes back: *huis – huizen* (houses).',
        ],
        examples: [g('vrouw', 'woman'), g('vloer', 'floor'), g('ziek', 'ill'), g('zitten', 'to sit'), g('huis', 'house'), g('huizen', 'houses')],
        glossary: [g('vier', 'four'), g('huizen', 'houses')],
      },
      {
        type: 'grammar', title: 'w and r',
        instruction: 'Listen to the w and the r in each word.',
        body: [
          'Dutch **w** is not quite English w. In the Netherlands it is made with the upper teeth lightly touching the lower lip, without the buzz of a v. In Flanders it is made with both lips, closer to English w, but without pushing them forward into “oo”.',
          'Keep **w** and **v** apart: *wat* (what) – *vat* (barrel), *wol* (wool) – *vol* (full).',
          '**r** has several standard forms: a rolled or tapped tongue-tip r, common in Flanders; an r at the back of the throat, as in French; and in the Netherlands, after a vowel, a soft r close to the English one. All are correct. What is not correct is dropping it after a vowel, as southern British English does: *waar* and *deur* end in an audible r.',
        ],
        examples: [g('wat', 'what'), g('vat', 'barrel'), g('wol', 'wool'), g('vol', 'full'), g('waar', 'where'), g('deur', 'door'), g('praten', 'to talk')],
        glossary: [g('vat', 'barrel'), g('wol', 'wool'), g('vol', 'full')],
      },
      {
        part: 'Practise', type: 'drill', title: 'w or v?',
        instruction: choose,
        items: [hear('vat', 'wat', 'vat'), hear('wol', 'wol', 'vol'), hear('wel', 'wel', 'vel'), hear('wat', 'wat', 'vat'), hear('vol', 'wol', 'vol'), hear('vel', 'wel', 'vel')],
        explanation: 'v has friction — a buzz between lip and teeth; w has none. Wel means well or indeed, a vel is a sheet of paper.',
        glossary: [g('vat', 'barrel'), g('wol', 'wool'), g('vol', 'full'), g('wel', 'well, indeed'), g('vel', 'sheet; skin')],
      },
      {
        part: 'Listen', type: 'grammar', title: 'The quiet n in -en',
        instruction: 'Listen to the end of each verb: is the n there or not?',
        body: [
          'Most verbs and many plurals end in **-en**: *wonen*, *werken*, *praten*. In everyday speech the final n is often weak or dropped completely: *wonen* sounds like “wone”, *wij praten* like “wij prate”. In the Netherlands this is almost the rule; in Flanders it varies by region and by speaker.',
          'Careful speakers keep the n, especially in Flanders, and the recordings in this course often do too. Either way you hear the final weak “uh” — and that “uh” tells you the word ends in -en.',
          'In writing the n is **always** there. Only the ending -en loses its n: the n of *geen*, *klein* or *in* is always pronounced.',
        ],
        examples: [g('wonen', 'to live'), g('werken', 'to work'), g('praten', 'to talk'), g('slapen', 'to sleep'), g('Wij wonen in Leuven.', 'We live in Leuven.'), g('Jullie praten.', 'You are talking.')],
      },
      {
        part: 'Practise', type: 'drill', title: 'Write the n',
        instruction: 'Listen and type. Write every -en in full, whether you hear the n or not.',
        items: [{ listen: 'Wij wonen in Gent.' }, { listen: 'Jullie werken hier.' }, { listen: 'Zij slapen.' }, { listen: 'Wij praten en koken.' }, { listen: 'Het gordijn is groot.' },
          { listen: 'Waar wachten jullie?' }, { listen: 'de vloer' }, { listen: 'Zij zit op de stoel.' }],
        explanation: 'wonen, werken, slapen, praten, koken, wachten: the written n is always there.',
      },
      {
        type: 'drill', title: 'All the consonants',
        instruction: choose,
        items: [hear('goud', 'goud', 'koud'), hear('vat', 'wat', 'vat'), hear('keel', 'geel', 'keel'), hear('wol', 'wol', 'vol'), hear('graag', 'graag', 'kraag'),
          hear('kat', 'gat', 'kat'), hear('vel', 'wel', 'vel'), hear('koud', 'goud', 'koud')],
        explanation: 'g hisses, k stops; v buzzes, w glides.',
        glossary: [g('goud', 'gold'), g('koud', 'cold'), g('vat', 'barrel'), g('geel', 'yellow'), g('keel', 'throat'), g('wol', 'wool'), g('vol', 'full'),
          g('graag', 'gladly'), g('kraag', 'collar'), g('gat', 'hole'), g('kat', 'cat'), g('wel', 'well, indeed'), g('vel', 'sheet; skin')],
      },
      {
        type: 'complete', title: 'The Dutch g',
        instruction: 'Your g will give you away for a while, and that is fine. Listen for the soft Flemish g around you in Leuven, keep k, p and t without a puff of air, and write every -en in full.',
      },
    ],
  },

  // ——— 4 · after “Ik heb een hond” — schwa and word stress ———
  {
    id: 'sounds-weak-stress',
    after: 'ik-heb',
    image: 'man-dog',
    title: 'The weak “uh” and word stress',
    subtitle: 'de, een, het, -e and -en — and which syllable to lean on.',
    pages: [
      {
        part: 'Listen', type: 'grammar', title: 'The weak vowel: “uh”',
        instruction: 'Listen for the short “uh” in each example.',
        body: [
          'The most common vowel in Dutch is a short, relaxed **“uh”** — the sound of the *a* in English *about* or *sofa*. It is called **schwa**. It only occurs in unstressed syllables, and it is most often written **e**.',
          'You hear it in the small words *de*, *je*, *we* and *ze*: *de* sounds like the *a* of *sofa*, never like “day”.',
          'You hear it in the endings **-e** and **-en**: *grote*, *kleine*, *hebben*. And you hear it in weak syllables inside a word: the *tel* of *sleutel*, the *le* of *telefoon* (te-le-foon).',
        ],
        examples: [g('de hond', 'the dog'), g('je bent', 'you are'), g('een grote kat', 'a big cat'), g('we hebben een fiets', 'we have a bike'), g('de sleutel', 'the key'), g('de telefoon', 'the phone')],
      },
      {
        type: 'grammar', title: 'een and het: the short forms',
        instruction: 'Listen, and read the note about the recordings.',
        body: [
          'The article **een** (a, an) is unstressed, so it is said with schwa: “uhn”, as in *een hond*. In informal writing you sometimes see it spelled **’n**.',
          'When *een* means **one**, it is stressed and keeps its long ee. Writers then put accents on it when the meaning would otherwise be unclear: **één** hond = one dog.',
          '**het** is often reduced to **’t** in speech: *het is mooi* sounds like “’t is mooi”, *op het bed* like “op ’t bed”. In normal writing you always write *het*.',
          'The recordings in this course are careful speech, so they mostly say the full forms. Expect the short ones from people around you.',
        ],
        examples: [g('een hond', 'a dog'), g('één hond', 'one dog'), g('Ik heb een kat.', 'I have a cat.'), g('Het is mooi.', 'It is beautiful.'), g('Het boek is nieuw.', 'The book is new.')],
        glossary: [g('één', 'one'), g('’n', 'een, as written in informal texts'), g('’t', 'het, as written in informal texts')],
      },
      {
        part: 'Practise', type: 'drill', title: 'With or without “uh”?',
        instruction: 'Listen and choose. The only difference is a final “uh” — even when the n of -en is silent, the “uh” is still there.',
        items: [hear('grote', 'groot', 'grote'), hear('klein', 'klein', 'kleine'), hear('lieve', 'lief', 'lieve'), hear('oud', 'oud', 'oude'), hear('jonge', 'jong', 'jonge'),
          hear('nieuw', 'nieuw', 'nieuwe'), hear('mooie', 'mooi', 'mooie'), hear('werken', 'werk', 'werken'), hear('heb', 'heb', 'hebben'), hear('blije', 'blij', 'blije')],
        explanation: 'groot – grote, lief – lieve: the weak “uh” is short, but it is always there. werken and hebben end in “uh” even when you hardly hear the n.',
      },
      {
        part: 'Listen', type: 'grammar', title: 'ze or zee? de or die?',
        instruction: 'Listen to each pair: weak “uh” against a full vowel.',
        body: [
          'Because schwa is weak, English speakers often replace it with a full vowel when they read Dutch. That makes a different word: *ze* (she, they) – *zee* (sea), *me* (me) – *mee* (along), *de* (the) – *die* (that).',
          'Keep the small words small: short, relaxed, unstressed.',
        ],
        examples: [g('ze', 'she, they'), g('zee', 'sea'), g('me', 'me'), g('mee', 'along, with'), g('de', 'the'), g('die', 'that')],
        glossary: [g('zee', 'sea'), g('me', 'me'), g('mee', 'along, with'), g('die', 'that')],
      },
      {
        part: 'Practise', type: 'drill', title: 'Weak or full?',
        instruction: choose,
        items: [hear('zee', 'ze', 'zee'), hear('de', 'de', 'die'), hear('me', 'me', 'mee'), hear('ze', 'ze', 'zee'), hear('die', 'de', 'die'), hear('mee', 'me', 'mee')],
        explanation: 'ze, de, me: a short “uh”. zee, mee: the long ee of nee. die: the ie of ziek.',
        glossary: [g('zee', 'sea'), g('me', 'me'), g('mee', 'along, with'), g('die', 'that')],
      },
      {
        part: 'Listen', type: 'grammar', title: 'Word stress',
        instruction: 'Listen to which syllable is louder and longer.',
        body: [
          'In a Dutch word of two or more syllables, one syllable is **stressed**: louder, longer and with a full vowel. The others are weaker, and often reduced to schwa.',
          '**Most Dutch words stress the first syllable**: *SLEU-tel*, *TA-fel*, *KEU-ken*, *LEU-ven*. Compounds stress their first part: *SLAAP-ka-mer*, *WOON-ka-mer*.',
          'Many borrowed words, especially from French, stress the **last** syllable — and you already know several: *te-le-FOON*, *toi-LET*, *bal-KON*, *gor-DIJN*.',
        ],
        examples: [g('sleutel', 'key'), g('tafel', 'table'), g('keuken', 'kitchen'), g('slaapkamer', 'bedroom'), g('telefoon', 'phone'), g('toilet', 'toilet'), g('balkon', 'balcony'), g('gordijn', 'curtain')],
      },
      {
        type: 'grammar', title: 'be-, ge-, ver-: never stressed',
        instruction: 'Listen: the first syllable is light, the second carries the word.',
        body: [
          'The prefixes **be-**, **ge-** and **ver-** are never stressed, and their e is always schwa. The stress falls on the syllable after them: *be-TA-len* (to pay), *ge-BRUI-ken* (to use), *ver-TEL-len* (to tell).',
          'Say them lightly — “buh”, “ghuh”, “vuhr” — and lean on the next syllable. English speakers tend to say *ver-* like “fair”; it is much weaker than that.',
        ],
        examples: [g('betalen', 'to pay'), g('gebruiken', 'to use'), g('vertellen', 'to tell'), g('beginnen', 'to begin'), g('verkopen', 'to sell')],
        glossary: [g('betalen', 'to pay'), g('gebruiken', 'to use'), g('vertellen', 'to tell'), g('beginnen', 'to begin'), g('verkopen', 'to sell')],
      },
      {
        part: 'Practise', type: 'drill', title: 'Where is the stress?',
        instruction: 'Play each word and choose the stressed syllable: 1 is the first, 2 the second, 3 the third.',
        items: [
          { nl: 'sleutel', task: 'sleu · tel', choices: ['1', '2'], answer: '1' },
          { nl: 'telefoon', task: 'te · le · foon', choices: ['1', '2', '3'], answer: '3' },
          { nl: 'betalen', task: 'be · ta · len', choices: ['1', '2', '3'], answer: '2' },
          { nl: 'keuken', task: 'keu · ken', choices: ['1', '2'], answer: '1' },
          { nl: 'toilet', task: 'toi · let', choices: ['1', '2'], answer: '2' },
          { nl: 'slaapkamer', task: 'slaap · ka · mer', choices: ['1', '2', '3'], answer: '1' },
          { nl: 'gebruiken', task: 'ge · brui · ken', choices: ['1', '2', '3'], answer: '2' },
          { nl: 'balkon', task: 'bal · kon', choices: ['1', '2'], answer: '2' },
          { nl: 'Leuven', task: 'leu · ven', choices: ['1', '2'], answer: '1' },
          { nl: 'vertellen', task: 'ver · tel · len', choices: ['1', '2', '3'], answer: '2' },
          { nl: 'tafel', task: 'ta · fel', choices: ['1', '2'], answer: '1' },
          { nl: 'gordijn', task: 'gor · dijn', choices: ['1', '2'], answer: '2' },
        ],
        explanation: 'Most Dutch words: first syllable. Compounds: first part. be-, ge-, ver-: never. Borrowed words such as telefoon, toilet, balkon and gordijn: often the last. In telefoon the middle syllable is the weak “uh”.',
        glossary: [g('betalen', 'to pay'), g('gebruiken', 'to use'), g('vertellen', 'to tell')],
      },
      {
        type: 'drill', title: 'Write the weak vowel',
        instruction: 'Listen and type. Every “uh” you hear is written e.',
        items: [{ listen: 'de sleutel' }, { listen: 'een grote hond' }, { listen: 'We hebben een kat.' }, { listen: 'betalen' }, { listen: 'gebruiken' },
          { listen: 'vertellen' }, { listen: 'Het is mijn tas.' }, { listen: 'De jonge kat is lief.' }, { listen: 'Ze heeft een nieuwe fiets.' }],
        explanation: 'de, een, -e, -en, be-, ge-, ver-: all with a weak “uh”, all written with e.',
        glossary: [g('betalen', 'to pay'), g('gebruiken', 'to use'), g('vertellen', 'to tell')],
      },
      {
        type: 'drill', title: 'Every sound so far',
        instruction: 'One last round across all four sound lessons. ' + choose,
        items: [hear('maan', 'man', 'maan'), hear('door', 'deur', 'door'), hear('wie', 'wij', 'wie'), hear('hout', 'huid', 'hout'), hear('koud', 'goud', 'koud'),
          hear('grote', 'groot', 'grote'), hear('zee', 'ze', 'zee'), hear('voer', 'vier', 'vuur', 'voer'), hear('vat', 'wat', 'vat'), hear('rok', 'rok', 'rook'),
          hear('buur', 'boer', 'buur'), hear('vies', 'vis', 'vies')],
        explanation: 'Short and long vowels, the vowels English lacks, g and k, w and v, and the weak “uh”: each pair differs in a single sound.',
        glossary: [g('maan', 'moon'), g('door', 'through'), g('wie', 'who'), g('huid', 'skin'), g('hout', 'wood'), g('goud', 'gold'), g('koud', 'cold'), g('zee', 'sea'),
          g('vier', 'four'), g('vuur', 'fire'), g('voer', 'animal feed'), g('vat', 'barrel'), g('rok', 'skirt'), g('rook', 'smoke'), g('boer', 'farmer'),
          g('buur', 'neighbour'), g('vis', 'fish'), g('vies', 'dirty')],
      },
      {
        type: 'complete', title: 'The weak “uh”',
        instruction: 'Small words small, one strong syllable per word: that alone makes your Dutch sound far more natural. Listen for the weak “uh” in every lesson from now on — it is everywhere.',
      },
    ],
  },
];
