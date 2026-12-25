import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { BLOCKS, MENU_PAGES, buttonStyle, menuGroupLabels, resolveToken, TOKEN_ROLES, type Values, type Variant } from './checks';

/** Previews are pictures of a screen. Only Motion and the save button have a real control, outside the mock. */
const Btn = ({ s, size, children }: { s: string; size: number; children: string }) => { const b = buttonStyle(s); return <span className="p-btn" style={{ background: b.bg, color: b.fg, fontSize: size, borderColor: s === 'outline' ? b.fg : 'transparent', textDecoration: s === 'link' ? 'underline' : 'none', paddingInline: s === 'link' ? 4 : undefined }}>{children}</span>; };

function Hierarchy({ v }: { v: Values }) {
  const l = { fontSize: +v.labels };
  return <div className="p-card"><div style={{ fontSize: +v.title, fontWeight: 700 }}>Confirm payment</div><div style={l}>To: Studio Nord, invoice 2041</div><div style={l}>Total</div><div style={{ fontSize: +v.total, fontWeight: 700 }}>€1,240.00</div><div className="p-row"><Btn s={String(v.cancel)} size={14}>Cancel payment</Btn><Btn s={String(v.draft)} size={14}>Save draft</Btn><Btn s={String(v.pay)} size={+v.btn}>Pay €1,240.00</Btn></div></div>;
}
function Spacing({ v }: { v: Values }) {
  const F = ({ t }: { t: string }) => <div style={{ marginBottom: +v.field, flex: 1 }}><div style={{ marginBottom: +v.label, fontSize: 14 }}>{t}</div><div className="p-input" /></div>;
  return <div className="p-card" style={{ padding: +v.pad }}><strong>Your details</strong><F t="Full name" /><F t="Email" /><div style={{ marginTop: Math.max(0, +v.section - +v.field), marginLeft: +v.left }}><strong>Address</strong><F t="Street" /><div style={{ display: 'flex', gap: +v.gutter }}><F t="Postcode" /><F t="City" /></div></div><div style={{ textAlign: v.align as 'left' }}><Btn s="solid" size={15}>Save details</Btn></div></div>;
}
function Type({ v }: { v: Values }) {
  const head = 'How to store fresh herbs so they last';
  const h = v.case === 'upper' ? head.toUpperCase() : v.case === 'title' ? head.replace(/\b[a-z]/g, (c) => c.toUpperCase()) : head;
  const p: CSSProperties = { fontSize: +v.body, lineHeight: +v.lh, marginBottom: +v.para, fontWeight: +v.weight };
  return <div className="scroll" tabIndex={0} role="region" aria-label="Preview, scrolls sideways"><div style={{ width: +v.width + 32, padding: 16 }}><div style={{ fontSize: +v.body * (+v.ratio) ** 2, lineHeight: +v.hlh, fontWeight: 700, marginBottom: 8 }}>{h}</div><p style={p}>Soft herbs such as parsley and coriander behave like cut flowers. Trim the stems, stand them in a glass with a little water, and cover the leaves loosely. Kept in the fridge door, they stay fresh for a week or longer.</p><p style={p}>Basil is the exception. Cold turns its leaves black, so leave it on the counter. Hard herbs like rosemary and thyme want to be wrapped in a damp cloth instead.</p></div></div>;
}
function Palette({ v }: { v: Values }) {
  return <div className="p-two">{(['l', 'd'] as const).map((p) => <div key={p} className="p-card" style={{ background: String(v[`${p}bg`]), color: String(v[`${p}text`]) }}><strong>Use by tomorrow</strong><div style={{ color: String(v[`${p}muted`]), fontSize: 14 }}>Added by Kim on Sunday</div><div className="p-input" style={{ borderColor: String(v[`${p}line`]), background: 'transparent' }} /><span className="p-btn" style={{ background: String(v[`${p}btn`]), color: String(v[`${p}btntext`]) }}>Plan a meal</span></div>)}</div>;
}
function Menu({ v }: { v: Values }) {
  const pages = Object.keys(MENU_PAGES);
  const group = (g: string) => { const inside = pages.filter((p) => v[p] === g); return inside.length > 0 && <div className="p-menu-group"><b>{menuGroupLabels[String(v[g])]} ▾</b>{inside.map((p) => <span key={p}>{MENU_PAGES[p]}</span>)}</div>; };
  return <div className="p-card">{v.shown === 'hidden' && <div className="p-btn" style={{ border: '1px solid', alignSelf: 'flex-start' }}>☰</div>}<div className={`p-menu ${v.shown === 'hidden' ? 'is-hidden' : ''}`}>{pages.filter((p) => v[p] === 'top').map((p) => <b key={p}>{MENU_PAGES[p]}</b>)}{group('g1')}{group('g2')}</div><div className="p-page">{v.current ? <span>You are here: <u>Opening hours</u></span> : <span>Opening hours</span>}</div></div>;
}
function Blocks({ v }: { v: Values }) {
  let used = 0;
  return <div className="p-phone">{(v.order as string[]).filter((b) => +String(v[`s_${b}`]) > 0).map((b) => { const h = [0, 1, 2, 3.5][+String(v[`s_${b}`])]; const before = used <= 6; used += h; const cut = before && used > 6; return <div key={b} className={`p-block ${cut ? 'is-cut' : ''} ${!before ? 'is-below' : ''}`} style={{ height: h * 44, fontSize: 13 + +String(v[`s_${b}`]) * 2 }}>{BLOCKS.find((x) => x.id === b)!.label}</div>; })}<p className="hint">Pale blocks are below the first screen.</p></div>;
}
const CURVE: Record<string, string> = { linear: 'linear', 'ease-out': 'cubic-bezier(0.05,0.7,0.1,1)', 'ease-in': 'cubic-bezier(0.3,0,0.8,0.15)', bounce: 'cubic-bezier(0.68,-0.6,0.32,1.6)' };
function Motion({ v }: { v: Values }) {
  const [open, setOpen] = useState(false);
  const [calm, setCalm] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const system = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const play = () => {
    const el = panel.current!; const opening = !open;
    const reduced = (calm || system) && v.reduced === 'fade';
    const from = reduced ? { opacity: 0 } : v.from === 'left' ? { transform: 'translateX(-110%)', opacity: 1 } : v.from === 'card' ? { transform: 'scale(0.3)', opacity: 0 } : { transform: 'rotate(360deg) scale(0)', opacity: 0 };
    const to = reduced ? { opacity: 1 } : { transform: 'none', opacity: 1 };
    // Someone whose system asks for less motion never gets the full animation here.
    const slow = calm && v.reduced === 'slow' ? 2 : 1;
    const duration = system || reduced ? 100 : (opening ? +v.enter : +v.exit) * slow;
    if (opening) setOpen(true);
    const a = el.animate(opening ? [system ? { opacity: 0 } : from, to] : [to, system ? { opacity: 0 } : from], { duration, easing: CURVE[String(opening ? v.easeIn : v.easeOut)], fill: 'both' });
    a.onfinish = () => { if (!opening) setOpen(false); a.cancel(); };
    if (opening && !system && !reduced) el.querySelectorAll('li').forEach((li, i) => li.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120, delay: duration + i * +v.stagger - 120, fill: 'backwards' }));
  };
  return <div><div className="p-card p-stage"><div className="p-tile">Spinach, 2 days left</div><div ref={panel} className="p-panel" style={{ visibility: open ? 'visible' : 'hidden', transformOrigin: '0 0' }}><strong>Spinach</strong><ul><li>Omelette</li><li>Soup</li><li>Pasta</li><li>Freeze it</li></ul></div></div><div className="row"><button type="button" className="btn" onClick={play}>{open ? 'Close the panel' : 'Open the panel'}</button><label className="inline"><input type="checkbox" checked={calm} onChange={() => setCalm(!calm)} /> Preview with reduced motion</label></div></div>;
}
function SaveButton({ v }: { v: Values }) {
  const [phase, setPhase] = useState<'idle' | 'busy' | 'ok' | 'fail'>('idle');
  const [saves, setSaves] = useState(0); const [broken, setBroken] = useState(false); const timers = useRef<any[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const press = () => {
    if (v.trigger === 'page' || (phase === 'busy' && v.lock)) return;
    timers.current.forEach(clearTimeout); setSaves((n) => n + 1);
    timers.current = [setTimeout(() => setPhase('busy'), +v.ack), setTimeout(() => setPhase(broken ? 'fail' : 'ok'), +v.ack + 1400), ...(broken ? [] : [setTimeout(() => setPhase('idle'), +v.ack + 3200)])];
  };
  const label = phase === 'busy' ? (v.busy === 'label' ? 'Saving…' : v.busy === 'spinner' ? '◌' : 'Save') : phase === 'ok' && v.ok === 'label' ? 'Saved' : 'Save';
  return <div className="p-card"><div className="p-input" style={{ padding: 8, height: 'auto' }}>{phase === 'fail' && !v.keep ? '' : 'Buy oat milk, use the leeks'}&nbsp;</div>
    <button type="button" className="p-btn p-real" onClick={press} style={{ background: phase === 'fail' && v.fail === 'color' ? '#a3271d' : '#0f4f41', color: '#fff' }}>{label}</button>
    {phase === 'fail' && v.fail === 'message' && <span>We could not save this. Check your connection. <u>Try again</u></span>}{phase === 'ok' && v.ok === 'confetti' && <span>Confetti covers the whole screen for three seconds.</span>}
    <span role="status" className="sr">{v.announce && phase !== 'idle' ? { busy: 'Saving', ok: 'Saved', fail: 'Not saved. Try again' }[phase] : ''}</span>
    <div className="p-note"><label className="inline"><input type="checkbox" checked={broken} onChange={() => setBroken(!broken)} /> Simulate a failed connection</label> Requests sent: {saves}</div></div>;
}
function Form({ v }: { v: Values }) {
  const err = v.error !== 'top'; const s = +v.target;
  return <div className="p-card">{v.error === 'top' && <div style={{ color: '#a3271d' }}>Invalid input</div>}{v.label !== 'placeholder' && <div style={{ fontWeight: v.label === 'label' ? 700 : 400 }}>Email</div>}<div className="p-input" style={{ borderColor: err ? '#a3271d' : String(v.field), padding: 8, height: 'auto', outline: v.focus === 'ring' ? '3px solid #d9a400' : v.focus === 'thin' ? '1px solid #9aa5a0' : 'none', outlineOffset: 2 }}>{v.label === 'placeholder' ? <span style={{ color: String(v.text) }}>Email</span> : 'kim@example'}</div><div style={{ color: String(v.text), fontSize: 14 }}>We only use it for reminders.</div>{v.error === 'inline' && <div style={{ color: '#a3271d' }}>Add the ending of the address, for example .com</div>}<div className="p-input" style={{ borderColor: String(v.field) }} /><div className="p-row"><span style={{ width: s, height: s, border: '2px solid #17211d', flex: 'none' }} /> Remind me the day before</div><span className="p-btn" style={{ background: '#0f4f41', color: '#fff' }}>Create account</span>
    <code className="p-code">{`${v.label === 'label' ? '<label for="email">Email</label>\n' : v.label === 'near' ? '<span>Email</span>\n' : ''}<input id="email"${v.auto ? ' type="email" autocomplete="email"' : ''}${v.label === 'placeholder' ? ' placeholder="Email"' : ''}${v.error === 'inline' ? ' aria-describedby="email-error" aria-invalid="true"' : ''}${v.order === 'forced' ? ' tabindex="5"' : ''}>\n${v.button === 'button' ? '<button>Create account</button>' : '<div onclick="submit()">Create account</div>'}`}</code></div>;
}
function Tokens({ v }: { v: Values }) {
  const c = (id: string) => resolveToken(String(v[id]), v.theme as 'light', TOKEN_ROLES.find((r) => r.id === id)!.raw);
  return <div style={{ background: v.theme === 'dark' ? '#101715' : '#eef1ef', padding: 20 }}><div className="p-card" style={{ background: c('bg') }}><strong style={{ color: c('title') }}>Invoice 2041, Studio Nord</strong><span style={{ color: c('meta') }}>Due 12 March</span><span style={{ color: c('late') }}>9 days late</span><span className="p-btn" style={{ background: c('btn'), color: c('btntext') }}>Send a reminder</span></div></div>;
}
export const previews: Record<Variant, (p: { v: Values }) => React.JSX.Element> = { hierarchy: Hierarchy, spacing: Spacing, type: Type, palette: Palette, menu: Menu, blocks: Blocks, motion: Motion, 'save-button': SaveButton, form: Form, tokens: Tokens };
