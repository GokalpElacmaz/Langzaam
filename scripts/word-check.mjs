/**
 * Is a candidate practice word new? node scripts/word-check.mjs werkgever vergadering …
 * Prints, for each word, the lesson that already owns it (as an entry or as a form of another entry), or NEW.
 */
import { words } from '../src/curriculum/plan.js';

const owner = new Map();
for (const word of words) {
  for (const form of [word.dutch, ...(word.forms || []), ...Object.values(word.laterForms || {}).flat()]) {
    const key = form.toLowerCase();
    if (!owner.has(key)) owner.set(key, `${word.id} (${word.lessonId})`);
  }
}
const ids = new Map(words.map((word) => [word.id.toLowerCase(), word.lessonId]));
for (const candidate of process.argv.slice(2)) {
  const key = candidate.toLowerCase();
  const hit = ids.has(key) ? `entry in ${ids.get(key)}` : owner.get(key);
  console.log(`${candidate.padEnd(22)} ${hit ? 'TAKEN  ' + hit : 'NEW'}`);
}
