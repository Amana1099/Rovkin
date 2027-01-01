// One picture, one place. A card, the page it opens, the menu and a PDF are all separate places.
// Crops and other sizes of a picture count as the same picture, so keep its name when you add one: knee-680, knee-1360.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { pages } from '../src/pages.mjs';
import { site } from '../src/site.mjs';
import { documents, docPath } from '../src/content/documents.mjs';

const asset = (src) => new URL(`../src${src}`, import.meta.url);
const PICTURE = /\/assets\/(?:img|video)\/[\w./-]+?\.(?:webp|jpe?g|png|avif|gif|svg)\b/g;
const BRAND = /^\/assets\/img\/(?:logo|icon|favicon)[\w-]*\.\w+$/; // logo and icons
const CARD = '/assets/img/og-image.jpg'; // the plain brand card, shared by every page without a picture of its own

/** "/assets/img/knee-680.webp" → "img/knee". Every size, crop and format of a picture has the same name. */
const nameOf = (src) => src.replace(/^\/assets\//, '').replace(/\.\w+$/, '').replace(/-(?:\d{3,4}|phone|desktop|small|large|crop|thumb)$/, '');
/** The same file saved under two names is still one picture. */
const seen = new Map();
const pictureOf = (src) => {
  const hash = createHash('sha256').update(readFileSync(asset(src))).digest('hex');
  if (!seen.has(hash)) seen.set(hash, nameOf(src));
  return seen.get(hash);
};
const picturesIn = (html) => [...new Set([...html.matchAll(PICTURE)].map(([src]) => src))].filter((src) => !BRAND.test(src));

/** Each spot on a page where a picture shows, as the set of pictures in it. A page without repeats has one set per picture. */
const spotsIn = (html) => [...html.matchAll(/<picture[\s\S]*?<\/picture>|<video[\s\S]*?<\/video>|<img\b[^>]*>|style="[^"]*url\([^"]*"/g)]
  .map(([spot]) => [...new Set(picturesIn(spot).map(pictureOf))])
  .filter((names) => names.length);

/** Lists every picture used in more than one of these places: [{ place, html }]. */
export function repeats(places) {
  const used = new Map();
  for (const { place, html } of places) for (const spot of spotsIn(html)) for (const name of spot) used.set(name, [...(used.get(name) || []), place]);
  return [...used].filter(([, where]) => where.length > 1).map(([name, where]) => `${name}: ${where.join(', ')}`);
}
const built = pages.map((p) => ({ place: p.path || p.out, html: p.render() }));

test('no picture is used in two places, in any size or format', () => {
  assert.deepEqual(repeats(built), []);
  assert.ok(built.flatMap(({ html }) => spotsIn(html)).length > 20, 'the check found the pictures');
});
test('the picture check notices a repeat on one page, on two pages and in another size', () => {
  const a = '<img src="/assets/img/knee-680.webp">', b = '<picture><source srcset="/assets/img/knee-680.webp 680w, /assets/img/knee-1360.webp 1360w"><img src="/assets/img/knee-1360.jpg"></picture>';
  assert.deepEqual(repeats([{ place: '/a/', html: b }]), [], 'several sizes in one spot are one use');
  assert.equal(repeats([{ place: '/a/', html: a + b }]).length, 1);
  assert.equal(repeats([{ place: '/a/', html: a }, { place: '/b/', html: b }]).length, 1);
  assert.equal(repeats([{ place: '/a/', html: a }, { place: '/b/', html: '<img src="/assets/img/models/revo-2.webp"><img src="/assets/img/models/revo-3.webp">' }]).length, 0, 'different pictures pass');
});
test('style sheets hold no pictures, and the PDFs hold none that a page already shows', () => {
  for (const f of readdirSync(asset('/assets/css/'))) assert.deepEqual(picturesIn(readFileSync(asset(`/assets/css/${f}`), 'utf8')), [], f);
  // The four PDFs are text only. Before one gets a picture, make sure that the picture is used nowhere else, then list it here.
  for (const d of documents) assert.ok(!/\/Subtype\s*\/Image/.test(readFileSync(asset(docPath(d.slug)), 'latin1')), d.slug);
});
test('a page shares its own picture, or the plain brand card', () => {
  for (const { place, html } of built) {
    const shared = [html.match(/property="og:image" content="([^"]+)"/)[1], ...[...html.matchAll(/"(?:primaryImageOfPage|image)":"([^"]+)"/g)].map((m) => m[1])].map((u) => u.replace(site.origin, ''));
    const own = spotsIn(html).flat();
    for (const src of shared) assert.ok(src === CARD || own.includes(pictureOf(src)), `${place} shares ${src}, which isn't on the page`);
    const top = html.match(/<figure class="page-hero-fig">[\s\S]*?<\/figure>/);
    if (top) assert.deepEqual(pictureOf(shared[0]), spotsIn(top[0])[0][0], `${place} has a picture at its top and shares another one`);
    else assert.equal(shared[0], CARD, place);
  }
});
