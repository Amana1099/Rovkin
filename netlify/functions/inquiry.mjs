// POST /api/inquiry  checks an inquiry and passes it to Rovkin's own Formspree form, which emails it to the business.
// GET  /api/inquiry  says whether sending is set up (no addresses or secrets exposed).
//
// Environment variable (Netlify → Site configuration → Environment variables):
//   FORMSPREE_ENDPOINT   the form's address, https://formspree.io/f/…   Never commit it: this repository is public.
// Until it is set, POST returns 503 and the site asks visitors to call. Nothing is faked.

import { getStore } from '@netlify/blobs';
import { validateInquiry, formatInquiry, inquiryType, sourcePage, createLimiter } from '../lib/inquiry-core.mjs';
import { validEndpoint, sendToFormspree } from '../lib/formspree.mjs';
import { once, tidy, fingerprint, reference, memoryStore, blobStore } from '../lib/once.mjs';

const limiter = createLimiter({ max: 5, windowMs: 10 * 60 * 1000 });
const env = (k) => (globalThis.Netlify?.env?.get(k) ?? process.env[k] ?? '').trim();
const endpoint = () => validEndpoint(env('FORMSPREE_ENDPOINT'));

// One-time delivery needs a record that every running copy of this function shares. Local runs use memory instead.
const memory = memoryStore();
function openStore(context) {
  try { return blobStore(getStore({ name: `inquiries-${context?.deploy?.context || 'local'}`, consistency: 'strong' })); } catch { return memory; }
}

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

// No-JS form posts get a redirect to a static result page instead of JSON.
const NOT_SENT = '/contact/not-sent/', NOT_CONFIRMED = '/contact/not-confirmed/', SENT = '/contact/sent/';
const redirect = (path) => new Response(null, { status: 303, headers: { Location: path, 'Cache-Control': 'no-store' } });

export default async (req, context) => {
  const url = endpoint();

  if (req.method === 'GET') return json(200, { configured: Boolean(url) });
  if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });

  const type = (req.headers.get('content-type') || '').toLowerCase();
  const wantsJson = type.includes('application/json');
  const fail = (status, body) => (wantsJson ? json(status, body) : redirect(body.reason === 'unconfirmed' ? NOT_CONFIRMED : NOT_SENT));

  // Reject oversized bodies before parsing.
  const len = Number(req.headers.get('content-length') || 0);
  if (len > 20_000) return fail(413, { error: 'Too large' });

  // Same-origin check (browsers send Origin on POST). Blocks cross-site form posting.
  const origin = req.headers.get('origin');
  if (origin) {
    const host = new URL(req.url).host;
    try { if (new URL(origin).host !== host) return fail(403, { error: 'Forbidden' }); } catch { return fail(403, { error: 'Forbidden' }); }
  }

  const ip = context?.ip || req.headers.get('x-nf-client-connection-ip') || 'unknown';
  if (!limiter(ip)) return fail(429, { error: 'Too many requests' });

  let raw;
  try {
    if (wantsJson) raw = await req.json();
    else if (type.includes('application/x-www-form-urlencoded') || type.includes('multipart/form-data')) {
      raw = Object.fromEntries((await req.formData()).entries());
    } else return fail(415, { error: 'Unsupported content type' });
  } catch {
    return fail(400, { error: 'Bad request' });
  }

  const result = validateInquiry(raw);
  if (result.spam) {
    // Honeypot: a person can't see that field, so quietly accept and drop.
    if (result.reason === 'honeypot') return wantsJson ? json(200, { ok: true }) : redirect(SENT);
    return fail(422, { errors: { message: 'That was quick. Please wait a few seconds and send again.' } });
  }
  if (!result.ok) return fail(422, { errors: result.errors });

  if (!url) return fail(503, { error: 'Online sending is not set up', reason: 'unavailable' });

  const print = fingerprint(url, result.data);
  const ref = reference(print);
  const from = sourcePage(raw.from);
  const send = () => sendToFormspree(url, formatInquiry(result.data, { reference: ref, from }), { origin: new URL(req.url).origin });
  let store = openStore(context);
  let outcome;
  try {
    outcome = await once(store, print, send);
  } catch (err) {
    // The shared record is unreachable. A lost inquiry is worse, so rely on this copy's own memory.
    console.error('Inquiry record unavailable', err?.name);
    store = memory;
    outcome = await once(store, print, send);
  }

  // For counting only: no names, contact details or message text.
  const line = JSON.stringify({ event: 'inquiry', result: outcome.state, repeat: Boolean(outcome.repeat), why: outcome.why, type: inquiryType(result.data), category: result.data.category || result.data.line, from, reference: ref, record: store === memory ? 'memory' : 'shared' });
  if (outcome.state === 'sent') console.log(line); else console.error(line);

  if (outcome.state === 'sent') {
    if (!outcome.repeat) await tidy(store).catch(() => {});
    return wantsJson ? json(200, { ok: true, reference: ref }) : redirect(SENT);
  }
  return outcome.state === 'unconfirmed'
    ? fail(504, { error: 'Delivery could not be confirmed', reason: 'unconfirmed', reference: ref })
    : fail(502, { error: 'Delivery failed', reason: 'failed', reference: ref });
};

export const config = {
  path: '/api/inquiry',
  method: ['GET', 'POST'],
  // Netlify-enforced limit per client IP. Confirm it shows under Functions after the first deploy.
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
