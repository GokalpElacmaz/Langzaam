# Langzaam — a little Dutch, often.

An illustrated Dutch textbook with explicit grammar, typed practice, recorded audio and spaced review.
The available course currently has **218 teaching lessons: 42 core grammar lessons and 176 vocabulary-practice lessons**,
plus **47 speaking and writing lessons** and **4 pronunciation lessons** placed between them (269 in all).
The existing lesson contents are preserved. The book and journey group lessons under **A1, A2, B1 and B2**,
while keeping the seven volumes, lesson IDs and saved progress. Volumes three and four (core lessons 19–30) are
published at B1; volumes five and six (core lessons 31–42) are published at B2, with the one hundred B2
vocabulary-practice lessons placed between them, nine after each grammar lesson.

| Level | Cumulative vocabulary goal | Available lessons | New entries at this level | Cumulative coverage |
| --- | ---: | ---: | ---: | ---: |
| A1 | 500–1,000 | 28 | 582 | 582 |
| A2 | 1,000–1,500 | 28 | 518 | 1,100 |
| B1 | 2,000–2,500 | 50 | 1,085 | 2,185 |
| B2 | 4,000–5,000 | 112 | 2,407 | 4,592 |

Goals include earlier levels. Inflections and revisited entries count once; coverage is vocabulary taught,
not a claim that a learner has mastered it. A2 has reached its **1,000-entry minimum**, and B1 its **2,000-entry
minimum**: twelve grammar lessons plus thirty-eight vocabulary-practice lessons placed between them. B2 has
reached its **4,000-entry minimum** with twelve grammar lessons (31–42) and one hundred practice lessons. Every B2
practice lesson also practises the grammar of the lesson before it: a reminder, two grammar items and two final-round items.

New practice lessons aim for **20 words and 185 answers**, with **15–25 words and 170–300 answers**
allowed for topic size, repetition and difficulty. All 176 practice lessons use 20 entries. A1/A2 lessons have
32 pages and 164 answers before their reading part; from B1 on there is no pointing by reading and no word tiles (the
first example sentences are typed instead), Combine and Write change their page order from lesson to lesson, and
lessons have 29 pages and 179–181 answers before their reading part, with 3,520 vocabulary illustrations. They follow the shape of core lesson 10 (*vandaag*):
Words → Grammar → Combine → Read → Write, getting harder towards the end; where a lesson has an exam-style reading text, it closes the lesson. Every word has three example
sentences: a short one to meet it, a second for gaps and translation, and a longer third one that combines earlier
grammar. Each lesson ends with a final challenge of eight whole-sentence tasks and one long dictation
(the easier gaps, rewrites and translations that used to follow it were removed, as was the dictation of the story). No sentence is spoken more than
four times in a practice lesson. B1 practice topics range from relationships, the bank, the coast and the
farm to work, technology, health, the city, crime, history, the environment and the economy. B2 practice topics
so far: space, personality, medicine, communication, architecture, traditions, social media, justice and rights,
natural disasters, buying a house, the press, wildlife, mental health, religion, modern families, migration,
the First World War, literature, science, anatomy, online fraud, energy, finer emotions, adventure travel,
cycling, the climate, film-making, farming, Belgian paperwork, the mind, working life, insurance, art, university, raising children, growing old,
language, the garage, photography, giving opinions, maths, insects, the building site, sewing, computers, missing
everyday words, birds, the theatre, baking, sleep, fire and emergencies, games, the dentist and optician, the
hairdresser, pets, the factory, the railway, consumer rights, travel abroad, mobility, weather, running a business,
geology, care, neighbours, clubs, wages, fitness, teaching, the emergency room, ethics, gestures and sounds, cooking,
laundry, the vegetable garden, tests and marking, and a long physics and maths series: forces and motion, electricity
and magnetism, light and sound, heat, geometry, arithmetic and algebra, statistics and chance, chemistry, atoms,
calculus, programming, engineering, vectors, optics, measuring, forces and machines, biology, logic and sets, liquids,
electronics, sequences and complex numbers, modern physics, materials and describing graphs. See
[the expansion checkpoint](docs/CURRICULUM-EXPANSION.md).

Every core lesson ends with its hardest work, modelled on app lesson 10 (*Vandaag*): a dictation of real sentences,
a translation round that mixes the lesson with earlier grammar, an arrange page with deliberate traps and a final
round of whole-sentence tasks, a picture question and a long listening item. `tests/lesson-endings.test.js` enforces it.

## Speaking and writing

Every few lessons a short **speaking and writing lesson** asks you to use what you know: describe the objects
around you, your day, a trip, a dilemma, a graph, or explain a physics idea to a pupil. Each one has a speaking
task with a timer and an optional recording, and a writing task with a word target, a few example sentences and a
checklist. Nothing is marked: recordings and texts are saved in **Your notebook** (in this browser, via
IndexedDB `langzaam-notebook`), so you can listen back, rewrite, download and compare later versions. The lessons
live in `src/curriculum/studio.js` and are placed after an anchor lesson; they never change vocabulary counts.

## Open locally

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5173. `npm run build` writes a static release to `dist/`.

## How a lesson works

Each lesson moves through **Words → Grammar → Combine → Read → Write**:

- **Words**: see and hear the targets (ten in a core grammar lesson, usually twenty in a practice lesson), recognise them by reading and by ear, then write and spell them.
- **Grammar**: a real explanation page with tables and audio, followed at once by conjugation tables and
  typed drills. From then on every grammar point is practised combined with everything before it.
- **Combine**: rewrite sentences (make it a question, make it negative, change the subject, start with
  “Vandaag”), and build sentences from word tiles with deliberately tempting spare words.
- **Read**: a dialogue or story that continues Bram and Lotte's life in Leuven, then questions answered in full sentences.
- **Write**: dictation, translation from English, and final review pages grouped by answer format.

Most answers are typed, and the share rises from 60% in lesson 1 to 80–90% later. Capitals and punctuation
never matter; spelling does. jij/je, zij/ze and wij/we are interchangeable as the subject, two verbs at the end
of a dependent clause may come in either order, and a translation may put its time phrase in front or after the
verb. In a dictation a number may be typed in figures or in words (1914, negentienveertien). Sentence tiles accept the
same word orders as a typed translation, unless the page asks for one order. A wrong answer marks the words to check.
After a mistake you can reveal the answers, but you then type them in yourself; if you are sure your answer is right,
“I think my answer is correct” counts it and lists it in your notebook for review.

**Enter always checks the page** and never starts a new line: a sentence box wraps and grows with its text. Only the
boxes that have an answer are checked; an empty box is left alone and is not a mistake until you ask for the answers.
After a check the cursor moves to the next open box, and once the page is right it waits on “Turn the page”, so the
next Enter turns it. On tile, choice and picture pages Enter checks too, and 1, 2, 3 choose a picture. In a dictation
Esc plays the recording again. The free-writing page of a speaking and writing lesson is the one place where Enter
is a line break.

A word recalled from its English meaning gets a distinguishing cue where two course words share a gloss
(`src/curriculum/recall-cues.js`: “town hall (of a city)” / “town hall (of a municipality)”).

All drill pages use one answer format at a time: missing words, complete sentences, word recall/translation, conjugation, or dictation.
Vocabulary gaps include the missing noun's article: `___ is klein.` expects `Het balkon`. The prompt must
not repeat the target elsewhere. English translation cues and grammar base-form cues remain intentional.

## Progress and review

All published lessons are unlocked, preserving the user's chosen access setting; drafts remain unavailable.
Adding practice lessons preserves existing lesson and page IDs and saved progress.
Progress is saved in this browser's IndexedDB (`langzaam-progress`); a copy that an older version left in
`localStorage` (`langzaam-v2`) is moved over the first time the app opens, and `localStorage` remains the fallback
where IndexedDB is not available. There is no account or sync. Settings has **Download my progress** (progress,
preferences and the answers you marked as correct, as one JSON file) and **Restore from a backup file**, which shows
what the file holds and asks before it replaces anything. Notebook recordings are not part of a backup.
Every answer records an encounter for each word in it. For example, “woont” counts for *wonen*.
Correct first attempts schedule a word for 10 minutes, then 1, 3, 7 and 14 days later. A mistake makes the words
that were wrong due again straight away: in a typed sentence those are the words missing from the answer, not every
word of the sentence. **Review** turns due words back into typed sentence tasks drawn from lessons you
have opened, including conjugation rows like “jij ___ (wonen)”. The scheduler is deterministic, with no AI in it.

## Content, validation, agents

- `src/curriculum/plan.js` is the curriculum model: every word, its forms and when each unlocks, the grammar points and the picture descriptions.
- `src/curriculum/lessons/*.js` holds the pages of each lesson. `src/content.js` derives everything else (tracked words, audio corpus).
- `scripts/validate-content.mjs --published` checks the available course; omitting `--published` also audits unfinished drafts. It enforces only introduced Dutch, target recurrence, grammar recurrence, typed share and page shape.
- `src/curriculum/everyday/<lesson-id>.js` holds the **everyday words**: 324 very frequent words that no topic had
  brought in (*gewoon, zoals, ding, manier, straks, behalve, tenzij, noemen, bestaan* …), found by comparing the
  vocabulary with a frequency list. Twelve are folded into each of 27 core lessons as extra vocabulary;
  `src/curriculum/everyday.js` builds their pages (meet the words, write them, a gap, a translation) just before
  the lesson's story. `docs/agent-briefs/everyday-author.md` says how to write them.
- `src/curriculum/practice/` holds the new vocabulary lessons and their reviewed illustration mapping. The
  later A2 picture sheets are hand-drawn SVG, generated by `node scripts/practice-art/build.mjs <topic>`
  (add `--review <folder>` to render a PNG to check them).
- `docs/CURRICULUM.md` covers the principles, story bible, page schema and publishing workflow.
- `.claude/agents/` and `docs/agent-briefs/` hold the illustrator, lesson-author and dutch-reviewer agents that produced the lessons.

Audio uses two synthetic macOS voices, **Ellen** (Belgian Dutch) and **Xander** (Netherlands Dutch), each at
normal and slow speed. In dialogues each character keeps one voice (Bram, Tom and the old man are Xander;
Lotte, Emma and Noor are Ellen). Every other sentence gets one of the voices, picked from its text, so you hear
both accents throughout. Voices and the speaker map live in `src/curriculum/plan.js`; install another Dutch voice
(System Settings › Accessibility › Spoken Content) and add it there to widen the mix. Regenerate with
`node scripts/generate-audio.mjs` (incremental; it also removes unused clips). A human Dutch teacher should
still review the course before any real publication.

## Verify

```sh
npm test                 # learner model, answer checking, validator, audio coverage
npx playwright test      # solves available lessons; checks saved progress, phone width, audio and new pictures
```
