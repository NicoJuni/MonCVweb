// Ouvre l'ancien site tel qu'il était en ligne en 2026, sans rien installer : npm run archive
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = join(dirname(fileURLToPath(import.meta.url)), 'site-2026'), port = +(process.env.PORT || 3001);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.txt': 'text/plain; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.pdf': 'application/pdf' };

createServer((q, r) => {
  let u = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (u.includes('..')) { r.writeHead(400); return r.end() }
  if (u == '/') u = '/index.html'; else if (!extname(u)) u += '.html';
  // les pages sont dans « pret », les photos dans « public »
  const f = ['pret', 'public'].map(d => join(ICI, d, u)).find(x => existsSync(x) && statSync(x).isFile()) || join(ICI, 'pret/404.html');
  const c = readFileSync(f), e = { 'content-type': types[extname(f).toLowerCase()] || 'application/octet-stream', 'accept-ranges': 'bytes' }, m = (q.headers.range || '').match(/bytes=(\d+)-(\d*)/);
  if (m) { const a = +m[1], z = m[2] ? +m[2] : c.length - 1; r.writeHead(206, { ...e, 'content-range': `bytes ${a}-${z}/${c.length}` }); return r.end(c.subarray(a, z + 1)) }
  r.writeHead(f.endsWith('404.html') ? 404 : 200, e); r.end(c);
}).listen(port, () => console.log(`\nTon ancien site est visible ici : http://localhost:${port}\nCtrl+C pour arrêter.\n`));
