import { useEffect, useState } from 'react';
/**
 * The learner's notebook: speaking recordings and written texts from the
 * speaking and writing lessons. Audio is too large for localStorage, so
 * everything lives in IndexedDB, in this browser only.
 *
 * An entry: { id, createdAt, stepId, lessonId, kind: 'speech' | 'writing',
 *             title, prompt, blob?, mime?, seconds?, text?, words? }
 */
const DB = 'langzaam-notebook';
const STORE = 'entries';
const CHANGED = 'langzaam-notebook-change';
let opening;

function open() {
  if (!opening) {
    opening = new Promise((resolve, reject) => {
      if (!globalThis.indexedDB) { reject(new Error('This browser cannot store a notebook.')); return; }
      const request = indexedDB.open(DB, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'id' }).createIndex('stepId', 'stepId');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    opening.catch(() => { opening = null; });
  }
  return opening;
}

async function run(mode, work) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, mode);
    const request = work(transaction.objectStore(STORE));
    transaction.oncomplete = () => resolve(request?.result);
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

const changed = () => globalThis.dispatchEvent?.(new Event(CHANGED));

export async function addEntry(entry) {
  const saved = { id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`, createdAt: Date.now(), ...entry };
  await run('readwrite', (store) => store.put(saved));
  changed();
  return saved;
}

export async function deleteEntry(id) {
  await run('readwrite', (store) => store.delete(id));
  changed();
}

/** Newest first; all entries, or only those of one page. */
export async function listEntries(stepId) {
  const list = await run('readonly', (store) => (stepId ? store.index('stepId').getAll(stepId) : store.getAll()));
  return (list || []).sort((a, b) => b.createdAt - a.createdAt);
}

/** Live list of entries; `error` is set when the browser cannot keep a notebook. */
export function useNotebook(stepId) {
  const [state, setState] = useState({ entries: [], loaded: false, error: '' });
  useEffect(() => {
    let live = true;
    const load = () => listEntries(stepId)
      .then((entries) => live && setState({ entries, loaded: true, error: '' }))
      .catch((error) => live && setState({ entries: [], loaded: true, error: error.message || 'The notebook could not be opened.' }));
    load();
    globalThis.addEventListener?.(CHANGED, load);
    return () => { live = false; globalThis.removeEventListener?.(CHANGED, load); };
  }, [stepId]);
  return state;
}

/** An object URL for a recording, released when no longer shown. */
export function useBlobUrl(blob) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    if (!blob) return undefined;
    const next = URL.createObjectURL(blob);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [blob]);
  return url;
}

export const countWords = (text) => (text.trim() ? text.trim().split(/\s+/u).length : 0);
export const formatDate = (time) => new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
export const formatSeconds = (total) => { const s = Math.max(0, Math.round(total)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
