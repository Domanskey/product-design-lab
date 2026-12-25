import type { Chart } from '../lib/schemas';
import { funnel } from '../lib/calc';
import { T } from './ui';

const fmt = (n: number) => n.toLocaleString('en', { maximumFractionDigits: 1 });
const pct = (n: number) => `${(n * 100).toFixed(n < 0.1 ? 1 : 0)}%`;
export function ChartView({ c }: { c: Chart }) {
  return <figure className="chart"><figcaption>{c.title} <span className="hint">Fictional practice data</span></figcaption>{body(c)}</figure>;
}
function body(c: Chart) {
  if (c.type === 'bar') {
    const max = Math.max(...c.bars.map((b) => b.value));
    return <table className="bars"><tbody>{c.bars.map((b) => <tr key={b.label}><th scope="row">{b.label}{b.note && <T className="hint" s={b.note} />}</th><td><i style={{ width: `${(b.value / max) * 100}%` }} aria-hidden="true" /></td><td className="num">{fmt(b.value)}{c.unit}</td></tr>)}</tbody></table>;
  }
  if (c.type === 'funnel') {
    const f = funnel(c.stages.map((s) => s.value));
    return <div className="scroll" tabIndex={0} role="region" aria-label={c.title}><table className="bars"><thead><tr><th>Stage</th><th><span className="sr">Bar</span></th><th>People</th><th>From the step before</th></tr></thead><tbody>{c.stages.map((s, i) => <tr key={s.label}><th scope="row">{s.label}</th><td><i style={{ width: `${f[i].total * 100}%` }} aria-hidden="true" /></td><td className="num">{fmt(s.value)}</td><td className="num">{i ? pct(f[i].step) : ''}</td></tr>)}</tbody></table></div>;
  }
  if (c.type === 'table') {
    const nums = c.rows.flat().filter((x): x is number => typeof x === 'number');
    const max = Math.max(...nums), min = Math.min(...nums);
    return <div className="scroll" tabIndex={0} role="region" aria-label={c.title}><table className="data"><thead><tr>{c.head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{c.rows.map((r, i) => <tr key={i}>{r.map((v, j) => (j === 0 ? <th key={j} scope="row">{v}</th> : <td key={j} className="num" style={c.shade && typeof v === 'number' ? { background: `color-mix(in srgb, var(--heat) ${Math.round(((v - min) / (max - min || 1)) * 45)}%, transparent)` } : undefined}>{typeof v === 'number' ? fmt(v) : v}</td>))}</tr>)}</tbody></table></div>;
  }
  if (c.type === 'line') {
    const all = c.series.flatMap((s) => s.values), max = Math.max(...all) * 1.08, W = 600, H = 220;
    const x = (i: number) => 44 + (i / (c.labels.length - 1)) * (W - 60), y = (v: number) => H - 28 - (v / max) * (H - 46);
    return <><svg viewBox={`0 0 ${W} ${H}`} className="line" role="img" aria-label={`${c.title}. The same numbers are in the table below.`}>
      {[0, 0.5, 1].map((g) => <g key={g}><line x1="44" x2={W - 16} y1={y(max * g * 0.92)} y2={y(max * g * 0.92)} className="g-line" /><text x="38" y={y(max * g * 0.92) + 4} textAnchor="end">{fmt(max * g * 0.92)}</text></g>)}
      {c.labels.map((l, i) => (i % Math.ceil(c.labels.length / 7) === 0 ? <text key={l} x={x(i)} y={H - 8} textAnchor="middle">{l}</text> : null))}
      {c.series.map((s, n) => <polyline key={s.name} className={`s${n}`} points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />)}
    </svg><p className="legend">{c.series.map((s, n) => <span key={s.name}><i className={`s${n}`} aria-hidden="true" />{s.name}</span>)}</p>
      <details><summary>Show the numbers</summary><div className="scroll" tabIndex={0} role="region" aria-label="Numbers"><table className="data"><thead><tr><th></th>{c.series.map((s) => <th key={s.name}>{s.name}</th>)}</tr></thead><tbody>{c.labels.map((l, i) => <tr key={l}><th scope="row">{l}</th>{c.series.map((s) => <td key={s.name} className="num">{fmt(s.values[i])}{c.unit}</td>)}</tr>)}</tbody></table></div></details></>;
  }
  if (c.type === 'heatmap') return <><div className="heat" data-flawed><div className="mock" dangerouslySetInnerHTML={{ __html: c.screen }} />{c.points.map((p, i) => <span key={i} className="blob" style={{ left: `${p.x}%`, top: `${p.y}%`, opacity: 0.35 + p.heat * 0.55, width: `${24 + p.heat * 36}px`, height: `${24 + p.heat * 36}px` }}>{i + 1}</span>)}</div><ol className="heat-key">{c.points.map((p, i) => <li key={i}>{p.label} <span className="num">{Math.round(p.heat * 100)}% of taps on the hottest spot</span></li>)}</ol></>;
  return <ol className="log">{c.entries.map((e, i) => <li key={i}><span className="num">{e.time}</span> <T s={e.text} /></li>)}</ol>;
}
