// POST /api/inquiry  — validates an inquiry and emails it to the business.
// GET  /api/inquiry  — reports whether email delivery is configured (no secrets exposed).
//
// Environment variables (Netlify → Site configuration → Environment variables, scope: Functions):
//   RESEND_API_KEY   API key from resend.com for a VERIFIED sending domain (rovkinrobotics.com)
//   INQUIRY_FROM     e.g.  Rovkin Robotics Website <inquiries@rovkinrobotics.com>
//   INQUIRY_TO       e.g.  sam@rovkinrobotics.com   (comma-separate for more than one)
// Until all three are set, POST returns 503 and the site offers mailto/phone instead. Nothing is faked.

import { validateInquiry, formatEmail, createLimiter } from '../lib/inquiry-core.mjs';

const limiter = createLimiter({ max: 5, windowMs: 10 * 60 * 1000 });
const env = (k) => (globalThis.Netlify?.env?.get(k) ?? process.env[k] ?? '').trim();

function deliveryConfig() {
  const key = env('RESEND_API_KEY');
  const from = env('INQUIRY_FROM');
  const to = env('INQUIRY_TO').split(',').map((s) => s.trim()).filter(Boolean);
  return { key, from, to, ready: Boolean(key && from && to.length) };
}

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

// No-JS form posts get a redirect to a static result page instead of JSON.
const redirect = (path) => new Response(null, { status: 303, headers: { Location: path, 'Cache-Control': 'no-store' } });

export default async (req, context) => {
  const cfg = deliveryConfig();

  if (req.method === 'GET') return json(200, { configured: cfg.ready });
  if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });

  const type = (req.headers.get('content-type') || '').toLowerCase();
  const wantsJson = type.includes('application/json');
  const fail = (status, body) => (wantsJson ? json(status, body) : redirect('/contact/not-sent/'));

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
    if (result.reason === 'honeypot') return wantsJson ? json(200, { ok: true }) : redirect('/contact/sent/');
    return fail(422, { errors: { message: 'That was quick. Please wait a few seconds and send again.' } });
  }
  if (!result.ok) return fail(422, { errors: result.errors });

  if (!cfg.ready) return fail(503, { error: 'Email delivery is not configured', configured: false });

  const mail = formatEmail(result.data);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${cfg.key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: cfg.from,
        to: cfg.to,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        ...(mail.replyTo ? { reply_to: mail.replyTo } : {}),
      }),
    });
    if (!res.ok) {
      // Log status only — never the visitor's details.
      console.error('Email provider rejected inquiry', res.status);
      return fail(502, { error: 'Delivery failed' });
    }
  } catch (err) {
    console.error('Email provider unreachable', err?.name);
    return fail(502, { error: 'Delivery failed' });
  }

  return wantsJson ? json(200, { ok: true }) : redirect('/contact/sent/');
};

export const config = {
  path: '/api/inquiry',
  method: ['GET', 'POST'],
  // Netlify-enforced limit per client IP. Confirm it shows under Functions after the first deploy.
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
