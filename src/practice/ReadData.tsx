import { useState } from 'react';
import type { DataOf } from '../lib/schemas';
import { abTest, sampleSize, sus } from '../lib/calc';
import { useWork } from '../lib/store';
import { ChartView } from './Charts';
import { Area, Block, Debrief, Feedback, Mat, SelfCheck, Sheet, T } from './ui';

type Ans = Record<number, { v: string; sent: boolean }>;
export default function ReadData({ k, title, intro, data }: { k: string; title: string; intro: string; data: DataOf<'ReadData'> }) {
  const [s, set, reset] = useWork<Ans>(k, {});
  const [, , r0] = useWork(`${k}:open:check`, null);
  const done = data.questions.every((_, i) => s[i]?.sent);
  const put = (i: number, v: string, sent = false) => set((o) => ({ ...o, [i]: { v, sent } }));
  return (
    <Mat title={title} intro={intro} onReset={() => { reset(); r0(); }} touched={Object.keys(s).length > 0}>
      <Sheet><Block s={data.brief} /></Sheet>
      {data.charts.map((c, i) => <Sheet key={i}><ChartView c={c} /></Sheet>)}
      {data.tool !== 'none' && <Sheet><Tool kind={data.tool} /></Sheet>}
      {data.questions.map((q, i) => {
        const a = s[i] ?? { v: '', sent: false };
        return <Sheet key={i}><h4 className="scene-no">Question {i + 1}</h4><p className="ask"><T s={q.ask} /></p>
          {q.kind === 'choice' && <div className="choices">{q.choices.map((c, n) => <button key={n} type="button" className={`choice ${a.v === String(n) ? 'chosen' : ''}`} aria-pressed={a.v === String(n)} onClick={() => put(i, String(n), true)}><T s={c.text} /></button>)}</div>}
          {q.kind === 'number' && <form className="row" onSubmit={(e) => { e.preventDefault(); if (a.v !== '') put(i, a.v, true); }}><label className="inline">Your answer <input type="number" step="any" inputMode="decimal" value={a.v} onChange={(e) => put(i, e.target.value)} /> {q.unit}</label><button className="btn" disabled={a.v === ''}>Check</button></form>}
          {q.kind === 'open' && <><Area label="Your answer" rows={4} value={a.v} onChange={(v) => put(i, v, v.trim().length > 20)} /><SelfCheck k={`${k}:open`} task={`${data.brief}\n\n${q.ask}`} answer={a.v} rubric={q.rubric} example={<Block s={q.example} />} ready={a.v.trim().length > 20} hint="Write a sentence or two to open the checklist." /></>}
          <div aria-live="polite">{a.sent && q.kind === 'choice' && (() => { const c = q.choices[+a.v]; return c && <Feedback verdict={c.correct ? 'strong' : 'weak'} word={c.correct ? 'Right' : 'Not quite'}><T as="p" s={c.feedback} /></Feedback>; })()}
            {a.sent && q.kind === 'number' && (() => { const ok = Math.abs(Number(a.v) - q.answer) <= q.tolerance; return <Feedback verdict={ok ? 'strong' : 'weak'} word={ok ? 'Right' : 'Not quite'}><T as="p" s={ok ? q.right : q.wrong} /></Feedback>; })()}</div>
        </Sheet>;
      })}
      {done && <Debrief s={data.debrief} />}
    </Mat>
  );
}

const Num = ({ label, v, set, ...r }: { label: string; v: string; set: (v: string) => void; [k: string]: any }) => <label>{label}<input type="number" inputMode="decimal" step="any" min="0" value={v} onChange={(e) => set(e.target.value)} {...r} /></label>;
function Tool({ kind }: { kind: 'ab-test' | 'sample-size' | 'sus' | 'pmf' }) {
  const [f, setF] = useState<Record<string, string>>({});
  const n = (key: string) => Number(f[key] || NaN);
  const field = (key: string, label: string) => <Num label={label} v={f[key] ?? ''} set={(v: string) => setF((o) => ({ ...o, [key]: v }))} />;
  if (kind === 'ab-test') {
    const ok = n('ca') >= 0 && n('na') > 0 && n('cb') >= 0 && n('nb') > 0 && n('ca') <= n('na') && n('cb') <= n('nb');
    const r = ok ? abTest(n('ca'), n('na'), n('cb'), n('nb')) : null;
    return <div className="tool"><h4>A/B calculator</h4><div className="score-inputs">{field('na', 'People in A')}{field('ca', 'Converted in A')}{field('nb', 'People in B')}{field('cb', 'Converted in B')}</div>
      <p role="status">{r ? <>A {(r.rateA * 100).toFixed(2)}%, B {(r.rateB * 100).toFixed(2)}%. Difference {(r.diff * 100).toFixed(2)} points, likely between {(r.low * 100).toFixed(2)} and {(r.high * 100).toFixed(2)}. p = {r.p < 0.001 ? 'below 0.001' : r.p.toFixed(3)}.</> : 'Enter all four numbers.'}</p>
      <h4>Sample size calculator</h4><SampleSize /></div>;
  }
  if (kind === 'sample-size') return <div className="tool"><h4>Sample size calculator</h4><SampleSize /></div>;
  if (kind === 'sus') {
    const a = Array.from({ length: 10 }, (_, i) => n(`q${i}`)); const ok = a.every((x) => x >= 1 && x <= 5);
    return <div className="tool"><h4>SUS calculator</h4><p className="hint">One person, ten answers from 1 (strongly disagree) to 5 (strongly agree). Even items are negative statements.</p><div className="score-inputs is-ten">{a.map((_, i) => <Num key={i} label={`Item ${i + 1}`} v={f[`q${i}`] ?? ''} set={(v: string) => setF((o) => ({ ...o, [`q${i}`]: v }))} max="5" />)}</div><p role="status">{ok ? <>Score: <b className="num">{sus(a)}</b> of 100</> : 'Enter ten answers from 1 to 5.'}</p></div>;
  }
  const t = n('t'), v = n('v');
  return <div className="tool"><h4>Share calculator</h4><div className="score-inputs">{field('v', 'Very disappointed')}{field('t', 'All answers in the group')}</div><p role="status">{t > 0 && v >= 0 && v <= t ? <><b className="num">{((v / t) * 100).toFixed(1)}%</b> very disappointed. The rule of thumb is 40%.</> : 'Enter both numbers.'}</p></div>;
}
function SampleSize() {
  const [b, setB] = useState(''); const [l, setL] = useState(''); const [d, setD] = useState('');
  const need = b && l ? sampleSize(Number(b) / 100, Number(l) / 100) : NaN;
  return <><div className="score-inputs"><Num label="Current rate, %" v={b} set={setB} /><Num label="Smallest lift worth finding, relative %" v={l} set={setL} /><Num label="People per day, both groups" v={d} set={setD} /></div>
    <p role="status">{Number.isFinite(need) ? <><b className="num">{need.toLocaleString('en')}</b> people per group{Number(d) > 0 ? `, about ${Math.ceil((need * 2) / Number(d))} days` : ''}. For 95% confidence and 80% power.</> : 'Enter the current rate and the lift.'}</p></>;
}
