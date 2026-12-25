import { useState } from 'react';
import { useStore } from '../lib/store';
import { DoneToggle } from './Video';
import { T } from '../practice/ui';

export interface Item { id: string; kind: 'video' | 'article'; title: string; url: string; by: string; minutes?: number; why: string; module: number; lesson: string; lessonTitle: string; href: string }
export default function Library({ items, modules }: { items: Item[]; modules: { n: number; title: string }[] }) {
  const done = useStore((s) => s.library);
  const [f, set] = useState({ module: '', kind: '', status: '', q: '' });
  const q = f.q.trim().toLowerCase();
  const list = items.filter((i) => (!f.module || i.module === +f.module) && (!f.kind || i.kind === f.kind) && (!f.status || (f.status === 'done') === !!done[i.id]) && (!q || `${i.title} ${i.by} ${i.why} ${i.lessonTitle}`.toLowerCase().includes(q)));
  const pick = (k: keyof typeof f) => (e: { target: { value: string } }) => set({ ...f, [k]: e.target.value });
  return (<>
    <div className="filters">
      <label>Module<select value={f.module} onChange={pick('module')}><option value="">All modules</option>{modules.map((m) => <option key={m.n} value={m.n}>{m.n}. {m.title}</option>)}</select></label>
      <label>Type<select value={f.kind} onChange={pick('kind')}><option value="">Videos and articles</option><option value="video">Videos</option><option value="article">Articles</option></select></label>
      <label>Status<select value={f.status} onChange={pick('status')}><option value="">All</option><option value="open">Not done</option><option value="done">Done</option></select></label>
      <label>Search<input type="search" value={f.q} onChange={pick('q')} /></label>
    </div>
    <p className="hint" role="status">{list.length} of {items.length} shown, {items.filter((i) => done[i.id]).length} done</p>
    <ul className="list prose">{list.map((i) => <li key={`${i.lesson}${i.id}`}><h2 style={{ fontSize: '1.125rem' }}><a href={i.url}>{i.title}</a></h2><p className="hint">{i.kind === 'video' ? `Video, ${i.minutes} min` : 'Article'}, {i.by}. For <a href={`${i.href}#theory`}>{i.lesson} {i.lessonTitle}</a></p><T as="p" s={i.why} /><DoneToggle id={i.id} /></li>)}</ul>
    {list.length === 0 && <p>Nothing matches. Clear a filter to see more.</p>}
  </>);
}
