import { useState } from 'react';
import { addDays, answerCard, dayKey, INTERVALS, isDue, newCard } from '../lib/srs';
import { gradeCard, useReady, useStore } from '../lib/store';
import { Block, T } from '../practice/ui';

export interface Card { id: string; q: string; a: string; lesson: string; href: string }
export default function Review({ cards, path }: { cards: Card[]; path: string }) {
  const ready = useReady();
  const state = useStore((s) => s.cards);
  const today = dayKey();
  const [session, setSession] = useState<string[] | null>(null);
  const [at, setAt] = useState(0);
  const [open, setOpen] = useState(false);
  const [score, setScore] = useState({ pass: 0, miss: 0 });
  if (!ready) return <p>Loading your cards…</p>;
  const mine = cards.filter((c) => state[c.id]);
  const due = mine.filter((c) => isDue(state[c.id], today)).sort((a, b) => state[a.id].due.localeCompare(state[b.id].due));
  const start = (list: Card[]) => { setSession(list.map((c) => c.id)); setAt(0); setOpen(false); setScore({ pass: 0, miss: 0 }); };
  const soon = [1, 3, 7].map((n) => [n, mine.filter((c) => state[c.id].due > today && state[c.id].due <= addDays(today, n)).length] as const);

  if (session && at < session.length) {
    const c = cards.find((x) => x.id === session[at])!;
    const scheduled = isDue(state[c.id] ?? newCard(today), today);
    const next = (pass: boolean) => INTERVALS[answerCard(state[c.id] ?? newCard(today), pass, today).level];
    const grade = (pass: boolean) => { if (scheduled) gradeCard(c.id, pass); setScore((s) => (pass ? { ...s, pass: s.pass + 1 } : { ...s, miss: s.miss + 1 })); setOpen(false); setAt(at + 1); };
    const days = (n: number) => `${n} day${n > 1 ? 's' : ''}`;
    return (
      <section className="flash" aria-live="polite"><p className="hint">Card {at + 1} of {session.length}</p><p className="q"><T s={c.q} /></p>
        {!open ? <><p className="hint">Say your answer out loud or in your head first.</p><button type="button" className="btn primary" autoFocus onClick={() => setOpen(true)}>Show the answer</button></>
          : <><Block s={c.a} /><p className="hint">From <a href={c.href}>{c.lesson}</a></p><div className="row"><button type="button" className="btn primary" autoFocus onClick={() => grade(true)}>I had it{scheduled ? `, again in ${days(next(true))}` : ''}</button><button type="button" className="btn" onClick={() => grade(false)}>I missed it{scheduled ? ', again tomorrow' : ''}</button></div></>}
      </section>);
  }
  return (
    <div className="stack">
      {session && <section className="flash" role="status"><h2>Review finished</h2><p>{score.pass} remembered, {score.miss} missed.{score.miss > 0 && ' Missed cards come back tomorrow. That is how the method works.'}</p></section>}
      {mine.length === 0 ? <section className="flash"><h2>No cards yet</h2><p>Every finished lesson adds three to five cards. They return after 1, 3, 7, 16, 35 and 90 days.</p><a className="btn primary" href={path}>Choose a lesson</a></section>
        : <section className="flash"><h2>{due.length ? `${due.length} card${due.length > 1 ? 's' : ''} due` : 'Nothing is due today'}</h2><p>{mine.length} card{mine.length > 1 ? 's' : ''} in your collection. {soon.map(([n, c]) => `${c} due within ${n} day${n > 1 ? 's' : ''}`).join(', ')}.</p>
          <div className="row">{due.length > 0 && <button type="button" className="btn primary" onClick={() => start(due)}>Start review</button>}<button type="button" className="btn" onClick={() => start([...mine].sort(() => Math.random() - 0.5).slice(0, 10))}>Practice {Math.min(10, mine.length)} random cards</button></div><p className="hint">Practicing cards before they are due does not change their schedule.</p></section>}
    </div>);
}
