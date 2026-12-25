// Hands a checked inquiry to Rovkin's own Formspree form and reports what really happened.

const ENDPOINT = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]{4,40}$/;
export const validEndpoint = (url) => (ENDPOINT.test(url || '') ? url : '');

// The request never left, so the inquiry can't have arrived.
const NEVER_LEFT = ['ENOTFOUND', 'EAI_AGAIN', 'ECONNREFUSED', 'EHOSTUNREACH', 'ENETUNREACH', 'UND_ERR_CONNECT_TIMEOUT'];

/** Returns { state: 'sent' | 'failed' | 'unconfirmed', why }. "sent" needs Formspree's own { ok: true }. */
export async function sendToFormspree(url, fields, { timeoutMs = 8000, origin } = {}) {
  let res, body;
  try {
    res = await fetch(url, {
      method: 'POST',
      redirect: 'manual',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...(origin ? { Origin: origin, Referer: `${origin}/contact/` } : {}) },
      body: JSON.stringify(fields),
      signal: AbortSignal.timeout(timeoutMs),
    });
    body = await res.text();
  } catch (err) {
    const why = err?.cause?.code || err?.name || 'error';
    return { state: NEVER_LEFT.includes(why) ? 'failed' : 'unconfirmed', why };
  }
  let json = null;
  try { json = JSON.parse(body); } catch { /* not JSON: not a confirmation */ }
  if (res.status === 200 && json?.ok === true && !json.errors?.length) return { state: 'sent', why: 'confirmed' };
  if (res.status === 429) return { state: 'failed', why: 'busy' };
  // An answer without a yes or no: it may have been accepted.
  if ((res.ok && !json?.errors?.length && !json?.error) || res.status === 502 || res.status === 504) return { state: 'unconfirmed', why: `status ${res.status}` };
  return { state: 'failed', why: `status ${res.status}` };
}
