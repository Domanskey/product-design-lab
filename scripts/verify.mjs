/** npm run verify: type check, tests, build, coverage, content, base path, browser and persistence checks. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { base } from '../site.config.mjs';
import { curriculum, lessonFiles, root, walk, wordCount } from './lib.mjs';
import { browserChecks } from './verify-browser.mjs';

const problems = [];
const report = (name, found) => { console.log(`${found.length ? 'FAIL' : ' ok '} ${name}`); found.slice(0, 40).forEach((p) => console.log(`       ${p}`)); if (found.length > 40) console.log(`       and ${found.length - 40} more`); problems.push(...found); };
const run = (name, args) => {
  const r = spawnSync('npx', args, { cwd: root, encoding: 'utf8', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' } });
  if (r.status !== 0) console.log(`${r.stdout}\n${r.stderr}`.trim().split('\n').slice(-60).join('\n'));
  report(name, r.status === 0 ? [] : [`${args.join(' ')} exited with ${r.status}`]);
  return r.status === 0;
};

// 1. Types, unit tests, build
fs.rmSync(path.join(root, 'dist'), { recursive: true, force: true });
run('type check', ['astro', 'check', '--minimumFailingSeverity', 'error']);
run('unit tests', ['vitest', 'run']);
const built = run('production build', ['astro', 'build']);

// 2. Coverage
const { released, lessons: planned } = curriculum();
const files = lessonFiles();
const expected = planned.filter((l) => l.module <= released);
const have = files.filter((f) => f.data.module <= released);
const coverage = [];
if (planned.length !== 61) coverage.push(`Curriculum has ${planned.length} lessons, expected 61`);
const all = planned.flatMap((l) => l.topics);
if (all.length !== 118 || new Set(all).size !== 118) coverage.push(`Curriculum maps ${all.length} topics, ${new Set(all).size} unique, expected 118`);
for (const l of expected) {
  const f = have.filter((x) => x.data.id === l.id);
  if (f.length !== 1) { coverage.push(`Lesson ${l.id} has ${f.length} files`); continue; }
  const d = f[0].data;
  if (f[0].file !== `${l.slug}.mdx`) coverage.push(`Lesson ${l.id}: file should be ${l.slug}.mdx`);
  if (d.title !== l.title) coverage.push(`Lesson ${l.id}: title differs from the curriculum`);
  if (JSON.stringify([...d.topics].sort()) !== JSON.stringify([...l.topics].sort())) coverage.push(`Lesson ${l.id}: topics differ from the curriculum`);
}
if (have.length !== expected.length) coverage.push(`${have.length} lesson files for ${expected.length} released lessons`);
const covered = have.flatMap((f) => f.data.topics);
const twice = covered.filter((t, i) => covered.indexOf(t) !== i);
if (twice.length) coverage.push(`Topics mapped twice: ${twice.join(', ')}`);
report(`coverage: ${have.length} lessons, ${new Set(covered).size} topics`, coverage);

// 3. Content
const BANNED = [/lorem ipsum/i, /\bTODO\b/, /\bTBD\b/, /coming soon/i, /\bFIXME\b/, /placeholder text here/i, /\bXXX\b/, /insert .{0,20} here/i];
const content = [];
const strings = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);
for (const { file, data: d, body, text } of have) {
  const say = (m) => content.push(`${file}: ${m}`);
  const situation = wordCount(d.situation), theory = wordCount(body);
  if (situation < 80 || situation > 150) say(`situation has ${situation} words, needs 80 to 150`);
  if (theory < 500 || theory > 900) say(`theory has ${theory} words, needs 500 to 900`);
  if (!/<(Fig|Flow|Pair|Quad|Stack|Table)\b/.test(body)) say('theory has no visual');
  if (!/^## .*\b(not|skip|limits?|enough|careful|wrong)\b/im.test(body)) say('theory has no heading about when not to use the method');
  for (const key of ['situation', 'firstTry', 'case', 'practice', 'projectStep', 'fieldTask', 'videos', 'readings', 'reviewCards', 'objectives', 'summary']) if (!d[key] || d[key].length === 0) say(`missing ${key}`);
  if (d.reviewCards?.length < 3 || d.reviewCards?.length > 5) say('needs 3 to 5 review cards');
  for (const re of BANNED) if (re.test(text)) say(`placeholder text: ${re}`);
  if (/[—–]/.test(strings(d).join(' ') + body)) say('contains a long dash; the house style uses commas and full stops');
}
for (const p of walk(path.join(root, 'src')).filter((x) => /\.(astro|tsx?|css)$/.test(x))) for (const re of BANNED) if (re.test(fs.readFileSync(p, 'utf8'))) content.push(`${path.relative(root, p)}: placeholder text ${re}`);
if (released === 13 && /in production/i.test(fs.readFileSync(path.join(root, 'src/pages/path.astro'), 'utf8'))) content.push('path.astro still says "In production"');
report('content', content);

// 4. Base path and internal links
const links = [];
if (built) {
  const dist = path.join(root, 'dist');
  const html = walk(dist).filter((f) => f.endsWith('.html'));
  const ids = new Map();
  const idsOf = (f) => { if (!ids.has(f)) ids.set(f, new Set([...fs.readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))); return ids.get(f); };
  for (const file of html) {
    const page = path.relative(dist, file), text = fs.readFileSync(file, 'utf8');
    const refs = [...text.matchAll(/\s(?:href|src|component-url|renderer-url|before-hydration-url|poster|action)="([^"]*)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
    // Links handed to islands travel inside the props attribute.
    refs.push(...[...text.matchAll(/&quot;(?:href|review|project|settings|path|portfolio|home|projectHref|index)&quot;:\[0,&quot;(\/[^&]*)&quot;\]/g)].map((m) => m[1]));
    for (const ref of new Set(refs)) {
      if (/^(https?:|mailto:|data:)/.test(ref)) continue;
      if (ref.startsWith('#')) { if (ref.length > 1 && !idsOf(file).has(ref.slice(1))) links.push(`${page}: no element for ${ref}`); continue; }
      if (!ref.startsWith(`${base}/`)) { links.push(`${page}: "${ref}" is missing the base path`); continue; }
      const [p, hash] = ref.slice(base.length).split('#');
      const target = path.join(dist, p.split('?')[0], p.split('?')[0].endsWith('/') ? 'index.html' : '');
      if (!fs.existsSync(target)) links.push(`${page}: broken link ${ref}`);
      else if (hash && target.endsWith('.html') && !idsOf(target).has(hash)) links.push(`${page}: no element for ${ref}`);
    }
  }
  for (const f of walk(dist).filter((x) => x.endsWith('.css'))) for (const m of fs.readFileSync(f, 'utf8').matchAll(/url\(["']?(\/[^)"']+)/g)) if (!m[1].startsWith(`${base}/`)) links.push(`${path.relative(dist, f)}: ${m[1]} is missing the base path`);
  report(`base path and internal links: ${html.length} pages`, links);
}

// 5 and 6. Browser and persistence
let stats = { a11y: 0, consoleErrors: 0 };
if (built) { stats = await browserChecks(report); }

const line = `lessons ${have.length}/61 | topics ${new Set(covered).size}/118 | a11y ${stats.a11y} serious | console errors ${stats.consoleErrors}`;
console.log(problems.length ? `\nVERIFY FAIL | ${problems.length} problems | ${line}` : `\nVERIFY PASS | ${line}`);
process.exit(problems.length ? 1 : 0);
