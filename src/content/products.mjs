// One page per model. Names, makers and text come from models.mjs. Official figures and photo details come from products.json.
//
// products.json, by model id:
//   article  the maker's own reference number, or null
//   specs    [label, value, source address]. Copied as the maker publishes them. Nothing is estimated or converted.
//   features, indications   [text, source address]: what it does, and who or what the maker says it is for. Facts from the maker's own pages, in our words.
//   downloads   { label, url, bytes }: the maker's own published PDFs. We link to the maker's file, so buyers always get the current one.
//   us       'sold', 'ask' or 'ended': what the maker's own pages say about the US market.
//   picture  { alt }: what our own picture of this model shows. The files are /assets/img/models/<id>.webp and <id>-600.webp (see media.mjs).
//
// released.json holds the day each product page went live. A model that is not in it has its figures on the category page and no page of its own yet.
import released from './released.json' with { type: 'json' };
import data from './products.json' with { type: 'json' };
import { models, checkedOn, checkedBetween } from './models.mjs';
import { types } from './types.mjs';
import { categories } from './categories.mjs';
import { makerBase, manufacturerOf } from './manufacturers.mjs';
import { photoOf, hasFile, standIn, privatePreview } from '../media.mjs';

/** The page that compares each group of models. */
export const groupPage = Object.fromEntries([...Object.values(types), ...categories].filter((x) => x.models).map((x) => [x.models, x]));

const NOUN = {
  hands: 'Bionic hand', hooks: 'Electric terminal device', elbows: 'Prosthetic elbow', partial: 'Partial-hand prosthesis', knees: 'Prosthetic knee', feet: 'Prosthetic foot',
  liners: 'Prosthetic liner', transfer: 'Patient transfer system', logistics: 'Hospital delivery robot', gait: 'Gait therapy device', handTherapy: 'Hand and arm therapy device',
  arms: 'Assistive robotic arm', humanoids: 'Humanoid robot', robotHands: 'Robotic hand',
};
const NOUN_BY_KIND = { knees: { mpk: 'Microprocessor knee', powered: 'Powered knee' }, hands: { mech: 'Prosthetic hand' } };
const NOUN_BY_ID = { 'rewalk-7': 'Wearable exoskeleton', lokomat: 'Robotic gait trainer', andago: 'Mobile gait trainer', 'xtend-connect': 'Quick-change coupling', syrebo: 'Rehabilitation glove', skeo: 'Prosthetic liner' };
const SHORT = { 'ST Engineering Aethon': 'aethon', 'Able Innovations': 'able-innovations', 'Assistive Innovations': 'assistive-innovations', 'Open Bionics': 'open-bionics', 'Naked Prosthetics': 'naked-prosthetics' };
const slugOf = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const products = Object.entries(models).flatMap(([group, g]) =>
  g.items.map((m) => {
    const page = groupPage[group];
    const maker = manufacturerOf(m.maker)?.name || makerBase(m.maker);
    const short = SHORT[maker] || slugOf(maker.split(' ')[0]);
    const slug = m.id.startsWith(short) || slugOf(m.name).startsWith(short) ? slugOf(m.id) : `${short}-${m.id}`;
    const d = data[m.id] || { specs: [] };
    return { ...m, group, page, maker, makerLine: m.maker, slug, path: `${page.path}${slug}/`, noun: NOUN_BY_ID[m.id] || NOUN_BY_KIND[group]?.[m.kind] || NOUN[group], article: d.article || null, specs: d.specs, features: d.features || [], indications: d.indications || [], downloads: d.downloads || [], us: d.us || 'ask', picture: d.picture || null, live: Boolean(released[m.id]), since: released[m.id] || null };
  })
);
export const productById = Object.fromEntries(products.map((p) => [p.id, p]));

/** "Össur Navii", or "COVVI Hand" when the name already says who makes it. */
export const fullName = (p) => {
  const [maker, name] = [p.maker.split(' '), p.name.split(' ')].map((w) => w.map((x) => x.toLowerCase()));
  if (p.name.toLowerCase().startsWith(maker[0])) return p.name;
  // “Lindhe Xtend” and “Xtend Foot Fri” share a word: say it once.
  return maker.at(-1) === name[0] ? `${p.maker} ${p.name.split(' ').slice(1).join(' ')}` : `${p.maker} ${p.name}`;
};

export const sheetSrc = (p) => `/assets/docs/specs/rovkin-spec-sheet-${p.slug}.pdf`;
/** A model its maker no longer sells in the US has no spec sheet. */
export const sheetOf = (p) => (!p.usSalesEnded && (hasFile(sheetSrc(p)) || standIn(`specs/${sheetSrc(p).split('/').at(-1)}`)) ? sheetSrc(p) : null);
export { photoOf };
/** Product pages in this build: the released ones. A private build has them all. */
export const livePages = products.filter((p) => p.live || privatePreview);
/** The day the features, indications, downloads and added figures were read at the source. */
export const factsOn = '2027-01-01';
/** When a model's figures were checked, for its page and its spec sheet. */
export const factDates = (p) => checkedBetween([p.checked || checkedOn, ...(p.features.length ? [factsOn] : [])]);
export const hasPage = (p) => p.live || privatePreview;

/** Build gate for the product pages. */
export function checkProducts(list = products, source = data) {
  const problems = [];
  const paths = new Set();
  for (const p of list) {
    const at = `products: ${p.id}`;
    if (paths.has(p.path)) problems.push(`${at}: address used twice`);
    paths.add(p.path);
    if (!source[p.id]) { problems.push(`${at}: no entry in products.json`); continue; }
    if (p.specs.length < 3) problems.push(`${at}: only ${p.specs.length} published figures`);
    for (const [label, value, src] of p.specs) {
      if (!label || !value || !/^https:\/\//.test(src || '')) problems.push(`${at}: "${label}" needs a value and a source`);
      if (/\b(?:best|leading|FDA|cleared|approved)\b|\$\s?\d/i.test(`${label} ${value}`)) problems.push(`${at}: "${label}" has a claim or a price`);
    }
    for (const key of ['features', 'indications'])
      for (const [text, src] of p[key]) {
        if (!text || !/^https:\/\//.test(src || '')) problems.push(`${at}: a line in ${key} needs text and a source`);
        if (/\b(?:best|leading|premium|revolutionary|innovative|FDA|cleared|approved)\b|\$\s?\d/i.test(text)) problems.push(`${at}: "${text}" has a claim or a price`);
      }
    for (const d of p.downloads) if (!d.label || !/^https:\/\//.test(d.url || '')) problems.push(`${at}: a download needs a label and an address`);
    if (p.live) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(p.since)) problems.push(`${at}: released.json needs a date`);
      if (!hasFile(`/assets/img/models/${p.id}.webp`)) problems.push(`${at}: released without a picture of our own`);
      if (!p.features.length) problems.push(`${at}: released without key features`);
      if (!p.indications.length) problems.push(`${at}: released without indications`);
      if (p.specs.length < 5) problems.push(`${at}: released with only ${p.specs.length} rows in the spec table`);
      if (p.usSalesEnded) problems.push(`${at}: the maker no longer sells it in the US`);
    }
    if (!p.live && !privatePreview && hasFile(`/assets/img/models/${p.id}.webp`)) problems.push(`${at}: its picture would be public before its page is released`);
    if (source[p.id].photo) problems.push(`${at}: maker photos don’t belong in this file`);
    if (hasFile(`/assets/img/models/${p.id}.webp`) && !p.picture?.alt) problems.push(`${at}: our picture needs alt text`);
  }
  for (const id of Object.keys(source)) if (!list.some((p) => p.id === id)) problems.push(`products: ${id} is in products.json but not in models.mjs`);
  for (const id of Object.keys(released)) if (!list.some((p) => p.id === id)) problems.push(`products: ${id} is in released.json but not in models.mjs`);
  return problems;
}
