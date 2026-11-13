import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPracticeLesson } from '../src/curriculum/practice/build-lesson.js';
import { practiceModules } from '../src/curriculum/practice/index.js';
import { itemModel, lessons, stepTexts } from '../src/content.js';
import { pilotPages } from '../src/curriculum/pilot.js';

// Builder unit tests use the original drill layout; sequenced modules are checked below.
const home = { ...practiceModules.find(module => module.id === 'a1-thuis'), thirdExamples: undefined, finalRound: undefined };
const sequenced = module => Boolean(module.thirdExamples && module.finalRound);
const reviews = home.entries.map(entry => entry.word);
const build = (module = home) => buildPracticeLesson(module, reviews);
const gapFor = (steps, english) => steps.filter(step => step.id.includes('-fill-'))
  .flatMap(step => step.items).find(item => item.en === english);
const withExample = (word, example) => ({
  ...home,
  entries: [{ word, examples: [example, example] }, ...home.entries.slice(1)],
});

test('balcony recall hides the whole article and noun, including indefinite contexts', () => {
  const steps = build();
  assert.deepEqual(gapFor(steps, 'The balcony is small.'), {
    nl: '___ is klein.', answer: 'Het balkon', en: 'The balcony is small.',
  });
  assert.deepEqual(gapFor(steps, 'This is a balcony.'), {
    nl: 'Dit is ___.', answer: 'een balkon', en: 'This is a balcony.',
  });
  for (const step of steps.filter(step => step.id.includes('-recall-'))) {
    const balcony = step.items.find(item => item.en === 'The balcony is small.');
    if (balcony) assert.equal(balcony.answer, 'Het balkon');
  }
});

test('noun gaps hide articles across adjective and quantity modifiers', () => {
  const word = { id: 'balkon', dutch: 'balkon', article: 'het', forms: ['balkons'] };
  for (const [nl, answer] of [
    ['Het grote balkon is mooi.', 'Het grote balkon'],
    ['Dit is een mooi balkon.', 'een mooi balkon'],
    ['De vijf kleine balkons zijn mooi.', 'De vijf kleine balkons'],
    ['Het bijzonder comfortabele balkon is mooi.', 'Het bijzonder comfortabele balkon'],
    ['Dit is geen nieuw balkon.', 'geen nieuw balkon'],
    ['Ons kleine balkon is mooi.', 'Ons kleine balkon'],
    ['Jouw balkon is mooi.', 'Jouw balkon'],
  ]) {
    const example = { nl, en: 'A distinct English cue.' };
    const gap = gapFor(build(withExample(word, example)), example.en);
    assert.equal(gap.answer, answer, nl);
    assert.equal(gap.nl.replace('___', gap.answer), nl);
    assert.equal(gap.nl.match(/___/g).length, 1);
  }
});

test('noun gaps retain the surrounding sentence and match whole words', () => {
  for (const [word, nl, answer] of [
    [{ id: 'melk', dutch: 'melk', article: 'de', forms: [] }, 'Het kind drinkt melk.', 'melk'],
    [{ id: 'kom', dutch: 'kom', article: 'de', forms: [] }, 'Bram komt met een kom.', 'een kom'],
    [{ id: 'balkon', dutch: 'balkon', article: 'het', forms: [] }, 'Het balkon is mooi.', 'Het balkon'],
  ]) {
    const example = { nl, en: 'A distinct English cue.' };
    const gap = gapFor(build(withExample(word, example)), example.en);
    assert.equal(gap.answer, answer, nl);
    assert.equal(gap.nl.replace('___', gap.answer), nl);
  }
});

test('authored gap spans support unusual phrases and reject a span without its target', () => {
  const word = { id: 'balkon', dutch: 'balkon', article: 'het', forms: [] };
  const example = { nl: 'Het pas geverfde balkon is mooi.', en: 'The newly painted balcony is beautiful.', gap: 'Het pas geverfde balkon' };
  const item = gapFor(build(withExample(word, example)), example.en);
  assert.equal(item.nl, '___ is mooi.');
  assert.equal(item.answer, example.gap);
  assert.throws(() => build(withExample(word, { ...example, gap: 'is mooi' })), /Gap must contain the target/);
});

test('practice grammar and recall pages each use one answer format', () => {
  for (const module of practiceModules) {
    const steps = build(module);
    const grammar = steps.filter(step => /-grammar-\d+$/u.test(step.id));
    assert.equal(grammar.length, 2, module.id);
    assert.deepEqual(grammar.flatMap(step => step.items).sort((a, b) => a.nl.localeCompare(b.nl)),
      [...module.grammarItems].sort((a, b) => a.nl.localeCompare(b.nl)), module.id);
    for (const step of steps.filter(step => step.type === 'drill')) {
      assert.equal(new Set(step.items.map(item => itemModel(item, step).kind)).size, 1, step.id);
      if (step.title === 'Recall the word and its article') {
        assert.ok(step.items.every(item => !item.nl && item.en), step.id);
        assert.match(step.instruction, /Include de or het/);
      }
      if (step.title === 'Recall the missing phrase') {
        assert.ok(step.items.every(item => item.nl.includes('___')), step.id);
        assert.match(step.instruction, /Complete only the gap/);
      }
    }
  }
});

test('sentence tiles keep valid word orders while typed translations accept equivalent wording', () => {
  const example = {
    nl: 'Er staan vijf stoelen in de wachtkamer.', en: 'There are five chairs in the waiting room.',
    accept: ['In de wachtkamer staan er vijf stoelen.', 'Vijf stoelen staan in de wachtkamer.'],
  };
  const module = { ...home, entries: home.entries.map((entry, index) => index === 2
    ? { word: { id: 'wachtkamer', dutch: 'wachtkamer', article: 'de', forms: [] }, examples: [example, example] }
    : entry) };
  const steps = build(module);
  assert.deepEqual(steps.find(step => step.id.endsWith('-arrange-0')).accept, [example.accept[0]]);
  const translation = steps.filter(step => step.id.includes('-translate-')).flatMap(step => step.items)
    .find(item => item.en === example.en);
  assert.deepEqual(translation.accept, example.accept);
});

const sequencedSuffixes = [
  ...[0, 1, 2, 3].map(i => 'notice-' + i), ...[0, 1, 2, 3].map(i => 'picture-' + i),
  'recognise-0', 'recognise-1', 'recall-0', 'recall-1', 'grammar-reminder', 'grammar-0', 'grammar-1',
  'fill-0', 'fill-1', 'review-0', 'review-1', 'arrange-0', 'arrange-1',
  'story', 'story-questions', 'listen-0', 'listen-1', 'translate-0', 'translate-1',
  'arrange-2', 'challenge-0', 'challenge-1', 'final-listen', 'complete',
];
// From B1 on: no pointing by reading and no word tiles; the first sentences are typed instead.
const advancedSuffixes = sequencedSuffixes.filter(suffix => !['picture-0', 'picture-1', 'arrange-0', 'arrange-1', 'arrange-2'].includes(suffix))
  .concat(['first-0', 'first-1']);

test('sequenced practice follows lesson 10: hardest work last and no sentence drilled over and over', () => {
  for (const module of practiceModules.filter(sequenced)) {
    const lesson = lessons.find(lesson => lesson.id === module.id);
    const reading = lesson.steps.some(step => step.type === 'reading');
    // The exam-style reading, where a lesson has one, closes the lesson: no dictation or translation after it.
    assert.deepEqual([...new Set(lesson.steps.map(step => step.part).filter(Boolean))], ['Words', 'Grammar', 'Combine', 'Read', 'Write', ...(reading ? ['Exam'] : [])], module.id);
    if (reading) assert.equal(lesson.steps.at(-2).type, 'reading', module.id + ': the reading comes last');
    assert.ok(module.finalRound.length >= 14, module.id + ' needs a full final round');
    assert.ok(module.finalRound.some(item => item.listen) && module.finalRound.some(item => item.en && !item.nl), module.id);
    assert.ok(lesson.steps.at(reading ? -3 : -2).id.includes('-final-'), module.id + ' must end with the final round');
    const counts = {};
    for (const step of lesson.steps) for (const text of stepTexts(step).spoken) if (text.split(' ').length >= 3) counts[text] = (counts[text] || 0) + 1;
    const worst = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    assert.ok(worst[1] <= 4, `${module.id}: “${worst[0]}” is spoken ${worst[1]} times`);
    const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
    assert.ok(total / Object.keys(counts).length <= 1.95, module.id + ' repeats too many sentences');
  }
});

test('standard twenty-word practice keeps stable page IDs and all target contexts', () => {
  const suffixes = [
    ...[0, 1, 2, 3].map(i => 'notice-' + i),
    ...[0, 1, 2, 3].map(i => 'recognise-' + i),
    ...[0, 1, 2, 3].map(i => 'fill-' + i),
    'grammar-reminder', 'grammar-0', 'grammar-1',
    ...[0, 1, 2, 3].map(i => 'translate-' + i),
    ...[0, 1, 2, 3].map(i => 'listen-' + i),
    ...[0, 1, 2, 3].map(i => 'recall-' + i),
    'review-0', 'review-1', 'story', 'story-questions',
    'arrange-0', 'arrange-1', 'arrange-2', 'last-look', 'challenge-0', 'challenge-1', 'complete',
  ];
  for (const module of practiceModules) {
    const steps = build(module);
    const expected = sequenced(module) ? (module.volume >= 3 ? advancedSuffixes : sequencedSuffixes) : suffixes;
    // From B1 on the page groups of Combine and Write change order per lesson, so only the set of pages is fixed.
    const order = list => module.volume >= 3 && sequenced(module) ? [...list].sort() : list;
    if (module.entries.length === 20 && !module.extraTranslations?.length) assert.deepEqual(order(steps.map(step => step.id)), order(expected.map(suffix => module.id + '-' + suffix)));
    const answerCount = steps.reduce((count, step) => count + (step.items?.length || (['arrange', 'picture'].includes(step.type) ? 1 : 0)), 0);
    assert.ok(answerCount >= 160 && answerCount <= 300, module.id);
    // The B1/B2 pilot adds a reading text and Dutch-only pages to a few lessons after the build.
    const pilot = pilotPages[module.id];
    const pilotAnswers = pilot ? [pilot.reading, ...(pilot.dutchOnly || [])].filter(Boolean).reduce((sum, page) => sum + page.items.length, 0) : 0;
    assert.equal(lessons.find(lesson => lesson.id === module.id).answers, answerCount + pilotAnswers, module.id);
    const fill = steps.filter(step => step.id.includes('-fill-')).flatMap(step => step.items);
    const gapped = entry => sequenced(module)
      ? [entry.examples[1]]
      : entry.examples;
    for (const entry of module.entries) for (const example of gapped(entry)) {
      const forms = [entry.word.dutch, ...entry.word.forms].map(form => form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      const visibleTarget = new RegExp('(?<![\\p{L}])(?:' + forms.join('|') + ')(?![\\p{L}])', 'iu');
      const item = fill.find(item => item.en === example.en && item.nl.replace('___', item.answer) === example.nl && visibleTarget.test(item.answer));
      assert.ok(item, module.id + ': ' + example.nl);
      assert.ok(!visibleTarget.test(item.nl), module.id + ': target is given away in ' + item.nl);
    }
  }
});

test('15–25 word topics keep answer formats separate and can reach the requested workload', () => {
  const pool = [...home.entries, ...practiceModules.find(module => module.id === 'a1-kleding').entries];
  for (const count of [15, 17, 21, 25]) {
    const extraCount = Math.max(0, 250 - (count * 10 + 50));
    const module = { ...home, entries: pool.slice(0, count), extraTranslations: Array.from({ length: extraCount }, (_, index) => {
      const example = pool[index % count].examples[1];
      return { en: example.en, answer: example.nl };
    }) };
    const steps = build(module);
    const answers = steps.reduce((sum, step) => sum + (step.items?.length || (step.type === 'arrange' ? 1 : 0)), 0);
    assert.ok(answers >= 245 && answers <= 300, `${count} words: ${answers} answers`);
    for (const step of steps.filter(step => step.type === 'drill')) {
      assert.equal(new Set(step.items.map(item => itemModel(item, step).kind)).size, 1, step.id);
    }
    assert.equal(steps.filter(step => step.type === 'observe').at(-1).title, `Words ${Math.floor((count - 1) / 5) * 5 + 1}–${count}`);
    assert.match(steps.at(-1).instruction, new RegExp(`practised ${count} vocabulary entries`));
    const recognised = steps.filter(step => /-recognise-/.test(step.id)).flatMap(step => step.items);
    assert.equal(recognised.length, count * 2);
    const recall = steps.filter(step => /-recall-/.test(step.id)).flatMap(step => step.items);
    assert.equal(recall.length, count * 2);
  }
  assert.throws(() => build({ ...home, entries: pool.slice(0, 14) }), /15–25/);
  assert.throws(() => build({ ...home, entries: pool.slice(0, 26) }), /15–25/);
});
