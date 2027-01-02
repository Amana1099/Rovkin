// One picture, one place. A card, the page it opens, the menu and a PDF are all separate places.
// Crops and other sizes of a picture count as the same picture, so keep its name when you add one: knee, knee-680.
// `npm run pictures` compares new pictures with the rest by what they show. It needs a browser, so this file only checks that it was run.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { pages } from '../src/pages.mjs';
import { site } from '../src/site.mjs';
import { documents, docPath } from '../src/content/documents.mjs';
import { CARD, SAME, asset, compare, compared, hashOf, nameOf, picturesIn } from '../scripts/pictures.mjs';

/** The same file saved under two names is still one picture. */
const seen = new Map();
const pictureOf = (src) => {
  const hash = hashOf(src);
  if (!seen.has(hash)) seen.set(hash, nameOf(src));
  return seen.get(hash);
};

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
// The menu is the same on every page, so it counts as one place. Each page is then checked without it.
const HEADER = /<header class="site-header">[\s\S]*?<\/header>/;
const rendered = pages.map((p) => ({ place: p.path || p.out, html: p.render() }));
const built = [{ place: 'the menu', html: rendered[0].html.match(HEADER)[0] }, ...rendered.map(({ place, html }) => ({ place, html: html.replace(HEADER, '') }))];

test('no picture is used in two places, in any size or format', () => {
  assert.deepEqual(repeats(built), []);
  assert.ok(built.flatMap(({ html }) => spotsIn(html)).length > 20, 'the check found the pictures');
});
test('the picture check notices a repeat on one page, on two pages and in another size', () => {
  const a = '<img src="/assets/img/scenes/top-prosthetics-680.webp">', b = '<picture><source srcset="/assets/img/scenes/top-prosthetics-680.webp 680w, /assets/img/scenes/top-prosthetics.webp 1360w"><img src="/assets/img/scenes/top-prosthetics.jpg"></picture>';
  assert.deepEqual(repeats([{ place: '/a/', html: b }]), [], 'several sizes in one spot are one use');
  assert.equal(repeats([{ place: '/a/', html: a + b }]).length, 1);
  assert.equal(repeats([{ place: '/a/', html: a }, { place: '/b/', html: b }]).length, 1);
  assert.equal(repeats([{ place: '/a/', html: a }, { place: '/b/', html: '<img src="/assets/img/models/revo-2.webp"><img src="/assets/img/models/revo-3.webp">' }]).length, 0, 'different pictures pass');
});
test('every picture on a page was compared with all the others by what it shows', () => {
  const record = compared(), used = [...new Set(built.flatMap(({ html }) => picturesIn(html)))].filter((src) => src !== CARD);
  assert.deepEqual(used.filter((src) => record[src] !== hashOf(src)), [], 'new or changed pictures: run `npm run pictures`, which finds copies and crops under any name');
});
test('the comparison finds another size, a crop and a mirrored copy, and lets a different picture pass', () => {
  // Made-up pictures: soft blobs on a plain backdrop, drawn at any size from any part of the scene
  const scene = (seed) => { const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647, blobs = Array.from({ length: 14 }, () => [r(), r(), 0.03 + r() * 0.1, r() * 200 - 100]); return (x, y) => 128 + blobs.reduce((v, [bx, by, size, tone]) => v + tone * Math.exp(-((x - bx) ** 2 + (y - by) ** 2) / size ** 2), 0); };
  const shot = (name, draw, w, h, x = 0, y = 0, width = 1, height = 1, flip = false) => ({ name, w, h, gray: Array.from({ length: w * h }, (_, i) => { const px = i % w; return draw(x + (width * ((flip ? w - 1 - px : px) + 0.5)) / w, y + (height * (Math.floor(i / w) + 0.5)) / h); }) });
  const one = scene(7), two = scene(99), whole = shot('whole', one, 240, 180), score = (other, done) => compare([{ ...whole, done }, { ...other, done }])[0]?.[1];
  for (const copy of [shot('size', one, 120, 90), shot('crop', one, 240, 180, 0.3, 0.2, 0.5, 0.5), shot('tall crop', one, 120, 240, 0.35, 0.05, 0.3, 0.8), shot('mirrored', one, 200, 150, 0, 0, 1, 1, true)]) assert.ok(score(copy) >= SAME, `${copy.name}: ${score(copy)}`);
  assert.ok(score(shot('other', two, 240, 180)) < SAME);
  assert.equal(score(shot('size', one, 120, 90), true), undefined, 'two pictures that were compared before are skipped');
});
test('style sheets hold no pictures, and the PDFs hold none that a page already shows', () => {
  for (const f of readdirSync(asset('/assets/css/'))) assert.deepEqual(picturesIn(readFileSync(asset(`/assets/css/${f}`), 'utf8')), [], f);
  // The four PDFs are text only. Before one gets a picture, make sure that the picture is used nowhere else, then list it here.
  for (const d of documents) assert.ok(!/\/Subtype\s*\/Image/.test(readFileSync(asset(docPath(d.slug)), 'latin1')), d.slug);
});
test('a page shares its own picture, or the plain brand card', () => {
  for (const { place, html } of built.slice(1)) {
    const shared = [html.match(/property="og:image" content="([^"]+)"/)[1], ...[...html.matchAll(/"(?:primaryImageOfPage|image)":"([^"]+)"/g)].map((m) => m[1])].map((u) => u.replace(site.origin, ''));
    const own = spotsIn(html).flat();
    for (const src of shared) assert.ok(src === CARD || own.includes(pictureOf(src)), `${place} shares ${src}, which isn't on the page`);
    const top = html.match(/<figure class="(?:page-hero-product|product-pic)">[\s\S]*?<\/figure>/);
    if (top) assert.deepEqual(pictureOf(shared[0]), spotsIn(top[0])[0][0], `${place} has a picture at its top and shares another one`);
    else assert.equal(shared[0], CARD, place);
  }
});
