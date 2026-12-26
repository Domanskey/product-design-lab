import { useRef, useState } from 'react';
import { emptyState, getState, markBackup, parseBackup, serializeBackup, setState, updateSettings, useReady, useStore, type State } from '../lib/store';
import { dayKey } from '../lib/srs';

export default function Settings() {
  const s = useStore((x) => x);
  const ready = useReady();
  const [pending, setPending] = useState<State | null>(null);
  const [message, setMessage] = useState<{ bad: boolean; text: string } | null>(null);
  const [erase, setErase] = useState(false);
  const file = useRef<HTMLInputElement>(null);
  const theme = (t: State['settings']['theme']) => { updateSettings({ theme: t }); (window as any).pdlTheme = t; window.dispatchEvent(new Event('pdl-theme')); };
  const backup = () => {
    markBackup();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([serializeBackup(getState())], { type: 'application/json' }));
    a.download = `product-design-lab-${dayKey()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setMessage({ bad: false, text: 'Backup saved to your downloads.' });
  };
  const choose = async (f?: File) => {
    if (!f) return; setPending(null);
    const r = parseBackup(await f.text());
    if (r.ok) { setPending(r.state); setMessage(null); } else setMessage({ bad: true, text: r.error });
    if (file.current) file.current.value = '';
  };
  const count = (x: State) => `${Object.keys(x.completed).length} lessons, ${Object.keys(x.artifacts).length} project pieces, ${Object.keys(x.cards).length} review cards`;
  if (!ready) return <p>Loading your settings…</p>;
  return (<>
    <section className="set"><h2>Theme</h2><fieldset><legend className="sr">Theme</legend>{(['system', 'light', 'dark'] as const).map((t) => <label key={t} className="pill"><input type="radio" name="theme" checked={s.settings.theme === t} onChange={() => theme(t)} />{{ system: 'Match my device', light: 'Light', dark: 'Dark' }[t]}</label>)}</fieldset></section>
    <section className="set"><h2>Daily goal</h2><fieldset><legend className="hint">Lessons per study day</legend>{[1, 2, 3].map((n) => <label key={n} className="pill"><input type="radio" name="goal" checked={s.settings.dailyGoal === n} onChange={() => updateSettings({ dailyGoal: n })} />{n}</label>)}</fieldset></section>
    <section className="set"><h2>Backup and restore</h2>
      <p>Your progress and answers stay in this browser. They are not sent anywhere and are not in the public repository. Clearing browser data erases them, so save a file now and then.</p>
      <p className="hint">Here now: {count(s)}. Last backup: {s.backup.at ? new Date(s.backup.at).toLocaleDateString() : 'never'}.</p>
      <div className="row"><button type="button" className="btn primary" onClick={backup}>Save a backup</button><button type="button" className="btn" onClick={() => file.current?.click()}>Restore from a file</button><input ref={file} type="file" accept="application/json,.json" hidden aria-label="Backup file" onChange={(e) => choose(e.target.files?.[0])} /></div>
      {pending && <div className="notice" role="alertdialog" aria-label="Confirm restore"><p><strong>Replace what is here?</strong></p><p>The file has {count(pending)}. This browser has {count(s)}, which will be overwritten.</p><div className="row"><button type="button" className="btn" autoFocus onClick={() => { setState(pending); (window as any).pdlTheme = pending.settings.theme; window.dispatchEvent(new Event('pdl-theme')); setPending(null); setMessage({ bad: false, text: 'Backup restored.' }); }}>Replace my progress</button><button type="button" className="btn" onClick={() => setPending(null)}>Keep what is here</button></div></div>}
      <div role="status">{message && <p className={`notice ${message.bad ? 'bad' : ''}`}>{message.text}</p>}</div>
    </section>
    <section className="set"><h2>Erase everything</h2>{!erase ? <button type="button" className="btn" onClick={() => setErase(true)}>Erase my progress</button> : <div className="notice bad"><p>This removes all lessons, answers and project work from this browser. It cannot be undone without a backup file.</p><div className="row"><button type="button" className="btn" onClick={() => { setState(emptyState()); setErase(false); setMessage({ bad: false, text: 'Everything was erased.' }); }}>Erase it all</button><button type="button" className="btn" autoFocus onClick={() => setErase(false)}>Keep my progress</button></div></div>}</section>
  </>);
}
