import { useEffect, useRef } from 'react';
import { STEPS, useStore, visitStep } from '../lib/store';
import { STEP_NAMES, useStep } from './steps';

const TIME = ['2 min', '3 to 5 min', '8 to 12 min', '5 min', '10 to 15 min', '5 to 10 min'];
export default function Ruler({ lesson }: { lesson: string }) {
  const step = useStep();
  const done = useStore((s) => s.steps[lesson]) ?? [];
  const first = useRef(true);
  useEffect(() => {
    document.querySelectorAll<HTMLElement>('section[data-step]').forEach((el) => { el.hidden = el.dataset.step !== step; });
    visitStep(lesson, step);
    if (first.current) { first.current = false; return; }
    document.querySelector('.ruler')?.scrollIntoView({ block: 'start' });
    document.getElementById(`${step}-title`)?.focus({ preventScroll: true });
  }, [step, lesson]);
  return (
    <nav className="ruler" aria-label="Lesson steps"><ol>
      {STEPS.map((s, i) => <li key={s} className={done.includes(s) ? 'done' : ''}><a href={`#${s}`} aria-current={s === step ? 'step' : undefined}>{STEP_NAMES[s]}{done.includes(s) && <span className="sr"> (done)</span>}<span className="hint">{TIME[i]}</span></a></li>)}
    </ol></nav>
  );
}
