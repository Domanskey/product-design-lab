import { useEffect, useState } from 'react';
import type { DataOf } from '../lib/schemas';
import { useStore, useWork } from '../lib/store';
import { loadPack, type Pack } from '../data/packs/types';
import { Area, Block, Feedback, Mat, SelfCheck, Sheet, T, uid } from './ui';

type S = { tags: string[]; quotes: Record<string, string[]>; themes: { id: string; name: string; tags: string[]; insight: string }[]; done: boolean };

export default function CodeTranscript({ k, title, intro, data }: { k: string; title: string; intro: string; data: DataOf<'CodeTranscript'> }) {
  const brief = useStore((s) => s.settings.brief) ?? 'leftovers';
  const key = `${k}:${brief}`;
  const [pack, setPack] = useState<Pack | null>(null);
  const [failed, setFailed] = useState(false);
  const [s, set, reset] = useWork<S>(key, { tags: data.starterTags, quotes: {}, themes: [], done: false });
  const [, , resetCheck] = useWork(`${key}:check`, null);
  const [who, setWho] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [tag, setTag] = useState('');
  useEffect(() => { setPack(null); loadPack(brief).then(setPack, () => setFailed(true)); }, [brief]);

  const quoteText = (ref: string) => { const [i, n] = ref.split('/'); return { text: pack!.interviews.find((x) => x.id === i)?.turns[+n]?.text ?? '', person: pack!.interviews.find((x) => x.id === i)?.person ?? '' }; };
  const flip = (ref: string, t: string) => set((o) => { const has = o.quotes[ref] ?? []; const next = has.includes(t) ? has.filter((x) => x !== t) : [...has, t]; const quotes = { ...o.quotes }; if (next.length) quotes[ref] = next; else delete quotes[ref]; return { ...o, quotes }; });
  const refs = Object.keys(s.quotes);
  const people = new Set(refs.map((r) => r.split('/')[0]));
  const enough = refs.length >= data.minQuotes && people.size >= 3;
  const ready = enough && s.themes.length >= 2 && s.themes.every((t) => t.tags.length && t.insight.trim().length > 15);
  const answer = s.themes.map((t) => `Theme: ${t.name}\nInsight: ${t.insight}\nQuotes:\n${refs.filter((r) => s.quotes[r].some((x) => t.tags.includes(x))).map((r) => (pack ? `- ${quoteText(r).person}: "${quoteText(r).text}"` : '')).join('\n')}`).join('\n\n');

  return (
    <Mat title={title} intro={intro} onReset={() => { reset(); resetCheck(); setSel(null); }} touched={refs.length > 0 || s.themes.length > 0}>
      <Sheet><Block s={data.task} /><p className="hint">Interviews from your brief. Fictional practice data.</p></Sheet>
      {failed && <Sheet><p>The interviews could not be loaded. Reload the page to try again.</p></Sheet>}
      {!pack && !failed && <Sheet><p>Loading interviews…</p></Sheet>}
      {pack && <>
        <Sheet>
          <div className="tabs" role="group" aria-label="Interviews">{pack.interviews.map((x, i) => <button key={x.id} type="button" className="tab" aria-pressed={i === who} onClick={() => { setWho(i); setSel(null); }}>{x.person} <span className="num">{refs.filter((r) => r.startsWith(`${x.id}/`)).length}</span></button>)}</div>
          <p className="hint">{pack.interviews[who].about}</p>
          <div className="transcript">
            {pack.interviews[who].turns.map((t, n) => {
              const ref = `${pack.interviews[who].id}/${n}`;
              if (t.who === 'Q') return <p key={n} className="q">{t.text}</p>;
              return <div key={n} className={`a ${s.quotes[ref] ? 'coded' : ''}`}>
                <button type="button" aria-expanded={sel === ref} onClick={() => setSel(sel === ref ? null : ref)}>{t.text}</button>
                {s.quotes[ref] && <p className="tagline">{s.quotes[ref].join(', ')}</p>}
                {sel === ref && <div className="tagger"><span>Tag this:</span>{s.tags.map((x) => <button key={x} type="button" className="pill" aria-pressed={!!s.quotes[ref]?.includes(x)} onClick={() => flip(ref, x)}>{x}</button>)}
                  <form onSubmit={(e) => { e.preventDefault(); const v = tag.trim().toLowerCase(); if (!v) return; set((o) => ({ ...o, tags: o.tags.includes(v) ? o.tags : [...o.tags, v] })); if (!s.quotes[ref]?.includes(v)) flip(ref, v); setTag(''); }}><label className="inline">New tag <input value={tag} maxLength={30} onChange={(e) => setTag(e.target.value)} /></label><button className="btn small">Add tag</button></form></div>}
              </div>;
            })}
          </div>
        </Sheet>
        <Sheet>
          <h4>Themes</h4>
          <p className="hint">{enough ? 'Group tags that point to the same problem. Then write what you learned as a full sentence.' : `Tag at least ${data.minQuotes} quotes from 3 or more people first. So far: ${refs.length} from ${people.size}.`}</p>
          {s.themes.map((t) => {
            const patch = (p: Partial<typeof t>) => set((o) => ({ ...o, themes: o.themes.map((x) => (x.id === t.id ? { ...x, ...p } : x)) }));
            const from = refs.filter((r) => s.quotes[r].some((x) => t.tags.includes(x)));
            return <div key={t.id} className="theme">
              <label className="field"><span>Theme name</span><input value={t.name} onChange={(e) => patch({ name: e.target.value })} /></label>
              <fieldset><legend className="hint">Tags in this theme</legend>{s.tags.filter((x) => refs.some((r) => s.quotes[r].includes(x))).map((x) => <label key={x} className="pill"><input type="checkbox" checked={t.tags.includes(x)} onChange={() => patch({ tags: t.tags.includes(x) ? t.tags.filter((y) => y !== x) : [...t.tags, x] })} />{x}</label>)}</fieldset>
              <p className="hint">{from.length} quotes from {new Set(from.map((r) => r.split('/')[0])).size} people</p>
              <Area label="Insight" hint="Who does what, why, and what it causes" value={t.insight} rows={2} onChange={(v) => patch({ insight: v })} />
              <button type="button" className="btn small" onClick={() => set((o) => ({ ...o, themes: o.themes.filter((x) => x.id !== t.id) }))}>Remove theme</button>
            </div>;
          })}
          <button type="button" className="btn" disabled={!enough} onClick={() => set((o) => ({ ...o, themes: [...o.themes, { id: uid(), name: `Theme ${o.themes.length + 1}`, tags: [], insight: '' }] }))}>Add a theme</button>
        </Sheet>
        <Sheet><SelfCheck k={key} task={`${data.task}\n\nSource: five fictional interviews for the ${pack.name} brief.`} answer={answer} rubric={data.rubric} ready={ready} hint="Write at least two themes, each with tags and an insight, to compare with a researcher."
          example={<>
            {pack.expert.themes.map((t) => <div key={t.name}><h4>{t.name}</h4><T as="p" s={t.insight} /><ul>{t.quotes.map((q) => { const ref = `${q.interview}/${q.turn}`; const x = quoteText(ref); return <li key={ref}><b>{x.person}</b>: {x.text} {s.quotes[ref] && <em>You tagged this one.</em>}</li>; })}</ul></div>)}
            <Feedback verdict="partial" word="Handle with care"><p><strong>{pack.interviews.find((i) => i.id === pack.expert.misleading.interview)!.person}</strong></p><T as="p" s={pack.expert.misleading.why} /></Feedback>
          </>} exampleWhy={data.debrief} /></Sheet>
      </>}
    </Mat>
  );
}
