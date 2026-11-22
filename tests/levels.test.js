import test from 'node:test';
import assert from 'node:assert/strict';
import { courseLevels, levelForVolume, practiceGoals, publishedCoreLessons } from '../src/curriculum/levels.js';
import { lessons, publishedLessons, levelCoverage } from '../src/content.js';
import { pilotPages } from '../src/curriculum/pilot.js';

/** A twenty-word A2 lesson: 164 built answers, plus its reading part and Dutch-only pages. */
const a2Answers = id => 164 + [pilotPages[id]?.reading, ...(pilotPages[id]?.dutchOnly || [])].filter(Boolean).reduce((sum, page) => sum + page.items.length, 0);

test('all existing volumes belong to one of the four course levels', () => {
  assert.deepEqual(courseLevels.map(level => level.id), ['A1', 'A2', 'B1', 'B2']);
  assert.deepEqual(Array.from({ length: 7 }, (_, index) => levelForVolume(index)), ['A1', 'A2', 'A2', 'B1', 'B1', 'B2', 'B2']);
  for (const lesson of lessons) assert.equal(lesson.level, levelForVolume(lesson.volume));
});

test('level goals are cumulative and published coverage excludes drafts and repeated forms', () => {
  assert.deepEqual(courseLevels.map(({ minWords, maxWords }) => [minWords, maxWords]), [[500, 1000], [1000, 1500], [2000, 2500], [4000, 5000]]);
  const seen = new Set();
  for (const coverage of levelCoverage) {
    const atLevel = publishedLessons.filter(lesson => lesson.level === coverage.id && !['studio', 'sounds'].includes(lesson.track));
    atLevel.flatMap(lesson => lesson.newWordIds).forEach(id => seen.add(id));
    assert.equal(coverage.cumulative, seen.size);
    assert.equal(coverage.lessons, atLevel.length);
    assert.equal(coverage.remaining, Math.max(0, coverage.minWords - seen.size));
  }
  assert.equal(levelCoverage[0].cumulative, 582); // 510 topic words and 72 everyday words
  assert.ok(levelCoverage[1].cumulative >= 1000, 'A2 reaches its minimum cumulative goal');
  // B1 and B2 have reached their minimums; B2 grammar lessons (31–42) are published in order between the practice.
  assert.ok(levelCoverage[2].cumulative >= 2000, 'B1 reaches its minimum cumulative goal');
  assert.ok(levelCoverage[3].cumulative >= 4000, 'B2 reaches its minimum cumulative goal');
  const b2 = publishedLessons.filter(lesson => lesson.level === 'B2' && !['studio', 'sounds'].includes(lesson.track));
  const b2Core = b2.filter(lesson => lesson.track === 'core').map(lesson => lesson.coreIndex);
  assert.deepEqual(b2Core, Array.from({ length: publishedCoreLessons - 30 }, (_, i) => 30 + i), 'B2 grammar lessons are published in order');
  assert.equal(practiceGoals.minAnswers, 170);
  assert.equal(practiceGoals.maxAnswers, 300);
});

test('transport extends the published A2 sequence without moving earlier practice', () => {
  const lesson = lessons.find(lesson => lesson.id === 'a2-onderweg');
  assert.equal(lesson.available, true);
  assert.equal(lesson.level, 'A2');
  assert.equal(lesson.targets.length, 20);
  assert.equal(lesson.answers, a2Answers(lesson.id));
  assert.equal(lessons[lessons.indexOf(lesson) - 1].id, 'a2-digitaal');
});

test('the eight later A2 topics follow transport in order, each with twenty new words and 164 answers plus their reading part', () => {
  const ids = ['a2-onderweg', 'a2-dieren', 'a2-beroepen', 'a2-karakter', 'a2-koken', 'a2-verzorging', 'a2-tuin', 'a2-onweer', 'a2-sport'];
  const start = lessons.findIndex(lesson => lesson.id === ids[0]);
  assert.deepEqual(lessons.slice(start, start + ids.length).map(lesson => lesson.id), ids);
  for (const lesson of lessons.slice(start + 1, start + ids.length)) {
    assert.equal(lesson.available, true);
    assert.equal(lesson.level, 'A2');
    assert.equal(lesson.targets.length, 20);
    assert.equal(lesson.newWordIds.length, 20);
    assert.equal(lesson.answers, a2Answers(lesson.id));
  }
});
