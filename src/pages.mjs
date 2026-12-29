import { site, tel, mailto } from './site.mjs';
import {
  layout, pageHero, btn, more, pic, table, checks, faq, contactBand, inquiryUrl, inquiryForm, esc, longDate, imageUrl,
  recordsTable, rolesTable, publishedCredentials, modelSections, definition, CONSULT, isTall,
  modelFrame, askUrl, showcaseBand, makerRoster, makerName, scene, samBand, samPortrait, samBio, DISCLAIMER, countLabel,
  breadcrumbJsonLd, serviceJsonLd, faqJsonLd, articleJsonLd, modelsJsonLd,
} from './partials.mjs';
import { prosthetics, categories, byKey } from './content/categories.mjs';
import { types, typeCount, word } from './content/types.mjs';
import { models, checkedOn, countModels, countMakers, allGroups } from './content/models.mjs';
import { manufacturers as prostheticMakers, manufacturerOf, showcase } from './content/manufacturers.mjs';
import { moments } from './content/moments.mjs';
import { kinds, partners } from './content/guide.mjs';
import { services } from './content/services.mjs';
import { guides, guideBySlug, guidePath } from './content/guides.mjs';
import { faqs } from './content/faqs.mjs';
import { documents, docBySlug, docPath } from './content/documents.mjs';

const slugId = (t) => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const modelCount = countModels(...allGroups);
const makerCount = countMakers(...allGroups);

const consult = (category) => inquiryUrl(category ? { path: 'facility', category } : { path: 'facility' });
const partner = inquiryUrl({ path: 'manufacturer' });
const ask = (request) => inquiryUrl(request ? { path: 'facility', request } : { path: 'facility' });
const general = inquiryUrl({ path: 'general' });

// ---------------------------------------------------------------- SHARED BLOCKS
/** Image tile for any page object that has path, nav, short and img. */
const tile = (c, { cls = '', note = c.operator || '' } = {}) => `<a class="tile${cls ? ` ${cls}` : ''}" href="${c.path}">
        ${pic(c.img, '', { cls: isTall(c.img) ? 'tall' : '', sizes: cls.includes('wide') ? '(max-width: 760px) 100vw, 50vw' : '(max-width: 620px) 100vw, 34vw' })}
        <div class="tile-body"><h3>${c.nav}</h3><p>${c.short}</p>${note ? `<p class="op">${note}</p>` : ''}</div>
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
const guideTile = (g) => tile({ path: guidePath(g.slug), nav: g.nav, short: g.description, img: g.img }, { note: 'Read the guide', cls: 'slim' });

const docRow = (d) => `<li><div><h3><a href="${docPath(d.slug)}">${d.title}</a></h3><p>${d.short}</p><p class="op">${d.for}</p></div><a class="btn btn-secondary" href="${docPath(d.slug)}">Open PDF<span class="visually-hidden">: ${d.title}</span></a></li>`;
const docBlock = (slug) => (slug ? `<section class="section" aria-labelledby="doc-h"><div class="wrap"><h2 id="doc-h">Take this with you</h2><ul class="docs">${docRow(docBySlug[slug])}</ul></div></section>` : '');

const pros = ['/prosthetics/', 'Prosthetics'];
const hubs = {
  upper: { crumbs: [pros, [prosthetics.upper.path, 'Arms and hands']], section: '/prosthetics/' },
  lower: { crumbs: [pros, [prosthetics.lower.path, 'Legs and feet']], section: '/prosthetics/' },
  rehab: { crumbs: [['/rehabilitation-robotics/', 'Rehabilitation']], section: '/rehabilitation-robotics/' },
  transport: { crumbs: [['/transport/', 'Transport']], section: '/transport/' },
  humanoids: { crumbs: [['/medical-humanoids/', 'Medical humanoids']], section: '/medical-humanoids/' },
};

// ---------------------------------------------------------------- HOME
// The models on the home page, in this order. Names, makers and photos come from models.mjs.
// A link to the full list closes the grid, so an odd number leaves no empty space.
const LINEUP = ['brainco-bionic-hand', 'covvi-hand', 'i-limb-quantum', 'bebionic', 'taska-handgen2', 'hero-arm', 'michelangelo'];
const lineup = LINEUP.map((id) => models.hands.items.find((m) => m.id === id));
const lineupWord = word(lineup.length).replace(/^./, (c) => c.toUpperCase());

const momentCard = (m) => `<li><a class="moment" href="${m.link[0]}">
        <div class="ratio-43">${scene(m, { sizes: '(max-width: 620px) 100vw, 50vw' })}</div>
        <h3>${m.title}</h3><p>${m.text}</p><span class="more" aria-hidden="true">${m.link[1]} →</span><span class="visually-hidden">See ${m.link[1].toLowerCase()}</span></a></li>`;

const lineupCard = (m) => `<li class="lineup-card">
        ${modelFrame(m)}
        <p class="kind">Bionic hand</p>
        <h3>${esc(m.name)}</h3><p class="by">${esc(makerName(m.maker))}</p>
        <p class="model-links"><a href="${types.hands.path}#${m.id}">Compare<span class="visually-hidden"> the ${esc(m.name)}</span></a><a href="${askUrl('upper-limb', m)}">Ask about it<span class="visually-hidden">: ${esc(m.name)}</span></a></p></li>`;

const home = () =>
  layout({
    path: '/',
    title: 'Medical Robotics & Limb Prosthetics Sourcing | Rovkin Robotics',
    description:
      'Rovkin Robotics sources advanced limb prosthetics and medical robotics for clinics, hospitals and rehabilitation centers. Based in West Palm Beach, Florida.',
    body: `
<section class="hero on-dark" aria-labelledby="hero-h">
  <div class="hero-stage" data-hero>
    <picture>
      <source media="(max-width: 760px)" srcset="/assets/video/revo3-phone.webp" width="720" height="720">
      <img class="hero-still" src="/assets/video/revo3-desktop.webp" width="1600" height="900" fetchpriority="high" alt="BrainCo Revo 3 robotic hand with its fingers raised, lit from behind">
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
  <p class="hero-note"><button class="hero-toggle" type="button" hidden>Pause video</button> <span>On screen: <a href="/medical-humanoids/robotic-hands/#revo-3">BrainCo Revo 3</a>, a hand for robots, not a prosthesis. The cup and fruit scenes are computer-generated.</span></p>
</section>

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
    <p class="fine">Scenes are illustrative. The people shown aren’t Rovkin patients.</p>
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
    <a class="flagship-hand" href="/prosthetics/upper-limb/">${pic('hand', prosthetics.upper.alt, { sizes: '(max-width: 620px) 100vw, 40vw' })}<span>Arms and hands</span></a>
    <a class="flagship-leg" href="/prosthetics/lower-limb/">${pic('leg', prosthetics.lower.alt, { sizes: '(max-width: 620px) 60vw, 26vw' })}<span>Legs and feet</span></a>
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
  </div>
</section>

${faq('faq', 'Questions we hear most', [...faqs[0].items.slice(0, 2), faqs[0].items[4], faqs[4].items[1]], more('/faq/', 'See all questions'))}

<section class="section maker" aria-labelledby="mk-h">
  <div class="wrap split">
    <h2 id="mk-h">For manufacturers</h2>
    <div>
      <p class="section-lead">We’re building a focused medical line: prosthetics first, then assistive, transfer, logistics and rehabilitation robotics. If you want careful representation with South Florida clinics and hospitals, we’d like to talk.</p>
      <div class="actions">${btn(partner, 'Discuss a distribution partnership')}${btn('/manufacturers/', 'How we work with makers', 'secondary')}</div>
    </div>
  </div>
</section>

${samBand(consult())}`,
  });

// ---------------------------------------------------------------- PROSTHETICS
const cols = ['Type', 'What it is', 'What to check'];

function solution(c, { crumbs, section }) {
  const g = c.guide && guideBySlug[c.guide];
  return layout({
    path: c.path,
    section,
    cta: consult(c.key),
    img: c.img,
    title: c.title,
    description: c.description,
    updated: c.models ? checkedOn : site.updated,
    jsonLd: [breadcrumbJsonLd(crumbs), serviceJsonLd(c), ...(c.models ? [modelsJsonLd(c.path, c.models, c.nav)] : []), faqJsonLd(c.faq)],
    body: `
${pageHero({ h1: c.h1, lead: c.lead, img: c.img, alt: c.alt, portrait: c.portrait, crumbs, actions: `${btn(consult(c.key), CONSULT)}${c.models ? btn('#models', models[c.models].items.length === 1 ? 'See the model' : 'Compare models', 'secondary') : btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}` })}
${c.define ? definition(c.define) : ''}
${c.types?.length === 1 ? typeRow(types[c.types[0]], c.typesTitle) : c.types ? typeTiles(c.types, c.typesTitle, 'Each page lists the models, with the figures their makers publish.') : ''}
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
    ${g ? `<p class="next">Next: ${more(guidePath(g.slug), g.h1)}</p>` : ''}
  </div>
</section>

${faq('faq', 'Questions', c.faq)}

${contactBand({ href: consult(c.key) })}`,
  });
}

/** A category with a single product type gets one wide row instead of a lone tile. */
function typeRow(t, title, label = `Compare ${t.nav.toLowerCase()}`) {
  return `<section class="section" aria-labelledby="types-h">
  <div class="wrap type-row">
    ${pic(t.img, t.alt, { sizes: '(max-width: 900px) 100vw, 50vw' })}
    <div><h2 id="types-h">${title}</h2><p class="answer-lead">${t.lead}</p>${btn(t.path, label, 'secondary')}</div>
  </div>
</section>`;
}

// ---------------------------------------------------------------- PRODUCT TYPE PAGES
function typePage(t) {
  const { crumbs: parent, section } = hubs[t.hub];
  const crumbs = [...parent, [t.path, t.nav]];
  const g = t.guide && guideBySlug[t.guide];
  const related = [...t.related.map((k) => tile(types[k], { cls: 'slim', note: '' })), ...(t.relatedPaths || []).map((p) => tile(categories.find((c) => c.path === p), { cls: 'slim', note: '' })), ...(g ? [guideTile(g)] : [])];
  return layout({
    path: t.path,
    section,
    cta: consult(t.category),
    img: t.img,
    title: t.title,
    description: t.description,
    updated: checkedOn,
    jsonLd: [breadcrumbJsonLd(crumbs), modelsJsonLd(t.path, t.models, t.nav), faqJsonLd(t.faq)],
    body: `
${pageHero({ h1: t.h1, lead: t.lead, img: t.img, alt: t.alt, crumbs, actions: `${btn('#models', 'Compare models')}${btn(consult(t.category), CONSULT, 'secondary')}` })}
${definition(t.define)}
${modelSections({ key: t.models, category: t.category, name: t.nav })}
<section class="section tint" aria-labelledby="checks">
  <div class="wrap">
    <h2 id="checks">What to check before ordering</h2>
    ${checks(t.checks)}${t.next ? `\n    <p class="next">Next: ${more(guidePath(t.next), guideBySlug[t.next].h1)}</p>` : ''}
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

const prostheticsHub = () => {
  const crumbs = [['/prosthetics/', 'Prosthetics']];
  const { upper, lower } = prosthetics;
  return layout({
    path: '/prosthetics/',
    cta: consult('prosthetics'),
    img: 'hand',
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
    img: 'delivery',
    title: 'Hospital Transport: Patient Transfer & Robots | Rovkin Robotics',
    description:
      'Two kinds of hospital transport equipment: powered systems that move patients between surfaces, and self-driving robots that carry supplies. Compare both here.',
    jsonLd: [breadcrumbJsonLd(crumbs), faqJsonLd(questions)],
    body: `
${pageHero({
  h1: 'Transport for patients and supplies',
  lead: 'Two different jobs that often land on the same purchasing desk. One moves people across a gap of a few inches. The other moves medication, specimens and linen across the building.',
  img: 'cart',
  alt: 'Illustration of a low white delivery robot carrying a shelf cart stacked with folded white and teal linen',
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
const servicesHub = () => {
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
  actions: `${btn(consult(), CONSULT)}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}
<section class="section" aria-labelledby="browse">
  <div class="wrap">
    <h2 id="browse">Four services</h2>
    <div class="tiles four">
      ${services.map((x) => tile(x, { cls: 'slim' })).join('\n      ')}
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
    img: x.img,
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
    img: 'knee',
    title: 'Buying Guides: Prosthetics & Medical Robotics | Rovkin Robotics',
    description:
      'Plain-language guides for clinics and hospitals: prosthetic knees, myoelectric arms, K-levels, FDA terms, patient transfer equipment and robot pilots.',
    jsonLd: [breadcrumbJsonLd(crumbs)],
    body: `
${pageHero({ h1: 'Buying guides', lead: 'Each guide answers one question in the first paragraph, then shows the detail and the official sources behind it.', crumbs })}
${guides.filter((g) => g.feature).map((g) => typeRow({ path: guidePath(g.slug), img: g.img, alt: g.alt, lead: g.description, nav: g.nav }, g.h1, 'Read the guide')).join('')}
<section class="section" aria-labelledby="all">
  <div class="wrap"><h2 id="all">Pick a question</h2><div class="tiles">
      ${guides.filter((g) => !g.feature).map(guideTile).join('\n      ')}
  </div></div>
</section>
<section class="section tint" aria-labelledby="also"><div class="wrap split"><h2 id="also">Also useful</h2>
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
    img: g.img,
    title: g.title,
    description: g.description,
    updated: g.updated,
    type: 'article',
    jsonLd: [breadcrumbJsonLd(crumbs), articleJsonLd({ path, h1: g.h1, description: g.description, updated: g.updated, image: imageUrl(g.img) }), faqJsonLd(g.faq)],
    body: `
<article>
${pageHero({ h1: g.h1, lead: g.answer, img: g.img, alt: g.alt, portrait: g.img === 'leg', crumbs, byline: `By ${site.name}. Facts checked <time datetime="${g.updated}">${longDate(g.updated)}</time>.` })}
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
${linked.length ? `<section class="section" aria-labelledby="related"><div class="wrap"><h2 id="related">Look at the products</h2><div class="tiles${linked.length === 2 ? ' pairs' : ''}">${linked.map((c) => tile(c, { cls: 'slim', note: '' })).join('')}</div></div></section>` : ''}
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
      'For makers of prosthetics and medical robotics: how Rovkin Robotics represents products to clinics and hospitals in South Florida, and what we need to begin.',
    jsonLd: [breadcrumbJsonLd(crumbs)],
    body: `
${pageHero({
  h1: 'Your devices, presented the way you’d present them',
  lead: 'Rovkin is building a focused medical line, starting with limb prosthetics. We’re looking for manufacturers who want accurate, careful representation in South Florida.',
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
    <p class="fine">Listed for reference. A listing isn’t a partnership, and names belong to their owners.</p>
  </div>
</section>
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
        <li>Send approved product photos with written permission, and we’ll add them with your credit line</li>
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
      e.products.push(`<a href="${pageFor(key).path}#${m.id}">${esc(m.name)}</a>`);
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
<section class="guide-note" aria-label="About this directory"><div class="wrap"><p><strong>This is a reference, not a supplier list.</strong> Rovkin claims no affiliation with a company unless its entry is marked “Partner”. Entries were checked on or after ${longDate(checkedOn)}. Confirm current models, availability and regulatory status before you buy.</p></div></section>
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
      ${samPortrait()}
      <h2 id="direct-h">${site.contactName}</h2>
      <p class="sam-role">${esc(site.sam.role)}</p>
      ${samBio()}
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
  page('/transport/', transport, '0.8'),
  page('/medical-robotics/', roboticsHub, '0.8'),
  ...categories.map((c) => page(c.path, () => solution(c, solutionCrumbs(c)), '0.8')),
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
