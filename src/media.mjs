// Which picture files may be shown.
// A missing file never breaks a page: the page shows a plain card with the maker's name in its place. No generic pictures.
import { existsSync, readFileSync } from 'node:fs';

/** src is the public address, such as /assets/img/models/x.webp */
export const hasFile = (src) => existsSync(new URL(`.${src}`, import.meta.url));

// Makers' stock photos are never published and never stored in this repository. A private build may use them as temporary
// stand-ins from placeholders/, a folder git ignores. PRIVATE_PREVIEW=1 turns that on. Netlify refuses it.
export const privatePreview = process.env.PRIVATE_PREVIEW === '1';
if (privatePreview && process.env.NETLIFY) throw new Error('PRIVATE_PREVIEW is for private builds only. Remove it from the Netlify settings.');
export const standInDir = new URL('../placeholders/', import.meta.url);
export const standIn = (file) => privatePreview && existsSync(new URL(file, standInDir));
const standIns = standIn('photos.json') ? JSON.parse(readFileSync(new URL('photos.json', standInDir), 'utf8')) : {};

/** A product's picture: our own, /assets/img/models/<id>.webp (1200 by 900) with a smaller <id>-600.webp. */
export function photoOf(p) {
  const at = { src: `/assets/img/models/${p.id}.webp`, small: `/assets/img/models/${p.id}-600.webp` };
  if (hasFile(at.src)) return { ...at, alt: p.picture?.alt, own: true };
  return standIns[p.id] && standIn(`models/${p.id}.webp`) ? { ...at, ...standIns[p.id], own: false } : null;
}

/** A second picture of ours made for the model's card on list pages: /assets/img/cards/<id>.webp (800 by 600). Never the picture from its own page. */
export const cardPicOf = (p) => (hasFile(`/assets/img/cards/${p.id}.webp`) ? { src: `/assets/img/cards/${p.id}.webp` } : null);

/** Marks a fact that isn't filled in yet. It shows on private builds only. The public site leaves the line out. */
export const needed = (what, tag = 'span') => (privatePreview ? `<${tag} class="placeholder">Placeholder: ${what}</${tag}>` : '');

/** A maker's logo: /assets/img/logos/<slug>.png (or .svg, .webp). Shown only with written permission on file. */
export function logoOf(m) {
  for (const ext of ['png', 'svg', 'webp']) {
    const src = `/assets/img/logos/${m.slug}.${ext}`;
    if (hasFile(src) && (m.logoPermissionOnFile === true || privatePreview)) return src;
  }
  return null;
}
