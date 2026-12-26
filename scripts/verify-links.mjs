// Checks every video, article and case source. Separate from `verify`, because outside sites fail for their own reasons.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const dir = new URL('../src/content/lessons/', import.meta.url).pathname;
const videos = new Map(), pages = new Map();
const add = (map, key, lesson) => map.set(key, [...(map.get(key) ?? []), lesson]);
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mdx'))) {
  const front = fs.readFileSync(path.join(dir, f), 'utf8').split(/^---$/m)[1];
  const lesson = f.split('-').slice(0, 2).join('.');
  const block = front.match(/^videos:\n([\s\S]*?)(?=^\S)/m)?.[1] ?? '';
  for (const m of block.matchAll(/\bid:\s*["']?([\w-]{11})["']?\s*$/gm)) add(videos, m[1], lesson);
  for (const m of front.matchAll(/\burl:\s*["']?(https?:\/\/[^\s"']+)/g)) add(pages, m[1], lesson);
}
const headers = { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140 Safari/537.36', accept: 'text/html,application/pdf,*/*', 'accept-language': 'en' };
const status = async (url) => { try { const r = await fetch(url, { headers, signal: AbortSignal.timeout(30000) }); await r.body?.cancel(); return r.status; } catch (e) { return `error: ${e.cause?.code ?? e.name}`; } };
async function pool(items, size, work) { const queue = [...items]; await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await work(queue.shift()); })); }

const dead = [], blocked = [];
let okVideos = 0, okPages = 0;
await pool(videos, 6, async ([id, where]) => {
  const s = await status(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`);
  if (s === 200) okVideos++; else dead.push(`video ${id} (${where}): ${s}`);
});
await pool(pages, 8, async ([url, where]) => {
  let s = await status(url);
  if (typeof s === 'string' || s >= 500) s = await status(url);
  if (s >= 200 && s < 300) okPages++; else blocked.push([url, where, s]);
});
// Anything that refused the plain request is opened once in a real browser before it is judged.
const unsure = [];
if (blocked.length) {
  const browser = await chromium.launch();
  for (const [url, where, first] of blocked) {
    const page = await browser.newPage();
    let s; try { s = (await page.goto(url, { timeout: 30000, waitUntil: 'domcontentloaded' }))?.status() ?? 0; } catch (e) { s = `error: ${e.message.split('\n')[0]}`; }
    await page.close();
    if (s >= 200 && s < 300) okPages++;
    else if ([401, 403, 429].includes(s)) unsure.push(`${url} (${where}): ${first}, in a browser ${s}`);
    else dead.push(`page ${url} (${where}): ${first}, in a browser ${s}`);
  }
  await browser.close();
}
unsure.forEach((x) => console.log(`check by hand, site blocks robots: ${x}`));
dead.forEach((x) => console.log(`DEAD ${x}`));
console.log(`\nLINKS ${dead.length ? 'FAIL' : 'PASS'} | videos ${okVideos}/${videos.size} | articles and sources ${okPages}/${pages.size} open, ${unsure.length} blocked for robots | dead ${dead.length}`);
process.exit(dead.length ? 1 : 0);
