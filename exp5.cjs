//experiment 5 server.js
const http = require('http');

const PORT = 3005;

let items = [
  { id: 1, name: 'Node.js Book' },
  { id: 2, name: 'Laptop Stand' },
];
let nextId = 3;

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data, null, 2));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      if (!body.trim()) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = req.url.split('?')[0];
  const method = req.method;

  // GET / or /items - Read all items
  if (method === 'GET' && (urlPath === '/' || urlPath === '/items')) {
    return sendJson(res, 200, {
      message: 'GET request successful',
      items,
    });
  }

  // POST /items - Create a new item
  if (method === 'POST' && urlPath === '/items') {
    try {
      const body = await parseBody(req);
      if (!body.name || !String(body.name).trim()) {
        return sendJson(res, 400, { error: 'Field "name" is required' });
      }
      const newItem = {
        id: nextId++,
        name: String(body.name).trim(),
      };
      items.push(newItem);
      return sendJson(res, 201, {
        message: 'POST request successful',
        item: newItem,
      });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // Match /items/:id for PUT and DELETE
  const idMatch = urlPath.match(/^\/items\/(\d+)$/);
  if (idMatch) {
    const id = Number(idMatch[1]);
    const index = items.findIndex((item) => item.id === id);

    // PUT /items/:id - Update an item
    if (method === 'PUT') {
      if (index === -1) {
        return sendJson(res, 404, { error: 'Item not found' });
      }
      try {
        const body = await parseBody(req);
        if (!body.name || !String(body.name).trim()) {
          return sendJson(res, 400, { error: 'Field "name" is required' });
        }
        items[index].name = String(body.name).trim();
        return sendJson(res, 200, {
          message: 'PUT request successful',
          item: items[index],
        });
      } catch (err) {
        return sendJson(res, 400, { error: err.message });
      }
    }

    // DELETE /items/:id - Delete an item
    if (method === 'DELETE') {
      if (index === -1) {
        return sendJson(res, 404, { error: 'Item not found' });
      }
      const deleted = items.splice(index, 1)[0];
      return sendJson(res, 200, {
        message: 'DELETE request successful',
        deleted,
      });
    }
  }

  return sendJson(res, 404, { error: 'Route not found' });
});

server.listen(PORT, () => {
  console.log(`Exp 5 server running at http://localhost:${PORT}`);
});