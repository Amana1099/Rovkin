// Pure logic for the inquiry endpoint: validation, spam checks, patient-data guard and email formatting.
// Kept free of Netlify APIs so it can be unit tested with `node --test`.

export const CATEGORIES = {
  'upper-limb': 'Upper-limb prosthetics',
  'lower-limb': 'Lower-limb prosthetics',
  'assistive-arms': 'Assistive robotic arms',
  'patient-transfer': 'Patient transfer',
  logistics: 'Hospital logistics',
  rehabilitation: 'Rehabilitation robotics',
  humanoids: 'Medical humanoids (pilot)',
  other: 'Something else or more than one',
};
export const PATHS = { facility: 'Facility procurement', manufacturer: 'Manufacturer partnership' };

// field -> max length. Anything not listed is ignored.
const LIMITS = {
  path: 20, name: 100, role: 100, organization: 120, email: 200, phone: 40, location: 100, message: 3000,
  facility: 60, category: 30, request: 60, timing: 40, quantity: 100,
  website: 200, line: 30, arrangement: 60,
  nophi: 5, fax: 500, started: 20,
};
const SHARED = ['path', 'name', 'role', 'organization', 'email', 'phone', 'location'];
const BY_PATH = {
  facility: ['facility', 'category', 'request', 'timing', 'quantity'],
  manufacturer: ['website', 'line', 'arrangement'],
};

const EMAIL_RE = /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[^\s@<>()",;]{2,}$/;

// Obvious signs of patient identifiers. This is a safety net, not a guarantee; site.js mirrors it.
const PATIENT_DATA = [
  /\b\d{3}-\d{2}-\d{4}\b/, // US Social Security number format
  /\b(?:d\.?o\.?b\.?|date of birth|birth ?date)\b/i,
  /\b(?:mrn|medical record (?:number|no\.?|#)|patient id|member id)\b/i,
  /\bpatient(?:['’]s)? (?:full )?name\b|\bpatient (?:is )?named\b/i,
];
export const looksLikePatientData = (s) => PATIENT_DATA.some((re) => re.test(s || ''));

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
  if (input.fax) return { spam: true, reason: 'honeypot' };
  if (input.started) {
    const t = Number(input.started);
    if (Number.isFinite(t) && now - t < minFillMs) return { spam: true, reason: 'too-fast' };
  }

  const errors = {};
  const path = Object.hasOwn(PATHS, input.path) ? input.path : null;
  if (!path) errors.path = 'Choose facility or manufacturer.';
  if (!input.name) errors.name = 'Enter your name.';
  if (!input.organization) errors.organization = 'Enter your organization.';
  if (!input.email) errors.email = 'Enter your business email.';
  else if (!EMAIL_RE.test(input.email)) errors.email = 'Enter a valid email address.';
  if (input.phone) {
    const digits = input.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15 || /[^\d\s().+\-x]/i.test(input.phone)) errors.phone = 'Enter a phone number with area code.';
  }
  if (!input.location) errors.location = 'Enter your city and state.';
  if (input.message.length < 10) errors.message = 'Add a short description (at least a sentence).';
  if (input.nophi !== 'yes') errors.nophi = 'Please confirm there is no patient information.';

  // Link stuffing is the most common spam pattern.
  const links = (input.message.match(/https?:\/\/|www\./gi) || []).length;
  if (links > 2) errors.message = 'Please include no more than two links.';
  if (looksLikePatientData(`${input.message}\n${input.quantity}`)) errors.message = 'This looks like it includes patient information. Please remove it and describe the need in general terms.';

  if (path === 'facility' && input.category && !Object.hasOwn(CATEGORIES, input.category)) errors.category = 'Choose a category from the list.';
  if (path === 'manufacturer' && input.line && !Object.hasOwn(CATEGORIES, input.line)) errors.line = 'Choose a category from the list.';
  if (Object.keys(errors).length) return { ok: false, errors };

  // Keep only fields relevant to the chosen path.
  const data = {};
  for (const k of [...SHARED, ...BY_PATH[path], 'message']) if (input[k]) data[k] = input[k];
  return { ok: true, data };
}

const LABELS = {
  path: 'Inquiry', name: 'Name', role: 'Role', organization: 'Organization', email: 'Email', phone: 'Phone', location: 'Location',
  facility: 'Facility type', category: 'Category', request: 'Request', timing: 'Timing', quantity: 'Quantity',
  website: 'Website', line: 'Product category', arrangement: 'Wants to discuss', message: 'Message',
};
const display = (k, v) => (k === 'path' ? PATHS[v] || v : k === 'category' || k === 'line' ? CATEGORIES[v] || v : v);
const escHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function formatEmail(data) {
  const topic = data.category || data.line;
  const subject = [PATHS[data.path], topic && CATEGORIES[topic], `${data.organization}, ${data.location}`]
    .filter(Boolean).join(' | ').replace(/[\r\n]+/g, ' ').slice(0, 180);
  const rows = Object.keys(LABELS).filter((k) => data[k]).map((k) => [LABELS[k], display(k, data[k])]);
  const text = rows.map(([l, v]) => (l === 'Message' ? `\n${l}:\n${v}` : `${l}: ${v}`)).join('\n') +
    '\n\nSent from the inquiry form at rovkinrobotics.com. Reply directly to respond.';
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
