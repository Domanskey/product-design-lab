import { describe, expect, it } from 'vitest';
import { abTest, contrast, funnel, rice, riskQuadrant, sampleSize, sus } from '../src/lib/calc';

describe('contrast', () => {
  it('matches WCAG reference values', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrast('#767676', '#ffffff')).toBeGreaterThan(4.5);
    expect(contrast('#777777', '#ffffff')).toBeLessThan(4.5);
    expect(contrast('#fff', '#fff')).toBe(1);
  });
  it('rejects bad input', () => expect(() => contrast('red', '#fff')).toThrow());
});
describe('prioritization', () => {
  it('computes RICE', () => { expect(rice({ reach: 500, impact: 2, confidence: 80, effort: 4 })).toBe(200); expect(rice({ reach: 1, impact: 1, confidence: 100, effort: 0 })).toBe(0); });
  it('puts important and unproven first', () => { expect(riskQuadrant(5, 1)).toBe('test-first'); expect(riskQuadrant(5, 5)).toBe('known'); expect(riskQuadrant(1, 1)).toBe('watch'); expect(riskQuadrant(1, 5)).toBe('park'); });
});
describe('experiments', () => {
  it('finds a textbook significant result', () => { const r = abTest(200, 1000, 250, 1000); expect(r.z).toBeCloseTo(2.677, 2); expect(r.p).toBeCloseTo(0.0074, 3); expect(r.low).toBeGreaterThan(0); });
  it('does not call noise a win', () => { const r = abTest(50, 1000, 58, 1000); expect(r.p).toBeGreaterThan(0.05); expect(r.low).toBeLessThan(0); });
  it('matches the standard sample size formula', () => { expect(sampleSize(0.1, 0.2)).toBeGreaterThan(3800); expect(sampleSize(0.1, 0.2)).toBeLessThan(3880); expect(sampleSize(0.05, 0.1)).toBeGreaterThan(31000); expect(sampleSize(0, 0.1)).toBeNaN(); });
});
describe('scores', () => {
  it('computes SUS', () => { expect(sus([5, 1, 5, 1, 5, 1, 5, 1, 5, 1])).toBe(100); expect(sus(Array(10).fill(3))).toBe(50); expect(sus([4, 2, 4, 2, 4, 2, 4, 2, 4, 2])).toBe(75); expect(() => sus([1])).toThrow(); });
  it('computes funnels', () => expect(funnel([200, 100, 25]).map((s) => [s.step, s.total, s.lost])).toEqual([[1, 1, 0], [0.5, 0.5, 100], [0.25, 0.125, 75]]));
});
