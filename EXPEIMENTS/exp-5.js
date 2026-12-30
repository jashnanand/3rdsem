const http = require('http');

let items = [{ id: 1, name: 'Item One' }];

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost:3001');
  const idMatch = url.pathname.match(/^\/items\/(\d+)$/);
  const id = idMatch ? Number(idMatch[1]) : null;

  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', () => {
    res.setHeader('Content-Type', 'application/json');

    if (url.pathname === '/items' && req.method === 'GET') {
      res.end(JSON.stringify(items));
    } else if (url.pathname === '/items' && req.method === 'POST') {
      const parsed = JSON.parse(body || '{}');
      const newItem = { id: Date.now(), name: parsed.name || 'Untitled' };
      items.push(newItem);
      res.statusCode = 201;
      res.end(JSON.stringify(newItem));
    } else if (id && req.method === 'PUT') {
      const parsed = JSON.parse(body || '{}');
      items = items.map((it) => (it.id === id ? { ...it, ...parsed } : it));
      res.end(JSON.stringify({ updatedId: id }));
    } else if (id && req.method === 'DELETE') {
      items = items.filter((it) => it.id !== id);
      res.end(JSON.stringify({ deletedId: id }));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: 'Not found' }));
    }
  });
});

server.listen(3001, () => console.log('REST server on http://localhost:3001'));