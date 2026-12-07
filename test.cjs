/*const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { createServer } = require('./app.cjs');

test('versioned HTTP responses preserve the legacy status contract', async t => {
  const server = createServer().listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  const v1 = await (await fetch(base + '/v1/orders/42')).json();
  const v2 = await (await fetch(base + '/v2/orders/42')).json();
  const legacyDisplay = order => order.status.toUpperCase();
  assert.equal(legacyDisplay(v1), 'PAID');
  assert.deepEqual(v1.statusDetail, { code: 'paid', label: 'Paid' });
  assert.deepEqual(v2.status, v1.statusDetail);
});
*/

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { createServer } = require('./app.cjs');

test('versioned HTTP responses preserve the legacy status contract', async t => {
  const server = createServer().listen(0, '127.0.0.3');
  t.after(() => server.close());
  await once(server, 'listening');
  const base = 'http://127.0.0.3:' + server.address().port;
  const v1 = await (await fetch(base + '/v1/orders/42')).json();
  const v2 = await (await fetch(base + '/v2/orders/42')).json();
  const legacyDisplay = order => order.status.toUpperCase();
  assert.equal(legacyDisplay(v1), 'PAID');
  assert.deepEqual(v1.statusDetail, { code: 'paid', label: 'Paid' });
  assert.deepEqual(v2.status, v1.statusDetail);
});
