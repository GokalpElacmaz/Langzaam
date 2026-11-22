import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialState, recordEncounter } from '../src/learning.js';
import { compactState, makeBackup, readBackup, validState } from '../src/storage.js';

test('a backup file restores the progress it was made from', () => {
  const state = recordEncounter(createInitialState(), ['huis'], true, 1000, 'passed:wat-is-dit-05:0');
  const backup = readBackup(makeBackup(state, { slow: true }, [{ id: '1', expected: 'a', given: 'b' }]));
  assert.deepEqual(backup.progress, state);
  assert.deepEqual(backup.preferences, { slow: true });
  assert.equal(backup.disputes.length, 1);
  assert.match(backup.savedAt, /^\d{4}-\d{2}-\d{2}T/u);
});

test('an older backup without disputes, and a file that is not a backup', () => {
  const old = readBackup(JSON.stringify({ progress: createInitialState(), preferences: { translations: false } }));
  assert.equal(old.disputes, null);
  assert.ok(validState(old.progress));
  assert.throws(() => readBackup('not json'), /cannot be read/u);
  assert.throws(() => readBackup(JSON.stringify({ progress: { version: 1 } })), /no progress/u);
  assert.throws(() => readBackup(JSON.stringify({ words: {} })), /no progress/u);
});

test('mistakes and review attempts are not kept as events; passed pages are', () => {
  let state = recordEncounter(createInitialState(), ['huis'], false, 1000, 'missed:wat-is-dit-05:0:1000');
  state = recordEncounter(state, ['huis'], true, 2000, 'review:17:0');
  state = recordEncounter(state, ['huis'], true, 3000, 'passed:wat-is-dit-05:0');
  assert.deepEqual(Object.keys(state.processedEvents), ['passed:wat-is-dit-05:0']);
  assert.equal(state.words.huis.encounters, 3);
  // A revisit of a passed page still does not count twice.
  assert.equal(recordEncounter(state, ['huis'], true, 4000, 'passed:wat-is-dit-05:0'), state);
  // States saved by older versions lose those events when they are loaded.
  const old = { ...state, processedEvents: { 'missed:a:1': true, 'review:2:3': true, 'passed:a:0': true, 'exposure:b': true } };
  assert.deepEqual(Object.keys(compactState(old).processedEvents), ['passed:a:0', 'exposure:b']);
  assert.equal(compactState(state), state);
});
