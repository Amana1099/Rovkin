// Guards the promises the site makes about credentials, partners and old links.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { credentials, checkCredentials, recordTypes, lookups } from '../src/content/credentials.mjs';
import { kinds, partners, checkPartners } from '../src/content/guide.mjs';
import { models, checkModels, countModels, countMakers, allGroups, prostheticGroups } from '../src/content/models.mjs';
import { manufacturers, showcase, manufacturerOf, checkManufacturers } from '../src/content/manufacturers.mjs';
import { heroPhoto, moments } from '../src/content/moments.mjs';
import { types } from '../src/content/types.mjs';
import { categories } from '../src/content/categories.mjs';
import { showcaseBand } from '../src/partials.mjs';
import { documents, docPath } from '../src/content/documents.mjs';
import { guides } from '../src/content/guides.mjs';
import { site } from '../src/site.mjs';
import { llmsTxt } from '../src/llms.mjs';
import { pages } from '../src/pages.mjs';
import { datesFile, fingerprint, updateDates } from '../scripts/page-dates.mjs';

const today = '2026-12-24';
const good = {
  type: 'iso13485', name: 'ISO 13485:2016 certificate', holder: 'Example Org', issuer: 'Example Certification Body', scope: 'Example activities, one site',
  recordUrl: 'https://example.com/record', verifiedOn: '2026-12-01', expires: '2027-12-01',
};
const problemsWith = (change) => checkCredentials([{ ...good, ...change }], today).join('\n');

test('published credentials, partners and models pass the claims gate', () => {
  assert.deepEqual(checkCredentials(credentials), []);
  assert.deepEqual(checkPartners(partners), []);
  assert.deepEqual(checkModels(models), []);
});
test('claims gate accepts a complete, current record', () => {
  assert.equal(problemsWith({}), '');
  assert.equal(problemsWith({ expires: null }), '');
});
test('claims gate stops incomplete, expired or misworded records', () => {
  assert.match(problemsWith({ holder: '' }), /missing holder/);
  assert.match(problemsWith({ recordUrl: '' }), /missing recordUrl/);
  assert.match(problemsWith({ recordUrl: 'http://example.com' }), /must be https/);
  assert.match(problemsWith({ expires: undefined }), /set expires/);
  assert.match(problemsWith({ expires: '2026-12-01' }), /expired/);
  assert.match(problemsWith({ verifiedOn: '2027-01-01' }), /not a past date/);
  assert.match(problemsWith({ logo: '/assets/img/x.svg' }), /written permission/);
  assert.match(problemsWith({ type: 'fda-registration', name: 'FDA certified' }), /not accurate/);
  assert.match(problemsWith({ type: 'fda-product', product: 'X' }), /authorization type/);
});
test('claims gate stops a partner label without a signed agreement', () => {
  assert.equal(checkPartners([{ maker: 'A', since: '2027-01-15', agreementOnFile: true }]).length, 0);
  assert.match(checkPartners([{ maker: 'A', since: '2027-01-15' }]).join(), /signed agreement/);
});
test('claims gate stops a model photo with no word on permission, a wrong row and a superlative', () => {
  const item = { id: 'x', name: 'X', maker: 'M', kind: 'myo', cells: ['1'], text: 'A hand.', url: 'https://example.com' };
  const run = (change) => checkModels({ g: { cols: ['Size'], items: [{ ...item, ...change }] } }).join();
  assert.equal(run({}), '');
  assert.equal(run({ photo: { src: '/assets/img/x.jpg', alt: 'X', credit: 'M', permissionOnFile: true } }), '');
  assert.equal(run({ photo: { src: '/assets/img/x.jpg', alt: 'X', credit: 'M', permissionOnFile: false } }), '', 'a photo may wait for permission; media.mjs keeps it off the site');
  assert.notEqual(run({ photo: { src: '/assets/img/x.jpg', alt: 'X', credit: 'M' } }), '');
  assert.notEqual(run({ cells: [] }), '');
  assert.notEqual(run({ kind: 'magic' }), '');
  assert.notEqual(run({ text: 'The best hand.' }), '');
  assert.ok(Object.keys(kinds).length);
});
test('every address in the site uses the official domain', async () => {
  assert.equal(site.origin, 'https://rovkinrobotics.com');
  for (const p of pages) {
    const h = p.render();
    assert.ok(!/netlify\.app|www\.rovkinrobotics|http:\/\/rovkin/i.test(h), `${p.out} mentions an old address`);
    if (!p.path) continue;
    for (const re of [/<link rel="canonical" href="([^"]+)"/, /property="og:url" content="([^"]+)"/]) assert.equal(h.match(re)?.[1], site.origin + p.path, p.out);
    assert.ok(h.match(/property="og:image" content="([^"]+)"/)[1].startsWith(`${site.origin}/assets/img/`), p.out);
  }
  assert.ok(!/netlify\.app/.test(llmsTxt()));
});
test('old and www addresses redirect permanently to the official domain, and previews are left alone', async () => {
  const toml = await readFile(new URL('../netlify.toml', import.meta.url), 'utf8');
  for (const from of ['https://rovkin-robotics.netlify.app/*', 'http://rovkin-robotics.netlify.app/*', 'https://www.rovkinrobotics.com/*', 'http://www.rovkinrobotics.com/*'])
    assert.ok(toml.includes(`from = "${from}"\n  to = "https://rovkinrobotics.com/:splat"\n  status = 301\n  force = true`), from);
  assert.ok(!/from = "https?:\/\/[^"]*(?:\*|--)[^"/]*netlify\.app/.test(toml), 'a rule would catch deploy previews');
});
test('structured data is valid and says only what the page shows', () => {
  const norm = (x) => text(x).replace(/\s+([.,?!])/g, '$1').replace(/\s+/g, ' ');
  for (const p of pages.filter((x) => x.path)) {
    const h = p.render(), shown = norm(h);
    for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const d = JSON.parse(m[1]);
      if (d['@type'] === 'FAQPage') for (const q of d.mainEntity) {
        assert.ok(shown.includes(norm(q.name)), `${p.path}: ${q.name}`);
        assert.ok(shown.includes(norm(q.acceptedAnswer.text)), `${p.path}: answer to ${q.name}`);
      }
      if (d['@type'] === 'ItemList') for (const e of d.itemListElement) assert.ok(h.includes(`id="${e.url.split('#')[1]}"`), `${p.path}: ${e.name}`);
      assert.notEqual(d['@type'], 'Product', 'Rovkin does not sell these products online, so no Product data');
    }
  }
});
test('every guide opens with a short answer and cites https sources; every document exists', async () => {
  for (const g of guides) {
    const words = g.answer.split(/\s+/).length;
    assert.ok(words >= 35 && words <= 70, `${g.slug} answer is ${words} words`);
    assert.ok(g.sources.length >= 2 && g.sources.every(([, u]) => u.startsWith('https://')), g.slug);
  }
  for (const d of documents) await access(new URL(`../src${docPath(d.slug)}`, import.meta.url));
});
test('the arms page uses the words clinics search for, and both pages lead to the sourcing guide', () => {
  const at = (path) => pages.find((p) => p.path === path).render();
  const arms = at('/prosthetics/elbows-and-arms/'), sourcing = at('/services/sourcing-and-quotes/'), term = /robotic prosthetic arm/i;
  for (const re of [/<title>(.*?)<\/title>/, /<h1[^>]*>([\s\S]*?)<\/h1>/, /<h1[\s\S]*?<\/h1>\s*<p[^>]*>([\s\S]*?)<\/p>/]) assert.match(arms.match(re)?.[1] || '', term, String(re));
  assert.match(sourcing.match(/<title>(.*?)<\/title>/)[1], /prosthetics/i);
  for (const h of [arms, sourcing]) assert.ok(h.includes('href="/guides/sourcing-prosthetics-from-several-makers/"'));
});
test('every kind of record links to an official https lookup', () => {
  for (const r of recordTypes) {
    assert.ok(r.check.length, r.kind);
    for (const k of r.check) assert.match(lookups[k][1], /^https:\/\//);
  }
});

function text(html) {
  return html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ');
}
test('no page makes a claim we cannot support, and no old robot-sales content remains', () => {
  const banned = [
    /FDA[- ]approved/i, /\bour (?:certifications?|partners|clients)\b/i, /\b(?:authori[sz]ed|official) (?:dealer|distributor|reseller|partner)\b/i,
    /\b(?:industry[- ]leading|world[- ]class|trusted by|top manufacturers)\b/i, /\bguarantee/i, /\bwarehouse|\bcobots?\b|\bpalleti[sz]|\bfactory\b(?! service)/i,
  ];
  for (const p of pages) {
    const t = text(p.render());
    for (const re of banned) assert.ok(!re.test(t), `${p.out}: "${(t.match(re) || [])[0]}"`);
    for (const m of t.matchAll(/FDA certified/gi)) assert.ok(['/compliance/', '/guides/fda-registered-cleared-approved/'].includes(p.path), `"FDA certified" on ${p.out} near ${t.slice(m.index - 40, m.index + 40)}`);
  }
});
test('home page keeps the credentials section and the clinician statement', () => {
  const t = text(pages[0].render());
  assert.match(t, /Credentials & Compliance/);
  assert.match(t, /Patient assessment, clinical selection, fitting and treatment planning are provided by appropriately licensed clinicians/);
});
test('titles, descriptions and headings are unique and a sensible length', () => {
  const seen = { t: new Set(), d: new Set() };
  for (const p of pages.filter((x) => x.path)) {
    const h = p.render();
    const t = h.match(/<title>(.*?)<\/title>/)[1].replace(/&amp;/g, '&'), d = h.match(/name="description" content="(.*?)"/)[1].replace(/&amp;/g, '&');
    assert.ok(t.length <= 65, `${p.path} title is ${t.length}`); assert.ok(d.length >= 70 && d.length <= 165, `${p.path} description is ${d.length}`);
    assert.ok(!seen.t.has(t) && !seen.d.has(d), `${p.path} repeats a title or description`); seen.t.add(t); seen.d.add(d);
    assert.equal(h.match(/<h1/g).length, 1, p.path);
  }
});
test('old addresses redirect to pages that exist', async () => {
  const toml = await readFile(new URL('../netlify.toml', import.meta.url), 'utf8');
  const paths = new Set(pages.map((p) => p.path));
  for (const old of ['/robot-sales/*', '/service-repairs/*', '/maintenance/*']) {
    const m = toml.match(new RegExp(`from = "${old.replace(/[*/]/g, '\\$&')}"\\s+to = "([^"]+)"\\s+status = 301`));
    assert.ok(m, `${old} has no 301`); assert.ok(paths.has(m[1].split('#')[0]), m[1]);
  }
});
test('pages follow the security policy: no inline styles, scripts or event handlers', () => {
  for (const p of pages) {
    const h = p.render();
    assert.ok(!/<style|<[^>]+\sstyle=|<[^>]+\son[a-z]+=/i.test(h), p.out);
    for (const m of h.matchAll(/<script\b([^>]*)>/g)) assert.ok(/ src="\/assets\//.test(m[1]) || /application\/ld\+json/.test(m[1]), `${p.out}: ${m[0]}`);
  }
});
test('every page has its own date, and it is current: if this fails, run npm run dates', async () => {
  const dates = JSON.parse(await readFile(datesFile, 'utf8')), now = new Date().toISOString().slice(0, 10);
  const listed = pages.filter((p) => p.path);
  assert.deepEqual(Object.keys(dates).sort(), listed.map((p) => p.path).sort());
  for (const p of listed) {
    const h = p.render(), d = dates[p.path];
    assert.equal(d.print, fingerprint(h), `${p.path} changed after its date was recorded`);
    assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(d.date) && d.date <= now, p.path);
    assert.ok(h.includes(`"dateModified":"${d.date}"`), `${p.path}: structured data shows another date`);
  }
});
test('a page date moves only when that page changes', () => {
  const page = (path, body, menu = 'a') => ({ path, render: () => `<title>T</title><meta name="description" content="D"><nav>${menu}</nav><main id="main">${body}</main>` });
  const first = updateDates([page('/a/', '<p>One</p>'), page('/b/', '<p>Two</p>')], {}, '2026-01-01');
  const next = updateDates([page('/a/', '<p>One, edited</p>', 'b'), page('/b/', '<p class="x">Two</p>', 'b'), page('/c/', '<p>New</p>', 'b')], first, '2026-02-02');
  assert.deepEqual(Object.entries(next).map(([k, v]) => [k, v.date]), [['/a/', '2026-02-02'], ['/b/', '2026-01-01'], ['/c/', '2026-02-02']]);
});
test('the menu is set up before the page is drawn, so it does not jump', async () => {
  for (const p of pages) {
    const h = p.render(), at = h.indexOf('<script src="/assets/js/start.js"></script>');
    assert.ok(at > 0 && at < h.indexOf('<link rel="stylesheet"') && at < h.indexOf('<body'), p.out);
  }
  assert.ok((await readFile(new URL('../src/assets/js/start.js', import.meta.url), 'utf8')).length < 1000, 'keep start.js tiny: it holds up the first paint');
});

// ---- Prosthetic catalog and home page
const htmlOf = (path) => pages.find((p) => p.path === path).render();
const catalogPages = [...Object.values(types), ...categories].filter((x) => x.models);

test('the 23 prosthetic makers and the catalog match, and every place that lists or counts them agrees', () => {
  assert.deepEqual(checkManufacturers(manufacturers, showcase), []);
  assert.equal(manufacturers.length, 23);
  const used = new Set(prostheticGroups.flatMap((k) => [...models[k].items, ...(models[k].ranges || [])]).map((m) => manufacturerOf(m.maker)?.slug || `missing: ${m.maker}`));
  assert.deepEqual([...used].sort(), manufacturers.map((m) => m.slug).sort());
  assert.equal(countMakers(...prostheticGroups), 23);
  const home = htmlOf('/'), makers = htmlOf('/manufacturers/'), directory = htmlOf('/technology-guide/');
  for (const m of manufacturers) {
    assert.ok(text(home).includes(m.name) && text(makers).includes(m.name), m.name);
    assert.ok(makers.includes(`href="/technology-guide/#maker-${m.slug}"`) && directory.includes(`<tr id="maker-${m.slug}">`), m.slug);
  }
  const rows = directory.match(/<table class="[^"]*guide-table[\s\S]*?<\/table>/)[0].match(/<th scope="row"/g).length;
  assert.equal(rows, countMakers(...allGroups));
  assert.ok(text(directory).includes(`${rows} manufacturers and the ${countModels(...allGroups)} models`));
  assert.ok(text(makers).includes(`${countModels(...allGroups)} models from ${rows} makers`));
  assert.ok(text(makers).includes('23 prosthetic manufacturers in our catalog'));
});
test('the maker band is built from settings, so a private label line can take its place later', () => {
  const band = showcaseBand({ mode: 'privateLabel', privateLabel: { title: 'Our line', caption: 'Made for clinics', link: null, items: [{ slug: 'a', name: 'Model A' }] } });
  assert.match(band, /Our line[\s\S]*Model A[\s\S]*Made for clinics/);
  assert.match(checkManufacturers(manufacturers, { ...showcase, mode: 'privateLabel' }).join(), /showcase is empty/);
});
test('every catalog page says that a listing is not a partnership, and never says "Ask the maker" in a table', () => {
  for (const t of catalogPages) {
    const h = htmlOf(t.path);
    assert.ok(text(h).includes('Models are listed for reference. A listing isn’t a partnership, and it doesn’t mean Rovkin can supply every model to every facility. Product names belong to their owners.'), t.path);
    assert.ok(!/<td[^>]*>[^<]*Ask the maker/.test(h), t.path);
    for (const m of [...models[t.models].items, ...(t.extra ? models[t.extra].items : [])]) assert.equal(h.split(`<li id="${m.id}">`)[1].split('</li>')[0].match(/>Ask about it</g).length, 1, m.id);
  }
});
test('products on hold and dead maker links stay off the site', () => {
  for (const p of pages) assert.ok(!/qingling|intelligent bionic ankle|waterproof-bionic-arm-for-veterans|college-park\.com\/espire|\/en\/robotic-arms\/iarm/i.test(p.render()), p.out);
  assert.ok(!models.knees.items.some((m) => m.maker === 'Trulife'), 'Trulife makes mechanical knees');
});
test('a maker photo or logo is public only with written permission on file', () => {
  const shown = pages.map((p) => p.render()).join('');
  for (const m of allGroups.flatMap((k) => models[k].items)) if (m.photo && !m.photo.permissionOnFile) assert.ok(!shown.includes(m.photo.src), m.photo.src);
  for (const m of manufacturers) if (!m.logoPermissionOnFile) assert.ok(!shown.includes(`/assets/img/logos/${m.slug}.`), m.slug);
  assert.ok(!/placeholder bio/i.test(shown), 'the placeholder text for Sam is for private previews only');
});
test('home page scenes exist, are not credited to a maker, and say they are illustrative', async () => {
  const h = htmlOf('/');
  assert.equal(moments.length, 4);
  for (const m of [heroPhoto, ...moments]) {
    for (const f of [m.src, m.small]) await access(new URL(`../src${f}`, import.meta.url));
    assert.ok(h.includes(m.src) && h.includes(m.alt.replace(/'/g, '&#39;')), m.src);
    assert.ok(!manufacturers.some((x) => m.alt.includes(x.name)), m.alt);
  }
  assert.match(text(h), /Scenes are illustrative\. The people shown aren’t Rovkin patients\./);
});
test('buttons that open a facility inquiry all carry the same label', () => {
  for (const p of pages) for (const [, href, label] of p.render().matchAll(/<a class="btn[^"]*" href="(\/contact\/\?path=facility[^"]*)">([^<]*)</g))
    assert.ok(['Request a facility consultation', 'Request consultation'].includes(label), `${p.out}: "${label}" → ${href}`);
});
