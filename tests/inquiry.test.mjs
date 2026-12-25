import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { getStore } from '@netlify/blobs';
import { BlobsServer } from '@netlify/blobs/server';
import { validateInquiry, formatInquiry, inquiryType, sourcePage, createLimiter, looksLikePatientData, CATEGORIES, PATHS, REQUESTS } from '../netlify/lib/inquiry-core.mjs';
import { validEndpoint, sendToFormspree } from '../netlify/lib/formspree.mjs';
import { once, tidy, fingerprint, memoryStore, blobStore } from '../netlify/lib/once.mjs';
import { categoryOptions, requestOptions } from '../src/content/categories.mjs';
import { inquiryForm } from '../src/partials.mjs';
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
  assert.deepEqual(categoryOptions, CATEGORIES);
  assert.deepEqual(requestOptions, REQUESTS);
  assert.deepEqual([...inquiryForm().matchAll(/name="path" value="(\w+)"/g)].map((m) => m[1]), Object.keys(PATHS));
});
test('general inquiry passes and drops facility and manufacturer fields', () => {
  const r = validateInquiry({ ...base, path: 'general', category: 'lower-limb', website: 'example.com' });
  assert.equal(r.ok, true); assert.equal(r.data.category, undefined); assert.equal(r.data.website, undefined);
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

// ---------- What Formspree receives
test('every field has a readable label, reply-to is the customer, and the subject says who, what and which organization', () => {
  const full = { role: 'Director', phone: '(561) 555-0100', facility: 'Hospital', category: 'lower-limb', request: 'Get a quote', timing: 'Researching', quantity: '2 units' };
  const m = formatInquiry(validateInquiry({ ...base, ...full }).data, { reference: 'RV-1', from: '/prosthetics/' });
  assert.equal(m.subject, 'Rovkin Robotics | Product inquiry | Lower-limb prosthetics | Example Clinic');
  assert.equal(m.email, 'pat@example.com');
  assert.deepEqual(m, {
    subject: m.subject, email: m.email, 'Inquiry type': 'Product inquiry', Sender: 'Healthcare facility or clinic',
    Name: 'Pat Lee', Role: 'Director', Organization: 'Example Clinic', Phone: '(561) 555-0100', Location: 'Jupiter, FL', 'Facility type': 'Hospital',
    Category: 'Lower-limb prosthetics', Request: 'Get a quote', Timing: 'Researching', Quantity: '2 units', Message: base.message, 'Started from': '/prosthetics/', Reference: 'RV-1',
  });
  const w = formatInquiry(validateInquiry({ ...maker, website: 'example.com', line: 'upper-limb', arrangement: 'Distribution' }).data);
  assert.equal(w.subject, 'Rovkin Robotics | Manufacturer inquiry | Upper-limb prosthetics | Example Devices');
  assert.equal(w.Website, 'example.com'); assert.equal(w['Product category'], 'Upper-limb prosthetics'); assert.equal(w['Wants to discuss'], 'Distribution');
});
test('a long organization name with a dash stays whole in the subject', () => {
  for (const organization of ['ROVKIN FORM TEST — DO NOT ACTION', 'Ö'.repeat(120)])
    assert.ok(formatInquiry(validateInquiry({ ...base, organization, category: 'prosthetics' }).data).subject.endsWith(` | ${organization}`));
});
test('subject stays on one line and carries no template codes', () => {
  const m = formatInquiry(validateInquiry({ ...base, organization: 'Clinic\r\nBcc: x@example.com {{ email }}' }).data);
  assert.ok(!/[\r\n{}]/.test(m.subject)); assert.match(m.subject, /^Rovkin Robotics \| Facility consultation \| Clinic/);
});
test('inquiry types cover consultations, products, service, manufacturers and general questions', () => {
  const type = (extra) => inquiryType(validateInquiry({ ...base, ...extra }).data);
  assert.deepEqual([{}, { category: 'other' }, { category: 'humanoids' }, { category: 'humanoids', request: REQUESTS.support }, { path: 'manufacturer' }, { path: 'general' }].map(type),
    ['Facility consultation', 'Facility consultation', 'Product inquiry', 'Service inquiry', 'Manufacturer inquiry', 'General inquiry']);
});
test('only a plain page path on this site is noted as the starting page', () => {
  assert.equal(sourcePage('/prosthetics/bionic-hands/'), '/prosthetics/bionic-hands/'); assert.equal(sourcePage('/'), '/');
  for (const v of ['https://evil.example/', '//evil.example/', '/a?email=x', '/<b>/', undefined, 5, `/${'a'.repeat(200)}/`]) assert.equal(sourcePage(v), '');
});
test('only a Formspree form address counts as set up', () => {
  assert.equal(validEndpoint('https://formspree.io/f/test'), 'https://formspree.io/f/test');
  for (const v of ['', undefined, 'http://formspree.io/f/test', 'https://formspree.io/', 'https://formspree.io.evil.example/f/test', 'https://evil.example/f/test', 'https://formspree.io/f/a/../b']) assert.equal(validEndpoint(v), '');
});
test('no real form address is committed, because this repository is public', async () => {
  const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { encoding: 'utf8' }).split('\n').filter((f) => /\.(m?js|cjs|json|toml|md|html|example)$/.test(f));
  for (const f of files) assert.doesNotMatch(await readFile(f, 'utf8').catch(() => ''), /formspree\.io\/f\/[A-Za-z0-9]{6,}/, f);
});
test('Formspree answers: only its own ok:true is a success', async () => {
  const orig = globalThis.fetch;
  const answer = async (f, opts) => { globalThis.fetch = f; try { return (await sendToFormspree('https://formspree.io/f/test', {}, opts)).state; } finally { globalThis.fetch = orig; } };
  const R = (status, body, headers) => async () => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status, headers });
  assert.equal(await answer(R(200, { ok: true, next: '/thanks' })), 'sent');
  assert.equal(await answer(R(200, { ok: true, errors: [{ code: 'EMPTY' }] })), 'failed');
  assert.equal(await answer(R(200, { errors: [{ code: 'BLOCKED' }] })), 'failed');
  for (const status of [400, 403, 404, 422, 429, 500, 503]) assert.equal(await answer(R(status, { error: 'x' })), 'failed', String(status));
  assert.equal(await answer(R(302, '', { location: 'https://formspree.io/thanks' })), 'failed');
  for (const f of [R(200, '<html>Thanks</html>'), R(200, {}), R(502, ''), R(504, '')]) assert.equal(await answer(f), 'unconfirmed');
  const lost = (code) => async () => { throw Object.assign(new TypeError('fetch failed'), { cause: { code } }); };
  assert.equal(await answer(lost('ENOTFOUND')), 'failed'); assert.equal(await answer(lost('ECONNRESET')), 'unconfirmed');
  const hang = (_, o) => new Promise((_ok, no) => { const open = setTimeout(no, 5000); o.signal.addEventListener('abort', () => { clearTimeout(open); no(o.signal.reason); }); });
  assert.equal(await answer(hang, { timeoutMs: 30 }), 'unconfirmed');
});

// ---------- One inquiry, one delivery
const fast = { waitMs: 600, stepMs: 10 };
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function sharedStore() {
  const token = 'local', siteID = 'site', server = new BlobsServer({ directory: await mkdtemp(join(tmpdir(), 'blobs-')), token });
  const { port } = await server.start(); const edgeURL = `http://localhost:${port}`;
  return { store: blobStore(getStore({ name: 'inquiries', siteID, token, edgeURL, uncachedEdgeURL: edgeURL, consistency: 'strong' })), stop: () => server.stop() };
}
for (const [label, make] of [['memory', async () => ({ store: memoryStore(), stop() {} })], ['Netlify Blobs', sharedStore]]) {
  test(`one delivery per inquiry (${label})`, async () => {
    const { store, stop } = await make();
    try {
      let n = 0; const send = (state) => async () => { n++; await pause(120); return { state }; };
      // The repeats arrive while the first is still being sent. Netlify's local storage server can't settle two writes in the same instant.
      const first = once(store, 'a', send('sent'), fast); while (!n) await pause(2);
      const five = await Promise.all([first, ...Array.from({ length: 4 }, () => once(store, 'a', send('sent'), fast))]);
      assert.equal(n, 1); assert.ok(five.every((r) => r.state === 'sent')); assert.equal(five.filter((r) => r.repeat).length, 4);
      // A certain failure can be retried. An uncertain one is never sent again.
      n = 0; await once(store, 'b', send('failed'), fast); assert.equal((await once(store, 'b', send('sent'), fast)).state, 'sent'); assert.equal(n, 2);
      n = 0; await once(store, 'c', send('unconfirmed'), fast); assert.equal((await once(store, 'c', send('sent'), fast)).state, 'unconfirmed'); assert.equal(n, 1);
      // Across midnight it is still the same inquiry. A day later it may be sent again, and old records go.
      const t = Date.now(), at = (ms) => ({ ...fast, now: () => ms });
      const late = Date.parse(new Date(t).toISOString().slice(0, 10)) + 23.9 * 3600e3;
      n = 0; await once(store, 'd', send('sent'), at(late)); await once(store, 'd', send('sent'), at(late + 3600e3)); assert.equal(n, 1);
      await once(store, 'd', send('sent'), at(late + 25 * 3600e3)); assert.equal(n, 2);
      const on = (ms, k) => store.read(`${new Date(ms).toISOString().slice(0, 10)}/${k}`);
      await tidy(store, late); assert.equal((await on(t, 'a')).state, 'sent');
      await tidy(store, late + 96 * 3600e3); for (const [ms, k] of [[t, 'a'], [t, 'b'], [t, 'c'], [late, 'd'], [late + 25 * 3600e3, 'd']]) assert.equal(await on(ms, k), null);
    } finally { await stop(); }
  });
}
test('the stored record has no inquiry text, and any changed detail makes a new inquiry', async () => {
  const seen = []; const store = memoryStore(); const claim = store.claim; store.claim = (k, v) => { seen.push(k, JSON.stringify(v)); return claim(k, v); };
  const { data } = validateInquiry(base); const print = fingerprint('key', data);
  await once(store, print, async () => ({ state: 'sent' }), fast);
  assert.match(seen[0], /^\d{4}-\d\d-\d\d\/[0-9a-f]{64}$/); assert.deepEqual(Object.keys(JSON.parse(seen[1])), ['state', 'at']);
  assert.notEqual(print, fingerprint('key', { ...data, message: `${data.message}!` })); assert.notEqual(print, fingerprint('other', data));
});
test('limiter blocks after max', () => {
  const lim = createLimiter({ max: 2, windowMs: 1000 });
  assert.equal(lim('a', 0), true); assert.equal(lim('a', 1), true); assert.equal(lim('a', 2), false); assert.equal(lim('a', 2000), true);
});

// ---------- Endpoint
const URL_ = 'https://rovkinrobotics.com/api/inquiry';
const post = (body, headers = {}) => new Request(URL_, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) });
const formPost = (body) => new Request(URL_, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(body) });
const ENDPOINT = 'https://formspree.io/f/test';
const yes = () => Response.json({ ok: true });
let count = 0;
/** A new inquiry each time, so one test never counts as a repeat of another. */
const fresh = (b = base) => ({ ...b, organization: `${b.organization} ${++count}` });
/** Run fn with sending set up and Formspree replaced by `reply`. Nothing leaves this machine. */
async function withFormspree(reply, fn) {
  process.env.FORMSPREE_ENDPOINT = ENDPOINT;
  const orig = globalThis.fetch, { log, error } = console; const sent = [], logs = [];
  console.log = console.error = (...a) => logs.push(a.join(' '));
  globalThis.fetch = async (url, opts) => { sent.push({ url, headers: opts.headers, body: JSON.parse(opts.body) }); return reply(sent.length); };
  try { await fn(sent, logs); } finally { globalThis.fetch = orig; Object.assign(console, { log, error }); delete process.env.FORMSPREE_ENDPOINT; }
}

test('endpoint: GET says whether sending is set up and never shows the address', async () => {
  const get = async () => (await handler(new Request(URL_), { ip: '1.1.1.1' })).text();
  assert.equal(await get(), '{"configured":false}');
  await withFormspree(yes, async () => assert.equal(await get(), '{"configured":true}'));
  process.env.FORMSPREE_ENDPOINT = 'https://example.com/f/test';
  try { assert.equal(await get(), '{"configured":false}'); } finally { delete process.env.FORMSPREE_ENDPOINT; }
});
test('endpoint: valid POST without setup returns 503 (no fake success)', async () => {
  const r = await handler(post(base), { ip: '2.2.2.2' });
  assert.equal(r.status, 503); assert.equal((await r.json()).reason, 'unavailable');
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
test('endpoint: facility, manufacturer and general inquiries reach Rovkin’s own form', async () => {
  await withFormspree(yes, async (sent) => {
    for (const [body, ip] of [[fresh(), '6.6.6.1'], [fresh(maker), '6.6.6.2'], [fresh({ ...base, path: 'general' }), '6.6.6.3']]) {
      const r = await handler(post(body), { ip }), b = await r.json();
      assert.equal(r.status, 200); assert.equal(b.ok, true); assert.match(b.reference, /^RV-[0-9A-F]{8}$/);
      assert.equal(sent.at(-1).body.Reference, b.reference); assert.equal(sent.at(-1).body.Organization, body.organization);
    }
    assert.equal(sent.length, 3); assert.ok(sent.every((s) => s.url === ENDPOINT && s.headers.Accept === 'application/json'));
  });
});
test('endpoint: failures are reported and can be retried', async () => {
  await withFormspree((n) => (n === 1 ? new Response('{}', { status: 429 }) : yes()), async (sent) => {
    const body = fresh(); const r = await handler(post(body), { ip: '7.7.7.1' });
    assert.equal(r.status, 502); assert.equal((await r.json()).reason, 'failed');
    assert.equal((await handler(post(body), { ip: '7.7.7.1' })).status, 200); assert.equal(sent.length, 2);
  });
});
test('endpoint: an uncertain delivery is not repeated, even on retry', async () => {
  await withFormspree(() => { throw Object.assign(new Error('late'), { name: 'TimeoutError' }); }, async (sent) => {
    const body = fresh();
    for (let i = 0; i < 2; i++) { const r = await handler(post(body), { ip: '7.7.7.2' }); assert.equal(r.status, 504); assert.equal((await r.json()).reason, 'unconfirmed'); }
    assert.equal(sent.length, 1);
    assert.equal((await handler(formPost({ ...body, started: '' }), { ip: '7.7.7.2' })).headers.get('location'), '/contact/not-confirmed/');
  });
});
test('endpoint: the same inquiry sent twice at once is delivered once', async () => {
  await withFormspree(yes, async (sent) => {
    const body = fresh(); const [a, b] = await Promise.all([1, 2].map(() => handler(post(body), { ip: '7.7.7.3' })));
    assert.deepEqual([a.status, b.status], [200, 200]); assert.equal(sent.length, 1);
  });
});
test('endpoint: the log counts inquiries without any visitor details', async () => {
  await withFormspree(yes, async (_, logs) => {
    await handler(post({ ...fresh(), category: 'lower-limb', from: '/prosthetics/' }), { ip: '7.7.7.4' });
    const line = JSON.parse(logs.at(-1));
    assert.equal(line.result, 'sent'); assert.equal(line.type, 'Product inquiry'); assert.equal(line.category, 'lower-limb'); assert.equal(line.from, '/prosthetics/');
    for (const v of [base.name, base.email, base.location, base.message, 'Example Clinic', '/f/test']) assert.ok(!logs.join().includes(v), v);
  });
});
test('endpoint: patient data and honeypot posts are never forwarded', async () => {
  await withFormspree(yes, async (sent) => {
    assert.equal((await handler(post({ ...base, message: 'Patient name: J. Doe, DOB 4/2/1961' }), { ip: '8.8.8.1' })).status, 422);
    assert.equal((await handler(post({ ...base, fax: '1' }), { ip: '8.8.8.2' })).status, 200);
    assert.equal(sent.length, 0);
  });
});
test('endpoint: form post without JavaScript redirects to an honest result page', async () => {
  // Without JavaScript every field group is visible, so empty values for the other paths arrive too.
  const plain = { ...fresh(), started: '', from: '', website: '', line: '', arrangement: '' };
  let r = await handler(formPost(plain), { ip: '5.5.5.1' });
  assert.equal(r.status, 303); assert.equal(r.headers.get('location'), '/contact/not-sent/');
  await withFormspree(yes, async (sent) => {
    for (let i = 0; i < 2; i++) { r = await handler(formPost(plain), { ip: '5.5.5.2' }); assert.equal(r.headers.get('location'), '/contact/sent/'); }
    assert.equal(sent.length, 1);
  });
});
