import { useState, useRef, useEffect, type ReactNode } from 'react';
import { block, inline, plain } from '../lib/rich';
import { useReady, useWork } from '../lib/store';

export const T = ({ s, as: Tag = 'span', className }: { s: string; as?: 'span' | 'p' | 'li' | 'strong' | 'h4' | 'legend' | 'dd' | 'dt'; className?: string }) =>
  <Tag className={className} dangerouslySetInnerHTML={{ __html: inline(s) }} />;
export const Block = ({ s, className = '' }: { s: string; className?: string }) => <div className={`rich ${className}`} dangerouslySetInnerHTML={{ __html: block(s) }} />;

export type Verdict = 'strong' | 'partial' | 'weak';
const WORD: Record<Verdict, string> = { strong: 'Strong', partial: 'Partly', weak: 'Weak' };
export function Feedback({ verdict, word, children }: { verdict: Verdict; word?: string; children: ReactNode }) {
  return <div className={`feedback is-${verdict}`}><b className="feedback-word">{word ?? WORD[verdict]}</b><div>{children}</div></div>;
}

/** The cutting mat: every exercise sits on it. */
export function Mat({ title, intro, onReset, children, touched }: { title: string; intro: string; onReset: () => void; children: ReactNode; touched: boolean }) {
  const [asking, setAsking] = useState(false);
  const ready = useReady();
  const root = useRef<HTMLElement>(null);
  return (
    <section className="mat" ref={root} data-ready={ready || undefined} aria-label={title}>
      <header className="mat-head">
        <div><h3>{title}</h3><T as="p" s={intro} /></div>
        <div className="mat-tools">
          {!asking && touched && <button type="button" className="btn-mat" onClick={() => setAsking(true)}>Start over</button>}
          {asking && <span role="group" aria-label="Clear your answers?">
            <span className="mat-ask">Clear your answers?</span>
            <button type="button" className="btn-mat" autoFocus onClick={() => { onReset(); setAsking(false); root.current?.scrollIntoView({ block: 'start' }); }}>Clear</button>
            <button type="button" className="btn-mat" onClick={() => setAsking(false)}>Keep</button>
          </span>}
        </div>
      </header>
      <div className="mat-body">{children}</div>
    </section>
  );
}
export const Sheet = ({ children, className = '', ...rest }: { children: ReactNode; className?: string } & Record<string, any>) => <div className={`sheet ${className}`} {...rest}>{children}</div>;

export function CopyForCritique({ task, answer, rubric }: { task: string; answer: string; rubric: string[] }) {
  const [state, setState] = useState<'idle' | 'done' | 'manual'>('idle');
  const prompt = `I am learning product design. Act as a demanding but kind senior product designer and critique my answer.

TASK
${plain(task)}

MY ANSWER
${answer.trim()}

RUBRIC
${rubric.map((r, i) => `${i + 1}. ${plain(r)}`).join('\n')}

For each rubric line say yes or no and quote the part of my answer that proves it. Then name the one weakest point, explain why it matters in real work, and ask me one question that would help me fix it myself. Do not rewrite the answer for me.`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(prompt); setState('done'); } catch { setState('manual'); }
  };
  return (
    <div className="copy">
      <button type="button" className="btn" onClick={copy}>{state === 'done' ? 'Copied. Paste it into Claude' : 'Copy for critique'}</button>
      <span className="sr" role="status">{state === 'done' ? 'Copied to clipboard' : ''}</span>
      {state === 'manual' && <label className="field">Copying is blocked in this browser. Select the text and copy it.<textarea readOnly rows={6} value={prompt} onFocus={(e) => e.currentTarget.select()} /></label>}
    </div>
  );
}

/** Open answers: check yourself against the rubric, then see an example. */
export function SelfCheck({ k, task, answer, rubric, example, exampleWhy, ready, hint }: { k: string; task: string; answer: string; rubric: string[]; example?: ReactNode; exampleWhy?: string; ready: boolean; hint: string }) {
  const [s, set] = useWork<{ checks: Record<string, 'yes' | 'no'>; open: boolean }>(`${k}:check`, { checks: {}, open: false });
  const answered = Object.keys(s.checks).length;
  if (!ready) return <p className="hint">{hint}</p>;
  return (
    <div className="selfcheck">
      <h4>Check your own answer</h4>
      <ol className="rubric">
        {rubric.map((r, i) => (
          <li key={i}><fieldset><T as="legend" s={r} />
            {(['yes', 'no'] as const).map((v) => (
              <label key={v} className="pill"><input type="radio" name={`${k}-r${i}`} checked={s.checks[i] === v} onChange={() => set({ ...s, checks: { ...s.checks, [i]: v } })} />{v === 'yes' ? 'Yes' : 'Not yet'}</label>
            ))}</fieldset></li>
        ))}
      </ol>
      <div className="row">
        {example && !s.open && <button type="button" className="btn primary" disabled={answered < rubric.length} onClick={() => set({ ...s, open: true })}>Show a strong example</button>}
        <CopyForCritique task={task} answer={answer} rubric={rubric} />
      </div>
      {example && answered < rubric.length && <p className="hint">Answer every line of the checklist to open the example.</p>}
      {Object.values(s.checks).includes('no') && <p className="hint">You marked something as not yet. Improve that part first. Your answer stays editable.</p>}
      {s.open && example && <div className="example" tabIndex={-1}><h4>A strong example</h4>{example}{exampleWhy && <><h4>Why it works</h4><Block s={exampleWhy} /></>}</div>}
    </div>
  );
}

export function Debrief({ s }: { s: string }) {
  return <Sheet className="debrief"><h4>What to take from this</h4><Block s={s} /></Sheet>;
}

/** Autosizing labelled text area. */
export function Area({ label, hint, value, onChange, rows = 3, placeholder }: { label: string; hint?: string; value: string; onChange: (v: string) => void; rows?: number; placeholder?: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => { const el = ref.current; if (el && el.scrollHeight > el.clientHeight + 4) el.style.height = `${el.scrollHeight + 4}px`; }, [value]);
  return <label className="field"><span><T s={label} />{hint && <T className="hint" s={hint} />}</span><textarea ref={ref} rows={rows} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} /></label>;
}
let counter = 0;
export const uid = () => `n${Date.now().toString(36)}${(counter++).toString(36)}`;
