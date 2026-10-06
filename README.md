# Langzaam — a little Dutch, often.

An illustrated Dutch textbook with explicit grammar, typed practice, recorded audio and spaced review.
The available course currently has **106 lessons: 30 core grammar lessons and 76 vocabulary-practice lessons**.
The existing lesson contents are preserved. The book and journey group lessons under **A1, A2, B1 and B2**,
while keeping the seven volumes, lesson IDs and saved progress. Volumes three and four (core lessons 19–30) are
published at B1; volumes five and six (lessons 31–42) remain drafts.

| Level | Cumulative vocabulary goal | Available lessons | New entries at this level | Cumulative coverage |
| --- | ---: | ---: | ---: | ---: |
| A1 | 500–1,000 | 28 | 510 | 510 |
| A2 | 1,000–1,500 | 28 | 494 | 1,004 |
| B1 | 2,000–2,500 | 50 | 1,001 | 2,005 |
| B2 | 4,000–5,000 | 0 | 0 | 2,005 |

Goals include earlier levels. Inflections and revisited entries count once; coverage is vocabulary taught,
not a claim that a learner has mastered it. A2 has reached its **1,000-entry minimum**, and B1 its **2,000-entry
minimum**: twelve grammar lessons plus thirty-eight vocabulary-practice lessons placed between them.

New practice lessons aim for **20 words and 250 answers**, with **15–25 words and 245–300 answers**
allowed for topic size, repetition and difficulty. All seventy-six practice lessons use 20 entries, 38 pages
and 258 answers, with 1,520 vocabulary illustrations; each ends with a final challenge of eight whole-sentence
tasks that mixes the new words with the grammar of the lesson it follows. B1 practice topics range from relationships, the bank, the coast and the
farm to work, technology, health, the city, crime, history, the environment and the economy. See
[the expansion checkpoint](docs/CURRICULUM-EXPANSION.md).

Every core lesson ends with its hardest work, modelled on app lesson 10 (*Vandaag*): a dictation of real sentences,
a translation round that mixes the lesson with earlier grammar, an arrange page with deliberate traps and a final
round of whole-sentence tasks, a picture question and a long listening item. `tests/lesson-endings.test.js` enforces it.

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
never matter; spelling and word order always do. jij/je, zij/ze and wij/we are interchangeable. After a
mistake you can reveal the answers, but you then type them in yourself.

All drill pages use one answer format at a time: missing words, complete sentences, word recall/translation, conjugation, or dictation.
Vocabulary gaps include the missing noun's article: `___ is klein.` expects `Het balkon`. The prompt must
not repeat the target elsewhere. English translation cues and grammar base-form cues remain intentional.

## Progress and review

All published lessons are unlocked, preserving the user's chosen access setting; drafts remain unavailable.
Adding practice lessons preserves existing lesson and page IDs and saved progress.
Progress is saved in this browser's `localStorage` (`langzaam-v2`). There is no account or sync.
Every answer records an encounter for each word in it. For example, “woont” counts for *wonen*.
Correct first attempts schedule a word for 10 minutes, then 1, 3, 7 and 14 days later. A mistake makes it
due again straight away. **Review** turns due words back into typed sentence tasks drawn from lessons you
have opened, including conjugation rows like “jij ___ (wonen)”. The scheduler is deterministic, with no AI in it.

## Content, validation, agents

- `src/curriculum/plan.js` is the curriculum model: every word, its forms and when each unlocks, the grammar points and the picture descriptions.
- `src/curriculum/lessons/*.js` holds the pages of each lesson. `src/content.js` derives everything else (tracked words, audio corpus).
- `scripts/validate-content.mjs --published` checks the available course; omitting `--published` also audits unfinished drafts. It enforces only introduced Dutch, target recurrence, grammar recurrence, typed share and page shape.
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
