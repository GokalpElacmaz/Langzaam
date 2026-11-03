// node scripts/reading-known.mjs <lessonId> — every word a learner knows by the end of that lesson, one per line:
// "article dutch = english [other forms]". Redirect it to a file and grep it while writing a reading part.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const { lessons, words } = await import(join(root, 'src/content.js'));
const id = process.argv[2];
const index = lessons.findIndex((l) => l.id === id);
if (index < 0) { console.error(`No lesson ${id}`); process.exit(1); }
const ids = new Set(lessons.slice(0, index + 1).flatMap((l) => l.newWordIds));
for (const w of words) if (ids.has(w.id)) console.log(`${w.article ? w.article + ' ' : ''}${w.dutch} = ${w.english}${w.forms?.length ? ' [' + w.forms.join(', ') + ']' : ''}`);
