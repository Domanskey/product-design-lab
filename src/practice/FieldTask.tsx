import { useEffect, useState } from 'react';
import type { DataOf } from '../lib/schemas';
import { useWork } from '../lib/store';
import { Area, Block, Debrief, Mat, Sheet, T } from './ui';

export function Timer({ rounds, seconds, label = 'Round' }: { rounds: number; seconds: number; label?: string }) {
  const [t, setT] = useState<{ round: number; left: number; on: boolean }>({ round: 1, left: seconds, on: false });
  useEffect(() => {
    if (!t.on) return;
    const h = setInterval(() => setT((o) => {
      if (o.left > 1) return { ...o, left: o.left - 1 };
      if (o.round < rounds) return { round: o.round + 1, left: seconds, on: true };
      return { ...o, left: 0, on: false };
    }), 1000);
    return () => clearInterval(h);
  }, [t.on, rounds, seconds]);
  const over = t.left === 0;
  return (
    <div className="timer">
      <span className="num big" aria-hidden="true">{Math.floor(t.left / 60)}:{String(t.left % 60).padStart(2, '0')}</span>
      <span role="status">{over ? 'Time is up. Pens down.' : rounds > 1 ? `${label} ${t.round} of ${rounds}` : t.on ? 'Running' : 'Ready'}</span>
      <button type="button" className="btn" onClick={() => setT(over ? { round: 1, left: seconds, on: true } : { ...t, on: !t.on })}>{over ? 'Run again' : t.on ? 'Pause' : 'Start timer'}</button>
    </div>
  );
}

export default function FieldTask({ k, title, intro, data }: { k: string; title: string; intro: string; data: DataOf<'FieldTask'> }) {
  const [s, set, reset] = useWork<{ ticks: number[]; notes: Record<string, string>; done: boolean }>(k, { ticks: [], notes: {}, done: false });
  const ready = data.fields.every((f) => (s.notes[f.id] ?? '').trim().length > 5);
  return (
    <Mat title={title} intro={intro} onReset={reset} touched={s.ticks.length > 0 || Object.keys(s.notes).length > 0}>
      <Sheet>
        <Block s={data.task} />
        <p className="hint">About {data.minutes} minutes, away from this page.</p>
        <ol className="ticks">{data.steps.map((x, i) => <li key={i}><label><input type="checkbox" checked={s.ticks.includes(i)} onChange={() => set((o) => ({ ...o, ticks: o.ticks.includes(i) ? o.ticks.filter((n) => n !== i) : [...o.ticks, i] }))} /><T s={x} /></label></li>)}</ol>
        {data.timer && <Timer {...data.timer} />}
      </Sheet>
      <Sheet>
        <h4>What did you find?</h4>
        {data.fields.map((f) => <Area key={f.id} label={f.label} rows={f.rows} value={s.notes[f.id] ?? ''} onChange={(v) => set((o) => ({ ...o, notes: { ...o.notes, [f.id]: v } }))} />)}
        {!s.done && <button type="button" className="btn primary" disabled={!ready} onClick={() => set({ ...s, done: true })}>I did it</button>}
        {!ready && <p className="hint">Record something in every box first.</p>}
      </Sheet>
      {s.done && <Debrief s={data.lookFor} />}
    </Mat>
  );
}
