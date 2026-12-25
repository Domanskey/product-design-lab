/** Calculations behind the exercises. Pure functions, covered by tests/calc.test.ts. */

// ---------- Color ----------
export function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace('#', '').trim();
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`Bad color: ${hex}`);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}
export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** WCAG 2.x contrast ratio, 1 to 21. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
/** Round down, so 4.499 never displays as a passing 4.5. */
export const ratioText = (n: number) => `${(Math.floor(n * 100) / 100).toFixed(2)}:1`;

export function hslToHex(h: number, s: number, l: number): string {
  const sat = s / 100, li = l / 100;
  const a = sat * Math.min(li, 1 - li);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (li - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

// ---------- Prioritization ----------
export function rice(v: { reach: number; impact: number; confidence: number; effort: number }): number {
  if (v.effort <= 0) return 0;
  return (v.reach * v.impact * (v.confidence / 100)) / v.effort;
}
export type Quadrant = 'test-first' | 'known' | 'watch' | 'park';
/** Importance and evidence from 1 to 5. Important and unproven comes first. */
export function riskQuadrant(importance: number, evidence: number): Quadrant {
  if (importance >= 3.5) return evidence < 3 ? 'test-first' : 'known';
  return evidence < 3 ? 'watch' : 'park';
}
export const riskScore = (importance: number, evidence: number) => importance * (6 - evidence);

// ---------- Statistics ----------
export function normalCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989422804014327 * Math.exp((-z * z) / 2);
  const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - p : p;
}
export interface ABResult { rateA: number; rateB: number; diff: number; relative: number; z: number; p: number; low: number; high: number }
/** Two-sided two-proportion z-test with a 95% interval for the difference. */
export function abTest(convA: number, nA: number, convB: number, nB: number): ABResult {
  const rateA = convA / nA, rateB = convB / nB, diff = rateB - rateA;
  const pooled = (convA + convB) / (nA + nB);
  const se0 = Math.sqrt(pooled * (1 - pooled) * (1 / nA + 1 / nB));
  const se1 = Math.sqrt((rateA * (1 - rateA)) / nA + (rateB * (1 - rateB)) / nB);
  const z = se0 === 0 ? 0 : diff / se0;
  return { rateA, rateB, diff, relative: rateA ? diff / rateA : 0, z, p: 2 * (1 - normalCdf(Math.abs(z))), low: diff - 1.96 * se1, high: diff + 1.96 * se1 };
}
/** People needed per group: 95% confidence, 80% power, two-sided. `lift` is relative (0.1 = 10%). */
export function sampleSize(baseline: number, lift: number): number {
  const p1 = baseline, p2 = baseline * (1 + lift);
  if (p1 <= 0 || p1 >= 1 || p2 <= 0 || p2 >= 1 || lift === 0) return NaN;
  const mean = (p1 + p2) / 2;
  const top = 1.959964 * Math.sqrt(2 * mean * (1 - mean)) + 0.841621 * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2));
  return Math.ceil(top ** 2 / (p2 - p1) ** 2);
}

// ---------- UX scores ----------
/** System Usability Scale: ten answers from 1 to 5, odd items positive, even items negative. */
export function sus(answers: number[]): number {
  if (answers.length !== 10 || answers.some((a) => a < 1 || a > 5)) throw new Error('SUS needs ten answers from 1 to 5');
  return answers.reduce((sum, a, i) => sum + (i % 2 === 0 ? a - 1 : 5 - a), 0) * 2.5;
}
export const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
/** Step-to-step and overall conversion for a funnel. */
export function funnel(counts: number[]) {
  return counts.map((n, i) => ({ n, step: i ? n / counts[i - 1] : 1, total: n / counts[0], lost: i ? counts[i - 1] - n : 0 }));
}
