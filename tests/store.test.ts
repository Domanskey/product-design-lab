import { describe, expect, it } from 'vitest';
import { emptyState, migrate, parseBackup, serializeBackup } from '../src/lib/store';
import { answerCard, INTERVALS, isDue, newCard, addDays } from '../src/lib/srs';

describe('backup', () => {
  it('round-trips without loss', () => {
    const s = emptyState(); s.work['1.1:x'] = { a: [1, 'ä'] }; s.completed['1.1'] = '2026-01-01'; s.cards['1.1#0'] = newCard('2026-01-01');
    const r = parseBackup(serializeBackup(s)); expect(r.ok && r.state).toEqual(s);
  });
  it('rejects files that are not backups', () => {
    for (const t of ['nope', '[]', '{}', '{"app":"other","state":{}}', '{"app":"product-design-lab","state":{"version":1}}', JSON.stringify({ app: 'product-design-lab', state: { ...emptyState(), cards: { x: 1 } } }), JSON.stringify({ app: 'product-design-lab', state: { ...emptyState(), version: 99 } })]) expect(parseBackup(t).ok).toBe(false);
  });
  it('migrates an unversioned save', () => { const s = migrate({ completed: ['1.1'], work: { a: 1 } })!; expect(s.version).toBe(1); expect(Object.keys(s.completed)).toEqual(['1.1']); expect(s.work.a).toBe(1); expect(migrate('x')).toBeNull(); });
});
describe('spaced repetition', () => {
  it('walks 1, 3, 7, 16, 35, 90 and resets on a miss', () => {
    let c = newCard('2026-01-01'); expect(c.due).toBe('2026-01-02');
    const gaps: number[] = []; let day = c.due;
    for (let i = 0; i < 6; i++) { c = answerCard(c, true, day); gaps.push((Date.parse(c.due) - Date.parse(day)) / 864e5); day = c.due; }
    expect(gaps).toEqual([3, 7, 16, 35, 90, 90]);
    c = answerCard(c, false, day); expect(c.level).toBe(0); expect(c.due).toBe(addDays(day, 1)); expect(isDue(c, day)).toBe(false); expect(INTERVALS).toHaveLength(6);
  });
});
