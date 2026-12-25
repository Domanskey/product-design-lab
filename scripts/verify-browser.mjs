import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { curriculum, root, serve } from './lib.mjs';

const STEPS = ['situation', 'first-try', 'theory', 'case', 'practice', 'apply'];
/** Fill in every exercise state we can reach, so axe also sees results and feedback. */
export const seedIntro = `if (!localStorage.getItem('product-design-lab')) localStorage.setItem('product-design-lab', JSON.stringify({ version: 1, settings: { theme: 'system', dailyGoal: 1, introSeen: true, brief: 'leftovers' } }));`;

export async function browserChecks(report) {
  const server = await serve();
  const browser = await chromium.launch();
  const stats = { a11y: 0, consoleErrors: 0 };
  const errors = [], overflow = [], axe = [], persistence = [];
  try {
    const dist = path.join(root, 'dist');
    const { released, lessons } = curriculum();
    const pages = fs.readdirSync(dist, { withFileTypes: true }).filter((e) => e.isDirectory() && fs.existsSync(path.join(dist, e.name, 'index.html'))).map((e) => `/${e.name}/`);
    const jobs = ['/', '/404.html', ...pages].map((url) => ({ url }));
    lessons.filter((l) => l.module <= released).forEach((l) => jobs.push({ url: `/lessons/${l.slug}/`, lesson: true }));
    const queue = jobs.flatMap((j) => [{ ...j, width: 360, scheme: 'light' }, { ...j, width: 1280, scheme: 'dark' }]);
    const total = queue.length;
    const visit = async () => {
      for (let job; (job = queue.shift());) {
        const context = await browser.newContext({ viewport: { width: job.width, height: 860 }, colorScheme: job.scheme, reducedMotion: 'reduce' });
        await context.addInitScript(seedIntro);
        const page = await context.newPage();
        const at = `${job.url} at ${job.width}px`;
        page.on('console', (m) => { if (m.type() === 'error' && !(job.url === '/404.html')) { errors.push(`${at}: ${m.text().slice(0, 300)}`); stats.consoleErrors++; } });
        page.on('pageerror', (e) => { errors.push(`${at}: ${e.message.slice(0, 300)}`); stats.consoleErrors++; });
        await page.goto(server.url + job.url, { waitUntil: 'networkidle' });
        for (const step of job.lesson ? STEPS : [null]) {
          const where = step ? `${at}, ${step}` : at;
          if (step) {
            await page.evaluate((s) => { location.hash = s; }, step);
            await page.waitForFunction((s) => !document.querySelector(`section[data-step="${s}"]`).hidden && document.querySelectorAll('section[data-step]:not([hidden])').length === 1, step);
            // Islands start when visible. Scroll through, then wait for all of them.
            await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 20)); } });
            await page.waitForFunction((s) => [...document.querySelectorAll(`section[data-step="${s}"] astro-island[ssr]`)].length === 0, step, { timeout: 15000 }).catch(() => errors.push(`${where}: an interactive part did not start`));
            await page.waitForLoadState('networkidle');
          }
          const wide = await page.evaluate(() => {
            const w = document.documentElement.clientWidth;
            if (document.documentElement.scrollWidth <= w) return null;
            const el = [...document.querySelectorAll('main *')].filter((e) => e.getBoundingClientRect().right > w + 0.1 && !e.closest('.scroll, .mock, .matrix')).at(-1);
            return `${document.documentElement.scrollWidth}px wide, near ${el ? `${el.tagName}.${el.className}` : 'unknown'}`;
          });
          if (wide) overflow.push(`${where}: ${wide}`);
          const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).exclude('[data-flawed]').analyze();
          for (const v of result.violations.filter((x) => ['serious', 'critical'].includes(x.impact))) { stats.a11y++; axe.push(`${where}: ${v.id} on ${v.nodes[0].target} ${v.nodes[0].failureSummary?.split('\n')[1]?.trim() ?? ''}`); }
        }
        await context.close();
      }
    };
    await Promise.all(Array.from({ length: 6 }, visit));
    report(`browser: ${total} page views, console errors`, errors);
    report('browser: no horizontal scroll at 360px', overflow);
    report('browser: axe serious or critical', axe);
    await persistenceCheck(browser, server.url, lessons[0].slug, persistence);
    report('persistence: reload, backup, restore', persistence);
  } finally { await browser.close(); server.stop(); }
  return stats;
}

async function persistenceCheck(browser, url, slug, found) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 860 }, acceptDownloads: true });
  const page = await context.newPage();
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('product-design-lab')));
  const answer = 'A saved answer with ünïcode, "quotes" and a line\nbreak.';
  await page.addInitScript(seedIntro);
  await page.goto(`${url}/lessons/${slug}/#case`);
  const box = page.locator('section[data-step="case"] textarea');
  await box.waitFor(); await page.waitForFunction(() => !document.querySelector('section[data-step="case"] astro-island[ssr]'));
  await box.fill(answer);
  await page.reload();
  await page.waitForFunction(() => !document.querySelector('section[data-step="case"] astro-island[ssr]'));
  if ((await box.inputValue()) !== answer) found.push('An answer did not survive a reload');
  await page.goto(`${url}/settings/`);
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save a backup' }).click()]);
  const file = await download.path();
  const before = await saved();
  await page.getByRole('button', { name: 'Erase my progress' }).click();
  await page.getByRole('button', { name: 'Erase it all' }).click();
  if (Object.keys((await saved()).work).length) found.push('Erase left answers behind');
  const input = page.locator('input[type=file]');
  await input.setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{"app":"x"}') });
  await page.getByText('not a Product Design Lab backup').waitFor({ timeout: 5000 }).catch(() => found.push('A wrong file was not rejected'));
  await input.setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: fs.readFileSync(file) });
  await page.getByRole('button', { name: 'Replace my progress' }).click();
  await page.getByText('Backup restored.').waitFor();
  if (JSON.stringify(await saved()) !== JSON.stringify(before)) found.push('Restored data differs from the backup');
  await context.close();
}
