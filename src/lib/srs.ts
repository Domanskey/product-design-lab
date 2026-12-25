/** Spaced repetition: a pass moves a card up one interval, a miss returns it to one day. */
export const INTERVALS = [1, 3, 7, 16, 35, 90] as const;
export interface CardState { due: string; level: number; seen: number; missed: number }

export function dayKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}
export const newCard = (today: string): CardState => ({ due: addDays(today, INTERVALS[0]), level: 0, seen: 0, missed: 0 });
export function answerCard(card: CardState, passed: boolean, today: string): CardState {
  const level = passed ? Math.min(card.level + 1, INTERVALS.length - 1) : 0;
  return { level, due: addDays(today, INTERVALS[level]), seen: card.seen + 1, missed: card.missed + (passed ? 0 : 1) };
}
export const isDue = (card: CardState, today: string) => card.due <= today;
