import type { DataOf } from '../lib/schemas';
import { useWork } from '../lib/store';
import { Area, Block, Mat, SelfCheck, Sheet } from './ui';

export default function Write({ k, title, intro, data }: { k: string; title: string; intro: string; data: DataOf<'Write'> }) {
  const [s, set, reset] = useWork<Record<string, string>>(k, {});
  const [, , resetCheck] = useWork(`${k}:check`, null);
  const value = (id: string) => s[id] ?? data.fields.find((f) => f.id === id)?.starter ?? '';
  const attempted = data.fields.every((f) => { const v = (s[f.id] ?? '').trim(); return v.length >= 8 && v !== (f.starter ?? '').trim(); });
  const answer = data.fields.map((f) => `${f.label}\n${value(f.id)}`).join('\n\n');
  return (
    <Mat title={title} intro={intro} onReset={() => { reset(); resetCheck(); }} touched={Object.keys(s).length > 0}>
      <Sheet>
        <Block s={data.task} />
        {data.context && <blockquote className="context"><Block s={data.context} /></blockquote>}
        {data.fields.map((f) => <Area key={f.id} label={f.label} hint={f.hint} rows={f.rows} value={value(f.id)} onChange={(v) => set((old) => ({ ...old, [f.id]: v }))} />)}
      </Sheet>
      <Sheet>
        <SelfCheck k={k} task={`${data.task}${data.context ? `\n\nContext:\n${data.context}` : ''}`} answer={answer} rubric={data.rubric} example={<Block s={data.example} />} exampleWhy={data.exampleWhy} ready={attempted} hint="Fill in every box to open the checklist and a strong example." />
      </Sheet>
    </Mat>
  );
}
