// A plain server for dist/, to look at the page on this machine.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const T = { '.html': 'text/html; charset=utf-8', '.webp': 'image/webp' };
export const serve = port =>
  new Promise(ok => {
    const s = createServer(async (q, r) => {
      const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
      try {
        const b = await readFile(join('dist', p === '/' ? 'index.html' : p));
        r.writeHead(200, { 'content-type': T[extname(p) || '.html'] || 'application/octet-stream' }).end(b);
      } catch {
        r.writeHead(404).end('not here');
      }
    }).listen(port, '127.0.0.1', () => ok(s));
  });
if (process.argv[1]?.endsWith('serve.mjs'))
  (await serve(+process.env.PORT || 8080), console.log('http://localhost:' + (process.env.PORT || 8080)));
