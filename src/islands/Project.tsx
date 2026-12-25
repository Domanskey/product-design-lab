import { useEffect, useState } from 'react';
import { loadPack, briefs, type Pack } from '../data/packs/types';
import { useReady, useStore } from '../lib/store';
import type { LessonMeta } from '../lib/lessons';
import { abTest } from '../lib/calc';
import { Block } from '../practice/ui';
import BriefPicker from './BriefPicker';

const TABS = [['brief', 'Company brief'], ['interviews', 'Interviews'], ['survey', 'Survey'], ['tickets', 'Support tickets'], ['data', 'Product data'], ['screen', 'Existing screen']] as const;
export default function Project({ lessons }: { lessons: LessonMeta[] }) {
  const ready = useReady();
  const brief = useStore((s) => s.settings.brief);
  const artifacts = useStore((s) => s.artifacts);
  const [change, setChange] = useState(false);
  const [pack, setPack] = useState<Pack | null>(null);
  const [tab, setTab] = useState<(typeof TABS)[number][0]>('brief');
  useEffect(() => { if (brief) { setPack(null); loadPack(brief).then(setPack); } }, [brief]);
  if (!ready) return <p>Loading your project…</p>;
  const saved = lessons.filter((l) => artifacts[l.id]);
  const has = (t: string) => t === 'brief' || (pack && ({ interviews: pack.interviews.length, survey: pack.survey.responses.length, tickets: pack.tickets.length, data: pack.analytics.weeks.length, screen: pack.screen.html } as any)[t]);
  return (<>
    {(!brief || change) && <section className="panel" style={{ marginBottom: 'var(--s6)' }}><h2>{brief ? 'Change your brief' : 'Choose your brief'}</h2><p style={{ marginBottom: 'var(--s4)' }}>{brief && saved.length ? 'Your saved work stays, but it describes the old product.' : 'You keep one product to the end of the course. Pick the one you would like to think about for a while.'}</p><BriefPicker onPick={() => setChange(false)} /></section>}
    {brief && <>
      <section className="panel"><h2>{briefs[brief].name}</h2><p>{briefs[brief].line} {!change && <button type="button" className="btn small" onClick={() => setChange(true)}>Change brief</button>}</p></section>
      <section className="panel"><h2>Practice pack</h2><p className="hint">Fictional practice data. The company, people and numbers are invented.</p>
        <div className="tabs" role="group" aria-label="Practice pack" style={{ marginBlock: 'var(--s4)' }}>{TABS.filter(([t]) => has(t)).map(([t, name]) => <button key={t} type="button" className="tab" aria-pressed={tab === t} onClick={() => setTab(t)}>{name}</button>)}</div>
        {!pack ? <p>Loading…</p> : <PackView pack={pack} tab={tab} />}</section>
    </>}
    <section className="panel"><h2>Saved work ({saved.length})</h2>
      {saved.length === 0 ? <p>Nothing yet. Every lesson ends with a step that adds a piece here.</p> : <ul className="lesson-list">{saved.map((l) => <li key={l.id}><a href={`${l.href}#apply`}><span className="num">{l.id}</span> {artifacts[l.id].title}</a><span className="status">{new Date(artifacts[l.id].updatedAt).toLocaleDateString()}</span></li>)}</ul>}</section>
  </>);
}
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
function PackView({ pack, tab }: { pack: Pack; tab: string }) {
  const [who, setWho] = useState(0); const [flaws, setFlaws] = useState(false);
  if (tab === 'brief') return <div className="dossier prose">{pack.company.map((c) => <div key={c.heading}><h3>{c.heading}</h3><Block s={c.body} /></div>)}</div>;
  if (tab === 'interviews') { const i = pack.interviews[who]; return <div className="stack prose"><p>Five interviews. You will code them in lesson 3.5.</p><div className="row">{pack.interviews.map((x, n) => <button key={x.id} type="button" className="pill" aria-pressed={n === who} onClick={() => setWho(n)}>{x.person}</button>)}</div><p className="hint">{i.about}</p>{i.turns.map((t, n) => t.who === 'Q' ? <p key={n}><em>{t.text}</em></p> : <p key={n}>{t.text}</p>)}</div>; }
  if (tab === 'survey') return <div className="stack"><p className="prose">{pack.survey.intro}</p><ol className="prose">{pack.survey.questions.map((q) => <li key={q.id}>{q.text}{q.options && <span className="hint"> {q.options.join(' / ')}</span>}{flaws && <span className="hint" style={{ display: 'block' }}>{q.flaw ? `Problem: ${q.flaw}` : 'This question works.'}</span>}</li>)}</ol><p><button type="button" className="btn" onClick={() => setFlaws(!flaws)}>{flaws ? 'Hide' : 'Show'} what is wrong with the questions</button> <span className="hint">Find them yourself first. Lesson 3.2 helps.</span></p><div className="scroll" tabIndex={0} role="region" aria-label="Survey answers"><table className="data"><thead><tr><th>#</th>{pack.survey.questions.map((q, n) => <th key={q.id}>Q{n + 1}</th>)}</tr></thead><tbody>{pack.survey.responses.map((r, n) => <tr key={n}><th scope="row" className="num">{n + 1}</th>{pack.survey.questions.map((q) => <td key={q.id}>{r[q.id]}</td>)}</tr>)}</tbody></table></div></div>;
  if (tab === 'tickets') return <ul className="list prose">{pack.tickets.map((t) => <li key={t.id}><h3 style={{ fontSize: '1.125rem' }}>{t.subject}</h3><p className="hint">{t.id}, week {t.week}, {t.channel}</p><p>{t.body}</p></li>)}</ul>;
  if (tab === 'data') { const [a, b] = pack.abTest.rows; const r = abTest(a.converted, a.people, b.converted, b.people); return <div className="stack"><h3>Twelve weeks</h3><div className="scroll" tabIndex={0} role="region" aria-label="Weekly numbers"><table className="data"><thead><tr>{pack.analytics.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{pack.analytics.weeks.map((w, n) => <tr key={n}>{w.map((v, m) => m === 0 ? <th key={m} scope="row">{v}</th> : <td key={m} className="num">{typeof v === 'number' ? v.toLocaleString('en') : v}</td>)}</tr>)}</tbody></table></div><ul>{pack.analytics.notes.map((n) => <li key={n}>{n}</li>)}</ul>
    <h3>A/B test: {pack.abTest.name}</h3><p className="prose">{pack.abTest.hypothesis}</p><div className="scroll" tabIndex={0} role="region" aria-label="A/B test"><table className="data"><thead><tr><th>Group</th><th>People</th><th>{pack.abTest.metric}</th><th>Rate</th><th>{pack.abTest.guardrail}</th><th>Rate</th></tr></thead><tbody>{pack.abTest.rows.map((x) => <tr key={x.group}><th scope="row">{x.group}</th><td className="num">{x.people.toLocaleString('en')}</td><td className="num">{x.converted}</td><td className="num">{pct(x.converted / x.people)}</td><td className="num">{x.guardrail}</td><td className="num">{pct(x.guardrail / x.people)}</td></tr>)}</tbody></table></div><details><summary>Show the test result</summary><p>Difference {(r.diff * 100).toFixed(2)} points, likely between {(r.low * 100).toFixed(2)} and {(r.high * 100).toFixed(2)}, p = {r.p < 0.001 ? 'below 0.001' : r.p.toFixed(3)}. {pack.abTest.notes}</p></details></div>; }
  return <div className="stack"><p className="prose">{pack.screen.about}</p><figure className="flawed" style={{ maxWidth: 460, border: '1px solid var(--line)' }}><figcaption>Flawed on purpose. Fictional screen: {pack.screen.title}</figcaption><div className="mock" data-flawed dangerouslySetInnerHTML={{ __html: pack.screen.html }} /></figure></div>;
}
