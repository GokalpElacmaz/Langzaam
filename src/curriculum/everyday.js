/**
 * Pages for the everyday words of a core lesson (src/curriculum/everyday/<lessonId>.js): meet the words, write
 * them from their meaning, use each in a gap, then translate a sentence with each. The block stands at the end of
 * the Combine part, just before the story. Every page has its own id, so adding words never renames another page.
 */
import { everyday } from './plan.js';
import { cloze } from './practice/build-lesson.js';
import { recallCue } from './recall-cues.js';

const groups = (items, size) => Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, (i + 1) * size));
const head = (word) => [word.article, word.dutch].filter(Boolean).join(' ');

/** The vocabulary entry of an everyday word, as plan.js lists extra vocabulary. */
export const everydayWord = ({ examples, ...word }) => ({ dutch: word.id, ...word });

export function everydayPages(lessonId) {
  const entries = (everyday[lessonId] || []).filter((entry) => entry.examples?.length === 3)
    .map((entry) => ({ word: everydayWord(entry), examples: entry.examples.map(([nl, en, accept = []]) => ({ nl, en, accept })) }));
  if (!entries.length) return [];
  const page = (id, step) => ({ ...step, id: `${lessonId}-everyday-${id}` });
  const gap = (entry) => {
    // An example without a listed form of its word cannot be a gap; the validator reports it.
    try { return cloze({ word: { forms: [], ...entry.word } }, entry.examples[1]); } catch { return { en: entry.examples[1].en, answer: entry.examples[1].nl, accept: entry.examples[1].accept }; }
  };
  return [
    ...groups(entries, 4).map((batch, i) => page(`notice-${i}`, {
      type: 'observe', title: `Everyday words ${i * 4 + 1}–${i * 4 + batch.length}`,
      instruction: 'These words are not about this lesson’s topic: you hear and read them every day. Listen to each word and its sentence, and say both aloud.',
      cards: batch.map((entry) => ({ term: head(entry.word), gloss: entry.word.english, ...entry.examples[0] })),
    })),
    page('recall', {
      type: 'drill', title: 'Write the everyday words',
      instruction: 'Type the Dutch word from its English meaning. Include de or het for every noun.',
      items: entries.map((entry) => ({ en: recallCue(entry.word), answer: head(entry.word), task: 'Type the Dutch word. Include de or het for a noun.' })),
    }),
    page('fill', {
      type: 'drill', title: 'Everyday words in a sentence',
      instruction: 'Complete only the gap using the English sentence. Include the article and any describing words inside the missing phrase.',
      items: entries.map(gap),
    }),
    page('translate', {
      type: 'drill', title: 'Say it with everyday words',
      instruction: 'Translate the complete sentence into Dutch. Each sentence uses one of the everyday words.',
      items: entries.map((entry) => ({ en: entry.examples[2].en, answer: entry.examples[2].nl, accept: entry.examples[2].accept })),
    }),
  ];
}

/** Put the block before the Read part of a core lesson. */
export function addEverydayPages(pages, lessonId) {
  const block = everydayPages(lessonId);
  if (!block.length) return pages;
  const at = pages.findIndex((page) => page.part === 'Read');
  if (at < 0) throw new Error('No Read part for the everyday words: ' + lessonId);
  return [...pages.slice(0, at), ...block, ...pages.slice(at)];
}
