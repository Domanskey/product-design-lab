import { useEffect, useState } from 'react';
import { search, type Entry } from '../lib/search';

export default function Search({ index }: { index: string }) {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState('');
  useEffect(() => { setQ(new URLSearchParams(location.search).get('q') ?? ''); fetch(index).then((r) => r.json()).then(setEntries, () => setFailed(true)); }, [index]);
  const found = entries ? search(entries, q) : [];
  return (<div className="prose">
    <label className="field">Search all lessons<input type="search" value={q} placeholder="contrast, interviews, pricing…" onChange={(e) => { setQ(e.target.value); history.replaceState(null, '', e.target.value ? `?q=${encodeURIComponent(e.target.value)}` : location.pathname); }} /></label>
    <p className="hint" role="status">{failed ? 'The search index could not be loaded. Reload the page.' : q.trim().length < 2 ? 'Type at least two letters.' : `${found.length} lesson${found.length === 1 ? '' : 's'} found`}</p>
    <ul className="list">{found.map(({ entry: e, snippet }) => <li key={e.id}><h2 style={{ fontSize: '1.125rem' }}><a href={e.href}>{e.id} {e.title}</a></h2><p className="hint">{e.module}. {e.topics}</p><p>{snippet}</p></li>)}</ul>
  </div>);
}
