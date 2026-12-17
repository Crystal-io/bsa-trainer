// Tiny static file server, no dependencies — needed because fetch() can't read
// questions.json over the file:// protocol.
//
// Root is the repo root (one level up), not this web/ folder: the question bank
// in content/questions.json is shared with the Expo app in app/, so the page
// fetches it from there instead of keeping its own copy.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const port = Number(process.env.PORT) || 8080;
const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.css': 'text/css' };

http.createServer((req, res) => {
  const reqPath = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(root, reqPath === '/' ? 'web/index.html' : reqPath);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(port, () => console.log(`BSA Trainer on http://localhost:${port}`));
