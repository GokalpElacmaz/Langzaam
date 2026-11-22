import { useEffect, useState } from 'react';
import { normalizeAnswer } from './curriculum/text.js';
/**
 * Answers the learner marked as correct after the checker said no. The same answer to the same question is
 * accepted from then on, and the list can be downloaded so that good alternatives reach the lesson files.
 * Kept in this browser only.
 *
 * An entry: { id, createdAt, lessonId, lessonNumber, lessonTitle, stepId, page, prompt, task, expected, given }
 */
const KEY = 'langzaam-v2-disputes';
const CHANGED = 'langzaam-disputes-change';

export function loadDisputes() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch { return []; }
}

function save(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
  globalThis.dispatchEvent?.(new Event(CHANGED));
}

const same = (entry, expected, given) => entry.expected === expected && normalizeAnswer(entry.given) === normalizeAnswer(given);

export function addDispute(entry) {
  const list = loadDisputes();
  if (list.some((old) => same(old, entry.expected, entry.given))) return;
  save([{ id: `${Date.now()}-${list.length}`, createdAt: Date.now(), ...entry }, ...list]);
}

/** Put back the list from a backup file. */
export function replaceDisputes(list) { save(Array.isArray(list) ? list : []); }

export function removeDispute(id) { save(loadDisputes().filter((entry) => entry.id !== id)); }

export function isDisputed(expected, given) {
  return Boolean(normalizeAnswer(given)) && loadDisputes().some((entry) => same(entry, expected, given));
}

export function useDisputes() {
  const [list, setList] = useState(loadDisputes);
  useEffect(() => {
    const update = () => setList(loadDisputes());
    globalThis.addEventListener?.(CHANGED, update);
    globalThis.addEventListener?.('storage', update);
    return () => { globalThis.removeEventListener?.(CHANGED, update); globalThis.removeEventListener?.('storage', update); };
  }, []);
  return list;
}
