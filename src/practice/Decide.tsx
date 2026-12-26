import { useEffect, useRef } from 'react';
import type { DataOf } from '../lib/schemas';
import { useWork } from '../lib/store';
import { Block, Debrief, Feedback, Mat, Sheet, T } from './ui';

type P = { k: string; title: string; intro: string; data: DataOf<'Decide'> };
type S = { path: { scene: string; choice: number }[]; at: string | null };

export default function Decide({ k, title, intro, data }: P) {
  const first = data.scenes[0].id;
  const [s, set, reset] = useWork<S>(k, { path: [], at: first });
  const scene = data.scenes.find((x) => x.id === s.at);
  const end = data.ends.find((x) => x.id === s.at);
  const taken = s.path.map((p) => ({ scene: data.scenes.find((x) => x.id === p.scene)!, choice: p.choice })).filter((x) => x.scene);
  const chosenHere = scene && s.path.at(-1)?.scene === scene.id ? s.path.at(-1)!.choice : null;
  const past = chosenHere === null ? taken : taken.slice(0, -1);
  const finished = s.at === null || !!end;
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => { if (moved.current) heading.current?.focus(); }, [s.at]);

  const meters = data.meters.map((m) => ({ ...m, value: Math.max(0, Math.min(m.max, taken.reduce((v, t) => v + (t.scene.choices[t.choice]?.effects[m.id] ?? 0), m.start))) }));
  const choose = (i: number) => set({ ...s, path: [...s.path, { scene: scene!.id, choice: i }] });
  const go = () => {
    moved.current = true;
    const next = scene!.choices[chosenHere!].next;
    // Without an explicit jump, continue with the next scene in the list, or finish.
    const at = next ?? (data.ends.length ? null : data.scenes[data.scenes.indexOf(scene!) + 1]?.id ?? null);
    set({ ...s, at });
  };
  const counts = { strong: 0, partial: 0, weak: 0 };
  taken.forEach((t) => counts[t.scene.choices[t.choice].verdict]++);

  return (
    <Mat title={title} intro={intro} onReset={reset} touched={s.path.length > 0}>
      {meters.length > 0 && <Sheet className="meters">{meters.map((m) => <div key={m.id}><span>{m.label}</span>{m.max <= 5 ? <span className="meter" aria-hidden="true">{Array.from({ length: m.max }, (_, n) => <i key={n} className={n < m.value ? 'on' : ''} />)}</span> : <span className="meter-bar" aria-hidden="true"><i style={{ width: `${(m.value / m.max) * 100}%` }} /></span>}<span className="num">{m.value}<span className="sr"> out of {m.max}</span></span></div>)}</Sheet>}
      {past.length > 0 && <details className="sheet past"><summary>Your decisions so far ({past.length})</summary><ol>{past.map((t, i) => <li key={i}><T s={t.scene.choices[t.choice].text} /> <em>{t.scene.choices[t.choice].verdict}</em></li>)}</ol></details>}
      {scene && (
        <Sheet>
          <h4 ref={heading} tabIndex={-1} className="scene-no">{data.scenes.length > 1 ? `Decision ${past.length + 1}` : 'Your decision'}</h4>
          <Block s={scene.text} />
          <p className="ask"><T s={scene.ask} /></p>
          <div className="choices">
            {scene.choices.map((c, i) => (
              <button key={i} type="button" className={`choice ${chosenHere === i ? 'chosen' : ''}`} aria-pressed={chosenHere === i} disabled={chosenHere !== null && chosenHere !== i} onClick={() => chosenHere === null && choose(i)}><T s={c.text} /></button>
            ))}
          </div>
          <div aria-live="polite">
            {chosenHere !== null && <><Feedback verdict={scene.choices[chosenHere].verdict}><Block s={scene.choices[chosenHere].feedback} /></Feedback></>}
          </div>
          {chosenHere !== null && <div className="row">
            <button type="button" className="btn primary" onClick={go}>Continue</button>
            <button type="button" className="btn" onClick={() => set({ ...s, path: s.path.slice(0, -1) })}>Take it back</button>
          </div>}
        </Sheet>
      )}
      {end && <Sheet><h4 ref={heading} tabIndex={-1}>{end.title}</h4><Block s={end.text} /></Sheet>}
      {finished && <>
        {taken.length > 1 && <Sheet className="tally"><p>{counts.strong} strong, {counts.partial} partly right, {counts.weak} weak.{counts.strong < taken.length && ' Start over and try the other road. The feedback on the weaker options is where most of the learning is.'}</p></Sheet>}
        <Debrief s={data.debrief} />
      </>}
    </Mat>
  );
}
