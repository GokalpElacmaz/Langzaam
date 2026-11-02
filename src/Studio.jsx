import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Download, Mic, MicOff, NotebookPen, PenLine, Square, Timer, Trash2 } from 'lucide-react';
import Illustration from './Illustration.jsx';
import { AudioButton } from './audio.jsx';
import { lessonById } from './content.js';
import { addEntry, countWords, deleteEntry, formatDate, formatSeconds, useBlobUrl, useNotebook } from './notebook.js';
import { removeDispute, useDisputes } from './disputes.js';

const canRecord = () => Boolean(globalThis.navigator?.mediaDevices?.getUserMedia && globalThis.MediaRecorder);
const recordingType = () => ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/webm'].find((type) => globalThis.MediaRecorder?.isTypeSupported?.(type)) || '';
const extension = (mime = '') => (mime.includes('mp4') ? 'm4a' : mime.includes('ogg') ? 'ogg' : 'webm');

/** The Dutch prompt (if any) and the sentences that may help. */
function TaskPrompt({ step, translations }) {
  return <>
    {step.nl && <div className="studio-question"><span lang="nl">{step.nl}</span><AudioButton text={step.nl} />{translations && step.en && <small>{step.en}</small>}</div>}
    {step.hints.length > 0 && <div className="studio-hints"><span className="small-caps">SENTENCES THAT CAN HELP</span>{step.hints.map((hint) => <div className="studio-hint" key={hint.nl}><div><span lang="nl">{hint.nl}</span>{translations && <small>{hint.en}</small>}</div><AudioButton text={hint.nl} /></div>)}</div>}
  </>;
}

function Checklist({ items }) {
  if (!items.length) return null;
  return <div className="studio-checklist"><span className="small-caps">AFTERWARDS, CHECK YOURSELF</span>{items.map((item) => <label key={item}><input type="checkbox" /><span>{item}</span></label>)}</div>;
}

export function Speak({ step, lesson, preferences }) {
  const limit = step.seconds || 60;
  const [phase, setPhase] = useState('idle');
  const [left, setLeft] = useState(limit);
  const [message, setMessage] = useState('');
  const recorder = useRef(null);
  const stream = useRef(null);
  const chunks = useRef([]);
  const started = useRef(0);
  const timer = useRef(null);
  const keep = useRef(true);
  const { entries, error } = useNotebook(step.id);

  function release() {
    clearInterval(timer.current);
    if (recorder.current?.state === 'recording') recorder.current.stop();
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = null;
  }
  useEffect(() => () => { keep.current = false; release(); }, []);

  function finish() { release(); setPhase('idle'); }
  async function start(record) {
    setMessage('');
    chunks.current = [];
    keep.current = true;
    if (record) {
      try {
        stream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mimeType = recordingType();
        const rec = new MediaRecorder(stream.current, mimeType ? { mimeType } : undefined);
        rec.ondataavailable = (event) => { if (event.data.size) chunks.current.push(event.data); };
        rec.onstop = () => {
          if (!keep.current || !chunks.current.length) return;
          const seconds = Math.min(limit, Math.round((Date.now() - started.current) / 1000));
          addEntry({ stepId: step.id, lessonId: lesson.id, kind: 'speech', title: step.title, prompt: step.instruction, blob: new Blob(chunks.current, { type: rec.mimeType || mimeType }), mime: rec.mimeType || mimeType, seconds })
            .then(() => setMessage('Saved in your notebook. Listen to yourself below.'))
            .catch(() => setMessage('The recording could not be saved in this browser.'));
        };
        rec.start();
        recorder.current = rec;
      } catch {
        release();
        setMessage('The microphone could not be used. You can still speak along with the timer.');
        return;
      }
    }
    started.current = Date.now();
    setLeft(limit);
    setPhase(record ? 'recording' : 'timing');
    timer.current = setInterval(() => {
      const elapsed = (Date.now() - started.current) / 1000;
      setLeft(Math.max(0, limit - elapsed));
      if (elapsed >= limit) finish();
    }, 200);
  }

  const busy = phase !== 'idle';
  const microphone = canRecord();
  return <div className="studio-task">
    <TaskPrompt step={step} translations={preferences.translations} />
    <div className={`studio-timer ${busy ? 'is-running' : ''}`} role="timer" aria-live="off">
      <div className="studio-clock"><span className="studio-time">{formatSeconds(busy ? left : limit)}</span><span className="small-caps">{phase === 'recording' ? 'RECORDING' : phase === 'timing' ? 'SPEAK NOW' : `${limit / 60 >= 1 ? `${limit / 60} MINUTE${limit > 60 ? 'S' : ''}` : `${limit} SECONDS`} TO SPEAK`}</span></div>
      <div className="studio-bar"><span style={{ width: `${busy ? (1 - left / limit) * 100 : 0}%` }} /></div>
      <div className="studio-actions">{busy
        ? <button type="button" className="primary-button" onClick={finish}><Square size={15} /> Stop</button>
        : <>{microphone && <button type="button" className="primary-button" onClick={() => start(true)}><Mic size={16} /> Start and record</button>}<button type="button" className="secondary-button" onClick={() => start(false)}><Timer size={16} /> {microphone ? 'Only the timer' : 'Start the timer'}</button></>}</div>
      {!microphone && <p className="studio-note"><MicOff size={14} /> This browser cannot record, but you can speak along with the timer.</p>}
      {message && <p className="studio-note" role="status">{message}</p>}
    </div>
    <p className="studio-tip">Don’t stop when you miss a word: say it another way, or use the English word and carry on. Speaking for the full time is the exercise.</p>
    <EntryList entries={entries} error={error} kind="speech" />
  </div>;
}

export function Write({ step, lesson, preferences }) {
  const key = `langzaam-draft-${step.id}`;
  const [text, setText] = useState(() => { try { return localStorage.getItem(key) || ''; } catch { return ''; } });
  const [message, setMessage] = useState('');
  const { entries, error } = useNotebook(step.id);
  useEffect(() => { try { if (text) localStorage.setItem(key, text); else localStorage.removeItem(key); } catch { /* the draft is only a convenience */ } }, [text]);
  const words = countWords(text);
  function save() {
    if (!words) return;
    addEntry({ stepId: step.id, lessonId: lesson.id, kind: 'writing', title: step.title, prompt: step.instruction, text: text.trim(), words })
      .then(() => { setText(''); setMessage('Saved in your notebook. You can read it again below, or at any time in Your notebook.'); })
      .catch(() => setMessage('Your text could not be saved in this browser. Copy it somewhere safe.'));
  }
  return <div className="studio-task">
    <TaskPrompt step={step} translations={preferences.translations} />
    <label className="studio-editor"><span className="sr-only">Your text</span>
      <textarea lang="nl" spellCheck={false} value={text} rows={9} placeholder="Schrijf hier…" onChange={(event) => { setText(event.target.value); setMessage(''); }} />
    </label>
    <div className="studio-editor-bar"><span className={words >= (step.words || 0) ? 'studio-count reached' : 'studio-count'}>{words} {words === 1 ? 'word' : 'words'}{step.words ? ` · aim for about ${step.words}` : ''}</span><button type="button" className="primary-button" disabled={!words} onClick={save}><PenLine size={16} /> Save in my notebook</button></div>
    {message && <p className="studio-note" role="status">{message}</p>}
    <Checklist items={step.checklist} />
    <p className="studio-tip">Nobody checks this page. Write freely, then read your text out loud: you will hear many of your own mistakes.</p>
    <EntryList entries={entries} error={error} kind="writing" onReuse={(entry) => setText(entry.text)} />
  </div>;
}

function EntryList({ entries, error, kind, onReuse }) {
  if (error) return <p className="studio-note">{error}</p>;
  if (!entries.length) return null;
  return <section className="studio-entries"><span className="small-caps">{kind === 'speech' ? 'YOUR RECORDINGS' : 'WHAT YOU WROTE BEFORE'}</span>{entries.map((entry) => <Entry key={entry.id} entry={entry} onReuse={onReuse} />)}</section>;
}

function Entry({ entry, onReuse, showTask = false }) {
  const url = useBlobUrl(entry.blob);
  const [confirm, setConfirm] = useState(false);
  return <article className="notebook-entry">
    <div className="notebook-entry-head"><span>{showTask ? <strong>{entry.title}</strong> : null}{formatDate(entry.createdAt)} · {entry.kind === 'speech' ? formatSeconds(entry.seconds || 0) : `${entry.words} words`}</span>
      <span className="notebook-entry-tools">
        {entry.kind === 'speech' && url && <a className="subtle-link" href={url} download={`langzaam-${entry.stepId}-${new Date(entry.createdAt).toISOString().slice(0, 10)}.${extension(entry.mime)}`}><Download size={13} /> Download</a>}
        {onReuse && entry.kind === 'writing' && <button type="button" className="subtle-link" onClick={() => onReuse(entry)}><PenLine size={13} /> Write a new version</button>}
        {confirm ? <><button type="button" className="subtle-link danger" onClick={() => deleteEntry(entry.id)}>Delete it</button><button type="button" className="subtle-link" onClick={() => setConfirm(false)}>Keep it</button></> : <button type="button" className="subtle-link" onClick={() => setConfirm(true)} aria-label="Delete this entry"><Trash2 size={13} /></button>}
      </span></div>
    {entry.kind === 'speech' ? url && <audio controls preload="metadata" src={url} /> : <p className="notebook-text" lang="nl">{entry.text}</p>}
  </article>;
}

export function StudioComplete({ step, lesson, next, back, navigate }) {
  const { entries } = useNotebook();
  const mine = entries.filter((entry) => entry.lessonId === lesson.id);
  return <section className="completion-page"><div className="completion-art"><Illustration image={lesson.image} /><span><Check size={23} /></span></div><div className="eyebrow">LESSON {lesson.number} COMPLETE</div><h1>{/[.?!…]$/u.test(step.title) ? step.title : `${step.title}.`}</h1><p>{step.instruction}</p>
    <p className="completion-note">{mine.length ? `You saved ${mine.length} ${mine.length === 1 ? 'piece' : 'pieces'} of work in this lesson.` : 'You did not save anything this time — that is fine. You can come back and record or write whenever you like.'}</p>
    <div className="studio-complete-actions"><button className="primary-button" onClick={next}>Finish this lesson <Check size={17} /></button><button className="secondary-button" onClick={() => navigate('notebook')}><NotebookPen size={16} /> Open my notebook</button></div>
    {back && <button className="text-link completion-back" onClick={back}><ArrowLeft size={15} /> Back to the last task</button>}</section>;
}

export function Notebook({ navigate }) {
  const { entries, loaded, error } = useNotebook();
  const [filter, setFilter] = useState('all');
  const shown = entries.filter((entry) => filter === 'all' || entry.kind === filter);
  const groups = [...new Set(shown.map((entry) => entry.lessonId))].map((id) => ({ lesson: lessonById[id], entries: shown.filter((entry) => entry.lessonId === id) }))
    .sort((a, b) => (b.lesson?.number || 0) - (a.lesson?.number || 0));
  const writing = entries.filter((entry) => entry.kind === 'writing');
  function downloadWriting() {
    const text = writing.slice().reverse().map((entry) => `${entry.title} — ${formatDate(entry.createdAt)}\n${entry.prompt}\n\n${entry.text}\n`).join('\n———\n\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'langzaam-notebook.txt'; a.click(); URL.revokeObjectURL(url);
  }
  return <div className="standard-page notebook-page page-enter"><div className="eyebrow">YOUR OWN DUTCH</div><h1>Your notebook.</h1>
    <p className="page-intro">Everything you recorded and wrote in the speaking and writing lessons.<br />It is kept in this browser only. Listen back now and then: hearing how you sounded a month ago is the best proof of progress.</p>
    {error ? <div className="empty-state"><NotebookPen size={44} strokeWidth={1} /><h2>The notebook is not available.</h2><p>{error}</p></div>
      : !loaded ? null
      : entries.length ? <>
        <div className="collection-toolbar"><div className="segmented"><button className={filter === 'all' ? 'selected' : ''} onClick={() => setFilter('all')}>Everything <span>{entries.length}</span></button><button className={filter === 'speech' ? 'selected' : ''} onClick={() => setFilter('speech')}>Speaking</button><button className={filter === 'writing' ? 'selected' : ''} onClick={() => setFilter('writing')}>Writing</button></div>{writing.length > 0 && <button className="secondary-button" onClick={downloadWriting}><Download size={16} /> Download my writing</button>}</div>
        {groups.map(({ lesson, entries: list }) => <section className="word-group" key={lesson?.id || 'other'}><h2 className="word-group-title"><span>{String(lesson?.number || 0).padStart(2, '0')}</span>{lesson?.title || 'An earlier lesson'}</h2><div className="notebook-list">{list.map((entry) => <Entry key={entry.id} entry={entry} showTask />)}</div>{lesson && <button className="text-link" onClick={() => navigate(`lesson/${lesson.id}`)}>Open this lesson again <ArrowRight size={15} /></button>}</section>)}
      </>
      : <div className="empty-state"><NotebookPen size={44} strokeWidth={1} /><h2>Nothing here yet.</h2><p>The speaking and writing lessons in the book save your recordings and texts here.</p><a href="#book" className="text-link">Back to the book <ArrowRight size={16} /></a></div>}
    <Disputes />
  </div>;
}

/** Answers the learner counted as correct although the checker did not. */
function Disputes() {
  const list = useDisputes();
  if (!list.length) return null;
  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = 'langzaam-answers-to-check.json'; a.click(); URL.revokeObjectURL(url);
  }
  return <section className="word-group disputes">
    <h2 className="word-group-title"><span>{list.length}</span>Answers you counted as correct</h2>
    <p className="page-intro">The checker did not know these answers, so you marked them as correct. The same answer is now accepted everywhere. Download the list to have the good ones added to the lessons.</p>
    <div className="dispute-list">{list.map((entry) => <div className="dispute-entry" key={entry.id}>
      <div className="small-caps">LESSON {entry.lessonNumber} · {entry.page}</div>
      {entry.prompt && <p className="dispute-prompt">{entry.prompt}{entry.task && <small> — {entry.task}</small>}</p>}
      <p><span className="muted">You wrote</span> <b lang="nl">{entry.given}</b></p>
      <p><span className="muted">The lesson expects</span> <span lang="nl">{entry.expected}</span></p>
      <button type="button" className="subtle-link" onClick={() => removeDispute(entry.id)}><Trash2 size={13} /> Count it as wrong again</button>
    </div>)}</div>
    <button type="button" className="secondary-button" onClick={download}><Download size={16} /> Download the list</button>
  </section>;
}
