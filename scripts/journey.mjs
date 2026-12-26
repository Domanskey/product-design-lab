// Works through lessons like a learner: every exercise answered, every lesson finished, then review, backup, restore and portfolio.
// node scripts/journey.mjs [base url] [all]   Default: the live site, one lesson from each module.
import fs from 'node:fs';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { curriculum } from './lib.mjs';

const base = (process.argv[2] ?? 'https://domanskey.github.io/product-design-lab').replace(/\/$/, '');
const every = process.argv[3] === 'all';
const { lessons } = curriculum();
// A different position in each module, so the sample covers different kinds of exercises.
const chosen = every ? lessons : [...new Set(lessons.map((l) => l.module))].map((m) => { const own = lessons.filter((l) => l.module === m); return own[m % own.length]; });
const STEPS = ['situation', 'first-try', 'theory', 'case', 'practice', 'apply'];
const TEXT = 'My own answer, written to test this box properly.';
const problems = [], done = [], kinds = new Set();

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true, reducedMotion: 'reduce' });
const page = await context.newPage();
page.setDefaultTimeout(15000);
let where = 'start';
page.on('console', (m) => m.type() === 'error' && problems.push(`${where}: console: ${m.text().slice(0, 200)}`));
page.on('pageerror', (e) => problems.push(`${where}: ${e.message.slice(0, 200)}`));
const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('product-design-lab')));

const fill = async (root) => { for (const t of await root.locator('textarea:visible:not([readonly])').all()) if ((await t.inputValue()).trim().length < 21 || !(await t.inputValue()).includes(TEXT)) await t.fill(TEXT); };
const rubric = async (root) => {
  for (const f of await root.locator('.rubric fieldset').all()) await f.locator('input').first().check();
  const show = root.getByRole('button', { name: 'Show a strong example' });
  while (await show.count()) await show.first().click();
  if (await root.locator('.selfcheck').count()) await root.locator('.example').first().waitFor();
};
/** Finds out which exercise this is from what it offers, and completes it. */
async function exercise(mat) {
  await mat.scrollIntoViewIfNeeded();
  await page.waitForFunction((el) => el.dataset.ready === 'true' || el.dataset.ready === '', await mat.elementHandle());
  const has = (s) => mat.locator(s).count();
  const button = (name) => mat.getByRole('button', { name, exact: true });
  if (await button('Check my groups').count() || await button('Compare with other structures').count()) {
    kinds.add('Sort');
    if (await button('Add group').count()) for (const n of ['One', 'Two']) { await mat.getByLabel('New group').fill(n); await button('Add group').click(); }
    for (let n = 0; n < 60 && await mat.locator('.sheet').first().locator('select').count(); n++) await mat.locator('.sheet').first().locator('select').first().selectOption({ index: 1 + (n % 2) });
    await mat.getByRole('button', { name: /^(Check my groups|Compare with other structures)$/ }).click();
  } else if (await button('Compare with an experienced designer').count()) {
    kinds.add('Score');
    for (const s of await mat.locator('.score-items select').all()) await s.selectOption({ index: 1 });
    for (const i of await mat.locator('.score-items input').all()) await i.fill(await i.getAttribute('max') === '100' ? '50' : '3');
    for (let n = 0; n < 6; n++) { const b = mat.locator('input[type=checkbox]:not(:checked):not(:disabled)'); if (!(await b.count())) break; await b.first().check(); }
    await button('Compare with an experienced designer').click();
  } else if (await has('[data-spot]')) {
    kinds.add('SpotIssues');
    const spots = mat.locator('[data-spot]');
    await spots.nth(0).focus(); await page.keyboard.press('Enter');
    await spots.nth(1).focus(); await page.keyboard.press('Enter');
    await fill(mat); for (const s of await mat.locator('.mark select').all()) await s.selectOption({ index: 1 });
    await button('Compare with the expert list').click();
  } else if (await has('.fix-grid')) {
    kinds.add('FixIt');
    const before = await mat.locator('.checks').innerText();
    for (const s of await mat.locator('.controls select').all()) await s.selectOption({ index: (await s.locator('option').count()) - 1 });
    for (const t of await mat.locator('.controls input[type=checkbox]').all()) await t.setChecked(!(await t.isChecked()));
    for (const r of await mat.locator('.controls input[type=range]').all()) { await r.focus(); await page.keyboard.press('End'); }
    if (before === await mat.locator('.checks').innerText()) problems.push(`${where}: changing the controls had no effect`);
    return;
  } else if (await button('Check my flow').count()) {
    kinds.add('FlowBuilder');
    for (let n = 0; n < 3; n++) { const add = mat.locator('.cards .btn'); if (await add.count()) await add.first().click(); }
    for (const i of await mat.locator('.flow input').all()) await i.fill('Because people need it here');
    await button('Check my flow').click();
  } else if (await has('.transcript') || await mat.getByText('Interviews from your brief').count()) {
    kinds.add('CodeTranscript');
    await mat.locator('.transcript').waitFor();
    for (let p = 0; p < 4; p++) { await mat.locator('.tabs .tab').nth(p).click(); for (let q = 0; q < 4; q++) { const a = mat.locator('.transcript .a').nth(q); if (!(await a.count())) break; await a.locator('button').first().click(); await a.locator('.tagger .pill').nth(q % 2).click(); } }
    for (let t = 0; t < 2; t++) { await button('Add a theme').click(); await mat.locator('.theme').nth(t).locator('input[type=checkbox]').nth(t).check(); }
    await fill(mat); await rubric(mat); return;
  } else if (await has('.board, .matrix')) {
    kinds.add('Canvas');
    if (await has('.matrix')) await fill(mat);
    else for (const s of await mat.locator('.board-section').all()) for (let n = 0; n < 6; n++) {
      const [now, min] = (await s.locator('h4 .hint').innerText()).match(/\d+/g).map(Number); if (now >= min) break;
      await s.locator('form textarea').fill(`Note ${n + 1}: ${TEXT}`); await s.getByRole('button', { name: 'Add', exact: true }).click();
    }
    await rubric(mat); return;
  } else if (await button('I did it').count()) {
    kinds.add('FieldTask'); await fill(mat); await button('I did it').click();
  } else if (await mat.getByText('Question 1', { exact: true }).count()) {
    kinds.add('ReadData');
    for (const c of await mat.locator('.choices').all()) await c.locator('.choice').first().click();
    for (const f of await mat.locator('form').filter({ hasText: 'Your answer' }).all()) { await f.locator('input').fill('1'); await f.getByRole('button', { name: 'Check' }).click(); }
    await fill(mat); await rubric(mat);
  } else if (await has('.choices')) {
    kinds.add('Decide');
    for (let n = 0; n < 15 && await mat.locator('.choices').count(); n++) { await mat.locator('.choice').nth(n % 2).click(); await button('Continue').click(); }
  } else {
    kinds.add('Write'); await fill(mat); await rubric(mat); return;
  }
  await mat.locator('.debrief').first().waitFor();
}

await page.goto(`${base}/`);
await page.evaluate(() => localStorage.setItem('product-design-lab', JSON.stringify({ version: 1, settings: { theme: 'system', dailyGoal: 1, introSeen: true, brief: 'clinic' } })));
for (const l of chosen) {
  try {
    where = l.id;
    await page.goto(`${base}/lessons/${l.slug}/`, { waitUntil: 'load' });
    for (const step of STEPS) {
      where = `${l.id} ${step}`;
      const section = page.locator(`section[data-step="${step}"]`);
      await section.waitFor({ state: 'visible' });
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 15)); } });
      await page.waitForFunction((s) => !document.querySelector(`section[data-step="${s}"] astro-island[ssr]`), step);
      if (step === 'case') { await fill(section); await section.getByRole('button', { name: 'Show the takeaway' }).click(); await section.locator('.takeaway').waitFor(); }
      if (step === 'first-try' || step === 'practice') for (const mat of await section.locator('.mat').all()) await exercise(mat);
      if (step === 'apply') { const mat = section.locator('.mat').first(); await fill(mat); await mat.getByRole('button', { name: /^Save/ }).click(); await rubric(mat); await mat.getByRole('button', { name: 'Saved to project' }).waitFor(); }
      if (every && step !== 'situation') {
        const found = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).exclude('[data-flawed]').analyze();
        for (const v of found.violations.filter((x) => ['serious', 'critical'].includes(x.impact))) problems.push(`${where}: axe ${v.id} on ${v.nodes[0].target}`);
      }
      await section.locator('.step-foot button.primary').click();
    }
    await page.getByText('Lesson complete').waitFor();
    if (!(await saved()).completed[l.id]) problems.push(`${l.id}: was not saved as completed`); else done.push(l.id);
  } catch (e) { problems.push(`${where}: ${e.message.split('\n').slice(0, 3).join(' ').slice(0, 300)}`); }
}
console.log(`lessons completed ${done.length}/${chosen.length}: ${done.join(', ')}`);
console.log(`exercise kinds used: ${[...kinds].sort().join(', ')}`);

const check = async (name, run) => { where = name; try { console.log(`${name}: ${await run()}`); } catch (e) { problems.push(`${name}: ${e.message.split('\n')[0]}`); } };
await check('review', async () => {
  // New cards come back tomorrow, so move the browser clock one day ahead.
  await page.clock.setFixedTime(new Date(Date.now() + 864e5 * 1.2));
  await page.goto(`${base}/review/`);
  await page.getByRole('button', { name: 'Start review' }).click();
  let n = 0; while (await page.getByRole('button', { name: 'Show the answer' }).count()) { await page.getByRole('button', { name: 'Show the answer' }).click(); await page.getByRole('button', { name: n % 4 ? /^I had it/ : /^I missed it/ }).click(); n++; }
  await page.getByText('Review finished').waitFor();
  return `${n} cards answered, finished`;
});
await check('backup and restore', async () => {
  await page.goto(`${base}/settings/`);
  const [d] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save a backup' }).click()]);
  const file = await d.path(), before = JSON.stringify(await saved());
  await page.getByRole('button', { name: 'Erase my progress' }).click(); await page.getByRole('button', { name: 'Erase it all' }).click();
  if (Object.keys((await saved()).completed).length) throw new Error('erase did not work');
  await page.locator('input[type=file]').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: fs.readFileSync(file) });
  await page.getByRole('button', { name: 'Replace my progress' }).click(); await page.getByText('Backup restored.').waitFor();
  if (JSON.stringify(await saved()) !== before) throw new Error('restored data differs from the backup');
  return `${d.suggestedFilename()}, erased, restored, identical`;
});
await check('portfolio export', async () => {
  await page.goto(`${base}/portfolio/`);
  const [d] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download Markdown' }).click()]);
  const md = fs.readFileSync(await d.path(), 'utf8'), pieces = (md.match(/^### /gm) ?? []).length;
  if (pieces < done.length || !md.includes(TEXT)) throw new Error(`only ${pieces} pieces for ${done.length} lessons`);
  return `${d.suggestedFilename()}, ${md.length} characters, ${pieces} project pieces`;
});
await browser.close();
problems.forEach((p) => console.log(`PROBLEM ${p}`));
console.log(`\nJOURNEY ${problems.length ? 'FAIL' : 'PASS'} | ${base} | lessons ${done.length}/${chosen.length} | problems ${problems.length}`);
process.exit(problems.length ? 1 : 0);
