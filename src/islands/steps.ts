import { useSyncExternalStore } from 'react';
import { STEPS, type Step } from '../lib/store';

export const STEP_NAMES: Record<Step, string> = { situation: 'Situation', 'first-try': 'First try', theory: 'Theory', case: 'Real case', practice: 'Practice', apply: 'Apply it' };
const read = (): Step => { const h = location.hash.slice(1) as Step; return STEPS.includes(h) ? h : 'situation'; };
const subscribe = (f: () => void) => { window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); };
export const useStep = () => useSyncExternalStore(subscribe, read, () => 'situation' as Step);
