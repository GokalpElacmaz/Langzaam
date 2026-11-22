import { createInitialState } from './learning.js';
/**
 * Where the learner's progress lives, in this browser only.
 *
 * Progress is one object that grows with every answer (several megabytes by the end of the course), so it is
 * kept in IndexedDB (`langzaam-progress`): no five-megabyte ceiling, and no rewriting of one long string on
 * every check. Older versions kept it in localStorage under `langzaam-v2`; that copy is moved over the first
 * time the app opens and is still the fallback where IndexedDB is not available (some private windows).
 * Preferences are small and stay in localStorage.
 */
const KEY = 'langzaam-v2';
const DB = 'langzaam-progress';
const STORE = 'state';
const RECORD = 'progress';

export const validState = (stored) => Boolean(stored && stored.version === 2 && stored.words && typeof stored.words === 'object'
  && stored.completedSteps && typeof stored.completedSteps === 'object' && Array.isArray(stored.completedLessons));

/** Events with a timestamp in their id can never repeat; keeping them only makes the saved state grow. */
export const transientEvent = (id) => /^(?:missed|review):/u.test(id);
export function compactState(state) {
  const ids = Object.keys(state.processedEvents || {});
  const kept = ids.filter((id) => !transientEvent(id));
  return kept.length === ids.length ? state : { ...state, processedEvents: Object.fromEntries(kept.map((id) => [id, true])) };
}
const complete = (stored) => compactState({ ...createInitialState(), ...(stored || {}) });

function readLegacy() {
  try {
    const stored = JSON.parse(localStorage.getItem(KEY));
    return validState(stored) ? stored : null;
  } catch { return null; }
}
function saveLegacy(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; }
}

let opening;
function open() {
  if (!opening) {
    opening = new Promise((resolve, reject) => {
      if (!globalThis.indexedDB) { reject(new Error('IndexedDB is not available.')); return; }
      const request = indexedDB.open(DB, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(STORE);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('The progress database is blocked.'));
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

let database = false;

/**
 * The saved progress, or a fresh start. A state found in localStorage is moved into the database and removed:
 * after the move, only something older than this version (another open tab, a test) writes there, and what it
 * wrote is the latest the learner did.
 */
export async function loadProgress() {
  const legacy = readLegacy();
  try {
    const stored = legacy || await run('readonly', (store) => store.get(RECORD));
    const state = complete(validState(stored) ? stored : null);
    if (legacy) await run('readwrite', (store) => store.put(state, RECORD));
    database = true;
    if (legacy) { try { localStorage.removeItem(KEY); } catch {} }
    // Ask the browser not to clear this site's data when it runs short of space.
    if (Object.keys(state.completedSteps).length) globalThis.navigator?.storage?.persist?.().catch(() => {});
    return state;
  } catch {
    database = false;
    return complete(legacy);
  }
}

let latest = null;
let writing = false;
/** Save the progress; `report(saved)` tells the app whether it worked. Writes never overlap: the newest state wins. */
export function saveProgress(state, report = () => {}) {
  if (!database) { report(saveLegacy(state)); return; }
  latest = state;
  if (writing) return;
  writing = true;
  (async () => {
    while (latest) {
      const next = latest;
      latest = null;
      try { await run('readwrite', (store) => store.put(next, RECORD)); report(true); }
      catch { report(saveLegacy(next)); }
    }
    writing = false;
  })();
}

/** A backup file: progress, preferences and the answers the learner marked as correct. */
export function makeBackup(state, preferences, disputes = []) {
  return JSON.stringify({ app: 'langzaam', savedAt: new Date().toISOString(), progress: state, preferences, disputes }, null, 2);
}

/** Read a backup file made by “Download my progress”. Throws an Error with a message for the learner. */
export function readBackup(text) {
  let backup;
  try { backup = JSON.parse(text); } catch { throw new Error('This file is not a Langzaam backup: it cannot be read.'); }
  if (!validState(backup?.progress)) throw new Error('This file is not a Langzaam backup: it has no progress in it.');
  const preferences = backup.preferences && typeof backup.preferences === 'object' ? backup.preferences : null;
  return { progress: complete(backup.progress), preferences, disputes: Array.isArray(backup.disputes) ? backup.disputes : null, savedAt: backup.savedAt || null };
}

export function loadPreferences() {
  try { return { slow: false, translations: true, ...JSON.parse(localStorage.getItem(`${KEY}-preferences`) || '{}') }; }
  catch { return { slow: false, translations: true }; }
}
export function savePreferences(preferences) { try { localStorage.setItem(`${KEY}-preferences`, JSON.stringify(preferences)); } catch {} }
