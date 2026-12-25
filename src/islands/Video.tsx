import { useState } from 'react';
import type { Lesson } from '../lib/schemas';
import { setState, useStore, useWork } from '../lib/store';
import { Area, T } from '../practice/ui';

export function DoneToggle({ id, label = 'Done' }: { id: string; label?: string }) {
  const done = useStore((s) => !!s.library[id]);
  return <label className="pill"><input type="checkbox" checked={done} onChange={() => setState((s) => ({ ...s, library: { ...s.library, [id]: !done } }))} />{label}</label>;
}
export default function Video({ v, level = 4 }: { v: Lesson['videos'][number]; level?: 3 | 4 }) {
  const [play, setPlay] = useState(false);
  const [note, setNote] = useWork<{ text: string }>(`video:${v.id}`, { text: '' });
  const url = `https://www.youtube.com/watch?v=${v.id}`;
  const H = `h${level}` as 'h3' | 'h4';
  return (
    <article className="video">
      {play
        ? <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1`} title={v.title} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        : !v.linkOnly && <button type="button" className="video-face" onClick={() => setPlay(true)}><svg viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" rx="3" fill="#f4d03f" /><path d="M16 12v20l17-10z" fill="#1b1a08" /></svg><span className="sr">Play video: </span><b>{v.title}</b><span>{v.channel}, {v.minutes} min</span></button>}
      <div className="video-text">
        {v.linkOnly && <><H>{v.title}</H><p className="hint">{v.channel}, {v.minutes} min. The owner does not allow embedding.</p></>}
        <T as="p" s={v.why} />
        <Area label="Answer while you watch" hint={v.watchFor} rows={2} value={note.text} onChange={(text) => setNote({ text })} />
        <div className="row"><a href={url}>Open on YouTube<span className="sr">: {v.title}</span></a><DoneToggle id={`v:${v.id}`} label="Watched" /></div>
        <p className="hint">Playing loads the video from YouTube.</p>
      </div>
    </article>
  );
}
