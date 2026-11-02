import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { publishedCoreLessons } from '../src/curriculum/levels.js';
import { tokenize } from '../src/curriculum/text.js';

/*
 * A lesson ends with its hardest work. The mixed round of short gaps, rewrites and translations that used to
 * follow the hardest pages was easier than what came before it, so it was removed: the last drill is now the
 * long sentence to hear, and a dictation of real sentences comes before it.
 */
const dir = new URL('../src/curriculum/lessons/', import.meta.url);
const files = readdirSync(dir).filter(f => /^\d\d-/.test(f)).sort().slice(0, publishedCoreLessons);
const size = text => tokenize(text || '').length;

test('every published core lesson ends with a long sentence to hear', async () => {
  for (const file of files) {
    const number = Number(file.slice(0, 2));
    const pages = (await import(new URL(file, dir))).default;
    assert.equal(pages.at(-1).type, 'complete', file);
    const items = pages.filter(page => page.type === 'drill').at(-1).items;
    assert.ok(items.every(item => item.listen), `${file}: the final drill is a dictation`);
    const listen = Math.max(0, ...items.map(item => size(item.listen)));
    assert.ok(listen >= (number <= 3 ? 5 : 8), `${file}: the longest listening item has ${listen} words`);
    const dictation = pages.find(page => page.part === 'Write' && /Dictation/.test(page.title));
    assert.ok(dictation && dictation.items.length >= 8, `${file}: a dictation of at least eight sentences`);
  }
});

test('no lesson text contains a writer’s self-correction', async () => {
  // “… perfect — nee: heel goed”: a dash straight after a word, then nee/no. An answer to a question (“? — Nee,”) is fine.
  const marker = /(?<=[\p{L}*])\s—\s*(nee|no)\s*[,:]/iu;
  for (const file of readdirSync(dir).filter(f => /^\d\d-/.test(f))) {
    const text = JSON.stringify((await import(new URL(file, dir))).default);
    const match = text.match(marker);
    assert.equal(match, null, `${file}: “${match && text.slice(Math.max(0, match.index - 60), match.index + 30)}”`);
  }
  const practice = new URL('../src/curriculum/practice/', import.meta.url);
  for (const file of readdirSync(practice).filter(f => /^(a1|a2|b1|b2)-.*\.js$/.test(f))) {
    const text = JSON.stringify((await import(new URL(file, practice))).default);
    const match = text.match(marker) || text.match(/\bno: keep\b/u) || text.match(/\?\s*No:\s/u);
    assert.equal(match, null, `${file}: “${match && text.slice(Math.max(0, match.index - 60), match.index + 30)}”`);
  }
  const { finalChallenges } = await import(new URL('final-challenges.js', practice));
  const text = JSON.stringify(finalChallenges);
  const match = text.match(marker) || text.match(/\bno: keep\b/u) || text.match(/\?\s*No:\s/u);
  assert.equal(match, null, `final-challenges.js: “${match && text.slice(Math.max(0, match.index - 60), match.index + 30)}”`);
});
