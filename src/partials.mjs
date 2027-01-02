import pageDates from './content/page-dates.json' with { type: 'json' };
import { site, tel, mailto } from './site.mjs';
import { categoryOptions, requestOptions } from './content/categories.mjs';
import { recordTypes, lookups, credentials } from './content/credentials.mjs';
import { kinds, partners } from './content/guide.mjs';
import { models, checkedOn, checkedBetween } from './content/models.mjs';
import { products, productById, fullName, hasPage } from './content/products.mjs';
import { buyers } from './content/buyers.mjs';
import { sceneOf } from './content/scenes.mjs';
import { manufacturerOf, makerBase } from './content/manufacturers.mjs';
import { hasFile, photoOf, logoOf, privatePreview, needed, cardPicOf } from './media.mjs';
import { nav } from './nav.mjs';

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const longDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
/** Keeps words like "K-levels" on one line. */
const whole = (html) => html.replace(/\b[A-Z]-[a-z]+/g, '<span class="whole">$&</span>');
const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

// ---------- Structured data. Everything here must also be visible on the page.
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const openHours = { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: '09:00', closes: '17:00' };

// LocalBusiness is a kind of Organization, so the company stays one entry with one @id.
// It waits for `addressConfirmed` in site.mjs, on private builds too.
const isLocal = site.addressConfirmed;

export const orgJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': isLocal ? ['Organization', 'LocalBusiness'] : 'Organization',
  '@id': `${site.origin}/#organization`,
  name: site.name,
  legalName: site.legalName,
  description: site.statement,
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
  ...(isLocal ? { image: imageUrl(), openingHoursSpecification: openHours } : {}),
  ...(site.profiles.length ? { sameAs: site.profiles.map(([, url]) => url) } : {}),
  ...(site.registration.document ? { identifier: { '@type': 'PropertyValue', propertyID: 'Florida Division of Corporations document number', value: site.registration.document, url: site.registration.url } } : {}),
  knowsAbout: ['Limb prosthetics', 'Bionic hands', 'Microprocessor knees', 'Patient transfer equipment', 'Hospital delivery robots', 'Rehabilitation robotics', 'Medical humanoid robots'],
  areaServed: { '@type': 'Country', name: 'United States' },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: site.phoneE164,
    email: site.email,
    hoursAvailable: openHours,
  },
});

/** The named contact, once the full name and title are filled in. Goes on the pages that show them. */
export const contactJsonLd = () => site.sam.fullName ? [{
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${site.origin}/about/#contact-person`,
  name: site.sam.fullName,
  jobTitle: site.sam.title,
  worksFor: { '@id': `${site.origin}/#organization` },
  ...(hasFile(site.sam.portrait) ? { image: `${site.origin}${site.sam.portrait}` } : {}),
}] : [];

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

export const serviceJsonLd = ({ path, h1, description, nav: name, service, area }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service || `${name || h1} sourcing and coordination`,
  serviceType: 'Medical equipment sourcing and coordination',
  description,
  url: `${site.origin}${path}`,
  provider: { '@id': `${site.origin}/#organization` },
  areaServed: area || { '@type': 'Country', name: 'United States' },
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
  itemListElement: models[key].items.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: `${m.maker} ${m.name}`, url: `${site.origin}${hasPage(productById[m.id]) ? productById[m.id].path : `${path}#${m.id}`}` })),
});

/** A shared link shows the page's own picture. A page without one shows our share card. */
export const imageUrl = (src) => `${site.origin}${src || '/assets/img/og-image.jpg'}`;
/** The share picture of a page that has a picture from scenes.mjs at its top. */
export const shareOf = (name) => {
  const s = sceneOf(name);
  return s ? { src: s.share, alt: s.alt } : null;
};

// ---------- Header with mega menu
const chevron = '<svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true" focusable="false"><path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** The one label for every facility or clinic inquiry button. Links keep their own ?category and ?request. */
export const CONSULT = 'Request a facility consultation';
/** The label for buttons about one model, on its own page and card. */
export const QUOTE = 'Request a quote';
const aboutModel = (href) => /[?&]model=/.test(href);

function header(path, section, cta) {
  const here = (n) => n.href === section || n.covers?.includes(section);
  const current = (href) => (href === path ? ' aria-current="page"' : href === section ? ' aria-current="true"' : '');
  const top = (n) => (n.href === path ? ' aria-current="page"' : here(n) ? ' aria-current="true"' : '');
  const panel = (n) => `<div class="mega" id="menu-${n.id}">
        <div class="wrap mega-row">
          ${n.groups
            .map(
              (g) => `<div class="mega-group"><p class="mega-h"><a href="${g.href}">${esc(g.title)}</a></p><ul>${g.items
                .map(([href, label, short]) => `<li><a href="${href}"${href === path ? ' aria-current="page"' : ''}><strong>${esc(label)}</strong>${short ? `<span>${esc(short)}</span>` : ''}</a></li>`)
                .join('')}</ul></div>`
            )
            .join('\n          ')}
          <a class="mega-feature${n.feature.img && sceneOf(n.feature.img) ? ' has-pic' : ''}" href="${n.feature.href}">${n.feature.img ? scenePic(n.feature.img, { sizes: '320px', alt: '' }) : ''}<small>${esc(n.feature.kicker)}</small><span>${whole(esc(n.feature.label))}</span><span class="go" aria-hidden="true">→</span></a>
        </div>
      </div>`;
  const logo = '<a class="brand" href="/"><img src="/assets/img/logo-ink.svg" width="470" height="100" alt="Rovkin Robotics home"></a>';
  // One menu, two shapes: a row on wide screens, a full-screen drawer on phones and tablets (site.css, site.js).
  return `<header class="site-header">
  <div class="header-bar"><div class="wrap header-row">
    ${logo}
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" hidden>Menu</button>
    <nav id="site-nav" class="site-nav" aria-label="Main">
      <div class="drawer-top">${logo}<button class="menu-close" type="button">Close</button></div>
      <ul class="nav-top">${nav
        .map((n) =>
          n.groups
            ? `
      <li class="has-mega"><a href="${n.href}"${top(n)}>${esc(n.label)}</a><button class="mega-btn" type="button" aria-expanded="false" aria-controls="menu-${n.id}" hidden><span class="visually-hidden">${esc(n.label)} menu</span>${chevron}</button>
      ${panel(n)}</li>`
            : `<li><a href="${n.href}"${top(n)}>${esc(n.label)}</a></li>`
        )
        .join('')}
      <li class="nav-call"><a href="${tel}">Call ${site.phoneDisplay}</a></li>
      <li class="nav-cta"><a href="/contact/"${current('/contact/')}>Contact</a></li></ul>
      <div class="drawer-foot">${btn(cta, aboutModel(cta) ? QUOTE : CONSULT)}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}</div>
    </nav>
  </div></div>
</header>`;
}

/** Slim bar for phones. site.js shows it after the top of the page and hides it again at the closing section. */
const actionBar = (cta) => `<div class="action-bar" role="region" aria-label="Quick contact" hidden>
  ${btn(cta, aboutModel(cta) ? QUOTE : 'Request consultation')}${btn(tel, 'Call', 'secondary')}
</div>`;

export function layout({ path, title, description, body, jsonLd = [], section = path, updated = site.updated, type = 'website', cta = '/contact/?path=facility#inquiry', share = null }) {
  const canonical = `${site.origin}${path}`;
  const image = imageUrl(share?.src);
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
<meta property="og:image:alt" content="${esc(share?.alt || 'Rovkin Robotics: medical robotics and advanced limb prosthetics')}">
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
${header(path, section, cta)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}${path.startsWith('/contact/') ? '' : `\n${actionBar(cta)}`}
</body>
</html>`;
}

/** The footer says our product pictures are our own. It only says so while that is true of every picture shown. */
const allOwn = products.every((p) => { const ph = photoOf(p); return !ph || ph.own; });

function footer() {
  const a = site.address;
  const list = (items) => `<ul class="footer-list">${items.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul>`;
  return `<footer class="site-footer on-dark">
  <div class="wrap footer-grid">
    <div>
      <a class="brand" href="/"><img src="/assets/img/logo.svg" width="470" height="100" alt="Rovkin Robotics home" loading="lazy"></a>
      <p class="footer-tag">Medical robotics and limb prosthetics, sourced and coordinated for healthcare facilities across the United States.</p>
    </div>
    <div>
      <h2 class="footer-h">Solutions</h2>
      ${list([
        ['/products/', 'All products'],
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
        ...(buyers.length ? [['/guides/#how-to-buy', 'How to buy']] : []),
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
    <p>Rovkin Robotics sources and coordinates equipment. It does not provide medical advice, diagnosis, fitting or treatment. ${allOwn ? 'Product pictures are our own. Finish and markings can differ from the product delivered. ' : ''}Everyday scenes with people don’t show Rovkin patients. Company and product names belong to their owners.</p>
    <p>&copy; <span data-year>2026</span> ${site.legalName}</p>
  </div>
</footer>`;
}

// ---------- Building blocks ----------
export const btn = (href, label, kind = 'primary') => `<a class="btn btn-${kind}" href="${href}">${label}</a>`;
export const more = (href, label, hidden = '') =>
  `<a class="more" href="${href}">${label}${hidden ? `<span class="visually-hidden"> ${esc(hidden)}</span>` : ''} <span aria-hidden="true">→</span></a>`;
export const inquiryUrl = (params) => `/contact/?${new URLSearchParams(params).toString()}#inquiry`;

/**
 * Our own picture of the model, shown whole, on the model's own page. Every other place that names the model is text only,
 * unless it has a picture of its own (see modelCard). Never a generic picture.
 */
export function productPic(id, { sizes = '100vw', alt, eager = false, cls = '' } = {}) {
  const p = productById[id];
  if (!p) throw new Error(`No product called ${id}`);
  const ph = photoOf(p);
  if (!ph) return '';
  return `<picture class="pp${cls ? ` ${cls}` : ''}"><img src="${ph.src}" srcset="${ph.small} 600w, ${ph.src} 1200w" sizes="${sizes}" width="1200" height="900" alt="${esc(alt ?? ph.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></picture>`;
}
/** A page or row picture from scenes.mjs. Nothing is shown until its file is there. */
export function scenePic(name, { sizes = '100vw', alt, eager = false } = {}) {
  const s = sceneOf(name);
  return s ? `<picture class="pp"><img src="${s.src}" srcset="${s.small} 680w, ${s.src} ${s.w}w" sizes="${sizes}" width="${s.w}" height="${s.h}" alt="${esc(alt ?? s.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></picture>` : '';
}
/** "Shown: Ottobock C-Leg 4 and Össur Power Knee", with links to their pages. */
export const sceneCaption = (name) => {
  const list = (sceneOf(name)?.products || []).map((id) => productLink(productById[id], fullName(productById[id])));
  return list.length ? `<figcaption>Shown: ${list.length > 1 ? `${list.slice(0, -1).join(', ')} and ${list.at(-1)}` : list[0]}</figcaption>` : '';
};

const crumbNav = (crumbs) =>
  crumbs.length > 1
    ? `<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs.map(([h, l], i) => (i < crumbs.length - 1 ? `<li><a href="${h}">${esc(l)}</a></li>` : `<li aria-current="page">${esc(l)}</li>`)).join('')}</ol></nav>`
    : '';

export function pageHero({ h1, lead, actions = '', img = '', crumbs = [], byline = '' }) {
  const has = sceneOf(img);
  return `<section class="page-hero${has ? ' has-product' : ''}">
  <div class="wrap page-hero-row">
    <div class="page-hero-copy">
      ${crumbNav(crumbs)}
      <h1>${whole(h1)}</h1>
      <p class="lead">${lead}</p>
      ${byline ? `<p class="byline">${byline}</p>` : ''}
      ${actions ? `<div class="actions">${actions}</div>` : ''}
    </div>
    ${has ? `<figure class="page-hero-product">${scenePic(img, { sizes: '(max-width: 900px) 100vw, 50vw', eager: true })}${sceneCaption(img)}</figure>` : ''}
  </div>
</section>`;
}

/** Table that stacks into labelled blocks on small screens. cells may contain HTML. */
export function table({ caption, cols, rows, cls = '', ids = [] }) {
  return `<table class="stack ${cls}">
  <caption class="visually-hidden">${esc(caption)}</caption>
  <thead><tr>${cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
  <tbody>
    ${rows.map((r, n) => `<tr${ids[n] ? ` id="${ids[n]}"` : ''}>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td data-label="${esc(cols[i])}">${c}</td>`)).join('')}</tr>`).join('\n    ')}
  </tbody>
</table>`;
}

// ---------- Product models
export const askUrl = (p) => inquiryUrl({ path: 'facility', category: p.page.category || p.page.key, request: 'quote', model: fullName(p) });


const NOT_PUBLISHED = '<span class="na" title="Not published"><span aria-hidden="true">—</span><span class="visually-hidden">Not published</span></span>';

/** Comparison table for one group of models. Columns nobody publishes are left out. */
function compareTable(key, name) {
  const { cols, items } = models[key];
  const shown = cols.map((c, i) => (items.some((m) => m.cells[i]) ? i : -1)).filter((i) => i >= 0);
  const gaps = items.some((m) => shown.some((i) => !m.cells[i]));
  return `${table({
    caption: `${name}: published figures by model`,
    cols: ['Model', ...shown.map((i) => cols[i])],
    rows: items.map((m) => [`${productLink(productById[m.id])}<span class="by">${esc(m.maker)}</span>`, ...shown.map((i) => (m.cells[i] ? esc(m.cells[i]) : NOT_PUBLISHED))]),
    cls: 'compare',
  })}${gaps ? '\n    <p class="fine gap-note"><span aria-hidden="true">— </span>Not published: the maker gives no figure we could confirm on its own pages. Ask us and we’ll request it.</p>' : ''}`;
}

/** The model's name, linked to its page once that page is live. */
export const productLink = (p, label = p.name) => (hasPage(p) ? `<a href="${p.path}">${esc(label)}</a>` : esc(label));

/** The figures buyers compare first, as the category table shows them. */
export const keyFigures = (p, max = 4) => models[p.group].cols.map((c, i) => [c, p.cells[i]]).filter(([, v]) => v).slice(0, max);
const figures = (p, max) => {
  const list = keyFigures(p, max);
  return list.length ? `<dl class="key-figures">${list.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : '';
};

/**
 * A model as a card: name, maker, what it is or its key figures, and the two next steps.
 * The picture from the model's own page never appears here: a card shows a second picture made for it (cardPicOf), or text only.
 * That second picture has one place too, the list on the model's own category page (pic: true). Cards anywhere else are text only.
 */
export function modelCard(p, { heading = 'h3', text = true, id = false, pic: withPic = false, sizes = '(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 33vw' } = {}) {
  const pic = withPic ? cardPicOf(p) : null;
  return `<li${id ? ` id="${p.id}"` : ''} class="model-card${pic ? ' has-pic' : ''}">
        ${pic ? `<span class="model-pic"><img src="${pic.src}" sizes="${sizes}" width="800" height="600" alt="${esc(p.picture?.card || fullName(p))}" loading="lazy" decoding="async"></span>` : ''}
        <p class="kind">${kinds[p.kind]}</p>
        <${heading}>${productLink(p)}</${heading}><p class="by">${esc(p.makerLine)}</p>
        ${text ? `<p class="about">${p.text}</p>` : figures(p, 3)}
        <p class="model-links">${hasPage(p) ? `<a href="${p.path}">Full specs<span class="visually-hidden"> for the ${esc(fullName(p))}</span></a>` : ''}<a href="${askUrl(p)}">${QUOTE}<span class="visually-hidden">: ${esc(fullName(p))}</span></a></p></li>`;
}

/** One card per model. */
const modelList = (key) => `<ul class="model-list cards">${models[key].items.map((m) => `
      ${modelCard(productById[m.id], { id: true, pic: true })}`).join('')}
    </ul>`;

/** "last checked December 24, 2026", or "checked December 24 to 28, 2026" when some entries were added later. */
const checkedText = (key) => checkedBetween(models[key].items.map((m) => m.checked || checkedOn));
const DISCLAIMER = '<p class="fine">Pricing on request. We confirm availability, lead time and account requirements with the manufacturer as part of your quote, and ship to facilities across the United States. Product names belong to their owners.</p>';
export { DISCLAIMER };

/** "12 models compared", or "1 model listed" when there is nothing to compare it with. */
export const countLabel = (n) => (n === 1 ? '1 model listed' : `${n} models compared`);

/** Comparison table plus one short entry per model. */
export function modelSections({ key, name }) {
  const n = models[key].items.length;
  return `<section class="section models" id="models" aria-labelledby="models-h">
  <div class="wrap">
    <h2 id="models-h">${countLabel(n)}</h2>
    <p class="section-lead">Figures come from each maker’s own pages, ${checkedText(key)}. We confirm them again in your quote.</p>
    ${compareTable(key, name)}
    ${modelList(key)}
    ${DISCLAIMER}
  </div>
</section>`;
}

// ---------- Makers
/** One maker's name in our type, or its logo once we may show it. */
const makerMark = (x) => {
  const src = logoOf(x);
  return src ? `<img src="${src}" alt="${esc(x.name)}" width="220" height="64">` : `<span>${esc(x.mark || x.name)}</span>`;
};

/** Moving band of names. Data comes from `showcase` in manufacturers.mjs, so it can later show a private label line instead. */
export function showcaseBand(show) {
  const s = show[show.mode];
  const run = (hidden) => `<ul class="marquee-run"${hidden ? ' aria-hidden="true"' : ''}>${s.items.map((x) => `<li class="mark">${makerMark(x)}</li>`).join('')}</ul>`;
  return `<section class="showcase" aria-labelledby="showcase-h">
  <div class="wrap showcase-head">
    <h2 id="showcase-h">${esc(s.title)}</h2>
    ${s.link ? more(s.link[0], s.link[1]) : ''}
  </div>
  <div class="marquee" data-marquee tabindex="0" role="group" aria-label="${esc(s.title)}">
    <div class="marquee-track">${run(false)}${run(true)}</div>
  </div>
  <div class="wrap showcase-foot"><p class="fine">${esc(s.caption)}</p><button class="marquee-toggle" type="button" hidden>Pause<span class="visually-hidden"> the moving list</span></button></div>
</section>`;
}

export const makerRoster = (list) => `<ul class="roster">${list.map((x) => `<li><a class="mark" href="/technology-guide/#maker-${x.slug}">${makerMark(x)}</a></li>`).join('')}</ul>`;
export const makerName = (maker) => manufacturerOf(maker)?.name || makerBase(maker);

// ---------- Everyday scenes and Sam's card
/** Editorial picture in a 4:3 frame with its small version, or nothing if the file is missing. */
export function scene(m, { sizes, eager = false }) {
  if (!hasFile(m.src)) return '';
  const [w, h, sw] = m.wide ? [1920, 1080, 960] : [1200, 900, 680];
  return `<div class="ratio-43"><picture><img src="${m.src}"${hasFile(m.small) ? ` srcset="${m.small} ${sw}w, ${m.src} ${w}w" sizes="${sizes}"` : ''} width="${w}" height="${h}" alt="${esc(m.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></picture></div>`;
}

/** Closing band with Sam's card, for the home page. Replaces contactBand there. */
export const samBand = (href) => `<section class="band on-dark sam-band" id="sam" aria-labelledby="talk">
  <div class="wrap sam-row">
    ${samPortrait()}
    <div class="sam-copy">
      <h2 id="talk">Talk to ${site.contactName}</h2>
      ${samRole()}
      ${samBio()}
      <p>Tell us about your facility and what you’re trying to solve. We reply within one business day.</p>
      <p class="sam-facts"><a href="${mailto()}">${site.email}</a><br>${site.hours}</p>
      <div class="actions">${btn(href, CONSULT)}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}</div>
    </div>
  </div>
</section>`;

/** Portrait slot: Sam's photo when it exists, otherwise a plain initial. */
export const samPortrait = () => `<div class="sam-portrait${hasFile(site.sam.portrait) ? '' : ' empty'}">${hasFile(site.sam.portrait) ? `<img src="${site.sam.portrait}" width="800" height="1000" alt="${site.contactName} of ${site.name}" loading="lazy">` : `<span aria-hidden="true">${site.contactName[0]}</span>`}</div>`;
/** Full name and title once they are filled in. Until then, the plain role. */
export const samRole = () => site.sam.fullName ? `<p class="sam-role">${esc(site.sam.fullName)}, ${esc(site.sam.title)}</p>` : `<p class="sam-role">${esc(site.sam.role)}</p>${needed('full name and title', 'p')}`;
export const samBio = () => (site.sam.bio ? `<p>${esc(site.sam.bio)}</p>` : privatePreview ? `<p class="placeholder">${esc(site.sam.placeholder)}</p>` : '');

/** Who we are, near the top of the home page. */
export const statementBand = () => `<section class="section statement" aria-labelledby="who-we-are">
  <div class="wrap split">
    <h2 id="who-we-are">Who we are</h2>
    <div>
      <p class="answer-lead">${esc(site.statement)}</p>
      <p class="next">${more('/about/#company', 'Company details')}</p>
    </div>
  </div>
</section>`;

/** Facts a buyer can check. A row with nothing behind it is left out of the public site. */
export function companyTable() {
  const { registration: r, address: a } = site;
  const rows = [
    ['Legal name', esc(site.legalName)],
    ['Florida registration', r.document ? `Document number ${esc(r.document)}, filed <time datetime="${r.filed}">${longDate(r.filed)}</time>. Status: ${esc(r.status)}, as of <time datetime="${r.checked}">${longDate(r.checked)}</time>. <a href="${esc(r.url)}" rel="noopener">See the official record</a>` : needed('document number, filing date and status, copied from the official Florida record')],
    ['Office', `<address>${esc(a.street)}<br>${a.city}, ${a.region} ${a.postal}</address>Please call or email before visiting.`],
    ['Contact', `${esc(site.sam.fullName || site.contactName)}, <a href="${tel}">${site.phoneDisplay}</a>, <a href="${mailto()}">${site.email}</a>`],
    ['Hours', site.hours],
    ['Area served', 'Healthcare facilities across the United States'],
    ['Official profiles', site.profiles.map(([label, url]) => `<a href="${esc(url)}" rel="noopener">${esc(label)}</a>`).join(', ') || needed('links to the profiles the company runs')],
    ['Maker agreements', partners.map((p) => esc(p.maker)).join(', ') || needed('makers the company holds an account or agreement with, once confirmed')],
  ].filter(([, v]) => v);
  return table({ caption: `${site.name}: company details`, cols: ['Detail', 'Record'], rows, cls: 'roles' });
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

export function contactBand({ title = `Talk to ${site.contactName}`, text = 'Tell us about your facility and what you’re trying to solve. We reply within one business day.', href = '/contact/?path=facility#inquiry', label = CONSULT } = {}) {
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
