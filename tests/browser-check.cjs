// Browser QA: node tests/browser-check.cjs  (needs `npm start` running on :8888 and Playwright installed)
// BASE=https://… runs the same checks against a deployed site. It never sends a real inquiry.
const { chromium } = require('playwright');
const { mkdirSync } = require('node:fs');
const BASE = process.env.BASE || 'http://localhost:8888';
const origin = 'https://rovkinrobotics.com'; // the official address, on every build
let pages = []; // read from the sitemap, plus the three pages that are not in it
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
    pages = [...locs.map((u) => new URL(u).pathname), '/contact/sent/', '/contact/not-sent/', '/404.html'];
    for (const f of ['/robots.txt', '/llms.txt']) if ((await p.evaluate((u) => fetch(u).then((r) => r.status), f)) !== 200) fail(`Missing ${f}`);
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
    await m.keyboard.press('Escape');
    const closed = !(await m.isVisible(link));
    if (before || !after || !closed) fail('Mobile menu keyboard behaviour wrong');
    console.log('Keyboard: skip link first, 20 tab stops with visible focus, mobile menu opens and closes');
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
    if (!(await m.isVisible('.mega a[href="/prosthetics/bionic-hands/"]'))) fail('Phone menu section does not open');
    await m.tap('.mega a[href="/prosthetics/bionic-hands/"]'); await m.waitForURL('**/prosthetics/bionic-hands/');
    console.log(`Menus: ${count} panels open by mouse, keyboard and touch, and close with Escape`);
  };

  // 3c. Home film: plays muted, loops, can be paused, and gives way to a still picture for reduced motion
  const motion = async () => {
    const p = await open(); await p.goto(BASE + '/');
    await p.waitForSelector('.hero-stage.playing', { timeout: 15000 }).catch(() => fail('Home film did not start'));
    await p.waitForTimeout(600);
    const st = () => p.evaluate(() => [...document.querySelectorAll('.hero-stage video')].map((v) => ({ paused: v.paused, muted: v.muted, t: v.currentTime, src: v.currentSrc })));
    const a = await st();
    if (a.length !== 1 || a[0].paused || !a[0].muted || !/revo3-desktop/.test(a[0].src)) fail(`Home film is not playing as expected: ${JSON.stringify(a)}`);
    await p.click('.hero-toggle');
    if (!(await st())[0].paused || !/Play/.test(await p.textContent('.hero-toggle'))) fail('Pause button does not work');
    await p.click('.hero-toggle');
    if ((await st())[0].paused) fail('Play button does not work');
    // A browser or phone may stop the video by itself. It has to start again.
    await p.evaluate(() => document.querySelector('.hero-stage video').pause()); await p.waitForTimeout(700);
    if ((await st())[0].paused) fail('Film does not restart after the browser stops it');
    // Quick scrolling away and back
    await p.evaluate(async () => { for (let i = 0; i < 6; i++) { scrollTo(0, i % 2 ? 0 : 4000); await new Promise((r) => setTimeout(r, 30)); } scrollTo(0, 0); }); await p.waitForTimeout(700);
    if ((await st())[0].paused) fail('Film stays stopped after scrolling away and back');
    // The end of the loop leads straight into its start
    await p.evaluate(() => { const v = document.querySelector('.hero-stage video'); v.currentTime = v.duration - 0.4; }); await p.waitForTimeout(1500);
    const end = (await st())[0]; if (end.paused || end.t > 3) fail(`Film does not loop: ${JSON.stringify(end)}`);
    const m = await open({ viewport: { width: 390, height: 844 } }); await m.goto(BASE + '/'); await m.waitForSelector('.hero-stage.playing', { timeout: 15000 }).catch(() => fail('Home film did not start on a phone'));
    if (!/revo3-phone/.test(await m.evaluate(() => document.querySelector('.hero-stage video').currentSrc))) fail('Phone gets the desktop film');
    const q = await open({ reducedMotion: 'reduce' }); await q.goto(BASE + '/');
    if ((await q.locator('video').count()) || !(await q.isVisible('.hero-still'))) fail('Reduced motion still loads the film');
    console.log('Film: starts muted, loops, pauses, restarts after interruptions, and is replaced by a still picture for reduced motion');
  };

  // 4. Form. The endpoint is mocked so no email is ever sent.
  const fill = async (f, extra = {}) => { for (const [k, v] of Object.entries({ name: 'Pat Lee', organization: 'Example Clinic', email: 'pat@example.com', location: 'Jupiter, FL', ...extra })) await f.fill(`#f-${k}`, v); };
  const status = async (f) => (await f.textContent('.form-status')).trim();
  const form = async () => {
    // Delivery not configured
    const f = await open();
    await f.route(api, (r) => r.fulfill({ json: { configured: false } }));
    await f.goto(`${BASE}/contact/?path=facility&category=lower-limb#inquiry`, { waitUntil: 'networkidle' });
    if ((await f.inputValue('#f-message')) !== '') fail('Message is prefilled without a model');
    if ((await f.inputValue('#f-category')) !== 'lower-limb') fail('Category not preselected from the link');
    if (!(await f.isVisible('#f-facility')) || (await f.isVisible('#f-website'))) fail('Facility form shows the wrong fields');
    if (!(await f.isVisible('[data-config-note]'))) fail('No notice when online sending is unavailable');
    await f.click('#inquiry-form button[type=submit]');
    if (!/check 6 fields/.test(await status(f)) || (await f.evaluate(() => document.activeElement.id)) !== 'f-name') fail(`Empty submit: "${await status(f)}"`);
    await f.locator('#inquiry').screenshot({ path: `${out}/form-errors.png` });
    await fill(f, { message: 'Patient name: J. Doe, DOB 4/2/1961, needs a knee.' }); await f.check('#f-nophi');
    await f.click('#inquiry-form button[type=submit]');
    if (!/patient information/.test(await status(f))) fail('Patient information was not stopped');
    await f.fill('#f-message', 'We want to compare microprocessor knees for our clinic.');
    await f.click('#inquiry-form button[type=submit]');
    const href = await f.getAttribute('.form-status a.btn-primary', 'href');
    if (!/not been sent/.test(await status(f)) || !/Lower-limb%20prosthetics/.test(href)) fail('Fallback is missing or incomplete');
    await f.locator('.form-status').screenshot({ path: `${out}/form-fallback.png` });

    // Delivery configured: success, then server refusal
    for (const [label, reply, want] of [['ok', { json: { ok: true } }, 'is-ok'], ['server error', { status: 502, json: { error: 'x' } }, 'is-fallback']]) {
      const s = await open(); let sent;
      await s.route(api, (r) => { if (r.request().method() === 'GET') return r.fulfill({ json: { configured: true } }); sent = r.request().postDataJSON(); return r.fulfill(reply); });
      await s.goto(`${BASE}/contact/?path=manufacturer#inquiry`, { waitUntil: 'networkidle' });
      if ((await s.isVisible('#f-facility')) || !(await s.isVisible('#f-website'))) fail('Manufacturer form shows the wrong fields');
      await fill(s, { organization: 'Example Devices', website: 'example.com', message: 'We make powered prosthetic wrists and want US distribution.' });
      await s.selectOption('#f-arrangement', 'Distribution'); await s.check('#f-nophi');
      await s.click('#inquiry-form button[type=submit]');
      await s.waitForSelector(`.form-status.${want}`);
      if (sent.path !== 'manufacturer' || sent.arrangement !== 'Distribution' || 'facility' in sent) fail(`${label}: wrong data sent ${JSON.stringify(sent)}`);
      if (label === 'ok') await s.locator('.form-status').screenshot({ path: `${out}/form-success.png` });
      else if ((await s.inputValue('#f-name')) !== 'Pat Lee') fail('Form was cleared after a failed send');
    }
    const g = await open(); await g.goto(`${BASE}/prosthetics/bionic-hands/`); await g.locator('.model-links a[href^="/contact/"]').first().click();
    if (!/ask about the \S+/.test(await g.inputValue('#f-message'))) fail('“Ask about it” does not carry the model name to the form');
    // No JavaScript
    const n = await open({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } }); await n.goto(BASE + '/contact/');
    if (!(await n.isVisible('#site-nav a[href="/contact/"]')) || !(await n.isVisible('#f-facility')) || !(await n.isVisible('#f-website'))) fail('Navigation or form fields hidden without JavaScript');
    console.log('Form: preselect, validation, patient-data stop, fallback, success, failed send and no-JavaScript checked');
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
