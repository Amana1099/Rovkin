import pageDates from './content/page-dates.json' with { type: 'json' };
import { site, tel, mailto } from './site.mjs';
import { categoryOptions, requestOptions } from './content/categories.mjs';
import { recordTypes, lookups, credentials } from './content/credentials.mjs';
import { kinds } from './content/guide.mjs';
import { models, checkedOn } from './content/models.mjs';
import { nav } from './nav.mjs';

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const longDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

// ---------- Structured data. Everything here must also be visible on the page.
export const orgJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.origin}/#organization`,
  name: site.name,
  legalName: site.legalName,
  description: 'Medical robotics and limb prosthetics sourcing and service coordination for healthcare facilities.',
  url: `${site.origin}/`,
  logo: `${site.origin}/assets/img/icon-512.png`,
  email: site.email,
  telephone: site.phoneE164,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postal,
    addressCountry: site.address.country,
  },
  knowsAbout: ['Limb prosthetics', 'Bionic hands', 'Microprocessor knees', 'Patient transfer equipment', 'Hospital delivery robots', 'Rehabilitation robotics', 'Medical humanoid robots'],
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'South Florida' },
    { '@type': 'Country', name: 'United States' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: site.phoneE164,
    email: site.email,
    hoursAvailable: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
  },
});

/** crumbs: [[href, label], …] from the top level down to the current page */
export const breadcrumbJsonLd = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['/', 'Home'], ...crumbs].map(([href, name], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${site.origin}${href}`,
  })),
});

export const serviceJsonLd = ({ path, h1, description, nav: name }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: `${name || h1} sourcing and coordination`,
  serviceType: 'Medical equipment sourcing and coordination',
  description,
  url: `${site.origin}${path}`,
  provider: { '@id': `${site.origin}/#organization` },
  areaServed: { '@type': 'Country', name: 'United States' },
  audience: { '@type': 'BusinessAudience', name: 'Healthcare facilities and licensed clinics' },
});

const siteJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.origin}/#website`,
  name: site.name,
  url: `${site.origin}/`,
  publisher: { '@id': `${site.origin}/#organization` },
});

const pageJsonLd = ({ path, title, description, updated, image }) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${site.origin}${path}#page`,
  url: `${site.origin}${path}`,
  name: title,
  description,
  dateModified: updated,
  primaryImageOfPage: image,
  isPartOf: { '@id': `${site.origin}/#website` },
  publisher: { '@id': `${site.origin}/#organization` },
  inLanguage: 'en-US',
});

export const faqJsonLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
});

export const articleJsonLd = ({ path, h1, description, updated, image }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: h1,
  description,
  image,
  datePublished: updated,
  dateModified: updated,
  author: { '@id': `${site.origin}/#organization` },
  publisher: { '@id': `${site.origin}/#organization` },
  mainEntityOfPage: `${site.origin}${path}`,
});

export const modelsJsonLd = (path, key, name) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  numberOfItems: models[key].items.length,
  itemListElement: models[key].items.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: `${m.maker} ${m.name}`, url: `${site.origin}${path}#${m.id}` })),
});

const imageUrl = (name) => `${site.origin}/assets/img/${name ? `${name}-${(SHAPES[name] || [1360])[0]}.jpg` : 'og-image.jpg'}`;
export { imageUrl };

// ---------- Header with mega menu
const chevron = '<svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true" focusable="false"><path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function header(path, section) {
  const current = (href) => (href === path ? ' aria-current="page"' : href === section ? ' aria-current="true"' : '');
  const panel = (n) => `<div class="mega" id="menu-${n.id}">
        <div class="wrap mega-row">
          ${n.groups
            .map(
              (g) => `<div class="mega-group"><p class="mega-h"><a href="${g.href}">${esc(g.title)}</a></p><ul>${g.items
                .map(([href, label, short]) => `<li><a href="${href}"${href === path ? ' aria-current="page"' : ''}><strong>${esc(label)}</strong>${short ? `<span>${esc(short)}</span>` : ''}</a></li>`)
                .join('')}</ul></div>`
            )
            .join('\n          ')}
          <a class="mega-feature" href="${n.feature.href}">${pic(n.feature.img, '', { sizes: '320px' })}<span><small>${esc(n.feature.kicker)}</small>${esc(n.feature.label)}</span></a>
        </div>
      </div>`;
  return `<header class="site-header">
  <div class="wrap header-row">
    <a class="brand" href="/"><img src="/assets/img/logo-ink.svg" width="470" height="100" alt="Rovkin Robotics home"></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" hidden>Menu</button>
    <nav id="site-nav" class="site-nav" aria-label="Main">
      <ul class="nav-top">${nav
        .map((n) =>
          n.groups
            ? `
      <li class="has-mega"><a href="${n.href}"${current(n.href)}>${esc(n.label)}</a><button class="mega-btn" type="button" aria-expanded="false" aria-controls="menu-${n.id}" hidden><span class="visually-hidden">${esc(n.label)} menu</span>${chevron}</button>
      ${panel(n)}</li>`
            : `<li><a href="${n.href}"${current(n.href)}>${esc(n.label)}</a></li>`
        )
        .join('')}
      <li class="nav-cta"><a href="/contact/"${current('/contact/')}>Contact</a></li></ul>
    </nav>
  </div>
</header>`;
}

export function layout({ path, title, description, body, jsonLd = [], section = path, img = '', updated = site.updated, type = 'website' }) {
  const canonical = `${site.origin}${path}`;
  const image = imageUrl(img);
  const ld = [orgJsonLd(), siteJsonLd(), pageJsonLd({ path, title, description, updated: pageDates[path]?.date || updated, image }), ...jsonLd]
    .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
    .join('\n');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}">
<meta property="og:image:alt" content="${img ? `${PHOTO_BY[img] ? `${PHOTO_BY[img]} photo` : 'Original illustration'} for ${esc(title.split(' | ')[0])}` : 'Rovkin Robotics, with an illustration of a bionic hand'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/icon-180.png">
<link rel="preload" href="/assets/fonts/space-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/ibm-plex-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script src="/assets/js/start.js"></script>
<link rel="stylesheet" href="/assets/css/site.css">
<script src="/assets/js/site.js" defer></script>
${ld}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(path, section)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
</body>
</html>`;
}

function footer() {
  const a = site.address;
  const list = (items) => `<ul class="footer-list">${items.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul>`;
  return `<footer class="site-footer on-dark">
  <div class="wrap footer-grid">
    <div>
      <a class="brand" href="/"><img src="/assets/img/logo.svg" width="470" height="100" alt="Rovkin Robotics home" loading="lazy"></a>
      <p class="footer-tag">Medical robotics and limb prosthetics, sourced and coordinated for healthcare facilities. South Florida first, with institutional inquiries welcome nationwide.</p>
    </div>
    <div>
      <h2 class="footer-h">Solutions</h2>
      ${list([
        ['/prosthetics/', 'Limb prosthetics'],
        ['/prosthetics/upper-limb/', 'Arms and hands'],
        ['/prosthetics/lower-limb/', 'Legs and feet'],
        ['/transport/', 'Transport'],
        ['/rehabilitation-robotics/', 'Rehabilitation robotics'],
        ['/assistive-robotic-arms/', 'Assistive robotic arms'],
        ['/medical-humanoids/', 'Medical humanoids'],
        ['/medical-robotics/', 'All medical robotics'],
      ])}
    </div>
    <div>
      <h2 class="footer-h">Company</h2>
      ${list([
        ['/services/', 'Services'],
        ['/manufacturers/', 'For manufacturers'],
        ['/compliance/', 'Credentials & compliance'],
        ['/guides/', 'Buying guides'],
        ['/faq/', 'Questions and answers'],
        ['/downloads/', 'Downloads'],
        ['/about/', 'About'],
        ['/contact/', 'Contact'],
        ['/privacy/', 'Privacy notice'],
      ])}
    </div>
    <div>
      <h2 class="footer-h">Talk to ${site.contactName}</h2>
      <ul class="footer-list">
        <li><a href="${tel}">${site.phoneDisplay}</a></li>
        <li><a href="${mailto()}">${site.email}</a></li>
      </ul>
      <p class="footer-addr">${site.hours}</p>
      <address class="footer-addr">${esc(a.street)}<br>${a.city}, ${a.region} ${a.postal}</address>
    </div>
  </div>
  <div class="wrap footer-legal">
    <p>Rovkin Robotics sources and coordinates equipment. It does not provide medical advice, diagnosis, fitting or treatment. Photos and film credited to a maker are used with permission. Other product images are original illustrations, not any manufacturer’s device. Company and product names belong to their owners.</p>
    <p>&copy; <span data-year>2026</span> ${site.legalName}</p>
  </div>
</footer>`;
}

// ---------- Building blocks ----------
export const btn = (href, label, kind = 'primary') => `<a class="btn btn-${kind}" href="${href}">${label}</a>`;
export const more = (href, label, hidden = '') =>
  `<a class="more" href="${href}">${label}${hidden ? `<span class="visually-hidden"> ${esc(hidden)}</span>` : ''} <span aria-hidden="true">→</span></a>`;
export const inquiryUrl = (params) => `/contact/?${new URLSearchParams(params).toString()}#inquiry`;

/** Pictures that are a maker's own photo, used with their permission. Every other picture is our illustration. */
const PHOTO_BY = { revo3: 'BrainCo' };
const SHAPES = { hero: [1920, 1080, 960], leg: [1080, 1350, 540] };
/** Responsive image from src/assets/img/<name>-<width>.{webp,jpg}. */
export function pic(name, alt, { sizes = '100vw', cls = '', eager = false } = {}) {
  const [w, h, small] = SHAPES[name] || [1360, 1020, 680];
  const set = (ext) => `/assets/img/${name}-${small}.${ext} ${small}w, /assets/img/${name}-${w}.${ext} ${w}w`;
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="/assets/img/${name}-${w}.jpg" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></picture>`;
}

const crumbNav = (crumbs) =>
  crumbs.length > 1
    ? `<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs.map(([h, l], i) => (i < crumbs.length - 1 ? `<li><a href="${h}">${esc(l)}</a></li>` : `<li aria-current="page">${esc(l)}</li>`)).join('')}</ol></nav>`
    : '';

export function pageHero({ h1, lead, actions = '', img = '', alt = '', portrait = false, crumbs = [], byline = '' }) {
  return `<section class="page-hero${img ? ' has-img' : ''}${portrait ? ' is-portrait' : ''}">
  <div class="wrap page-hero-row">
    <div class="page-hero-copy">
      ${crumbNav(crumbs)}
      <h1>${h1}</h1>
      <p class="lead">${lead}</p>
      ${byline ? `<p class="byline">${byline}</p>` : ''}
      ${actions ? `<div class="actions">${actions}</div>` : ''}
    </div>
    ${img ? `<figure class="page-hero-fig">${pic(img, alt, { sizes: '(max-width: 900px) 100vw, 50vw', eager: true })}<figcaption>${PHOTO_BY[img] ? `Photo: ${PHOTO_BY[img]}, used with permission` : 'Original illustration, not a specific product'}</figcaption></figure>` : ''}
  </div>
</section>`;
}

/** Table that stacks into labelled blocks on small screens. cells may contain HTML. */
export function table({ caption, cols, rows, cls = '' }) {
  return `<table class="stack ${cls}">
  <caption class="visually-hidden">${esc(caption)}</caption>
  <thead><tr>${cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
  <tbody>
    ${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td data-label="${esc(cols[i])}">${c}</td>`)).join('')}</tr>`).join('\n    ')}
  </tbody>
</table>`;
}

// ---------- Product models
const askUrl = (category, m) => inquiryUrl({ path: 'facility', category, model: `${m.maker.split(/ \(|, | with /)[0]} ${m.name}` });

/** Comparison table plus one short entry per model. */
export function modelSections({ key, category, name }) {
  const { cols, items } = models[key];
  const blank = '<span class="na">Ask the maker</span>';
  const shown = cols.map((c, i) => (items.some((m) => m.cells[i]) ? i : -1)).filter((i) => i >= 0);
  return `<section class="section models" id="models" aria-labelledby="models-h">
  <div class="wrap">
    <h2 id="models-h">${items.length} models compared</h2>
    <p class="section-lead">Figures come from each maker’s own pages, last checked ${longDate(checkedOn)}. Confirm them with the maker before you order.</p>
    ${table({
      caption: `${name}: published figures by model`,
      cols: ['Model', ...shown.map((i) => cols[i])],
      rows: items.map((m) => [`<a href="#${m.id}">${esc(m.name)}</a><span class="by">${esc(m.maker)}</span>`, ...shown.map((i) => (m.cells[i] ? esc(m.cells[i]) : blank))]),
      cls: 'compare',
    })}
    <ul class="model-list">${items
      .map(
        (m) => `
      <li id="${m.id}"${m.photo && items.filter((x) => x.photo).length === 1 ? ' class="feature"' : ''}>${m.photo ? `<figure><img src="${m.photo.src}" alt="${esc(m.photo.alt)}" loading="lazy"><figcaption>Photo: ${esc(m.photo.credit)}, used with permission</figcaption></figure>` : ''}
        <h3>${esc(m.name)}</h3><p class="by">${esc(m.maker)} <span class="kind">${kinds[m.kind]}</span></p>
        <p>${m.text}</p>
        <p class="model-links"><a href="${m.url}" rel="noopener">Maker’s page<span class="visually-hidden"> for ${esc(m.name)}</span></a><a href="${askUrl(category, m)}">Ask about it<span class="visually-hidden">: ${esc(m.name)}</span></a></p></li>`
      )
      .join('')}
    </ul>
    <p class="fine">Models are listed for reference. A listing isn’t a partnership, and it doesn’t mean Rovkin can supply every model to every facility. Product names belong to their owners.</p>
  </div>
</section>`;
}

/** Direct answer to the question the page is about. */
export const definition = ([q, a]) => `<section class="section define" aria-labelledby="what-is">
  <div class="wrap split">
    <h2 id="what-is">${q}</h2>
    <p class="answer-lead">${a}</p>
  </div>
</section>`;

export const checks = (items) =>
  `<dl class="checks${items.length === 4 ? ' four' : ''}">${items.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;

export function faq(id, title, items, foot = '') {
  return `<section class="section faq" aria-labelledby="${id}">
  <div class="wrap split">
    <h2 id="${id}">${title}</h2>
    <div>
    ${items.map(([q, a]) => `<details><summary>${q}</summary><div class="answer"><p>${a}</p></div></details>`).join('\n    ')}
    ${foot ? `<p class="next">${foot}</p>` : ''}
    </div>
  </div>
</section>`;
}

export function contactBand({ title = `Talk to ${site.contactName}`, text = 'Tell us about your facility and what you’re trying to solve. We reply within one business day.', href = '/contact/?path=facility#inquiry', label = 'Request a facility consultation' } = {}) {
  return `<section class="band on-dark" aria-labelledby="talk">
  <div class="wrap band-row">
    <div>
      <h2 id="talk">${title}</h2>
      <p>${text}</p>
    </div>
    <div class="actions">
      ${btn(href, label)}
      ${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}
    </div>
  </div>
</section>`;
}

// ---------- Credentials & compliance ----------
const checkLinks = (keys) => keys.map((k) => `<a href="${lookups[k][1]}" rel="noopener">${esc(lookups[k][0])}</a>`).join('<br>');

export const recordsTable = () =>
  table({
    caption: 'Five kinds of credential, who holds each one and where to check it',
    cols: ['What it covers', 'Official record', 'Who holds it', 'What it tells you', 'Check it'],
    rows: recordTypes.map((r) => [r.kind, r.record, r.held, r.means, checkLinks(r.check)]),
    cls: 'records',
  });

/** Published credentials. Renders nothing until src/content/credentials.mjs holds a verified entry. */
export function publishedCredentials() {
  if (!credentials.length) return '';
  return `<section class="section" aria-labelledby="ours">
  <div class="wrap">
    <h2 id="ours">Current credentials</h2>
    <p class="section-lead">Each entry names its holder. A clinician’s, facility’s or manufacturer’s credential belongs to them, not to Rovkin.</p>
    <ul class="cred-list">${credentials
      .map(
        (c) => `<li>${c.logo ? `<img src="${c.logo}" alt="" loading="lazy">` : ''}<h3>${esc(c.name)}</h3><p><strong>${esc(c.holder)}</strong>${c.product ? `<br>${esc(c.product)}, ${esc(c.authorization)}` : ''}</p><p>${esc(c.scope)}</p><p>Issued by ${esc(c.issuer)}. Checked ${c.verifiedOn}${c.expires ? `, valid to ${c.expires}` : ''}. <a href="${c.recordUrl}" rel="noopener">Official record</a></p></li>`
      )
      .join('')}</ul>
  </div>
</section>`;
}

export const rolesTable = () =>
  table({
    caption: 'Who is responsible for what',
    cols: ['Who', 'Responsible for'],
    rows: [
      ['Rovkin', 'Sourcing, comparing published specifications, requesting documents from the manufacturer, quotes, and scheduling demonstrations, delivery and training.'],
      ['The manufacturer', 'Device design and safety, regulatory authorization, instructions for use, product training, warranty and recalls.'],
      ['Licensed clinicians', 'Patient assessment, clinical selection, fitting and treatment planning, under the service arrangement in place.'],
      ['Your facility', 'Staff supervision, infection prevention, IT security, acceptance testing and payer documentation.'],
    ],
    cls: 'roles',
  });

// ---------- Inquiry form ----------
const opts = (list) => list.map((v) => `<option>${esc(v)}</option>`).join('');
const catOpts = Object.entries(categoryOptions).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('');
const requestOpts = Object.entries(requestOptions).map(([k, v]) => `<option data-key="${k}">${esc(v)}</option>`).join('');
const REQ = '<span class="req">(required)</span>';
const OPT = '<span class="opt">(optional)</span>';
const input = (id, label, { type = 'text', auto = '', max = 120, req = false, ph = '', attrs = '' } = {}) =>
  `<div class="field"><label for="f-${id}">${label} ${req ? REQ : OPT}</label><input id="f-${id}" name="${id}" type="${type}"${auto ? ` autocomplete="${auto}"` : ''} maxlength="${max}"${req ? ' required' : ''}${ph ? ` placeholder="${esc(ph)}"` : ''} aria-describedby="e-${id}"${attrs}><p class="err" id="e-${id}" hidden></p></div>`;
const select = (id, label, options, first = 'Choose one') =>
  `<div class="field"><label for="f-${id}">${label} ${OPT}</label><select id="f-${id}" name="${id}"><option value="">${first}</option>${options}</select></div>`;

export function inquiryForm() {
  return `<form id="inquiry-form" class="inquiry" action="/api/inquiry" method="post" novalidate>
  <div class="form-status" role="status" aria-live="polite" tabindex="-1" hidden></div>

  <fieldset class="path-choice">
    <legend>Who are you with?</legend>
    <label class="choice"><input type="radio" name="path" value="facility" checked> <span><strong>A healthcare facility or clinic</strong><br>Sourcing equipment or asking about it</span></label>
    <label class="choice"><input type="radio" name="path" value="manufacturer"> <span><strong>A manufacturer</strong><br>Discussing distribution or partnership</span></label>
    <label class="choice"><input type="radio" name="path" value="general"> <span><strong>Someone else</strong><br>General questions and corrections</span></label>
  </fieldset>

  <p class="notice"><strong>Please don’t include patient information.</strong> No names, dates of birth, diagnoses or record numbers. Describe the need, not the person.</p>

  <fieldset>
    <legend>About you</legend>
    <div class="row2">
      ${input('name', 'Your name', { auto: 'name', max: 100, req: true })}
      ${input('role', 'Your role', { auto: 'organization-title', max: 100, ph: 'e.g. Director of Rehabilitation' })}
    </div>
    ${input('organization', 'Organization', { auto: 'organization', req: true })}
    <div class="row2">
      ${input('email', 'Business email', { type: 'email', auto: 'email', max: 200, req: true })}
      ${input('phone', 'Phone', { type: 'tel', auto: 'tel', max: 40 })}
    </div>
    ${input('location', 'City and state', { auto: 'address-level2', max: 100, req: true })}
  </fieldset>

  <fieldset data-path="facility">
    <legend>What you need</legend>
    <div class="row2">
      ${select('facility', 'Type of facility', opts(['Prosthetics and orthotics clinic', 'Hospital', 'Rehabilitation hospital', 'Outpatient therapy clinic', 'Orthopedic practice', 'Senior living or long-term care', 'Veterans’ care facility', 'Research or teaching', 'Other']))}
      ${select('category', 'Category', catOpts)}
    </div>
    <div class="row2">
      ${select('request', 'How can we help?', requestOpts)}
      ${select('timing', 'Timing', opts(['Researching', 'Within 3 months', '3 to 6 months', '6 to 12 months', 'Next budget year']))}
    </div>
    ${input('quantity', 'Quantity', { max: 100, ph: 'e.g. 2 units, or one per floor' })}
  </fieldset>

  <fieldset data-path="manufacturer">
    <legend>Your products</legend>
    ${input('website', 'Company website', { max: 200, auto: 'url', ph: 'example.com' })}
    <div class="row2">
      ${select('line', 'Product category', catOpts)}
      ${select('arrangement', 'What would you like to discuss?', opts(['Distribution', 'Dealer or reseller account', 'Referral arrangement', 'Demonstration units', 'Service partnership', 'Open to discussion']))}
    </div>
  </fieldset>

  <div class="field">
    <label for="f-message"><span data-label-for="facility">What are you trying to solve?</span><span data-label-for="manufacturer" hidden>Tell us about your products and goals</span><span data-label-for="general" hidden>How can we help?</span> ${REQ}</label>
    <textarea id="f-message" name="message" rows="6" maxlength="3000" required aria-describedby="m-hint e-message"></textarea>
    <p class="hint" id="m-hint">A few sentences is plenty.</p>
    <p class="err" id="e-message" hidden></p>
  </div>

  <div class="field">
    <label class="check"><input type="checkbox" id="f-nophi" name="nophi" value="yes" required aria-describedby="e-nophi"> <span>This message contains no patient information. ${REQ}</span></label>
    <p class="err" id="e-nophi" hidden></p>
  </div>

  <div class="hp" aria-hidden="true"><label for="f-fax">Leave this field empty</label><input id="f-fax" name="fax" type="text" tabindex="-1" autocomplete="off"></div>
  <input type="hidden" name="started" value="">
  <input type="hidden" name="from" value="">

  <p class="hint">We use what you send only to reply to you. Formspree processes the form for us. See our <a href="/privacy/">privacy notice</a>.</p>
  <div class="actions"><button class="btn btn-primary" type="submit">Send inquiry</button></div>
</form>`;
}
