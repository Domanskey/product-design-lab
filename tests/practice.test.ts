import { describe, expect, it } from 'vitest';
import { rules, solutions, type Variant } from '../src/practice/fixit/checks';
import { checkFlow } from '../src/practice/FlowBuilder';
import { total } from '../src/practice/Score';

describe('FixIt', () => {
  for (const name of Object.keys(rules) as Variant[]) {
    it(`${name}: starts broken and can be solved`, () => {
      const start = rules[name].checks(rules[name].initial);
      expect(start.filter((c) => !c.ok).length).toBeGreaterThanOrEqual(3);
      expect(rules[name].checks(solutions[name]).filter((c) => !c.ok)).toEqual([]);
      expect(Object.keys(solutions[name]).sort()).toEqual(rules[name].controls.map((c) => c.id).sort());
    });
  }
});
describe('flows and scores', () => {
  const bank = [{ id: 'a', need: 'keep' }, { id: 'b', need: 'cut' }, { id: 'c', need: 'keep' }] as any;
  const order = [{ before: 'a', after: 'c', why: 'x' }];
  it('reports missing, extra and misplaced steps', () => {
    expect(checkFlow({ bank, order }, ['a', 'c']).ok).toBe(true);
    const r = checkFlow({ bank, order }, ['c', 'b', 'a']);
    expect(r.extra).toHaveLength(1); expect(r.order).toHaveLength(1);
    expect(checkFlow({ bank, order }, ['a']).missing.map((m) => m.id)).toEqual(['c']);
  });
  it('scores by formula', () => { expect(total('sum', { a: 1, b: 2 })).toBe(3); expect(total('risk', { importance: 5, evidence: 1 })).toBe(25); });
});
