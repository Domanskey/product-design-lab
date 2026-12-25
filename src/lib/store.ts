import { useSyncExternalStore } from 'react';
import { dayKey, newCard, answerCard, type CardState } from './srs';

export const STORAGE_KEY = 'product-design-lab';
export const VERSION = 1;
export const STEPS = ['situation', 'first-try', 'theory', 'case', 'practice', 'apply'] as const;
export type Step = (typeof STEPS)[number];
export type BriefId = 'leftovers' | 'clinic' | 'paid';

export interface Artifact { title: string; type: string; fields: { label: string; value: string }[]; updatedAt: string }
export interface State {
  version: number;
  settings: { theme: 'system' | 'light' | 'dark'; dailyGoal: number; introSeen: boolean; brief: BriefId | null };
  steps: Record<string, Step[]>;
  completed: Record<string, string>;
  last: { lesson: string; step: Step } | null;
  work: Record<string, unknown>;
  artifacts: Record<string, Artifact>;
  cards: Record<string, CardState>;
  library: Record<string, boolean>;
  activity: Record<string, number>;
  backup: { at: string | null; lessons: number };
}

export const emptyState = (): State => ({
  version: VERSION,
  settings: { theme: 'system', dailyGoal: 1, introSeen: false, brief: null },
  steps: {}, completed: {}, last: null, work: {}, artifacts: {}, cards: {}, library: {}, activity: {},
  backup: { at: null, lessons: 0 },
});

const isObj = (v: unknown): v is Record<string, any> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Bring any older or partial save up to the current shape. Returns null if it is not a save at all. */
export function migrate(raw: unknown): State | null {
  if (!isObj(raw)) return null;
  const version = typeof raw.version === 'number' ? raw.version : 0;
  if (version > VERSION) return null;
  const base = emptyState();
  // Version 0 kept completed lessons as a plain list of ids.
  const completed = Array.isArray(raw.completed)
    ? Object.fromEntries(raw.completed.filter((x) => typeof x === 'string').map((id) => [id, new Date(0).toISOString()]))
    : raw.completed;
  const pick = <K extends keyof State>(key: K, value: unknown): State[K] => (isObj(value) ? (value as State[K]) : base[key]);
  return {
    version: VERSION,
    settings: { ...base.settings, ...(isObj(raw.settings) ? raw.settings : {}) },
    steps: pick('steps', raw.steps),
    completed: pick('completed', completed),
    last: isObj(raw.last) ? (raw.last as State['last']) : null,
    work: pick('work', raw.work),
    artifacts: pick('artifacts', raw.artifacts),
    cards: pick('cards', raw.cards),
    library: pick('library', raw.library),
    activity: pick('activity', raw.activity),
    backup: { ...base.backup, ...(isObj(raw.backup) ? raw.backup : {}) },
  };
}

/** Check a backup file before anything is replaced. */
export function parseBackup(text: string): { ok: true; state: State } | { ok: false; error: string } {
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return { ok: false, error: 'This file is not valid JSON. Choose the file you saved from this page.' }; }
  if (!isObj(raw) || raw.app !== STORAGE_KEY || !isObj(raw.state)) return { ok: false, error: 'This file is not a Product Design Lab backup.' };
  const s = raw.state;
  if (typeof s.version === 'number' && s.version > VERSION) return { ok: false, error: 'This backup comes from a newer version of the site. Reload the page and try again.' };
  for (const key of ['steps', 'work', 'artifacts', 'cards'] as const) if (!isObj(s[key])) return { ok: false, error: `The backup is damaged: "${key}" is missing.` };
  if (!isObj(s.completed) && !Array.isArray(s.completed)) return { ok: false, error: 'The backup is damaged: "completed" is missing.' };
  for (const [id, c] of Object.entries(s.cards)) if (!isObj(c) || typeof c.due !== 'string' || typeof c.level !== 'number') return { ok: false, error: `The backup is damaged: review card "${id}" is not readable.` };
  for (const [id, a] of Object.entries(s.artifacts)) if (!isObj(a) || !Array.isArray(a.fields)) return { ok: false, error: `The backup is damaged: project work "${id}" is not readable.` };
  return { ok: true, state: migrate(s)! };
}
export const serializeBackup = (state: State) => JSON.stringify({ app: STORAGE_KEY, savedAt: new Date().toISOString(), state }, null, 2);

// ---------- Live store, shared by every island on a page ----------
const server = emptyState();
let state: State = server;
let loaded = false;
export let storageWorks = true;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    const text = localStorage.getItem(STORAGE_KEY);
    state = (text && migrate(JSON.parse(text))) || emptyState();
  } catch { state = emptyState(); }
  window.addEventListener('storage', (e) => {
    if (e.key !== STORAGE_KEY) return;
    try { state = (e.newValue && migrate(JSON.parse(e.newValue))) || emptyState(); } catch { return; }
    listeners.forEach((l) => l());
  });
}
export function getState(): State { load(); return state; }
export function setState(next: State | ((s: State) => State)) {
  load();
  state = typeof next === 'function' ? next(state) : next;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); storageWorks = true; } catch { storageWorks = false; }
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
export function useStore<T>(select: (s: State) => T): T {
  const s = useSyncExternalStore(subscribe, getState, () => server);
  return select(s);
}
/** True once the browser copy is showing, so saved answers do not flash as empty. */
export const useReady = () => useSyncExternalStore(subscribe, () => true, () => false);

/** Saved answer for one exercise. */
export function useWork<T>(key: string, initial: T): [T, (v: T | ((old: T) => T)) => void, () => void] {
  const saved = useStore((s) => s.work[key] as T | undefined);
  const value = saved ?? initial;
  const set = (v: T | ((old: T) => T)) =>
    setState((s) => ({ ...s, work: { ...s.work, [key]: typeof v === 'function' ? (v as (o: T) => T)((s.work[key] as T) ?? initial) : v } }));
  const reset = () => setState((s) => { const work = { ...s.work }; delete work[key]; return { ...s, work }; });
  return [value, set, reset];
}

// ---------- Actions ----------
const bump = (s: State, n = 1): State => ({ ...s, activity: { ...s.activity, [dayKey()]: (s.activity[dayKey()] ?? 0) + n } });
export const visitStep = (lesson: string, step: Step) => setState((s) => ({ ...s, last: { lesson, step } }));
export function finishStep(lesson: string, step: Step, cardCount: number) {
  setState((s) => {
    const done = new Set(s.steps[lesson] ?? []);
    done.add(step);
    let next: State = { ...s, steps: { ...s.steps, [lesson]: STEPS.filter((x) => done.has(x)) } };
    if (step === 'apply' && !s.completed[lesson]) {
      const cards = { ...s.cards };
      for (let i = 0; i < cardCount; i++) cards[`${lesson}#${i}`] ??= newCard(dayKey());
      next = bump({ ...next, completed: { ...s.completed, [lesson]: new Date().toISOString() }, cards });
    }
    return next;
  });
}
export const saveArtifact = (lesson: string, a: Omit<Artifact, 'updatedAt'>) =>
  setState((s) => ({ ...s, artifacts: { ...s.artifacts, [lesson]: { ...a, updatedAt: new Date().toISOString() } } }));
export const gradeCard = (id: string, passed: boolean) =>
  setState((s) => ({ ...s, cards: { ...s.cards, [id]: answerCard(s.cards[id] ?? newCard(dayKey()), passed, dayKey()) } }));
export const updateSettings = (patch: Partial<State['settings']>) => setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
export const markBackup = () => setState((s) => ({ ...s, backup: { at: new Date().toISOString(), lessons: Object.keys(s.completed).length } }));
export const backupDue = (s: State) => Object.keys(s.completed).length - s.backup.lessons >= 5;
