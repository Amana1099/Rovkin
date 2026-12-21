// Pure logic for the inquiry endpoint: validation, spam checks and email formatting.
// Kept free of Netlify APIs so it can be unit tested with `node --test`.

export const SALES_TASKS = {
  sort: 'Sort and organize',
  production: 'Support production',
  move: 'Move materials',
  inspect: 'Inspect a facility',
  humanoid: 'Evaluate a humanoid robot',
  prosthetics: 'Robotic prosthetics (clinics)',
  other: 'Something else / not sure',
};
export const SERVICE_NEEDS = { repair: 'Repair or troubleshooting', maintenance: 'Maintenance planning' };

// field -> max length. Anything not listed is ignored.
const LIMITS = {
  path: 10, name: 100, email: 200, phone: 40, city: 100, message: 3000,
  task: 20, company: 120, practice: 120, facility: 60, what: 200, weight: 100, distance: 100,
  aisle: 100, route: 200, often: 100, budget: 60, timeline: 60,
  need: 20, make: 100, model: 100, usage: 100, fleet: 60,
  website: 500, started: 20,
};

const SALES_FIELDS = ['task', 'company', 'practice', 'facility', 'what', 'weight', 'distance', 'aisle', 'route', 'often', 'budget', 'timeline'];
const SERVICE_FIELDS = ['need', 'make', 'model', 'usage', 'fleet'];

const EMAIL_RE = /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[^\s@<>()",;]{2,}$/;

/** Strip control characters (keeps newlines in message), collapse to trimmed string. */
export function clean(value, { multiline = false } = {}) {
  if (value == null) return '';
  let s = Array.isArray(value) ? String(value[0] ?? '') : String(value);
  s = s.normalize('NFC');
  s = multiline ? s.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '') : s.replace(/[\u0000-\u001F\u007F]+/g, ' ');
  return s.trim();
}

/**
 * Validate a raw submission object.
 * Returns { ok: true, data } or { ok: false, errors } or { spam: true, reason }.
 */
export function validateInquiry(raw, { now = Date.now(), minFillMs = 3000 } = {}) {
  const input = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    const v = clean(raw?.[k], { multiline: k === 'message' });
    if (v.length > max) return { ok: false, errors: { [k]: `This field is too long (max ${max} characters).` } };
    input[k] = v;
  }

  // Spam signals: honeypot filled, or submitted faster than a person could type.
  if (input.website) return { spam: true, reason: 'honeypot' };
  if (input.started) {
    const t = Number(input.started);
    if (Number.isFinite(t) && now - t < minFillMs) return { spam: true, reason: 'too-fast' };
  }

  const errors = {};
  const path = input.path === 'service' ? 'service' : input.path === 'sales' ? 'sales' : null;
  if (!path) errors.path = 'Choose sales or service.';
  if (!input.name) errors.name = 'Enter your name.';
  if (!input.email && !input.phone) errors.email = 'Enter an email address or a phone number.';
  if (input.email && !EMAIL_RE.test(input.email)) errors.email = 'Enter a valid email address.';
  if (input.phone) {
    const digits = input.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15 || /[^\d\s().+\-x]/i.test(input.phone)) errors.phone = 'Enter a phone number with area code.';
  }
  if (!input.city) errors.city = 'Enter your city.';
  if (input.message.length < 10) errors.message = 'Add a short description (at least a sentence).';

  // Link stuffing is the most common spam pattern.
  const links = (input.message.match(/https?:\/\/|www\./gi) || []).length;
  if (links > 2) errors.message = 'Please include no more than two links.';

  if (path === 'sales') {
    if (input.task && !SALES_TASKS[input.task]) errors.task = 'Choose a task from the list.';
  }
  if (path === 'service') {
    if (input.need && !SERVICE_NEEDS[input.need]) errors.need = 'Choose an option from the list.';
    if (!input.make) errors.make = 'Enter the manufacturer.';
    if (!input.model) errors.model = 'Enter the model.';
  }
  if (Object.keys(errors).length) return { ok: false, errors };

  // Keep only fields relevant to the chosen path.
  const keep = ['path', 'name', 'email', 'phone', 'city', 'message', ...(path === 'sales' ? SALES_FIELDS : SERVICE_FIELDS)];
  const data = {};
  for (const k of keep) if (input[k]) data[k] = input[k];
  if (path === 'sales' && !data.task) data.task = 'other';
  if (path === 'service' && !data.need) data.need = 'repair';
  return { ok: true, data };
}

const LABELS = {
  path: 'Request', name: 'Name', email: 'Email', phone: 'Phone', city: 'City',
  task: 'Task', company: 'Company', practice: 'Clinic or practice', facility: 'Facility type',
  what: 'What moves', weight: 'How heavy', distance: 'Travel distance', aisle: 'Narrowest aisle',
  route: 'Inspection route', often: 'How often', budget: 'Budget', timeline: 'Timeline',
  need: 'Help needed', make: 'Make', model: 'Model', usage: 'Typical usage', fleet: 'Fleet size',
  message: 'Message',
};

const display = (k, v) =>
  k === 'path' ? (v === 'service' ? 'Service for a robot they own' : 'Find a robot for their business')
  : k === 'task' ? SALES_TASKS[v] || v
  : k === 'need' ? SERVICE_NEEDS[v] || v
  : v;

const escHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function formatEmail(data) {
  const kind = data.path === 'service' ? `Service: ${display('need', data.need)}` : `Sales: ${display('task', data.task)}`;
  const subject = `Website inquiry — ${kind} — ${data.name}, ${data.city}`.replace(/[\r\n]+/g, ' ').slice(0, 180);
  const rows = Object.keys(LABELS).filter((k) => data[k]).map((k) => [LABELS[k], display(k, data[k])]);
  const text = rows.map(([l, v]) => (l === 'Message' ? `\n${l}:\n${v}` : `${l}: ${v}`)).join('\n') +
    '\n\n— Sent from the inquiry form at rovkinrobotics.com. Reply directly to respond.';
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:15px;border-collapse:collapse">${rows
    .map(([l, v]) => `<tr><th align="left" valign="top" style="color:#101D29;white-space:nowrap">${escHtml(l)}</th><td style="white-space:pre-wrap">${escHtml(v)}</td></tr>`)
    .join('')}</table><p style="font-family:Arial,sans-serif;font-size:13px;color:#44535F">Sent from the inquiry form at rovkinrobotics.com.</p>`;
  return { subject, text, html, replyTo: data.email || undefined };
}

// Best-effort per-instance limiter. The authoritative limit is Netlify's rateLimit config;
// this only adds a second layer within a warm function instance.
export function createLimiter({ max = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const hits = new Map();
  return (key, now = Date.now()) => {
    const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
    list.push(now);
    hits.set(key, list);
    if (hits.size > 5000) hits.clear();
    return list.length <= max;
  };
}
