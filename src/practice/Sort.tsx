import { useState } from 'react';
import type { DataOf } from '../lib/schemas';
import { useWork } from '../lib/store';
import { Debrief, Feedback, Mat, Sheet, T, uid } from './ui';

type S = { place: Record<string, string>; own: { id: string; label: string }[]; done: boolean };

export default function Sort({ k, title, intro, data }: { k: string; title: string; intro: string; data: DataOf<'Sort'> }) {
  const open = data.mode === 'open';
  const [s, set, reset] = useWork<S>(k, { place: {}, own: [], done: false });
  const [name, setName] = useState('');
  const [over, setOver] = useState<string | null>(null);
  const groups: { id: string; label: string; hint?: string }[] = [...data.groups, ...s.own];
  const loose = data.cards.filter((c) => !groups.some((g) => g.id === s.place[c.id]));
  const move = (card: string, group: string) => set((o) => { const place = { ...o.place }; if (group) place[card] = group; else delete place[card]; return { ...o, place }; });
  const right = data.cards.filter((c) => c.answer.includes(s.place[c.id])).length;
  const drop = (group: string) => ({
    onDragOver: (e: React.DragEvent) => { e.preventDefault(); setOver(group); },
    onDragLeave: () => setOver(null),
    onDrop: (e: React.DragEvent) => { e.preventDefault(); setOver(null); if (!s.done) move(e.dataTransfer.getData('text/plain'), group); },
    'data-over': over === group || undefined,
  });
  const card = (c: (typeof data.cards)[number]) => {
    const ok = c.answer.includes(s.place[c.id]);
    return (
      <li key={c.id} className="card" draggable={!s.done} onDragStart={(e) => e.dataTransfer.setData('text/plain', c.id)}>
        <T s={c.text} />{c.note && <T className="hint" s={c.note} />}
        {!s.done && <label className="inline"><span className="sr">Group for: {c.text}</span>
          <select value={groups.some((g) => g.id === s.place[c.id]) ? s.place[c.id] : ''} onChange={(e) => move(c.id, e.target.value)}><option value="">Move to…</option>{groups.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}</select></label>}
        {s.done && !open && <Feedback verdict={ok ? 'strong' : 'weak'} word={ok ? 'Agreed' : `Better in ${c.answer.map((a) => groups.find((g) => g.id === a)?.label).join(' or ')}`}><T as="p" s={c.why} /></Feedback>}
      </li>
    );
  };
  const emptyOk = loose.length === 0 && (!open || groups.length >= 2);
  return (
    <Mat title={title} intro={intro} onReset={reset} touched={Object.keys(s.place).length > 0 || s.own.length > 0}>
      {!s.done && <Sheet {...drop('')}>
        <h4>{loose.length ? `To sort (${loose.length})` : 'All cards are placed'}</h4>
        <p className="hint">Drag a card into a group, or use the menu on the card.</p>
        <ul className="cards">{loose.map(card)}</ul>
        {open && <form className="row" onSubmit={(e) => { e.preventDefault(); if (!name.trim()) return; set((o) => ({ ...o, own: [...o.own, { id: uid(), label: name.trim() }] })); setName(''); }}>
          <label className="inline">New group <input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="Name it like a menu label" /></label><button className="btn">Add group</button></form>}
      </Sheet>}
      <div className="groups">
        {groups.map((g) => (
          <Sheet key={g.id} className="group" {...drop(g.id)}>
            <h4>{g.label}</h4>{g.hint && <T as="p" className="hint" s={g.hint} />}
            <ul className="cards">{data.cards.filter((c) => s.place[c.id] === g.id).map(card)}</ul>
            {open && !s.done && <button type="button" className="btn small" onClick={() => set((o) => ({ ...o, own: o.own.filter((x) => x.id !== g.id), place: Object.fromEntries(Object.entries(o.place).filter(([, v]) => v !== g.id)) }))}>Remove group</button>}
          </Sheet>
        ))}
      </div>
      {!s.done && <Sheet><button type="button" className="btn primary" disabled={!emptyOk} onClick={() => set({ ...s, done: true })}>{open ? 'Compare with other structures' : 'Check my groups'}</button>{!emptyOk && <p className="hint">{open ? 'Make at least two groups and place every card.' : 'Place every card first.'}</p>}</Sheet>}
      {s.done && <>
        {!open && <Sheet><p role="status">You agree with the answer key on {right} of {data.cards.length} cards.</p><button type="button" className="btn" onClick={() => set({ ...s, done: false })}>Change my groups</button></Sheet>}
        {data.compare.map((c) => <Sheet key={c.name}><h4>{c.name}</h4><T as="p" s={c.note} /><dl className="structure">{c.groups.map((g) => <div key={g.label}><dt>{g.label}</dt><dd>{g.cards.map((id) => data.cards.find((x) => x.id === id)!.text).join(', ')}</dd></div>)}</dl></Sheet>)}
        {open && <Sheet><button type="button" className="btn" onClick={() => set({ ...s, done: false })}>Change my groups</button></Sheet>}
        <Debrief s={data.debrief} />
      </>}
    </Mat>
  );
}
