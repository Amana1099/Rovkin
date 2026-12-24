import { site, tel, mailto } from './site.mjs';
import {
  layout, pageHero, btn, more, pic, table, checks, faq, contactBand, inquiryUrl, inquiryForm, esc,
  recordsTable, rolesTable, publishedCredentials, breadcrumbJsonLd, serviceJsonLd,
} from './partials.mjs';
import { prosthetics, categories, byKey } from './content/categories.mjs';
import { guide, kinds } from './content/guide.mjs';

const consult = (category) => inquiryUrl(category ? { path: 'facility', category } : { path: 'facility' });
const partner = inquiryUrl({ path: 'manufacturer' });

// ---------------------------------------------------------------- HOME
const tile = (c, cls = '') => `<a class="tile ${cls}" href="${c.path}">
        ${pic(c.img, c.alt, { sizes: cls.includes('wide') ? '(max-width: 760px) 100vw, 60vw' : '(max-width: 760px) 100vw, 34vw' })}
        <div class="tile-body"><h3>${c.nav}</h3><p>${c.short}</p><p class="op">${c.operator}</p></div>
      </a>`;

const home = () =>
  layout({
    path: '/',
    title: 'Medical Robotics & Limb Prosthetics Sourcing | Rovkin Robotics',
    description:
      'Rovkin Robotics sources advanced limb prosthetics and medical robotics for clinics, hospitals and rehabilitation centers. Based in West Palm Beach, Florida.',
    body: `
<section class="hero" aria-labelledby="hero-h">
  <div class="hero-media">${pic('hero', 'Illustration of a white and graphite bionic hand reaching upward, with an orange ring at the wrist', { eager: true })}<p class="hero-note">Original illustration</p></div>
  <div class="wrap hero-copy">
    <h1 id="hero-h">Medical Robotics &amp; Advanced Limb Prosthetics</h1>
    <p class="lead">Connecting healthcare professionals with emerging robotics, assistive devices and prosthetic technology.</p>
    <div class="actions">
      ${btn(consult(), 'Request a Facility Consultation')}
      ${btn('/prosthetics/', 'Explore Prosthetic Solutions', 'secondary')}
    </div>
    <p class="hero-third">Make medical devices? ${more(partner, 'Discuss a Distribution Partnership')}</p>
  </div>
</section>

<section class="section flagship" aria-labelledby="pros-h">
  <div class="wrap flagship-grid">
    <div class="flagship-copy">
      <h2 id="pros-h">Prosthetics come first here</h2>
      <p class="section-lead">Bionic hands, powered elbows, microprocessor knees and carbon feet come from different makers, each with its own account rules, training and lead times. We give licensed clinics one place to compare them and one contact for the order.</p>
      <div class="limb">
        <h3><a href="/prosthetics/upper-limb/">Upper limb</a></h3>
        <p>Multi-articulating hands, electric hooks, elbows, wrists, partial-hand and finger devices, electrodes and control systems.</p>
      </div>
      <div class="limb">
        <h3><a href="/prosthetics/lower-limb/">Lower limb</a></h3>
        <p>Microprocessor, powered and mechanical knees, ankles, feet, integrated systems, liners, suspension and adapters.</p>
      </div>
      <p class="fine">For licensed prosthetic and orthotic clinics. Patients are assessed and fitted by their own clinician.</p>
      ${more('/prosthetics/', 'How prosthetics sourcing works')}
    </div>
    <a class="flagship-leg" href="/prosthetics/lower-limb/">${pic('leg', prosthetics.lower.alt, { sizes: '(max-width: 900px) 50vw, 26vw' })}<span>Lower limb</span></a>
    <a class="flagship-hand" href="/prosthetics/upper-limb/">${pic('hand', prosthetics.upper.alt, { sizes: '(max-width: 900px) 50vw, 30vw' })}<span>Upper limb</span></a>
  </div>
</section>

<section class="section tint" aria-labelledby="fac-h">
  <div class="wrap">
    <div class="head-row">
      <h2 id="fac-h">Robotics for the rest of the facility</h2>
      <p class="section-lead">Each one says who runs it, because that changes training, risk review and staffing.</p>
    </div>
    <div class="tiles">
      ${tile(byKey['patient-transfer'], 'wide')}
      ${tile(byKey['assistive-arms'])}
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

<section class="section maker" aria-labelledby="mk-h">
  <div class="wrap split">
    <h2 id="mk-h">For manufacturers</h2>
    <div>
      <p class="section-lead">We’re building a focused medical line: prosthetics first, then assistive, transfer, logistics and rehabilitation robotics. If you want careful representation with South Florida clinics and hospitals, we’d like to talk.</p>
      <div class="actions">${btn(partner, 'Discuss a Distribution Partnership')}${btn('/manufacturers/', 'How we work with makers', 'secondary')}</div>
    </div>
  </div>
</section>

${contactBand()}`,
  });

// ---------------------------------------------------------------- PROSTHETICS
const cols = ['Type', 'What it is', 'What to check'];
const makersFor = (id) => {
  const s = guide.find((g) => g.id === id);
  if (!s) return '';
  return `<section class="section tint" aria-labelledby="makers">
  <div class="wrap split">
    <h2 id="makers">Who makes it</h2>
    <div>
      <ul class="maker-list">${s.entries.map((e) => `<li><strong>${esc(e.maker)}</strong> ${esc(e.products)} <span class="kind">${kinds[e.kind]}</span></li>`).join('')}</ul>
      <p class="fine">Listed for reference. It doesn’t mean Rovkin represents these companies or can supply every model. ${more(`/technology-guide/#${id}`, 'See the technology guide')}</p>
    </div>
  </div>
</section>`;
};

function solution(c, { crumbs, section }) {
  return layout({
    path: c.path,
    section,
    title: c.title,
    description: c.description,
    jsonLd: [breadcrumbJsonLd(crumbs), serviceJsonLd(c)],
    body: `
${pageHero({ h1: c.h1, lead: c.lead, img: c.img, alt: c.alt, portrait: c.portrait, crumbs, actions: `${btn(consult(c.key), 'Ask about this category')}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}` })}

<section class="section" aria-labelledby="types">
  <div class="wrap">
    <h2 id="types">${c.rowsTitle}</h2>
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
  </div>
</section>

${makersFor(c.guideId)}

${faq('faq', 'Questions', c.faq)}

${contactBand({ href: consult(c.key) })}`,
  });
}

const prostheticsHub = () => {
  const crumbs = [['/prosthetics/', 'Prosthetics']];
  const { upper, lower } = prosthetics;
  return layout({
    path: '/prosthetics/',
    title: 'Advanced Limb Prosthetics for Clinics | Rovkin Robotics',
    description:
      'Upper- and lower-limb prosthetic systems for licensed O&P clinics: bionic hands, elbows, knees, ankles, feet and components, compared and sourced in one place.',
    jsonLd: [breadcrumbJsonLd(crumbs), serviceJsonLd({ path: '/prosthetics/', nav: 'Limb prosthetics', description: 'Sourcing of upper- and lower-limb prosthetic systems and components for licensed clinics.' })],
    body: `
${pageHero({
  h1: 'Advanced limb prosthetics',
  lead: 'For licensed orthotic and prosthetic clinics that want to compare systems across makers, understand each maker’s requirements and place one coordinated order.',
  img: 'hand',
  alt: upper.alt,
  crumbs,
  actions: `${btn(consult('upper-limb'), 'Start a clinic inquiry')}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}

<section class="section" aria-label="Prosthetic categories">
  <div class="wrap duo">
    ${[upper, lower]
      .map(
        (c) => `<article class="duo-item">
      <a href="${c.path}" class="duo-img" tabindex="-1" aria-hidden="true">${pic(c.img, '', { sizes: '(max-width: 760px) 100vw, 46vw' })}</a>
      <h2>${c.h1}</h2>
      <p>${c.lead}</p>
      <ul class="tags">${c.rows.map((r) => `<li>${r[0]}</li>`).join('')}</ul>
      ${more(c.path, `See ${c.nav.toLowerCase()}`)}
    </article>`
      )
      .join('\n    ')}
  </div>
</section>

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

${contactBand({ title: 'Ask about a device', text: 'Send the models you’re weighing up, or just the clinical need in general terms. No patient details, please.', href: consult('upper-limb'), label: 'Start a clinic inquiry' })}`,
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
  actions: btn(consult(), 'Request a facility consultation'),
})}
<section class="section" aria-label="Medical robotics categories">
  <div class="wrap rows">
    ${categories
      .map(
        (c) => `<article class="row-item">
      <a href="${c.path}" class="row-img" tabindex="-1" aria-hidden="true">${pic(c.img, '', { sizes: '(max-width: 760px) 100vw, 40vw' })}</a>
      <div><h2><a href="${c.path}">${c.nav}</a></h2><p>${c.lead}</p><p class="op">${c.operator}</p></div>
    </article>`
      )
      .join('\n    ')}
  </div>
</section>
${contactBand()}`,
  });
};

// ---------------------------------------------------------------- SERVICES
const services = () => {
  const crumbs = [['/services/', 'Services']];
  return layout({
    path: '/services/',
    title: 'Sourcing, Training & Service Coordination | Rovkin Robotics',
    description:
      'Needs assessment, sourcing, demonstrations, training, delivery and warranty coordination for medical robotics and prosthetics. What we do and what it depends on.',
    jsonLd: [breadcrumbJsonLd(crumbs), serviceJsonLd({ path: '/services/', nav: 'Medical robotics', description: 'Needs assessment, sourcing, demonstration, training and service coordination for medical robotics and prosthetics.' })],
    body: `
${pageHero({
  h1: 'One contact from question to handover',
  lead: 'We coordinate the people a medical equipment purchase needs: the manufacturer, your clinicians, biomedical engineering, IT and procurement.',
  crumbs,
  actions: `${btn(consult(), 'Request a facility consultation')}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}
<section class="section" aria-labelledby="what">
  <div class="wrap">
    <h2 id="what">What we do, and what it depends on</h2>
    <p class="section-lead">Scope is confirmed in writing for each order.</p>
    ${table({
      caption: 'Services and their conditions',
      cols: ['Service', 'What we do', 'Depends on'],
      rows: [
        ['Needs assessment', 'Go through the task, space, users, workflow and budget with you, and list what a product has to meet.', 'Time with the people who’ll use it'],
        ['Sourcing and quotes', 'Compare options and request pricing, lead times, regulatory records and account terms.', 'Manufacturer account rules and your eligibility'],
        ['Demonstrations', 'Ask the manufacturer for a demonstration or trial and prepare a scoring sheet for your team.', 'Demo units and location'],
        ['Training', 'Schedule the manufacturer’s own training for clinicians, operators and biomedical staff.', 'The manufacturer’s program and trainers'],
        ['Delivery and installation', 'Coordinate shipping, site preparation, installation and your acceptance checks.', 'Who the manufacturer authorizes to install'],
        ['Maintenance and warranty', 'Track service intervals and handle warranty and repair requests with the manufacturer.', 'Warranty terms and authorized service providers'],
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
      ${more(consult(), 'Send a service question')}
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
      <div><dt>“Partner”</dt><dd>Used only for a manufacturer with a signed agreement. Everyone else in our <a href="/technology-guide/">technology guide</a> is listed for reference.</dd></div>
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
        <li>Inquiries are emailed to us and are not stored in a website database</li>
        <li>The site uses no cookies, analytics or advertising trackers</li>
      </ul>
      ${more('/privacy/', 'Read the privacy notice')}
    </div>
  </div>
</section>
${contactBand({ title: 'Need a document?', text: 'Name the product or supplier and what your review requires. We’ll request the record from whoever holds it.', label: 'Ask for documentation' })}`,
  });
};

// ---------------------------------------------------------------- MANUFACTURERS
const manufacturers = () => {
  const crumbs = [['/manufacturers/', 'For manufacturers']];
  return layout({
    path: '/manufacturers/',
    title: 'Medical Device Distribution Partnerships | Rovkin Robotics',
    description:
      'For makers of prosthetics and medical robotics: how Rovkin Robotics represents products to clinics and hospitals in South Florida, and what we need to begin.',
    jsonLd: [breadcrumbJsonLd(crumbs)],
    body: `
${pageHero({
  h1: 'Your devices, presented the way you’d present them',
  lead: 'Rovkin is building a focused medical line, starting with limb prosthetics. We’re looking for manufacturers who want accurate, clinician-led representation in South Florida.',
  crumbs,
  actions: `${btn(partner, 'Discuss a distribution partnership')}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}
<section class="section" aria-labelledby="focus">
  <div class="wrap">
    <h2 id="focus">Where we focus</h2>
    ${checks([
      ['Products', 'Limb prosthetics first. Then assistive arms, patient transfer, hospital logistics and rehabilitation robotics.'],
      ['Customers', 'O&P clinics, hospitals, rehabilitation centers, orthopedic and therapy practices, veterans’ care, and senior living.'],
      ['Territory', 'South Florida first, from our office in West Palm Beach. Institutional inquiries from across the US.'],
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
        ['Territory distribution', 'Represents a product line in an agreed area, with shared goals.', 'Makers entering Florida or the US'],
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
        <li>Your name, logo and images appear only with your written permission</li>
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
${contactBand({ title: 'Start with a short call', text: 'Tell us what you make, who buys it today and what you want from the US market.', href: partner, label: 'Discuss a distribution partnership' })}`,
  });
};

// ---------------------------------------------------------------- TECHNOLOGY GUIDE
const technologyGuide = () => {
  const crumbs = [['/technology-guide/', 'Technology guide']];
  return layout({
    path: '/technology-guide/',
    title: 'Medical Robotics & Prosthetics Maker Guide | Rovkin Robotics',
    description:
      'A plain reference to who makes bionic hands, microprocessor knees, transfer equipment, hospital robots and rehabilitation robotics, with official links.',
    jsonLd: [breadcrumbJsonLd(crumbs)],
    body: `
${pageHero({
  h1: 'Technology guide',
  lead: 'Who makes what in prosthetics and medical robotics, in plain terms, with links to each company’s own pages.',
  crumbs,
})}
<section class="guide-note" aria-label="About this guide"><div class="wrap"><p><strong>This is a reference, not a supplier list.</strong> Rovkin claims no affiliation with a company unless its entry is marked “Partner”. Entries were checked in December 2026. Confirm current models, availability and regulatory status before you buy.</p></div></section>
${guide
  .map(
    (s) => `<section class="section guide-sec" aria-labelledby="${s.id}">
  <div class="wrap">
    <div class="guide-head"><h2 id="${s.id}">${s.title}</h2>${more(s.link[0], s.link[1])}</div>
    ${table({
      caption: s.title,
      cols: ['Maker', 'Products', 'Type', 'What to know'],
      rows: s.entries.map((e) => [`<a href="${e.url}" rel="noopener">${esc(e.maker)}</a>${e.partner ? ' <span class="kind">Partner</span>' : ''}`, esc(e.products), kinds[e.kind], e.note]),
      cls: 'guide-table',
    })}
  </div>
</section>`
  )
  .join('\n')}
${contactBand({ title: 'Is something missing or out of date?', text: 'Makers and clinicians can send a correction. We’ll check it and update the page.', href: partner, label: 'Send a correction' })}`,
  });
};

// ---------------------------------------------------------------- ABOUT
const about = () => {
  const crumbs = [['/about/', 'About']];
  return layout({
    path: '/about/',
    title: 'About Rovkin Robotics | Medical Robotics & Prosthetics',
    description:
      'Rovkin Robotics is a West Palm Beach company that sources and coordinates medical robotics and limb prosthetics for clinics, hospitals and rehabilitation centers.',
    jsonLd: [breadcrumbJsonLd(crumbs)],
    body: `
${pageHero({
  h1: 'Robotics for the people who care for people',
  lead: 'Rovkin Robotics is a specialist sourcing and coordination company for medical robotics and limb prosthetics, based in West Palm Beach, Florida.',
  img: 'hero',
  alt: 'Illustration of a white and graphite bionic hand reaching upward',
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
${contactBand()}`,
  });
};

// ---------------------------------------------------------------- CONTACT
const contact = () =>
  layout({
    path: '/contact/',
    title: 'Contact Rovkin Robotics | Facilities & Manufacturers',
    description: `Healthcare facilities and device manufacturers: send an inquiry, call ${site.phoneDisplay} or email ${site.email}. We reply within one business day.`,
    jsonLd: [breadcrumbJsonLd([['/contact/', 'Contact']])],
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
      <h2 id="direct-h">Reach us directly</h2>
      <dl>
        <div><dt>Phone</dt><dd><a href="${tel}">${site.phoneDisplay}</a></dd></div>
        <div><dt>Email</dt><dd><a href="${mailto('Inquiry')}">${site.email}</a></dd></div>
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
    <p class="fine">Last updated December 24, 2026</p>
    <h2>Please don’t send patient information</h2>
    <p>This website is for business inquiries. Don’t send patient names, dates of birth, diagnoses, record numbers, images or any other health information through the form, by email or by phone. The form checks for some common patterns and asks you to remove them, but it can’t catch everything. If you send patient information by mistake, tell us and we’ll delete it.</p>
    <h2>What we collect</h2>
    <p>Only what you type into the inquiry form: your name, role, organization, business email, location, the optional details you add, and your message.</p>
    <h2>How it’s sent</h2>
    <p>The form goes to a small program on our web host, Netlify, which checks it and emails it to ${site.email} through our email delivery provider. The website doesn’t save your inquiry in a database.</p>
    <p>If online sending isn’t available, the site offers to open your own email app or phone instead. Your message then goes through your own provider.</p>
    <h2>How we use it</h2>
    <p>To reply and follow up. If you ask us to source something, we may share your organization’s name and business requirements with a manufacturer to get an answer. We don’t sell your information or add you to marketing lists.</p>
    <h2>Technical data</h2>
    <p>Like most web hosts, Netlify processes your IP address to deliver pages, prevent abuse and limit repeated form submissions. Our form code doesn’t keep it.</p>
    <h2>Cookies and tracking</h2>
    <p>This site doesn’t use cookies, analytics or advertising trackers, and it doesn’t load fonts or scripts from other companies. Links to other websites are covered by their own policies.</p>
    <h2>How long we keep it</h2>
    <p>Inquiry emails stay in our business email for as long as we need them to respond and keep normal business records. Ask us and we’ll delete yours where we’re able to.</p>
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

const notSent = () =>
  noindex(
    layout({
      path: '/contact/not-sent/',
      title: 'Inquiry not sent | Rovkin Robotics',
      description: 'Your inquiry was not sent.',
      body: pageHero({
        h1: 'Your inquiry was not sent',
        lead: `A required field may be missing, the message may have looked like it contained patient information, or online sending may be unavailable. Please go back and check it, or reach ${site.contactName} directly.`,
        actions: `${btn(mailto('Inquiry'), `Email ${site.email}`)}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
      }),
    })
  );

const pros = ['/prosthetics/', 'Prosthetics'];
const robo = ['/medical-robotics/', 'Medical robotics'];
const page = (path, render, priority) => ({ out: `${path.slice(1)}index.html`, path, render, priority });

export const pages = [
  page('/', home, '1.0'),
  page('/prosthetics/', prostheticsHub, '0.9'),
  ...Object.values(prosthetics).map((c) => page(c.path, () => solution(c, { crumbs: [pros, [c.path, c.nav]], section: '/prosthetics/' }), '0.9')),
  page('/medical-robotics/', roboticsHub, '0.8'),
  ...categories.map((c) => page(c.path, () => solution(c, { crumbs: [robo, [c.path, c.nav]], section: '/medical-robotics/' }), '0.8')),
  page('/services/', services, '0.8'),
  page('/compliance/', compliance, '0.8'),
  page('/manufacturers/', manufacturers, '0.8'),
  page('/technology-guide/', technologyGuide, '0.6'),
  page('/about/', about, '0.6'),
  page('/contact/', contact, '0.8'),
  page('/privacy/', privacy, '0.3'),
  { out: 'contact/sent/index.html', path: null, render: sent },
  { out: 'contact/not-sent/index.html', path: null, render: notSent },
  { out: '404.html', path: null, render: notFound },
];
