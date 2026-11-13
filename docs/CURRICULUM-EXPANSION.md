# Curriculum expansion checkpoint

Updated 2026-10-09. Existing lessons are categorized as A1, A2, B1 and B2 without changing lesson
contents. Eight new A2 practice lessons follow transport, bringing published A2 coverage to its
1,000-entry minimum. Core lessons 19–30 are published at B1, and thirty-eight B1 practice lessons placed
between them bring B1 coverage to its 2,000-entry minimum. The earlier review record remains in [LESSON-REVIEW-2026-10-04.md](LESSON-REVIEW-2026-10-04.md).

## User requirements

Preserve all existing lesson content. Cumulative goals: **A1 500–1,000; A2 1,000–1,500;
B1 2,000–2,500; B2 4,000–5,000 words**. Continue A2 with approximately **20 new entries and
185 answers** per lesson; permitted variation is **15–25 entries and 170–300 answers** (lowered on 2026-11-13). Goals include
prior levels and count inflections/revisits once. Preserve the first lecture’s muted outlined illustrations,
check image meaning and cropping, and keep each exercise page’s answer format consistent.

## Available course

**168 lessons: 30 core grammar lessons and 138 vocabulary-practice lessons.** Every practice lesson has
42 stable page IDs, 247 answers (about 81% typed), twenty target entries, twenty earlier entries for review,
a final challenge of eight whole-sentence tasks and a sixteen-item final round. The builder and validator also support variable topic sizes.

### 2026-11-13: the reading closes the lesson; shorter twenty-word lessons

At the learner's request. The exam-style reading text used to sit between the story and the Write part, so
dictation and translation pages followed it in all 128 lessons that have one. It now closes the lesson, under its
own part, “Exam”, just before the completion page (`addPilotPages` in `src/curriculum/pilot.js`). The Dutch-only
pages still open the Write part, right after the story questions.

Twenty-word lessons were too long (A1–A2: 41 pages, about 243 answers, about 89 minutes). Three page groups were
cut in `buildSequencedLesson`; dictation is unchanged:

- gaps: one round on the second example (`fill-0`, `fill-1`), not a second round on the third;
- “Choose the Dutch sentence” (A1–A2, `recognise-2`, `recognise-3`): removed;
- translation: one round on the third example (`translate-0`, `translate-1`), not a second round on the second.

A1–A2 lessons now have 32 pages and 164 answers before their reading part, B1–B2 29 pages and 179–181. With the
reading part, A1–A2 lessons have 35 pages, 181–186 answers and about 69 minutes. The rules follow: practice
lessons need 25–50 pages and 170–300 answers, and each own target 7 uses (core lessons keep 10). A lesson is
listed as available from 25 pages (was 30). The readings of lessons 43 (`a2-markt`) and 48 (`a2-hotel`) were
made to agree with their stories: the strawberries cost 4 euros and Bram's market messages are dated a Wednesday
after the story; the hotel bathroom has no hair dryer (“Vraag het bij de receptie”).

### 2026-11-03: five more long texts with Dutch-only pages

The B1/B2 reading pilot of 2026-10-29 (`src/curriculum/pilot.js`: one longer text with Dutch questions, then two
pages that work in Dutch only, inserted before the Write part; since 2026-11-13 the text itself closes the lesson) now covers ten lessons. The second batch:

| # | Lesson | Level | Text | Longer text | Dutch-only pages |
| --- | --- | --- | --- | --- | --- |
| 118 | wordt-gebouwd | B1 | a letter from the city about the station works, the diversion and bike theft (408 words) | page 51 of 58 | 52–53 |
| 130 | b1-milieu | B1 | Lotte's eight tips for the neighbourhood paper (422 words) | page 24 of 36 | 25–26 |
| 157 | hoe-meer | B2 | the local paper on the warmest summer and the climate plan (624 words) | page 54 of 61 | 55–56 |
| 208 | b2-elektriciteit | B2 | Noor's lab report on a bulb, a wire and Ohm's law, with one deliberate error (619 words) | page 24 of 36 | 25–26 |
| 251 | b2-vloeistoffen | B2 | Max's lab report on floating, water jets and a lock, with one deliberate error (640 words) | page 24 of 36 | 25–26 |

Every text stays within the vocabulary published before its lesson; the few new words (at most 3%) are glossed on the
page. The Dutch-only pages keep the pilot's two shapes: definitions to name with de or het, and sentences to say
differently with the lesson's grammar. Audio for the new sentences still has to be generated with
`node scripts/generate-audio.mjs`.

### 2026-10-29: no repeated story, no easy end round

At the learner's request, two kinds of page were removed from every lesson, and nothing was added. Practice
lessons no longer have “The story by ear” (it dictated the story the learner had just listened to). The end round
after the final challenge keeps only its long dictation in practice and core lessons alike; its gaps, rewrites and
translations were easier than the pages before them. The `finalRound` data is unchanged because it still steers
which example each word's dictation uses. Practice lessons now have 38 pages and 224 answers (226 in B2). Own
targets now need 10 uses instead of 12 and the repetition ratio may reach 1.95; the rules for earlier targets,
earlier grammar and extra words are unchanged. In 22 core lessons the 1–6 removed items those rules needed (59 in
all) moved, unchanged, to an “Earlier lessons, mixed” page at the end of Combine, before the story. That page has
its own id; pages with their own id take no number, so no later page was renamed.

### 2026-10-07: practice lessons follow lesson 10

Practice lessons used to repeat a handful of sentences up to eleven times (a repetition ratio of 2.4–3.2 spoken
sentences per distinct sentence). Every module now has `thirdExamples` (a longer third sentence per word that
combines earlier grammar and contains the target exactly once) and a 16-item `finalRound` (about five gaps, five
rewrites, five translations and one long dictation). When both keys are present, `buildPracticeLesson` uses the
sequenced layout: notice → pictures → recognise → recall → grammar → gaps → review → arrange → read (story,
questions, dictation) → listen → translate → the longest sentence → final challenge → final round. Dictation picks
the least-used example of each word. Tests keep every lesson at a repetition ratio of at most 1.9, with no sentence
spoken more than four times, and every target in at least twelve texts. Grammar items that copied an example
sentence word for word were rewritten. Modules without the two keys still get the older drill layout.
The end-of-lesson items of core lessons 3, 5, 7, 9, 11, 14 and 22 that repeated the opening example were varied
or lengthened in the same way.

| Level | Available lessons | New distinct entries | Cumulative coverage | Cumulative goal |
| --- | ---: | ---: | ---: | ---: |
| A1 | 28 | 510 | 510 | 500–1,000 |
| A2 | 28 | 494 | 1,004 | 1,000–1,500 |
| B1 | 50 | 1,001 | 2,005 | 2,000–2,500 |
| B2 | 112 | 2,263 | 4,268 | 4,000–5,000 |

Volumes 0 / 1–2 / 3–4 / 5–6 map to A1 / A2 / B1 / B2. Keep volume numbers for the original authoring
rules and saved navigation. `levels.js` defines goals; `levelCoverage` derives published coverage.

### 2026-10-09, later: the twelve B2 grammar lessons

The B2 grammar was never taught: core lessons 31–42 were empty drafts. All twelve are now written, validated and
published (`publishedCoreLessons = 42`), each 58–63 pages and about 600 answers in the lesson-10 shape:

| # | Lesson | Grammar | Story |
| --- | --- | --- | --- |
| 31 | laten | heeft moeten wachten, laten + infinitive, zitten te | Bram’s first day at the bike company |
| 32 | mening | opinions, bovendien / echter / immers, three kinds of linking words | the café debate about a car-free centre |
| 33 | hoe-meer | hoe … hoe, steeds + comparative, zowel … als / niet alleen … maar ook / noch | the hot summer, solar panels, flying or the train |
| 34 | volgens-de-krant | reported speech, backshift, zou for unconfirmed news | a journalist interviews Lotte; the paper prints 540 instead of 450 |
| 35 | had-ik-maar | the past conditional, had … moeten, Had ik maar …!, mocht | Tom’s refused job in Spain, Bram’s years in Brussels |
| 36 | belgie | -heid / -ing / -schap / -er, -baar / -lijk / -loos / on-, compounds | Emma’s cousin Julia from Toronto asks how Belgium works |
| 37 | college | het + infinitive, present participles, iets nieuws / de ouderen / houten | a lecture on the history of Leuven’s student rooms |
| 38 | betoog | aangezien / doordat / dankzij / ondanks, verb-first conditions, spoken vs written | Lotte’s essay on affordable student housing |
| 39 | onderzoek-doen | de door Lotte verzamelde gegevens, het blijkt dat, every er | the survey: 400 participants, results for the promotor |
| 40 | presentatie | lijken te / zou kunnen / waarschijnlijk, the tone of wel / toch / hoor, ten eerste … | Lotte presents her results; the chat afterwards |
| 41 | uitdrukkingen | collocations and idioms, vóórkomen / voorkómen, be- / ver- / ont- / her- | Karim’s idioms at work; Tom’s decision |
| 42 | afstuderen | the future perfect, every tense together, words that point back | graduation and Bram’s speech: “Dit is ons huis.” |

Figures stay consistent across 34, 35, 38, 39 and 40: a kot costs 450 euro a month on average, 5 per cent more than
last year, 520 in the centre and 380 further out; 400 students took part; 62 per cent pay more than a third of their
budget on rent. Belgian facts in 36 are checked: three official languages, communities and regions, ten provinces,
compulsory voting for parliament from 18 (no longer for Flemish municipal elections since 2024), the language border.

**Placement.** The hundred B2 practice lessons sit between the grammar lessons, nine after each (ten after
`uitdrukkingen`), in their original order. **Repetition.** Every B2 practice lesson now lists the grammar of the
lesson before it in `reviewGrammar`, has a reminder line about it (marked `// NEWGRAMMAR`), two extra grammar items
(one gap, one rewrite) and two extra final-round items (one rewrite, one translation) — 251 answers instead of 247.
**Earlier uses removed.** Practice sentences that used B2 grammar before it was taught were rewritten (hoe … hoe in
`b2-socialemedia`, `b2-wildernis`, `b2-woningmarkt`; past conditionals and wishes in `b2-avontuur`, `b2-ruimte`,
`b2-wetenschap`, `b2-woningmarkt`; zou-reporting in `b2-recht`). New core vocabulary avoids every word a later
practice lesson owns (e.g. *stijgend* belongs to `b2-analyse`, *onvriendelijk* to `b2-buren`), and derived forms
(*waarheid, eetbaar, taalgrens, lachend, gebouwde, stellen* …) are unlocked through each vocabulary file’s `forms`.

**Pictures.** New scenes in `scripts/practice-art/scenes.mjs` (built with `build-scenes.mjs`, reviewed at 2×):
meeting, cafe-debate, traffic, wind-turbines, recycling, forest, newspaper, interview, crossroads, tom-spain,
belgium-map (drawn from real coordinates: outline, language border, Brussels, the German-speaking east), parliament,
voting, lecture-hall, essay, survey, chart (rents rising 5 per cent a year from a zero baseline), presentation,
speech-bubbles and graduation (no caps and gowns: Flemish proclamations do not use them).

**Studio.** A last speaking and writing lesson follows `afstuderen` (`studio-toespraak`): give a speech, then write
the next chapter with every tense — 47 studio lessons in all.

### 2026-10-09: B2 reaches 4,000, and speaking and writing lessons

Thirty-eight more B2 practice lessons bring B2 to **100 practice lessons, 2,000 entries and 4,005 cumulative**, past
the 4,000 minimum. Technical topics for a physics and maths tutor or engineer: chemistry (`b2-chemie`), atoms and nuclei (`b2-atoom`),
calculus (`b2-analyse`), programming (`b2-programmeren`), engineering (`b2-techniek`), teaching (`b2-lesgeven`), the
factory (`b2-fabriek`), vectors
(`b2-vectoren`), optics (`b2-licht`), measuring (`b2-meten`), forces and machines (`b2-krachten`), geology
(`b2-geologie`), biology (`b2-biologie`), logic and sets (`b2-logica`), liquids and gases (`b2-vloeistoffen`),
electronics (`b2-elektronica`), sequences, counting and complex numbers (`b2-reeksen`), modern physics
(`b2-moderne`), materials (`b2-materiaal`) and describing graphs and trends (`b2-trends`). General topics: neighbours (`b2-buren`), clubs
(`b2-vereniging`), wages (`b2-loon`), the emergency room (`b2-spoed`), the railway (`b2-spoor`), consumer rights (`b2-consument`), fitness (`b2-conditie`), the weather forecast (`b2-weerkunde`), running
a business (`b2-onderneming`), care (`b2-zorg`), travel abroad (`b2-buitenland`), mobility and driving
(`b2-mobiliteit`), ethics (`b2-ethiek`), gestures and sounds (`b2-gebaren`), cooking techniques (`b2-koken`), laundry
(`b2-was`), the vegetable garden (`b2-moestuin`) and tests and marking (`b2-toetsen`). Every picture was reviewed at
2× for scientific correctness: water jets from a tank follow range 2√(depth·height); stress–strain curves, discharge
curves and wave packets are plotted from their formulas; Venn diagrams, truth tables, |3 + 4i| = 5 and the unit
circle are exact. `tests/practice-prompts.test.js` now rejects a cloze whose answer appears elsewhere in the
same sentence; several lessons were reworded for it.

**Speaking and writing lessons** (`src/curriculum/studio.js`, track `studio`) are inserted after an anchor lesson
about every five lessons, 46 in total from A1 to B2. Each has a timed speaking task (optionally recorded with
MediaRecorder) and a writing task with a word target, example sentences in known Dutch and a self-check list. They
are not marked: recordings and texts are kept in the browser (IndexedDB `langzaam-notebook`, drafts in
`localStorage`) and shown on the **Your notebook** page, where they can be replayed, rewritten and downloaded. They
add no targets, so they never change vocabulary counts; `tests/levels.test.js` and `tests/learning.test.js` skip them.
Early prompts are simple (describe the objects around you, your day); later ones ask for a dilemma, a recipe, an
explanation of a physics idea for a pupil, a graph, and a letter to yourself about your progress.

Proper names added to `names` in `plan.js` for these lessons: Zwitserland, Zürich, Toronto, Darwin, Euclides, Pi,
Sanne, Socrates, Kant, Pythagoras, Gauss, Fibonacci, Einstein and Schrödinger. *Melkweg* is not a name there,
because `b2-ruimte` teaches it as a word.

### 2026-10-08, third batch: physics and maths

Seven B2 practice lessons for a learner who works in physics and maths: forces and motion (`b2-beweging`),
electricity and magnetism (`b2-elektriciteit`), light, sound and waves (`b2-golven`), heat and states of matter
(`b2-warmte`), geometry (`b2-meetkunde`), arithmetic and algebra (`b2-algebra`: *plus, min, maal, gedeeld door,
macht, kwadraat, priemgetal* …) and statistics and chance (`b2-kansen`). B2 now has 62 practice lessons, 1,240
entries and 3,245 cumulative; 755 entries remain to the 4,000 minimum.

Many obvious words were not available:

- *Temperatuur, stijgen and dalen* belong to the hoe-meer draft.
- *Oplossing and gelijk* belong to mening.
- *Gemiddelde and procent* belong to volgens-de-krant.
- *Percentage, steekproef and tabel* belong to onderzoek-doen.
- *Rollen* is already a form of *rol*.
- *Glijden*'s forms belong to *uitglijden*.

Separable targets whose stems belong to other words (*aantrekken*, *optellen*, *afronden*) are only taught in their unsplit forms.

The illustrations were checked for physical and mathematical correctness as well as clarity. Examples:

- Projectile positions lie on a parabola with equal horizontal spacing.
- Compressions in the sound wave line up with the pressure peaks.
- Refraction into water follows Snell's law.
- The prism bends violet most.
- The °C and K scales are drawn to scale.
- Compass needles stand in the centre of the circle they draw.
- Maxima and minima sit at the curve's real extremum.

Meters use Belgian decimal commas.

### 2026-10-08, second batch: ten more B2 practice lessons and a picture review

Ten more B2 practice lessons: everyday words the course was still missing (`b2-basis`: *kleur, dochter, lijst,
dezelfde, zelfs, meestal, precies, ooit, opnieuw* …), birds (`b2-vogels`), the theatre (`b2-theater`), baking
(`b2-bakken`), sleep (`b2-slaap`), fire and emergencies (`b2-brandweer`), games (`b2-spellen`), the dentist and the
optician (`b2-tandarts`), the hairdresser (`b2-kapper`) and pets (`b2-huisdieren`). B2 now has 55 practice lessons,
1,100 entries and 3,105 cumulative; 895 entries remain to the 4,000 minimum.

Picture quality comes before the number of lessons. Every sheet made since 2026-10-07 was reviewed cell by cell at
double size, and these faults were fixed:

- standing figures with three arms;
- hands and held objects floating with no arm;
- hats, trophies, braces and hair that sat beside the head instead of on it;
- chessboards standing upright instead of lying on a table;
- a hairdryer blowing away from the hair;
- a single raised finger that read as a rude gesture;
- props that did not show the word (a candle for *vonk*, a black ruin for *smeulen*, a blob for an ear).

Tools added for this work:

- `man`/`woman` take `hide: 'front' | 'back' | 'both'` to leave out an arm;
- `reach` in `kit.mjs` draws an arm from the right shoulder to a hand at a given point, and `shoulder` in `lib.mjs` returns that shoulder;
- `bust` has a `bald` style;
- `kit.mjs` adds `mirror`, `bowing`, `suitcase`, `wheelchair`, `rollator`, `dogSide`, `cyclist`, `toddler`, `sitDog` and `slide`.

When drawing a new sheet:

- give every held object an arm that starts at a shoulder;
- check that anything worn touches the head;
- view the sheet at full size, not only as thumbnails.

### 2026-10-08 batch: ten more B2 practice lessons

Ten more B2 practice lessons in the sequenced layout: growing old and care (`b2-ouderen`), talking about language
(`b2-taal`), the car and the garage (`b2-garage`), photography (`b2-fotografie`), adjectives for giving an opinion
(`b2-oordelen`: *prachtig, raar, saai, handig, logisch* …), maths (`b2-wiskunde`), insects (`b2-insecten`), the
building site (`b2-bouwwerf`), sewing and knitting (`b2-naaien`) and computers (`b2-computer`). Several everyday words
turned out to be missing from the course (*kleur, fout, letter, alleen, meisje, dood, zoon, dochter, veilig*) and
are worth placing in a later module. The language and maths sheets are the first to draw letters and numbers as text.

### 2026-10-07 batch: five more B2 practice lessons

Five B2 practice lessons were written directly in the sequenced lesson-10 layout: working life (`b2-loopbaan`),
insurance and a leak (`b2-verzekering`), art, auctions and forgeries (`b2-kunst`), university in Ghent
(`b2-universiteit`) and raising children (`b2-opvoeding`). Each has twenty new entries, `thirdExamples`, a
16-item `finalRound`, a final challenge and its own illustration sheet. The sheets share props from
`scripts/practice-art/kit.mjs`. Inflected forms must not collide with existing entries (for example,
*verkoop* is already a noun, so it is not listed as a form of *verkopen*).

### 2026-10-06 batch: thirty B2 practice lessons

B2 starts while core lessons 31–42 are still drafts, so every B2 practice lesson is volume 5 with
`after: 'is-gebouwd'` (the last published grammar lesson) and reviews published grammar only: the passive in
all tenses, relative clauses, hoewel/zodat, time conjunctions, om … te and advice with zou. Topics: space,
personality, medicine, communication, architecture, traditions, social media, justice and rights (`b2-recht`),
natural disasters (`b2-rampen`), buying a house (`b2-woningmarkt`), the press (`b2-media`), wildlife
(`b2-wildernis`), mental health (`b2-mentaal`), religion (`b2-religie`), modern families (`b2-gezin`), migration
(`b2-migratie`), the First World War (`b2-oorlog`), literature (`b2-literatuur`), science (`b2-wetenschap`), anatomy
(`b2-anatomie`), online fraud (`b2-fraude`), energy (`b2-stroom`), finer emotions (`b2-gevoelens`), adventure travel
(`b2-avontuur`), cycling (`b2-koers`), the climate (`b2-klimaat`), film-making (`b2-film`), farming (`b2-landbouw`),
Belgian paperwork (`b2-gemeente`) and the mind (`b2-brein`). They follow the B1 rules below; every practice lesson
has exactly twenty entries (`tests/learning.test.js`), so `b2-ruimte` dropped *krater* to keep *ruimte*. `tests/levels.test.js`
checks that published B2 lessons are practice lessons only until the B2 grammar drafts are finished.
The tokenizer splits on hyphens, so hyphenated entries such as *burn-out* cannot be taught yet. Words owned by the
drafts stay off limits even when a topic needs them: *hart* (uitdrukkingen), *energie* and *zonnepaneel* (hoe-meer),
and the political core of *België* (koning, regering, parlement, partij, stemmen, wet), which is why B2 practice has
no politics lesson yet.

### 2026-10-06 batch: thirty-eight B1 practice lessons

Each B1 practice lesson sits after the core lesson whose grammar it revisits (`after`), so a learner meets it
right after that grammar. Every one has twenty new entries (checked with `node scripts/word-check.mjs`, which
also refuses words owned by the drafts 31–42), two contexts per entry, twenty grammar tasks (ten rewrites, ten
gaps), an eight-line story continuing the story bible, eight questions and an eight-item final challenge in
`src/curriculum/practice/final-challenges.js`. All Dutch stays within the vocabulary published before the
anchor lesson. Each has a hand-drawn twenty-picture sheet in `scripts/practice-art/<topic>.mjs`.

| Module | After | Title | Grammar revisited (first four) |
| --- | --- | --- | --- |
| b1-relaties | hem-haar | Sofie gaat trouwen | object-pronouns, indirect-object, van-voor-bij, perfect-hebben |
| b1-school | hem-haar | Een dag op de school van Noor | object-pronouns, indirect-object, perfect-hebben, separable |
| b1-meubels | op-de-kast | Een zetel voor Tom | position-verbs, place-prepositions, er-daar-place, object-pronouns |
| b1-kamperen | op-de-kast | Een weekend op de camping | position-verbs, place-prepositions, object-pronouns, separable-perfect |
| b1-bank | hoeveel-kost | Geld op de bank | numbers-big, dates, er-quantity, indirect-object |
| b1-zee | hoeveel-kost | Een dag aan zee | er-quantity, numbers, object-pronouns, position-verbs |
| b1-cultuur | wachten-op | Emma speelt toneel | verb-preposition, er-preposition, waar-preposition, object-pronouns |
| b1-weer | wachten-op | Een jaar met de weerman | verb-preposition, waar-preposition, object-pronouns, position-verbs |
| b1-voetbal | wachten-op | De finale in het stadion | verb-preposition, waar-preposition, object-pronouns, perfect-hebben |
| b1-studie | terwijl | Een nieuw semester | time-conjunctions, hoewel-zodat, of-whether, verb-final |
| b1-landschap | terwijl | Wandelen in Wallonië | time-conjunctions, hoewel-zodat, verb-final, perfect-hebben |
| b1-keuken | om-te | Koken voor vrienden | om-te, hoeven-te, demonstratives, time-conjunctions |
| b1-lichaam | om-te | Tom in de sportschool | om-te, hoeven-te, demonstratives, reflexive |
| b1-ongeluk | had-gedaan | Uitgegleden op het ijs | pluperfect, indefinite-pronouns, niet-meer, perfect-zijn |
| b1-boerderij | had-gedaan | Een weekend op de boerderij | pluperfect, indefinite-pronouns, niet-meer, perfect-hebben |
| b1-kantoor | kunt-u | Op kantoor in Brussel | time-conjunctions, hoewel-zodat, verb-final, position-verbs |
| b1-klachten | kunt-u | Het apparaat is kapot | formal-u, polite-zou, modal-particles, pluperfect |
| b1-gezondheid | kunt-u | Bij de huisarts | formal-u, polite-zou, modal-particles, reflexive |
| b1-verbouwen | kunt-u | Het huis wordt verbouwd | formal-u, polite-zou, modal-particles, perfect-hebben |
| b1-luchthaven | als-ik-rijk-was | Op de luchthaven | hypothetical-zou, advice-zou, wishes, pluperfect |
| b1-emoties | als-ik-rijk-was | Wachten op het cijfer | hypothetical-zou, advice-zou, wishes, reflexive |
| b1-dieren | als-ik-rijk-was | Dieren van de wereld | comparative, superlative, relative-clause, hypothetical-zou |
| b1-mode | als-ik-rijk-was | Iets moois voor het feest | hypothetical-zou, advice-zou, wishes, adjective-e |
| b1-verkeer | sollicitatie | Met de auto naar Brussel | pluperfect, indefinite-pronouns, niet-meer, perfect-hebben |
| b1-werk | sollicitatie | Het bedrijf waarvoor Bram solliciteert | relative-preposition, relative-wat-waar, relative-clause, formal-u |
| b1-technologie | sollicitatie | Een laptop voor meneer Claes | relative-preposition, relative-wat-waar, formal-u, separable-perfect |
| b1-economie | sollicitatie | Een goed jaar voor het bedrijf | relative-preposition, relative-wat-waar, relative-clause, formal-u |
| b1-post | wordt-gebouwd | Post voor Lotte | object-pronouns, indirect-object, van-voor-bij, perfect-hebben |
| b1-gereedschap | wordt-gebouwd | Een gat in de muur | position-verbs, place-prepositions, imperative, object-pronouns |
| b1-materialen | wordt-gebouwd | Waarvan is het gemaakt? | passive-present, passive-past, comparative, adjective-e |
| b1-fiets | wordt-gebouwd | Een nieuwe fiets voor Lotte | passive-present, passive-past, impersonal-passive, relative-clause |
| b1-feestdagen | is-gebouwd | Van Sinterklaas tot Pasen | object-pronouns, indirect-object, reflexive, perfect-hebben |
| b1-stad | is-gebouwd | Een dag in Gent | passive-present, passive-past, passive-perfect, passive-modal |
| b1-misdaad | is-gebouwd | Er is ingebroken | passive-present, passive-past, passive-perfect, passive-modal |
| b1-geschiedenis | is-gebouwd | Een zondag in het museum | passive-past, passive-perfect, passive-present, pluperfect |
| b1-milieu | is-gebouwd | Een groener huis | passive-modal, passive-present, passive-perfect, state-vs-action |
| b1-muziek | is-gebouwd | Een band in de garage | passive-past, passive-perfect, passive-present, relative-clause |
| b1-voeding | is-gebouwd | Een week gezond eten | passive-present, passive-modal, comparative, superlative |

### 2026-10-05 batch: eight A2 topics after transport

All eight are anchored after `die-dat` (volume 2) and appended after `a2-onderweg`, so no earlier lesson’s
scheduled reviews change. Each has twenty new entries, two contexts per entry, twenty grammar tasks
(ten complete rewrites, ten gaps), an eight-line story continuing the story bible and eight questions.
All Dutch stays within published vocabulary and forms; the validator confirms every target has 12+ uses.

| Module | Topic | Grammar revisited |
| --- | --- | --- |
| a2-dieren | Farm and zoo animals | plurals, er is/zijn, relative clauses, comparatives |
| a2-beroepen | Jobs and work | job names without een, als, zullen, relative clauses |
| a2-karakter | Character and feelings | adjective endings (-en adjectives), comparisons, reflexive voelen |
| a2-koken | Cooking and quantities | imperative, participles, gram/liter after numbers |
| a2-verzorging | Body and personal care | reflexive scheren/wassen/aankleden, pijn hebben in |
| a2-tuin | The garden | perfect with hebben vs zijn (groeien), water geven, relative clauses |
| a2-onweer | Weather and the sky | het-weather verbs, zullen forecasts, als-inversion |
| a2-sport | Sport and a match | modal + infinitive, perfect participles, goed → beter |

Two draft-lesson extras move earlier as their first introduction, as oma/opa/ontbijt did before:
`eerlijk` (had-gedaan) and `bakken` (hem-haar). Their later forms stay deferred to the original lessons.
Homographs were avoided rather than tracked: `voeren` was replaced by `poot` (its forms collide with the
draft `uitvoeren`), present `groei/groeit` stay with `opgroeien`, hair sentences avoid `haar`, and the
comparative `hoger` (deferred to a draft) became `beter`.

The 160 pictures are hand-drawn SVG sheets in the first lesson’s flat, muted, grainy style, built by
`scripts/practice-art/build.mjs` from one module per topic (`animals`, `jobs`, `character`, `cooking`, `care`,
`garden`, `weather`, `sport`). Bram and Lotte reuse man.svg / woman.svg path data; the old man and Noor reuse
old-man.svg and child.svg. Each sheet is a 4 × 5 grid of 400 × 300 cells (no crop table needed) and was
reviewed at full size and at lesson thumbnail size; `art.js` lists each cell’s description.

Corrections to earlier practice lessons in this batch: the clothing superlative now names the blue coat,
which the story makes the cheaper one; the hotel receptionist no longer asks for “de identiteitskaart” in
direct speech, and Bram puts his bag in the cupboard instead of “having” it there; the digital story now
says whose battery is empty.

### Earlier batches

Eleven additions in the current A1→A2/A2 batch provide **220 lesson targets, 2,750 answers and 220 illustrations (217 net new published entries: oma, opa and ontbijt move earlier from core grammar lessons)**:

| Module | Anchor | Topic |
| --- | --- | --- |
| a2-wonen | gisteren | Housing and renting |
| a2-familie-feest | gisteren | Extended family and celebrations |
| a2-markt | gisteren | Fruit, vegetables and market purchases |
| a2-restaurant | omdat | Ordering and paying for a meal |
| a2-vrije-tijd | omdat | Hobbies, sport, music and culture |
| a2-hotel | omdat | Reservations, rooms and hotel requests |
| a2-huishouden | ik-sta-op | Household chores |
| a2-kleding-kiezen | groter | Clothing details and comparisons |
| a2-buiten | toen | Outdoors and past-tense stories |
| a2-afspraak | ik-voel-me | Health vocabulary and changing appointments |
| a2-digitaal | die-dat | Devices, messages and digital tasks |

All forty-two core grammar lessons are published. There are no drafts left. Vocabulary counts are editorial coverage measures, not CEFR certification or evidence of spontaneous speaking ability.

## Earlier verification and assets (47-lesson checkpoint)

- All 47 available lessons pass content validation.
- `npm test`: **37 passed** on the final 47-lesson snapshot, including content validation, complete audio coverage, prompt consistency and bookmark migration.
- `npm run build`: passed after the final corrections (17.09 seconds). The existing large-JavaScript-chunk warning remains.
- Full browser walkthrough: **10 passed (6.0 minutes)** across all 47 lessons. After the last grammar wording/accepted-answer edits, 3 focused checks passed (18.3 seconds). All sixty digital/hotel/market phone crops were visually reviewed. The market crop correction passed a focused image check.
- Audio is complete: **97,994 verified recordings for 48,764 Dutch texts** (2026-10-09; the last run generated 5,886). No audio job is running.
- All **580 practice illustrations** are installed in `public/images/practice/`; `art.js` stores reviewed row/column crop bounds and original sheet aspect ratios. `Illustration.jsx` clips the SVG viewport to prevent neighbouring cells appearing. All outdoors, digital, hotel and market phone crops have been visually reviewed. Screenshots: `/tmp/langzaam-a2-shots`.
- Image-generation prompts and current-batch source IDs: `docs/image-prompts/a2-batch-2026-10.md`, `a2-restaurant-health.md`, `a2-hobbies.md`, `a2-outdoors.md`, `a2-digital.md`, `a2-hotel.md`, `a2-market.md`. Originals live under `~/.codex/generated_images/01a0f8b8-7c60-7c90-8b99-755f7881dc27/`.
- Image corrections already made include apartment versus storey, gate versus fence, uncle/aunt family relationships, cold versus sneezing, and course-order highlights on restaurant dishes.

## Shared behaviour and authoring rules

- `practice/entry.js` creates authored entries with two example contexts. `build-lesson.js` builds practice pages from those examples, twenty grammar tasks, eight story lines and eight comprehension questions. Optional `extraTranslations` add authored complete-sentence retrieval for smaller topics; see the authoring guide.
- Digital vocabulary examples avoid leaving a relative die/dat directly beside a hidden target noun; relative clauses remain in grammar practice and in sentences where their antecedent is an earlier word.
- Whole-noun recall hides articles, quantity/adjective modifiers and unambiguous possessive determiners. Explicit `example.gap` spans are validated. Grammar gaps and full-sentence rewrites are on separate pages. The former third arrangement page is now an aloud example page, retaining its saved page ID.
- Tokenization now keeps apostrophe plurals intact, with straight and curly apostrophes handled equally. `paprika’s` no longer credits the unrelated later time-expression word `’s`. Existing `foto’s` and `collega’s` forms are explicitly declared and stay deferred until their original lessons; regression tests are in `tests/text.test.js`.
- Arrangements accept only alternative sentences using exactly the supplied tiles; typed translations retain equivalent alternatives. Regression tests are in `tests/practice-prompts.test.js`.
- `integrate.js` moves word ownership to its earliest introduction and defers later inflections to their original lessons. Every practice target must be new at its anchor. `woning` and `uitnodiging` are separate nouns, no longer forms of `woningnood` and `uitnodigen`.
- Encounter tracking distinguishes contextual homographs such as shower/showering, bicycle/cycling, fog/missing, and open/opening. Avoid casually adding split verb forms that collide with nouns/adjectives; use joined forms where needed and review tracking if new ambiguity arises.
- Thirty mixed core drill pages have been split by response format, adding 68 focused pages and retaining all 12,741 course answers. Original page IDs and per-item recall IDs are preserved; numeric bookmarks migrate via sourceIndex and navigation now saves positionStepIds. Grammar accuracy corrections and sources are in the review record.
- All published lessons remain available regardless of completion sequence. Saved lesson/page IDs stay stable. The word collection reveals later forms only when their lesson is opened.
- Header/sidebar volume reflects the open lesson. First-stage journey text now says over 500 entries.
- Keep Dutch vocabulary and grammar within what is taught by the insertion point. Validator output checks that boundary, recurrence, illustration existence and answer counts; it does not certify natural language quality.

## Current verification

- 2026-10-05: all 56 available lessons pass content validation (`--published`); `npm test` 42 passed;
  `npx playwright test` 12 passed (7.2 minutes), solving every published lesson, loading every new picture
  at phone width and checking the level goals; `npm run build` passed (the large-chunk warning remains).
- Audio: 2,252 new recordings; 29,474 verified for 14,602 Dutch texts in two voices; 14 unused removed.
- A before/after snapshot of every lesson's title, targets, steps, reviews and introduced words showed no
  change to any pre-existing lesson except the intended corrections listed above, plus the two drafts
  (hem-haar, had-gedaan) that no longer first introduce bakken and eerlijk.

## Next work

1. A2 has reached 1,004 entries. Further A2 topics (for example furniture once lesson 20 introduces
   liggen/zetten/hangen, holidays, media, services) can take it towards 1,500 before B1 begins.
2. Keep existing lesson text and exercises intact. Append new modules after current A2 practice to
   preserve the earlier review schedule, or explicitly preserve review selections if inserting elsewhere.
3. Use 15–25 entries and 245–300 answers as the authoring bounds; 20/250 remains the default.
4. Keep README and curriculum counts current. Do not alter imported source, public assets or the audio
   manifest during a full browser walkthrough: Vite reload can reset typed answers.

## Commands and repository cautions

- Content: `node scripts/validate-content.mjs` (with no drafts left, the full audit and `--published` check the same lessons).
- Audio: `caffeinate -i node scripts/generate-audio.mjs` with approved escalation for macOS speech. The incremental job verifies existing recordings, retries failures, writes the manifest and prunes unused clips.
- Checks: `npm test`, `npm run build`, `npx playwright test` (browser needs approved escalation), `git diff --check`.
- Work is local; no commit, push or publishing requested. Preserve pre-existing dirty changes and `package-lock.json`. Avoid printing full status because thousands of audio files are untracked.
- Do not spawn subagents unless explicitly requested by the user or applicable instructions.

## Earlier illustration provenance

The eighteen first-stage sheets were generated under `~/.codex/generated_images/01a0ecd1-6eab-75f3-a4f2-af92a9969ad8/`. Filenames use `exec-` plus the following ID plus `.png`:

| Installed sheet | Generated source ID |
| --- | --- |
| home | ed75fabd-c800-4fb8-9a27-50a85702539f |
| clothing | e260b305-714e-450c-aff7-b61d498ae01c |
| colours | 615e7ba5-dda9-4e82-85e7-718bbf1e1f0c |
| food | 0a3cb12a-d72a-49db-b164-f40a50655ec7 |
| actions | 44198067-6485-452a-a0f9-24e237319e0c |
| places | 0a12856c-d1b8-4aec-9493-be9e7061eadc |
| household | 1505e512-d39d-49e7-b1c4-d85ed6918d88 |
| personal | e792b56d-e6f4-46be-bb9b-0ecd02289dfb |
| body | 54a4e633-ef77-44ed-8cc9-8386c6b09c1c |
| weather | ec1ff566-832c-4cb2-b362-0479bb832477 |
| shopping | 9a3f2734-6fc4-49a4-b761-4e7337b13c1c |
| numbers | dcc5f1b6-4cf4-4ab8-bce7-86605121ec3a |
| calendar | 6f16adf4-8980-4fc3-a6ef-05b71eeac165 |
| directions | 154303db-6751-474f-a4c4-597a5afc75c2 |
| routines | ab6796aa-4957-474c-83f1-ec34abed2258 |
| school | 21091e44-e2e9-4073-87cd-9d6a18352289 |
| travel | 4a234004-bac2-42e0-96b0-0d8475a570e6 |
| descriptions | e647bff5-d844-413f-99a8-1ff2c7621d74 |

