import Illustration from './Illustration.jsx';
import React, { Fragment, useLayoutEffect, useRef } from 'react';
import { Check, X } from 'lucide-react';
import { AudioButton, useAudio } from './audio.jsx';
import { images, itemModel, missedWords } from './content.js';
import { answerDiff, isAccepted } from './curriculum/answers.js';
import { isDisputed } from './disputes.js';

/** “**bold**”, “*italic*” and “[ending]” highlights, nestable, as React nodes. */
export function Rich({ text }) {
  const parts = [];
  let bold = false, italic = false, mark = false, buffer = '';
  const flush = () => { if (buffer) parts.push({ text: buffer, bold, italic, mark }); buffer = ''; };
  for (let i = 0; i < text.length; i += 1) {
    if (text.startsWith('**', i)) { flush(); bold = !bold; i += 1; }
    else if (text[i] === '*') { flush(); italic = !italic; }
    else if (text[i] === '[' || text[i] === ']') { flush(); mark = text[i] === '['; }
    else buffer += text[i];
  }
  flush();
  return parts.map((part, i) => {
    let node = part.text;
    if (part.mark) node = <mark>{node}</mark>;
    if (part.bold) node = <strong>{node}</strong>;
    if (part.italic) node = <em>{node}</em>;
    return <Fragment key={i}>{node}</Fragment>;
  });
}

export const imageAlt = (key) => images[key] || 'an illustration';

export { itemModel, missedWords };
export function checkItem(item, value, step) {
  const model = itemModel(item, step);
  return isAccepted(value, item, model) || isDisputed(model.answer, value);
}

/**
 * One answer box. Enter always checks the page and never starts a new line: a sentence box wraps and grows with
 * its text instead, and a gap widens as you type. In a dictation Esc plays the recording again.
 */
function AnswerField({ sentence, gap, value, onChange, replay, className, ...rest }) {
  const ref = useRef(null);
  const fit = () => {
    if (!sentence || !ref.current) return;
    ref.current.style.height = 'auto';
    ref.current.style.height = `${ref.current.scrollHeight + 2}px`;
  };
  useLayoutEffect(fit, [sentence, value]);
  // The text wraps differently when the box changes width (a rotated phone, a resized window).
  useLayoutEffect(() => {
    if (!sentence || !ref.current || typeof ResizeObserver === 'undefined') return undefined;
    let width = ref.current.offsetWidth;
    const observer = new ResizeObserver(() => { if (ref.current && ref.current.offsetWidth !== width) { width = ref.current.offsetWidth; fit(); } });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [sentence]);
  function onKeyDown(event) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === 'Enter') { event.preventDefault(); event.currentTarget.form?.requestSubmit(); }
    else if (event.key === 'Escape' && replay) { event.preventDefault(); replay(); }
  }
  const Field = sentence ? 'textarea' : 'input';
  return <Field ref={ref} rows={sentence ? 1 : undefined} className={className} lang="nl" autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck="false" enterKeyHint="done"
    value={value} onChange={(event) => onChange(event.target.value.replace(/\s*[\r\n]+\s*/gu, ' '))} onKeyDown={onKeyDown}
    style={gap ? { width: `${Math.max(12, value.length + 2)}ch` } : undefined} {...rest} />;
}

/** The learner's own words, with those that differ from the nearest accepted answer marked. */
function Diff({ item, step, value }) {
  const words = answerDiff(value, item, itemModel(item, step));
  if (!words?.some((word) => word.missing || !word.ok)) return null;
  return <p className="drill-diff" lang="nl"><span className="drill-diff-label">Check the marked words:</span> {words.map((word, i) => word.missing
    ? <span key={i} className="diff-missing" title="A word is missing here" aria-label="a word is missing here">‸</span>
    : <Fragment key={i}>{word.ok ? <span>{word.text}</span> : <mark className="diff-wrong">{word.text}</mark>} </Fragment>)}</p>;
}

/**
 * One drill item. `status` is null | 'correct' | 'wrong'; `revealed` shows the answer under a wrong item.
 * Used by lesson drills and by the review.
 */
export function DrillItem({ item, step = {}, index, value, onChange, status, revealed, translations, autoFocus, onDispute }) {
  const { kind, choices, answer, spoken, task } = itemModel(item, step);
  const locked = status === 'correct';
  const inputId = `${step.id || 'review'}-item-${index}`;
  const { speak } = useAudio();
  const input = (className = '', extra = {}) => <AnswerField id={inputId} className={`drill-input ${className} ${status || ''}`} value={value} disabled={locked} onChange={onChange} autoFocus={autoFocus}
    replay={kind === 'listen' ? () => speak(item.listen) : undefined} {...extra} />;
  const buttons = choices && <div className="drill-choices" role="group" aria-label="Choose an answer">{choices.map(choice => <button type="button" key={choice} lang="nl" className={`word-token ${value === choice ? 'selected' : ''} ${locked && value === choice ? 'correct' : ''}`} aria-pressed={value === choice} disabled={locked} onClick={() => onChange(choice)}>{choice}</button>)}</div>;
  const mark = status && <span className={`drill-mark ${status}`} aria-label={status === 'correct' ? 'Correct' : 'Not yet right'}>{status === 'correct' ? <Check size={14} /> : <X size={14} />}</span>;

  if (kind === 'row') return <div className={`drill-row ${status || ''}`}>
    <label htmlFor={inputId} lang="nl" className="drill-row-label">{item.label}{item.gloss && <small>{item.gloss}</small>}</label>
    {choices ? buttons : input('row-input')}
    <span className="drill-row-end">{mark}{locked && <AudioButton text={spoken} />}</span>
    {revealed && status === 'wrong' && <span className="drill-reveal">→ <b lang="nl">{answer}</b></span>}
  </div>;
  const typed = status === 'wrong' && !choices && value.trim();

  return <div className={`drill-item ${status || ''} ${item.image ? 'has-image' : ''}`}>
    <span className="drill-number">{index + 1}</span>
    {item.image && <Illustration className="drill-image" image={item.image} alt={imageAlt(item.image)} />}
    <div className="drill-body">
      {kind === 'listen' && <div className="drill-listen"><AudioButton text={item.listen} label="Play" className="audio-wide" conceal={!locked} />{locked && <span lang="nl">{item.listen}</span>}</div>}
      {kind === 'cloze' && <p className="drill-sentence" lang="nl">{item.nl.split('___')[0]}{choices ? <span className="blank-word">{value || '…'}</span> : <label className="inline-blank"><span className="sr-only">Missing word</span>{input('inline', { gap: true })}</label>}{item.nl.split('___')[1]}{item.cue && <span className="drill-cue">({item.cue})</span>}</p>}
      {kind === 'transform' && <p className="drill-sentence" lang="nl">{item.nl} <AudioButton text={item.nl} />{item.cue && <span className="drill-cue">{item.cue}</span>}</p>}
      {kind === 'translate' && <p className="drill-english">{item.en}</p>}
      {item.en && kind !== 'translate' && (kind === 'cloze' || translations) && <p className="drill-gloss">{item.en}</p>}
      {task && kind !== 'cloze' && <span className="drill-task">{task}</span>}
      {choices && kind !== 'row' ? buttons : kind !== 'cloze' && <label className="block-answer"><span className="sr-only">{kind === 'translate' ? 'Dutch translation' : kind === 'listen' ? 'What you hear' : 'Your answer'}</span>{input('block', { sentence: true, placeholder: kind === 'translate' ? 'In Dutch…' : kind === 'listen' ? 'Type what you hear… (Esc plays it again)' : 'Your answer…' })}</label>}
      {typed && value.trim().includes(' ') && <Diff {...{ item, step, value }} />}
      {revealed && status === 'wrong' && <p className="drill-reveal">Answer: <b lang="nl">{answer}</b></p>}
      {typed && onDispute && kind !== 'listen' && <button type="button" className="subtle-link dispute-link" onClick={onDispute}>I think my answer is correct</button>}
      {locked && spoken && kind !== 'listen' && <p className="drill-done" lang="nl"><AudioButton text={spoken} />{spoken}</p>}
    </div>
    {mark}
  </div>;
}
