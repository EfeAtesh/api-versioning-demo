const http = require('node:http');

function createServer() {
  return http.createServer((req, res) => {
    const match = req.method === 'GET' && /^\/v([12])\/orders\/(\d+)$/.exec(req.url);
    if (!match) {
      res.writeHead(404).end();
      return;
    }
    const [, version, id] = match;
    const statusDetail = { code: 'paid', label: 'Paid' };
    const body = version === '1'
      ? { id, status: 'paid', statusDetail }
      : { id, status: statusDetail };
    res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(body));
  });
}

if (require.main === module) {
  createServer().listen(3000, '127.0.0.1', () => console.log('http://localhost:3000/v1/orders/42'));
}

module.exports = { createServer };
