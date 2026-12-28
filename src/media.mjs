// Which picture files are in the repository, and which of them may be shown.
// A missing file never breaks a page: the page shows a plain name card or one of our illustrations in its place.
import { existsSync } from 'node:fs';

/** src is the public address, such as /assets/img/models/x.webp */
export const hasFile = (src) => existsSync(new URL(`.${src}`, import.meta.url));

// Makers' photos and logos without written permission on file stay off the public site.
// PRIVATE_PREVIEW=1 shows them in a private build, so the owner can see the page before deciding. Netlify refuses it.
export const privatePreview = process.env.PRIVATE_PREVIEW === '1';
if (privatePreview && process.env.NETLIFY) throw new Error('PRIVATE_PREVIEW is for private builds only. Remove it from the Netlify settings.');

const usable = (item) => hasFile(item.src) && (item.permissionOnFile === true || privatePreview);

/** A model's photo: the one named in models.mjs, or /assets/img/models/<id>.webp if that file was added. */
export function photoOf(m) {
  const p = m.photo || { src: `/assets/img/models/${m.id}.webp`, alt: `${m.maker} ${m.name}`, credit: m.maker.split(/ \(|, /)[0], permissionOnFile: false };
  return usable(p) ? p : null;
}

/** A maker's logo: /assets/img/logos/<slug>.png (or .svg, .webp). */
export function logoOf(m) {
  for (const ext of ['png', 'svg', 'webp']) {
    const src = `/assets/img/logos/${m.slug}.${ext}`;
    if (usable({ src, permissionOnFile: m.logoPermissionOnFile })) return src;
  }
  return null;
}
