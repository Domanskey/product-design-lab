import { useState } from 'react';
import { briefs } from '../data/packs/types';
import { chapters, emptyCase, toMarkdown, type CaseInfo } from '../lib/portfolio';
import { useReady, useStore, useWork } from '../lib/store';
import { Area } from '../practice/ui';

export default function Portfolio({ modules, path }: { modules: { n: number; title: string; lessons: string[] }[]; path: string }) {
  const ready = useReady();
  const s = useStore((x) => x);
  const [info, set] = useWork<CaseInfo>('portfolio', emptyCase());
  const [copied, setCopied] = useState(false);
  if (!ready) return <p>Loading your case study…</p>;
  const product = s.settings.brief ? briefs[s.settings.brief].name : 'My project';
  const all = chapters(s, modules), shown = chapters(s, modules, info.hidden);
  if (!all.length) return <section className="flash"><h2>Your case study starts with the first lesson</h2><p>Each time you save work to your project, it appears here in order. Nothing is saved yet.</p><a className="btn primary" href={path}>Choose a lesson</a></section>;
  const md = () => toMarkdown(info, product, shown);
  const download = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([md()], { type: 'text/markdown' })); a.download = `${(info.title || product).toLowerCase().replace(/[^a-z0-9]+/g, '-')}-case-study.md`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  const patch = (p: Partial<CaseInfo>) => set((o) => ({ ...o, ...p }));
  return (<>
    <div className="no-print panel" style={{ marginBottom: 'var(--s7)', maxWidth: '46rem' }}>
      <div className="row"><button type="button" className="btn primary" onClick={download}>Download Markdown</button><button type="button" className="btn" onClick={() => print()}>Print or save as PDF</button><button type="button" className="btn" onClick={() => navigator.clipboard?.writeText(md()).then(() => setCopied(true))}>{copied ? 'Copied' : 'Copy Markdown'}</button></div>
      <details style={{ marginTop: 'var(--s4)' }}><summary>Edit title, summary and pieces</summary><div className="stack">
        <label className="field">Title<input value={info.title} placeholder={product} onChange={(e) => patch({ title: e.target.value })} /></label>
        <label className="field">Your role<input value={info.role} placeholder="Product designer, practice project" onChange={(e) => patch({ role: e.target.value })} /></label>
        <Area label="Summary" hint="Problem, what you did, what changed. Three sentences. Write it last." value={info.summary} onChange={(summary) => patch({ summary })} />
        <Area label="What I learned" hint="Include one thing you got wrong" value={info.result} onChange={(result) => patch({ result })} />
        <fieldset><legend><strong>Show these pieces</strong> <span className="hint">A strong case study leaves things out.</span></legend>{all.flatMap((c) => c.pieces).map((p) => <label key={p.id} className="pill"><input type="checkbox" checked={!info.hidden.includes(p.id)} onChange={() => patch({ hidden: info.hidden.includes(p.id) ? info.hidden.filter((x) => x !== p.id) : [...info.hidden, p.id] })} />{p.artifact.title}</label>)}</fieldset>
      </div></details>
    </div>
    <article className="portfolio"><h1>{info.title || product}</h1><p className="hint">Practice project based on a fictional brief: {product}</p>{info.role && <p><strong>My role:</strong> {info.role}</p>}
      {info.summary && <><h2>Summary</h2><p>{info.summary}</p></>}
      {shown.map((c) => <section key={c.n}><h2>{c.title}</h2>{c.pieces.map(({ id, artifact: a }) => <div key={id}><h3>{a.title}</h3>{a.fields.map((f) => <div key={f.label}><h4>{f.label}</h4><p>{f.value}</p></div>)}</div>)}</section>)}
      {info.result && <><h2>What I learned</h2><p>{info.result}</p></>}</article>
  </>);
}
