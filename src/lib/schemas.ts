import { z } from 'astro/zod';

const id = z.string().regex(/^[a-z0-9-]+$/);
const text = z.string().min(3);
const rubric = z.array(text).min(3).max(5);
const day = z.coerce.date().transform((d) => d.toISOString().slice(0, 10));

// ---------- Practice data, one schema per component ----------
export const decide = z.object({
  meters: z.array(z.object({ id, label: text, start: z.number().default(3), max: z.number().default(5) }).refine((m) => m.start >= 0 && m.start <= m.max, 'A meter must start between 0 and its maximum')).max(3).default([]),
  scenes: z.array(z.object({
    id,
    text,
    ask: text.default('What do you do?'),
    choices: z.array(z.object({
      text,
      verdict: z.enum(['strong', 'partial', 'weak']),
      feedback: text,
      next: id.optional(),
      effects: z.record(z.string(), z.number()).default({}),
    })).min(2).max(5),
  })).min(1),
  ends: z.array(z.object({ id, title: text, text })).default([]),
  debrief: text,
}).superRefine((d, ctx) => {
  const ids = new Set([...d.scenes, ...d.ends].map((x) => x.id));
  d.scenes.forEach((s) => {
    if (!s.choices.some((c) => c.verdict === 'strong')) ctx.addIssue({ code: 'custom', message: `Scene ${s.id} has no strong choice` });
    s.choices.forEach((c) => {
      if (c.next && !ids.has(c.next)) ctx.addIssue({ code: 'custom', message: `Scene ${s.id} points to missing ${c.next}` });
      Object.keys(c.effects).forEach((k) => { if (!d.meters.some((m) => m.id === k)) ctx.addIssue({ code: 'custom', message: `Unknown meter ${k}` }); });
    });
  });
});

export const sort = z.object({
  mode: z.enum(['check', 'open']).default('check'),
  groups: z.array(z.object({ id, label: text, hint: z.string().optional() })).default([]),
  cards: z.array(z.object({ id, text, note: z.string().optional(), answer: z.array(id).default([]), why: z.string().default('') })).min(4),
  compare: z.array(z.object({ name: text, note: text, groups: z.array(z.object({ label: text, cards: z.array(id) })) })).default([]),
  debrief: text,
}).superRefine((d, ctx) => {
  const g = new Set(d.groups.map((x) => x.id)), c = new Set(d.cards.map((x) => x.id));
  if (d.mode === 'check') d.cards.forEach((x) => {
    if (!x.answer.length || !x.why) ctx.addIssue({ code: 'custom', message: `Card ${x.id} needs an answer and a reason` });
    x.answer.forEach((a) => { if (!g.has(a)) ctx.addIssue({ code: 'custom', message: `Card ${x.id}: unknown group ${a}` }); });
  });
  else if (d.compare.length < 2) ctx.addIssue({ code: 'custom', message: 'An open sort needs two structures to compare with' });
  d.compare.forEach((s) => s.groups.forEach((x) => x.cards.forEach((k) => { if (!c.has(k)) ctx.addIssue({ code: 'custom', message: `Compare: unknown card ${k}` }); })));
});

export const score = z.object({
  formula: z.enum(['rice', 'risk', 'sum']),
  criteria: z.array(z.object({ id, label: text, hint: text, options: z.array(z.object({ value: z.number(), label: z.string() })).default([]), min: z.number().default(1), max: z.number().default(5) })).min(2),
  items: z.array(z.object({ id, text, note: text, expert: z.record(z.string(), z.number()), why: text })).min(3),
  pick: z.object({ ask: text, count: z.number(), best: z.array(id), feedback: text }).optional(),
  debrief: text,
}).superRefine((d, ctx) => d.items.forEach((i) => d.criteria.forEach((c) => {
  if (typeof i.expert[c.id] !== 'number') ctx.addIssue({ code: 'custom', message: `Item ${i.id} has no expert value for ${c.id}` });
  if (c.options.length && !c.options.some((o) => o.value === i.expert[c.id])) ctx.addIssue({ code: 'custom', message: `Item ${i.id}: ${c.id} is not one of the options` });
})));

export const spotIssues = z.object({
  brief: text,
  screen: text,
  issues: z.array(z.object({ id, title: text, why: text, fix: text, severity: z.enum(['minor', 'major', 'critical']) })).min(3),
  fine: z.array(z.object({ id, why: text })).default([]),
  rate: z.boolean().default(false),
  debrief: text,
}).superRefine((d, ctx) => {
  const spots = new Set([...d.screen.matchAll(/data-spot="([^"]+)"/g)].map((m) => m[1]));
  const known = new Set([...d.issues, ...d.fine].map((x) => x.id));
  known.forEach((k) => { if (!spots.has(k)) ctx.addIssue({ code: 'custom', message: `Screen has no spot "${k}"` }); });
  spots.forEach((k) => { if (!known.has(k)) ctx.addIssue({ code: 'custom', message: `Spot "${k}" has no feedback` }); });
  if (/<(a|button|input|select|textarea|script|iframe)\b/i.test(d.screen)) ctx.addIssue({ code: 'custom', message: 'Practice screens must not contain real controls' });
});

export const fixVariants = ['hierarchy', 'spacing', 'type', 'palette', 'menu', 'blocks', 'motion', 'save-button', 'form', 'tokens'] as const;
export const fixIt = z.object({ variant: z.enum(fixVariants), brief: text, debrief: text });

export const write = z.object({
  task: text,
  context: z.string().optional(),
  fields: z.array(z.object({ id, label: text, hint: z.string().optional(), starter: z.string().optional(), rows: z.number().default(3) })).min(1),
  rubric,
  example: text,
  exampleWhy: text,
});

export const canvas = z.object({
  task: text,
  layout: z.enum(['board', 'matrix', 'tree']).default('board'),
  timer: z.number().optional(),
  evidence: z.array(z.object({ id, text })).default([]),
  sections: z.array(z.object({ id, label: text, hint: text, under: id.optional(), min: z.number().default(1) })).default([]),
  columns: z.array(z.object({ id, label: text })).default([]),
  rows: z.array(z.object({ id, label: text, hint: text })).default([]),
  rubric,
  example: z.array(z.object({ label: text, notes: z.array(text) })).min(2),
  exampleWhy: text,
}).superRefine((d, ctx) => {
  if (d.layout === 'matrix' ? !(d.columns.length && d.rows.length) : !d.sections.length) ctx.addIssue({ code: 'custom', message: 'Canvas has nothing to fill in' });
});

export const codeTranscript = z.object({
  task: text,
  starterTags: z.array(text).min(2),
  minQuotes: z.number().default(8),
  rubric,
  debrief: text,
});

const chart = z.discriminatedUnion('type', [
  z.object({ type: z.literal('bar'), title: text, unit: z.string().default(''), bars: z.array(z.object({ label: z.string(), value: z.number(), note: z.string().optional() })) }),
  z.object({ type: z.literal('line'), title: text, unit: z.string().default(''), labels: z.array(z.string()), series: z.array(z.object({ name: text, values: z.array(z.number()) })) }),
  z.object({ type: z.literal('funnel'), title: text, stages: z.array(z.object({ label: z.string(), value: z.number() })) }),
  z.object({ type: z.literal('table'), title: text, head: z.array(z.string()), rows: z.array(z.array(z.union([z.string(), z.number()]))), shade: z.boolean().default(false) }),
  z.object({ type: z.literal('heatmap'), title: text, screen: text, points: z.array(z.object({ x: z.number(), y: z.number(), heat: z.number().min(0).max(1), label: z.string() })) }),
  z.object({ type: z.literal('log'), title: text, entries: z.array(z.object({ time: z.string(), text })) }),
]);
export type Chart = z.infer<typeof chart>;
export const readData = z.object({
  brief: text,
  charts: z.array(chart).min(1),
  tool: z.enum(['none', 'ab-test', 'sample-size', 'sus', 'pmf']).default('none'),
  questions: z.array(z.discriminatedUnion('kind', [
    z.object({ kind: z.literal('choice'), ask: text, choices: z.array(z.object({ text: z.string(), correct: z.boolean().default(false), feedback: text })).min(2) }),
    z.object({ kind: z.literal('number'), ask: text, unit: z.string().default(''), answer: z.number(), tolerance: z.number(), right: text, wrong: text }),
    z.object({ kind: z.literal('open'), ask: text, rubric, example: text }),
  ])).min(2),
  debrief: text,
}).superRefine((d, ctx) => d.questions.forEach((q, i) => {
  if (q.kind === 'choice' && !q.choices.some((c) => c.correct)) ctx.addIssue({ code: 'custom', message: `Question ${i + 1} has no correct choice` });
}));

export const flowBuilder = z.object({
  task: text,
  source: z.string().optional(),
  bank: z.array(z.object({ id, text, kind: z.enum(['step', 'decision', 'pain', 'screen']).default('step'), need: z.enum(['keep', 'optional', 'cut']), why: text })).min(4),
  start: z.array(id).default([]),
  order: z.array(z.object({ before: id, after: id, why: text })).default([]),
  target: z.number().optional(),
  defend: z.boolean().default(false),
  example: z.array(id).min(3),
  debrief: text,
}).superRefine((d, ctx) => {
  const ids = new Set(d.bank.map((b) => b.id));
  [...d.start, ...d.example, ...d.order.flatMap((o) => [o.before, o.after])].forEach((k) => { if (!ids.has(k)) ctx.addIssue({ code: 'custom', message: `Flow: unknown step ${k}` }); });
});

export const fieldTask = z.object({
  task: text,
  minutes: z.number(),
  steps: z.array(text).min(2),
  fields: z.array(z.object({ id, label: text, rows: z.number().default(3) })).min(1),
  timer: z.object({ rounds: z.number(), seconds: z.number() }).optional(),
  lookFor: text,
});

const base = { title: text, intro: text };
export const exercise = z.discriminatedUnion('component', [
  z.object({ component: z.literal('Decide'), ...base, data: decide }),
  z.object({ component: z.literal('Sort'), ...base, data: sort }),
  z.object({ component: z.literal('Score'), ...base, data: score }),
  z.object({ component: z.literal('SpotIssues'), ...base, data: spotIssues }),
  z.object({ component: z.literal('FixIt'), ...base, data: fixIt }),
  z.object({ component: z.literal('Write'), ...base, data: write }),
  z.object({ component: z.literal('Canvas'), ...base, data: canvas }),
  z.object({ component: z.literal('CodeTranscript'), ...base, data: codeTranscript }),
  z.object({ component: z.literal('ReadData'), ...base, data: readData }),
  z.object({ component: z.literal('FlowBuilder'), ...base, data: flowBuilder }),
  z.object({ component: z.literal('FieldTask'), ...base, data: fieldTask }),
]);
export type Exercise = z.infer<typeof exercise>;
export type DataOf<C extends Exercise['component']> = Extract<Exercise, { component: C }>['data'];

// ---------- Lesson ----------
const verb = /^(Choose|Write|Explain|Tell|Spot|Run|Plan|Decide|Turn|Map|Build|Sort|Score|Rank|Pick|Use|Ask|Find|Judge|Separate|Settle|Design|Draw|Set|Read|Rewrite|Cut|Compare|Name|Break|Calculate|Test|Check|Give|Fix|Group|Tag|Trace|Match|Defend|Connect|Link|Frame|Define|Estimate|Interpret|Diagnose|Repair|List|Arrange|Label|Adapt|Negotiate|Specify|Describe|Track|Identify|Combine|Order|Moderate|Measure|Recognize|Shape|Structure|Tune|State|Prepare|Lead|Make|Remove|Critique|Reduce|Observe|Place|Replace|Show|Stop|Keep|Argue|Extract|Set up|Sketch|Create|Organize|Predict|Brief)\b/;
export const lesson = z.object({
  id: z.string().regex(/^\d+\.\d+$/),
  title: text,
  module: z.number().int(),
  order: z.number().int(),
  minutes: z.number().min(30).max(45),
  topics: z.array(z.string()).min(1),
  summary: text,
  objectives: z.array(z.string().regex(verb, 'Start with a verb the learner can do')).min(2).max(4),
  situation: text,
  firstTry: exercise,
  case: z.object({
    company: text,
    story: text,
    question: text,
    takeaway: text,
    caveat: z.string().optional(),
    sources: z.array(z.object({ title: text, url: z.url(), checkedOn: day })).min(1),
  }),
  practice: z.array(exercise).min(1).max(2),
  projectStep: z.object({
    prompt: text,
    artifact: z.object({ type: id, title: text }),
    buildsOn: z.array(z.string()).default([]),
    fields: z.array(z.object({ id, label: text, hint: z.string().optional(), rows: z.number().default(4) })).min(1),
    rubric,
    example: text,
    exampleWhy: text,
  }),
  fieldTask: z.object({ prompt: text, minutes: z.number() }),
  videos: z.array(z.object({ id: z.string().regex(/^[\w-]{11}$/), title: text, channel: text, minutes: z.number(), why: text, watchFor: text, checkedOn: day, linkOnly: z.boolean().default(false) })).min(1).max(2),
  readings: z.array(z.object({ title: text, url: z.url(), publisher: text, why: text, checkedOn: day })).min(1).max(3),
  reviewCards: z.array(z.object({ q: text, a: text })).min(3).max(5),
});
export type Lesson = z.infer<typeof lesson>;
