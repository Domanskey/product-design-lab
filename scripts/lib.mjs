import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import YAML from 'yaml';
import { base } from '../site.config.mjs';

export const root = path.resolve(import.meta.dirname, '..');
export const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
export function curriculum() {
  const src = read('src/data/curriculum.ts');
  const released = Number(src.match(/releasedModules = (\d+)/)[1]);
  const lessons = [...src.matchAll(/\{ id: '([\d.]+)', slug: '([^']+)', title: ("(?:[^"\\]|\\.)*"), topics: \[([^\]]*)\]/g)].map((m) => ({ id: m[1], module: Number(m[1].split('.')[0]), slug: m[2], title: JSON.parse(m[3]), topics: [...m[4].matchAll(/'([^']+)'/g)].map((x) => x[1]) }));
  return { released, lessons };
}
export function lessonFiles() {
  const dir = path.join(root, 'src/content/lessons');
  return fs.readdirSync(dir).filter((f) => f.endsWith('.mdx')).map((file) => {
    const text = fs.readFileSync(path.join(dir, file), 'utf8');
    const [, front, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    return { file, data: YAML.parse(front), body, text };
  });
}
export const wordCount = (s) => s.replace(/<[^>]+>/g, ' ').replace(/[{}[\]"`#*|]/g, ' ').split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
export function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}
/** Serve the built site the way GitHub Pages does: under the base path, with a 404 page. */
export async function serve(port = 4391) {
  const child = spawn(process.execPath, [path.join(root, 'scripts/serve.mjs'), String(port)], { stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((resolve, reject) => { child.stdout.once('data', resolve); child.once('exit', () => reject(new Error('Preview server stopped'))); });
  return { url: `http://localhost:${port}${base}`, stop: () => child.kill() };
}
