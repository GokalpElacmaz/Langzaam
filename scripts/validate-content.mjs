import { practiceGoals } from '../src/curriculum/levels.js';
import { practiceArt } from '../src/curriculum/practice/art.js';
/**
 * Curriculum validator. Every lesson — whether written by a person or an
 * authoring agent — must pass this before it is published.
 *
 *   node scripts/validate-content.mjs            all lessons
 *   node scripts/validate-content.mjs ik-woon    one lesson (plus the plan)
 *
 * It enforces the course's rules mechanically: only introduced Dutch, ten
 * targets heavily repeated and then recycled forever, extra vocabulary used
 * enough to be learnt, grammar that keeps coming back, and pages that are
 * well formed. Exit code 1 on any error.
 */
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { grammarPoints, lessonPlan, words as plannedWords } from '../src/curriculum/plan.js';
import { allowedForms, images, lessons, stepTexts, wordsIn } from '../src/content.js';
import { tokenize } from '../src/curriculum/text.js';
import { practiceModules } from '../src/curriculum/practice/index.js';
import { everydayEntries } from '../src/curriculum/everyday/index.js';

export const RULES = {
  targetsPerLesson: 10,
  minOwnTargetUses: 10, // each new target, within its own core lesson
  minOwnPracticeTargetUses: 7, // each new target, within its own twenty-word lesson (one gap round, one translation round)
  minPreviousTargetUses: 4, // targets of the lesson just before
  minEarlierTargetUses: 2, // every older target, in every later lesson
  minOwnGrammarSteps: 5,
  minEarlierGrammarSteps: 2,
  // From volume three on (lesson index 18+), targets and grammar points from more than twelve
  // lessons back (two volumes) must still return in every lesson, but once is enough.
  distantFrom: 18,
  distantAfter: 12,
  minDistantTargetUses: 1,
  minDistantGrammarSteps: 1,
  minOwnExtraUses: 3, // extra vocabulary (vocabulary/<lesson-id>.js), within its own lesson
  maxExtrasPerLesson: [12, 12, 30, 35, 40, 45], // by volume: 0–2, 3, 4, 5, 6 (index = volume)
  minSteps: 25,
  minAnswers: 130,
  // Share of answers the learner must type (not tap). Rises as the book goes on.
  minTypedShare: [0.5, 0.6, 0.65, 0.7, 0.7, 0.7],
  maxNewInReading: 0.03, // glossed new words in a long reading text
};

/** “Eén” at the start of a sentence lowercases to “eén”; the word is “één”. */
const lower = (token) => token.toLowerCase().replace(/^eén$/u, 'één');
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const publishedOnly = process.argv.includes('--published');
const only = process.argv.slice(2).find((arg) => !arg.startsWith('--'));
const errors = [];
const warnings = [];
const fail = (where, message) => errors.push(`${where}: ${message}`);

// The plan itself.
const planned = new Map();
for (const lesson of lessonPlan) {
  const targetCount = lesson.targets.length;
  if (['studio', 'sounds'].includes(lesson.track)) {
    if (targetCount) fail(lesson.id, 'speaking, writing and pronunciation lessons teach no new words');
  } else if (lesson.track === 'practice') {
    if (targetCount < practiceGoals.minWords || targetCount > practiceGoals.maxWords) fail(lesson.id, 'practice needs 15–25 targets');
  } else if (targetCount !== RULES.targetsPerLesson) fail(lesson.id, `must have exactly ${RULES.targetsPerLesson} targets`);
  if (new Set(lesson.targets).size !== targetCount) fail(lesson.id, 'targets must be distinct entries');
  const maxExtras = RULES.maxExtrasPerLesson[Math.min((lesson.volume || 0), RULES.maxExtrasPerLesson.length - 1)];
  if (lesson.vocabulary.length > maxExtras) fail(lesson.id, `has ${lesson.vocabulary.length} extra words; volume ${lesson.volume || 0} allows ${maxExtras}`);
  for (const id of [...lesson.targets, ...lesson.structure, ...lesson.vocabulary]) {
    if (!planned.has(id)) planned.set(id, lesson.id);
    if (!plannedWords.some((word) => word.id === id)) fail(lesson.id, `word ${id} is not defined in words`);
  }
  for (const id of lesson.grammar) if (!grammarPoints.some((point) => point.id === id)) fail(lesson.id, `unknown grammar point ${id}`);
}
for (const word of plannedWords) if (!planned.has(word.id)) fail('plan', `word ${word.id} is not in any lesson`);
for (const word of plannedWords) {
  const expected = { target: 'targets', structure: 'structure', extra: 'vocabulary' }[word.kind];
  const lesson = lessonPlan.find((l) => l.id === planned.get(word.id));
  if (lesson && !lesson[expected].includes(word.id)) fail('plan', `${word.id} is kind ${word.kind} but listed outside ${expected}`);
}

// One spelling, one word: a form may belong to only one word (true homographs are listed here).
const homographs = new Set(['reis', 'reden', 'douche', 'fiets', 'fietsen', 'open', 'pak', 'pakt', 'kom', 'mist', 'nodig', 'sluit', 'sluiten', 'sport', 'sporten', 'vertrek']); // noun/adjective / conjugated verb; resolved contextually by wordsIn
const formOwner = new Map();
for (const word of plannedWords) {
  for (const form of [word.dutch, ...(word.forms || []), ...Object.values(word.laterForms || {}).flat()]) {
    const key = form.toLowerCase();
    if (formOwner.has(key) && formOwner.get(key) !== word.id && !homographs.has(key)) fail('plan', `form “${form}” belongs to both ${formOwner.get(key)} and ${word.id}`);
    formOwner.set(key, word.id);
  }
  for (const lessonId of Object.keys(word.laterForms || {})) if (!lessonPlan.some((l) => l.id === lessonId)) fail('plan', `${word.id} unlocks forms in unknown lesson ${lessonId}`);
}

const stepIds = new Set();
const report = [];
if (only && !lessons.some((lesson) => lesson.id === only)) fail('selection', `unknown lesson ${only}`);
lessons.forEach((lesson, index) => {
  if (only && lesson.id !== only) return;
  if (publishedOnly && !lesson.available) return;
  const practice = lesson.track === 'practice';
  const studio = lesson.track === 'studio';
  // Pronunciation lessons are short and teach no words: the workload and recycling rules do not apply.
  const sounds = lesson.track === 'sounds';
  const known = allowedForms(index);
  const grammarSoFar = new Set(lessonPlan.slice(0, index + 1).flatMap((l) => l.grammar));
  const uses = {};
  const grammarSteps = {};
  if (studio) {
    if (!lesson.steps.some((s) => s.type === 'speak') || !lesson.steps.some((s) => s.type === 'write')) fail(lesson.id, 'needs a speaking and a writing task');
  } else if (!sounds) {
    if (lesson.steps.length < RULES.minSteps) fail(lesson.id, `has ${lesson.steps.length} pages; needs at least ${RULES.minSteps}`);
    if (lesson.answers < RULES.minAnswers) fail(lesson.id, `has ${lesson.answers} answers; needs at least ${RULES.minAnswers}`);
  }
  const typed = lesson.steps.filter((s) => ['drill', 'reading'].includes(s.type)).flatMap((s) => s.items.filter((item) => !(item.choices || s.choices))).length;
  const typedShare = lesson.answers ? typed / lesson.answers : 0;
  const minTyped = practice ? 0.7 : RULES.minTypedShare[Math.min(lesson.coreIndex, RULES.minTypedShare.length - 1)];
  if (!studio && !sounds && typedShare < minTyped) fail(lesson.id, `only ${Math.round(typedShare * 100)}% of answers are typed; needs ${minTyped * 100}%`);
  if (lesson.steps.at(-1)?.type !== 'complete') fail(lesson.id, 'last page must be type "complete"');

  for (const step of lesson.steps) {
    const at = `${lesson.id} › ${step.id} (${step.type})`;
    if (stepIds.has(step.id)) fail(at, 'duplicate page id');
    stepIds.add(step.id);
    if (!step.title) fail(at, 'missing title');
    checkShape(step, at);

    const texts = stepTexts(step);
    // A page may list a few words outside the course (spoken Flemish, a new word in a long text) with their meaning.
    const glossed = new Set((step.glossary || []).flatMap((entry) => tokenize(entry.nl).map(lower)));
    let tokens = 0;
    let fromGlossary = 0;
    for (const text of [...texts.spoken, ...texts.checked]) {
      for (const token of tokenize(text)) {
        tokens += 1;
        if (known.has(lower(token))) continue;
        if (glossed.has(lower(token))) fromGlossary += 1;
        else fail(at, `“${token}” in “${text}” has not been introduced yet`);
      }
    }
    if (step.type === 'reading' && fromGlossary > tokens * RULES.maxNewInReading) fail(at, `${fromGlossary} of ${tokens} words are new; at most ${RULES.maxNewInReading * 100}% may be`);
    for (const text of texts.spoken) for (const id of wordsIn(text)) uses[id] = (uses[id] || 0) + 1;
    for (const id of step.grammar || []) {
      if (!grammarSoFar.has(id)) fail(at, `grammar tag ${id} is not taught yet`);
      grammarSteps[id] = (grammarSteps[id] || 0) + 1;
    }
    for (const key of imageKeys(step)) {
      if (!images[key]) fail(at, `unknown image key ${key}`);
      else if (!existsSync(practiceArt[key] ? join(root, 'public', practiceArt[key].file) : join(root, 'public', 'images', `${key}.svg`))) warnings.push(`${at}: image ${key}.svg is not drawn yet`);
    }
  }

  const ownUses = practice ? RULES.minOwnPracticeTargetUses : RULES.minOwnTargetUses;
  for (const id of lesson.targets) if ((uses[id] || 0) < ownUses) fail(lesson.id, `target “${id}” is used ${uses[id] || 0}× in spoken Dutch; needs ${ownUses}`);
  const coreBefore = lessonPlan.slice(0, index).filter((l) => l.track === 'core');
  const earlier = studio || sounds ? [] : practice ? lesson.reviewWordIds : coreBefore.flatMap((l) => l.targets);
  const previous = new Set(coreBefore.at(-1)?.targets || []);
  const distant = (lessonIndex) => lesson.coreIndex >= RULES.distantFrom && lesson.coreIndex - lessonIndex > RULES.distantAfter;
  const introducedAt = (key, id) => lessonPlan.find((l) => l.track === 'core' && l[key].includes(id))?.coreIndex;
  for (const id of practice ? [] : earlier) {
    const needed = previous.has(id) ? RULES.minPreviousTargetUses : distant(introducedAt('targets', id)) ? RULES.minDistantTargetUses : RULES.minEarlierTargetUses;
    if ((uses[id] || 0) < needed) fail(lesson.id, `earlier target “${id}” is recycled ${uses[id] || 0}×; needs ${needed}`);
  }
  // Everyday words: three examples that each use the word, and no form that already belongs to another word.
  for (const entry of everydayEntries[lesson.id] || []) {
    const at = `${lesson.id} everyday “${entry.id}”`;
    if (!entry.english) fail(at, 'needs an English meaning');
    if (entry.examples?.length !== 3) { fail(at, 'needs exactly three examples [nl, en]'); continue; }
    entry.examples.forEach(([nl, en], n) => {
      if (!nl || !en) fail(at, `example ${n + 1} needs Dutch and English`);
      else if (!wordsIn(nl).includes(entry.id)) fail(at, `example ${n + 1} “${nl}” does not use a listed form of the word`);
    });
    if (new Set(entry.examples.map(([nl]) => nl)).size !== 3) fail(at, 'the three examples must be different sentences');
    // A clash keeps the entry out of the course (plan.js), so it is not among the planned words then.
    const mine = plannedWords.find((word) => word.id === entry.id && word.kind === 'extra' && lesson.vocabulary.includes(entry.id) && word.english === entry.english);
    for (const form of new Set([entry.id, entry.dutch || entry.id, ...(entry.forms || [])])) {
      const owner = plannedWords.find((word) => word !== mine && [word.id, word.dutch, ...(word.forms || []), ...Object.values(word.laterForms || {}).flat()].some((other) => other.toLowerCase() === String(form).toLowerCase()));
      if (owner) fail(at, `“${form}” already belongs to the course word “${owner.id}” (${owner.english}); choose another word or leave the form out`);
    }
    if (!mine) continue;
  }
  for (const id of lesson.vocabulary) if ((uses[id] || 0) < RULES.minOwnExtraUses) fail(lesson.id, `extra word “${id}” is used ${uses[id] || 0}× in spoken Dutch; needs ${RULES.minOwnExtraUses}`);
  for (const id of lesson.grammar) if ((grammarSteps[id] || 0) < RULES.minOwnGrammarSteps) fail(lesson.id, `grammar “${id}” is practised on ${grammarSteps[id] || 0} pages; needs ${RULES.minOwnGrammarSteps}`);
  for (const id of practice || studio || sounds ? [] : coreBefore.flatMap((l) => l.grammar)) {
    const needed = distant(introducedAt('grammar', id)) ? RULES.minDistantGrammarSteps : RULES.minEarlierGrammarSteps;
    if ((grammarSteps[id] || 0) < needed) fail(lesson.id, `earlier grammar “${id}” returns on ${grammarSteps[id] || 0} pages; needs ${needed}`);
  }

  if (practice) {
    const module = practiceModules.find((item) => item.id === lesson.id);
    if (lesson.steps.length < 25 || lesson.steps.length > 50) fail(lesson.id, 'practice needs 25–50 pages');
    if (lesson.answers < practiceGoals.minAnswers || lesson.answers > practiceGoals.maxAnswers) fail(lesson.id, `practice needs ${practiceGoals.minAnswers}–${practiceGoals.maxAnswers} answers`);
    if (lesson.newWordIds.length !== lesson.targets.length) fail(lesson.id, 'every practice target must be a genuinely new entry');
    if (new Set(lesson.reviewWordIds).size !== 20) fail(lesson.id, 'practice needs twenty distinct earlier words to review');
    for (const id of lesson.reviewWordIds) {
      if (!lessonPlan.slice(0, index).some((l) => l.introducedWordIds.includes(id))) fail(lesson.id, `review word ${id} has not been introduced`);
      if (!uses[id]) fail(lesson.id, `scheduled review word ${id} is missing`);
    }
    for (const id of lesson.reviewGrammar) {
      if (!grammarSoFar.has(id)) fail(lesson.id, `review grammar ${id} has not been taught`);
      if ((grammarSteps[id] || 0) < 2) fail(lesson.id, `review grammar ${id} needs two practice pages`);
    }
    for (const entry of module.entries) {
      const art = practiceArt[entry.word.image];
      if (!art?.alt || !existsSync(join(root, 'public', art.file))) fail(lesson.id, `${entry.word.id} needs a described, installed vocabulary illustration`);
      if (new Set(entry.examples.map((example) => example.nl)).size < 2) fail(lesson.id, `${entry.word.id} needs two distinct contexts`);
      for (const example of entry.examples) {
        if (!example.en || !wordsIn(example.nl).includes(entry.word.id)) fail(lesson.id, `invalid or untranslated context for ${entry.word.id}`);
      }
    }
  }

  report.push({
    lesson: `${lesson.number} ${lesson.id}`, pages: lesson.steps.length, answers: lesson.answers, typed: `${Math.round(typedShare * 100)}%`,
    targets: lesson.targets.map((id) => `${id}×${uses[id] || 0}`).join(' '),
    extras: lesson.vocabulary.length ? `${lesson.vocabulary.length} (min ${Math.min(...lesson.vocabulary.map((id) => uses[id] || 0))}×)` : '–',
    recycledMin: earlier.length ? Math.min(...earlier.map((id) => uses[id] || 0)) : '–',
  });
});

function imageKeys(step) {
  return [step.image, ...(step.cards || []).map((c) => c.image), ...(step.lines || []).map((l) => l.image),
    ...(step.type === 'picture' ? step.choices.map((c) => c.image) : []), ...(step.items || []).map((item) => item.image)].filter(Boolean);
}

function checkShape(step, at) {
  const need = (condition, message) => { if (!condition) fail(at, message); };
  (step.glossary || []).forEach((entry, i) => need(entry.nl && entry.en, `glossary entry ${i + 1} needs nl and en`));
  switch (step.type) {
    case 'observe': need(step.cards?.length, 'needs cards'); step.cards?.forEach((c) => need(c.nl && c.en, 'each card needs nl and en')); break;
    case 'picture':
      need(step.nl && step.en, 'needs nl and en');
      need(step.choices?.length >= 3, 'needs at least 3 choices');
      need(step.choices?.some((c) => c.image === step.answer), 'answer must be one of the choice images');
      need(new Set(step.choices?.map((c) => c.image)).size === step.choices?.length, 'choice images must differ');
      break;
    case 'grammar': need(step.body?.length, 'needs body paragraphs'); break;
    case 'reading':
      need(step.paragraphs?.length, 'needs paragraphs');
      step.paragraphs?.forEach((p, i) => need(p.nl && p.en, `paragraph ${i + 1} needs nl and en`));
      need(step.items?.length, 'needs questions');
      step.items?.forEach((item, i) => need(item.nl && item.answer && Number.isInteger(item.paragraph) && step.paragraphs?.[item.paragraph], `question ${i + 1} needs nl, answer and a valid paragraph`));
      step.items?.forEach((item, i) => { if (item.choices) { need(item.choices.length >= 2, `question ${i + 1} needs at least 2 choices`); need(item.choices.includes(item.answer), `question ${i + 1}: answer “${item.answer}” is not among the choices`); need(!item.accept?.length, `question ${i + 1}: a choice question takes no accept list`); } });
      step.paragraphs?.forEach((_, p) => need(step.items?.some((item) => item.paragraph === p), `paragraph ${p + 1} needs a question`));
      break;
    case 'drill':
      need(step.items?.length, 'needs items');
      step.items?.forEach((item, i) => {
        const where = `item ${i + 1}`;
        need(item.answer || item.listen, `${where} needs an answer`);
        need([item.label, item.nl, item.en, item.listen, item.image].filter(Boolean).length >= 1, `${where} needs label, nl, en, listen or image`);
        if (item.nl?.includes('___')) need(item.nl.split('___').length === 2, `${where} may contain only one blank`);
        const choices = item.choices || step.choices;
        if (choices) need(choices.includes(item.answer), `${where}: answer “${item.answer}” is not among the choices`);
        if (item.label) need(step.layout === 'table', `${where}: label items belong in a table layout`);
      });
      break;
    case 'arrange': {
      need(step.nl && step.en, 'needs nl and en'); need(tokenize(step.nl).length >= 3, 'needs at least three words');
      // Another correct order may be accepted, but it must be built from exactly the same tiles.
      const tiles = (text) => tokenize(text).map((t) => t.toLowerCase()).sort().join(' ');
      for (const alternative of step.accept || []) need(tiles(alternative) === tiles(step.nl), `accepted order “${alternative}” must use exactly the words of nl`);
      break;
    }
    case 'story': need(step.lines?.length >= 4, 'needs at least four lines'); step.lines?.forEach((l) => need(l.nl && l.en, 'each line needs nl and en')); break;
    case 'speak':
    case 'write':
      need(step.instruction, 'needs a prompt');
      need(step.type === 'speak' ? step.seconds >= 30 : step.words >= 10, step.type === 'speak' ? 'needs at least 30 seconds' : 'needs a word count to aim for');
      need(!step.nl || step.en, 'a Dutch prompt needs its English');
      step.hints?.forEach((h) => need(h.nl && h.en, 'each hint needs nl and en'));
      break;
    case 'complete': break;
    default: fail(at, `unknown page type ${step.type}`);
  }
}

console.table(report);
if (warnings.length) console.warn(`\n${warnings.length} warning(s):\n  ${[...new Set(warnings)].slice(0, 30).join('\n  ')}`);
if (errors.length) {
  console.error(`\n${errors.length} error(s):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log('\nContent is valid.');
