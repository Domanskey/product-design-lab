import { contrast, hslToHex, ratioText } from '../../lib/calc';

export type Value = string | number | boolean | string[];
export type Values = Record<string, Value>;
export interface Control {
  id: string; label: string; type: 'range' | 'select' | 'color' | 'toggle' | 'order' | 'text';
  min?: number; max?: number; step?: number; unit?: string;
  options?: { value: string; label: string }[]; items?: { id: string; label: string }[]; group?: string;
}
export interface Check { label: string; ok: boolean; detail: string }
export interface Rules { controls: Control[]; initial: Values; checks: (v: Values) => Check[] }

const n = (v: Values, k: string) => Number(v[k]);
const st = (v: Values, k: string) => String(v[k]);
const opts = (...xs: [string, string][]) => xs.map(([value, label]) => ({ value, label }));
const range = (id: string, label: string, min: number, max: number, step = 1, unit = 'px', group?: string): Control => ({ id, label, type: 'range', min, max, step, unit, group });
const color = (id: string, label: string, group?: string): Control => ({ id, label, type: 'color', group });
const toggle = (id: string, label: string, group?: string): Control => ({ id, label, type: 'toggle', group });
const select = (id: string, label: string, options: [string, string][], group?: string): Control => ({ id, label, type: 'select', options: opts(...options), group });

// ---------- 7.1 Hierarchy ----------
const FILL: Record<string, { bg: string; fg: string; weight: number }> = {
  solid: { bg: '#0f4f41', fg: '#ffffff', weight: 3 }, tint: { bg: '#d9e7e1', fg: '#0f4f41', weight: 2 },
  outline: { bg: '#ffffff', fg: '#0f4f41', weight: 1.5 }, link: { bg: '#ffffff', fg: '#0f4f41', weight: 0.6 },
};
export const buttonStyle = (s: string) => FILL[s];
export const buttonWeight = (style: string, size: number) => FILL[style].weight * (size / 16);
const styles: [string, string][] = [['solid', 'Solid'], ['tint', 'Tinted'], ['outline', 'Outline'], ['link', 'Text only']];
const hierarchy: Rules = {
  controls: [
    range('total', 'Total amount size', 14, 40), range('labels', 'Label size', 12, 24), range('title', 'Title size', 14, 36),
    select('pay', 'Pay button style', styles), select('draft', 'Save draft style', styles), select('cancel', 'Cancel payment style', styles),
    range('btn', 'Pay button text size', 13, 22),
  ],
  initial: { total: 15, labels: 15, title: 16, pay: 'outline', draft: 'solid', cancel: 'solid', btn: 14 },
  checks(v) {
    const pay = buttonWeight(st(v, 'pay'), n(v, 'btn')), draft = buttonWeight(st(v, 'draft'), 14), cancel = buttonWeight(st(v, 'cancel'), 14);
    const solids = ['pay', 'draft', 'cancel'].filter((k) => v[k] === 'solid').length;
    return [
      { label: 'One action clearly leads', ok: pay >= Math.max(draft, cancel) * 1.4, detail: `Pay has visual weight ${pay.toFixed(1)}. The strongest other button has ${Math.max(draft, cancel).toFixed(1)}. Aim for at least 1.4 times.` },
      { label: 'Only one solid button', ok: solids === 1 && v.pay === 'solid', detail: `${solids} solid button${solids === 1 ? '' : 's'}. When two shout, neither is heard.` },
      { label: 'Cancel does not compete', ok: cancel < draft || (cancel <= 0.6 && v.cancel === 'link'), detail: 'A destructive or exit action should be the quietest of the three.' },
      { label: 'The amount stands out from its labels', ok: n(v, 'total') >= n(v, 'labels') * 1.6, detail: `Amount is ${(n(v, 'total') / n(v, 'labels')).toFixed(2)} times the label size. Aim for 1.6 or more.` },
      { label: 'Labels stay readable and quiet', ok: n(v, 'labels') >= 14 && n(v, 'labels') <= 17, detail: `Labels are ${n(v, 'labels')}px. 14 to 17 works here.` },
      { label: 'The title does not outshout the amount', ok: n(v, 'title') <= n(v, 'total') && n(v, 'title') > n(v, 'labels'), detail: 'People open this screen to check the amount. The title only confirms where they are.' },
    ];
  },
};

// ---------- 7.2 Spacing ----------
const spacing: Rules = {
  controls: [
    range('pad', 'Card padding', 0, 40), range('label', 'Label to its field', 0, 32), range('field', 'Field to next field', 0, 48), range('section', 'Section to section', 0, 72),
    range('left', 'Second section left offset', 0, 24), range('gutter', 'Gap between columns', 0, 40), select('align', 'Button alignment', [['left', 'Left, with the fields'], ['center', 'Centered'], ['right', 'Right']]),
  ],
  initial: { pad: 9, label: 14, field: 11, section: 13, left: 7, gutter: 5, align: 'center' },
  checks(v) {
    const [label, field, section] = [n(v, 'label'), n(v, 'field'), n(v, 'section')];
    const off = ['pad', 'label', 'field', 'section', 'gutter'].filter((k) => n(v, k) % 4 !== 0);
    return [
      { label: 'Labels belong to their field', ok: label > 0 && field >= label * 2, detail: `The gap after a field (${field}px) must be at least twice the gap under a label (${label}px), and labels need a little air.` },
      { label: 'Sections are clearly apart', ok: field > 0 && section >= field * 1.5, detail: `Section gap is ${field ? (section / field).toFixed(2) : '–'} times the field gap. Aim for 1.5 or more.` },
      { label: 'Everything sits on the 4px scale', ok: off.length === 0, detail: off.length ? `Off the scale: ${off.join(', ')}.` : 'All gaps are multiples of 4.' },
      { label: 'One left edge', ok: n(v, 'left') === 0 && v.align === 'left', detail: 'Fields, headings and the button should share an edge the eye can follow.' },
      { label: 'Content has room inside the card', ok: n(v, 'pad') >= 16 && n(v, 'pad') >= field * 0.75, detail: `Padding is ${n(v, 'pad')}px. Use 16 or more, and not much less than the field gap.` },
      { label: 'Columns do not touch', ok: n(v, 'gutter') >= 12 && n(v, 'gutter') <= 32, detail: `Column gap is ${n(v, 'gutter')}px. 12 to 32 keeps the pair separate but related.` },
    ];
  },
};

// ---------- 7.3 Type ----------
/** Average character is close to half the font size for this typeface. */
export const charsPerLine = (width: number, size: number) => Math.round(width / (size * 0.49));
const type: Rules = {
  controls: [
    range('body', 'Body size', 11, 24), range('ratio', 'Scale ratio', 1, 1.6, 0.05, '×'), range('lh', 'Body line height', 1, 2.2, 0.05, '×'), range('hlh', 'Heading line height', 0.9, 2, 0.05, '×'),
    range('width', 'Text column width', 260, 1000, 10), range('para', 'Space between paragraphs', 0, 40), select('case', 'Heading case', [['upper', 'ALL CAPS'], ['title', 'Title Case'], ['sentence', 'Sentence case']]),
    select('weight', 'Body weight', [['300', 'Light'], ['400', 'Regular'], ['600', 'Semibold']]),
  ],
  initial: { body: 13, ratio: 1.05, lh: 1.15, hlh: 1.7, width: 860, para: 4, case: 'upper', weight: '300' },
  checks(v) {
    const body = n(v, 'body'), h = body * n(v, 'ratio') ** 2, cpl = charsPerLine(n(v, 'width'), body);
    return [
      { label: 'Body text is big enough to read', ok: body >= 16 && body <= 20, detail: `${body}px. Use 16 to 20 for long reading.` },
      { label: 'Lines are a comfortable length', ok: cpl >= 45 && cpl <= 75, detail: `About ${cpl} characters per line. Aim for 45 to 75.` },
      { label: 'Lines have room', ok: n(v, 'lh') >= 1.4 && n(v, 'lh') <= 1.7, detail: `Line height ${n(v, 'lh').toFixed(2)}. Use 1.4 to 1.7 for body text.` },
      { label: 'Headings hold together', ok: n(v, 'hlh') >= 1.05 && n(v, 'hlh') <= 1.3, detail: `Heading line height ${n(v, 'hlh').toFixed(2)}. Large text needs less: 1.05 to 1.3.` },
      { label: 'Levels are easy to tell apart', ok: h / body >= 1.4 && h / body <= 2.2, detail: `The heading is ${(h / body).toFixed(2)} times the body. Aim for 1.4 to 2.2.` },
      { label: 'Paragraphs are visible', ok: n(v, 'para') >= body * 0.6 && n(v, 'para') <= body * 1.6, detail: `${n(v, 'para')}px between paragraphs. Aim for 0.6 to 1.6 times the body size.` },
      { label: 'Letterforms are easy to recognize', ok: v.case === 'sentence' && v.weight === '400', detail: 'Long headings in capitals lose word shape. Light weights fade on cheap screens.' },
    ];
  },
};

// ---------- 7.4 Palette ----------
const palette: Rules = {
  controls: ([['l', 'Light theme'], ['d', 'Dark theme']] as const).flatMap(([p, g]) => [
    color(`${p}bg`, 'Background', g), color(`${p}text`, 'Text', g), color(`${p}muted`, 'Secondary text', g), color(`${p}btn`, 'Button', g), color(`${p}btntext`, 'Button text', g), color(`${p}line`, 'Field border', g),
  ]),
  initial: { lbg: '#ffffff', ltext: '#6d7a75', lmuted: '#b4beba', lbtn: '#7fd1b9', lbtntext: '#ffffff', lline: '#e3e8e6', dbg: '#1b2422', dtext: '#8c9994', dmuted: '#56625e', dbtn: '#0f4f41', dbtntext: '#5d8f82', dline: '#26312e' },
  checks(v) {
    const c = (a: string, b: string) => contrast(st(v, a), st(v, b));
    const row = (label: string, a: string, b: string, min: number): Check => ({ label, ok: c(a, b) >= min, detail: `${ratioText(c(a, b))}. Needs ${min}:1.` });
    return (['l', 'd'] as const).flatMap((p) => {
      const t = p === 'l' ? 'Light' : 'Dark';
      return [
        row(`${t}: text on background`, `${p}text`, `${p}bg`, 4.5), row(`${t}: secondary text on background`, `${p}muted`, `${p}bg`, 4.5), row(`${t}: button text on button`, `${p}btntext`, `${p}btn`, 4.5),
        row(`${t}: button against background`, `${p}btn`, `${p}bg`, 3), row(`${t}: field border against background`, `${p}line`, `${p}bg`, 3),
        { label: `${t}: text and secondary text differ`, ok: c(`${p}text`, `${p}bg`) >= c(`${p}muted`, `${p}bg`) * 1.35, detail: `Main text has ${ratioText(c(`${p}text`, `${p}bg`))}, secondary has ${ratioText(c(`${p}muted`, `${p}bg`))}. Keep a visible step between them.` },
      ];
    });
  },
};

// ---------- 6.2 Menu ----------
export const MENU_PAGES: Record<string, string> = { book: 'Book an appointment', results: 'Test results', repeat: 'Repeat prescription', hours: 'Opening hours', team: 'Our doctors', news: 'Clinic news' };
export const menuGroupLabels: Record<string, string> = { solutions: 'Solutions', care: 'Appointments', resources: 'Resources', records: 'My health', more: 'More', about: 'About the clinic' };
const groupOpts: [string, string][] = [['g1', 'In group 1'], ['g2', 'In group 2'], ['top', 'Straight in the bar']];
const menu: Rules = {
  controls: [
    select('shown', 'On wide screens, the menu is', [['hidden', 'Behind a menu icon'], ['visible', 'Always visible']]),
    select('g1', 'Group 1 label', Object.entries(menuGroupLabels)), select('g2', 'Group 2 label', Object.entries(menuGroupLabels)),
    ...Object.entries(MENU_PAGES).map(([id, label]) => select(id, label, groupOpts)),
    toggle('current', 'Mark the page you are on'),
  ],
  initial: { shown: 'hidden', g1: 'solutions', g2: 'resources', book: 'g1', results: 'g2', repeat: 'g1', hours: 'g2', team: 'g1', news: 'top', current: false },
  checks(v) {
    // A label only helps if it predicts what is inside.
    const scent: Record<string, string[]> = { book: ['care'], results: ['records'], repeat: ['records', 'care'], hours: ['about'], team: ['about'], news: ['about'] };
    const path = (page: string) => {
      const where = st(v, page), label = where === 'top' ? null : st(v, where);
      const clicks = (v.shown === 'hidden' ? 1 : 0) + (where === 'top' ? 1 : 2);
      return { clicks, clear: label === null || scent[page].includes(label), label };
    };
    const task = (page: string, label: string): Check => {
      const p = path(page);
      return { label, ok: p.clear && p.clicks <= 2, detail: !p.clear ? `"${menuGroupLabels[p.label!]}" does not hint at ${MENU_PAGES[page].toLowerCase()}. People open the wrong group first.` : `${p.clicks} click${p.clicks > 1 ? 's' : ''} with clear labels.${p.clicks > 2 ? ' Two or fewer, please.' : ''}` };
    };
    const top = Object.keys(MENU_PAGES).filter((p) => v[p] === 'top');
    const used = ['g1', 'g2'].filter((g) => Object.keys(MENU_PAGES).some((p) => v[p] === g));
    return [
      task('book', 'Task 1: Mara books an appointment'), task('results', 'Task 2: Jonas checks a blood test'), task('hours', 'Task 3: Edda finds out if the clinic is open'),
      { label: 'The most common task needs one click', ok: v.book === 'top' && v.shown === 'visible', detail: 'Six of ten visits are for booking. It should be visible without opening anything.' },
      { label: 'The bar stays short', ok: top.length + used.length <= 5, detail: `${top.length + used.length} items in the bar. Five or fewer keeps it scannable.` },
      { label: 'Group names differ', ok: used.length < 2 || v.g1 !== v.g2, detail: 'Two groups with one name force people to guess.' },
      { label: 'People can see where they are', ok: v.current === true, detail: 'A marked current page answers "where am I?" for people who arrive from search.' },
    ];
  },
};

// ---------- 6.4 Blocks ----------
export const BLOCKS = [
  { id: 'promo', label: 'Newsletter sign-up' }, { id: 'photo', label: 'Large mood photo' }, { id: 'next', label: 'Next appointment: Tue 9:40, Dr. Lind' }, { id: 'wait', label: 'Current delay: about 25 min' },
  { id: 'actions', label: 'Reschedule or cancel' }, { id: 'prep', label: 'What to bring' }, { id: 'map', label: 'Address and directions' },
];
const blocks: Rules = {
  controls: [{ id: 'order', label: 'Order on the screen', type: 'order', items: BLOCKS }, ...BLOCKS.map((b) => select(`s_${b.id}`, b.label, [['0', 'Remove'], ['1', 'Small'], ['2', 'Medium'], ['3', 'Large']], 'Size'))],
  initial: { order: BLOCKS.map((b) => b.id), s_promo: '2', s_photo: '3', s_next: '1', s_wait: '1', s_actions: '1', s_prep: '2', s_map: '2' },
  checks(v) {
    const seq = (v.order as string[]).filter((b) => n(v, `s_${b}`) > 0);
    const pos = (b: string) => seq.indexOf(b);
    const height = (b: string) => [0, 1, 2, 3.5][n(v, `s_${b}`)];
    let used = 0; const visible = seq.filter((b) => { used += height(b); return used <= 6; });
    const biggest = Math.max(...seq.map((b) => n(v, `s_${b}`)));
    return [
      { label: 'The appointment comes first', ok: pos('next') === 0, detail: 'The question people arrive with is "when and with whom?".' },
      { label: 'The delay sits next to the time it changes', ok: pos('wait') >= 0 && Math.abs(pos('wait') - pos('next')) === 1, detail: 'A delay only means something beside the appointment time.' },
      { label: 'Size follows importance', ok: n(v, 's_next') === biggest && seq.filter((b) => n(v, `s_${b}`) === biggest).length === 1, detail: 'One block should be the largest: the appointment.' },
      { label: 'Key blocks fit the first screen', ok: ['next', 'wait', 'actions'].every((b) => visible.includes(b)), detail: `On the first screen now: ${visible.map((b) => BLOCKS.find((x) => x.id === b)!.label.split(':')[0]).join(', ') || 'nothing'}.` },
      { label: 'Help for the visit is still there', ok: pos('prep') >= 0 && pos('map') >= 0, detail: 'What to bring and where to go are needed on the day.' },
      { label: 'Decoration does not push content down', ok: (pos('photo') < 0 || pos('photo') > pos('map')) && (pos('promo') < 0 || pos('promo') > pos('map')), detail: 'The photo and newsletter serve the clinic, not the patient at the door.' },
    ];
  },
};

// ---------- 9.1 Motion ----------
const motion: Rules = {
  controls: [
    range('enter', 'Panel opens in', 0, 1500, 20, 'ms'), range('exit', 'Panel closes in', 0, 1500, 20, 'ms'),
    select('easeIn', 'Opening curve', [['linear', 'Linear'], ['ease-out', 'Fast start, soft landing'], ['ease-in', 'Slow start, hard stop'], ['bounce', 'Bouncy']]),
    select('easeOut', 'Closing curve', [['linear', 'Linear'], ['ease-out', 'Fast start, soft landing'], ['ease-in', 'Slow start, fast exit'], ['bounce', 'Bouncy']]),
    select('from', 'Panel comes from', [['left', 'The left edge'], ['card', 'The card you tapped'], ['spin', 'A spin in the middle']]),
    range('stagger', 'Delay between list rows', 0, 300, 10, 'ms'), select('reduced', 'With reduced motion on', [['same', 'Play everything as usual'], ['fade', 'Short fade, no movement'], ['slow', 'Play it slower']]),
  ],
  initial: { enter: 1200, exit: 1200, easeIn: 'linear', easeOut: 'bounce', from: 'spin', stagger: 220, reduced: 'same' },
  checks(v) {
    const enter = n(v, 'enter'), exit = n(v, 'exit'), total = enter + n(v, 'stagger') * 4;
    return [
      { label: 'Opening is quick but visible', ok: enter >= 150 && enter <= 400, detail: `${enter}ms. A panel of this size needs 150 to 400.` },
      { label: 'Closing is faster than opening', ok: exit >= 80 && exit < enter, detail: `Closes in ${exit}ms, opens in ${enter}ms. On the way out, the person has already decided.` },
      { label: 'Curves match the direction', ok: v.easeIn === 'ease-out' && v.easeOut === 'ease-in', detail: 'Things arriving should slow down as they land. Things leaving can speed up.' },
      { label: 'Movement explains where it came from', ok: v.from === 'card', detail: 'Growing from the tapped card shows the link between the two.' },
      { label: 'Nobody waits for the show', ok: total <= 500, detail: `The last row lands after ${total}ms. Keep the whole thing under 500.` },
      { label: 'Reduced motion is respected', ok: v.reduced === 'fade', detail: 'Movement can make people with vestibular disorders ill. Slower movement does not solve that. Replace it.' },
    ];
  },
};

// ---------- 9.2 Save button ----------
const saveButton: Rules = {
  controls: [
    select('trigger', 'Trigger: saving starts when', [['page', 'The person leaves the page'], ['press', 'The button is pressed']]),
    toggle('lock', 'Rule: ignore a second press while saving'), range('ack', 'Rule: show the first response after', 0, 2000, 50, 'ms'),
    select('busy', 'Feedback while saving', [['none', 'Nothing changes'], ['spinner', 'Spinner without text'], ['label', 'Label changes to "Saving…"']]),
    select('ok', 'Feedback on success', [['none', 'Nothing'], ['confetti', 'Full-screen confetti'], ['label', 'Label changes to "Saved" for a moment']]),
    select('fail', 'Feedback on failure', [['none', 'Button returns to normal'], ['color', 'Button turns red'], ['message', 'Message says what happened, with "Try again"']]),
    toggle('keep', 'Rule: keep what was typed if saving fails'), toggle('announce', 'Announce status to screen readers'),
  ],
  initial: { trigger: 'press', lock: false, ack: 900, busy: 'none', ok: 'confetti', fail: 'none', keep: false, announce: false },
  checks: (v) => [
    { label: 'The person controls when it saves', ok: v.trigger === 'press', detail: 'This button promises to save on press. Do exactly that.' },
    { label: 'The press is answered at once', ok: n(v, 'ack') <= 100, detail: `First response after ${n(v, 'ack')}ms. Up to about 100ms feels instant.` },
    { label: 'Waiting is explained', ok: v.busy === 'label', detail: 'A spinner alone says "wait" but not for what. A label says both.' },
    { label: 'Double presses do no harm', ok: v.lock === true, detail: 'On a slow connection people press again. Without a rule, that saves twice.' },
    { label: 'Success fits the moment', ok: v.ok === 'label', detail: 'Saving happens many times a day. Quiet confirmation beats a party.' },
    { label: 'Failure tells people what to do', ok: v.fail === 'message' && v.keep === true, detail: 'Say what happened, offer a way on, and never lose their work.' },
    { label: 'Everyone gets the feedback', ok: v.announce === true, detail: 'A visual change alone is silent for screen reader users.' },
  ],
};

// ---------- 10.4 Form ----------
const form: Rules = {
  controls: [
    select('label', 'Field label', [['placeholder', 'Placeholder text only'], ['near', 'Text near the field, not connected'], ['label', 'Visible label, connected in code']]),
    color('text', 'Hint text color'), color('field', 'Field border color'),
    select('error', 'Error shown as', [['color', 'Red border only'], ['top', '"Invalid input" at the top'], ['inline', 'Text under the field, connected in code']]),
    select('focus', 'Keyboard focus', [['none', 'Outline removed'], ['thin', 'Border turns slightly darker'], ['ring', 'Clear 3px ring']]),
    select('button', 'Submit is built as', [['div', 'A clickable <div>'], ['button', 'A real <button>']]),
    range('target', 'Checkbox target size', 12, 48), select('order', 'Tab order', [['forced', 'Forced with tabindex 5, 2, 9'], ['natural', 'Follows the page']]),
    toggle('auto', 'Tell the browser this is an email (autocomplete)'),
  ],
  initial: { label: 'placeholder', text: '#b9c2be', field: '#dfe5e2', error: 'color', focus: 'none', button: 'div', target: 14, order: 'forced', auto: false },
  checks(v) {
    const text = contrast(st(v, 'text'), '#ffffff'), field = contrast(st(v, 'field'), '#ffffff');
    return [
      { label: 'The field has a name that stays', ok: v.label === 'label', detail: 'A placeholder disappears on typing. Unconnected text is not announced with the field. (WCAG 1.3.1, 3.3.2)' },
      { label: 'Hint text is readable', ok: text >= 4.5, detail: `${ratioText(text)}. Needs 4.5:1. (WCAG 1.4.3)` },
      { label: 'The field edge is visible', ok: field >= 3, detail: `${ratioText(field)}. Needs 3:1. (WCAG 1.4.11)` },
      { label: 'Errors are more than a color', ok: v.error === 'inline', detail: 'The message must say what is wrong, sit by the field and be announced. (WCAG 1.4.1, 3.3.1)' },
      { label: 'Keyboard users can see where they are', ok: v.focus === 'ring', detail: 'Without visible focus, a keyboard user is lost. (WCAG 2.4.7)' },
      { label: 'Submit works from the keyboard', ok: v.button === 'button', detail: 'A div cannot be focused or pressed with Enter unless you rebuild all of that. (WCAG 2.1.1, 4.1.2)' },
      { label: 'Targets are big enough', ok: n(v, 'target') >= 24, detail: `${n(v, 'target')}px. The minimum is 24, and 44 is kinder to shaky hands. (WCAG 2.5.8)` },
      { label: 'Tab follows the reading order', ok: v.order === 'natural', detail: 'Positive tabindex values make focus jump around. (WCAG 2.4.3)' },
      { label: 'The browser can help fill it in', ok: v.auto === true, detail: 'Autocomplete saves effort and helps people with memory or motor difficulties. (WCAG 1.3.5)' },
    ];
  },
};

// ---------- 11.2 Tokens ----------
export const TOKENS: Record<string, { light: string; dark: string }> = {
  'color.surface': { light: '#ffffff', dark: '#18211e' }, 'color.text': { light: '#17211d', dark: '#eef3f0' }, 'color.text.muted': { light: '#4b5a53', dark: '#a9b8b1' },
  'color.action': { light: '#0f4f41', dark: '#8fd6bf' }, 'color.on-action': { light: '#ffffff', dark: '#0c1512' }, 'color.danger': { light: '#a3271d', dark: '#ff9d92' }, 'green.700': { light: '#0f4f41', dark: '#0f4f41' },
};
export const TOKEN_ROLES = [
  { id: 'bg', label: 'Card background', raw: '#ffffff', want: 'color.surface' }, { id: 'title', label: 'Title', raw: '#17211d', want: 'color.text' }, { id: 'meta', label: 'Due date', raw: '#4b5a53', want: 'color.text.muted' },
  { id: 'late', label: 'Late warning', raw: '#a3271d', want: 'color.danger' }, { id: 'btn', label: 'Button background', raw: '#0f4f41', want: 'color.action' }, { id: 'btntext', label: 'Button text', raw: '#ffffff', want: 'color.on-action' },
];
export const resolveToken = (value: string, theme: 'light' | 'dark', raw: string) => (value === 'raw' ? raw : TOKENS[value][theme]);
const tokens: Rules = {
  controls: [select('theme', 'Preview theme', [['light', 'Light'], ['dark', 'Dark']]),
    ...TOKEN_ROLES.map((r) => ({ id: r.id, label: r.label, type: 'select' as const, group: 'Value used', options: [{ value: 'raw', label: `${r.raw} (hard-coded)` }, ...Object.keys(TOKENS).map((t) => ({ value: t, label: t }))] }))],
  initial: { theme: 'light', bg: 'raw', title: 'raw', meta: 'raw', late: 'raw', btn: 'raw', btntext: 'raw' },
  checks(v) {
    const get = (id: string, theme: 'light' | 'dark') => resolveToken(st(v, id), theme, TOKEN_ROLES.find((r) => r.id === id)!.raw);
    const raw = TOKEN_ROLES.filter((r) => v[r.id] === 'raw');
    const wrong = TOKEN_ROLES.filter((r) => v[r.id] !== 'raw' && v[r.id] !== r.want);
    const pair = (a: string, b: string, theme: 'light' | 'dark', label: string): Check => { const c = contrast(get(a, theme), get(b, theme)); return { label: `${label}, ${theme} theme`, ok: c >= 4.5, detail: `${ratioText(c)}. Needs 4.5:1.` }; };
    return [
      { label: 'No hard-coded colors left', ok: raw.length === 0, detail: raw.length ? `Still hard-coded: ${raw.map((r) => r.label.toLowerCase()).join(', ')}.` : 'Every color comes from a token.' },
      { label: 'Each token matches its role', ok: raw.length === 0 && wrong.length === 0, detail: wrong.length ? `Right color, wrong meaning, or both: ${wrong.map((r) => r.label.toLowerCase()).join(', ')}.` : 'Names describe purpose, so a rebrand changes one place.' },
      { label: 'The dark theme really is dark', ok: contrast(get('bg', 'dark'), '#000000') < 3, detail: `Card background in dark: ${get('bg', 'dark')}.` },
      pair('title', 'bg', 'dark', 'Title is readable'), pair('meta', 'bg', 'dark', 'Due date is readable'), pair('late', 'bg', 'dark', 'Warning is readable'), pair('btntext', 'btn', 'dark', 'Button text is readable'),
      pair('btntext', 'btn', 'light', 'Button text is readable'),
      { label: 'The button stands out, dark theme', ok: contrast(get('btn', 'dark'), get('bg', 'dark')) >= 3, detail: `${ratioText(contrast(get('btn', 'dark'), get('bg', 'dark')))}. Needs 3:1. A fixed green such as green.700 cannot adapt.` },
    ];
  },
};

export const rules = { hierarchy, spacing, type, palette, menu, blocks, motion, 'save-button': saveButton, form, tokens };
export type Variant = keyof typeof rules;
/** Settings that pass every check. Used by the tests to prove each exercise can be solved. */
export const solutions: Record<Variant, Values> = {
  hierarchy: { total: 32, labels: 15, title: 20, pay: 'solid', draft: 'outline', cancel: 'link', btn: 17 },
  spacing: { pad: 24, label: 4, field: 20, section: 40, left: 0, gutter: 16, align: 'left' },
  type: { body: 18, ratio: 1.25, lh: 1.55, hlh: 1.15, width: 600, para: 18, case: 'sentence', weight: '400' },
  palette: { lbg: '#ffffff', ltext: '#17211d', lmuted: '#5a6761', lbtn: '#0f4f41', lbtntext: '#ffffff', lline: '#7f8c86', dbg: '#141c19', dtext: '#eef3f0', dmuted: '#a0aea8', dbtn: '#8fd6bf', dbtntext: '#0c1512', dline: '#74837c' },
  menu: { shown: 'visible', g1: 'records', g2: 'about', book: 'top', results: 'g1', repeat: 'g1', hours: 'g2', team: 'g2', news: 'g2', current: true },
  blocks: { order: ['next', 'wait', 'actions', 'prep', 'map', 'photo', 'promo'], s_promo: '1', s_photo: '0', s_next: '3', s_wait: '1', s_actions: '1', s_prep: '2', s_map: '2' },
  motion: { enter: 280, exit: 180, easeIn: 'ease-out', easeOut: 'ease-in', from: 'card', stagger: 20, reduced: 'fade' },
  'save-button': { trigger: 'press', lock: true, ack: 50, busy: 'label', ok: 'label', fail: 'message', keep: true, announce: true },
  form: { label: 'label', text: '#56635d', field: '#7f8c86', error: 'inline', focus: 'ring', button: 'button', target: 28, order: 'natural', auto: true },
  tokens: { theme: 'dark', bg: 'color.surface', title: 'color.text', meta: 'color.text.muted', late: 'color.danger', btn: 'color.action', btntext: 'color.on-action' },
};
export { hslToHex };
