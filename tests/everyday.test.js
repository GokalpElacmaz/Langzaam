import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons, wordById } from '../src/content.js';
import { everydayEntries } from '../src/curriculum/everyday/index.js';
import { everyday } from '../src/curriculum/plan.js';

test('every everyday word is in the course: none clashes with another word', () => {
  for (const [lessonId, entries] of Object.entries(everydayEntries)) {
    assert.deepEqual(everyday[lessonId].map((entry) => entry.id), entries.map((entry) => entry.id), lessonId);
    for (const entry of entries) {
      assert.equal(wordById[entry.id]?.lessonId, lessonId, entry.id);
      assert.equal(wordById[entry.id].kind, 'extra');
    }
  }
});

test('the everyday words of a lesson stand just before its story, on pages with their own ids', () => {
  for (const [lessonId, entries] of Object.entries(everydayEntries)) {
    if (!entries.length) continue;
    const { steps } = lessons.find((lesson) => lesson.id === lessonId);
    const block = steps.filter((step) => step.id.startsWith(`${lessonId}-everyday-`));
    const first = steps.indexOf(block[0]);
    assert.deepEqual(steps.slice(first, first + block.length), block, `${lessonId}: one block`);
    assert.equal(block.at(-3).id, `${lessonId}-everyday-recall`);
    assert.equal(block.at(-2).id, `${lessonId}-everyday-fill`);
    assert.equal(block.at(-1).id, `${lessonId}-everyday-translate`);
    for (const page of block.slice(-3)) assert.equal(page.items.length, entries.length, page.id);
    // Each gap hides a form of its word; a gap never falls back to a whole sentence.
    for (const item of block.at(-2).items) assert.ok(item.nl?.includes('___'), `${lessonId}: ${item.answer}`);
    assert.equal(steps.slice(first + block.length).find((step) => !step.id.includes('-flemish')).part, 'Read', lessonId);
    // No other page of the lesson was renamed by the insertion.
    assert.equal(new Set(steps.map((step) => step.id)).size, steps.length);
  }
});
