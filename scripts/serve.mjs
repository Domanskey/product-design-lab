import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { base } from '../site.config.mjs';

const dist = path.resolve(import.meta.dirname, '../dist');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff' };
http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = url.startsWith(`${base}/`) ? path.join(dist, url.slice(base.length)) : null;
  if (file && !file.startsWith(dist)) file = null;
  if (file && url.endsWith('/')) file = path.join(file, 'index.html');
  const ok = file && fs.existsSync(file) && fs.statSync(file).isFile();
  const send = ok ? file : path.join(dist, '404.html');
  res.writeHead(ok ? 200 : 404, { 'content-type': types[path.extname(send)] ?? 'application/octet-stream' });
  fs.createReadStream(send).pipe(res);
}).listen(Number(process.argv[2] ?? 4391), () => console.log('ready'));
