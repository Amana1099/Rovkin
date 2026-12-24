import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateInquiry, formatEmail, createLimiter, looksLikePatientData, CATEGORIES } from '../netlify/lib/inquiry-core.mjs';
import { categoryOptions } from '../src/content/categories.mjs';
import handler from '../netlify/functions/inquiry.mjs';

const base = {
  path: 'facility', name: 'Pat Lee', role: 'Director of Rehabilitation', organization: 'Example Clinic', email: 'pat@example.com',
  location: 'Jupiter, FL', message: 'We want to compare microprocessor knees for our clinic.', nophi: 'yes', started: String(Date.now() - 60000),
};
const maker = { ...base, path: 'manufacturer', organization: 'Example Devices', message: 'We make powered prosthetic wrists and want US distribution.' };

// ---------- Validation
test('facility inquiry passes and drops manufacturer fields', () => {
  const r = validateInquiry({ ...base, category: 'lower-limb', quantity: '2 units', website: 'example.com', arrangement: 'Distribution' });
  assert.equal(r.ok, true);
  assert.equal(r.data.category, 'lower-limb');
  assert.equal(r.data.quantity, '2 units');
  assert.equal(r.data.website, undefined);
  assert.equal(r.data.arrangement, undefined);
});
test('manufacturer inquiry passes and drops facility fields', () => {
  const r = validateInquiry({ ...maker, website: 'example.com', line: 'upper-limb', arrangement: 'Distribution', facility: 'Hospital' });
  assert.equal(r.ok, true);
  assert.equal(r.data.website, 'example.com');
  assert.equal(r.data.line, 'upper-limb');
  assert.equal(r.data.facility, undefined);
});
test('required fields are enforced', () => {
  const r = validateInquiry({ path: 'facility', started: base.started });
  assert.deepEqual(Object.keys(r.errors).sort(), ['email', 'location', 'message', 'name', 'nophi', 'organization']);
});
test('rejects bad email and short phone, accepts a good phone', () => {
  const r = validateInquiry({ ...base, email: 'nope', phone: '123' });
  assert.ok(r.errors.email && r.errors.phone);
  assert.equal(validateInquiry({ ...base, phone: '(561) 555-0100' }).ok, true);
});
test('unknown path and category rejected', () => {
  assert.ok(validateInquiry({ ...base, path: 'x' }).errors.path);
  assert.ok(validateInquiry({ ...base, path: 'constructor' }).errors.path);
  assert.ok(validateInquiry({ ...base, category: 'hack' }).errors.category);
  assert.ok(validateInquiry({ ...maker, line: 'toString' }).errors.line);
});
test('length limits enforced', () => {
  assert.ok(validateInquiry({ ...base, message: 'a'.repeat(3001) }).errors.message);
});
test('link stuffing rejected', () => {
  assert.ok(validateInquiry({ ...base, message: 'http://a http://b http://c buy now' }).errors.message);
});
test('honeypot and too-fast flagged as spam', () => {
  assert.equal(validateInquiry({ ...base, fax: '555' }).reason, 'honeypot');
  assert.equal(validateInquiry({ ...base, started: String(Date.now()) }).reason, 'too-fast');
});
test('form categories match what the server accepts', () => {
  assert.deepEqual(Object.keys(categoryOptions), Object.keys(CATEGORIES));
});

// ---------- Patient-information guard
test('patient confirmation is required', () => {
  assert.ok(validateInquiry({ ...base, nophi: '' }).errors.nophi);
  assert.ok(validateInquiry({ ...base, nophi: 'no' }).errors.nophi);
});
test('obvious patient identifiers are refused', () => {
  for (const s of ['Needs a knee, DOB 4/2/1961', 'date of birth is 1961', 'MRN 0012345 needs a socket', 'Medical record number 55', 'SSN 123-45-6789', 'Patient name: J. Doe', 'the patient’s full name is on file', 'Patient ID 4431'])
    assert.ok(validateInquiry({ ...base, message: s }).errors.message, s);
  assert.ok(validateInquiry({ ...base, quantity: 'MRN 0012345' }).errors.message);
});
test('ordinary business messages are not mistaken for patient data', () => {
  for (const s of ['We see about 40 patients a month and want two demo hands.', 'Patient transfer platform for our CT suite, 2 units.', 'Call me at 561-555-0100 after the board meeting.', 'Budget cycle is 2026-2027. We need a quote by March.'])
    assert.equal(looksLikePatientData(s), false, s);
});

// ---------- Email
test('email escapes HTML, strips header newlines and uses readable labels', () => {
  const r = validateInquiry({ ...base, category: 'lower-limb', organization: 'Clinic\r\nBcc: x@example.com', message: '<script>alert(1)</script> hello there' });
  const m = formatEmail(r.data);
  assert.ok(!/[\r\n]/.test(m.subject));
  assert.match(m.subject, /^Facility procurement \| Lower-limb prosthetics \| Clinic/);
  assert.ok(!m.html.includes('<script>'));
  assert.match(m.text, /Category: Lower-limb prosthetics/);
  assert.equal(m.replyTo, 'pat@example.com');
});
test('limiter blocks after max', () => {
  const lim = createLimiter({ max: 2, windowMs: 1000 });
  assert.equal(lim('a', 0), true); assert.equal(lim('a', 1), true); assert.equal(lim('a', 2), false); assert.equal(lim('a', 2000), true);
});

// ---------- Endpoint
const URL_ = 'https://rovkinrobotics.com/api/inquiry';
const post = (body, headers = {}) => new Request(URL_, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) });
const formPost = (body) => new Request(URL_, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(body) });
/** Run fn with delivery configured and the email provider replaced by `reply`. */
async function withProvider(reply, fn) {
  Object.assign(process.env, { RESEND_API_KEY: 'test', INQUIRY_FROM: 'Site <a@rovkinrobotics.com>', INQUIRY_TO: 'sam@rovkinrobotics.com' });
  const orig = globalThis.fetch; const sent = [];
  globalThis.fetch = async (url, opts) => { sent.push({ url, body: JSON.parse(opts.body) }); return reply(); };
  try { await fn(sent); } finally { globalThis.fetch = orig; for (const k of ['RESEND_API_KEY', 'INQUIRY_FROM', 'INQUIRY_TO']) delete process.env[k]; }
}

test('endpoint: GET reports not configured without env', async () => {
  assert.deepEqual(await (await handler(new Request(URL_), { ip: '1.1.1.1' })).json(), { configured: false });
});
test('endpoint: valid POST without config returns 503 (no fake success)', async () => {
  assert.equal((await handler(post(base), { ip: '2.2.2.2' })).status, 503);
});
test('endpoint: invalid POST returns 422 with field errors', async () => {
  const r = await handler(post({ ...base, organization: '' }), { ip: '3.3.3.3' });
  assert.equal(r.status, 422); assert.ok((await r.json()).errors.organization);
});
test('endpoint: cross-origin POST rejected', async () => {
  assert.equal((await handler(post(base, { origin: 'https://evil.example' }), { ip: '4.4.4.4' })).status, 403);
});
test('endpoint: rate limit kicks in', async () => {
  let last;
  for (let i = 0; i < 7; i++) last = await handler(post(base), { ip: '9.9.9.9' });
  assert.equal(last.status, 429);
});
test('endpoint: facility and manufacturer inquiries are sent, and provider failure is reported', async () => {
  await withProvider(() => new Response('{}', { status: 200 }), async (sent) => {
    for (const [body, ip] of [[base, '6.6.6.1'], [maker, '6.6.6.2']]) {
      const r = await handler(post(body), { ip });
      assert.equal(r.status, 200); assert.deepEqual(await r.json(), { ok: true });
    }
    assert.equal(sent.length, 2);
    assert.equal(sent[0].body.reply_to, 'pat@example.com');
    assert.deepEqual(sent[0].body.to, ['sam@rovkinrobotics.com']);
    assert.match(sent[1].body.subject, /^Manufacturer partnership/);
  });
  await withProvider(() => new Response('{}', { status: 500 }), async () => {
    assert.equal((await handler(post(base), { ip: '7.7.7.7' })).status, 502);
  });
});
test('endpoint: patient data and honeypot posts are never forwarded', async () => {
  await withProvider(() => new Response('{}', { status: 200 }), async (sent) => {
    assert.equal((await handler(post({ ...base, message: 'Patient name: J. Doe, DOB 4/2/1961' }), { ip: '8.8.8.1' })).status, 422);
    assert.equal((await handler(post({ ...base, fax: '1' }), { ip: '8.8.8.2' })).status, 200);
    assert.equal(sent.length, 0);
  });
});
test('endpoint: form post without JavaScript redirects to an honest result page', async () => {
  // Without JavaScript both field groups are visible, so empty values for the other path arrive too.
  const plain = { ...base, started: '', website: '', line: '', arrangement: '' };
  let r = await handler(formPost(plain), { ip: '5.5.5.1' });
  assert.equal(r.status, 303); assert.equal(r.headers.get('location'), '/contact/not-sent/');
  await withProvider(() => new Response('{}', { status: 200 }), async (sent) => {
    r = await handler(formPost(plain), { ip: '5.5.5.2' });
    assert.equal(r.headers.get('location'), '/contact/sent/'); assert.equal(sent.length, 1);
  });
});
