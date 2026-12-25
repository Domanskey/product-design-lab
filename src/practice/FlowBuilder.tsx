import { useState } from 'react';
import type { DataOf } from '../lib/schemas';
import { useWork } from '../lib/store';
import { Block, Debrief, Feedback, Mat, Sheet, T, uid } from './ui';

type D = DataOf<'FlowBuilder'>;
type Node = { key: string; ref?: string; text: string; reason: string; to?: string };
const KIND = { step: 'Step', decision: 'Decision', pain: 'Pain point', screen: 'Screen' };

export interface FlowReport { missing: D['bank']; extra: D['bank']; order: D['order']; ok: boolean }
export function checkFlow(d: Pick<D, 'bank' | 'order'>, refs: string[]): FlowReport {
  const missing = d.bank.filter((b) => b.need === 'keep' && !refs.includes(b.id));
  const extra = d.bank.filter((b) => b.need === 'cut' && refs.includes(b.id));
  const order = d.order.filter((o) => refs.includes(o.before) && refs.includes(o.after) && refs.indexOf(o.before) > refs.indexOf(o.after));
  return { missing, extra, order, ok: !missing.length && !extra.length && !order.length };
}

export default function FlowBuilder({ k, title, intro, data }: { k: string; title: string; intro: string; data: D }) {
  const make = (id: string): Node => ({ key: id, ref: id, text: data.bank.find((b) => b.id === id)!.text, reason: '' });
  const [s, set, reset] = useWork<{ flow: Node[]; checked: boolean }>(k, { flow: data.start.map(make), checked: false });
  const [own, setOwn] = useState('');
  const [drag, setDrag] = useState<number | null>(null);
  const [said, say] = useState('');
  const flow = s.flow;
  const edit = (f: (x: Node[]) => Node[]) => set((o) => ({ flow: f(o.flow), checked: false }));
  const swap = (from: number, to: number) => { if (to < 0 || to >= flow.length) return; edit((x) => { const c = [...x]; const [n] = c.splice(from, 1); c.splice(to, 0, n); return c; }); say(`Moved to position ${to + 1}`); };
  const bank = data.bank.filter((b) => !flow.some((n) => n.ref === b.id));
  const kind = (n: Node) => data.bank.find((b) => b.id === n.ref)?.kind ?? 'step';
  const report = checkFlow(data, flow.flatMap((n) => (n.ref ? [n.ref] : [])));
  const steps = flow.filter((n) => kind(n) !== 'pain').length;
  const undefended = data.defend ? flow.filter((n) => n.reason.trim().length < 8) : [];
  return (
    <Mat title={title} intro={intro} onReset={reset} touched={s.checked || JSON.stringify(flow.map((f) => f.key)) !== JSON.stringify(data.start)}>
      <Sheet><Block s={data.task} />{data.source && <details open><summary>What you observed</summary><Block s={data.source} /></details>}</Sheet>
      <div className="flow-grid">
        <Sheet>
          <h4>Pieces</h4>{bank.length === 0 && <p className="hint">Everything is in the flow.</p>}
          <ul className="cards">{bank.map((b) => <li key={b.id} className="card"><span><small className={`kind is-${b.kind}`}>{KIND[b.kind]}</small> <T s={b.text} /></span><button type="button" className="btn small" onClick={() => { edit((x) => [...x, make(b.id)]); say(`Added ${b.text}`); }}>Add<span className="sr"> {b.text}</span></button></li>)}</ul>
          <form className="row" onSubmit={(e) => { e.preventDefault(); if (!own.trim()) return; const key = uid(); edit((x) => [...x, { key, text: own.trim(), reason: '' }]); setOwn(''); }}><label className="inline">Your own step <input value={own} onChange={(e) => setOwn(e.target.value)} /></label><button className="btn">Add step</button></form>
        </Sheet>
        <Sheet>
          <h4>Your flow <span className="hint">{steps} step{steps === 1 ? '' : 's'}{data.target ? `, aim for ${data.target} or fewer` : ''}</span></h4>
          <p className="sr" role="status">{said}</p>
          {flow.length === 0 && <p className="hint">Add pieces from the list. Then move them into order.</p>}
          <ol className="flow">{flow.map((n, i) => (
            <li key={n.key} className={`is-${kind(n)}`} draggable onDragStart={() => setDrag(i)} onDragOver={(e) => e.preventDefault()} onDrop={() => { if (drag !== null) swap(drag, i); setDrag(null); }}>
              <div className="flow-head"><span><small className={`kind is-${kind(n)}`}>{KIND[kind(n)]}</small> <T s={n.text} /></span>
                <span className="flow-tools">
                  <button type="button" className="btn small" disabled={i === 0} onClick={() => swap(i, i - 1)} aria-label={`Move up: ${n.text}`}>↑</button>
                  <button type="button" className="btn small" disabled={i === flow.length - 1} onClick={() => swap(i, i + 1)} aria-label={`Move down: ${n.text}`}>↓</button>
                  <button type="button" className="btn small" onClick={() => edit((x) => x.filter((y) => y.key !== n.key))} aria-label={`Remove: ${n.text}`}>Remove</button></span></div>
              {kind(n) === 'decision' && <label className="inline">If the answer is no, go to <select value={n.to ?? ''} onChange={(e) => { const to = e.target.value; edit((x) => x.map((y) => (y.key === n.key ? { ...y, to } : y))); }}><option value="">Choose</option>{flow.filter((y) => y.key !== n.key && kind(y) !== 'pain').map((y) => <option key={y.key} value={y.key}>{y.text}</option>)}<option value="end">End of the flow</option></select></label>}
              {data.defend && <label className="field"><span className="hint">Why must this step exist?</span><input value={n.reason} onChange={(e) => { const reason = e.target.value; set((o) => ({ ...o, flow: o.flow.map((y) => (y.key === n.key ? { ...y, reason } : y)) })); }} /></label>}
            </li>))}</ol>
          <button type="button" className="btn primary" disabled={flow.length < 3 || undefended.length > 0} onClick={() => set((o) => ({ ...o, checked: true }))}>Check my flow</button>
          {undefended.length > 0 && <p className="hint">Give a reason for every step first. If you cannot find one, that is a hint.</p>}
        </Sheet>
      </div>
      {s.checked && <>
        <Sheet><div aria-live="polite">
          {report.ok ? <Feedback verdict="strong"><p>Everything needed is here, in a workable order{data.target && steps > data.target ? `, but it is ${steps - data.target} over the target length` : ''}.</p></Feedback> : <p>Some things to look at again:</p>}
          {report.missing.map((b) => <Feedback key={b.id} verdict="weak" word="Missing"><p><strong><T s={b.text} /></strong></p><T as="p" s={b.why} /></Feedback>)}
          {report.extra.map((b) => <Feedback key={b.id} verdict="partial" word="Can go"><p><strong><T s={b.text} /></strong></p><T as="p" s={b.why} /></Feedback>)}
          {report.order.map((o, i) => <Feedback key={i} verdict="weak" word="Order"><p><strong><T s={data.bank.find((b) => b.id === o.before)!.text} /></strong> should come before <strong><T s={data.bank.find((b) => b.id === o.after)!.text} /></strong></p><T as="p" s={o.why} /></Feedback>)}
        </div></Sheet>
        <Sheet><details><summary>One good version</summary><ol className="flow is-example">{data.example.map((id) => { const b = data.bank.find((x) => x.id === id)!; return <li key={id} className={`is-${b.kind}`}><strong><T s={b.text} /></strong><T as="p" className="hint" s={b.why} /></li>; })}</ol></details></Sheet>
        <Debrief s={data.debrief} />
      </>}
    </Mat>
  );
}
