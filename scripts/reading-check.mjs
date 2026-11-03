// node scripts/reading-check.mjs <lessonId> <textfile> — lists the words in a draft text that the learner has not met by
// that lesson, with counts, and the 3% glossary budget of a reading text. Faster than the full validator while drafting.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const { allowedForms, lessons } = await import(join(root, 'src/content.js'));
const { tokenize } = await import(join(root, 'src/curriculum/text.js'));
const [id, file] = process.argv.slice(2);
const index = lessons.findIndex((l) => l.id === id);
if (index < 0) { console.error(`No lesson ${id}`); process.exit(1); }
const known = allowedForms(index);
const lower = (t) => t.toLowerCase().replace(/^eén$/u, 'één');
const unknown = new Map();
let total = 0;
for (const token of tokenize(readFileSync(file, 'utf8'))) { total += 1; if (!known.has(lower(token))) unknown.set(lower(token), (unknown.get(lower(token)) || 0) + 1); }
const count = [...unknown.values()].reduce((a, b) => a + b, 0);
console.log(`lesson ${index + 1} ${id}: ${total} words, ${count} not yet introduced (${unknown.size} distinct); a reading text may gloss at most ${Math.floor(total * 0.03)}`);
console.log([...unknown.entries()].sort((a, b) => b[1] - a[1]).map(([w, n]) => `${w}×${n}`).join('  '));
