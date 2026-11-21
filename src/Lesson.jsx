import Illustration from './Illustration.jsx';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Eye, Headphones, Sprout, BookOpen } from 'lucide-react';
import { grammarPoints, lessons, voiceFor, wordById, wordsIn } from './content.js';
import { completeStep, completeLesson, lessonPosition, setLessonPosition } from './learning.js';
import { seededShuffle, tokenize } from './curriculum/text.js';
import { isAccepted } from './curriculum/answers.js';
import { names } from './curriculum/plan.js';
import { AudioButton, PlayAllButton, useAudio } from './audio.jsx';
import { DrillItem, Rich, checkItem, imageAlt, itemModel, missedWords } from './Exercises.jsx';
import { Speak, StudioComplete, Write } from './Studio.jsx';
import { addDispute } from './disputes.js';

/** Page titles end with a full stop unless they already end with punctuation (“Where is it?”). */
export const heading = (title) => /[.?!…]$/u.test(title) ? title : `${title}.`;

function label(step) {
  if (step.type === 'picture') return step.listen ? 'Listen & recognise' : 'Read & recognise';
  if (step.type === 'reading') return 'Read & answer';
  if (step.type !== 'drill') return { observe: 'Look & listen', grammar: 'Grammar', arrange: 'Build a sentence', story: 'Read', complete: 'A moment to pause', speak: 'Speak', write: 'Write' }[step.type];
  if (step.layout === 'table') return 'Conjugate';
  if (step.items.every(item => item.listen)) return step.items.every(item => item.choices || step.choices) ? 'Listen & choose' : 'Dictation';
  if (step.items.every(item => item.en && !item.nl)) return 'Translate';
  return step.choices ? 'Choose' : 'Write';
}

export default function Lesson({ lesson, state, setState, preferences, setPreferences, navigate, encounter }) {
  const index = lessonPosition(state, lesson);
  const step = lesson.steps[index];
  const { stop } = useAudio();
  useEffect(() => { setState(s => s.positionStepIds?.[lesson.id] === step.id ? s : setLessonPosition(s, lesson, index)); }, [lesson.id, step.id]);
  useEffect(() => { stop(); window.scrollTo({ top: 0, behavior: 'instant' }); }, [index]);
  function next() {
    const finished = index === lesson.steps.length - 1;
    setState(s => setLessonPosition(completeStep(finished ? completeLesson(s, lesson.id) : s, step.id), lesson, finished ? 0 : index + 1));
    if (finished) navigate('book');
  }
  const parts = [...new Set(lesson.steps.map(s => s.part))];
  return <div className="lesson-page page-enter">
    <div className="reader-nav"><button className="text-link" onClick={() => navigate('book')}><ArrowLeft size={15} /> The book</button><span>LESSON {String(lesson.number).padStart(2, '0')} <span className="reader-nav-divider">/</span> {lesson.title}</span><span>{index + 1} <span className="muted">/ {lesson.steps.length}</span></span></div>
    <div className="reader-progress" aria-label={`Page ${index + 1} of ${lesson.steps.length}`}>{lesson.steps.map((s, i) => <span key={s.id} className={`${i <= index ? 'filled' : ''} ${i > 0 && lesson.steps[i - 1].part !== s.part ? 'part-start' : ''}`} />)}</div>
    <div className="reader-toolbar"><span className="small-caps">PART {parts.indexOf(step.part) + 1} · {step.part.toUpperCase()} <span className="reader-nav-divider">/</span> {label(step).toUpperCase()}</span><div><button className={preferences.slow ? 'tool-toggle selected' : 'tool-toggle'} onClick={() => setPreferences(p => ({ ...p, slow: !p.slow }))} aria-pressed={preferences.slow}><Headphones size={15} />{preferences.slow ? 'Slow audio' : 'Normal audio'}</button><button className={preferences.translations ? 'tool-toggle selected' : 'tool-toggle'} onClick={() => setPreferences(p => ({ ...p, translations: !p.translations }))} aria-pressed={preferences.translations}><Eye size={15} /> English</button></div></div>
    <ExercisePage key={step.id} {...{ step, lesson, preferences, encounter, next, navigate }} back={index > 0 ? () => setState(s => setLessonPosition(s, lesson, index - 1)) : null}
      skip={index < lesson.steps.length - 1 ? () => setState(s => setLessonPosition(s, lesson, index + 1)) : null} />
  </div>;
}

function ExercisePage({ step, lesson, preferences, encounter, next, back, skip, navigate }) {
  const [done, setDone] = useState(!['picture', 'arrange', 'drill', 'reading'].includes(step.type));
  const [skippable, setSkippable] = useState(false);
  useEffect(() => { if (['observe', 'story', 'grammar'].includes(step.type)) encounter(step.wordIds, null, `exposure:${step.id}`); }, [step.id]);
  // Once a page is solved the cursor waits on “Turn the page”, so the next Enter turns it.
  const turn = useRef(null);
  const solved = useRef(done);
  useEffect(() => { if (done && !solved.current) turn.current?.focus({ preventScroll: true }); solved.current = done; }, [done]);
  // Enter always checks the page (answer boxes do it themselves); with nothing left to check it turns the page.
  // A focused button keeps its own Enter, except the tiles, choices and pictures of the exercise.
  const act = useRef(null);
  act.current = (event) => {
    if (event.key !== 'Enter' || event.repeat || event.isComposing || event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable || document.querySelector('.modal-backdrop')) return;
    const form = document.getElementById(`check-${step.id}`);
    const answer = Boolean(form?.contains(target) && target.closest('.word-token, .picture-option'));
    if (target.closest('button, a, summary, audio, video') && !answer) return;
    event.preventDefault();
    if (done) next(); else form?.requestSubmit();
  };
  useEffect(() => {
    const onKey = (event) => act.current(event);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  const props = { step, lesson, preferences, encounter, onDone: () => setDone(true), onStuck: () => setSkippable(true) };
  if (step.type === 'complete') return lesson.track === 'studio' ? <StudioComplete {...{ step, lesson, next, back, navigate }} /> : <Complete {...{ step, lesson, next, back }} />;
  return <section className="exercise-page">
    <div className="exercise-heading"><h1>{heading(step.title)}</h1>{step.instruction && <p>{step.instruction}</p>}</div>
    {step.type === 'observe' && <Observe step={step} preferences={preferences} />}
    {step.type === 'grammar' && <Grammar step={step} preferences={preferences} />}
    {step.type === 'story' && <Story step={step} preferences={preferences} />}
    {step.type === 'picture' && <Picture {...props} />}
    {step.type === 'arrange' && <Arrange {...props} />}
    {step.type === 'drill' && <Drill {...props} />}
    {step.type === 'reading' && <Reading {...props} />}
    {step.type === 'speak' && <Speak step={step} lesson={lesson} preferences={preferences} />}
    {step.type === 'write' && <Write step={step} lesson={lesson} preferences={preferences} />}
    <div className="reader-bottom"><button className="text-link" disabled={!back} onClick={back}><ArrowLeft size={16} /> Previous page</button><span className="reader-bottom-note">{['speak', 'write'].includes(step.type) ? 'Take your time; this page is yours.' : done ? 'Say it out loud once more before you move on.' : 'Mistakes are part of the practice.'}</span>{done ? <button ref={turn} className="primary-button" onClick={next}>Turn the page <ArrowRight size={17} /></button> : <span className="reader-actions">{skippable ? <button className="secondary-button" onClick={next}>Move on anyway</button> : skip && <button className="text-link" onClick={skip}>Skip this page <ArrowRight size={16} /></button>}<button className="primary-button" type="submit" form={`check-${step.id}`}>Check my answers <Check size={17} /></button></span>}</div>
  </section>;
}

function Observe({ step, preferences }) {
  return <><div className={`observation-grid cards-${Math.min(step.cards.length, 3)}`}>{step.cards.map((card, i) => <article className="observation-card" key={i}>{card.image ? <Illustration image={card.image} alt={imageAlt(card.image)} /> : <div className="word-typography" lang="nl">{card.term || card.nl.split(/[ .?!]/)[0]}</div>}<div className="observation-text">{card.term && <div className="vocabulary-term"><strong lang="nl">{card.term}</strong><AudioButton text={card.term} />{preferences.translations && <small>{card.gloss}</small>}</div>}<span lang="nl">{card.nl}</span><AudioButton text={card.nl} />{preferences.translations && <small>{card.en}</small>}</div></article>)}</div>{step.note && <div className="gentle-note"><Sprout size={22} /><p>{step.note}</p></div>}</>;
}

function Grammar({ step, preferences }) {
  return <article className="grammar-page">
    <div className="grammar-body">{step.body.map((paragraph, i) => <p key={i}><Rich text={paragraph} /></p>)}</div>
    {step.tables?.length > 0 && <div className="grammar-tables">{step.tables.map((table, t) => <table key={t} className="grammar-table">{table.caption && <caption>{table.caption}</caption>}<tbody>{table.rows.map((row, r) => <tr key={r}><td lang="nl"><Rich text={row.nl} /></td>{row.en && <td className="muted">{row.en}</td>}<td><AudioButton text={row.nl} /></td></tr>)}</tbody></table>)}</div>}
    {step.examples?.length > 0 && <div className="grammar-examples"><div className="grammar-examples-head"><span className="small-caps">EXAMPLES</span><PlayAllButton id={`examples-${step.id}`} texts={step.examples.map(e => e.nl)} /></div>{step.examples.map((example, i) => <div className="grammar-example" key={i}><div><span lang="nl"><Rich text={example.nl} /></span><small>{example.en}</small></div><AudioButton text={example.nl} /></div>)}</div>}
    {step.note && <div className="gentle-note"><BookOpen size={20} /><p><Rich text={step.note} /></p></div>}
    {step.glossary?.length > 0 && <p className="reading-glossary page-glossary"><span className="small-caps">NEW ON THIS PAGE</span>{step.glossary.map((entry) => <span key={entry.nl}><b lang="nl">{entry.nl}</b> {entry.en}</span>)}</p>}
  </article>;
}

function Story({ step, preferences }) {
  const [english, setEnglish] = useState(false);
  const show = preferences.translations && english;
  return <div className="story-page"><Illustration className="story-scene" image={step.image} alt={imageAlt(step.image)} />
    <div className="story-tools"><PlayAllButton id={`story-${step.id}`} texts={step.lines.map(l => ({ text: l.nl, voice: voiceFor(l.nl, l.speaker) }))} label="Listen to it all" /><button type="button" className="subtle-link" onClick={() => setEnglish(!english)} disabled={!preferences.translations}>{english ? 'Hide the English' : 'Show the English'}</button></div>
    <div className="story-lines">{step.lines.map((line, i) => <div className="story-line" key={i}>{line.image && <Illustration image={line.image} />}<div>{line.speaker && <b className="story-speaker">{line.speaker}</b>}<span lang="nl">{line.nl}</span>{show && <small>{line.en}</small>}</div><AudioButton text={line.nl} voice={voiceFor(line.nl, line.speaker)} /></div>)}</div>
    {step.note && <div className="pattern-note"><Rich text={step.note} /></div>}
  </div>;
}

const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const wholeWord = (source, flags) => new RegExp(`(?<![\\p{L}])(${source})(?![\\p{L}])`, flags);

/** Words from the page glossary, marked in the Dutch text. */
function Glossed({ text, glossary }) {
  if (!glossary.length) return text;
  const pattern = wholeWord(glossary.map((entry) => escape(entry.nl)).join('|'), 'giu');
  return text.split(pattern).map((part, i) => i % 2 ? <span className="glossed" key={i}>{part}</span> : part);
}

/**
 * A longer text with questions. A paragraph's English and the meanings of its new words stay hidden until the
 * questions about it are answered correctly or the answers are shown.
 */
function Reading({ step, lesson, preferences, encounter, onDone, onStuck }) {
  const [open, setOpen] = useState(() => step.paragraphs.map(() => false));
  const glossary = step.glossary || [];
  function resolve(statuses, revealed) {
    setOpen(step.paragraphs.map((_, p) => step.items.every((item, i) => item.paragraph !== p || revealed || statuses[i] === 'correct')));
  }
  const glossesIn = (text) => glossary.filter((entry) => wholeWord(escape(entry.nl), 'iu').test(text));
  return <div className="reading-page">
    <div className="story-tools"><PlayAllButton id={`reading-${step.id}`} texts={step.paragraphs.map((p) => p.nl)} label="Listen to it all" /></div>
    <div className="reading-text">{step.paragraphs.map((paragraph, i) => <div className="reading-paragraph" key={i}>
      <div className="reading-nl"><p lang="nl"><Glossed text={paragraph.nl} glossary={glossary} /></p><AudioButton text={paragraph.nl} /></div>
      {open[i] ? <div className="reading-help">
        {preferences.translations && <p className="reading-en">{paragraph.en}</p>}
        {glossesIn(paragraph.nl).length > 0 && <p className="reading-glossary">{glossesIn(paragraph.nl).map((entry) => <span key={entry.nl}><b lang="nl">{entry.nl}</b> {entry.en}</span>)}</p>}
      </div> : <p className="reading-locked">The English for this paragraph appears once you have answered its questions.</p>}
    </div>)}</div>
    <h2 className="reading-questions">Questions</h2>
    <Drill {...{ step, lesson, preferences, encounter, onDone, onStuck }} onResolve={resolve} />
  </div>;
}

function Feedback({ status, explanation, wrongCount, total, correctCount = 0, onReveal, revealed }) {
  if (!status) return null;
  const correct = status === 'correct';
  // Nothing marked wrong: the page was checked with boxes still empty.
  const unfinished = !correct && wrongCount === 0;
  return <div className={`answer-feedback ${correct ? 'correct' : 'retry'}`} role="status"><span className="feedback-icon">{correct ? <Check size={19} /> : <RotateCcw size={19} />}</span><div>
    <strong>{correct ? 'Correct.' : unfinished ? correctCount ? `${correctCount} of ${total} correct so far.` : 'Nothing to check yet.' : total > 1 ? `${wrongCount} of ${total} still need work.` : 'Not yet.'}</strong>
    <p>{correct ? explanation || 'Read it once more, out loud.' : revealed ? 'The answers are shown. Type them in yourself — writing them is how they stick.' : unfinished ? 'Empty boxes are left alone. Enter checks what you have typed.' : 'Look at the marked answers again: verb ending, article, word order.'}</p>
    {!correct && !revealed && <button type="button" className="subtle-link" onClick={onReveal}>Show me the answers</button>}
  </div></div>;
}

function Picture({ step, encounter, onDone, onStuck }) {
  const [selected, setSelected] = useState('');
  const [status, setStatus] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const missed = useRef(false);
  function check(e) {
    e.preventDefault();
    if (!selected || status === 'correct') return;
    const correct = selected === step.answer;
    setStatus(correct ? 'correct' : 'wrong');
    if (correct) { encounter(step.wordIds, revealed || missed.current ? null : true, `passed:${step.id}`); onDone(); }
    else if (!missed.current) { missed.current = true; encounter(step.wordIds, false, `missed:${step.id}:${Date.now()}`); }
  }
  // 1, 2, 3 … choose a picture; Enter checks.
  const solved = status === 'correct';
  useEffect(() => {
    function onKey(event) {
      const choice = step.choices[Number(event.key) - 1];
      if (!choice || solved || event.metaKey || event.ctrlKey || event.altKey || ['INPUT', 'TEXTAREA'].includes(event.target.tagName) || document.querySelector('.modal-backdrop')) return;
      setSelected(choice.image); setStatus(null);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [step.id, solved]);
  return <form id={`check-${step.id}`} onSubmit={check}>
    {step.listen ? <div className="listening-player"><AudioButton text={step.nl} label="Listen to the sentence" className="audio-wide" conceal={status !== 'correct'} />{status === 'correct' && <p className="transcript" lang="nl">{step.nl}</p>}</div>
      : <div className="sentence-prompt"><span lang="nl">{step.nl}</span><AudioButton text={step.nl} /></div>}
    <div className="picture-options" role="group" aria-label="Choose a picture">{step.choices.map((choice, i) => <button type="button" key={choice.image} className={`picture-option ${selected === choice.image ? 'selected' : ''} ${status === 'correct' && selected === choice.image ? 'correct' : ''} ${revealed && choice.image === step.answer ? 'revealed' : ''}`} onClick={() => { setSelected(choice.image); setStatus(null); }} disabled={status === 'correct'} aria-pressed={selected === choice.image} aria-label={`Picture ${i + 1}: ${imageAlt(choice.image)}`}><Illustration image={choice.image} /><span className="option-index">{status === 'correct' && selected === choice.image ? <Check size={15} /> : i + 1}</span>{status === 'correct' && <span lang="nl" className="revealed-label">{choice.nl}</span>}</button>)}</div>
    <Feedback status={status} explanation={step.explanation || step.en} total={1} wrongCount={1} revealed={revealed} onReveal={() => { setRevealed(true); onStuck(); }} />
  </form>;
}

function Arrange({ step, encounter, onDone, onStuck }) {
  const tokens = useRef(seededShuffle([...tokenize(step.nl), ...(step.distractors || [])].map(t => names.includes(t) ? t : t.toLowerCase()), step.id)).current;
  const needed = tokenize(step.nl).length;
  const [arranged, setArranged] = useState([]);
  const [status, setStatus] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const missed = useRef(false);
  function check(e) {
    e.preventDefault();
    if (arranged.length !== needed || status === 'correct') return;
    // The checker of typed translations: any accepted word order that these tiles can build. A page that asks
    // for one order (“Today, first”) keeps it.
    const ordered = /\b(first|start|begin)\b/iu.test(`${step.title} ${step.instruction || ''}`);
    const correct = isAccepted(arranged.map(i => tokens[i]).join(' '), step, { kind: 'translate', answer: step.nl, task: ordered ? 'begin' : '' });
    setStatus(correct ? 'correct' : 'wrong');
    if (correct) { encounter(step.wordIds, revealed || missed.current ? null : true, `passed:${step.id}`); onDone(); }
    else if (!missed.current) { missed.current = true; encounter(step.wordIds, false, `missed:${step.id}:${Date.now()}`); }
  }
  const edit = (list) => { setArranged(list); setStatus(null); };
  return <form id={`check-${step.id}`} onSubmit={check} className="arrange-exercise">{step.image && <Illustration image={step.image} alt={imageAlt(step.image)} />}<div className="sentence-builder">
    <p className="arrange-english">{step.en}</p>
    <div className={`answer-slot ${status === 'correct' ? 'correct' : ''}`} aria-label="Your sentence" aria-live="polite">{arranged.length ? arranged.map((tokenIndex, i) => <button type="button" key={tokenIndex} lang="nl" className="word-token" disabled={status === 'correct'} onClick={() => edit(arranged.filter((_, j) => j !== i))}>{tokens[tokenIndex]}</button>) : <span>Tap the words in order… {step.distractors?.length ? `(${step.distractors.length === 1 ? 'one word is' : `${step.distractors.length} words are`} not needed)` : ''}</span>}</div>
    <div className="token-bank">{tokens.map((token, i) => <button type="button" key={i} lang="nl" className="word-token" disabled={arranged.includes(i) || status === 'correct' || arranged.length >= needed} onClick={() => edit([...arranged, i])}>{token}</button>)}</div>
    <button type="button" className="subtle-link" onClick={() => edit([])} disabled={status === 'correct'}><RotateCcw size={13} /> Start the sentence again</button>
    {status === 'correct' && <p className="drill-done" lang="nl"><AudioButton text={step.nl} />{step.nl}</p>}
    {revealed && status !== 'correct' && <p className="drill-reveal">Answer: <b lang="nl">{step.nl}</b></p>}
    <Feedback status={status} explanation={step.explanation} total={1} wrongCount={1} revealed={revealed} onReveal={() => { setRevealed(true); onStuck(); }} />
  </div></form>;
}

function Drill({ step, lesson, preferences, encounter, onDone, onStuck, onResolve }) {
  const [values, setValues] = useState(() => step.items.map(() => ''));
  const [statuses, setStatuses] = useState(() => step.items.map(() => null));
  const [revealed, setRevealed] = useState(false);
  const [checked, setChecked] = useState(false);
  const missed = useRef(new Set());
  const allCorrect = statuses.every(s => s === 'correct');
  const wordsOf = (i) => wordsIn(...[itemModel(step.items[i], step).spoken, step.items[i].nl, step.items[i].listen, step.items[i].answer].filter(Boolean));
  const progressId = (i) => step.items[i].progressId || `${step.id}:${i}`;
  const box = (i) => document.getElementById(`${step.id}-item-${i}`);
  /** Put the cursor in the next box that still needs an answer, starting after `from`. */
  function focusOpen(list, from = -1) {
    const order = [...list.keys()].map((i) => (i + from + 1) % list.length);
    const target = order.find((i) => list[i] !== 'correct' && box(i));
    if (target !== undefined) requestAnimationFrame(() => box(target)?.focus());
  }
  /** Check the boxes that have an answer. An empty box is not a mistake: it stays as it is. */
  function check(e) {
    e.preventDefault();
    if (allCorrect) return;
    const active = step.items.findIndex((_, i) => box(i) && box(i) === document.activeElement);
    const next = step.items.map((item, i) => statuses[i] === 'correct' || !values[i].trim() ? statuses[i] : checkItem(item, values[i], step) ? 'correct' : 'wrong');
    next.forEach((status, i) => {
      if (statuses[i] === 'correct' || !values[i].trim()) return;
      if (status === 'correct') encounter(wordsOf(i), revealed || missed.current.has(i) ? null : true, `passed:${progressId(i)}`);
      // Only the words that were wrong go back to review, not every word of the sentence.
      else if (!missed.current.has(i)) { missed.current.add(i); encounter(missedWords(step.items[i], values[i], step, wordsOf(i)), false, `missed:${progressId(i)}:${Date.now()}`); }
    });
    setStatuses(next); setChecked(true); onResolve?.(next, revealed);
    if (next.every(s => s === 'correct')) onDone();
    // Stay in a box that is wrong; from a correct one, move on to the next open box.
    else if (active < 0 || next[active] === 'correct') focusOpen(next, active);
  }
  /** Asking for the answers gives up on every box that is not right yet. */
  function reveal() {
    const next = statuses.map(s => s === 'correct' ? s : 'wrong');
    next.forEach((status, i) => {
      if (status === 'correct' || missed.current.has(i)) return;
      missed.current.add(i);
      encounter(wordsOf(i), false, `missed:${progressId(i)}:${Date.now()}`);
    });
    setStatuses(next); setRevealed(true); onStuck(); onResolve?.(next, true);
    focusOpen(next);
  }
  /** The learner overrules the checker: count it as right, and keep it for the author to review. */
  function dispute(i) {
    const item = step.items[i];
    const model = itemModel(item, step);
    addDispute({ lessonId: lesson.id, lessonNumber: lesson.number, lessonTitle: lesson.title, stepId: step.id, page: step.title,
      prompt: item.en || item.nl || '', task: model.task || '', expected: model.answer, given: values[i].trim() });
    const next = statuses.map((s, j) => j === i ? 'correct' : s);
    setStatuses(next); onResolve?.(next, revealed);
    if (next.every(s => s === 'correct')) onDone(); else focusOpen(next, i);
  }
  const wrong = statuses.filter(s => s === 'wrong').length;
  return <form id={`check-${step.id}`} onSubmit={check} className={`drill ${step.layout === 'table' ? 'drill-table' : ''} ${step.responseLines ? 'drill-messages' : ''}`} noValidate>
    {step.image && <Illustration className="drill-hero" image={step.image} alt={imageAlt(step.image)} />}
    {step.layout === 'table' && step.verb && <div className="drill-table-head" lang="nl">{step.verb}{step.verbEn && <small>{step.verbEn}</small>}</div>}
    <div className="drill-items">{step.items.map((item, i) => <DrillItem key={i} {...{ item, step, index: i, value: values[i], status: statuses[i], revealed, translations: preferences.translations }} onDispute={() => dispute(i)} autoFocus={i === 0 && !step.choices && !item.choices} onChange={value => { setValues(v => v.map((old, j) => j === i ? value : old)); setStatuses(s => s.map((old, j) => j === i && old === 'wrong' ? null : old)); }} />)}</div>
    {checked && <Feedback status={allCorrect ? 'correct' : 'wrong'} explanation={step.explanation} total={step.items.length} wrongCount={wrong} correctCount={statuses.filter(s => s === 'correct').length} revealed={revealed} onReveal={reveal} />}
  </form>;
}

function Complete({ step, lesson, next, back }) {
  const nextLesson = lessons[lesson.number];
  return <section className="completion-page"><div className="completion-art"><Illustration image={lesson.image} alt={imageAlt(lesson.image)} /><span><Check size={23} /></span></div><div className="eyebrow">LESSON {lesson.number} COMPLETE</div><h1>{heading(step.title)}</h1><p>{step.instruction}</p>
    <div className="completion-columns">{lesson.targets.length > 0 && <div><span className="small-caps">YOUR {lesson.targets.length} TARGET WORDS</span><div className="collected-words">{lesson.targets.map(id => <span lang="nl" key={id}>{wordById[id].article ? `${wordById[id].article} ` : ''}{wordById[id].dutch}</span>)}</div></div>}
      <div><span className="small-caps">GRAMMAR TO KEEP PRACTISING</span><ul className="completion-grammar">{(lesson.reviewGrammar || lesson.grammar).map(id => { const point = grammarPoints.find(g => g.id === id); return <li key={id}><strong>{point.title}</strong> — {point.summary}</li>; })}</ul></div></div>
    <p className="completion-note">{lesson.answers} answers in this lesson. {nextLesson?.available ? `Continue with “${nextLesson.title}”, and revisit these words in A little review.` : 'Keep these words active with A little review while the next lessons are prepared.'}<br />Come back tomorrow for a review — that is when it really sticks.</p>
    <button className="primary-button" onClick={next}>Finish this lesson <Check size={17} /></button>{back && <button className="text-link completion-back" onClick={back}><ArrowLeft size={15} /> Read the last page again</button>}</section>;
}
