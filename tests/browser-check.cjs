// Browser QA: node tests/browser-check.cjs  (needs `npm start` running on :8888 and Playwright installed)
// BASE=https://… runs the same checks against a deployed site. It never sends a real inquiry.
const { chromium } = require('playwright');
const { mkdirSync } = require('node:fs');
const BASE = process.env.BASE || 'http://localhost:8888';
const origin = 'https://rovkinrobotics.com'; // the official address, on every build
const indexNowKey = require('node:fs').readFileSync(require('node:path').join(__dirname, '../src/site.mjs'), 'utf8').match(/indexNowKey: '(\w+)'/)[1];
let pages = []; // read from the sitemap, plus the four pages that are not in it
const widths = [375, 768, 1440];
const out = 'test-output';
mkdirSync(out, { recursive: true });
const problems = [];
const fail = (m) => problems.push(m);
const api = '**/api/inquiry';
// Netlify adds its own review toolbar to deploy previews, and the site's security policy blocks it. That isn't a site fault.
const toolbar = (text) => /\/\/deploy-preview-\d+--/.test(BASE) && /app\.netlify\.com|Applying inline style/.test(text);

(async () => {
  const browser = await chromium.launch();
  {
    const p = await browser.newPage(); await p.goto(BASE + '/');
    const locs = await p.evaluate(() => fetch('/sitemap.xml').then((r) => r.text()).then((x) => [...x.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])));
    for (const u of locs) if (new URL(u).origin !== origin) fail(`Sitemap address is not on the official domain: ${u}`);
    const robots = await p.evaluate(() => fetch('/robots.txt').then((r) => r.text()));
    if (!robots.includes(`Sitemap: ${origin}/sitemap.xml`)) fail('robots.txt points to the wrong sitemap');
    pages = [...locs.map((u) => new URL(u).pathname), '/contact/sent/', '/contact/not-sent/', '/contact/not-confirmed/', '/404.html'];
    for (const f of ['/robots.txt', '/llms.txt', `/${indexNowKey}.txt`]) if ((await p.evaluate((u) => fetch(u).then((r) => r.status), f)) !== 200) fail(`Missing ${f}`);
    await p.close();
  }
  const open = async (opts = {}) => (await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts })).newPage();

  // 1. Layout at each width: no sideways scroll, no script errors, no broken or stretched images, no third-party requests
  const layout = async (w) => {
    const p = await open({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    p.on('pageerror', (e) => fail(`JS error @${w} on ${p.url()}: ${e.message}`));
    p.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text()) && !toolbar(m.text())) fail(`Console error @${w} on ${p.url()}: ${m.text()}`); });
    p.on('request', (r) => { if (!r.url().startsWith(BASE) && !r.url().startsWith('data:')) fail(`Third-party request on ${p.url()}: ${r.url()}`); });
    for (const path of pages) {
      await p.goto(BASE + path, { waitUntil: 'load' });
      const sw = await p.evaluate(() => document.documentElement.scrollWidth);
      if (sw > w) fail(`Sideways scroll ${path} @${w}: ${sw}px`);
      const imgs = await p.evaluate(async () => {
        const list = [...document.images]; list.forEach((i) => { i.loading = 'eager'; });
        await Promise.all(list.map((i) => i.decode().catch(() => {})));
        return list.filter((i) => !i.naturalWidth || !i.hasAttribute('alt')).map((i) => i.currentSrc || i.src);
      });
      if (imgs.length) fail(`Broken image or missing alt on ${path} @${w}: ${imgs.join(', ')}`);
      await p.screenshot({ path: `${out}/${path.replace(/\.html$/, '').replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'home'}-${w}.png`, fullPage: true });
    }
  };

  // 2. Links, contact details and metadata
  const links = async () => {
    const p = await open();
    const seen = new Set(), external = new Set(), anchors = new Map(), pics = new Set();
    for (const path of pages) {
      await p.goto(BASE + path);
      for (const h of await p.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')))) {
        if (h.startsWith('tel:+15617048210') || h.startsWith('mailto:sam@rovkinrobotics.com')) continue;
        if (/^(tel|mailto|http):/.test(h)) { fail(`Unexpected link ${h} on ${path}`); continue; }
        if (h.startsWith('https:')) { external.add(h); continue; }
        const u = new URL(h, BASE + path);
        seen.add(u.pathname);
        if (u.hash) anchors.set(u.pathname + u.hash, path);
      }
      if (!(await p.$('a[href^="tel:"]')) || !(await p.$('a[href^="mailto:"]'))) fail(`Missing phone or email link on ${path}`);
      const m = await p.evaluate(() => ({
        h1: document.querySelectorAll('h1').length, d: document.querySelector('meta[name=description]')?.content,
        index: !document.querySelector('meta[name=robots]'), c: document.querySelector('link[rel=canonical]')?.href,
        ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent)['@type']),
        og: document.querySelector('meta[property="og:url"]')?.content, pic: document.querySelector('meta[property="og:image"]')?.content,
        old: (document.documentElement.outerHTML.match(/https?:\/\/[\w.-]*(?:rovkin-robotics\.netlify\.app|www\.rovkinrobotics\.com)|http:\/\/rovkinrobotics\.com/) || [])[0],
        mixed: document.querySelector('[src^="http:"], link[href^="http:"], form[action^="http:"]')?.outerHTML,
      }));
      if (m.h1 !== 1) fail(`${path} has ${m.h1} h1`);
      if (!m.d) fail(`${path} has no description`);
      if (m.index && m.c !== origin + path) fail(`${path} canonical is ${m.c}`);
      if (m.index && m.og !== origin + path) fail(`${path} og:url is ${m.og}`);
      if (m.old) fail(`${path} still mentions ${m.old}`);
      if (m.mixed) fail(`${path} loads something without HTTPS: ${m.mixed.slice(0, 120)}`);
      if (!m.pic?.startsWith(origin + '/')) fail(`${path} social image is ${m.pic}`); else pics.add(new URL(m.pic).pathname);
      if (!m.ld.includes('Organization')) fail(`${path} has no Organization data`);
    }
    for (const x of pics) { const r = await p.evaluate((u) => fetch(u).then((q) => `${q.status} ${q.headers.get('content-type')}`), x); if (!/^200 image\//.test(r)) fail(`Social image ${x}: ${r}`); }
    for (const path of seen) { const code = await p.evaluate((u) => fetch(u).then((r) => r.status), path); if (code !== 200) fail(`Broken link ${path}: ${code}`); }
    for (const [a, from] of anchors) { const [path, id] = a.split('#'); await p.goto(BASE + path); if (!(await p.$(`[id="${id}"]`))) fail(`Missing anchor ${a} linked from ${from}`); }
    console.log(`Links: ${seen.size} internal pages and ${anchors.size} anchors resolve; ${external.size} external links listed`);
  };

  // 3. Keyboard: skip link first, visible focus, mobile menu
  const keyboard = async () => {
    const p = await open(); await p.goto(BASE + '/');
    const order = [];
    for (let i = 0; i < 20; i++) {
      await p.keyboard.press('Tab');
      order.push(await p.evaluate(() => { const a = document.activeElement; return `${(a.textContent || a.querySelector('img')?.alt || '').trim().slice(0, 30)}${getComputedStyle(a).outlineStyle === 'none' ? ' [NO OUTLINE]' : ''}`; }));
    }
    if (!order[0].startsWith('Skip')) fail('Skip link is not the first tab stop');
    if (order.some((o) => o.includes('NO OUTLINE'))) fail(`Focus outline missing: ${order.join(' | ')}`);
    const m = await open({ viewport: { width: 375, height: 800 } }); await m.goto(BASE + '/');
    const link = '#site-nav a[href="/contact/"]';
    const before = await m.isVisible(link);
    await m.focus('.menu-btn'); await m.keyboard.press('Enter');
    const after = await m.isVisible(link);
    await m.screenshot({ path: `${out}/menu-open-375.png` });
    const at = () => m.evaluate(() => { const a = document.activeElement; return a.className || a.tagName; });
    if ((await at()) !== 'menu-close') fail('Opening the drawer does not move the focus to its Close button');
    for (let i = 0; i < 25; i++) { await m.keyboard.press('Tab'); if (await m.evaluate(() => document.activeElement !== document.body && !document.activeElement.closest('#site-nav'))) fail('Tab leaves the open drawer'); }
    if (!(await m.evaluate(() => getComputedStyle(document.documentElement).overflowY === 'hidden'))) fail('The page behind the drawer still scrolls');
    await m.keyboard.press('Escape'); await m.waitForTimeout(400);
    const closed = !(await m.isVisible(link));
    if (before || !after || !closed) fail('Mobile menu keyboard behaviour wrong');
    if ((await at()) !== 'menu-btn' || (await m.evaluate(() => document.querySelector('main').inert))) fail('Closing the drawer does not give the page and the focus back');
    // Header: slimmer after scrolling, and section links stop below it
    for (const [w, h, big, small] of [[1440, 900, 79, 64], [390, 844, 68, 60]]) {
      const s = await open({ viewport: { width: w, height: h }, reducedMotion: 'reduce' }); await s.goto(BASE + '/prosthetics/bionic-hands/');
      const bar = () => s.evaluate(() => { const r = document.querySelector('.header-bar').getBoundingClientRect(); return [r.top, Math.round(r.height)].join(); });
      if ((await bar()) !== `0,${big}`) fail(`Header @${w} starts at ${await bar()}`);
      await s.evaluate(() => scrollTo(0, 1500)); await s.waitForTimeout(150);
      if ((await bar()) !== `0,${small}`) fail(`Header @${w} is ${await bar()} after scrolling`);
      for (const a of ['/contact/?path=facility&category=upper-limb&model=X#inquiry', '/prosthetics/bionic-hands/#hero-arm', '/prosthetics/elbows-and-arms/#espire']) {
        await s.goto(BASE + a); await s.waitForTimeout(250);
        const top = await s.evaluate(() => document.querySelector(location.hash).getBoundingClientRect().top);
        if (top < small || top > h / 2) fail(`${a} @${w} stops at ${top}, behind the header or too low`);
      }
    }
    console.log('Keyboard: skip link first, 20 tab stops with visible focus, drawer keeps the focus and gives it back, section links stop below the header');
  };

  // 3b. Mega menu: hover, arrow button, Escape, one open at a time, phone accordion
  const mega = async () => {
    const p = await open(); await p.goto(BASE + '/');
    const panel = (n) => p.isVisible(`.has-mega >> nth=${n} >> .mega`);
    const count = await p.locator('.has-mega').count();
    for (let n = 0; n < count; n++) {
      const b = p.locator('.mega-btn').nth(n);
      await b.focus(); await p.keyboard.press('Enter');
      if (!(await panel(n)) || (await b.getAttribute('aria-expanded')) !== 'true') fail(`Menu ${n} does not open by keyboard`);
      if (n && (await panel(n - 1))) fail(`Menu ${n - 1} stays open behind menu ${n}`);
      const box = await p.locator('.has-mega').nth(n).locator('.mega').boundingBox();
      if (box.x < 0 || box.x + box.width > 1440 || box.y + box.height > 900) fail(`Menu ${n} runs off a 1440x900 screen`);
    }
    await p.keyboard.press('Tab');
    if (!(await panel(count - 1))) fail('Menu closes when the focus moves into it');
    await p.keyboard.press('Escape');
    if ((await panel(count - 1)) || !(await p.evaluate(() => document.activeElement.classList.contains('mega-btn')))) fail('Escape does not close the menu and return focus');
    await p.hover('.has-mega >> nth=0'); await p.waitForTimeout(350);
    if (!(await panel(0))) fail('Menu does not open on hover');
    await p.mouse.move(700, 880); await p.waitForTimeout(450);
    if (await panel(0)) fail('Menu does not close when the mouse leaves');
    const m = await open({ viewport: { width: 375, height: 800 }, hasTouch: true, isMobile: true }); await m.goto(BASE + '/');
    await m.tap('.menu-btn'); await m.tap('.mega-btn >> nth=0');
    await m.waitForTimeout(350);
    if (!(await m.isVisible('.mega a[href="/prosthetics/bionic-hands/"]'))) fail('Phone menu section does not open');
    await m.tap('.mega a[href="/prosthetics/bionic-hands/"]'); await m.waitForURL('**/prosthetics/bionic-hands/');
    console.log(`Menus: ${count} panels open by mouse, keyboard and touch, and close with Escape`);
  };

  // 3c. Home page: buttons above the fold, moving band, phone bar, gentle rise, and what happens with less motion or no JavaScript
  const motion = async () => {
    const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
    const p = await open(); await p.goto(BASE + '/');
    const band = (q) => q.evaluate(() => ({ moves: document.querySelector('.marquee').classList.contains('moves'), x: document.querySelector('.marquee-track').getBoundingClientRect().x, names: document.querySelectorAll('.marquee-run:not([aria-hidden]) li').length, scrolls: getComputedStyle(document.querySelector('.marquee')).overflowX }));
    const a = await band(p); await p.waitForTimeout(500); const b = await band(p);
    if (!a.moves || b.x >= a.x || a.names !== 12) fail(`Maker band: ${JSON.stringify([a, b])}`);
    await p.click('.marquee-toggle'); await p.mouse.move(10, 10); const c = await band(p); await p.waitForTimeout(400); const d = await band(p);
    if (c.x !== d.x || !/^Play/.test(await p.textContent('.marquee-toggle'))) fail('Pause does not stop the maker band');
    // The film: starts muted, can be paused, starts again after the browser stops it, and loops
    const film = (q) => q.evaluate(() => { const v = document.querySelector('.hero-stage video'); return v && { paused: v.paused, muted: v.muted, t: v.currentTime, src: v.currentSrc }; });
    const plays = (q, where) => q.waitForSelector('.hero-stage.playing', { timeout: 15000 }).catch(() => fail(`Home film did not start on ${where}`));
    await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await plays(p, 'a computer');
    const f1 = await film(p);
    if (!f1 || f1.paused || !f1.muted || !/life-back-desktop/.test(f1.src)) fail(`Home film is not playing as expected: ${JSON.stringify(f1)}`);
    await p.click('.hero-toggle'); if (!(await film(p)).paused || !/Play/.test(await p.textContent('.hero-toggle'))) fail('Pause button does not stop the film');
    await p.click('.hero-toggle'); if ((await film(p)).paused) fail('Play button does not start the film');
    await p.evaluate(() => document.querySelector('.hero-stage video').pause()); await p.waitForTimeout(700);
    if ((await film(p)).paused) fail('Film does not restart after the browser stops it');
    await p.evaluate(() => { const v = document.querySelector('.hero-stage video'); v.currentTime = v.duration - 0.4; }); await p.waitForTimeout(1500);
    const f2 = await film(p); if (f2.paused || f2.t > 3) fail(`Film does not loop: ${JSON.stringify(f2)}`);
    // Sections start hidden only below the first screen, and every one of them ends up visible
    if (!(await p.locator('.rise').count())) fail('No section is waiting to rise');
    for (let y = 0; y < await p.evaluate(() => document.body.scrollHeight); y += 600) { await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await p.waitForTimeout(60); }
    await p.waitForTimeout(900);
    if (await p.locator('.rise').count()) fail('A section stays hidden after scrolling past it');
    const m = await open(phone); await m.goto(BASE + '/'); await plays(m, 'a phone');
    if (!/life-back-phone/.test((await film(m)).src)) fail('Phone gets the desktop film');
    await m.tap('.hero-toggle'); if (!(await film(m)).paused) fail('Pause button does not work on a phone');
    await m.tap('.hero-toggle'); if ((await film(m)).paused) fail('Play button does not work on a phone');
    for (const s of ['.hero .btn-primary', '.hero .btn-secondary']) if ((await m.locator(s).boundingBox()).y + 52 > 844) fail(`${s} is below the fold on a 390x844 phone`);
    const bar = async (q, y) => { await q.evaluate((v) => scrollTo({ top: v < 0 ? document.body.scrollHeight : v, behavior: 'instant' }), y); await q.waitForTimeout(450); return q.isVisible('.action-bar'); };
    if ((await bar(m, 0)) || !(await bar(m, 2500)) || (await bar(m, -1))) fail('Phone bar should show between the hero and the closing section only');
    await m.goto(BASE + '/contact/'); if (await m.locator('.action-bar').count()) fail('Phone bar is on the contact page');
    const q = await open({ reducedMotion: 'reduce' }); await q.goto(BASE + '/');
    const e = await band(q);
    if ((await q.locator('video').count()) || !(await q.isVisible('.hero-still'))) fail('Reduced motion still loads the film');
    if (e.moves || e.scrolls !== 'auto' || (await q.isVisible('.marquee-toggle')) || (await q.locator('.rise').count())) fail(`Reduced motion still moves something: ${JSON.stringify(e)}`);
    const n = await open({ ...phone, javaScriptEnabled: false }); await n.goto(BASE + '/');
    if (!(await n.isVisible('#site-nav a[href="/contact/"]')) || (await n.isVisible('.action-bar')) || !(await n.isVisible('#lineup-h'))) fail('Home page is incomplete without JavaScript');
    // Pictures sit in frames of their own shape, so nothing is cut off
    for (const [size, name] of [[{}, 'desktop'], [phone, 'phone']]) {
      const z = await open({ ...size, reducedMotion: 'reduce' });
      for (const path of ['/', '/prosthetics/bionic-hands/', '/prosthetics/', '/guides/', '/medical-robotics/', '/transport/']) {
        await z.goto(BASE + path);
        const cut = await z.evaluate(() => [...document.querySelectorAll('main .ratio-43 img, main .frame img, main .tile img, main .row-img img, main .type-row img, main .flagship img, main .page-hero-fig img')].filter((i) => {
          const r = i.getBoundingClientRect(), have = r.width / r.height, want = i.width && i.getAttribute('width') / i.getAttribute('height');
          if (getComputedStyle(i).objectFit !== 'contain') return Math.abs(have / want - 1) > 0.03;
          const f = i.closest('.frame')?.getBoundingClientRect(); return f && (r.bottom > f.bottom + 1 || r.right > f.right + 1);
        }).map((i) => i.currentSrc || i.src));
        if (cut.length) fail(`Cropped on ${name} ${path}: ${[...new Set(cut)].join(', ')}`);
      }
    }
    console.log('Home page: buttons above the fold, band of 12 makers moves and pauses, phone bar comes and goes, sections rise once, nothing cropped');
  };

  // 4. Form. Runs the real endpoint code in this process, with a stand-in for Formspree. No inquiry ever leaves this machine.
  const form = async () => {
    const { default: endpoint } = await import('../netlify/functions/inquiry.mjs');
    process.env.FORMSPREE_ENDPOINT = 'https://formspree.io/f/test';
    const got = [], modes = {}; // what "Formspree" received, and how it answers each organization
    const realFetch = globalThis.fetch, say = [console.log, console.error];
    console.error = () => {}; console.log = (...a) => (/^\{"event"/.test(a[0]) ? 0 : say[0](...a));
    const answers = {
      ok: () => Response.json({ ok: true }), refuse: () => Response.json({ error: 'x' }, { status: 422 }), busy: () => Response.json({ error: 'x' }, { status: 429 }), page: () => new Response('<html>Thanks</html>'),
      slow: async () => { await new Promise((r) => setTimeout(r, 1200)); return Response.json({ ok: true }); },
      silent: (o) => new Promise((_, no) => o.signal.addEventListener('abort', () => no(o.signal.reason))),
    };
    globalThis.fetch = async (url, o) => {
      if (!String(url).startsWith('https://formspree.io/')) return realFetch(url, o);
      const b = JSON.parse(o.body); got.push(b); return answers[modes[b.Organization] || 'ok'](o);
    };
    let n = 0;
    /** A page whose inquiries go through the real endpoint code. `net` can break the connection. */
    const visit = async (opts, path, net = {}) => {
      const p = await open(opts), ip = `10.0.0.${++n}`; p.left = []; p.setDefaultTimeout(12000);
      p.on('request', (r) => { if (!r.url().startsWith(BASE) && !r.url().startsWith('data:')) p.left.push(r.url()); });
      p.on('pageerror', (e) => fail(`Form script error: ${e.message}`));
      await p.route(api, async (route) => {
        const q = route.request();
        if (q.method() === 'POST' && net.dropBefore) return route.abort();
        const r = await endpoint(new Request('https://rovkinrobotics.com/api/inquiry', { method: q.method(), headers: { 'content-type': q.headers()['content-type'] || '' }, body: q.postDataBuffer() || undefined }), { ip });
        if (q.method() === 'POST' && net.dropAfter) { net.dropAfter = false; return route.abort(); }
        const location = r.headers.get('location');
        if (location) return route.fulfill({ contentType: 'text/html', body: `<meta http-equiv="refresh" content="0;url=${location}">` });
        return route.fulfill({ status: r.status, headers: Object.fromEntries(r.headers), body: await r.text() });
      });
      await p.goto(BASE + path, { waitUntil: 'load' });
      return p;
    };
    const person = { name: 'Pat Lee', role: 'Director', email: 'pat@example.com', phone: '(561) 555-0100', location: 'Jupiter, FL', message: 'We want to compare options for our clinic.' };
    const press = async (p, sel, key) => { await p.focus(sel); await p.keyboard.press(key); };
    const fill = async (p, organization, extra = {}) => {
      if (await p.isChecked('#f-nophi')) await press(p, '#f-nophi', 'Space');
      for (const [k, v] of Object.entries({ ...person, organization, ...extra })) await p.fill(`#f-${k}`, v);
      await press(p, '#f-nophi', 'Space');
      await p.evaluate(() => { const s = document.getElementById('inquiry-form').elements.started; s.value = String(s.value - 60000); }).catch(() => {});
    };
    const box = async (p) => (await p.textContent('.form-status')).trim();
    const send = (p) => p.click('.actions button[type=submit]');
    const settled = (p, kind) => p.waitForSelector(`.form-status.is-${kind}`, { timeout: 20000 }).catch(async () => fail(`Expected "${kind}", saw "${await box(p)}"`));
    const received = (org) => got.filter((b) => b.Organization === org);
    const sizes = { phone: { viewport: { width: 375, height: 800 }, hasTouch: true, isMobile: true }, tablet: { viewport: { width: 768, height: 1024 }, hasTouch: true }, desktop: {} };

    const onDevice = async (device) => {
      const size = sizes[device];
      // Empty, patient data, then a full facility inquiry
      const p = await visit(size, '/contact/?path=facility&category=lower-limb&request=quote#inquiry');
      if ((await p.inputValue('#f-category')) !== 'lower-limb' || (await p.inputValue('#f-request')) !== 'Get a quote') fail(`${device}: link did not preselect the category and request`);
      if (!(await p.isVisible('#f-facility')) || (await p.isVisible('#f-website'))) fail(`${device}: facility form shows the wrong fields`);
      if (await p.isVisible('[data-config-note]')) fail(`${device}: "not available" note shows although sending is set up`);
      await send(p);
      if (!/check 6 fields/.test(await box(p)) || (await p.evaluate(() => document.activeElement.id)) !== 'f-name') fail(`${device}: empty submit: "${await box(p)}"`);
      await p.locator('#inquiry').screenshot({ path: `${out}/form-errors-${device}.png` });
      const org = `Clinic ${device}`;
      await fill(p, org, { message: 'Patient name: J. Doe, DOB 4/2/1961, needs a knee.' }); await send(p);
      if (!/patient information/.test(await box(p))) fail(`${device}: patient information was not stopped`);
      await p.fill('#f-email', 'pat@'); await p.fill('#f-message', person.message); await send(p);
      if (!(await p.isVisible('#e-email')) || received(org).length) fail(`${device}: bad email was not stopped`);
      await p.fill('#f-email', person.email); await p.selectOption('#f-facility', 'Hospital'); await p.selectOption('#f-timing', 'Researching'); await p.fill('#f-quantity', '2 units');
      // Double click while the answer is slow
      modes[org] = 'slow';
      await p.dblclick('.actions button[type=submit]'); await p.evaluate(() => document.getElementById('inquiry-form').requestSubmit());
      if (!/Sending/.test(await p.textContent('.actions button[type=submit]')) || !(await p.isDisabled('.actions button[type=submit]')) || !(await p.isVisible('.form-status.is-sending'))) fail(`${device}: no loading state, or the button is not locked`);
      await p.screenshot({ path: `${out}/form-sending-${device}.png` });
      await settled(p, 'ok'); await p.waitForTimeout(300);
      const m = received(org);
      if (m.length !== 1) fail(`${device}: double click sent ${m.length} inquiries`);
      if (m[0]?.subject !== `Rovkin Robotics | Product inquiry | Lower-limb prosthetics | ${org}` || m[0]?.email !== person.email) fail(`${device}: wrong subject or reply address: ${JSON.stringify(m[0])}`);
      for (const v of [person.name, person.role, person.phone, person.location, 'Hospital', 'Get a quote', 'Researching', '2 units', person.message]) if (!Object.values(m[0] || {}).includes(v)) fail(`${device}: "${v}" did not arrive`);
      if ((await p.inputValue('#f-name')) !== '' || (await p.textContent('.actions button[type=submit]')) !== 'Send inquiry') fail(`${device}: form not cleared after success`);
      await p.locator('.form-status').screenshot({ path: `${out}/form-success-${device}.png` });

      // Refused, then Try again works. Nothing typed is lost.
      const q = await visit(size, '/contact/?path=manufacturer#inquiry'), maker = `Maker ${device}`;
      if ((await q.isVisible('#f-facility')) || !(await q.isVisible('#f-website'))) fail(`${device}: manufacturer form shows the wrong fields`);
      await fill(q, maker, { website: 'example.com' }); await q.selectOption('#f-arrangement', 'Distribution');
      for (const mode of ['refuse', 'busy']) {
        modes[maker] = mode; await (mode === 'refuse' ? send(q) : q.click('[data-retry]')); await q.waitForSelector('.form-status.is-sending', { state: 'detached' }); await settled(q, 'problem');
        const text = await box(q);
        if (!/was not sent/.test(text) || !/Call 561/.test(text) || !/RV-/.test(text) || (await q.inputValue('#f-name')) !== person.name) fail(`${device}, ${mode}: unclear failure or lost entries: "${text}"`);
      }
      await q.locator('.form-status').screenshot({ path: `${out}/form-failed-${device}.png` });
      modes[maker] = 'ok'; await q.click('[data-retry]'); await settled(q, 'ok');
      const w = received(maker).at(-1);
      if (received(maker).length !== 3 || !/^Rovkin Robotics \| Manufacturer inquiry \|/.test(w.subject) || w['Wants to discuss'] !== 'Distribution' || w.Website !== 'example.com') fail(`${device}: wrong manufacturer inquiry ${JSON.stringify(w)}`);

      // No answer from Formspree: it may have arrived. The page offers the phone and no retry, and sending again delivers nothing
      const u = await visit(size, '/contact/?path=general#inquiry'), other = `Other ${device}`; modes[other] = 'silent';
      if ((await u.isVisible('#f-facility')) || (await u.isVisible('#f-website'))) fail(`${device}: general form shows fields for others`);
      await fill(u, other); await send(u); await settled(u, 'problem');
      if (!/couldn’t confirm/.test(await box(u)) || !/RV-/.test(await box(u)) || /try again/i.test(await box(u)) || (await u.locator('[data-retry]').count()) || !(await u.isVisible('.form-status a.btn-primary[href^="tel:"]'))) fail(`${device}: a timeout is not described honestly: "${await box(u)}"`);
      await u.locator('.form-status').screenshot({ path: `${out}/form-unconfirmed-${device}.png` });
      modes[other] = 'ok'; await send(u); await u.waitForTimeout(600); await settled(u, 'problem');
      if (received(other).length !== 1) fail(`${device}: retry after a timeout sent ${received(other).length} copies`);

      // The visitor's own connection drops after the inquiry went through. Retry confirms it without a second copy.
      const d = await visit(size, '/contact/', { dropAfter: true }), drop = `Dropped ${device}`;
      await fill(d, drop); await send(d); await settled(d, 'problem'); await d.click('[data-retry]'); await settled(d, 'ok');
      if (received(drop).length !== 1) fail(`${device}: retry after a lost connection sent ${received(drop).length} copies`);

      // Without JavaScript
      const plain = await visit({ ...size, javaScriptEnabled: false }, '/contact/'), noJs = `No script ${device}`;
      if (!(await plain.isVisible('#site-nav a[href="/contact/"]')) || !(await plain.isVisible('#f-facility')) || !(await plain.isVisible('#f-website'))) fail('Navigation or form fields hidden without JavaScript');
      for (const [mode, to] of [['refuse', '/contact/not-sent/'], ['page', '/contact/not-confirmed/'], ['ok', '/contact/sent/']]) {
        const name = `${noJs} ${mode}`; modes[name] = mode; await plain.goto(BASE + '/contact/'); await fill(plain, name); await press(plain, '.actions button[type=submit]', 'Enter');
        await plain.waitForURL(`**${to}`, { timeout: 10000 }).catch(() => fail(`${device}, no JavaScript, ${mode}: ended at ${plain.url()}`));
        if (received(name).length !== 1) fail(`${device}, no JavaScript, ${mode}: sent ${received(name).length}`);
      }
      for (const x of [p, q, u, d, plain]) if (x.left.length) fail(`${device}: the form contacted another site or opened an app: ${x.left}`);
    };
    await Promise.all(Object.keys(sizes).map((d) => onDevice(d).catch((e) => fail(`Form on ${d} stopped: ${e.message.split('\n').slice(0, 12).join(' ')} ${(e.stack.match(/browser-check\.cjs:\d+/g) || []).join()}`))));

    // Not set up yet: said up front and after sending
    const url = process.env.FORMSPREE_ENDPOINT; delete process.env.FORMSPREE_ENDPOINT;
    const off = await visit({}, '/contact/'); await off.waitForSelector('[data-config-note]:not([hidden])').catch(() => fail('No notice when online sending is unavailable'));
    await fill(off, 'Not set up'); await send(off); await settled(off, 'problem');
    if (!/was not sent/.test(await box(off)) || received('Not set up').length) fail('Unavailable sending is not reported');
    process.env.FORMSPREE_ENDPOINT = url;

    // Every link to the form on the site opens the right version of it
    const links = new Map();
    const look = await open(); for (const path of pages) { await look.goto(BASE + path, { waitUntil: 'domcontentloaded' }); for (const h of await look.$$eval('a[href^="/contact/"]', (a) => a.map((x) => x.getAttribute('href')))) if (!links.has(h)) links.set(h, path); }
    const c = await visit(sizes.phone, '/contact/');
    for (const [href, from] of links) {
      if (/sent|confirmed/.test(href)) continue;
      const q = new URL(href, BASE).searchParams; await c.goto(BASE + href, { waitUntil: 'domcontentloaded', referer: BASE + from });
      const got = await c.evaluate(() => { const f = document.getElementById('inquiry-form'), e = f.elements; return { path: f.querySelector('[name=path]:checked').value, category: e.category.value, request: e.request.selectedOptions[0].dataset.key || '', message: e.message.value, from: e.from.value }; });
      if (got.path !== (q.get('path') || 'facility') || got.category !== (q.get('category') || '') || got.request !== (q.get('request') || '') || (q.get('model') && !/ask about the \S+/.test(got.message)) || got.from !== (from.startsWith('/contact/') && from === '/contact/' ? '' : from)) fail(`${href} on ${from} opens the wrong form: ${JSON.stringify(got)}`);
    }
    const hub = await visit(sizes.phone, '/prosthetics/'); await hub.click('main a[href^="/contact/"]'); await hub.waitForURL('**/contact/**', { waitUntil: 'load' });
    if ((await hub.inputValue('#f-category')) !== 'prosthetics' || (await hub.inputValue('[name=from]')) !== '/prosthetics/') fail('Prosthetics page preselects the wrong category');
    globalThis.fetch = realFetch; [console.log, console.error] = say; delete process.env.FORMSPREE_ENDPOINT;
    console.log(`Form on phone, tablet and desktop: checks, patient-data stop, double click, success, refusal, limit, timeout, lost connection, retry and no JavaScript. ${links.size} contact links open the right form.`);
  };

  // ONLY=mega,form runs just those parts
  const parts = { ...Object.fromEntries(widths.map((w) => [`layout${w}`, () => layout(w)])), links, keyboard, mega, motion, form };
  const chosen = (process.env.ONLY || Object.keys(parts).join()).split(',');
  await Promise.all(chosen.map((name) => parts[name]().catch((e) => fail(`${name} stopped: ${e.message.split('\n')[0]}`))));
  await browser.close();
  console.log(`Ran: ${chosen.join(', ')} on ${pages.length} pages`);
  console.log(problems.length ? `\nPROBLEMS:\n- ${[...new Set(problems)].join('\n- ')}` : '\nNo problems found.');
  process.exitCode = problems.length ? 1 : 0;
})();
