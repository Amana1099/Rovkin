import { site, tel, mailto } from './site.mjs';
import { layout, pageHero, btn, faq, contactBand, illos, inquiryUrl, eyebrow, inquiryForm, esc } from './partials.mjs';

const salesLink = (task) => inquiryUrl({ path: 'sales', task });

// ---------------------------------------------------------------- HOME
const tasks = [
  {
    key: 'sort',
    title: 'Sort and organize',
    body: 'A small team packs orders while a robot sorts packages, organizes bins or carries boxes from packing stations to dispatch. Tell us what you handle and how many pieces a shift.',
  },
  {
    key: 'production',
    title: 'Support production',
    body: 'Machine tending means a robot loads parts into a machine and unloads the finished pieces, so people are freed from repetitive loading. We can discuss robotic arms, collaborative robots that work near people, and larger industrial robots for palletizing.',
  },
  {
    key: 'move',
    title: 'Move materials',
    body: 'Autonomous mobile robots (AMRs) and automated guided vehicles (AGVs) can carry totes or pallets between receiving, production and shipping. We’ll ask about load weight, travel distance and aisle width.',
  },
  {
    key: 'inspect',
    title: 'Inspect a facility',
    body: 'Four-legged robots, often called robotic dogs, can walk a set inspection route and gather images of equipment along the way, so your team can review readings without walking every round.',
  },
];

const home = () =>
  layout({
    path: '/',
    title: 'Rovkin Robotics | Robot Sales, Service & Maintenance, US & Canada',
    description:
      'Based in West Palm Beach, Rovkin Robotics helps businesses across the US and Canada find the right robot for the job and keep it running with repairs and maintenance planning.',
    body: `
<section class="hero on-dark" aria-labelledby="hero-h">
  <picture class="hero-media">
    <source type="image/webp" srcset="/assets/img/hero-900.webp 900w, /assets/img/hero-1672.webp 1672w" sizes="100vw">
    <img src="/assets/img/hero-1672.jpg" srcset="/assets/img/hero-900.jpg 900w, /assets/img/hero-1672.jpg 1672w" sizes="100vw" width="1672" height="941" alt="Illustrative image of a robotic arm with a two-finger gripper in a workshop" fetchpriority="high">
  </picture>
  <div class="wrap hero-copy">
    ${eyebrow('West Palm Beach, Florida · Serving the US & Canada')}
    <h1 id="hero-h">Find the right robot.<br>Keep it running.</h1>
    <p class="lead">From sorting packages to moving pallets between production lines, tell us what your team needs to get done.</p>
    <div class="actions">
      ${btn('/robot-sales/', 'Find a robot for my business')}
      ${btn('/service-repairs/', 'Get service for my robot', 'secondary')}
    </div>
  </div>
  <p class="hero-note">Illustrative image</p>
</section>

<section class="section" aria-labelledby="tasks-h">
  <div class="wrap">
    ${eyebrow('Start with the work')}
    <h2 id="tasks-h">What does your team need help with?</h2>
    <p class="section-lead">Pick the closest example. We’ll start the conversation from the task, not a catalog.</p>
    <div class="task-grid">
      ${tasks
        .map(
          (t, i) => `<article class="task-card">
        ${illos[t.key]}
        <div class="task-body">
          <p class="num">0${i + 1}</p>
          <h3>${t.title}</h3>
          <p>${t.body}</p>
          <a class="arrow-link" href="${salesLink(t.key)}">Start an inquiry<span class="visually-hidden">: ${t.title}</span> <span aria-hidden="true">→</span></a>
        </div>
      </article>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>

<section class="section mist" aria-labelledby="paths-h">
  <div class="wrap">
    ${eyebrow('Two ways we help')}
    <h2 id="paths-h">Buying a robot, or keeping one running?</h2>
    <div class="path-grid">
      <article class="path-card">
        <p class="num">01 / Sales</p>
        <h3>Find a robot for your business</h3>
        <p>We compare options by task, site constraints, budget and the full cost of ownership, so you can decide with the numbers in front of you.</p>
        <a class="arrow-link" href="/robot-sales/">How robot sales work <span aria-hidden="true">→</span></a>
      </article>
      <article class="path-card">
        <p class="num">02 / Service</p>
        <h3>Get a repair</h3>
        <p>Send the make, model and what’s going wrong. We’ll confirm whether we can support that equipment before anything is scheduled.</p>
        <a class="arrow-link" href="/service-repairs/">Service &amp; repairs <span aria-hidden="true">→</span></a>
      </article>
      <article class="path-card">
        <p class="num">03 / Maintenance</p>
        <h3>Plan upkeep</h3>
        <p>Tell us how hard your robots work and how many you run. We’ll review usage and manufacturer guidance to plan inspections and parts.</p>
        <a class="arrow-link" href="/maintenance/">Maintenance planning <span aria-hidden="true">→</span></a>
      </article>
    </div>
  </div>
</section>

${faq('home-faq', 'Before you contact us', [
  [
    'What if I’m not sure which type of robot I need?',
    `<p>Describe one job you want to automate, how often it happens and what makes it hard today. A pallet route with tight turns needs a different evaluation from a repetitive pick-and-place task, and that’s where we start. <a href="${salesLink('other')}">Describe your task</a>.</p>`,
  ],
  [
    'Can I get service for a robot I bought somewhere else?',
    `<p>You can ask. Share the make, model, city and warranty status, and we’ll tell you whether we can support it before any work is scheduled. <a href="/service-repairs/">See service &amp; repairs</a>.</p>`,
  ],
  [
    'What goes into a quote?',
    `<p>Ask for equipment, accessories, shipping, setup, software subscriptions and maintenance to be shown separately, so you can compare the full cost of each option. <a href="/robot-sales/#cost">More on cost of ownership</a>.</p>`,
  ],
  [
    'Do you work outside Florida?',
    '<p>Yes. We’re based in West Palm Beach and work with businesses across the United States and Canada. We can travel to your site. Tell us where it is and we’ll confirm the details for your job.</p>',
  ],
  [
    'Do you help homeowners?',
    `<p>Our work is mainly with businesses. If you have a task at home or a robot you already own, describe it using the <a href="/contact/#inquiry">same contact form</a> and we’ll let you know whether we can help.</p>`,
  ],
])}

${contactBand()}`,
  });

// ---------------------------------------------------------------- ROBOT SALES
const categories = [
  ['Collaborative robots (cobots)', 'Robotic arms designed to work near people, often used for machine tending, packing and light assembly.', 'production'],
  ['Industrial robotic arms', 'Larger, faster arms for heavier payloads, including palletizing at the end of a line. These usually work inside guarded cells.', 'production'],
  ['Autonomous mobile robots and AGVs', 'Vehicles that carry totes, carts or pallets between areas. AMRs plan their own path; AGVs follow fixed routes.', 'move'],
  ['Four-legged inspection robots', 'Robotic dogs that walk a set route and gather images or readings of equipment along the way.', 'inspect'],
  ['Humanoid robots', 'For teams evaluating repetitive handling tasks in workspaces designed for people. This is an early category, so we treat it as an evaluation, not a sure fit.', 'humanoid'],
];

const sales = () =>
  layout({
    path: '/robot-sales/',
    title: 'Robot Sales for Businesses | Rovkin Robotics',
    description:
      'Choose a robot by task, site constraints, budget and cost of ownership. Rovkin Robotics helps manufacturers, warehouses and service teams compare options.',
    body: `
${pageHero({
  kicker: 'Robot sales',
  h1: 'Start with the task, not the catalog.',
  lead: 'Tell us what needs to get done, where it happens and what you can spend. We’ll help you compare robot types and suppliers with the full cost in view before you order.',
  actions: `${btn(inquiryUrl({ path: 'sales' }), 'Find a robot for my business')}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}

<section class="section" aria-labelledby="by-task">
  <div class="wrap">
    ${eyebrow('Step 1')}
    <h2 id="by-task">Pick the job first</h2>
    <ul class="task-links">
      ${tasks.map((t) => `<li><a href="${salesLink(t.key)}"><strong>${t.title}</strong><span>${esc(t.body.split('. ')[0])}.</span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>

<section class="section mist" aria-labelledby="types">
  <div class="wrap">
    ${eyebrow('Step 2')}
    <h2 id="types">Explore robot types</h2>
    <p class="section-lead">These are examples to discuss, not a stock list. Availability, brands and support are confirmed for each inquiry.</p>
    <div class="cat-grid">
      ${categories
        .map(
          ([name, text, task]) => `<article class="cat-card"><h3>${name}</h3><p>${text}</p><a class="arrow-link" href="${salesLink(task)}">Ask about this <span class="visually-hidden">(${esc(name)})</span><span aria-hidden="true"> →</span></a></article>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="select">
  <div class="wrap">
    ${eyebrow('Step 3')}
    <h2 id="select">How we narrow the options</h2>
    <div class="criteria">
      <div><h3>Task</h3><p>What moves, how heavy it is, how often it happens and how precise it needs to be. The task decides the robot type before any brand does.</p></div>
      <div><h3>Site constraints</h3><p>Aisle widths, floor condition, ramps and doors, power, network coverage, and where people work alongside the robot. These can rule options in or out.</p></div>
      <div><h3>Budget</h3><p>A rough range helps us skip options that don’t fit. Purchase price is only part of it, so we look at what you’d spend over time too.</p></div>
      <div id="cost"><h3>Cost of ownership</h3><p>Ask for equipment, accessories, shipping, setup, integration, software subscriptions, training, spare parts and maintenance as separate lines, so options can be compared fairly.</p></div>
    </div>
    <p class="fine">No robot is right for every site. We’ll be clear about what still needs to be checked, such as a site visit or a manufacturer assessment, before you commit.</p>
  </div>
</section>

<section class="section" aria-labelledby="prosthetics">
  <div class="wrap">
    <div class="aside-box">
      ${eyebrow('Separate inquiry · Clinics')}
      <h2 id="prosthetics" class="h3">Robotic prosthetics</h2>
      <p>For clinics and rehabilitation practices exploring robotic prosthetic devices. This is handled separately from industrial equipment. We can discuss product categories and sourcing questions only. We don’t give medical advice or make claims about patient outcomes, so please don’t send patient information.</p>
      <a class="arrow-link" href="${salesLink('prosthetics')}">Send a clinic inquiry <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>

${faq('sales-faq', 'Robot sales questions', [
  ['Do you have robots in stock?', '<p>We don’t list stock on this site. Tell us the task and we’ll check what’s available from suppliers for your timeline.</p>'],
  ['Which brands can you sell?', '<p>That depends on the robot type and the manufacturer. We confirm whether we can supply a specific make or model for each inquiry rather than listing brands here.</p>'],
  ['Will a robot work at my site?', '<p>We can’t promise that from a form. We’ll help you work through the task and site constraints, and tell you what still needs checking before you buy.</p>'],
  ['What happens after I buy?', `<p>Plan for upkeep from the start. See <a href="/maintenance/">maintenance planning</a> and <a href="/service-repairs/">service &amp; repairs</a>.</p>`],
])}

${contactBand('Tell us the task, your city and roughly when you’d like a robot working.')}`,
  });

// ---------------------------------------------------------------- SERVICE & REPAIRS
const service = () =>
  layout({
    path: '/service-repairs/',
    title: 'Robot Service & Repairs | Rovkin Robotics',
    description:
      'Need help with a robot your business already owns? Send the make, model and issue, and Rovkin Robotics will confirm whether we can support it.',
    body: `
${pageHero({
  kicker: 'Service & repairs',
  h1: 'Help with a robot you already own.',
  lead: 'Send the make, model and what’s going wrong. We’ll check service options and parts availability, and confirm whether we can support that equipment before anything is scheduled.',
  actions: `${btn(inquiryUrl({ path: 'service', need: 'repair' }), 'Get service for my robot')}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}

<section class="section" aria-labelledby="send">
  <div class="wrap two-col">
    <div>
      ${eyebrow('What to send')}
      <h2 id="send">The details that speed things up</h2>
    </div>
    <ul class="check-list">
      <li><strong>Make and model.</strong> Serial number too, if it’s easy to find.</li>
      <li><strong>The issue.</strong> What it does, when it started and any error codes on screen.</li>
      <li><strong>How it’s used.</strong> The task it runs and how many hours a day.</li>
      <li><strong>Your city and state or province.</strong> So we can plan where the work would happen.</li>
      <li><strong>Warranty status.</strong> Warranty work may need to go through the manufacturer or its authorized provider.</li>
    </ul>
  </div>
</section>

<section class="section mist" aria-labelledby="next">
  <div class="wrap">
    ${eyebrow('What happens next')}
    <h2 id="next">From message to plan</h2>
    <ol class="steps">
      <li><h3>You describe it</h3><p>Use the form or call. Photos or a short video help, and we may ask for them by email.</p></li>
      <li><h3>We check support</h3><p>We confirm whether we can work on that make and model, and whether parts are available.</p></li>
      <li><h3>You get options</h3><p>We explain what we found, whether the work can be done at your site, and what it would cost before anything is booked.</p></li>
    </ol>
  </div>
</section>

${faq('service-faq', 'Service questions', [
  ['Can you fix any robot?', '<p>No one can honestly promise that. Support depends on the make, model, parts and manufacturer policies, so we confirm it for each request.</p>'],
  ['Is this an emergency line?', `<p>No. For anything unsafe, stop the robot using its emergency stop and follow your site’s safety procedures. Then call <a href="${tel}">${site.phoneDisplay}</a> to talk about next steps.</p>`],
  ['Can I bring the robot to you?', '<p>Please contact us before bringing anything to the office. We’ll talk through where the work should happen.</p>'],
  ['Do you offer ongoing maintenance?', `<p>We help plan it. See <a href="/maintenance/">maintenance planning</a>.</p>`],
])}

${contactBand('Include the make, model, your city and a short description of the issue.')}`,
  });

// ---------------------------------------------------------------- MAINTENANCE
const maintenance = () =>
  layout({
    path: '/maintenance/',
    title: 'Robot Maintenance Planning | Rovkin Robotics',
    description:
      'Plan inspections and parts replacement around how your robots actually run. Tell Rovkin Robotics your usage and fleet size to start.',
    body: `
${pageHero({
  kicker: 'Maintenance',
  h1: 'Plan upkeep around how your robots really run.',
  lead: 'Tell us how often your equipment runs and how many units you have. We’ll review usage and manufacturer guidance to help plan inspections and parts replacement.',
  actions: `${btn(inquiryUrl({ path: 'service', need: 'maintenance' }), 'Plan maintenance')}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
})}

<section class="section" aria-labelledby="review">
  <div class="wrap">
    ${eyebrow('What we look at')}
    <h2 id="review">Inputs to a maintenance plan</h2>
    <div class="criteria">
      <div><h3>Usage</h3><p>Hours per day, shifts per week and the duty the robot performs. Heavier use usually means shorter intervals.</p></div>
      <div><h3>Fleet size and mix</h3><p>How many robots you run, of which makes and models, and which ones your operation can’t do without.</p></div>
      <div><h3>Manufacturer guidance</h3><p>Recommended inspection intervals, lubrication, wear parts and software updates for each model.</p></div>
      <div><h3>Your environment</h3><p>Dust, heat, humidity, wash-downs and floor condition can all change what needs checking and how often.</p></div>
    </div>
  </div>
</section>

<section class="section mist" aria-labelledby="out">
  <div class="wrap two-col">
    <div>
      ${eyebrow('What you get')}
      <h2 id="out">A plan you can budget for</h2>
    </div>
    <ul class="check-list">
      <li>An inspection schedule matched to usage, not just the calendar.</li>
      <li>A list of wear parts worth keeping on hand, based on manufacturer guidance.</li>
      <li>Clear pricing for any work we can perform, quoted before it’s booked.</li>
      <li>Notes on anything that needs the manufacturer or an authorized provider.</li>
    </ul>
  </div>
</section>

${faq('maint-faq', 'Maintenance questions', [
  ['Do I need a plan for just one robot?', '<p>Even one robot benefits from a schedule, especially if a stoppage halts a line. The plan scales to what you run.</p>'],
  ['Will maintenance affect my warranty?', '<p>It can. Check your warranty terms, and tell us about them. Some work may need to be done by the manufacturer or its authorized provider.</p>'],
  ['What if something breaks between inspections?', `<p>Send a <a href="/service-repairs/">service request</a> with the make, model and issue.</p>`],
])}

${contactBand('Include your typical usage, fleet size and your city.')}`,
  });

// ---------------------------------------------------------------- CONTACT
const contact = () =>
  layout({
    path: '/contact/',
    title: 'Contact Rovkin Robotics | Talk to Sam',
    description: `Ask about buying a robot or getting service for one you own. Call ${site.phoneDisplay}, email ${site.email} or send an inquiry.`,
    body: `
${pageHero({
  kicker: 'Contact',
  h1: `Talk to ${site.contactName}.`,
  lead: 'Tell us whether you’re looking for a robot or need help with one you own. Include your city and the task or model.',
})}

<section class="section" aria-labelledby="inquiry-h">
  <div class="wrap contact-grid">
    <div id="inquiry">
      <h2 id="inquiry-h" class="h3">Send an inquiry</h2>
      <p class="config-note" data-config-note hidden></p>
      ${inquiryForm()}
    </div>
    <aside class="contact-aside" aria-labelledby="direct-h">
      <h2 id="direct-h" class="h3">Prefer to reach us directly?</h2>
      <p>We reply to every inquiry within one business day.</p>
      <p class="label">Phone</p>
      <p><a class="big-link" href="${tel}">${site.phoneDisplay}</a></p>
      <p class="label">Email</p>
      <p><a class="big-link" href="${mailto('Inquiry')}">${site.email}</a></p>
      <p class="label">Hours</p>
      <p>${site.hours}</p>
      <p class="label">Office</p>
      <address>${esc(site.address.street)}<br>${site.address.city}, ${site.address.region} ${site.address.postal}</address>
      <p class="muted">Please call or email before visiting.</p>
    </aside>
  </div>
</section>

${faq('contact-faq', 'About your inquiry', [
  ['What happens after I send this?', `<p>${site.contactName} reads it and replies within one business day by email or phone, whichever you gave us.</p>`],
  ['Can I send photos or documents?', '<p>The form takes text only. If photos would help, we’ll ask you to email them after we reply.</p>'],
])}`,
  });

// ---------------------------------------------------------------- PRIVACY
const privacy = () =>
  layout({
    path: '/privacy/',
    title: 'Privacy Notice | Rovkin Robotics',
    description: 'How Rovkin Robotics handles information you send through this website.',
    body: `
${pageHero({ kicker: 'Privacy', h1: 'Privacy notice', lead: 'Plain-language details on what this website collects and what happens to it.' })}
<section class="section prose" aria-label="Privacy notice">
  <div class="wrap narrow">
    <p class="muted">Last updated: <span data-updated>BUILD_DATE</span></p>
    <h2 class="h3">What we collect</h2>
    <p>Only what you type into the inquiry form: your name, email and/or phone, city, the details you choose to add about your task or robot, and your message. Optional fields are optional.</p>
    <h2 class="h3">How it’s sent</h2>
    <p>When you submit the form, it goes to a small program on our web host, Netlify, which checks it and sends it as an email to ${site.email} through our email delivery provider. The website does not save your inquiry in a database.</p>
    <p>If online sending isn’t available, the site offers to open your own email app or phone instead. In that case your message goes through your own email or phone provider.</p>
    <h2 class="h3">How we use it</h2>
    <p>To reply to your inquiry and follow up on it. We don’t sell it, and we don’t add you to marketing lists.</p>
    <h2 class="h3">Technical data</h2>
    <p>Like most web hosts, Netlify processes your IP address to deliver pages, protect against abuse and limit repeated form submissions. Our form code doesn’t keep your IP address.</p>
    <h2 class="h3">Cookies and tracking</h2>
    <p>This site doesn’t use cookies, analytics or advertising trackers, and it doesn’t load fonts or scripts from other companies.</p>
    <h2 class="h3">How long we keep it</h2>
    <p>Inquiry emails stay in our business email for as long as we need them to respond and keep normal business records. Ask us and we’ll delete yours where we’re able to.</p>
    <h2 class="h3">Questions or requests</h2>
    <p>Email <a href="${mailto('Privacy request')}">${site.email}</a> or call <a href="${tel}">${site.phoneDisplay}</a>.</p>
  </div>
</section>`,
  });

// ---------------------------------------------------------------- 404
const notFound = () =>
  layout({
    path: '/404.html',
    title: 'Page not found | Rovkin Robotics',
    description: 'This page doesn’t exist.',
    body: `${pageHero({
      kicker: '404',
      h1: 'That page isn’t here.',
      lead: 'Try one of these instead.',
      actions: `${btn('/', 'Home')}${btn('/contact/', 'Contact', 'secondary')}`,
    })}`,
  }).replace(/<link rel="canonical"[^>]*>\n/, '<meta name="robots" content="noindex">\n');

const noindex = (html) => html.replace(/<link rel="canonical"[^>]*>\n/, '<meta name="robots" content="noindex">\n');

const sent = () =>
  noindex(
    layout({
      path: '/contact/sent/',
      title: 'Inquiry sent | Rovkin Robotics',
      description: 'Your inquiry was sent.',
      body: pageHero({
        kicker: 'Inquiry sent',
        h1: 'Thanks. Your inquiry was sent.',
        lead: `${site.contactName} will reply within one business day using the contact details you gave. If it’s urgent, call <a href="${tel}">${site.phoneDisplay}</a>.`,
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
        kicker: 'Not sent',
        h1: 'Your inquiry was not sent.',
        lead: `Either a required field was missing (name, an email or phone, city and a short description), online sending isn’t available right now, or too many messages came from your connection. Please reach ${site.contactName} directly.`,
        actions: `${btn(mailto('Inquiry'), `Email ${site.email}`)}${btn(tel, `Call ${site.phoneDisplay}`, 'secondary')}`,
      }),
    })
  );

export const pages = [
  { out: 'contact/sent/index.html', path: null, render: sent },
  { out: 'contact/not-sent/index.html', path: null, render: notSent },
  { out: 'index.html', path: '/', render: home, priority: '1.0' },
  { out: 'robot-sales/index.html', path: '/robot-sales/', render: sales, priority: '0.9' },
  { out: 'service-repairs/index.html', path: '/service-repairs/', render: service, priority: '0.9' },
  { out: 'maintenance/index.html', path: '/maintenance/', render: maintenance, priority: '0.8' },
  { out: 'contact/index.html', path: '/contact/', render: contact, priority: '0.8' },
  { out: 'privacy/index.html', path: '/privacy/', render: privacy, priority: '0.3' },
  { out: '404.html', path: null, render: notFound },
];
