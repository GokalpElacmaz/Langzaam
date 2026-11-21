import test from 'node:test';
import assert from 'node:assert/strict';
import { itemModel, lessons, missedWords } from '../src/content.js';
import { acceptedAnswers, answerGaps, isAccepted, numberWords } from '../src/curriculum/answers.js';

const translate = (answer, accept = []) => [{ en: 'x', answer, accept }, { kind: 'translate', answer }];
const dictation = (listen) => [{ listen }, { kind: 'listen', answer: listen }];

test('a dictated number may be typed in figures or in words', () => {
  assert.deepEqual(numberWords('450'), ['vierhonderdvijftig']);
  assert.ok(numberWords('1914').includes('negentienveertien'));
  assert.ok(numberWords('2015').includes('tweeduizend vijftien'));
  assert.deepEqual(numberWords('0,5'), ['nul komma vijf']);
  for (const typed of ['In 1914 werd België aangevallen.', 'in negentienveertien werd belgië aangevallen', 'In negentienhonderdveertien werd België aangevallen']) {
    assert.ok(isAccepted(typed, ...dictation('In 1914 werd België aangevallen.')), typed);
  }
  assert.ok(isAccepted('Een mens heeft zesenveertig chromosomen', ...dictation('Een mens heeft 46 chromosomen.')));
  assert.ok(!isAccepted('Een mens heeft zevenenveertig chromosomen', ...dictation('Een mens heeft 46 chromosomen.')));
  // Only dictation: a translation shows the figures in its prompt.
  assert.ok(!isAccepted('Er zijn honderdachttien elementen', ...translate('Er zijn 118 elementen.')));
});

test('a question that opens with its verb keeps the order of its verbs', () => {
  assert.deepEqual(acceptedAnswers(...translate('Zou u dat even kunnen herhalen?')), ['zou u dat even kunnen herhalen']);
  assert.ok(isAccepted('Weet jij dat hij het boek gelezen heeft?', ...translate('Weet jij dat hij het boek heeft gelezen?')));
});

test('a time phrase also moves around a modal verb', () => {
  assert.ok(isAccepted('Bram kon vroeger goed zwemmen', ...translate('Vroeger kon Bram goed zwemmen.')));
  assert.ok(isAccepted('Morgen moet Bram werken', ...translate('Bram moet morgen werken.')));
  assert.ok(!isAccepted('Vroeger Bram kon goed zwemmen', ...translate('Vroeger kon Bram goed zwemmen.')));
});

test('te and naar inside a dependent clause do not block the two verb orders', () => {
  assert.ok(isAccepted('Mijn maag doet pijn omdat ik te veel gegeten heb', ...translate('Mijn maag doet pijn omdat ik te veel heb gegeten.')));
  assert.ok(isAccepted('Ik weet dat Bram naar Gent gegaan is', ...translate('Ik weet dat Bram naar Gent is gegaan.')));
});

test('only the words missing from a wrong sentence count as missed', () => {
  const [item, model] = translate('De patiënt heeft gisteren een lange brief geschreven.');
  assert.deepEqual(answerGaps('De patient heeft gisteren een brief geschrijft', item, model), ['lange', 'geschreven']);
  assert.deepEqual(answerGaps('De patiënt heeft gisteren een lange brief geschreven en', item, model), []);
  const step = lessons.find((lesson) => lesson.id === 'a1-thuis').steps.find((page) => page.id === 'a1-thuis-translate-0');
  const first = step.items[0];
  assert.equal(itemModel(first, step).answer, 'Bram is moe en de slaapkamer is klein.');
  assert.deepEqual(missedWords(first, 'Bram is moe en de keuken is klein', step, ['all']), ['slaapkamer']);
  assert.deepEqual(missedWords(first, '   ', step, ['all']), ['all']);
});

test('sentence tiles accept the word orders that a typed translation accepts', () => {
  const arrange = lessons.flatMap((lesson) => lesson.steps).find((page) => page.id === 'a1-doen-arrange-1');
  const model = { kind: 'translate', answer: arrange.nl, task: '' };
  assert.ok(isAccepted('Morgen wandelt Lotte met Max', arrange, model));
  assert.ok(isAccepted('Lotte wandelt morgen met Max', arrange, model));
  assert.ok(!isAccepted('Lotte morgen wandelt met Max', arrange, model));
});
