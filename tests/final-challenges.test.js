import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons, itemModel, wordsIn, stepTexts, allowedForms } from '../src/content.js';
import { practiceModules } from '../src/curriculum/practice/index.js';
import { practiceArt } from '../src/curriculum/practice/art.js';
import { isAnswerCorrect, tokenize } from '../src/curriculum/text.js';

const practice = lessons.filter(lesson => lesson.track === 'practice');

test('every practice lesson finishes with illustrated cumulative production using only introduced Dutch', () => {
  assert.equal(practice.length, practiceModules.length);
  for (const lesson of practice) {
    // Sequenced lessons follow the challenges with a whole-course round; both close the lesson.
    const ending = lesson.steps.filter(step => /-challenge-\d$/.test(step.id));
    assert.deepEqual(ending.map(step => step.id), [0, 1].map(i => `${lesson.id}-challenge-${i}`));
    // Only the final round follows, and then the exam-style reading where the lesson has one.
    assert.ok(lesson.steps.slice(lesson.steps.indexOf(ending[1]) + 1, -1).every(step => step.id.includes('-final-') || step.type === 'reading'), lesson.id);
    const known = allowedForms(lessons.indexOf(lesson));
    const module = practiceModules.find(module => module.id === lesson.id);
    const earlierSentences = new Set(module.entries.flatMap(entry => entry.examples.map(example => example.nl)));
    for (const [index, step] of ending.entries()) {
      assert.equal(step.type, 'drill');
      assert.equal(step.responseLines, 3);
      assert.equal(step.items.length, 4);
      for (const item of step.items) {
        assert.equal(itemModel(item, step).kind, index === 0 ? 'transform' : 'translate');
        assert.ok(!item.choices && !item.listen && !item.nl?.includes('___'));
        assert.ok(practiceArt[item.image], `${step.id}: specific vocabulary art`);
        assert.ok(tokenize(item.answer).length >= 3, item.answer);
        assert.ok(!earlierSentences.has(item.answer), `${step.id}: reused introductory answer`);
        assert.ok(isAnswerCorrect(item.answer.toLowerCase(), item.answer, item.accept));
      }
      for (const text of Object.values(stepTexts(step)).flat()) for (const token of tokenize(text)) {
        assert.ok(known.has(token.toLowerCase()), `${step.id}: ${token}`);
      }
    }
    const reusedWords = new Set(ending.flatMap(step => step.items.flatMap(item => wordsIn(item.answer))));
    assert.ok(lesson.targets.filter(id => reusedWords.has(id)).length >= 6, `${lesson.id}: new vocabulary combined`);
    assert.ok([...reusedWords].filter(id => !lesson.newWordIds.includes(id)).length >= 5, `${lesson.id}: prior vocabulary combined`);
  }
});

test('cumulative rewrites reject partially applied changes and accept authored alternatives', () => {
  const cases = [
    ['a1-doen', 0, 'Morgen fiets jij naar school.', 'Morgen jij fietst naar school.'],
    ['a1-spullen', 0, 'Er zijn vier witte borden op tafel.', 'Er is vier witte borden op tafel.'],
    ['a2-huishouden', 0, 'Gisteren hebben we de keuken opgeruimd.', 'Gisteren hebben wij de keuken opruimen.'],
    ['a2-digitaal', 1, 'De printer die op mijn tafel staat, is kapot.', 'De printer dat op mijn tafel staat, is kapot.'],
  ];
  for (const [id, index, good, bad] of cases) {
    const item = lessons.find(lesson => lesson.id === id).steps.find(step => step.id === `${id}-challenge-0`).items[index];
    assert.ok(isAnswerCorrect(good, item.answer, item.accept));
    assert.ok(!isAnswerCorrect(bad, item.answer, item.accept));
  }
  const item = lessons.find(lesson => lesson.id === 'a2-digitaal').steps.find(step => step.id === 'a2-digitaal-challenge-0').items[2];
  assert.ok(isAnswerCorrect('Ik weet dat je op de website ingelogd hebt.', item.answer, item.accept));
});
