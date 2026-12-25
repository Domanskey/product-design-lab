import { updateSettings, useStore, type BriefId } from '../lib/store';
import { briefs } from '../data/packs/types';

export default function BriefPicker({ onPick }: { onPick?: () => void }) {
  const brief = useStore((s) => s.settings.brief);
  return (
    <fieldset className="briefs"><legend className="sr">Choose your project brief</legend>
      {(Object.keys(briefs) as BriefId[]).map((id) => <label key={id} className="brief"><input type="radio" name="brief" checked={brief === id} onChange={() => { updateSettings({ brief: id }); onPick?.(); }} /><span><b>{briefs[id].name}.</b> {briefs[id].line} <span className="hint" style={{ display: 'block' }}>{briefs[id].good}</span></span></label>)}
    </fieldset>
  );
}
