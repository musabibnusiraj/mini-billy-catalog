// Node.js 18+. Serve only public catalog files on the loopback interface.
import {createServer} from 'node:http';
import {readFileSync, writeFileSync} from 'node:fs';
const file = path => new URL(path, import.meta.url);
const catalog = JSON.parse(readFileSync(file('catalog.json'), 'utf8'));
const assets = new Set();
const ids = new Set();
for (const p of catalog.items) {
  if (!/^[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/.test(p.image) ||
      !p.image.startsWith(p.shop + '/') || !catalog.shops.some(s => s.id === p.shop) ||
      !p.id.startsWith(p.shop + '/') || ids.has(p.id) || !p.name || !p.category ||
      typeof p.trackStock !== 'boolean' || typeof p.unit !== 'string' ||
      ![p.priceMinor,p.costMinor].every(n => Number.isSafeInteger(n) && n >= 0)) {
    throw Error('Invalid catalog item ' + p.id);
  }
  const image = readFileSync(file(p.image));
  if (image.toString('ascii',8,12) !== 'WEBP') throw Error(p.image);
  assets.add(p.image);
  ids.add(p.id);
}
if (process.argv.includes('--build')) {
  writeFileSync(file('catalog.js'), 'window.catalog = ' + JSON.stringify(catalog).replaceAll('<', '\\u003c') + ';\n');
  console.log('Validated ' + ids.size + ' products and refreshed the offline browser.');
} else {
  const types = new Map([['index.html','text/html; charset=utf-8'],['catalog.js','text/javascript; charset=utf-8'],['catalog.json','application/json']]);
  const server = createServer((req,res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const path = url.pathname.slice(1) || 'index.html';
      if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end();
      if (path === 'api/products') {
        const filter = url.searchParams;
        const q = (filter.get('q') || '').trim().toLowerCase();
        const items = catalog.items.filter(p =>
          ['shop','id','category'].every(key => !filter.has(key) || filter.getAll(key).includes(p[key])) &&
          (p.name+' '+p.category).toLowerCase().includes(q));
        res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'});
        return res.end(JSON.stringify({...catalog,items}));
      }
      const type = types.get(path) || (assets.has(path) && 'image/webp');
      if (!type) return res.writeHead(404).end();
      const body = readFileSync(file(path));
      res.writeHead(200, {'Content-Type':type, 'Content-Length':body.length});
      res.end(body);
    } catch {
      res.writeHead(400).end();
    }
  });
  server.listen(Number(process.env.PORT ?? 4173), '127.0.0.1', () =>
    console.log('Mini Billy catalog at http://127.0.0.1:' + server.address().port));
}
