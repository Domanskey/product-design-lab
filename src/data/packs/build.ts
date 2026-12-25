import type { Interview, Pack, SurveyQuestion } from './types';

type Raw = { id: string; person: string; about: string; text: string };
/**
 * Turns "Q:" and "A:" lines into an interview. "A[theme]:" marks a passage that an
 * experienced researcher would tag, so the comparison list can never point to the wrong line.
 */
export function interviews(raw: Raw[], themes: { id: string; name: string; insight: string }[]): { interviews: Interview[]; themes: Pack['expert']['themes'] } {
  const marks: Record<string, { interview: string; turn: number }[]> = {};
  const list = raw.map(({ id, person, about, text }) => ({
    id, person, about,
    turns: text.trim().split('\n').map((line, turn) => {
      const m = line.match(/^(Q|A)(?:\[([a-z,]+)\])?: (.+)$/);
      if (!m) throw new Error(`Unreadable line in interview ${id}: ${line}`);
      m[2]?.split(',').forEach((t) => (marks[t] ??= []).push({ interview: id, turn }));
      return { who: m[1] as 'Q' | 'A', text: m[3] };
    }),
  }));
  return { interviews: list, themes: themes.map((t) => ({ name: t.name, insight: t.insight, quotes: marks[t.id] ?? [] })) };
}

/** Small repeatable random generator, so everyone sees the same invented answers. */
export function random(seed: number) {
  return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
type Weights = Record<string, number[]>;
/** 60 answers from a few kinds of people. Each kind has its own chances per question. */
export function responses(seed: number, questions: SurveyQuestion[], kinds: { share: number; weights: Weights }[], comments: { id: string; texts: string[] }): Record<string, string>[] {
  const next = random(seed);
  const pick = (w: number[]) => { let x = next() * w.reduce((a, b) => a + b, 0); return w.findIndex((v) => (x -= v) < 0); };
  return Array.from({ length: 60 }, (_, i) => {
    let at = next() * kinds.reduce((a, k) => a + k.share, 0);
    const kind = kinds.find((k) => (at -= k.share) < 0) ?? kinds[0];
    const row: Record<string, string> = {};
    for (const q of questions) if (q.options) row[q.id] = q.options[Math.max(0, pick(kind.weights[q.id] ?? q.options.map(() => 1)))];
    row[comments.id] = i % 2 === 0 ? comments.texts[(i / 2) % comments.texts.length] ?? '' : '';
    return row;
  });
}
export function weeks(n: number, row: (w: number) => (string | number)[]) { return Array.from({ length: n }, (_, i) => row(i + 1)); }
