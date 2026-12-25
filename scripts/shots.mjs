/** Screenshots for a visual check: node scripts/shots.mjs <folder> <path[#step]>... */
import path from 'node:path';
import { chromium } from '@playwright/test';
import { serve } from './lib.mjs';
import { seedIntro } from './verify-browser.mjs';
const [out = '.verify', ...urls] = process.argv.slice(2);
const only = process.env.ONLY?.split(',');
const server = await serve(4392); const browser = await chromium.launch();
for (const [w, scheme] of [[360, 'light'], [360, 'dark'], [1280, 'light'], [1280, 'dark']]) {
  if (only && !only.includes(`${w}${scheme}`)) continue;
  const c = await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
  if (!process.env.FRESH) await c.addInitScript(seedIntro);
  for (const u of urls) { const p = await c.newPage(); await p.goto(server.url + u, { waitUntil: 'networkidle' }); await p.waitForTimeout(500); const name = `${u.replace(/[^a-z0-9.-]+/gi, '_')}_${w}_${scheme}.png`; await p.screenshot({ path: path.join(out, name), fullPage: true }); console.log(name); await p.close(); }
}
await browser.close(); server.stop();
