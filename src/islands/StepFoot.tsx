import { backupDue, finishStep, STEPS, useReady, useStore, type Step } from '../lib/store';
import { STEP_NAMES } from './steps';

export default function StepFoot({ lesson, step, cards, next, settings, home }: { lesson: string; step: Step; cards: number; next: { href: string; title: string } | null; settings: string; home: string }) {
  const ready = useReady();
  const completed = useStore((s) => !!s.completed[lesson]);
  const remind = useStore(backupDue);
  const count = useStore((s) => Object.keys(s.completed).length);
  const following = STEPS[STEPS.indexOf(step) + 1];
  if (following) return <div className="step-foot"><button type="button" className="btn primary" disabled={!ready} onClick={() => { finishStep(lesson, step, cards); location.hash = following; }}>Continue to {STEP_NAMES[following].toLowerCase()}</button></div>;
  if (!completed) return <div className="step-foot"><button type="button" className="btn primary" disabled={!ready} onClick={() => finishStep(lesson, step, cards)}>Finish this lesson</button><span className="hint">Adds {cards} cards to your review.</span></div>;
  return (
    <div className="step-foot stack" role="status" style={{ display: 'block' }}>
      <h3>Lesson complete</h3><p>{cards} review cards are scheduled, starting tomorrow.</p>
      {remind && <div className="notice"><p><strong>Back up your progress.</strong> You have finished {count} lessons. Clearing browser data would erase them.</p><p><a href={settings}>Save a backup file</a></p></div>}
      <div className="row">{next ? <a className="btn primary" href={next.href}>Next: {next.title}</a> : <a className="btn primary" href={home}>Back to today</a>}</div>
    </div>
  );
}
