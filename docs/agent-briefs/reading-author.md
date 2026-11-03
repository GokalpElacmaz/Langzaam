# Reading-part author brief — Langzaam

Project: the repository root (the folder with package.json). You are one of several Reading Authors working in
parallel; each writes the **reading part** of a fixed list of lessons, one file per lesson, and nothing else.

The learner is an adult English speaker who moved to Belgium, has worked through the course up to the lesson in
question, and wants to pass a Dutch reading exam (CNaVT and the Flemish inburgering test; also the Dutch
Staatsexamen NT2 and inburgering) and to cope with the written Dutch of daily life: letters from the gemeente, adverts,
contracts, school notes, news, reports. Every lesson gets one reading part: **a text of the kind such exams and such a
life present, with exam-style questions, then two pages that work in Dutch only.**

## The one rule that matters most

**Every Dutch word on these pages must already have been taught by this lesson** — the only exception is a handful of
glossed words in the reading text (at most 3% of its words). The validator enforces this and you cannot argue with it.
Rephrase, never add vocabulary. Proper names are allowed only from `names` in `src/curriculum/plan.js` (Bram, Lotte,
Tom, Emma, Jonas, Noor, Sofie, Karim, Sarah, Claes, Janssens, Leuven, Gent, Brussel, Antwerpen, Oostende, Eupen, België,
Nederland, Vlaanderen, Wallonië, Spanje, Duitsland, Frankrijk …). No other place, person, street, shop or brand name.
Digits (850, 1 juni, 0470 12 34 56, 9,5) are fine: numbers are not words. Use the curly apostrophe ’ (auto’s, ’s avonds).

## Files and tools

- Your file: `src/curriculum/reading/<lessonId>.js`, which must `export default { reading, dutchOnly }` (see the models
  below). It is already imported; the stub there says `export default null`. Do not touch any other file.
- `node scripts/reading-brief.mjs <lessonId>` — the lesson's number, level, story, own words, grammar, Write-part position.
- `node scripts/reading-known.mjs <lessonId> > /tmp/known-<lessonId>.txt` — every word the learner knows by then, with
  article, English and other forms. Grep it while writing (`grep -i "^de brief\|= letter" …`). A2 has ~1,000 entries,
  B1 ~2,000, B2 up to 4,000: there is enough to write real texts, but the exact form matters (a plural or a past tense
  that is not listed is not yet known).
- `node scripts/reading-check.mjs <lessonId> <draft.txt>` — the words of a draft that are not yet introduced, and the
  glossary budget. Draft the text in a temp file and run this until the list is empty or only the glossed words remain.
- `node scripts/validate-content.mjs <lessonId>` — the full check of the lesson with your pages inserted. It must end with
  "Content is valid." (an image warning is fine; the audio test is not your concern).

Models to copy the shape and tone of: `src/curriculum/reading/a1-thuis.js` (A1), `src/curriculum/reading/a2-wonen.js`
(A2), and in `src/curriculum/pilot.js` the entries `b1-milieu` and `wordt-gebouwd` (B1) and `b2-elektriciteit` and
`b2-vloeistoffen` (B2). Read the model of your level fully before writing.

## Schema

```js
export default {
  reading: {
    type: 'reading', title: 'Dutch title',
    instruction: 'English. One line of context (who wrote this, when, why), then how to answer: choose where there are buttons, type a full sentence where there is a box. Say what to watch for.',
    paragraphs: [{ nl: '…', en: '…' }, …],   // the text, one object per paragraph or section; en = faithful English
    glossary: [{ nl: 'exact form used in the text', en: 'meaning (with article/infinitive)' }],   // optional, ≤ 3% of the text's words
    items: [
      { paragraph: 0, nl: 'Question in Dutch', choices: ['…', '…', '…'], answer: '…' },        // choice question: 2–4 short options, exactly one right, no accept
      { paragraph: 0, nl: 'Question in Dutch', answer: 'Full-sentence answer.', accept: ['Short answer.', 'Other correct phrasing.', …] },  // typed
    ],
  },
  dutchOnly: [ { type: 'drill', title, task?, instruction, items: [...] }, { type: 'drill', title, instruction, items: [...] } ],
};
```

Every paragraph needs at least one question. `paragraph` is the 0-based index. The learner's English for a paragraph
opens only when its questions are answered, so questions must be answerable from the Dutch alone.

## What to write, by level

| Level (lesson numbers) | Text length | Text types (alternate Flemish and Dutch settings; institutions by description, never by name) | Questions |
| --- | --- | --- | --- |
| A1 (1–38) | 40–120 words, 2–4 paragraphs. Lessons 1–4 know only 20–100 words: captions, labels, a name card. | a sign, a label, a name badge or simple form, a note on the table, an SMS, a shopping list, a menu or price list, a timetable, a birthday card, a short e-mail from a friend, a card describing a house or a person | 4–6: 2–3 choice (Ja/Nee; pick the right word; who/where), 2–3 typed short answers |
| A2 (39–72) | 120–250 words, 3–5 paragraphs | a letter from school or the gemeente, a rental or job advert, a short news item, instructions for a machine, an e-mail from a colleague, an invitation, a sports-club or shop leaflet, a doctor's appointment letter, an SMS exchange, a recipe | 6–8: 3–4 choice (Waar/Niet waar; what is this text for; who is it for; main point), 3–4 typed |
| B1 (73–132) | 400–600 words, 5–7 paragraphs | a letter from an employer, bank, landlord or insurer, a newspaper article, an information page of the city, a complaint and its reply, a job ad with a reply, a forum post, the minutes of a meeting, a user manual section | 8–12: 4–5 choice (Waar/Niet waar/Staat er niet; what does the writer want; where would you find this; what does a word mean here), the rest typed |
| B2 (133–268) | 600–900 words, 6–9 paragraphs | an opinion piece, a news article with figures, a report of an experiment or project (science lessons: with one deliberate error for the learner to find), an official letter (tax, university, inburgering), an academic text, a summary of a debate, a contract clause explained | 10–14: 5–6 choice (also: the writer's attitude, inference, the meaning of an expression, which statement the writer would agree with), the rest typed |

"Flemish setting": Leuven, Gent, Antwerpen, Brussel, Oostende; kot, waarborg, proficiat, gemeente/stadhuis, the words
the course teaches as Belgian. "Dutch setting": "in Nederland", a Dutch employer, gemeente or school, train travel in
Nederland — same course vocabulary, no Dutch place names (none are in `names`). Alternate between the two across your
lessons and say which you used in your final reply.

The text continues the lesson's story and world (read the story in the brief): its characters write and receive these
texts. Facts must agree with the story bible in `docs/CURRICULUM.md` (Bram drinks coffee, Lotte tea; Max is the dog;
Tom is Lotte's brother, a nurse; Bram is an engineer who gets a job at a Leuven bike company in volume four …).

Questions, exam style: begin with one or two about the text as a whole ("Wat lees je hier?" with the text types as
options, "Voor wie is dit?", "Wat wil Sarah?" — the words tekst, advertentie and schrijver are not taught until B2, and
wanneer and volgens arrive late in A2, so check the known list before using question words), then specific information in text order, then — from B1 — one inference or opinion question and one about a
word or expression in context. Choice options are short (≤ 6 words), all plausible, exactly one correct, and made only
of known words. True/false options are `['Waar', 'Niet waar']` at A1–A2 and `['Waar', 'Niet waar', 'Staat er niet']`
from B1. Typed answers: give the natural full-sentence answer as `answer` and 3–8 `accept` variants (the short answer,
the other pronoun, another word order, with/without the subject). jij/je, zij/ze, wij/we swaps are accepted
automatically; capitals and punctuation never matter; spelling and word order do.

## The two Dutch-only pages

Both are `drill` pages whose items have **no `en`**, **no `choices`** and **no glossary** — typed, Dutch in, Dutch out.
Dutch `task` strings are not vocabulary-checked but must be understandable; the English `instruction` explains them.

- A1–A2, page 1 "Antwoord in een zin": 5–6 Dutch questions about the text or the lesson's world, answered in a full
  sentence (`task: 'Antwoord in een zin'`). Page 2 "Zeg het anders": 5–6 rewrites with one-word cues the instruction
  explains — `niet`, `geen`, `vraag`, `wij`/`hij`/`zij`, `gisteren` (perfect tense), `morgen` (future), `meervoud`
  (plural), `groter` (comparative) — using the grammar this lesson and earlier ones teach.
- B1–B2, page 1 "Welk woord is het?" (`task: 'Noem het woord, met de of het'`): 6 Dutch descriptions or definitions of
  this lesson's own words (and a few older ones), answered with the word and its article (`accept` the bare word and
  "een …"). Page 2 "Zeg het anders": 6 rewrites with the lesson's grammar (passive with door, relative clause, hoe …
  hoe, indirect speech, zou, lijken te, hoewel/zodat …), each with a Dutch task such as `'Zeg het in de lijdende vorm,
  met door'` or `'Zeg het in één zin, met zodat'`, and `accept` for other correct orders.

## Quality

Natural, correct standard Dutch that sounds normal in Flanders: jij/je among friends and family, u in letters from
institutions and from lesson 26 on. Real text conventions: a letter has an opening and a closing, an advert has a price
and a contact, a report has sections. English `en` is a faithful translation, not a summary. Keep the calm, adult
tone of the course. One clearly correct answer per typed item, or list the alternatives.

## Process, per lesson

1. `node scripts/reading-brief.mjs <id>`; read the level model; `node scripts/reading-known.mjs <id> > /tmp/known-<id>.txt`.
2. Draft the Dutch text in `/tmp/draft-<id>.txt`; `node scripts/reading-check.mjs <id> /tmp/draft-<id>.txt`; rewrite until clean.
3. Write `src/curriculum/reading/<id>.js` with the text, English, glossary, questions and the two Dutch-only pages.
4. `node scripts/validate-content.mjs <id>` until "Content is valid." Every "has not been introduced yet" is a word to
   replace (also in `accept` lists and choice options). Re-read your Dutch once as a strict teacher would.
5. Next lesson. Do not stop early: finish every lesson on your list, then reply.

Final reply, one line per lesson: number, id, text type and setting (Flemish/Dutch), word count, questions (choice/typed),
and any judgement call. No need to paste the texts.
