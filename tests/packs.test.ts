import { describe, expect, it } from 'vitest';
import { loadPack } from '../src/data/packs/types';

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
for (const id of ['leftovers', 'clinic', 'paid'] as const) describe(`practice pack: ${id}`, async () => {
  const p = await loadPack(id);
  it('has five interviews of 500 to 800 words', () => {
    expect(p.interviews).toHaveLength(5);
    for (const i of p.interviews) { const n = words(i.turns.map((t) => t.text).join(' ')); expect(n, i.person).toBeGreaterThanOrEqual(500); expect(n, i.person).toBeLessThanOrEqual(800); }
  });
  it('has themes that several people support, and one misleading person', () => {
    expect(p.expert.themes.length).toBeGreaterThanOrEqual(4);
    for (const t of p.expert.themes) expect(new Set(t.quotes.map((q) => q.interview)).size, t.name).toBeGreaterThanOrEqual(3);
    expect(p.interviews.some((i) => i.id === p.expert.misleading.interview)).toBe(true);
  });
  it('has the survey, tickets and data', () => {
    expect(p.survey.responses).toHaveLength(60);
    expect(p.survey.questions.filter((q) => q.flaw).length).toBeGreaterThanOrEqual(3);
    for (const r of p.survey.responses) for (const q of p.survey.questions) if (q.options) expect(q.options).toContain(r[q.id]);
    expect(p.tickets).toHaveLength(20);
    expect(p.analytics.weeks).toHaveLength(12);
    for (const w of p.analytics.weeks) expect(w).toHaveLength(p.analytics.columns.length);
    expect(p.abTest.rows).toHaveLength(2);
    expect(p.screen.html.length).toBeGreaterThan(400);
    expect(p.company.length).toBeGreaterThanOrEqual(6);
  });
});
