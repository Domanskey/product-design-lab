import { useEffect, useMemo, useRef, useState } from 'react';
import type { DataOf } from '../lib/schemas';
import { useWork } from '../lib/store';
import { Block, Debrief, Feedback, Mat, Sheet, T } from './ui';

type S = { marks: Record<string, { note: string; severity?: string }>; done: boolean };
const LEVELS = ['minor', 'major', 'critical'];

export default function SpotIssues({ k, title, intro, data }: { k: string; title: string; intro: string; data: DataOf<'SpotIssues'> }) {
  const [s, set, reset] = useWork<S>(k, { marks: {}, done: false });
  const [names, setNames] = useState<Record<string, string>>({});
  const box = useRef<HTMLDivElement>(null);
  const ids = useMemo(() => [...data.screen.matchAll(/data-spot="([^"]+)"/g)].map((m) => m[1]), [data.screen]);
  const latest = useRef(s); latest.current = s;

  const toggle = (id: string) => {
    if (latest.current.done) return;
    set((old) => { const marks = { ...old.marks }; if (marks[id]) delete marks[id]; else marks[id] = { note: '' }; return { ...old, marks }; });
  };
  // The screen is static HTML, so the clickable regions are wired up after it renders.
  useEffect(() => {
    const found: Record<string, string> = {};
    box.current!.querySelectorAll<HTMLElement>('[data-spot]').forEach((el) => {
      const label = el.dataset.label || el.textContent!.replace(/\s+/g, ' ').trim().slice(0, 60) || el.dataset.spot!;
      found[el.dataset.spot!] = label;
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', `Part of the screen: ${label}`);
    });
    setNames(found);
  }, [data.screen]);
  useEffect(() => {
    box.current!.querySelectorAll<HTMLElement>('[data-spot]').forEach((el) => {
      const id = el.dataset.spot!;
      el.setAttribute('aria-pressed', String(!!s.marks[id]));
      if (s.done) el.dataset.result = data.issues.some((i) => i.id === id) ? (s.marks[id] ? 'found' : 'missed') : (s.marks[id] ? 'extra' : '');
      else delete el.dataset.result;
    });
  }, [s, names]);
  const onPick = (target: EventTarget) => { const el = (target as HTMLElement).closest<HTMLElement>('[data-spot]'); if (el) toggle(el.dataset.spot!); return !!el; };

  const marked = ids.filter((id) => s.marks[id]);
  const found = data.issues.filter((i) => s.marks[i.id]);
  const missed = data.issues.filter((i) => !s.marks[i.id]);
  const extra = data.fine.filter((f) => s.marks[f.id]);
  const ready = marked.length > 0 && marked.every((id) => s.marks[id].note.trim().length > 3 && (!data.rate || s.marks[id].severity));

  return (
    <Mat title={title} intro={intro} onReset={reset} touched={marked.length > 0}>
      <Sheet><Block s={data.brief} /><p className="hint">Click a part of the screen, or move to it with Tab and press Enter. Then say what is wrong with it. Some parts are fine.</p></Sheet>
      <div className="spot-grid">
        <figure className="flawed">
          <figcaption>Flawed on purpose. Fictional screen.</figcaption>
          <div className="mock" data-flawed ref={box} onClick={(e) => onPick(e.target)} onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && onPick(e.target)) e.preventDefault(); }} dangerouslySetInnerHTML={{ __html: data.screen }} />
        </figure>
        <Sheet className="spot-notes">
          <h4>{s.done ? 'Expert list' : `Your marks (${marked.length})`}</h4>
          {!s.done && <>
            {marked.length === 0 && <p className="hint">Nothing marked yet.</p>}
            {marked.map((id) => (
              <div key={id} className="mark">
                <label className="field"><span><b>{names[id] ?? id}</b></span>
                  <textarea rows={2} placeholder="What goes wrong here, and for whom?" value={s.marks[id].note} onChange={(e) => { const note = e.target.value; set((o) => ({ ...o, marks: { ...o.marks, [id]: { ...o.marks[id], note } } })); }} /></label>
                <div className="row">
                  {data.rate && <label className="inline">Severity <select value={s.marks[id].severity ?? ''} onChange={(e) => { const severity = e.target.value; set((o) => ({ ...o, marks: { ...o.marks, [id]: { ...o.marks[id], severity } } })); }}><option value="" disabled>Choose</option>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select></label>}
                  <button type="button" className="btn small" onClick={() => toggle(id)}>Remove</button>
                </div>
              </div>
            ))}
            <button type="button" className="btn primary" disabled={!ready} onClick={() => set({ ...s, done: true })}>Compare with the expert list</button>
            {!ready && <p className="hint">Mark at least one part and add a note{data.rate ? ' and a severity' : ''} to each mark.</p>}
          </>}
          {s.done && <div aria-live="polite">
            <p>You found {found.length} of {data.issues.length} problems{extra.length ? ` and marked ${extra.length} part${extra.length > 1 ? 's' : ''} that work${extra.length > 1 ? '' : 's'}` : ''}.</p>
            {[...found, ...missed].map((i) => (
              <Feedback key={i.id} verdict={s.marks[i.id] ? 'strong' : 'weak'} word={s.marks[i.id] ? 'Found' : 'Missed'}>
                <p><strong>{i.title}</strong> <span className="sev">{i.severity}{data.rate && s.marks[i.id]?.severity && s.marks[i.id].severity !== i.severity ? `, you said ${s.marks[i.id].severity}` : ''}</span></p>
                {s.marks[i.id] && <p className="yours">You wrote: {s.marks[i.id].note}</p>}
                <T as="p" s={i.why} /><p><strong>Fix:</strong> <T s={i.fix} /></p>
              </Feedback>
            ))}
            {extra.map((f) => <Feedback key={f.id} verdict="partial" word="Fine as it is"><p><strong>{names[f.id]}</strong></p><T as="p" s={f.why} /></Feedback>)}
            <button type="button" className="btn" onClick={() => set({ ...s, done: false })}>Back to my marks</button>
          </div>}
        </Sheet>
      </div>
      {s.done && <Debrief s={data.debrief} />}
    </Mat>
  );
}
