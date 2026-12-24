// Guards the promises the site makes about credentials, partners and old links.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { credentials, checkCredentials, recordTypes, lookups } from '../src/content/credentials.mjs';
import { guide, checkGuide } from '../src/content/guide.mjs';
import { pages } from '../src/pages.mjs';

const today = '2026-12-24';
const good = {
  type: 'iso13485', name: 'ISO 13485:2016 certificate', holder: 'Example Org', issuer: 'Example Certification Body', scope: 'Example activities, one site',
  recordUrl: 'https://example.com/record', verifiedOn: '2026-12-01', expires: '2027-12-01',
};
const problemsWith = (change) => checkCredentials([{ ...good, ...change }], today).join('\n');

test('published credentials and guide entries pass the claims gate', () => {
  assert.deepEqual(checkCredentials(credentials), []);
  assert.deepEqual(checkGuide(guide), []);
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
  const entry = { maker: 'A', products: 'B', note: 'C', kind: 'robotic', url: 'https://example.com' };
  assert.equal(checkGuide([{ id: 's', entries: [entry] }]).length, 0);
  assert.match(checkGuide([{ id: 's', entries: [{ ...entry, partner: { since: '2026-01-01' } }] }]).join(), /signed agreement/);
});
test('every kind of record links to an official https lookup', () => {
  for (const r of recordTypes) {
    assert.ok(r.check.length, r.kind);
    for (const k of r.check) assert.match(lookups[k][1], /^https:\/\//);
  }
});

const text = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
test('no page makes a claim we cannot support, and no old robot-sales content remains', () => {
  const banned = [
    /FDA[- ]approved/i, /\bour (?:certifications?|partners|clients)\b/i, /\b(?:authori[sz]ed|official) (?:dealer|distributor|reseller|partner)\b/i,
    /\b(?:industry[- ]leading|world[- ]class|trusted by|top manufacturers)\b/i, /\bguarantee/i, /\bwarehouse|\bcobots?\b|\bpalleti[sz]|\bfactory\b(?! service)/i,
  ];
  for (const p of pages) {
    const t = text(p.render());
    for (const re of banned) assert.ok(!re.test(t), `${p.out}: "${(t.match(re) || [])[0]}"`);
    for (const m of t.matchAll(/FDA certified/gi)) assert.equal(p.path, '/compliance/', `"FDA certified" on ${p.out} near ${t.slice(m.index - 40, m.index + 40)}`);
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
