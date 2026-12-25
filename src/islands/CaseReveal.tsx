import { useWork } from '../lib/store';
import { Area, Block } from '../practice/ui';

export default function CaseReveal({ k, question, takeaway, caveat }: { k: string; question: string; takeaway: string; caveat?: string }) {
  const [s, set] = useWork<{ text: string; open: boolean }>(k, { text: '', open: false });
  return (
    <div className="stack prose"><Area label={question} value={s.text} rows={3} onChange={(text) => set({ ...s, text })} />
      {!s.open && <><button type="button" className="btn" disabled={s.text.trim().length < 15} onClick={() => set({ ...s, open: true })}>Show the takeaway</button>{s.text.trim().length < 15 && <p className="hint">Write a sentence first. Guessing before reading helps you remember.</p>}</>}
      {s.open && <div className="takeaway" role="status"><h3>Takeaway</h3><Block s={takeaway} />{caveat && <><h4>How strong is this evidence?</h4><Block s={caveat} /></>}</div>}
    </div>
  );
}
