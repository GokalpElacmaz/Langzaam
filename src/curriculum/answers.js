/**
 * Answer checking beyond the authored answer and its `accept` list. Correct Dutch often allows more than one
 * word order; the systematic ones are accepted here so that no lesson has to list them:
 *
 * - two verbs at the end of a dependent clause, in either order: dat hij het heeft gezien / gezien heeft;
 * - in a translation, a time phrase in front or after the verb: Gisteren heb ik … / Ik heb gisteren ….
 *
 * Dictation stays exact, and tasks that ask for a word order (“start with gisteren”) keep their order.
 * `answerDiff` marks which words of a wrong answer differ from the nearest accepted answer.
 */
import { names, words } from './plan.js';
import { normalizeAnswer } from './text.js';

/** Finite forms that stand next to a participle (perfect, passive) or an infinitive (modals and the like) at the end of a clause. */
const perfect = new Set('heb hebt heeft hebben had hadden ben bent is zijn was waren word wordt worden werd werden'.split(' '));
const modal = new Set(('zal zult zullen zou zouden kan kunt kunnen kon konden moet moeten moest moesten wil wilt willen wou wilde wilden '
  + 'mag mogen mocht mochten hoef hoeft hoeven hoefde hoefden blijf blijft blijven bleef bleven ga gaat gaan ging gingen '
  + 'laat laten liet lieten').split(' '));
const auxiliaries = new Set([...perfect, ...modal]);
const allForms = (word) => [word.dutch, ...(word.forms || []), ...Object.values(word.laterForms || {}).flat()].map((form) => form.toLowerCase());
const nounForms = new Set(words.filter((word) => word.article).flatMap(allForms));
// Only forms that can close a verb cluster: the infinitive and participle-shaped forms (gezien, opgestaan,
// verteld, begrepen). Present forms and particles such as nodig stay out, and so does anything that is also a noun.
const particles = 'op uit aan mee af in door over terug weg binnen buiten samen na voor toe bij om vast thuis los neer rond tegen achter vrij open dicht kapot schoon bekend kennis plaats deel stil'.split(' ');
const separable = `(?:${particles.join('|')})?`;
// gegaan, gedaan, gestaan and their compounds (opgestaan, meegedaan, ontstaan) end in -aan.
const participle = new RegExp(`^(?:(?:${separable}ge\\p{L}{2,}|(?:be|ver|ont|her|er|mis)\\p{L}{2,})(?:d|t|en)|(?:${separable}ge|be|ver|ont)(?:gaan|daan|staan))$`, 'u');
// A verb is glossed “to walk”; naar “to (towards)” and te “to (te + infinitive)” are not verbs.
const verbs = words.filter((word) => /^to \p{L}/u.test(word.english) && !word.article);
const single = (form) => !/\s/u.test(form) && !nounForms.has(form);
const infinitives = new Set(verbs.map((word) => word.dutch.toLowerCase()).filter(single));
const participles = new Set(verbs.flatMap((word) => allForms(word).slice(1).filter((form) => participle.test(form))).filter(single));
const verbForms = new Set([...infinitives, ...participles]);
/** Any form of a verb, finite ones included: the verb slot of a main clause. */
const anyVerbForm = new Set(verbs.flatMap(allForms).filter(single));
// hebben, zijn and worden go with a participle; modals, gaan, blijven and laten with an infinitive.
const cluster = (aux, verb) => (perfect.has(aux) && participles.has(verb)) || (modal.has(aux) && infinitives.has(verb));
const conjunctions = new Set(('dat omdat als wanneer toen terwijl voordat nadat zodat hoewel of zodra sinds doordat aangezien '
  + 'tenzij totdat tot indien mits die wat waar waarom hoe wie welke waarin waarop waarmee waarover waarnaar waardoor '
  + 'waarvoor waaruit waaraan zoals alsof').split(' '));
// These also start main clauses: a demonstrative (Dat is gebeurd) or a question (Wie heeft gebeld?).
const alsoMainClause = new Set('dat die wat wie welke waar hoe waarom wanneer'.split(' '));
const bare = (token) => normalizeAnswer(token);

function swapClusters(answer) {
  const sentences = answer.match(/[^.?!]+[.?!]*/gu) || [answer];
  const options = sentences.map((sentence) => {
    const question = /\?\s*$/u.test(sentence);
    const parts = sentence.split(/([,;:])/u);
    let variants = [''];
    parts.forEach((part, p) => {
      const choices = [part];
      const match = part.match(/^(\s*)(.*?)([.?!]*\s*)$/su);
      const tokens = match[2].split(/\s+/u).filter(Boolean);
      const n = tokens.length;
      const [a, b] = [bare(tokens[n - 2] || ''), bare(tokens[n - 1] || '')];
      const pair = cluster(a, b) || cluster(b, a);
      // als after zowel, zo or even compares (zowel plastic als glas) and does not start a clause.
      const comparing = (i) => bare(tokens[i]) === 'als' && tokens.slice(0, i).some((token) => ['zowel', 'zo', 'even', 'net'].includes(bare(token)));
      const start = tokens.slice(0, n - 2).findLastIndex((token, i) => conjunctions.has(bare(token)) && !comparing(i)
        && !(i === 0 && alsoMainClause.has(bare(token)) && (p === 0 || question)));
      // The clause needs words between the conjunction and the verbs, and no verb among them:
      // in Zou u dat kunnen herhalen? dat is an object, and the clause is a main clause.
      const inner = tokens.slice(start + 1, n - 2).map(bare);
      // A sentence that opens with its verb is a main clause; dat, die or wat in it starts a clause only when a
      // subject follows (Weet jij dat hij komt?), not when it is the object (Zou u dat even kunnen herhalen?).
      const first = bare(tokens[0] || '');
      const object = p === 0 && start > 0 && (auxiliaries.has(first) || anyVerbForm.has(first)) && alsoMainClause.has(bare(tokens[start]))
        && !subjectAt(inner, 0) && !determiners.has(inner[0]);
      const dependent = start >= 0 && !object && inner.length > 0 && !inner.some((token) => auxiliaries.has(token) || anyVerbForm.has(token));
      // A third verb before the pair (heeft kunnen eten) is a longer cluster: leave its order alone.
      // So is a separable particle (vroeg op moet staan): moving only the verbs would strand it.
      const before = bare(tokens[n - 3] || '');
      const longer = auxiliaries.has(before) || verbForms.has(before) || particles.includes(before);
      if (n >= 3 && pair && dependent && !longer) {
        choices.push(match[1] + [...tokens.slice(0, n - 2), tokens[n - 1], tokens[n - 2]].join(' ') + match[3]);
      }
      variants = variants.flatMap((start) => choices.map((choice) => start + choice));
    });
    return variants;
  });
  return options.reduce((all, list) => all.flatMap((start) => list.map((sentence) => start + sentence)), ['']);
}

const timeNouns = new Set(('dag week maand jaar weekend zomer winter lente herfst keer avond ochtend middag nacht morgen '
  + 'maandag dinsdag woensdag donderdag vrijdag zaterdag zondag januari februari maart april mei juni juli augustus '
  + 'september oktober november december').split(' '));
const timeWords = new Set(('gisteren vandaag morgen nu toen vroeger straks soms vanavond vanmorgen vanochtend vannacht '
  + 'vanmiddag overmorgen eergisteren binnenkort later daarna eerst dan vaak meestal maandag dinsdag woensdag donderdag '
  + 'vrijdag zaterdag zondag').split(' '));
const numbers = new Set('een twee drie vier vijf zes zeven acht negen tien elf twaalf'.split(' '));
// Not jij/je: after the verb they drop its -t (hoef je, je hoeft), so the order cannot simply be swapped.
const subjects = new Set('ik hij zij ze wij we jullie u het men'.split(' '));
const nameSet = new Set(names.map((name) => name.toLowerCase()));
/** Length of a simple subject at token i: a pronoun, a name, two names (Bram en Lotte) or de/het + noun; else 0. */
function subjectAt(tokens, i) {
  const [a, b, c] = tokens.slice(i, i + 3);
  if (nameSet.has(a)) return b === 'en' && nameSet.has(c) ? 3 : 1;
  if (['de', 'het'].includes(a) && nounForms.has(b)) return 2;
  // het is only a subject when no noun follows it (het huis is a noun phrase).
  if (subjects.has(a) && !(a === 'het' && (nounForms.has(b) || /e$/u.test(b || '')))) return 1;
  return 0;
}

/** Length of the time phrase that starts at token i, or 0. A phrase in a list (maandag en dinsdag) does not count. */
function timePhrase(tokens, i) {
  const length = timeLength(tokens, i);
  return length && !['en', 'of', 'tot'].includes(tokens[i + length]) && !timeLength(tokens, i + length) ? length : 0;
}

function timeLength(tokens, i) {
  const [a, b, c] = tokens.slice(i, i + 3);
  if (['op', 'elke', 'elk', 'vorige', 'vorig', 'volgende', 'volgend', 'afgelopen', 'komende'].includes(a) && timeNouns.has(b)) return 2;
  if (a === 'in' && ['het', 'de'].includes(b) && timeNouns.has(c)) return 3;
  if (a === 'in' && (timeNouns.has(b) || /^\d{4}$/u.test(b || ''))) return 2;
  if (a === 's' && ['morgens', 'ochtends', 'middags', 'avonds', 'nachts'].includes(b)) return 2;
  if (a === 'om') {
    let j = 1;
    if (b === 'half') j = 2;
    else if (b === 'kwart' && ['over', 'voor'].includes(c)) j = 3;
    if (!numbers.has(tokens[i + j]) && !/^\d+$/u.test(tokens[i + j] || '')) return 0;
    return tokens[i + j + 1] === 'uur' ? j + 2 : j + 1;
  }
  if ((numbers.has(a) || /^\d+$/u.test(a || '')) && timeNouns.has(b?.replace(/en$/u, '')) && c === 'geleden') return 3;
  if (['een', 'twee', 'drie'].includes(a) && ['dagen', 'weken', 'maanden', 'jaar', 'jaren'].includes(b) && c === 'geleden') return 3;
  return timeWords.has(a) ? 1 : 0;
}

// Unstressed pronouns stay straight after the verb and subject: Zondag scheer ik me niet, not ik scheer zondag me.
const weak = new Set('me mij je jou hem haar het ons jullie ze hun zich u er'.split(' '));

/** Ik heb gisteren gewerkt ↔ Gisteren heb ik gewerkt. Works on normalised text. */
function moveTime(normalised) {
  const tokens = normalised.split(' ');
  // In maart begint de zomertijd en blijft het langer licht: the front phrase also holds up the second half.
  if (tokens.some((token, k) => token === 'en' && anyVerbForm.has(tokens[k + 1]))) return [];
  const front = timePhrase(tokens, 0);
  // Modals are finite verbs too (Vroeger kon Bram … / Bram kon vroeger …); their English glosses do not start with “to”.
  const finite = (token) => anyVerbForm.has(token) || auxiliaries.has(token);
  const subject = front && finite(tokens[front]) ? subjectAt(tokens, front + 1) : 0;
  if (subject && tokens.length > front + 1 + subject && !weak.has(tokens[front + 1 + subject])) {
    const rest = front + 1 + subject;
    return [[...tokens.slice(front + 1, rest), tokens[front], ...tokens.slice(0, front), ...tokens.slice(rest)].join(' ')];
  }
  // After the verb, toen and dan can also start a clause (toen ze kwam), so they only move from the front.
  const first = subjectAt(tokens, 0);
  const verb = first && finite(tokens[first]) ? first : -1;
  const after = verb > 0 && !['toen', 'dan'].includes(tokens[verb + 1]) && tokens.length > verb + 2 ? timePhrase(tokens, verb + 1) : 0;
  if (after) {
    const rest = verb + 1 + after;
    return [[...tokens.slice(verb + 1, rest), tokens[verb], ...tokens.slice(0, verb), ...tokens.slice(rest)].join(' ')];
  }
  return [];
}

/** Full and reduced subject pronouns are interchangeable (jij/je, zij/ze, wij/we). Not where the pronoun is clearly
 * an object or a possessive: als je je sleutel verliest, met je baas, ik stuur je een kopie, Bram droogt ze af. */
const pronounPairs = { jij: 'je', je: 'jij', zij: 'ze', ze: 'zij', wij: 'we', we: 'wij' };
const subjectPronouns = new Set('ik jij je hij zij ze wij we jullie u'.split(' '));
const determiners = new Set('de het een mijn jouw je zijn haar ons onze hun deze die dit dat'.split(' '));
const prepositions = new Set('met over op in aan voor van naar bij uit onder door zonder tegen na om tot achter naast tussen'.split(' '));
function subjectPronoun(tokens, i) {
  const [previous, earlier] = [tokens[i - 1], tokens[i - 2]];
  if (subjectPronouns.has(previous) || prepositions.has(previous)) return false;
  const verb = auxiliaries.has(previous) || anyVerbForm.has(previous);
  // A noun phrase in front is the subject (De gids geeft ze …), unless a preposition makes it a time or place (In de zomer zijn ze …).
  const nounSubject = nounForms.has(earlier) && determiners.has(tokens[i - 3]) && !prepositions.has(tokens[i - 4]);
  return !(verb && (subjectPronouns.has(earlier) || nameSet.has(earlier) || nounSubject));
}
function pronounVariants(text) {
  let variants = [normalizeAnswer(text)];
  variants[0].split(' ').forEach((token, i, tokens) => {
    if (!pronounPairs[token] || !subjectPronoun(tokens, i)) return;
    variants = variants.flatMap((variant) => {
      const parts = variant.split(' ');
      parts[i] = pronounPairs[token];
      return [variant, parts.join(' ')];
    });
  });
  return [...new Set(variants)];
}

const units = 'nul een twee drie vier vijf zes zeven acht negen tien elf twaalf dertien veertien vijftien zestien zeventien achttien negentien'.split(' ');
const tens = ' twintig dertig veertig vijftig zestig zeventig tachtig negentig'.split(' ');
const below100 = (n) => n < 20 ? units[n] : `${n % 10 ? `${units[n % 10]}en` : ''}${tens[Math.floor(n / 10) - 1]}`;
const below1000 = (n) => n < 100 ? below100(n) : `${n >= 200 ? units[Math.floor(n / 100)] : ''}honderd${n % 100 ? below100(n % 100) : ''}`;

/** The ways a number in a dictation is written out, without accents (answers are compared that way):
 * 450 → vierhonderdvijftig; 1914 → negentienveertien, negentienhonderdveertien, duizend negenhonderdveertien. */
export function numberWords(digits) {
  const [whole, decimals] = digits.split(',');
  if (decimals !== undefined) {
    const after = decimals.length > 2 || decimals.startsWith('0') ? [...decimals].map((digit) => units[Number(digit)]).join(' ') : below100(Number(decimals));
    return numberWords(whole).slice(0, 1).map((before) => `${before} komma ${after}`);
  }
  const n = Number(whole);
  if (whole.length > 1 && whole.startsWith('0')) return [];
  if (n < 1000) return [below1000(n)];
  if (n > 9999) return [];
  const [thousands, rest, hundreds, pair] = [Math.floor(n / 1000), n % 1000, Math.floor(n / 100), n % 100];
  const start = `${thousands > 1 ? units[thousands] : ''}duizend`;
  const words = rest ? [`${start} ${below1000(rest)}`, `${start}${below1000(rest)}`] : [start];
  // Years and other four-digit numbers are also read in hundreds or in pairs.
  if (hundreds % 10) words.push(`${below100(hundreds)}honderd${pair ? below100(pair) : ''}`);
  if (hundreds % 10 && pair >= 10) words.push(`${below100(hundreds)}${below100(pair)}`, `${below100(hundreds)} ${below100(pair)}`);
  return words;
}

/** A dictated number may be typed in figures or in words. */
function spelledNumbers(text) {
  let variants = [''];
  let at = 0;
  for (const match of text.matchAll(/\d+(?:,\d+)?/gu)) {
    const options = [match[0], ...numberWords(match[0])];
    const before = text.slice(at, match.index);
    variants = variants.length * options.length > 96 ? variants.map((variant) => variant + before + match[0])
      : variants.flatMap((variant) => options.map((option) => variant + before + option));
    at = match.index + match[0].length;
  }
  return variants.map((variant) => variant + text.slice(at));
}

const cache = new WeakMap();

/** Every normalised answer accepted for a drill item. `kind` and `task` come from itemModel. */
export function acceptedAnswers(item, { kind, answer, task } = {}) {
  if (cache.has(item)) return cache.get(item);
  const authored = [answer ?? item.answer, ...(item.accept || [])].filter((text) => typeof text === 'string');
  const exact = kind === 'listen';
  const ordered = /\b(start|begin)\b/iu.test(task || '');
  const raw = exact ? authored.flatMap(spelledNumbers) : authored.flatMap(swapClusters);
  const normalised = raw.flatMap(pronounVariants);
  const moved = !exact && !ordered && kind === 'translate' ? normalised.flatMap(moveTime).flatMap(pronounVariants) : [];
  const result = [...new Set([...normalised, ...moved])];
  cache.set(item, result);
  return result;
}

export function isAccepted(value, item, model) {
  const given = normalizeAnswer(value);
  return Boolean(given) && acceptedAnswers(item, model).includes(given);
}

/** Longest common subsequence of two token lists, as matched index pairs. */
function lcs(a, b) {
  const table = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i -= 1) for (let j = b.length - 1; j >= 0; j -= 1) {
    table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
  }
  const pairs = [];
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    if (a[i] === b[j]) { pairs.push([i, j]); i += 1; j += 1; }
    else if (table[i + 1][j] >= table[i][j + 1]) i += 1;
    else j += 1;
  }
  return pairs;
}

/**
 * Which words of a wrong answer differ from the nearest accepted answer.
 * Returns the learner's own words, each { text, ok }, with { missing: true } markers where words are missing.
 */
export function answerDiff(value, item, model) {
  const given = String(value).trim().split(/\s+/u).filter(Boolean);
  const best = nearest(given.map(bare), item, model);
  if (!best) return null;
  // Between two matched words, more expected words than written ones means something is missing.
  const out = [];
  let [givenAt, expectedAt] = [0, 0];
  for (const [i, j] of [...best.pairs, [given.length, best.target.length]]) {
    given.slice(givenAt, i).forEach((text) => out.push({ text, ok: false }));
    if (j - expectedAt > i - givenAt) out.push({ missing: true });
    if (i < given.length) out.push({ text: given[i], ok: true });
    [givenAt, expectedAt] = [i + 1, j + 1];
  }
  return out;
}

function nearest(keys, item, model) {
  let best = null;
  for (const option of acceptedAnswers(item, model)) {
    const target = option.split(' ');
    const pairs = lcs(keys, target);
    const score = pairs.length * 2 - target.length - keys.length;
    if (!best || score > best.score) best = { score, pairs, target };
  }
  return best;
}

/**
 * The words of the nearest accepted answer that a wrong answer lacks, as written by the author (accents kept):
 * the words the learner did not know. Empty when every expected word is there (only an extra word was typed).
 */
export function answerGaps(value, item, model) {
  const best = nearest(String(value).trim().split(/\s+/u).filter(Boolean).map(bare), item, model);
  if (!best) return [];
  const authored = new Map([model?.answer ?? item.answer, ...(item.accept || [])].filter((text) => typeof text === 'string')
    .flatMap((text) => text.split(/\s+/u)).map((token) => [bare(token), token.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')]));
  const matched = new Set(best.pairs.map(([, j]) => j));
  return best.target.filter((_, j) => !matched.has(j)).map((token) => authored.get(token) || token);
}
