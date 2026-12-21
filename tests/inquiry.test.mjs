import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateInquiry, formatEmail, createLimiter } from '../netlify/lib/inquiry-core.mjs';
import handler from '../netlify/functions/inquiry.mjs';

const base = { path: 'sales', name: 'Pat Lee', email: 'pat@example.com', city: 'Riviera Beach', message: 'We move totes from receiving to packing all day.', started: String(Date.now() - 60000) };

test('valid sales inquiry passes and drops service fields', () => {
  const r = validateInquiry({ ...base, task: 'move', weight: '40 lb', make: 'X' });
  assert.equal(r.ok, true);
  assert.equal(r.data.task, 'move');
  assert.equal(r.data.make, undefined);
});
test('needs email or phone', () => {
  const r = validateInquiry({ ...base, email: '' });
  assert.equal(r.ok, false); assert.ok(r.errors.email);
  assert.equal(validateInquiry({ ...base, email: '', phone: '(561) 555-0100' }).ok, true);
});
test('rejects bad email, short phone, missing city', () => {
  const r = validateInquiry({ ...base, email: 'nope', phone: '123', city: '' });
  assert.ok(r.errors.email && r.errors.phone && r.errors.city);
});
test('service requires make and model', () => {
  const r = validateInquiry({ ...base, path: 'service' });
  assert.ok(r.errors.make && r.errors.model);
  assert.equal(validateInquiry({ ...base, path: 'service', make: 'Acme', model: 'A1', need: 'maintenance', fleet: '3' }).data.fleet, '3');
});
test('unknown task and path rejected', () => {
  assert.ok(validateInquiry({ ...base, task: 'hack' }).errors.task);
  assert.ok(validateInquiry({ ...base, path: 'x' }).errors.path);
});
test('length limits enforced', () => {
  assert.equal(validateInquiry({ ...base, message: 'a'.repeat(3001) }).ok, false);
});
test('honeypot and too-fast flagged as spam', () => {
  assert.equal(validateInquiry({ ...base, website: 'http://spam' }).spam, true);
  assert.equal(validateInquiry({ ...base, started: String(Date.now()) }).reason, 'too-fast');
});
test('link stuffing rejected', () => {
  assert.ok(validateInquiry({ ...base, message: 'http://a http://b http://c buy now' }).errors.message);
});
test('email formatting escapes HTML and strips header newlines', () => {
  const r = validateInquiry({ ...base, name: 'Pat\r\nBcc: x@y.com', message: '<script>alert(1)</script> hello there' });
  const m = formatEmail(r.data);
  assert.ok(!/[\r\n]/.test(m.subject));
  assert.ok(!m.html.includes('<script>'));
  assert.equal(m.replyTo, 'pat@example.com');
});
test('limiter blocks after max', () => {
  const lim = createLimiter({ max: 2, windowMs: 1000 });
  assert.equal(lim('a', 0), true); assert.equal(lim('a', 1), true); assert.equal(lim('a', 2), false); assert.equal(lim('a', 2000), true);
});

const post = (body, headers = {}) => new Request('https://rovkinrobotics.com/api/inquiry', { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) });

test('handler: GET reports not configured without env', async () => {
  delete process.env.RESEND_API_KEY;
  const r = await handler(new Request('https://rovkinrobotics.com/api/inquiry'), { ip: '1.1.1.1' });
  assert.deepEqual(await r.json(), { configured: false });
});
test('handler: valid POST without config returns 503 (no fake success)', async () => {
  const r = await handler(post(base), { ip: '2.2.2.2' });
  assert.equal(r.status, 503);
});
test('handler: invalid POST returns 422 with field errors', async () => {
  const r = await handler(post({ ...base, city: '' }), { ip: '3.3.3.3' });
  assert.equal(r.status, 422); assert.ok((await r.json()).errors.city);
});
test('handler: cross-origin POST rejected', async () => {
  const r = await handler(post(base, { origin: 'https://evil.example' }), { ip: '4.4.4.4' });
  assert.equal(r.status, 403);
});
test('handler: no-JS form post redirects to result page', async () => {
  const req = new Request('https://rovkinrobotics.com/api/inquiry', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(base) });
  const r = await handler(req, { ip: '5.5.5.5' });
  assert.equal(r.status, 303); assert.equal(r.headers.get('location'), '/contact/not-sent/');
});
test('handler: rate limit kicks in', async () => {
  let last;
  for (let i = 0; i < 7; i++) last = await handler(post(base), { ip: '9.9.9.9' });
  assert.equal(last.status, 429);
});
test('handler: configured POST sends via provider and returns ok', async () => {
  process.env.RESEND_API_KEY = 'test'; process.env.INQUIRY_FROM = 'Site <a@rovkinrobotics.com>'; process.env.INQUIRY_TO = 'sam@rovkinrobotics.com';
  const orig = globalThis.fetch; let sent;
  globalThis.fetch = async (url, opts) => { sent = { url, body: JSON.parse(opts.body) }; return new Response('{}', { status: 200 }); };
  try {
    const r = await handler(post(base), { ip: '6.6.6.6' });
    assert.equal(r.status, 200); assert.deepEqual(await r.json(), { ok: true });
    assert.equal(sent.body.reply_to, 'pat@example.com'); assert.deepEqual(sent.body.to, ['sam@rovkinrobotics.com']);
    globalThis.fetch = async () => new Response('{}', { status: 500 });
    assert.equal((await handler(post(base), { ip: '7.7.7.7' })).status, 502);
  } finally { globalThis.fetch = orig; delete process.env.RESEND_API_KEY; }
});
