// node scripts/reading-brief.mjs <lessonId> — what an author needs before writing the lesson's reading part: its place in
// the course, its story, its own words and grammar, and the size of the vocabulary the learner has by then.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const { allowedForms, lessons, lessonById, wordById, grammarPoints } = await import(join(root, 'src/content.js'));
const id = process.argv[2];
const lesson = lessonById[id];
if (!lesson) { console.error(`No lesson ${id}`); process.exit(1); }
const index = lessons.findIndex((l) => l.id === id);
const before = lessons.slice(0, index).filter((l) => !['studio', 'sounds'].includes(l.track)).at(-1);
console.log(`Lesson ${lesson.number} · ${lesson.level} · ${lesson.track} · ${id} — ${lesson.title}`);
console.log(`Volume ${lesson.volume}; ${lesson.steps.length} pages, ${lesson.answers} answers; previous teaching lesson: ${before?.number} ${before?.id}`);
console.log(`Word forms the learner knows by this lesson: ${allowedForms(index).size} (list them with node scripts/reading-known.mjs ${id})`);
console.log('\nThis lesson\'s own words:');
for (const wid of lesson.newWordIds) { const w = wordById[wid]; if (w) console.log(`  ${w.article ? w.article + ' ' : ''}${w.dutch} = ${w.english}${w.forms?.length ? ' [' + w.forms.join(', ') + ']' : ''}`); }
const grammar = [...new Set(lesson.steps.flatMap((s) => s.grammar || []))];
console.log('\nGrammar practised in this lesson: ' + grammar.map((g) => `${g}${grammarPoints?.[g]?.title ? ' (' + grammarPoints[g].title + ')' : ''}`).join(', '));
for (const step of lesson.steps.filter((s) => s.type === 'story')) {
  console.log(`\nStory page “${step.title}”:`);
  for (const line of step.lines) console.log(`  ${line.speaker ? line.speaker + ': ' : ''}${line.nl}  — ${line.en}`);
}
for (const step of lesson.steps.filter((s) => s.type === 'reading')) console.log(`\nAlready has a reading part: “${step.title}” (${step.items.length} questions)`);
console.log('\nWrite part starts at page ' + (lesson.steps.findIndex((s) => s.part === 'Write') + 1) + '; the reading part is inserted just before it.');
