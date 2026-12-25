import type { DataOf } from '../lib/schemas';
import { useWork } from '../lib/store';
import { rules, type Control, type Value, type Values } from './fixit/checks';
import { previews } from './fixit/previews';
import { Block, Debrief, Mat, Sheet } from './ui';

export default function FixIt({ k, title, intro, data }: { k: string; title: string; intro: string; data: DataOf<'FixIt'> }) {
  const r = rules[data.variant], Preview = previews[data.variant];
  const [s, set, reset] = useWork<Values>(k, {});
  const v: Values = { ...r.initial, ...s };
  const checks = r.checks(v), passed = checks.filter((c) => c.ok).length, all = passed === checks.length;
  const put = (id: string, x: Value) => set((o) => ({ ...o, [id]: x }));
  const groups = [...new Set(r.controls.map((c) => c.group ?? ''))];
  return (
    <Mat title={title} intro={intro} onReset={reset} touched={Object.keys(s).length > 0}>
      <Sheet><Block s={data.brief} /></Sheet>
      <div className="fix-grid">
        <figure className="flawed fix-preview"><figcaption>{all ? 'Passes every check.' : 'Flawed on purpose.'} Fictional screen.</figcaption><div className="mock" data-flawed><Preview v={v} /></div></figure>
        <Sheet className="checks"><h4>Checks <span className="num">{passed}/{checks.length}</span></h4>
          <ul>{checks.map((c) => <li key={c.label} className={c.ok ? 'ok' : 'no'}><strong><span className="mark-word">{c.ok ? 'Pass' : 'Fix'}</span> {c.label}</strong><span>{c.detail}</span></li>)}</ul>
          <p className="sr" role="status">{passed} of {checks.length} checks pass</p></Sheet>
        <Sheet className="controls">{groups.map((g) => <fieldset key={g}><legend>{g || 'Controls'}</legend>{r.controls.filter((c) => (c.group ?? '') === g).map((c) => <Knob key={c.id} c={c} v={v[c.id]} put={(x) => put(c.id, x)} />)}</fieldset>)}</Sheet>
      </div>
      {all && <Debrief s={data.debrief} />}
    </Mat>
  );
}
function Knob({ c, v, put }: { c: Control; v: Value; put: (v: Value) => void }) {
  if (c.type === 'range') return <label className="knob"><span>{c.label} <b className="num">{+Number(v).toFixed(2)}{c.unit}</b></span><input type="range" min={c.min} max={c.max} step={c.step} value={Number(v)} onChange={(e) => put(Number(e.target.value))} /></label>;
  if (c.type === 'select') return <label className="knob"><span>{c.label}</span><select value={String(v)} onChange={(e) => put(e.target.value)}>{c.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></label>;
  if (c.type === 'toggle') return <label className="knob is-toggle"><input type="checkbox" checked={!!v} onChange={(e) => put(e.target.checked)} /><span>{c.label}</span></label>;
  if (c.type === 'color') return <div className="knob is-color"><label><span>{c.label}</span><input type="color" value={String(v)} onChange={(e) => put(e.target.value)} /></label><label><span className="sr">{c.label} as hex code</span><input type="text" key={String(v)} defaultValue={String(v)} maxLength={7} onBlur={(e) => { if (/^#[0-9a-f]{6}$/i.test(e.target.value)) put(e.target.value.toLowerCase()); else e.target.value = String(v); }} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }} /></label></div>;
  const order = v as string[];
  const move = (i: number, to: number) => { const x = [...order]; const [a] = x.splice(i, 1); x.splice(to, 0, a); put(x); };
  return <ol className="order">{order.map((id, i) => { const t = c.items!.find((x) => x.id === id)!.label; return <li key={id} draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', String(i))} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); move(Number(e.dataTransfer.getData('text/plain')), i); }}><span>{t}</span><button type="button" className="btn small" disabled={!i} aria-label={`Move up: ${t}`} onClick={() => move(i, i - 1)}>↑</button><button type="button" className="btn small" disabled={i === order.length - 1} aria-label={`Move down: ${t}`} onClick={() => move(i, i + 1)}>↓</button></li>; })}</ol>;
}
