import { site, tel, mailto } from './site.mjs';
import {
  layout, pageHero, btn, more, productPic, scenePic, modelCard, productLink, keyFigures, shareOf, QUOTE, table, checks, faq, contactBand, inquiryUrl, inquiryForm, esc, longDate,
  imageUrl, recordsTable, rolesTable, publishedCredentials, modelSections, definition, CONSULT, askUrl, showcaseBand, makerRoster, makerName,
  scene, samBand, samPortrait, samBio, DISCLAIMER, countLabel, breadcrumbJsonLd, serviceJsonLd, faqJsonLd, articleJsonLd, modelsJsonLd, contactJsonLd,
  statementBand, companyTable, samRole,
} from './partials.mjs';
import { prosthetics, categories, byKey } from './content/categories.mjs';
import { types, typeCount, word } from './content/types.mjs';
import { models, checkedOn, countModels, countMakers, allGroups } from './content/models.mjs';
import { products, productById, fullName, sheetOf, livePages, hasPage, factDates, factsOn } from './content/products.mjs';
import { sceneOf } from './content/scenes.mjs';
import { photoOf, privatePreview } from './media.mjs';
import { manufacturers as prostheticMakers, manufacturerOf, showcase } from './content/manufacturers.mjs';
import { moments } from './content/moments.mjs';
import { kinds, partners } from './content/guide.mjs';
import { services } from './content/services.mjs';
import { guides, guideBySlug, guidePath } from './content/guides.mjs';
import { faqs } from './content/faqs.mjs';
import { buyers, NEEDED } from './content/buyers.mjs';
import { needed } from './media.mjs';
import { documents, docBySlug, docPath } from './content/documents.mjs';

const slugId = (t) => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const modelCount = countModels(...allGroups);
const makerCount = countMakers(...allGroups);

const consult = (category) => inquiryUrl(category ? { path: 'facility', category } : { path: 'facility' });
const partner = inquiryUrl({ path: 'manufacturer' });
const ask = (request) => inquiryUrl(request ? { path: 'facility', request } : { path: 'facility' });
const general = inquiryUrl({ path: 'general' });

// ---------------------------------------------------------------- SHARED BLOCKS
/**
 * Link card for any page object that has path, nav and short. Cards are text only: a card and the page it opens are
 * two places, and a picture appears in one place only. Give a card a picture only if nothing else on the site uses it.
 */
const tile = (c, { cls = '', note = c.operator || '', img = '' } = {}) => `<a class="tile${cls ? ` ${cls}` : ''}${sceneOf(img) ? ' has-pic' : ''}" href="${c.path}">
        ${scenePic(img, { alt: '', sizes: '(max-width: 620px) 100vw, 34vw' })}<h3>${c.nav}</h3><p>${c.short}</p>
        <p class="op">${note}<span class="go" aria-hidden="true">→</span></p>
      </a>`;
const typeTile = (k) => tile(types[k], { note: countLabel(typeCount(types[k])) });
const typeTiles = (keys, title, lead = '') => `
<section class="section" aria-labelledby="browse">
  <div class="wrap">
    <h2 id="browse">${title}</h2>
    ${lead ? `<p class="section-lead">${lead}</p>` : ''}
    <div class="tiles${keys.length === 3 ? '' : ' pairs'}">
      ${keys.map(typeTile).join('\n      ')}
    </div>
  </div>
</section>`;
const guideTile = (g) => tile({ path: guidePath(g.slug), nav: g.nav, short: g.description }, { note: 'Read the guide' });

const docRow = (d) => `<li><div><h3><a href="${docPath(d.slug)}">${d.title}</a></h3><p>${d.short}</p><p class="op">${d.for}</p></div><a class="btn btn-secondary" href="${docPath(d.slug)}">Open PDF<span class="visually-hidden">: ${d.title}</span></a></li>`;
const docBlock = (slug) => (slug ? `<section class="section" aria-labelledby="doc-h"><div class="wrap"><h2 id="doc-h">Take this with you</h2><ul class="docs">${docRow(docBySlug[slug])}</ul></div></section>` : '');

const pros = ['/prosthetics/', 'Prosthetics'];
const hubs = {
  upper: { crumbs: [pros, [prosthetics.upper.path, 'Arms and hands']], section: '/prosthetics/' },
  lower: { crumbs: [pros, [prosthetics.lower.path, 'Legs and feet']], section: '/prosthetics/' },
  rehab: { crumbs: [['/rehabilitation-robotics/', 'Rehabilitation']], section: '/rehabilitation-robotics/' },
  transport: { crumbs: [['/transport/', 'Transport']], section: '/transport/' },
  humanoids: { crumbs: [['/medical-humanoids/', 'Medical humanoids']], section: '/medical-humanoids/' },
  robotics: { crumbs: [['/medical-robotics/', 'Medical robotics']], section: '/medical-robotics/' },
};

// ---------------------------------------------------------------- HOME
// The models on the home page, in this order. Names and makers come from models.mjs. A model's photo is on its own page only.
// A link to the full list closes the grid, so an odd number leaves no empty space.
const LINEUP = ['brainco-bionic-hand', 'covvi-hand', 'i-limb-quantum', 'bebionic', 'taska-handgen2', 'hero-arm', 'michelangelo'];
const lineup = LINEUP.map((id) => models.hands.items.find((m) => m.id === id));
const lineupWord = word(lineup.length).replace(/^./, (c) => c.toUpperCase());

const momentCard = (m) => `<li><a class="moment" href="${m.link[0]}">
        ${scene(m, { sizes: '(max-width: 620px) 100vw, 50vw' })}
        <h3>${m.title}</h3><p>${m.text}</p><span class="more" aria-hidden="true">${m.link[1]} →</span><span class="visually-hidden">See ${m.link[1].toLowerCase()}</span></a></li>`;

const limbTile = (hub, nav, short) => tile({ path: hub.path, nav, short }, { img: hub.cardImg, note: countLabel(hub.types.reduce((n, k) => n + typeCount(types[k]), 0)) });

const lineupCard = (m) => {
  const p = productById[m.id];
  return `<li class="lineup-card">
        <p class="kind">Bionic hand</p>
        <h3>${productLink(p)}</h3><p class="by">${esc(p.maker)}</p>
        <p class="model-links">${hasPage(p) ? `<a href="${p.path}">Full specs<span class="visually-hidden"> for the ${esc(fullName(p))}</span></a>` : `<a href="${types.hands.path}#${p.id}">Compare<span class="visually-hidden"> the ${esc(fullName(p))}</span></a>`}<a href="${askUrl(p)}">${QUOTE}<span class="visually-hidden">: ${esc(fullName(p))}</span></a></p></li>`;
};

const home = () =>
  layout({
    path: '/',
    title: 'Medical Robotics & Limb Prosthetics | Rovkin Robotics',
    description:
      'Rovkin Robotics sources advanced limb prosthetics and medical robotics for clinics, hospitals and rehabilitation centers. Based in West Palm Beach, Florida.',
    body: `
<section class="hero on-dark" aria-labelledby="hero-h">
  <div class="hero-stage" data-hero>
    <picture>
      <source media="(max-width: 760px)" srcset="/assets/video/life-back-phone.webp" width="960" height="720">
      <img class="hero-still" src="/assets/video/life-back-desktop.webp" width="1920" height="1080" fetchpriority="high" alt="A father with a black prosthetic hand pours coffee at a kitchen table while his daughter smiles up at him">
    </picture>
  </div>
  <div class="wrap hero-row"><div class="hero-copy">
    <h1 id="hero-h">Medical Robotics &amp; Advanced Limb Prosthetics</h1>
    <p class="lead">Connecting healthcare professionals with emerging robotics, assistive devices and prosthetic technology.</p>
    <div class="actions">
      ${btn(consult(), CONSULT)}
      ${btn('/prosthetics/', 'Explore prosthetic solutions', 'secondary')}
    </div>
    <p class="hero-third">Make medical devices? ${more(partner, 'Discuss a distribution partnership')}</p>
  </div></div>
  <p class="hero-note"><button class="hero-toggle" type="button" hidden>Pause video</button></p>
</section>

${statementBand()}

${showcaseBand(showcase)}

<section class="section moments" aria-labelledby="moments-h">
  <div class="wrap">
    <div class="head-row">
      <h2 id="moments-h">Real Moments — Getting Their Life Back</h2>
      <p class="section-lead">Behind every order is someone who wants an ordinary day back.</p>
    </div>
    <ul class="moment-grid">
      ${moments.map(momentCard).join('\n      ')}
    </ul>
    <p class="fine">The people shown aren’t Rovkin patients.</p>
  </div>
</section>

<section class="section tint" aria-labelledby="lineup-h">
  <div class="wrap">
    <div class="head-row">
      <h2 id="lineup-h">Featured Prosthetic Lineup</h2>
      <p class="section-lead">${lineupWord} of the ${countModels('hands')} bionic hands we compare, by size, weight, grips and water rating.</p>
    </div>
    <ul class="lineup">
      ${lineup.map(lineupCard).join('\n      ')}
      <li class="lineup-all"><a href="${types.hands.path}"><span class="n">${countModels('hands')}</span> <span>bionic hands, compared side by side</span><span aria-hidden="true">→</span></a></li>
    </ul>
    <h3 class="quick-h">Every prosthetic category</h3>
    <ul class="quick">${[...prosthetics.upper.types, ...prosthetics.lower.types].map((k) => `<li><a href="${types[k].path}">${types[k].nav} <span>${typeCount(types[k])}<span class="visually-hidden"> models</span></span></a></li>`).join('')}</ul>
    ${DISCLAIMER}
  </div>
</section>

<section class="section flagship" aria-labelledby="pros-h">
  <div class="wrap flagship-grid">
    <div class="flagship-copy">
      <h2 id="pros-h">Prosthetics come first here</h2>
      <p class="section-lead">Hands, elbows, knees and feet come from different makers, each with its own account rules, training and lead times. We give licensed clinics one place to compare them and one contact for the order.</p>
      <p class="fine">For licensed prosthetic and orthotic clinics. Patients are assessed and fitted by their own clinician.</p>
    </div>
    <div class="tiles pairs">
      ${limbTile(prosthetics.upper, 'Arms and hands', 'Bionic hands, electric hooks, elbows and full arms, and devices for partial hands and fingers.')}
      ${limbTile(prosthetics.lower, 'Legs and feet', 'Microprocessor and powered knees, ankles, feet, liners and suspension.')}
    </div>
  </div>
</section>

<section class="section tint" aria-labelledby="fac-h">
  <div class="wrap">
    <div class="head-row">
      <h2 id="fac-h">Robotics for the rest of the facility</h2>
      <p class="section-lead">Each one says who runs it, because that changes training, risk review and staffing.</p>
    </div>
    <div class="tiles five">
      ${tile(byKey['patient-transfer'], { cls: 'wide' })}
      ${tile(byKey['assistive-arms'], { cls: 'wide' })}
      ${tile(byKey.logistics)}
      ${tile(byKey.rehabilitation)}
      ${tile(byKey.humanoids)}
    </div>
  </div>
</section>

<section class="section cred on-dark" id="credentials" aria-labelledby="cred-h">
  <div class="wrap">
    <div class="head-row">
      <h2 id="cred-h">Credentials &amp; Compliance</h2>
      <div>
        <p class="section-lead">A clinician’s certification, a clinic’s accreditation, a company’s ISO certificate and a product’s FDA clearance each prove something different. We keep them apart, name the holder and point you to the official record.</p>
      </div>
    </div>
    ${recordsTable()}
    <div class="cred-foot">
      <p><strong>Rovkin’s role is sourcing and coordination.</strong> Patient assessment, clinical selection, fitting and treatment planning are provided by appropriately licensed clinicians, under the service arrangement in place.</p>
      ${btn('/compliance/', 'How we handle credentials', 'secondary')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="how-h">
  <div class="wrap">
    <h2 id="how-h">From first call to first use</h2>
    <ol class="steps">
      <li><h3>Describe the need</h3><p>Your facility, the task, the space and the timing. Leave out anything about individual patients.</p></li>
      <li><h3>See options side by side</h3><p>Published specifications, account requirements, regulatory records and lead times, with gaps marked as gaps.</p></li>
      <li><h3>Get a clear quote</h3><p>Equipment, shipping, installation, training, software and service on separate lines.</p></li>
      <li><h3>Plan the handover</h3><p>We line up delivery, manufacturer training and your acceptance checks, and tell you who to call afterward.</p></li>
    </ol>
  </div>
</section>

<section class="section tint" aria-labelledby="guides-h">
  <div class="wrap">
    <div class="head-row">
      <h2 id="guides-h">Buying guides, with sources</h2>
      <p class="section-lead">Direct answers to the questions procurement and clinic teams ask first. ${more('/guides/', 'See all guides')}</p>
    </div>
    <div class="tiles">
      ${['microprocessor-vs-powered-vs-mechanical-knees', 'fda-registered-cleared-approved', 'hospital-robot-pilot-plan'].map((g) => guideTile(guideBySlug[g])).join('\n      ')}
    </div>
    ${buyers.length ? buyLinks('How to buy') : ''}
  </div>
</section>

${faq('faq', 'Questions we hear most', [...faqs[0].items.slice(0, 2), faqs[0].items[4], faqs[4].items[1]], more('/faq/', 'See all questions'))}

<section class="section maker" aria-labelledby="mk-h">
  <div class="wrap split">
    <h2 id="mk-h">For manufacturers</h2>
    <div>
      <p class="section-lead">We’re building a focused medical line: prosthetics first, then assistive, transfer, logistics and rehabilitation robotics. If you want careful representation with clinics and hospitals across the United States, we’d like to talk.</p>
      <div class="actions">${btn(partner, 'Discuss a distribution partnership')}${btn('/manufacturers/', 'How we work with makers', 'secondary')}</div>
    </div>
  </div>
</section>

${samBand(consult())}`,
  });

// ---------------------------------------------------------------- PROSTHETICS
const cols = ['Type', 'What it is', 'What to check'];

/** A row of links to the how-to-buy pages. */
const buyLinks = (title, list = buyers) => `<h3 class="quick-h">${title}</h3>
    <ul class="quick">${list.map((b) => `<li><a href="${b.path}">${b.nav}</a></li>`).join('')}</ul>`;

/** Product pages lead to the page on how to buy that kind of product. */
const buyLink = (group, path) => {
  const b = buyers.find((x) => x.groups.includes(group) || x.from?.includes(path));
  return b ? `\n    <p class="next">Buying: ${more(b.path, b.h1)}</p>` : '';
};

function solution(c, { crumbs, section }) {
  const g = c.guide && guideBySlug[c.guide];
  return layout({
    path: c.path,
    section,
    cta: consult(c.key),
    title: c.title,
    description: c.description,
    share: shareOf(c.img),
    updated: c.models ? checkedOn : site.updated,
    jsonLd: [breadcrumbJsonLd(crumbs), serviceJsonLd(c), ...(c.models ? [modelsJsonLd(c.path, c.models, c.nav)] : []), faqJsonLd(c.faq)],
    body: `
${pageHero({ h1: c.h1, lead: c.opening || c.lead, img: c.img, crumbs, actions: `${btn(consult(c.key), CONSULT)}${c.models ? btn('#models', models[c.models].items.length === 1 ? 'See the model' : 'Compare models', 'secondary') : btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}` })}
${c.define ? definition(c.define) : ''}
${c.types?.length === 1 ? typeRow(types[c.types[0]], c.typesTitle, undefined, c.typesImg) : c.types ? typeTiles(c.types, c.typesTitle, 'Each page lists the models, with the figures their makers publish.') : ''}
${c.types ? fromLine(c.types, `${c.types.length === 1 ? types[c.types[0]].nav : c.nav} in our line`) : ''}
${c.models ? modelSections({ key: c.models, category: c.key, name: c.nav }) : ''}
<section class="section" aria-labelledby="${c.key === 'humanoids' ? 'fit' : 'types'}">
  <div class="wrap">
    <h2 id="${c.key === 'humanoids' ? 'fit' : 'types'}">${c.rowsTitle}</h2>
    ${table({ caption: c.rowsTitle, cols: c.key === 'humanoids' ? ['Scope', 'Examples', 'Our position'] : cols, rows: c.rows })}
  </div>
</section>
${
  c.uses
    ? `
<section class="section uses" aria-labelledby="uses">
  <div class="wrap split">
    <h2 id="uses">Where it fits</h2>
    <ul class="plain-list">${c.uses.map((u) => `<li>${u}</li>`).join('')}</ul>
  </div>
</section>`
    : ''
}
<section class="section" aria-labelledby="checks">
  <div class="wrap">
    <h2 id="checks">${c.checksTitle}</h2>
    ${checks(c.checks)}
    ${g ? `<p class="next">Next: ${more(guidePath(g.slug), g.h1)}</p>` : ''}${buyLink(c.models, c.path)}
  </div>
</section>

${faq('faq', 'Questions', c.faq)}

${contactBand({ href: consult(c.key) })}`,
  });
}

/** A category with a single product type gets one wide row instead of a lone card. */
function typeRow(t, title, label = `Compare ${t.nav.toLowerCase()}`, img = '') {
  if (sceneOf(img)) return `<section class="section" aria-labelledby="types-h">
  <div class="wrap"><div class="row-item">
    <div class="row-img">${scenePic(img, { sizes: '(max-width: 760px) 100vw, 45vw' })}</div>
    <div><h2 id="types-h">${title}</h2><p class="answer-lead">${t.lead}</p>${btn(t.path, label, 'secondary')}</div>
  </div></div>
</section>`;
  return `<section class="section" aria-labelledby="types-h">
  <div class="wrap split type-row">
    <h2 id="types-h">${title}</h2>
    <div><p class="answer-lead">${t.lead}</p>${btn(t.path, label, 'secondary')}</div>
  </div>
</section>`;
}

// ---------------------------------------------------------------- PRODUCT TYPE PAGES
function typePage(t) {
  const { crumbs: parent, section } = hubs[t.hub];
  const crumbs = [...parent, [t.path, t.nav]];
  const g = t.guide && guideBySlug[t.guide];
  const related = [...t.related.map((k) => tile(types[k], { note: '' })), ...(t.relatedPaths || []).map((p) => tile(categories.find((c) => c.path === p), { note: '' })), ...(g ? [guideTile(g)] : [])];
  return layout({
    path: t.path,
    section,
    cta: consult(t.category),
    title: t.title,
    description: t.description,
    share: shareOf(t.img),
    updated: checkedOn,
    jsonLd: [breadcrumbJsonLd(crumbs), modelsJsonLd(t.path, t.models, t.nav), faqJsonLd(t.faq)],
    body: `
${pageHero({ h1: t.h1, lead: t.lead, img: t.img, crumbs, actions: `${btn('#models', 'Compare models')}${btn(consult(t.category), CONSULT, 'secondary')}` })}
${definition(t.define)}
${modelSections({ key: t.models, category: t.category, name: t.nav })}
<section class="section tint" aria-labelledby="checks">
  <div class="wrap">
    <h2 id="checks">What to check before ordering</h2>
    ${checks(t.checks)}${t.next ? `\n    <p class="next">Next: ${more(guidePath(t.next), guideBySlug[t.next].h1)}</p>` : ''}${buyLink(t.models)}
  </div>
</section>
${faq('faq', 'Questions', t.faq)}
<section class="section" aria-labelledby="related">
  <div class="wrap">
    <h2 id="related">Related pages</h2>
    <div class="tiles${related.length === 4 ? ' four' : ''}">
      ${related.join('\n      ')}
    </div>
  </div>
</section>
${contactBand({ title: 'Ask about a model', text: 'Name the models you’re weighing up, or describe the need in general terms. No patient details, please.', href: consult(t.category) })}`,
  });
}

// ---------------------------------------------------------------- PRODUCT PAGES (one per model)
/** Title and description built from the model's own name, maker and figures, within the length search engines show. */
const first = (list, max) => list.find((x) => x.length <= max) || list.at(-1);
const productTitle = (p) => {
  const last = p.noun.split(' ').at(-1).toLowerCase();
  const noun = p.name.toLowerCase().includes(last) ? '' : ` ${p.noun.replace(/\b[a-z]/g, (c) => c.toUpperCase()).replace(/ And /g, ' and ')}`;
  const by = fullName(p) === p.name ? '' : ` by ${p.maker}`;
  return first([`${p.name}${noun}${by} | Rovkin Robotics`, `${p.name}${by} | Rovkin Robotics`, `${p.name}${noun} | Rovkin Robotics`, `${p.name} | Rovkin Robotics`], 60);
};
const productDescription = (p) => {
  const files = Boolean(sheetOf(p) || p.downloads.length), extra = files ? ' and downloads' : '';
  // The figures the table holds, by name: "Weight, small" and "Weight, medium" are both "weight". Names that only make sense beside their value stay out.
  const labels = [...new Set(p.specs.map(([l]) => l.split(',')[0]).filter((l) => !/\d|\b(?:for|by|at|is|of|to|it|on)$|^(?:for|not|what|lifts|needs|versions?|model|models|included|user must|best|made)\b/i.test(l)).map((l) => l.replace(/^[A-Z](?=[a-z\s])/, (c) => c.toLowerCase())))];
  const lists = [5, 4, 3, 2, 1].map((n) => labels.slice(0, n)).filter((l) => l.length);
  const said = lists.map((l) => (files ? l.join(', ') : l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l.at(-1)}` : l[0]));
  return first([
    ...said.map((x) => `${fullName(p)}, ${p.noun.toLowerCase()}: ${x}${extra}. Request a quote from Rovkin Robotics. Ships nationwide.`),
    `${fullName(p)}, ${p.noun.toLowerCase()}: specifications${extra}. Request a quote from Rovkin Robotics. Ships nationwide.`,
    `${fullName(p)}: specifications${extra}. Request a quote from Rovkin Robotics. Ships nationwide.`,
  ], 160);
};
/** The other models of the same type, starting after this one so every page shows a different set. Models with their own page come first. */
const siblings = (p) => {
  const all = products.filter((x) => x.group === p.group && !x.usSalesEnded);
  const i = all.indexOf(p);
  const rest = [...all.slice(i + 1), ...all.slice(0, Math.max(i, 0))];
  return [...rest.filter(hasPage), ...rest.filter((x) => !hasPage(x))].slice(0, 3);
};
const size = (bytes) => (bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`);
/** What the page says about availability. It follows what the maker's own pages say about the US market. */
const availability = (p) => (p.us === 'sold'
  ? 'Available through Rovkin Robotics to clinics and healthcare facilities across the United States. Ships nationwide.'
  : 'Ask Rovkin Robotics about this model. We confirm US availability with the manufacturer as part of your quote, and ship nationwide.');
/** Questions a buyer asks about this exact model. Every answer uses only figures in the table or the steps we take. */
const productFaq = (p) => {
  const name = fullName(p);
  const list = [[`How do I get a price for the ${name}?`, `Send a quote request with the quantity, the setting and the date you need it. Rovkin Robotics confirms availability, lead time and account requirements with the manufacturer, then sends one itemized quote. Prices aren’t published here because they depend on size, options, training and service.`]];
  const figs = keyFigures(p, 4).filter(([, v]) => !/^(?:Not applicable|—)$/.test(v));
  if (figs.length >= 2) list.push([`What are the main specifications of the ${name}?`, `The manufacturer publishes these figures. ${figs.map(([k, v]) => `${k}: ${v}.`).join(' ')} The full table is on this page.`]);
  list.push([`Where does Rovkin Robotics supply the ${name}?`, p.us === 'sold'
    ? 'To clinics and healthcare facilities across the United States, with shipping nationwide from our coordination office in West Palm Beach, Florida. Fitting, prescription and clinical use stay with licensed professionals at your facility.'
    : 'We serve clinics and healthcare facilities across the United States and ship nationwide. For this model we first confirm US availability and its regulatory record with the manufacturer, and tell you the answer before you commit to anything.']);
  return list;
};
/** Product data for search engines and AI assistants. No offer and no price: pricing is on request. */
const productJsonLd = (p) => {
  const ph = photoOf(p);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${site.origin}${p.path}#product`,
    name: fullName(p),
    url: `${site.origin}${p.path}`,
    description: p.text.replace(/<[^>]+>/g, ''),
    category: p.noun,
    brand: { '@type': 'Brand', name: p.maker },
    ...(ph?.own ? { image: `${site.origin}${ph.src}` } : {}),
    ...(p.article && !/[/,]/.test(p.article) ? { mpn: p.article } : {}),
    additionalProperty: p.specs.map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
  };
};

function productPage(p) {
  const t = p.page;
  const { crumbs: parent, section } = t.hub ? hubs[t.hub] : { crumbs: [], section: t.path };
  const base = parent.some(([href]) => href === t.path) ? parent : [...parent, [t.path, t.nav]];
  const crumbs = [...base, [p.path, p.name]];
  const sheet = sheetOf(p);
  const others = siblings(p);
  const ph = photoOf(p);
  const questions = productFaq(p);
  const views = [2, 3, 4, 5].map((n) => `gallery-${p.id}-${n}`).filter(sceneOf); // our own pictures, each used only here
  const files = [...(sheet ? [[`Rovkin Robotics spec sheet: ${fullName(p)}`, sheet, 'PDF']] : []), ...p.downloads.map((d) => [`${d.label}: ${fullName(p)}`, d.url, `PDF${d.bytes ? `, ${size(d.bytes)}` : ''}, from ${p.maker}`])];
  const sources = [...new Set([p.url, ...p.specs.map(([, , u]) => u), ...p.features.map(([, u]) => u), ...p.indications.map(([, u]) => u)])];
  return layout({
    path: p.path,
    section,
    cta: askUrl(p),
    title: productTitle(p),
    description: productDescription(p),
    share: ph?.own ? { src: ph.src.replace('.webp', '.jpg'), alt: ph.alt } : null,
    updated: p.features.length ? factsOn : p.checked || checkedOn,
    jsonLd: [breadcrumbJsonLd(crumbs), productJsonLd(p), faqJsonLd(questions)],
    body: `
<section class="product-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs.map(([h, l], i) => (i < crumbs.length - 1 ? `<li><a href="${h}">${esc(l)}</a></li>` : `<li aria-current="page">${esc(l)}</li>`)).join('')}</ol></nav>
    <div class="product-grid${ph ? '' : ' no-pic'}">
      ${ph ? `<figure class="product-pic">${productPic(p.id, { sizes: '(max-width: 900px) 100vw, 55vw', eager: true })}${ph.own ? '' : `<figcaption>Private preview: temporary stand-in until our own picture is ready.</figcaption>`}</figure>` : ''}
      <div class="product-copy">
        <p class="kind">${kinds[p.kind]}</p>
        <h1>${esc(p.name)}</h1>
        <p class="product-by">${esc(p.noun)} by <strong>${esc(p.makerLine)}</strong>${p.article ? `. Item: ${esc(p.article)}` : ''}</p>
        <p class="lead">${p.text}</p>
        <div class="actions">${btn(askUrl(p), QUOTE)}${files.length ? btn('#downloads', 'Specs and downloads', 'secondary') : ''}</div>
        <p class="available"><strong>Pricing on request.</strong> ${availability(p)}</p>
      </div>
    </div>
  </div>
</section>
${p.features.length || p.indications.length ? `<section class="section product-facts" aria-label="Key features and indications">
  <div class="wrap split-even">
    ${p.features.length ? `<div><h2 id="features">Key features</h2><ul class="plain-list">${p.features.map(([x]) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
    ${p.indications.length ? `<div><h2 id="indications">Indications and use</h2><ul class="plain-list">${p.indications.map(([x]) => `<li>${esc(x)}</li>`).join('')}</ul><p class="fine">As the manufacturer publishes them. A licensed professional decides what suits each patient or setting.</p></div>` : ''}
  </div>
</section>` : ''}
${views.length ? `<section class="section product-views" aria-labelledby="views">
  <div class="wrap"><h2 id="views">More views</h2><div class="views">${views.map((v) => scenePic(v, { sizes: '(max-width: 760px) 100vw, 33vw' })).join('')}</div></div>
</section>` : ''}
<section class="section tint" aria-labelledby="specs">
  <div class="wrap product-cols">
    <div>
      <h2 id="specs">Specifications</h2>
      <table class="spec-table"><caption class="visually-hidden">${esc(fullName(p))}: specifications</caption><tbody>
        ${p.specs.map(([l, v]) => `<tr><th scope="row">${esc(l)}</th><td>${esc(v)}</td></tr>`).join('\n        ')}
      </tbody></table>
      <p class="fine">Figures published by the manufacturer, ${factDates(p)}. Anything not published is left out. ${sources.map((u, i) => `<a href="${u}" rel="noopener">Source ${i + 1}</a>`).join(', ')}</p>
    </div>
    <div class="product-aside">
      ${files.length ? `<section class="product-side" aria-labelledby="downloads">
        <h2 id="downloads">Downloads</h2>
        <ul class="downloads-list">${files.map(([l, u, note]) => `<li><a href="${u}"${u.startsWith('/') ? '' : ' rel="noopener"'}>${esc(l)}</a><span>${esc(note)}</span></li>`).join('')}</ul>
      </section>` : ''}
      <section class="product-side" aria-labelledby="before">
        <h2 id="before">What your quote covers</h2>
        <ul class="plain-list">
          <li>Device, options, shipping, training and service on separate lines</li>
          <li>Availability, lead time and warranty terms in writing</li>
          <li>Account or training requirements, and the regulatory record for your use</li>
        </ul>
        <p>${more(`${t.path}#checks`, `What to check: ${t.nav.toLowerCase()}`)}</p>
      </section>
    </div>
  </div>
</section>
${faq('faq', `Questions about the ${esc(p.name)}`, questions)}
${others.length ? `<section class="section tint" aria-labelledby="others">
  <div class="wrap">
    <div class="head-row"><h2 id="others">Compare with</h2><p class="section-lead">${more(t.path, `All ${countModels(p.group)}: ${t.nav.toLowerCase()}`)}</p></div>
    <ul class="model-list cards">${others.map((o) => `
      ${modelCard(o, { text: false })}`).join('')}
    </ul>
  </div>
</section>` : ''}
${contactBand({ title: `Request a quote: ${esc(p.name)}`, text: 'Tell us how many you need and when. No patient details, please.', href: askUrl(p), label: QUOTE })}`,
  });
}

// ---------------------------------------------------------------- PRODUCT LINE (every model on one page)
const LINE = [...Object.values(types), ...categories].filter((x) => x.models);
function productLine() {
  const crumbs = [['/products/', 'Products']];
  const groups = LINE.map((x) => [x, products.filter((p) => p.group === x.models && !p.usSalesEnded)]).filter(([, l]) => l.length);
  const total = groups.reduce((n, [, l]) => n + l.length, 0);
  return layout({
    path: '/products/',
    cta: consult(),
    share: shareOf('top-products'),
    title: 'Prosthetics & Medical Robotics Products | Rovkin Robotics',
    description: `The Rovkin Robotics product line: ${total} prosthetic and medical robotics models with specifications, for clinics and facilities nationwide. Request a quote.`,
    updated: checkedOn,
    jsonLd: [breadcrumbJsonLd(crumbs), { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Rovkin Robotics product line', numberOfItems: total, itemListElement: groups.flatMap(([, l]) => l).map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: fullName(p), url: `${site.origin}${hasPage(p) ? p.path : `${p.page.path}#${p.id}`}` })) }],
    body: `
${pageHero({
  h1: 'Product line',
  lead: `${total} models in ${word(groups.length)} groups, from bionic hands and microprocessor knees to hospital robots. Each one lists its published specifications. Pricing on request, with shipping across the United States.`,
  img: 'top-products',
  crumbs,
  actions: `${btn(consult(), CONSULT)}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}
<nav class="section line-nav" aria-label="Product groups"><div class="wrap"><ul class="quick">${groups.map(([x, l]) => `<li><a href="#${x.models}">${x.nav} <span>${l.length}</span></a></li>`).join('')}</ul></div></nav>
${groups.map(([x, l], i) => `<section class="section${i % 2 ? ' tint' : ''}" aria-labelledby="${x.models}">
  <div class="wrap">
    <div class="head-row"><h2 id="${x.models}">${x.nav}</h2><p class="section-lead">${x.short} ${more(x.path, 'Compare them side by side')}</p></div>
    <ul class="model-list cards line">${[...l.filter(hasPage), ...l.filter((p) => !hasPage(p))].map((p) => `
      ${modelCard(p, { text: false })}`).join('')}
    </ul>
  </div>
</section>`).join('\n')}
${contactBand({ title: 'Ask about a product', text: 'Name the models you’re weighing up, or describe the need in general terms. No patient details, please.', href: consult() })}`,
  });
}

/** The models of these groups that have their own page, as cards on a hub page. */
const fromLine = (keys, title, max = 6) => {
  const pool = keys.map((k) => livePages.filter((p) => p.group === k && !p.usSalesEnded));
  const list = [];
  for (let i = 0; list.length < max && pool.some((l) => l[i]); i++) for (const l of pool) if (l[i] && list.length < max) list.push(l[i]);
  return list.length < 2 ? '' : `<section class="section" aria-labelledby="line">
  <div class="wrap">
    <div class="head-row"><h2 id="line">${title}</h2><p class="section-lead">Specifications, indications and downloads for each model. ${more('/products/', 'See the whole product line')}</p></div>
    <ul class="model-list cards">${list.map((p) => `
      ${modelCard(p, { text: false })}`).join('')}
    </ul>
  </div>
</section>`;
};

const prostheticsHub = () => {
  const crumbs = [['/prosthetics/', 'Prosthetics']];
  const { upper, lower } = prosthetics;
  return layout({
    path: '/prosthetics/',
    cta: consult('prosthetics'),
    title: 'Advanced Limb Prosthetics for Clinics | Rovkin Robotics',
    share: shareOf('top-prosthetics'),
    description:
      'Upper- and lower-limb prosthetic systems for licensed O&P clinics: bionic hands, elbows, knees, ankles, feet and components, compared and sourced in one place.',
    jsonLd: [breadcrumbJsonLd(crumbs), serviceJsonLd({ path: '/prosthetics/', nav: 'Limb prosthetics', description: 'Sourcing of upper- and lower-limb prosthetic systems and components for licensed clinics.' })],
    body: `
${pageHero({
  h1: 'Advanced limb prosthetics',
  lead: 'For licensed orthotic and prosthetic clinics that want to compare systems across makers, understand each maker’s requirements and place one coordinated order.',
  img: 'top-prosthetics',
  crumbs,
  actions: `${btn(consult('prosthetics'), CONSULT)}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}

${[upper, lower]
  .map(
    (c, i) => `<section class="section" aria-labelledby="${c.key}">
  <div class="wrap">
    <div class="head-row"><h2 id="${c.key}">${i ? 'Legs and feet' : 'Arms and hands'}</h2><p class="section-lead">${c.lead} ${more(c.path, `${c.nav} overview`)}</p></div>
    <div class="tiles${c.types.length === 4 ? ' four' : ''}">
      ${c.types.map(typeTile).join('\n      ')}
    </div>
  </div>
</section>`
  )
  .join('\n')}
${fromLine([...upper.types, ...lower.types].filter((k) => k !== 'liners'), 'Prosthetic models in our line')}
<section class="section tint" aria-labelledby="words">
  <div class="wrap">
    <h2 id="words">Four words that change the quote</h2>
    ${table({
      caption: 'How prosthetic devices are powered and controlled',
      cols: ['Term', 'What it means', 'What it asks of the clinic'],
      rows: [
        ['Myoelectric', 'Motors move the device. Sensors on the skin read muscle signals to control it.', 'Electrode placement, control training, charging'],
        ['Microprocessor-controlled', 'Sensors and a processor adjust resistance many times a second. Most of these joints don’t drive movement.', 'Software setup, charging, scheduled service'],
        ['Powered', 'A motor adds movement, as in a powered knee or elbow.', 'More weight and battery planning, maker training'],
        ['Mechanical or body-powered', 'Moved by the user’s own joints, a cable or a harness. Nothing to charge.', 'Precise fit, wear parts, fewer electronics to maintain'],
      ],
    })}
  </div>
</section>

<section class="section" aria-labelledby="clinic">
  <div class="wrap split">
    <h2 id="clinic">What a clinic gets from us</h2>
    <div>
      <ul class="plain-list">
        <li>A side-by-side comparison of the models you name, using each maker’s published data</li>
        <li>A clear answer on whether your clinic can open an account or needs product training first</li>
        <li>One quote that separates device, components, shipping, training and service</li>
        <li>Follow-up on lead times, repairs and warranty questions with the maker</li>
      </ul>
      <p class="fine">Assessment, device selection, fitting and treatment planning stay with your licensed practitioners. There’s no online checkout for patient-specific devices.</p>
    </div>
  </div>
</section>

${contactBand({ title: 'Ask about a device', text: 'Send the models you’re weighing up, or just the clinical need in general terms. No patient details, please.', href: consult('prosthetics') })}`,
  });
};

// ---------------------------------------------------------------- TRANSPORT HUB
const transport = () => {
  const crumbs = [['/transport/', 'Transport']];
  const items = [byKey['patient-transfer'], byKey.logistics];
  const questions = [
    ['What is the difference between patient transfer equipment and a hospital robot?', 'Patient transfer equipment moves a person from one surface to another, and trained staff run every move. A delivery robot carries supplies and drives itself. They have different safety rules, budgets and owners.'],
    ['Which should a hospital start with?', 'Start with the problem you can already measure. Staff injuries and slow bed-to-stretcher moves point to transfer equipment. Nurses walking specimens and medication around the building point to delivery robots.'],
    ['Can a robot push a patient in a bed or wheelchair?', 'We don’t source robots for that. Moving patients around a building stays with trained staff.'],
  ];
  return layout({
    path: '/transport/',
    title: 'Patient Transfer & Hospital Robots | Rovkin Robotics',
    description:
      'Two kinds of hospital transport equipment: powered systems that move patients between surfaces, and self-driving robots that carry supplies. Compare both here.',
    jsonLd: [breadcrumbJsonLd(crumbs), faqJsonLd(questions)],
    body: `
${pageHero({
  h1: 'Transport for patients and supplies',
  lead: 'Two different jobs that often land on the same purchasing desk. One moves people across a gap of a few inches. The other moves medication, specimens and linen across the building.',
  crumbs,
  actions: `${btn(consult(), CONSULT)}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}
<section class="section" aria-labelledby="browse">
  <div class="wrap">
    <h2 id="browse">Choose what you need to move</h2>
    <div class="tiles pairs">
      ${items.map((c) => tile(c, { note: `${countLabel(models[c.models].items.length)}. ${c.operator}.` })).join('\n      ')}
    </div>
  </div>
</section>
<section class="section tint" aria-labelledby="diff">
  <div class="wrap">
    <h2 id="diff">How the two compare</h2>
    ${table({
      caption: 'Patient transfer equipment and delivery robots compared',
      cols: ['Question', 'Patient transfer', 'Delivery robots'],
      rows: [
        ['What it moves', 'A lying patient, sideways between two surfaces', 'Medication, specimens, supplies, meals, linen'],
        ['Who controls it', 'Trained care staff, for every move', 'Drives itself after staff assign a trip'],
        ['Who usually buys it', 'Nursing, imaging, safe patient handling', 'Pharmacy, lab, materials management, operations'],
        ['Longest step', 'Trial on your own beds and tables', 'Elevators, doors and network approval'],
        ['First question to ask', 'Does it fit our surfaces and weight limits?', 'Can it use our elevators?'],
      ],
    })}
  </div>
</section>
<section class="section" aria-labelledby="read">
  <div class="wrap">
    <h2 id="read">Plan it properly</h2>
    <div class="tiles pairs">
      ${['patient-transfer-equipment-evaluation', 'hospital-robot-pilot-plan'].map((g) => guideTile(guideBySlug[g])).join('\n      ')}
    </div>
  </div>
</section>
${faq('faq', 'Questions', questions)}
${contactBand()}`,
  });
};

// ---------------------------------------------------------------- MEDICAL ROBOTICS HUB
const roboticsHub = () => {
  const crumbs = [['/medical-robotics/', 'Medical robotics']];
  return layout({
    path: '/medical-robotics/',
    title: 'Medical Robotics for Hospitals & Clinics | Rovkin Robotics',
    description:
      'Assistive arms, patient transfer, hospital delivery robots, rehabilitation robotics and supervised humanoid pilots, sourced for healthcare facilities.',
    jsonLd: [breadcrumbJsonLd(crumbs)],
    body: `
${pageHero({
  h1: 'Medical robotics for facilities',
  lead: 'Five categories, from equipment hospitals already use every day to humanoids that still belong in supervised pilots. We’ll tell you which is which.',
  crumbs,
  actions: btn(consult(), CONSULT),
})}
<section class="section" aria-label="Medical robotics categories">
  <div class="wrap rows">
    ${categories
      .map(
        (c) => `<article class="row-item">
      ${c.rowImg && sceneOf(c.rowImg) ? `<a href="${c.path}" class="row-img" tabindex="-1" aria-hidden="true">${scenePic(c.rowImg, { alt: '', sizes: '(max-width: 760px) 100vw, 40vw' })}</a>` : ''}
      <div><h2><a href="${c.path}">${c.nav}</a></h2><p>${c.lead}</p><p class="op">${c.operator}</p></div>
    </article>`
      )
      .join('\n    ')}
    ${buyers.some((b) => b.hub === 'robotics') ? `<p class="next">Buying: ${more(buyers.find((b) => b.hub === 'robotics').path, buyers.find((b) => b.hub === 'robotics').h1)}</p>` : ''}
  </div>
</section>
${contactBand()}`,
  });
};

// ---------------------------------------------------------------- SERVICES
const servicesHub = () => {
  const crumbs = [['/services/', 'Services']];
  return layout({
    path: '/services/',
    title: 'Sourcing, Training & Service Coordination | Rovkin Robotics',
    description:
      'Needs assessment, sourcing, demonstrations, training, delivery and warranty coordination for medical robotics and prosthetics, and what each step depends on.',
    jsonLd: [breadcrumbJsonLd(crumbs), serviceJsonLd({ path: '/services/', nav: 'Medical robotics', description: 'Needs assessment, sourcing, demonstration, training and service coordination for medical robotics and prosthetics.' })],
    body: `
${pageHero({
  h1: 'One contact from question to handover',
  lead: 'We coordinate the people a medical equipment purchase needs: the manufacturer, your clinicians, biomedical engineering, IT and procurement.',
  crumbs,
  actions: `${btn(consult(), CONSULT)}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}
<section class="section" aria-labelledby="browse">
  <div class="wrap">
    <h2 id="browse">Four services</h2>
    <div class="tiles four">
      ${services.map((x) => tile(x)).join('\n      ')}
    </div>
  </div>
</section>
<section class="section" aria-labelledby="what">
  <div class="wrap">
    <h2 id="what">What we do, and what it depends on</h2>
    <p class="section-lead">Scope is confirmed in writing for each order.</p>
    ${table({
      caption: 'Services and their conditions',
      cols: ['Service', 'What we do', 'Depends on'],
      rows: [
        ['Needs assessment', 'Go through the task, space, users, workflow and budget with you, and list what a product has to meet.', 'Time with the people who’ll use it'],
        ['<a href="/services/sourcing-and-quotes/">Sourcing and quotes</a>', 'Compare options and request pricing, lead times, regulatory records and account terms.', 'Manufacturer account rules and your eligibility'],
        ['<a href="/services/demonstrations-training/">Demonstrations</a>', 'Ask the manufacturer for a demonstration or trial and prepare a scoring sheet for your team.', 'Demo units and location'],
        ['<a href="/services/demonstrations-training/">Training</a>', 'Schedule the manufacturer’s own training for clinicians, operators and biomedical staff.', 'The manufacturer’s program and trainers'],
        ['<a href="/services/delivery-installation/">Delivery and installation</a>', 'Coordinate shipping, site preparation, installation and your acceptance checks.', 'Who the manufacturer authorizes to install'],
        ['<a href="/services/maintenance-warranty/">Maintenance and warranty</a>', 'Track service intervals and handle warranty and repair requests with the manufacturer.', 'Warranty terms and authorized service providers'],
      ],
    })}
  </div>
</section>
<section class="section tint" id="owned-equipment" aria-labelledby="own">
  <div class="wrap split">
    <h2 id="own">Already own the equipment?</h2>
    <div>
      <p>Send the make, model, serial number, warranty status and what’s going wrong. We’ll tell you whether we can help or whether it has to go straight to the manufacturer or its authorized service provider.</p>
      <p><strong>If equipment may be unsafe, stop using it.</strong> Follow your facility’s incident procedure and contact the manufacturer first. We aren’t an emergency service.</p>
      ${more(ask('support'), 'Send a service question')}
    </div>
  </div>
</section>
<section class="section" aria-labelledby="who">
  <div class="wrap">
    <h2 id="who">Who is responsible for what</h2>
    ${rolesTable()}
  </div>
</section>
${contactBand()}`,
  });
};

const servicePage = (x) => {
  const crumbs = [['/services/', 'Services'], [x.path, x.nav]];
  const i = services.indexOf(x);
  const next = services[(i + 1) % services.length];
  return layout({
    path: x.path,
    section: '/services/',
    cta: ask(x.request),
    title: x.title,
    description: x.description,
    jsonLd: [breadcrumbJsonLd(crumbs), serviceJsonLd(x), faqJsonLd(x.faq)],
    body: `
${pageHero({ h1: x.h1, lead: x.lead, crumbs, actions: `${btn(ask(x.request), CONSULT)}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}` })}
<section class="section" aria-labelledby="does">
  <div class="wrap duo">
    <div><h2 id="does">What we do</h2><ul class="plain-list">${x.does.map((d) => `<li>${d}</li>`).join('')}</ul></div>
    <div><h2>What we need from you</h2><ul class="plain-list">${x.needs.map((d) => `<li>${d}</li>`).join('')}</ul></div>
  </div>
</section>
<section class="section tint" aria-labelledby="depends">
  <div class="wrap split"><h2 id="depends">What it depends on</h2>${x.guide ? `<div><p class="answer-lead">${x.depends}</p><p class="next">Guide: ${more(guidePath(x.guide), guideBySlug[x.guide].h1)}</p></div>` : `<p class="answer-lead">${x.depends}</p>`}</div>
</section>
${faq('faq', 'Questions', x.faq, `Next service: ${more(next.path, next.nav)}`)}
${docBlock(x.doc)}
${contactBand({ href: ask(x.request) })}`,
  });
};

// ---------------------------------------------------------------- GUIDES
const guidesHub = () => {
  const crumbs = [['/guides/', 'Guides']];
  return layout({
    path: '/guides/',
    title: 'Prosthetics & Medical Robot Buying Guides | Rovkin Robotics',
    description:
      'Plain-language guides for clinics and hospitals: prosthetic knees, myoelectric arms, K-levels, FDA terms, patient transfer equipment and robot pilots.',
    jsonLd: [breadcrumbJsonLd(crumbs)],
    body: `
${pageHero({ h1: 'Buying guides', lead: 'Each guide answers one question in the first paragraph, then shows the detail and the official sources behind it.', crumbs })}
${guides.filter((g) => g.feature).map((g) => typeRow({ path: guidePath(g.slug), lead: g.description, nav: g.nav }, g.h1, 'Read the guide', g.rowImg)).join('')}
<section class="section" aria-labelledby="all">
  <div class="wrap"><h2 id="all">Pick a question</h2><div class="tiles">
      ${guides.filter((g) => !g.feature).map(guideTile).join('\n      ')}
  </div></div>
</section>
${buyers.length ? `<section class="section tint" id="how-to-buy" aria-labelledby="buy-h">
  <div class="wrap">
    <h2 id="buy-h">How to buy</h2>
    <p class="section-lead">Who sells it, what to settle first and who does what, for the people placing the order.</p>
    <div class="tiles four">
      ${buyers.map((b) => tile(b, { cls: 'slim', note: '' })).join('\n      ')}
    </div>
  </div>
</section>` : ''}
<section class="section" aria-labelledby="also"><div class="wrap split"><h2 id="also">Also useful</h2>
  <ul class="plain-list"><li>${more('/downloads/', 'Worksheets and scorecards to print')}</li><li>${more('/faq/', 'Questions and answers')}</li><li>${more('/technology-guide/', 'Maker directory')}</li><li>${more('/compliance/', 'How to check a credential')}</li></ul></div></section>
${contactBand()}`,
  });
};

const guidePage = (g) => {
  const path = guidePath(g.slug);
  const crumbs = [['/guides/', 'Guides'], [path, g.nav]];
  const linked = g.see.map((p) => [...Object.values(types), ...categories, ...services].find((x) => x.path === p)).filter(Boolean);
  const toc = [...(g.table ? [['compare', 'Side by side']] : []), ...g.sections.map(([h]) => [slugId(h), h]), ['faq', 'Questions'], ['sources', 'Sources']];
  return layout({
    path,
    section: '/guides/',
    cta: consult(g.category),
    title: g.title,
    description: g.description,
    updated: g.updated,
    type: 'article',
    share: shareOf(`top-${g.slug}`),
    jsonLd: [breadcrumbJsonLd(crumbs), articleJsonLd({ path, h1: g.h1, description: g.description, updated: g.updated, image: imageUrl(shareOf(`top-${g.slug}`)?.src) }), faqJsonLd(g.faq)],
    body: `
<article>
${pageHero({ h1: g.h1, lead: g.answer, img: `top-${g.slug}`, crumbs, byline: `By ${site.name}. Facts checked <time datetime="${g.updated}">${longDate(g.updated)}</time>.` })}
${g.table ? `<section class="section" aria-labelledby="compare"><div class="wrap"><h2 id="compare">Side by side</h2>${table({ ...g.table, cls: 'compare' })}</div></section>` : ''}
<div class="section guide-body"><div class="wrap guide-cols">
  <nav class="toc" aria-label="On this page"><p>On this page</p><ul>${toc.map(([id, l]) => `<li><a href="#${id}">${l}</a></li>`).join('')}</ul></nav>
  <div class="prose">
    ${g.sections.map(([h, b]) => `<section aria-labelledby="${slugId(h)}"><h2 id="${slugId(h)}">${h}</h2>${b}</section>`).join('\n    ')}
    <p class="fine">General information for healthcare buyers. It isn’t medical, legal or billing advice. Your licensed clinicians, payers and advisors have the final word.</p>
  </div>
</div></div>
${faq('faq', 'Questions', g.faq)}
<section class="section tint" aria-labelledby="sources"><div class="wrap split"><h2 id="sources">Sources</h2><ul class="plain-list">${g.sources.map(([l, u]) => `<li><a href="${u}" rel="noopener">${esc(l)}</a></li>`).join('')}</ul></div></section>
</article>
${docBlock(g.doc)}
${linked.length ? `<section class="section" aria-labelledby="related"><div class="wrap"><h2 id="related">Look at the products</h2><div class="tiles${linked.length === 2 ? ' pairs' : ''}">${linked.map((c) => tile(c, { note: '' })).join('')}</div></div></section>` : ''}
${contactBand({ href: consult(g.category) })}`,
  });
};

// ---------------------------------------------------------------- FAQ
const faqPage = () => {
  const crumbs = [['/faq/', 'Questions and answers']];
  return layout({
    path: '/faq/',
    title: 'Medical Robotics & Prosthetics FAQ | Rovkin Robotics',
    description:
      'Short answers about bionic hands, microprocessor knees, hospital robots, humanoids, FDA terms, patient privacy and how Rovkin Robotics works with manufacturers.',
    jsonLd: [breadcrumbJsonLd(crumbs), faqJsonLd(faqs.flatMap((g) => g.items))],
    body: `
${pageHero({ h1: 'Questions and answers', lead: 'Short answers for clinics, hospitals and manufacturers. If yours isn’t here, call or write and we’ll answer it.', crumbs })}
${faqs.map((g) => faq(g.id, g.title, g.items)).join('\n')}
${contactBand({ title: 'Didn’t find it?' })}`,
  });
};

// ---------------------------------------------------------------- DOWNLOADS
const downloads = () => {
  const crumbs = [['/downloads/', 'Downloads']];
  return layout({
    path: '/downloads/',
    title: 'Free Worksheets & Scorecards (PDF) | Rovkin Robotics',
    description:
      'Printable PDFs for medical equipment buyers: an evaluation scorecard, a prosthetic clinic sourcing worksheet, a robot pilot plan and a manufacturer overview.',
    jsonLd: [breadcrumbJsonLd(crumbs)],
    body: `
${pageHero({ h1: 'Downloads', lead: 'Worksheets and plans to print or fill in with your team. No sign-up. Please keep patient details off all of them.', crumbs })}
<section class="section" aria-labelledby="docs-h"><div class="wrap"><h2 id="docs-h">Four documents</h2><ul class="docs">${documents.map(docRow).join('')}</ul></div></section>
${contactBand()}`,
  });
};

// ---------------------------------------------------------------- COMPLIANCE
const compliance = () => {
  const crumbs = [['/compliance/', 'Credentials & compliance']];
  return layout({
    path: '/compliance/',
    title: 'Credentials & Compliance | Rovkin Robotics',
    description:
      'How Rovkin Robotics handles certifications, licenses, FDA records, safety checks and privacy, with official links so procurement teams can verify each one.',
    jsonLd: [breadcrumbJsonLd(crumbs)],
    body: `
${pageHero({
  h1: 'Credentials &amp; compliance',
  lead: 'Procurement teams have to be able to prove what they bought and who stood behind it. We make that straightforward: every credential we cite comes with a named holder, a scope, a date and an official record you can open.',
  crumbs,
})}
<section class="section" aria-labelledby="kinds">
  <div class="wrap">
    <h2 id="kinds">Five records, kept separate</h2>
    ${recordsTable()}
    <p class="next">Read next: ${more(guidePath('fda-registered-cleared-approved'), 'FDA registered, cleared or approved?')}</p>
  </div>
</section>
${publishedCredentials()}
<section class="section tint" aria-labelledby="who">
  <div class="wrap">
    <h2 id="who">Who is responsible for what</h2>
    <p class="section-lead">Rovkin sources and coordinates medical robotics and prosthetics for medical facilities. Patient assessment, clinical selection, fitting and treatment planning are provided by appropriately licensed clinicians, according to the service arrangement in place.</p>
    ${rolesTable()}
  </div>
</section>
<section class="section" aria-labelledby="ask">
  <div class="wrap">
    <h2 id="ask">What we ask manufacturers for</h2>
    ${checks([
      ['FDA status for your use', 'The clearance, approval or exemption for the exact model and intended use, with the FDA reference number.'],
      ['Quality system certificate', 'The ISO 13485 certificate, if the maker cites one, including the certification body, sites and expiry date.'],
      ['Instructions and warnings', 'Current instructions for use, contraindications, weight and size limits, and approved cleaning methods.'],
      ['Training and service', 'Who may fit, install, operate and repair the product, and how that is documented.'],
      ['Recalls and safety notices', 'Any open recall or safety notice on the model being quoted.'],
      ['Data and network security', 'What the device records, where it is stored, and how software updates are delivered.'],
    ])}
  </div>
</section>
<section class="section tint" aria-labelledby="words">
  <div class="wrap split">
    <h2 id="words">Words we use carefully</h2>
    <dl class="defs">
      <div><dt>“FDA registered”</dt><dd>Means an establishment is on FDA’s list. It isn’t an approval, so we never use it as a selling point.</dd></div>
      <div><dt>“FDA certified”</dt><dd>We don’t use this phrase. FDA doesn’t certify companies or issue registration certificates.</dd></div>
      <div><dt>“Partner”</dt><dd>Used only for a manufacturer with a signed agreement. Everyone else in our <a href="/technology-guide/">maker directory</a> is listed for reference.</dd></div>
      <div><dt>“Robotic”</dt><dd>Used only when a product is. Mechanical devices are labeled mechanical.</dd></div>
    </dl>
  </div>
</section>
<section class="section" aria-labelledby="priv">
  <div class="wrap split">
    <h2 id="priv">Privacy by leaving things out</h2>
    <div>
      <ul class="plain-list">
        <li>Our forms never ask for patient information, and they reject messages that appear to contain it</li>
        <li>There are no file uploads, so records can’t be sent to us by accident</li>
        <li>Inquiries go through Formspree, our form processor, which stores them in our account and emails them to us. This website keeps no copy</li>
        <li>The site uses no cookies, analytics or advertising trackers</li>
      </ul>
      ${more('/privacy/', 'Read the privacy notice')}
    </div>
  </div>
</section>
${contactBand({ title: 'Need a document?', text: 'Name the product or supplier and what your review requires. We’ll request the record from whoever holds it.' })}`,
  });
};

// ---------------------------------------------------------------- MANUFACTURERS
const manufacturers = () => {
  const crumbs = [['/manufacturers/', 'For manufacturers']];
  return layout({
    path: '/manufacturers/',
    title: 'Medical Device Distribution Partnerships | Rovkin Robotics',
    description:
      'For makers of prosthetics and medical robotics: how Rovkin Robotics represents products to clinics and hospitals nationwide, and what we need to begin.',
    jsonLd: [breadcrumbJsonLd(crumbs)],
    body: `
${pageHero({
  h1: 'Your devices, presented the way you’d present them',
  lead: 'Rovkin is building a focused medical line, starting with limb prosthetics. We’re looking for manufacturers who want accurate, careful representation across the United States.',
  crumbs,
  actions: `${btn(partner, 'Discuss a distribution partnership')}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}
<section class="section" id="makers" aria-labelledby="makers-h">
  <div class="wrap">
    <div class="head-row">
      <h2 id="makers-h">${prostheticMakers.length} prosthetic manufacturers in our catalog</h2>
      <p class="section-lead">The makers clinics can compare here today. Pick a name to see its models.</p>
    </div>
    ${makerRoster(prostheticMakers)}
    <p class="fine">Names belong to their owners.</p>
  </div>
</section>
<section class="section" aria-labelledby="focus">
  <div class="wrap">
    <h2 id="focus">Where we focus</h2>
    ${checks([
      ['Products', 'Limb prosthetics first. Then assistive arms, patient transfer, hospital logistics and rehabilitation robotics.'],
      ['Customers', 'O&P clinics, hospitals, rehabilitation centers, orthopedic and therapy practices, veterans’ care, and senior living.'],
      ['Territory', 'Nationwide, across the United States. Our office is in West Palm Beach, Florida.'],
      ['Buying model', 'Quote-based and tied to real facility requests. No open checkout for patient-specific devices.'],
    ])}
  </div>
</section>
<section class="section tint" aria-labelledby="ways">
  <div class="wrap">
    <h2 id="ways">Ways to work together</h2>
    ${table({
      caption: 'Partnership models',
      cols: ['Arrangement', 'What Rovkin does', 'Suits'],
      rows: [
        ['Referral', 'Introduces qualified clinics and facilities. You sell, contract and support directly.', 'Makers that sell only to licensed practitioners'],
        ['Dealer or reseller', 'Quotes and coordinates orders on your terms and price rules.', 'Facility equipment and components'],
        ['Territory distribution', 'Represents a product line across the United States, with shared goals.', 'Makers entering the US market'],
        ['Demonstrations and pilots', 'Finds sites, prepares the evaluation and gathers feedback.', 'New products that need reference sites'],
      ],
    })}
  </div>
</section>
<section class="section" aria-labelledby="commit">
  <div class="wrap duo">
    <div>
      <h2 id="commit">What you can hold us to</h2>
      <ul class="plain-list">
        <li>Your logo and photos appear only with your written permission</li>
        <li>Product claims match your approved labeling, with no added medical promises</li>
        <li>No mention of a partnership until an agreement is signed</li>
        <li>Clinical questions go to licensed clinicians or to your clinical team</li>
        <li>Complaints and safety reports are passed to you promptly</li>
      </ul>
    </div>
    <div>
      <h2>What we’ll ask you for</h2>
      <ul class="plain-list">
        <li>Account and customer eligibility rules, territory and pricing terms</li>
        <li>Regulatory records and labeling for each product</li>
        <li>Lead times, minimum orders and shipping options</li>
        <li>Training, demonstration units and service certification</li>
        <li>Warranty, returns, liability and insurance requirements</li>
      </ul>
    </div>
  </div>
</section>
<section class="section tint" aria-labelledby="listing">
  <div class="wrap split">
    <h2 id="listing">Your products on this site</h2>
    <div>
      <p class="section-lead">We compare ${modelCount} models from ${makerCount} makers by product type, using figures each maker publishes. If yours is listed, or should be, you can improve the entry.</p>
      <ul class="plain-list">
        <li>Send corrected specifications and the page that shows them</li>
        <li>Send your current data sheets and product photos, and we’ll keep your listing accurate</li>
        <li>Ask us to add a model, or to take one down</li>
      </ul>
      ${more('/technology-guide/', 'See the maker directory')}
    </div>
  </div>
</section>
${docBlock('manufacturer-partnership-overview')}
${contactBand({ title: 'Start with a short call', text: 'Tell us what you make, who buys it today and what you want from the US market.', href: partner, label: 'Discuss a distribution partnership' })}`,
  });
};

// ---------------------------------------------------------------- MAKER DIRECTORY (built from models.mjs)
const pageFor = (key) => [...Object.values(types), ...categories].find((x) => x.models === key);
const homes = { Fourier: 'https://www.fftai.com/' }; // makers whose model page sits on a support site
const directory = () => {
  const makers = new Map();
  for (const [key, g] of Object.entries(models))
    for (const m of [...g.items, ...(g.ranges || [])]) {
      const name = makerName(m.maker);
      const known = manufacturerOf(m.maker);
      if (!makers.has(name)) makers.set(name, { id: known ? `maker-${known.slug}` : '', url: '', products: [], kinds: new Set() });
      const e = makers.get(name);
      if (!e.url) e.url = known?.url || homes[name] || `${new URL(m.url).origin}/`;
      e.products.push(productLink(productById[m.id]));
      e.kinds.add(pageFor(key).nav);
    }
  return [...makers.entries()].sort(([a], [b]) => a.localeCompare(b, 'en'));
};

const technologyGuide = () => {
  const crumbs = [['/technology-guide/', 'Maker directory']];
  const list = directory();
  return layout({
    path: '/technology-guide/',
    title: 'Prosthetics & Medical Robotics Makers | Rovkin Robotics',
    description:
      'A plain directory of who makes bionic hands, microprocessor knees, transfer equipment, hospital robots and rehabilitation robotics, with official links.',
    updated: checkedOn,
    jsonLd: [breadcrumbJsonLd(crumbs)],
    body: `
${pageHero({
  h1: 'Maker directory',
  lead: `Who makes what: ${list.length} manufacturers and the ${modelCount} models compared on this site, with links to each company.`,
  crumbs,
})}
<section class="guide-note" aria-label="About this directory"><div class="wrap"><p>Each company links to its own website, and each model to its figures here. Entries were checked on or after ${longDate(checkedOn)}. We confirm current models, availability and regulatory status as part of your quote. Company and product names belong to their owners.</p></div></section>
<section class="section guide-sec" aria-label="Manufacturers">
  <div class="wrap">
    ${table({
      caption: 'Manufacturers, their product types and models',
      cols: ['Maker', 'Product types', 'Models on this site'],
      rows: list.map(([name, e]) => [`<a href="${e.url}" rel="noopener">${esc(name)}</a>${partners.some((p) => p.maker === name) ? ' <span class="kind">Partner</span>' : ''}`, [...e.kinds].map(esc).join('<br>'), e.products.join(', ')]),
      ids: list.map(([, e]) => e.id),
      cls: 'guide-table',
    })}
  </div>
</section>
<section class="section tint" aria-labelledby="labels">
  <div class="wrap split">
    <h2 id="labels">What the labels mean</h2>
    <dl class="defs">
      <div><dt>${kinds.myo}</dt><dd>Motors move the device, controlled by muscle signals.</dd></div>
      <div><dt>${kinds.mpk}</dt><dd>Sensors and a processor adjust resistance. Most don’t drive movement.</dd></div>
      <div><dt>${kinds.powered}</dt><dd>A motor adds movement.</dd></div>
      <div><dt>${kinds.mech}</dt><dd>Moved by the body, springs or fluid. Nothing to charge.</dd></div>
      <div><dt>${kinds.robotic}</dt><dd>Motors, sensors and software work together to do a task, with a person in charge.</dd></div>
      <div><dt>${kinds.auto}</dt><dd>Finds its own way along corridors after staff assign a trip.</dd></div>
      <div><dt>${kinds.pilot}</dt><dd>Early technology. Suitable for supervised trials only.</dd></div>
    </dl>
  </div>
</section>
${contactBand({ title: 'Is something missing or out of date?', text: 'Makers and clinicians can send a correction. We’ll check it and update the page.', href: general, label: 'Send a correction' })}`,
  });
};

// ---------------------------------------------------------------- BUYER PAGES
const fill = (html) => html.replace(NEEDED, (_, what) => needed(what));

/** One row per maker, with links to its models on this site. Built from the catalog. */
function makersTable(b) {
  const makers = new Map();
  for (const key of b.groups) for (const m of models[key].items.filter((x) => !x.usSalesEnded)) {
    const name = makerName(m.maker);
    if (!makers.has(name)) makers.set(name, { kinds: new Set(), items: [] });
    makers.get(name).kinds.add(`<a href="${pageFor(key).path}">${esc(pageFor(key).nav)}</a>`);
    makers.get(name).items.push(productLink(productById[m.id]));
  }
  const several = b.groups.length > 1;
  return table({
    caption: b.makersTitle,
    cols: ['Maker', ...(several ? ['Type'] : []), 'Models on this site'],
    rows: [...makers].sort(([x], [y]) => x.localeCompare(y, 'en')).map(([name, e]) => [esc(name), ...(several ? [[...e.kinds].join('<br>')] : []), e.items.join(', ')]),
    cls: 'makers-table',
  });
}

/** Text beside its heading, or a full-width table under it. */
const buyerSection = (s, i, name) => {
  const id = slugId(s.h2);
  return `<section class="section${i % 2 ? '' : ' tint'}" aria-labelledby="${id}">
  <div class="wrap${s.table ? '' : ' split'}">
    <h2 id="${id}">${s.h2}</h2>
    ${s.table ? `${fill(s.html || '').replace('<p>', '<p class="section-lead">')}${table({ caption: `${name}: ${s.h2}`, ...s.table })}` : `<div class="prose">${fill(s.html)}</div>`}
  </div>
</section>`;
};

const buyerPage = (b) => {
  const { crumbs: parent, section } = hubs[b.hub];
  const crumbs = [...parent, [b.path, b.nav]];
  const items = b.faq.map((qa) => qa.map(fill));
  const related = b.see.map((p) => [...Object.values(types), ...categories, ...services].find((x) => x.path === p) || guides.find((g) => guidePath(g.slug) === p));
  return layout({
    path: b.path,
    section,
    cta: consult(b.category),
    title: b.title,
    description: b.description,
    jsonLd: [breadcrumbJsonLd(crumbs), serviceJsonLd(b), faqJsonLd(items)],
    body: `
${pageHero({ h1: b.h1, lead: fill(b.answer), crumbs, actions: `${btn(consult(b.category), CONSULT)}${btn('#makers', 'See the makers', 'secondary')}` })}
<section class="section" id="makers" aria-labelledby="makers-h">
  <div class="wrap">
    <h2 id="makers-h">${b.makersTitle}</h2>
    <p class="section-lead">${b.makersLead}</p>
    ${makersTable(b)}
    ${DISCLAIMER}
  </div>
</section>
${b.sections.map((s, i) => buyerSection(s, i, b.nav)).join('\n')}
<section class="section${b.sections.length % 2 ? '' : ' tint'}" aria-labelledby="roles">
  <div class="wrap">
    <h2 id="roles">Who does what</h2>
    ${table({ caption: `Who does what: ${b.nav}`, cols: ['Who', 'What they do'], rows: b.roles, cls: 'roles' })}
  </div>
</section>
${faq('faq', 'Questions buyers ask', items)}
${b.sources.length ? `<section class="section tint" aria-labelledby="sources"><div class="wrap split"><h2 id="sources">Sources</h2><ul class="plain-list">${b.sources.map(([l, u]) => `<li><a href="${u}" rel="noopener">${esc(l)}</a></li>`).join('')}</ul></div></section>` : ''}
<section class="section" aria-labelledby="related">
  <div class="wrap"><h2 id="related">Read next</h2><div class="tiles">
      ${related.map((x) => (x.slug ? guideTile(x) : tile(x, { cls: 'slim', note: '' }))).join('\n      ')}
  </div>
  ${buyLinks('More on buying', buyers.filter((x) => x !== b))}</div>
</section>
${contactBand({ href: consult(b.category) })}`,
  });
};

// ---------------------------------------------------------------- ABOUT
const about = () => {
  const crumbs = [['/about/', 'About']];
  return layout({
    path: '/about/',
    title: 'About Rovkin Robotics | Medical Robotics & Prosthetics',
    description:
      'Rovkin Robotics is a West Palm Beach company that sources medical robotics and limb prosthetics for clinics, hospitals and rehabilitation centers.',
    jsonLd: [breadcrumbJsonLd(crumbs), ...contactJsonLd()],
    body: `
${pageHero({
  h1: 'Robotics for the people who care for people',
  lead: site.statement,
  crumbs,
})}
<section class="section" aria-labelledby="why">
  <div class="wrap split">
    <h2 id="why">Why we do this</h2>
    <div>
      <p class="section-lead">Good medical technology is hard to buy. Makers have different rules, records sit in different databases, and sales pages rarely say who has to run the thing on a Tuesday night.</p>
      <p>We do that legwork for clinics and facilities: finding the options, checking the paperwork, getting straight answers from the manufacturer and keeping the order moving. Manufacturers get buyers who already understand the product and its limits.</p>
    </div>
  </div>
</section>
<section class="section tint" aria-labelledby="how">
  <div class="wrap">
    <h2 id="how">How we work</h2>
    ${checks([
      ['Clinicians decide', 'We compare products. Licensed professionals choose, fit and prescribe for their patients.'],
      ['Records over badges', 'We link to the official source for a credential and don’t rely on a logo to make the case.'],
      ['Plain labels', 'We say when something is mechanical, when it’s early, and when we don’t know yet.'],
      ['No patient data', 'We don’t ask for it and don’t need it to source equipment.'],
    ])}
  </div>
</section>
<section class="section" id="company" aria-labelledby="company-h">
  <div class="wrap">
    <h2 id="company-h">Who you’re dealing with</h2>
    ${companyTable()}
    <p class="next">We aren’t a manufacturer or a clinic. Each product’s maker is responsible for its safety, regulatory status and warranty.</p>
  </div>
</section>
${samBand(consult())}`,
  });
};

// ---------------------------------------------------------------- CONTACT
const contact = () =>
  layout({
    path: '/contact/',
    title: 'Contact Rovkin Robotics | Facilities & Manufacturers',
    description: `Healthcare facilities and device manufacturers: send an inquiry, call ${site.phoneDisplay} or email ${site.email}. We reply within one business day.`,
    jsonLd: [breadcrumbJsonLd([['/contact/', 'Contact']]), ...contactJsonLd()],
    body: `
${pageHero({
  h1: `Talk to ${site.contactName}`,
  lead: 'Facilities and clinics: tell us what you need to source. Manufacturers: tell us what you make. We reply within one business day.',
})}
<section class="section contact" aria-labelledby="inquiry-h">
  <div class="wrap contact-grid">
    <div id="inquiry">
      <h2 id="inquiry-h">Send an inquiry</h2>
      <p class="notice" data-config-note hidden></p>
      ${inquiryForm()}
    </div>
    <aside class="contact-aside" aria-labelledby="direct-h">
      ${samPortrait()}
      <h2 id="direct-h">${site.contactName}</h2>
      ${samRole()}
      ${samBio()}
      <dl>
        <div><dt>Phone</dt><dd><a href="${tel}">${site.phoneDisplay}</a></dd></div>
        <div><dt>Email</dt><dd><a href="${mailto('Inquiry')}">${site.email}</a></dd></div>
        <div><dt>Company</dt><dd>${site.legalName}<br><a href="/about/#company">Company details</a></dd></div>
        <div><dt>Hours</dt><dd>${site.hours}</dd></div>
        <div><dt>Office</dt><dd><address>${esc(site.address.street)}<br>${site.address.city}, ${site.address.region} ${site.address.postal}</address></dd></div>
      </dl>
      <p>Please call or email before visiting.</p>
      <p><strong>Are you a patient?</strong> Please speak with a licensed prosthetist or your care team. We can’t give medical advice or fit devices.</p>
    </aside>
  </div>
</section>`,
  });

// ---------------------------------------------------------------- PRIVACY
const privacy = () =>
  layout({
    path: '/privacy/',
    title: 'Privacy Notice | Rovkin Robotics',
    description: 'What this website collects, how inquiries are sent, and why you should never include patient information.',
    jsonLd: [breadcrumbJsonLd([['/privacy/', 'Privacy notice']])],
    body: `
${pageHero({ h1: 'Privacy notice', lead: 'What this website collects and what happens to it, in plain language.' })}
<section class="section prose" aria-label="Privacy notice">
  <div class="wrap narrow">
    <p class="fine">Last updated December 25, 2026</p>
    <h2>Please don’t send patient information</h2>
    <p>This website is for business inquiries. Don’t send patient names, dates of birth, diagnoses, record numbers, images or any other health information through the form, by email or by phone. The form checks for some common patterns and asks you to remove them, but it can’t catch everything. If you send patient information by mistake, tell us and we’ll delete it.</p>
    <h2>What we collect</h2>
    <p>Only what you type into the inquiry form: your name, role, organization, business email, location, the optional details you add, and your message. We also note which page on this site led you to the form, so we know which pages are useful.</p>
    <h2>How it’s sent</h2>
    <p>The form goes to a small program on our web host, Netlify, which checks it and passes it to <a href="https://formspree.io/legal/privacy-policy/" rel="noopener">Formspree</a>, the company that processes our inquiry form. Formspree stores the inquiry in our account and emails it to our inquiries address. Google Workspace, our email provider, delivers it to ${site.email} and to one other business inbox we use to handle inquiries. Formspree says it transfers information to the United States and other countries where it operates.</p>
    <p>This website doesn’t keep a copy of your inquiry. To avoid sending the same inquiry twice, it keeps a one-way code made from it, with the time and the result. The code can’t be turned back into your message, and older codes are deleted automatically.</p>
    <p>If sending fails, the page tells you so. You can try again or call us.</p>
    <h2>How we use it</h2>
    <p>To reply and follow up. If you ask us to source something, we may share your organization’s name and business requirements with a manufacturer to get an answer. We don’t sell your information or add you to marketing lists.</p>
    <h2>Technical data</h2>
    <p>Like most web hosts, Netlify processes your IP address to deliver pages, prevent abuse and limit repeated form submissions. Our form code doesn’t store it and doesn’t pass it to Formspree.</p>
    <h2>Cookies and tracking</h2>
    <p>This site doesn’t use cookies, analytics or advertising trackers, and it doesn’t load fonts or scripts from other companies. Links to other websites are covered by their own policies.</p>
    <h2>How long we keep it</h2>
    <p>Inquiries stay in our Formspree account and business email for as long as we need them to respond and keep normal business records. Ask us and we’ll delete yours where we’re able to.</p>
    <h2>Questions or requests</h2>
    <p>Email <a href="${mailto('Privacy request')}">${site.email}</a> or call <a href="${tel}">${site.phoneDisplay}</a>.</p>
  </div>
</section>`,
  });

// ---------------------------------------------------------------- 404 and form results (noindex)
const noindex = (html) => html.replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">');

const notFound = () =>
  noindex(
    layout({
      path: '/404.html',
      title: 'Page not found | Rovkin Robotics',
      description: 'This page doesn’t exist.',
      body: pageHero({
        h1: 'That page isn’t here',
        lead: 'It may have moved when we refocused on medical robotics and prosthetics.',
        actions: `${btn('/prosthetics/', 'Prosthetics')}${btn('/medical-robotics/', 'Medical robotics', 'secondary')}${btn('/contact/', 'Contact', 'secondary')}`,
      }),
    })
  );

const sent = () =>
  noindex(
    layout({
      path: '/contact/sent/',
      title: 'Inquiry sent | Rovkin Robotics',
      description: 'Your inquiry was sent.',
      body: pageHero({
        h1: 'Thanks. Your inquiry was sent.',
        lead: `${site.contactName} will reply within one business day using the contact details you gave.`,
        actions: btn('/', 'Back to home'),
      }),
    })
  );

const again = `${btn(tel, `Call ${site.phoneDisplay}`)}${btn('/contact/#inquiry', 'Back to the form', 'secondary')}`;
const notSent = () =>
  noindex(
    layout({
      path: '/contact/not-sent/',
      title: 'Inquiry not sent | Rovkin Robotics',
      description: 'Your inquiry was not sent.',
      body: pageHero({
        h1: 'Your inquiry was not sent',
        lead: `A required field may be missing, the message may have looked like it contained patient information, or sending may have failed. Use your browser’s Back button to return to what you typed, check it and send it again. You can also call ${site.contactName}.`,
        actions: again,
      }),
    })
  );

const notConfirmed = () =>
  noindex(
    layout({
      path: '/contact/not-confirmed/',
      title: 'Inquiry not confirmed | Rovkin Robotics',
      description: 'We couldn’t confirm that your inquiry arrived.',
      body: pageHero({
        h1: 'We couldn’t confirm your inquiry',
        lead: `It may have reached us, but we didn’t get an answer in time. Please call ${site.contactName} to check. To avoid duplicates, we don’t send the same inquiry again today.`,
        actions: btn(tel, `Call ${site.phoneDisplay}`),
      }),
    })
  );

const page = (path, render, priority) => ({ out: `${path.slice(1)}index.html`, path, render, priority });
const solutionCrumbs = (c) => {
  if (c.key === 'rehabilitation') return hubs.rehab;
  if (c.hub) return { crumbs: [...hubs[c.hub].crumbs, [c.path, c.nav]], section: hubs[c.hub].section };
  return { crumbs: [[c.path, c.nav]], section: c.path };
};

export const pages = [
  page('/', home, '1.0'),
  page('/prosthetics/', prostheticsHub, '0.9'),
  ...['upper', 'lower'].map((k) => page(prosthetics[k].path, () => solution(prosthetics[k], hubs[k]), '0.9')),
  ...Object.values(types).map((t) => page(t.path, () => typePage(t), '0.9')),
  page('/products/', productLine, '0.9'),
  ...livePages.map((p) => page(p.path, () => productPage(p), '0.8')),
  page('/transport/', transport, '0.8'),
  page('/medical-robotics/', roboticsHub, '0.8'),
  ...categories.map((c) => page(c.path, () => solution(c, solutionCrumbs(c)), '0.8')),
  ...buyers.map((b) => page(b.path, () => buyerPage(b), '0.8')),
  page('/services/', servicesHub, '0.8'),
  ...services.map((x) => page(x.path, () => servicePage(x), '0.7')),
  page('/guides/', guidesHub, '0.8'),
  ...guides.map((g) => page(guidePath(g.slug), () => guidePage(g), '0.8')),
  page('/faq/', faqPage, '0.8'),
  page('/downloads/', downloads, '0.6'),
  page('/compliance/', compliance, '0.8'),
  page('/manufacturers/', manufacturers, '0.8'),
  page('/technology-guide/', technologyGuide, '0.6'),
  page('/about/', about, '0.6'),
  page('/contact/', contact, '0.8'),
  page('/privacy/', privacy, '0.3'),
  { out: 'contact/sent/index.html', path: null, render: sent },
  { out: 'contact/not-sent/index.html', path: null, render: notSent },
  { out: 'contact/not-confirmed/index.html', path: null, render: notConfirmed },
  { out: '404.html', path: null, render: notFound },
];
