import { useState } from 'react';
import type { LessonMeta } from '../lib/lessons';
import { dayKey, isDue } from '../lib/srs';
import { backupDue, updateSettings, useReady, useStore } from '../lib/store';
import { briefs } from '../data/packs/types';

type Urls = { review: string; project: string; settings: string; path: string; portfolio: string };
const INTRO = [
  { h: 'Learn product design by doing it', p: 'Each lesson starts with a problem from work. You try first, then read why it works, then practice until it needs judgment.', b: 'How it works' },
  { h: 'One project, start to finish', p: 'In the first lesson you choose a fictional product. Every lesson adds a piece. At the end you have a portfolio case study.', b: 'What about my data?' },
  { h: 'Everything stays in this browser', p: 'There is no account. Your answers are saved here and nowhere else, so use the backup in Settings from time to time.', b: 'Open lesson 1.1' },
];
export default function Today({ lessons, total, urls }: { lessons: LessonMeta[]; total: number; urls: Urls }) {
  const ready = useReady();
  const s = useStore((x) => x);
  const [screen, setScreen] = useState(0);
  if (ready && !s.settings.introSeen) {
    const x = INTRO[screen];
    const go = () => { if (screen < 2) return setScreen(screen + 1); updateSettings({ introSeen: true }); location.href = lessons[0].href; };
    return <section className="next" aria-live="polite"><p className="hint">{screen + 1} of 3</p><h1>{x.h}</h1><p>{x.p}</p><div className="row"><button type="button" className="btn primary" onClick={go}>{x.b}</button><button type="button" className="btn" onClick={() => updateSettings({ introSeen: true })}>Skip</button></div></section>;
  }
  const done = lessons.filter((l) => s.completed[l.id]).length;
  const today = dayKey();
  const due = Object.values(s.cards).filter((c) => isDue(c, today)).length;
  const last = lessons.find((l) => l.id === s.last?.lesson && !s.completed[l.id]);
  const next = last ?? lessons.find((l) => !s.completed[l.id]);
  const didToday = s.activity[today] ?? 0, goal = s.settings.dailyGoal;
  const reviewFirst = due >= 5 || (due > 0 && !last) || (!next && due > 0);
  const step = next && last && s.last?.step ? `#${s.last.step}` : '';
  const latest = Object.entries(s.artifacts).sort((a, b) => b[1].updatedAt.localeCompare(a[1].updatedAt))[0];
  return (<>
    <section className="next">
      {reviewFirst ? <><h1>Review {due} card{due === 1 ? '' : 's'}</h1><p>A few minutes now keeps older lessons from fading.</p><div className="row"><a className="btn primary" href={urls.review}>Start review</a>{next && <a href={next.href + step}>Or continue lesson {next.id}</a>}</div></>
        : next ? <><h1>{next.title}</h1><p>{next.summary}</p><p className="hint">Lesson {next.id}, about {next.minutes} minutes</p><div className="row"><a className="btn primary" href={next.href + step}>{last && s.steps[next.id]?.length ? 'Continue lesson' : 'Start lesson'}</a></div></>
        : <><h1>You finished every lesson</h1><p>Read your case study from top to bottom, then show it to someone.</p><div className="row"><a className="btn primary" href={urls.portfolio}>Open your portfolio</a></div></>}
    </section>
    {backupDue(s) && <div className="notice" style={{ marginTop: 'var(--s5)' }}><p><strong>Time for a backup.</strong> Your progress lives only in this browser.</p><p><a href={urls.settings}>Save a backup file</a></p></div>}
    <div className="two" style={{ marginTop: 'var(--s6)' }}>
      <section className="panel"><h2>Progress</h2><div className="track" aria-hidden="true">{Array.from({ length: total }, (_, i) => <i key={i} className={i < done ? 'on' : ''} />)}</div><p><span className="num">{done}</span> of <span className="num">{total}</span> lessons. Today: <span className="num">{didToday}</span> of {goal}{didToday >= goal ? '. Goal reached.' : '.'}</p><p><a href={urls.path}>See the whole path</a></p></section>
      <section className="panel"><h2>Your project</h2>{s.settings.brief ? <><p>{briefs[s.settings.brief].name}. {Object.keys(s.artifacts).length} piece{Object.keys(s.artifacts).length === 1 ? '' : 's'} saved{latest ? `, latest: ${latest[1].title.toLowerCase()}` : ''}.</p>{next && <p>Next piece: {next.project.toLowerCase()}.</p>}</> : <p>You choose a brief at the end of lesson 1.1.</p>}<p><a href={urls.project}>Open the project</a></p></section>
    </div>
  </>);
}
