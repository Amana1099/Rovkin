import { site, tel, mailto, salesTasks, serviceNeeds } from './site.mjs';

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const nav = [
  ['/robot-sales/', 'Robot Sales'],
  ['/service-repairs/', 'Service & Repairs'],
  ['/maintenance/', 'Maintenance'],
  ['/contact/', 'Contact'],
];

export const orgJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.origin}/#organization`,
  name: site.name,
  legalName: site.legalName,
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
  areaServed: [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'Canada' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales and service',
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

export function layout({ path, title, description, body, jsonLd = [] }) {
  const canonical = `${site.origin}${path}`;
  const ld = [orgJsonLd(), ...jsonLd]
    .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
    .join('\n');
  const navLinks = nav
    .map(([href, label]) => `<li><a href="${href}"${href === path ? ' aria-current="page"' : ''}>${esc(label)}</a></li>`)
    .join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.origin}/assets/img/og-image.jpg">
<meta property="og:image:alt" content="Illustrative image of a robotic arm in a workshop">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#101D29">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/icon-180.png">
<link rel="preload" href="/assets/fonts/space-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css">
<script src="/assets/js/site.js" defer></script>
${ld}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header on-dark">
  <div class="wrap header-row">
    <a class="brand" href="/"><img src="/assets/img/logo.svg" width="470" height="100" alt="Rovkin Robotics home"></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" hidden>Menu</button>
    <nav id="site-nav" class="site-nav" aria-label="Main">
      <ul>${navLinks}</ul>
    </nav>
    <a class="header-phone" href="${tel}"><span class="visually-hidden">Call </span>${site.phoneDisplay}</a>
  </div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
</body>
</html>`;
}

function footer() {
  const a = site.address;
  return `<footer class="site-footer on-dark">
  <div class="wrap footer-grid">
    <div>
      <a class="brand" href="/"><img src="/assets/img/logo.svg" width="470" height="100" alt="Rovkin Robotics home" loading="lazy"></a>
      <p class="footer-tag">Robot sales, service and maintenance for businesses across the United States and Canada. Based in West Palm Beach, Florida.</p>
    </div>
    <div>
      <h2 class="footer-h">Pages</h2>
      <ul class="footer-list">
        <li><a href="/">Home</a></li>
        ${nav.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}
        <li><a href="/privacy/">Privacy notice</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-h">Talk to ${site.contactName}</h2>
      <ul class="footer-list">
        <li><a href="${tel}">${site.phoneDisplay}</a></li>
        <li><a href="${mailto()}">${site.email}</a></li>
      </ul>
      <p class="footer-addr"><span class="label">Hours</span><br>${site.hours}</p>
      <p class="footer-addr"><span class="label">Office</span><br>${esc(a.street)}<br>${a.city}, ${a.region} ${a.postal}</p>
    </div>
  </div>
  <div class="wrap footer-base">
    <span>&copy; <span data-year>2026</span> ${site.legalName}</span>
    <a href="#main">Back to top <span aria-hidden="true">↑</span></a>
  </div>
</footer>`;
}

export const eyebrow = (t) => `<p class="eyebrow">${esc(t)}</p>`;

export function pageHero({ kicker, h1, lead, actions = '' }) {
  return `<section class="page-hero on-dark">
  <div class="wrap">
    ${eyebrow(kicker)}
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
    ${actions ? `<div class="actions">${actions}</div>` : ''}
  </div>
</section>`;
}

export const btn = (href, label, kind = 'primary') => `<a class="btn btn-${kind}" href="${href}">${label}</a>`;

export const inquiryUrl = (params) => `/contact/?${new URLSearchParams(params).toString()}#inquiry`;

export function faq(id, title, items) {
  return `<section class="section faq" aria-labelledby="${id}">
  <div class="wrap narrow">
    <h2 id="${id}">${title}</h2>
    ${items
      .map(([q, a]) => `<details><summary>${q}</summary><div class="answer">${a}</div></details>`)
      .join('\n    ')}
  </div>
</section>`;
}

export function contactBand(text = 'Include your city and the task or robot model in your message.') {
  return `<section class="section contact-band" aria-labelledby="talk">
  <div class="wrap band-row">
    <div>
      <h2 id="talk">Talk to ${site.contactName}.</h2>
      <p>${text} We reply within one business day.</p>
      <div class="actions">
        ${btn('/contact/#inquiry', 'Send an inquiry')}
        ${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}
      </div>
    </div>
    <div class="band-details">
      <p class="label">Sales &amp; service</p>
      <p><a href="${tel}">${site.phoneDisplay}</a><br><a href="${mailto()}">${site.email}</a></p>
      <p class="muted">${site.hours}</p>
      <p class="muted">Please call or email before visiting.</p>
    </div>
  </div>
</section>`;
}

// ---------- Task illustrations (simple schematics; no mascots, no stock art) ----------
const svgOpen = (label) =>
  `<svg class="illo" viewBox="0 0 320 180" role="img" aria-label="${esc(label)}" xmlns="http://www.w3.org/2000/svg">`;
const person = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="7" class="ink"/><path d="M${x - 9} ${y + 32}v-14a9 9 0 0 1 18 0v14z" class="ink"/>`;
const box = (x, y, w = 22, h = 18) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="box"/><path d="M${x} ${y + 6}h${w}" class="line"/>`;

export const illos = {
  sort: `${svgOpen('Schematic: two people at a packing station send boxes along a conveyor that splits into three dispatch bins')}
  <rect x="0" y="0" width="320" height="180" class="bg"/>
  ${person(28, 70)}${person(56, 70)}
  <rect x="14" y="104" width="62" height="8" class="ink"/>
  <rect x="86" y="96" width="120" height="12" class="line-fill"/>
  ${[96, 116, 136, 156, 176, 196].map((x) => `<circle cx="${x}" cy="114" r="4" class="ink"/>`).join('')}
  ${box(98, 76)}${box(140, 76)}${box(180, 76, 18, 18)}
  <path d="M212 102 C 240 102, 240 54, 262 54 M212 102 H262 M212 102 C 240 102, 240 150, 262 150" class="route"/>
  ${[42, 90, 138].map((y, i) => `<rect x="264" y="${y}" width="44" height="26" class="bin"/><text x="286" y="${y + 18}" class="lbl" text-anchor="middle">${'ABC'[i]}</text>`).join('')}
  <text x="14" y="160" class="cap">PACKING</text><text x="308" y="176" class="cap" text-anchor="end">DISPATCH</text>
</svg>`,
  production: `${svgOpen('Schematic: a robotic arm loads a raw part into a machine and places finished pieces on a pallet')}
  <rect x="0" y="0" width="320" height="180" class="bg"/>
  <rect x="14" y="40" width="88" height="100" class="box"/><rect x="26" y="58" width="64" height="44" class="ink"/>
  <rect x="30" y="62" width="56" height="36" class="win"/><circle cx="58" cy="122" r="6" class="accent"/>
  <text x="14" y="160" class="cap">MACHINE</text>
  <rect x="150" y="128" width="30" height="12" class="ink"/>
  <path d="M165 128 L150 86 L118 76" class="arm"/><circle cx="150" cy="86" r="7" class="accent"/>
  <path d="M118 70 v14 M112 70 h12" class="line"/>
  <rect x="200" y="112" width="44" height="28" class="box"/><text x="222" y="160" class="cap" text-anchor="middle">RAW</text>
  ${box(206, 98, 14, 14)}${box(224, 98, 14, 14)}
  <rect x="254" y="132" width="56" height="8" class="ink"/>
  ${[0, 1].map((r) => [0, 1, 2].map((c) => box(256 + c * 18, 114 - r * 18, 16, 16)).join('')).join('')}
  <text x="282" y="160" class="cap" text-anchor="middle">FINISHED</text>
</svg>`,
  move: `${svgOpen('Schematic: floor plan with receiving, production and shipping areas joined by a dashed route an autonomous mobile robot follows while carrying a tote')}
  <rect x="0" y="0" width="320" height="180" class="bg"/>
  <rect x="6" y="20" width="96" height="60" class="zone"/><text x="54" y="54" class="lbl" text-anchor="middle">RECEIVING</text>
  <rect x="112" y="20" width="96" height="60" class="zone"/><text x="160" y="54" class="lbl" text-anchor="middle">PRODUCTION</text>
  <rect x="218" y="20" width="96" height="60" class="zone"/><text x="266" y="54" class="lbl" text-anchor="middle">SHIPPING</text>
  <path d="M54 80 V130 H266 V80" class="route"/>
  <path d="M160 130 V80" class="route"/>
  <rect x="94" y="118" width="40" height="24" class="ink"/><rect x="100" y="108" width="28" height="12" class="accent"/>
  <circle cx="102" cy="144" r="4" class="ink"/><circle cx="126" cy="144" r="4" class="ink"/>
  <path d="M196 112 V152 M190 112 h12 M190 152 h12" class="line"/>
  <text x="216" y="168" class="cap">AISLE WIDTH</text>
  <text x="10" y="168" class="cap">LOAD · DISTANCE</text>
</svg>`,
  inspect: `${svgOpen('Schematic: a four-legged robot follows an inspection route past equipment checkpoints, collecting images at each stop')}
  <rect x="0" y="0" width="320" height="180" class="bg"/>
  <path d="M30 140 H290 V40 H30 Z" class="route"/>
  ${[[30, 40], [290, 40], [290, 140], [160, 40]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="11" class="check"/><text x="${x}" y="${y + 4}" class="lbl" text-anchor="middle">${i + 1}</text>`).join('')}
  <rect x="120" y="66" width="80" height="34" class="box"/><circle cx="142" cy="83" r="9" class="line"/><path d="M142 83 l5 -5" class="line"/>
  <rect x="164" y="74" width="26" height="18" class="win"/>
  <text x="160" y="60" class="cap" text-anchor="middle">EQUIPMENT</text>
  <rect x="78" y="118" width="42" height="14" class="ink"/><rect x="118" y="114" width="12" height="10" class="accent"/>
  <path d="M84 132 l-4 10 M94 132 l2 10 M106 132 l-3 10 M116 132 l3 10" class="leg"/>
  <path d="M130 116 L142 92" class="line dash"/>
</svg>`,
};

// ---------- Inquiry form ----------
const opt = (map) => Object.entries(map).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('');

export function inquiryForm() {
  return `<form id="inquiry-form" class="inquiry" action="/api/inquiry" method="post" novalidate>
  <div class="form-status" role="status" aria-live="polite" tabindex="-1" hidden></div>

  <fieldset class="path-choice">
    <legend>What do you need?</legend>
    <label class="choice"><input type="radio" name="path" value="sales" checked> <span><strong>Find a robot for my business</strong><br>Buying or evaluating equipment</span></label>
    <label class="choice"><input type="radio" name="path" value="service"> <span><strong>Get service for my robot</strong><br>Repairs or maintenance for equipment you own</span></label>
  </fieldset>

  <fieldset class="group">
    <legend>About you</legend>
    <div class="field"><label for="f-name">Name <span class="req">(required)</span></label>
      <input id="f-name" name="name" type="text" autocomplete="name" maxlength="100" required aria-describedby="e-name"><p class="err" id="e-name" hidden></p></div>
    <p class="hint" id="contact-hint">Give us an email address, a phone number or both. <span class="req">(at least one required)</span></p>
    <div class="row2">
      <div class="field"><label for="f-email">Email</label>
        <input id="f-email" name="email" type="email" autocomplete="email" maxlength="200" aria-describedby="contact-hint e-email"><p class="err" id="e-email" hidden></p></div>
      <div class="field"><label for="f-phone">Phone</label>
        <input id="f-phone" name="phone" type="tel" autocomplete="tel" maxlength="40" aria-describedby="contact-hint e-phone"><p class="err" id="e-phone" hidden></p></div>
    </div>
    <div class="field"><label for="f-city">City and state or province <span class="req">(required)</span></label>
      <input id="f-city" name="city" type="text" autocomplete="address-level2" maxlength="100" required aria-describedby="e-city"><p class="err" id="e-city" hidden></p></div>
  </fieldset>

  <fieldset class="group" data-path="sales">
    <legend>Your project</legend>
    <div class="field"><label for="f-task">Which task is closest?</label>
      <select id="f-task" name="task">${opt(salesTasks)}</select></div>
    <p class="notice" data-task-only="prosthetics">For clinics and rehabilitation practices. Please don't include patient names or health information. We'll reply about product categories and next steps only, not medical advice.</p>
    <div class="row2">
      <div class="field" data-task-not="prosthetics"><label for="f-company">Company <span class="opt">(optional)</span></label>
        <input id="f-company" name="company" type="text" autocomplete="organization" maxlength="120"></div>
      <div class="field" data-task-only="prosthetics"><label for="f-practice">Clinic or practice name <span class="opt">(optional)</span></label>
        <input id="f-practice" name="practice" type="text" autocomplete="organization" maxlength="120"></div>
      <div class="field" data-task-not="prosthetics"><label for="f-facility">Facility type <span class="opt">(optional)</span></label>
        <select id="f-facility" name="facility"><option value="">Choose one</option><option>Manufacturing plant</option><option>Warehouse</option><option>Distribution center</option><option>Commercial service team</option><option>Other</option></select></div>
    </div>
    <div class="row2" data-task-not="prosthetics inspect">
      <div class="field"><label for="f-what">What moves? <span class="opt">(optional)</span></label>
        <input id="f-what" name="what" type="text" maxlength="200" placeholder="e.g. cartons, totes, machined parts"></div>
      <div class="field"><label for="f-weight">How heavy is it? <span class="opt">(optional)</span></label>
        <input id="f-weight" name="weight" type="text" maxlength="100" placeholder="e.g. up to 40 lb each"></div>
    </div>
    <div class="row2" data-task-only="move">
      <div class="field"><label for="f-distance">Travel distance <span class="opt">(optional)</span></label>
        <input id="f-distance" name="distance" type="text" maxlength="100" placeholder="e.g. about 300 ft each way"></div>
      <div class="field"><label for="f-aisle">Narrowest aisle width <span class="opt">(optional)</span></label>
        <input id="f-aisle" name="aisle" type="text" maxlength="100" placeholder="e.g. 6 ft"></div>
    </div>
    <div class="field" data-task-only="inspect"><label for="f-route">What should the inspection route cover? <span class="opt">(optional)</span></label>
      <input id="f-route" name="route" type="text" maxlength="200" placeholder="e.g. gauges and pumps along one building loop"></div>
    <div class="field" data-task-not="prosthetics"><label for="f-often">How often does it happen? <span class="opt">(optional)</span></label>
      <input id="f-often" name="often" type="text" maxlength="100" placeholder="e.g. every few minutes, two shifts a day"></div>
    <div class="row2">
      <div class="field"><label for="f-budget">Budget <span class="opt">(optional)</span></label>
        <select id="f-budget" name="budget"><option value="">Prefer not to say</option><option>Under $25,000</option><option>$25,000–$100,000</option><option>$100,000–$250,000</option><option>Over $250,000</option><option>Not sure yet</option></select></div>
      <div class="field"><label for="f-timeline">Timeline <span class="opt">(optional)</span></label>
        <select id="f-timeline" name="timeline"><option value="">Choose one</option><option>Researching</option><option>Within 3 months</option><option>3–6 months</option><option>6–12 months</option><option>Not sure yet</option></select></div>
    </div>
  </fieldset>

  <fieldset class="group" data-path="service">
    <legend>Your robot</legend>
    <div class="field"><label for="f-need">What kind of help?</label>
      <select id="f-need" name="need">${opt(serviceNeeds)}</select></div>
    <div class="row2">
      <div class="field"><label for="f-make">Make <span class="req" data-svc-req>(required)</span></label>
        <input id="f-make" name="make" type="text" maxlength="100" placeholder="Manufacturer" aria-describedby="e-make"><p class="err" id="e-make" hidden></p></div>
      <div class="field"><label for="f-model">Model <span class="req" data-svc-req>(required)</span></label>
        <input id="f-model" name="model" type="text" maxlength="100" aria-describedby="e-model"><p class="err" id="e-model" hidden></p></div>
    </div>
    <div class="row2" data-need-only="maintenance">
      <div class="field"><label for="f-usage">Typical usage <span class="opt">(optional)</span></label>
        <input id="f-usage" name="usage" type="text" maxlength="100" placeholder="e.g. 16 hours a day, 6 days a week"></div>
      <div class="field"><label for="f-fleet">Fleet size <span class="opt">(optional)</span></label>
        <input id="f-fleet" name="fleet" type="text" maxlength="60" placeholder="e.g. 4 arms, 2 AMRs"></div>
    </div>
  </fieldset>

  <div class="field">
    <label for="f-message"><span data-label-for="sales">Describe the task you want to automate</span><span data-label-for="service" hidden>Describe the issue or what you'd like maintained</span> <span class="req">(required)</span></label>
    <textarea id="f-message" name="message" rows="6" maxlength="3000" required aria-describedby="m-hint e-message"></textarea>
    <p class="hint" id="m-hint">A few sentences is plenty. Include what happens today and what makes it difficult.</p>
    <p class="err" id="e-message" hidden></p>
  </div>

  <div class="hp" aria-hidden="true"><label for="f-website">Leave this field empty</label><input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
  <input type="hidden" name="started" value="">

  <p class="privacy-line">We use what you send only to reply to this inquiry. See our <a href="/privacy/">privacy notice</a>.</p>
  <div class="actions"><button class="btn btn-primary" type="submit">Send inquiry</button>
    <a class="btn btn-secondary on-light" href="${tel}">Or call ${site.phoneDisplay}</a></div>
</form>`;
}
