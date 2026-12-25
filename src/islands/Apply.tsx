import type { Lesson } from '../lib/schemas';
import { saveArtifact, useStore, useWork } from '../lib/store';
import { briefs } from '../data/packs/types';
import { Area, Block, Mat, SelfCheck, Sheet } from '../practice/ui';
import BriefPicker from './BriefPicker';

export default function Apply({ lesson, step, field, before, projectHref }: { lesson: string; step: Lesson['projectStep']; field: Lesson['fieldTask']; before: { id: string; title: string; href: string }[]; projectHref: string }) {
  const brief = useStore((s) => s.settings.brief);
  const saved = useStore((s) => s.artifacts[lesson]);
  const artifacts = useStore((s) => s.artifacts);
  const k = `${lesson}:apply`;
  const [s, set, reset] = useWork<Record<string, string>>(k, {});
  const [f, setF] = useWork<{ text: string }>(`${lesson}:field`, { text: '' });
  const ready = step.fields.every((x) => (s[x.id] ?? '').trim().length > 5);
  const answer = step.fields.map((x) => `${x.label}\n${s[x.id] ?? ''}`).join('\n\n');
  const fields = step.fields.map((x) => ({ label: x.label, value: s[x.id] ?? '' }));
  const changed = !saved || JSON.stringify(saved.fields) !== JSON.stringify(fields);
  return (<>
    <Mat title={`Your project: ${step.artifact.title}`} intro={brief ? `You are working on ${briefs[brief].name}. This adds to your portfolio.` : 'Choose a brief first. You keep it to the end of the course.'} onReset={reset} touched={Object.keys(s).length > 0}>
      {!brief && <Sheet><h4>Choose your brief</h4><BriefPicker /></Sheet>}
      <Sheet>
        <Block s={step.prompt} /><p className="hint"><a href={projectHref}>Open the brief and practice pack</a></p>
        {before.filter((b) => artifacts[b.id]).map((b) => <details key={b.id}><summary>From earlier: {b.title}</summary><dl className="structure">{artifacts[b.id].fields.map((x) => <div key={x.label}><dt>{x.label}</dt><dd style={{ whiteSpace: 'pre-wrap' }}>{x.value}</dd></div>)}</dl></details>)}
        {before.some((b) => !artifacts[b.id]) && <p className="hint">Builds on: {before.filter((b) => !artifacts[b.id]).map((b, i) => <span key={b.id}>{i ? ', ' : ''}<a href={b.href}>{b.title}</a></span>)}. You have not saved {before.filter((b) => !artifacts[b.id]).length > 1 ? 'these' : 'this'} yet, but you can still go on.</p>}
        {step.fields.map((x) => <Area key={x.id} label={x.label} hint={x.hint} rows={x.rows} value={s[x.id] ?? ''} onChange={(v) => set((o) => ({ ...o, [x.id]: v }))} />)}
        <div className="row"><button type="button" className="btn primary" disabled={!ready || !changed} onClick={() => saveArtifact(lesson, { title: step.artifact.title, type: step.artifact.type, fields })}>{saved ? (changed ? 'Save changes to project' : 'Saved to project') : 'Save to project'}</button>{!ready && <span className="hint">Fill in every box to save.</span>}</div>
        <span className="sr" role="status">{saved && !changed ? 'Saved to project' : ''}</span>
      </Sheet>
      <Sheet><SelfCheck k={k} task={step.prompt} answer={answer} rubric={step.rubric} example={<Block s={step.example} />} exampleWhy={step.exampleWhy} ready={ready} hint="Fill in every box to open the checklist and an example." /></Sheet>
    </Mat>
    <div className="panel prose" style={{ marginTop: 'var(--s6)' }}><h3>Optional field task <span className="hint">{field.minutes} min, on an app you really use</span></h3><Block s={field.prompt} /><Area label="What did you find?" value={f.text} onChange={(text) => setF({ text })} /></div>
  </>);
}
