import type { DataOf } from '../lib/schemas';
import { rice, riskQuadrant, riskScore } from '../lib/calc';
import { useWork } from '../lib/store';
import { Debrief, Feedback, Mat, Sheet, T } from './ui';

type D = DataOf<'Score'>;
export function total(formula: D['formula'], v: Record<string, number>): number {
  if (formula === 'rice') return rice(v as any);
  if (formula === 'risk') return riskScore(v.importance, v.evidence);
  return Object.values(v).reduce((a, b) => a + b, 0);
}
const QUAD = { 'test-first': 'Test first', known: 'Known, plan with it', watch: 'Watch', park: 'Leave' };
const show = (n: number) => (n >= 100 ? Math.round(n).toLocaleString('en') : n.toFixed(1).replace(/\.0$/, ''));

export default function Score({ k, title, intro, data }: { k: string; title: string; intro: string; data: D }) {
  const [s, set, reset] = useWork<{ v: Record<string, Record<string, number>>; pick: string[]; done: boolean }>(k, { v: {}, pick: [], done: false });
  const complete = (id: string) => data.criteria.every((c) => typeof s.v[id]?.[c.id] === 'number' && !Number.isNaN(s.v[id][c.id]));
  const ranked = data.items.filter((i) => complete(i.id)).map((i) => ({ ...i, t: total(data.formula, s.v[i.id]) })).sort((a, b) => b.t - a.t);
  const expert = data.items.map((i) => ({ ...i, t: total(data.formula, i.expert) })).sort((a, b) => b.t - a.t);
  const top = Math.max(...ranked.map((r) => r.t), 1);
  const put = (item: string, c: string, n: number) => set((o) => ({ ...o, v: { ...o.v, [item]: { ...o.v[item], [c]: n } } }));
  const allSet = ranked.length === data.items.length && (!data.pick || s.pick.length === data.pick.count);
  const risk = data.formula === 'risk';
  return (
    <Mat title={title} intro={intro} onReset={reset} touched={Object.keys(s.v).length > 0}>
      <Sheet><dl className="criteria">{data.criteria.map((c) => <div key={c.id}><dt>{c.label}</dt><T as="dd" s={c.hint} /></div>)}</dl></Sheet>
      <div className="score-grid">
        <div className="score-items">
          {data.items.map((i) => (
            <Sheet key={i.id}>
              <fieldset><legend><strong>{i.text}</strong></legend><T as="p" className="hint" s={i.note} />
                <div className="score-inputs">
                  {data.criteria.map((c) => <label key={c.id}>{c.label}
                    {c.options.length
                      ? <select value={s.v[i.id]?.[c.id] ?? ''} disabled={s.done} onChange={(e) => put(i.id, c.id, Number(e.target.value))}><option value="" disabled>Choose</option>{c.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
                      : <input type="number" inputMode="decimal" min={c.min} max={c.max} step="any" value={s.v[i.id]?.[c.id] ?? ''} disabled={s.done} onChange={(e) => { const n = e.target.valueAsNumber; if (!Number.isNaN(n)) put(i.id, c.id, Math.min(c.max, Math.max(c.min, n))); }} />}
                  </label>)}
                </div>
              </fieldset>
            </Sheet>
          ))}
        </div>
        <Sheet className="score-live">
          <h4>Live ranking</h4>
          {ranked.length === 0 && <p className="hint">Score an item to see it here.</p>}
          <ol aria-live="polite">{ranked.map((r) => <li key={r.id}><span>{r.text}</span><span className="num">{show(r.t)}</span><i style={{ width: `${(r.t / top) * 100}%` }} aria-hidden="true" />{risk && <span className="hint">{QUAD[riskQuadrant(s.v[r.id].importance, s.v[r.id].evidence)]}</span>}</li>)}</ol>
          {risk && ranked.length > 0 && <RiskGrid items={ranked.map((r, n) => ({ n: n + 1, x: s.v[r.id].evidence, y: s.v[r.id].importance }))} />}
        </Sheet>
      </div>
      {data.pick && <Sheet><fieldset><legend><strong>{data.pick.ask}</strong></legend>{data.items.map((i) => <label key={i.id} className="pill"><input type="checkbox" disabled={s.done || (!s.pick.includes(i.id) && s.pick.length >= data.pick!.count)} checked={s.pick.includes(i.id)} onChange={() => set((o) => ({ ...o, pick: o.pick.includes(i.id) ? o.pick.filter((x) => x !== i.id) : [...o.pick, i.id] }))} />{i.text}</label>)}</fieldset></Sheet>}
      {!s.done && <Sheet><button type="button" className="btn primary" disabled={!allSet} onClick={() => set({ ...s, done: true })}>Compare with an experienced designer</button>{!allSet && <p className="hint">Score every item{data.pick ? ` and choose ${data.pick.count}` : ''} first.</p>}</Sheet>}
      {s.done && <>
        {data.pick && <Sheet>{(() => { const hit = s.pick.filter((p) => data.pick!.best.includes(p)).length; return <Feedback verdict={hit === data.pick.count ? 'strong' : hit ? 'partial' : 'weak'}><T as="p" s={data.pick.feedback} /></Feedback>; })()}</Sheet>}
        <Sheet><h4>One defensible scoring</h4><p className="hint">Your numbers can differ and still be right. Big gaps are worth a second look.</p>
          <ol className="expert">{expert.map((e) => { const mine = s.v[e.id] ? total(data.formula, s.v[e.id]) : 0; return <li key={e.id}><strong>{e.text}</strong> <span className="num">{show(e.t)}</span> <span className="hint">you: {show(mine)}</span><T as="p" s={e.why} /></li>; })}</ol>
          <button type="button" className="btn" onClick={() => set({ ...s, done: false })}>Change my scores</button></Sheet>
        <Debrief s={data.debrief} />
      </>}
    </Mat>
  );
}
function RiskGrid({ items }: { items: { n: number; x: number; y: number }[] }) {
  const px = (v: number) => 20 + ((v - 1) / 4) * 160, py = (v: number) => 180 - ((v - 1) / 4) * 160;
  return (
    <svg viewBox="0 0 200 215" className="risk-grid" role="img" aria-label="Your items on a grid. Numbers match the ranking above.">
      <rect x="10" y="10" width="180" height="180" className="g-bg" /><rect x="10" y="10" width="90" height="75" className="g-hot" />
      <line x1="100" y1="10" x2="100" y2="190" className="g-line" /><line x1="10" y1="85" x2="190" y2="85" className="g-line" />
      <text x="14" y="21">Test first</text><text x="10" y="205">Little evidence</text><text x="190" y="205" textAnchor="end">Strong evidence</text>
      {items.map((i) => <g key={i.n}><circle cx={px(i.x)} cy={py(i.y)} r="9" className="g-dot" /><text x={px(i.x)} y={py(i.y) + 4} textAnchor="middle" className="g-num">{i.n}</text></g>)}
    </svg>
  );
}
