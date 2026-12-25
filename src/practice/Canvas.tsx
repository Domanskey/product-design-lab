import { useState } from 'react';
import type { DataOf } from '../lib/schemas';
import { useWork } from '../lib/store';
import { Area, Block, Mat, SelfCheck, Sheet, T, uid } from './ui';
import { Timer } from './FieldTask';

type Note = { id: string; section: string; text: string; under?: string; evidence?: string };
type S = { notes: Note[]; cells: Record<string, string> };

export default function Canvas({ k, title, intro, data }: { k: string; title: string; intro: string; data: DataOf<'Canvas'> }) {
  const [s, set, reset] = useWork<S>(k, { notes: [], cells: {} });
  const [, , resetCheck] = useWork(`${k}:check`, null);
  const matrix = data.layout === 'matrix';
  const of = (section: string) => s.notes.filter((n) => n.section === section);
  const ready = matrix
    ? data.rows.every((r) => data.columns.filter((c) => (s.cells[`${r.id}/${c.id}`] ?? '').trim().length > 2).length >= Math.min(2, data.columns.length))
    : data.sections.every((x) => of(x.id).length >= x.min);
  const label = (id?: string) => s.notes.find((n) => n.id === id)?.text ?? '';
  const answer = matrix
    ? data.rows.map((r) => `${r.label}\n${data.columns.map((c) => `- ${c.label}: ${s.cells[`${r.id}/${c.id}`] ?? ''}`).join('\n')}`).join('\n\n')
    : data.sections.map((x) => `${x.label}\n${of(x.id).map((n) => `- ${n.text}${n.under ? ` (under: ${label(n.under)})` : ''}${n.evidence ? ` (evidence: ${data.evidence.find((e) => e.id === n.evidence)?.text})` : ''}`).join('\n')}`).join('\n\n');
  return (
    <Mat title={title} intro={intro} onReset={() => { reset(); resetCheck(); }} touched={s.notes.length > 0 || Object.keys(s.cells).length > 0}>
      <Sheet><Block s={data.task} />{data.timer && <Timer rounds={1} seconds={data.timer} />}</Sheet>
      {data.evidence.length > 0 && <Sheet><details open><summary>Evidence you can use</summary><ol className="evidence">{data.evidence.map((e) => <li key={e.id}><T s={e.text} /></li>)}</ol></details></Sheet>}
      {matrix
        ? <div className="matrix">{data.columns.map((c) => <Sheet key={c.id}><h4>{c.label}</h4>{data.rows.map((r) => <Area key={r.id} label={r.label} hint={r.hint} rows={2} value={s.cells[`${r.id}/${c.id}`] ?? ''} onChange={(v) => set((o) => ({ ...o, cells: { ...o.cells, [`${r.id}/${c.id}`]: v } }))} />)}</Sheet>)}</div>
        : <div className={`board is-${data.layout}`}>{data.sections.map((x) => <Section key={x.id} section={x} notes={of(x.id)} parents={x.under ? of(x.under) : []} evidence={data.evidence} set={set} />)}</div>}
      {data.layout === 'tree' && s.notes.length > 0 && <Sheet><h4>Your tree</h4><Tree data={data} notes={s.notes} parent={undefined} section={data.sections[0].id} /></Sheet>}
      <Sheet><SelfCheck k={k} task={data.task} answer={answer} rubric={data.rubric} ready={ready} exampleWhy={data.exampleWhy}
        example={<dl className="structure">{data.example.map((e) => <div key={e.label}><dt>{e.label}</dt><dd><ul>{e.notes.map((n, i) => <T as="li" key={i} s={n} />)}</ul></dd></div>)}</dl>}
        hint={matrix ? 'Fill in at least two cells of every row to open the checklist and an example.' : 'Add the minimum number of notes to every part to open the checklist and an example.'} /></Sheet>
    </Mat>
  );
}
function Section({ section, notes, parents, evidence, set }: { section: DataOf<'Canvas'>['sections'][number]; notes: Note[]; parents: Note[]; evidence: { id: string; text: string }[]; set: (f: (s: S) => S) => void }) {
  const [draft, setDraft] = useState('');
  const patch = (id: string, p: Partial<Note>) => set((o) => ({ ...o, notes: o.notes.map((n) => (n.id === id ? { ...n, ...p } : n)) }));
  const add = () => { if (!draft.trim()) return; set((o) => ({ ...o, notes: [...o.notes, { id: uid(), section: section.id, text: draft.trim(), under: parents.length === 1 ? parents[0].id : undefined }] })); setDraft(''); };
  return (
    <Sheet className="board-section">
      <h4>{section.label} <span className="hint">{notes.length} of {section.min}+</span></h4><T as="p" className="hint" s={section.hint} />
      <ul className="notes">{notes.map((n) => (
        <li key={n.id}><label><span className="sr">Edit note</span><textarea rows={2} value={n.text} onChange={(e) => patch(n.id, { text: e.target.value })} /></label>
          {section.under && <label className="inline">Under <select value={n.under ?? ''} onChange={(e) => patch(n.id, { under: e.target.value })}><option value="">Choose</option>{parents.map((p) => <option key={p.id} value={p.id}>{p.text.slice(0, 50)}</option>)}</select></label>}
          {evidence.length > 0 && <label className="inline">Evidence <select value={n.evidence ?? ''} onChange={(e) => patch(n.id, { evidence: e.target.value })}><option value="">None, this is a guess</option>{evidence.map((x, i) => <option key={x.id} value={x.id}>{i + 1}. {x.text.slice(0, 46)}</option>)}</select></label>}
          <button type="button" className="btn small" onClick={() => set((o) => ({ ...o, notes: o.notes.filter((x) => x.id !== n.id) }))}>Remove<span className="sr"> {n.text}</span></button></li>))}</ul>
      <form onSubmit={(e) => { e.preventDefault(); add(); }}><label className="field"><span className="sr">New note for {section.label}</span><textarea rows={2} value={draft} placeholder="Write one idea" onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); add(); } }} /></label><button className="btn">Add</button></form>
    </Sheet>
  );
}
function Tree({ data, notes, section, parent }: { data: DataOf<'Canvas'>; notes: Note[]; section: string; parent?: string }) {
  const here = notes.filter((n) => n.section === section && (parent === undefined || n.under === parent));
  const child = data.sections.find((x) => x.under === section);
  if (!here.length) return null;
  return <ul className="tree">{here.map((n) => <li key={n.id}><span>{n.text}</span>{child && <Tree data={data} notes={notes} section={child.id} parent={n.id} />}</li>)}</ul>;
}
