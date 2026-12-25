// Delivers a given inquiry at most once, even if the visitor double-clicks, retries, or the first answer got lost.
// Only a keyed fingerprint, a state and a time are stored. The inquiry itself never is.

import { createHmac } from 'node:crypto';

const DAY = 24 * 60 * 60 * 1000;
const day = (t) => new Date(t).toISOString().slice(0, 10);
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/** Same inquiry, same fingerprint. The key keeps anyone else from working backwards from it. */
export const fingerprint = (secret, data) =>
  createHmac('sha256', secret).update(JSON.stringify(Object.keys(data).sort().map((k) => [k, data[k]]))).digest('hex');
export const reference = (print) => `RV-${print.slice(0, 8).toUpperCase()}`;

/** For local runs and as a fallback: remembers within one running copy of the function. */
export function memoryStore() {
  const m = new Map();
  return {
    claim: async (k, v) => (m.has(k) ? false : (m.set(k, v), true)),
    read: async (k) => m.get(k) ?? null,
    write: async (k, v) => void m.set(k, v),
    remove: async (k) => void m.delete(k),
    days: async () => [...new Set([...m.keys()].map((k) => k.split('/')[0]))],
    removeDay: async (d) => { for (const k of m.keys()) if (k.startsWith(`${d}/`)) m.delete(k); },
  };
}

/** Netlify Blobs: shared by every running copy of the function. */
export function blobStore(blobs) {
  return {
    claim: async (k, v) => (await blobs.set(k, JSON.stringify(v), { onlyIfNew: true })).modified,
    read: (k) => blobs.get(k, { type: 'json' }),
    write: async (k, v) => void (await blobs.set(k, JSON.stringify(v))),
    remove: (k) => blobs.delete(k),
    days: async () => (await blobs.list({ directories: true })).directories.map((d) => d.replace(/\/$/, '')),
    removeDay: async (d) => { for (const b of (await blobs.list({ prefix: `${d}/` })).blobs) await blobs.delete(b.key); },
  };
}

/**
 * send() returns { state: 'sent' | 'failed' | 'unconfirmed' }.
 * sent: never sent again for a day. failed: certainly not delivered, so a retry may send.
 * unconfirmed: it may have arrived, so it is not sent again. The page must not offer a retry then.
 */
export async function once(store, print, send, { now = Date.now, waitMs = 8000, stepMs = 400, staleMs = 30000 } = {}) {
  const today = `${day(now())}/${print}`;
  const yesterday = `${day(now() - DAY)}/${print}`;
  const old = await store.read(yesterday);
  const key = old && now() - old.at < DAY ? yesterday : today;

  if (key === yesterday || !(await store.claim(key, { state: 'sending', at: now() }))) {
    // Someone is sending this, or has. Wait for that outcome instead of sending again.
    for (const end = now() + waitMs; ; await pause(stepMs)) {
      const s = await store.read(key).catch(() => ({ state: 'sending', at: now() }));
      if (!s) return { state: 'failed', repeat: true };
      if (s.state !== 'sending') return { state: s.state, repeat: true };
      if (now() - s.at > staleMs || now() > end) return { state: 'unconfirmed', repeat: true };
    }
  }

  const result = await send();
  try {
    if (result.state === 'failed') await store.remove(key);
    else await store.write(key, { state: result.state, at: now() });
  } catch (err) {
    console.error('Could not record the outcome of an inquiry', err?.name);
  }
  return result;
}

/** Drop records from before yesterday. */
export async function tidy(store, now = Date.now()) {
  const keep = [day(now), day(now - DAY)];
  for (const d of await store.days()) if (!keep.includes(d)) await store.removeDay(d);
}
