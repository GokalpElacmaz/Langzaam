# Everyday-words author brief — Langzaam

Project: the repository root (the folder with package.json). You are one of several authors working in parallel; each
writes the **everyday words** of a fixed list of core lessons, one file per lesson, and nothing else.

## Why

The course teaches about 4,300 words by topic, and a frequency check (OpenSubtitles word list) showed that some of the
most frequent words of Dutch were never taught because no topic brought them in: *gewoon, zoals, ding, manier, plaats,
straks, behalve, tenzij, noemen, bestaan* … They are now folded into existing core lessons as extra vocabulary. Each
lesson gets up to twelve; the app builds the pages (meet the words, write them, a gap, a translation) from your entries.

## Your file

`src/curriculum/everyday/<lessonId>.js`, which exports a list of entries:

```js
export default [
  { id: 'ding', article: 'het', english: 'thing', forms: ['dingen'],
    examples: [
      ['Wat is dit ding?', 'What is this thing?'],                       // 1 — to meet the word: short and clear
      ['Het ding is oud.', 'The thing is old.'],                          // 2 — becomes a gap: the word (with its article) is blanked
      ['Lotte heeft een mooi ding in haar tas.', 'Lotte has a beautiful thing in her bag.', ['…other correct translation…']],   // 3 — translated from English
    ] },
  { id: 'noemen', english: 'to call; to name', forms: ['noem', 'noemt', 'genoemd', 'noemde', 'noemden'], examples: [ … ] },
];
```

- `id` is the Dutch word (the dictionary form: singular noun, infinitive, uninflected adjective). Use `dutch` only
  if the id must differ from the word.
- `article`: de or het for a noun, otherwise leave it out.
- `english`: short and exact. If the course already has a word with the same English meaning, make yours tell them
  apart (“spot; place (informal)” next to an existing “place”). Check with `grep -i "= place" <known file>`.
- `forms`: every other form a learner should recognise from this lesson on, and every form your examples use (plural;
  for a verb the ik and hij forms, and the participle and past forms **only if that grammar has been taught by this
  lesson**; the -e form and comparative of an adjective likewise). A form whose grammar comes later goes in
  `laterForms: { '<lesson id where it unlocks>': ['genoemd'] }` — the perfect is taught in `gisteren`, the simple past
  in `toen`, comparatives in `groter`. A separable verb has only its infinitive and participle as one word.
- `examples`: exactly three different sentences, each using a listed form of the word. The third is the longest and
  uses the grammar this lesson teaches; give `accept` alternatives where another wording is equally correct (the
  checker already accepts jij/je, zij/ze, wij/we, the two orders of a final two-verb cluster, and a time phrase before
  or after the verb).

## The rules

1. **Only taught Dutch.** Every word in your examples must be known by this lesson: its own words, everything earlier,
   and the other everyday words in your file. The validator enforces it. Names only from `names` in
   `src/curriculum/plan.js` (Bram, Lotte, Tom, Emma, Noor, Jonas, Leuven, Gent, Brussel …).
2. **Twelve entries per lesson**, or as many as the lesson has room for (the validator says when a lesson has too many
   extra words). You are given a few more candidates than you need. Drop a candidate when the course already has it
   (`node scripts/word-check.mjs <word> …` prints its owner or NEW), when one of its forms already belongs to another
   word (the validator reports “already belongs to”), or when no natural sentence is possible with the vocabulary of
   that lesson. You may replace a dropped candidate with another very frequent everyday word that is NEW; say so in
   your report.
3. **Natural, correct standard Dutch that sounds normal in Flanders.** jij/je among friends; u from lesson `kunt-u`
   on where the situation asks for it. The sentences live in the lesson's world (Bram, Lotte and their friends in
   Leuven; see `node scripts/reading-brief.mjs <lessonId>` for the lesson's story, words and grammar). English is a
   faithful translation. Adult, calm tone; nothing crude.
4. **Teach the frequent sense.** *gewoon* is first of all “just; simply”, *net* “just (a moment ago)”, *erg* “very”.
   Put a second common sense in the English after a semicolon only if one of your examples shows it.
5. Edit only your own files. Do not generate audio, do not run the unit tests (new sentences have no recordings
   yet), do not commit, do not touch docs. Others are working in the same checkout: if a script crashes on a file
   that is not yours, wait a minute and retry.

## Tools

- `node scripts/reading-brief.mjs <lessonId>` — the lesson's number, level, story, own words and grammar.
- `node scripts/reading-known.mjs <lessonId> > /tmp/known-everyday-<lessonId>.txt` — every word known by then, with
  forms. Grep it while writing; the exact form matters.
- `node scripts/word-check.mjs <word> <word> …` — is a candidate new?
- `node scripts/reading-check.mjs <lessonId> <draft.txt>` — the words of a draft that are not yet introduced (your own
  new words show up there until they are in your file).
- `node scripts/validate-content.mjs <lessonId>` — must end with “Content is valid.” for each of your lessons.

## Final reply

Per lesson: the words you wrote, the candidates you dropped (with the reason) and what replaced them, and any
judgement call.
