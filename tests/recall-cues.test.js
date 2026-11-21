import test from 'node:test';
import assert from 'node:assert/strict';
import { itemModel, lessons, wordById } from '../src/content.js';
import { acceptedAnswers } from '../src/curriculum/answers.js';
import { recallCues } from '../src/curriculum/recall-cues.js';
import { normalizeAnswer } from '../src/curriculum/text.js';

const typedTranslations = lessons.flatMap((lesson) => lesson.steps.filter((step) => step.type === 'drill').flatMap((step) => step.items
  .map((item) => ({ item, step, lesson, model: itemModel(item, step) }))
  .filter(({ item, model }) => item.en && !model.choices && ['translate', 'picture'].includes(model.kind))));

test('every recall cue belongs to a course word', () => {
  for (const id of Object.keys(recallCues)) assert.ok(wordById[id], `no word “${id}”`);
});

test('a typed prompt that reads the same as an earlier one accepts the earlier answer', () => {
  const seen = new Map();
  const clashes = [];
  for (const entry of typedTranslations) {
    const prompt = normalizeAnswer(entry.item.en);
    const accepted = acceptedAnswers(entry.item, entry.model);
    for (const earlier of seen.get(prompt) || []) {
      if (earlier.lesson !== entry.lesson && !accepted.includes(earlier.answer)) clashes.push(`“${entry.item.en}”: ${entry.model.answer} (${entry.step.id}) rejects ${earlier.text} (${earlier.step})`);
    }
    if (!seen.has(prompt)) seen.set(prompt, []);
    const answer = normalizeAnswer(entry.model.answer);
    if (!seen.get(prompt).some((old) => old.answer === answer)) seen.get(prompt).push({ answer, text: entry.model.answer, lesson: entry.lesson, step: entry.step.id });
  }
  assert.deepEqual([...new Set(clashes)], []);
});

test('“you” is marked as plural wherever the answer needs jullie', () => {
  const unmarked = typedTranslations.filter(({ item, step, model }) => /\byou\b/iu.test(item.en) && !/\(/u.test(item.en)
    && / jullie /u.test(` ${normalizeAnswer(model.answer)} `) && !/jullie|plural/iu.test(`${model.task || ''} ${step.instruction || ''}`));
  assert.deepEqual(unmarked.map(({ item, step }) => `${step.id}: ${item.en}`), []);
});
