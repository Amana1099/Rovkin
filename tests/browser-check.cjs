// Browser QA: node tests/browser-check.cjs  (needs `npm start` running on :8888 and Playwright installed)
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8888';
const pages = ['/', '/robot-sales/', '/service-repairs/', '/maintenance/', '/contact/', '/privacy/', '/contact/sent/', '/contact/not-sent/', '/404.html'];
const widths = [375, 768, 1440];
const out = 'test-output';
const problems = [];
(async () => {
  const browser = await chromium.launch();
  // 1. Layout at three widths: no horizontal scroll, screenshots
  for (const w of widths) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    const errors = []; p.on('pageerror', (e) => errors.push(e.message));
    for (const path of pages) {
      await p.goto(BASE + path, { waitUntil: 'networkidle' });
      const sw = await p.evaluate(() => document.documentElement.scrollWidth);
      if (sw > w) problems.push(`Horizontal overflow ${path} @${w}: ${sw}px`);
      const name = (path.replace(/\//g, '_').replace(/^_|_$/g, '') || 'home').replace('.html', '');
      if (['/', '/robot-sales/', '/contact/', '/service-repairs/', '/maintenance/'].includes(path))
        await p.screenshot({ path: `${out}/${name}-${w}.png`, fullPage: true });
    }
    if (errors.length) problems.push(`JS errors @${w}: ${errors.join('; ')}`);
    await ctx.close();
  }
  // 2. Links: every internal href resolves
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const seen = new Set(); let checked = 0;
  for (const path of pages) {
    await p.goto(BASE + path);
    const hrefs = await p.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')));
    for (const h of hrefs) {
      if (h.startsWith('tel:+15617048210') || h.startsWith('mailto:sam@rovkinrobotics.com')) continue;
      if (/^(tel|mailto):/.test(h)) { problems.push(`Unexpected contact link ${h} on ${path}`); continue; }
      if (/^https?:/.test(h)) { problems.push(`External link ${h} on ${path}`); continue; }
      const u = new URL(h, BASE + path); const key = u.pathname;
      if (u.hash && u.pathname === new URL(BASE + path).pathname) {
        const id = u.hash.slice(1); if (!(await p.$(`[id="${id}"]`))) problems.push(`Missing anchor ${h} on ${path}`); continue;
      }
      if (seen.has(key)) continue; seen.add(key);
      const r = await p.request.get(u.origin + u.pathname); checked++;
      if (r.status() !== 200) problems.push(`Broken link ${h} on ${path} -> ${r.status()}`);
    }
    // phone + email reachable on every page
    const hasTel = await p.$('a[href^="tel:"]'), hasMail = await p.$('a[href^="mailto:"]');
    if (!hasTel || !hasMail) problems.push(`Missing phone/email link on ${path}`);
    // metadata
    const meta = await p.evaluate(() => ({ t: document.title, d: document.querySelector('meta[name=description]')?.content, c: document.querySelector('link[rel=canonical]')?.href, h1: document.querySelectorAll('h1').length, ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent)['@type']) }));
    if (meta.h1 !== 1) problems.push(`${path} has ${meta.h1} h1`);
    if (!meta.d) problems.push(`${path} missing description`);
    console.log(`${path.padEnd(20)} ${meta.t} | canonical=${meta.c || 'noindex'} | ld=${meta.ld}`);
  }
  console.log(`Internal link targets checked: ${checked}`);

  // 3. Keyboard: tab order on home; skip link first; focus always visible
  await p.goto(BASE + '/');
  const order = [];
  for (let i = 0; i < 12; i++) {
    await p.keyboard.press('Tab');
    order.push(await p.evaluate(() => { const a = document.activeElement; const s = getComputedStyle(a); return `${a.tagName}:${(a.textContent || a.getAttribute('alt') || '').trim().slice(0, 30) || a.querySelector('img')?.alt}${s.outlineStyle === 'none' ? ' [NO OUTLINE]' : ''}`; }));
  }
  console.log('Tab order (home):', order.join(' | '));
  if (!order[0].includes('Skip')) problems.push('Skip link is not first tab stop');
  if (order.some((o) => o.includes('NO OUTLINE'))) problems.push('Focus outline missing on some element');

  // Mobile menu via keyboard
  const m = await browser.newContext({ viewport: { width: 375, height: 800 } }); const mp = await m.newPage();
  await mp.goto(BASE + '/');
  const navVisibleBefore = await mp.isVisible('#site-nav a[href="/contact/"]');
  await mp.focus('.menu-btn'); await mp.keyboard.press('Enter');
  const navVisibleAfter = await mp.isVisible('#site-nav a[href="/contact/"]');
  await mp.keyboard.press('Escape');
  const closed = !(await mp.isVisible('#site-nav a[href="/contact/"]'));
  console.log(`Mobile menu: hidden=${!navVisibleBefore} opens=${navVisibleAfter} escCloses=${closed}`);
  if (navVisibleBefore || !navVisibleAfter || !closed) problems.push('Mobile menu keyboard behaviour wrong');
  await mp.screenshot({ path: `${out}/menu-open-375.png` });

  // 4. Form states
  const f = await ctx.newPage();
  await f.goto(BASE + '/contact/?path=sales&task=move#inquiry', { waitUntil: 'networkidle' });
  const vis = async (sel) => f.isVisible(sel);
  console.log(`Preselect move: distance=${await vis('#f-distance')} aisle=${await vis('#f-aisle')} route=${await vis('#f-route')} make=${await vis('#f-make')} configNote=${await vis('[data-config-note]')}`);
  if (!(await vis('#f-distance')) || (await vis('#f-route')) || (await vis('#f-make'))) problems.push('Task preselection field visibility wrong');
  await f.selectOption('#f-task', 'prosthetics');
  console.log(`Prosthetics: practice=${await vis('#f-practice')} weight=${await vis('#f-weight')} notice=${await vis('.notice[data-task-only]')}`);
  await f.selectOption('#f-task', 'inspect');
  console.log(`Inspect: route=${await vis('#f-route')} what=${await vis('#f-what')}`);
  // empty submit -> errors
  await f.click('button[type=submit]');
  const errText = await f.textContent('.form-status');
  const focused = await f.evaluate(() => document.activeElement.id);
  console.log(`Empty submit: status="${errText.trim().slice(0, 80)}" focus=${focused}`);
  await f.screenshot({ path: `${out}/form-errors-1440.png`, fullPage: false, clip: { x: 0, y: 300, width: 1440, height: 1100 } }).catch(() => {});
  // fill and submit with delivery unconfigured -> honest fallback
  await f.fill('#f-name', 'Pat Lee'); await f.fill('#f-email', 'pat@example.com'); await f.fill('#f-city', 'Riviera Beach');
  await f.fill('#f-message', 'We walk a gauge route twice a shift and want images of each pump.');
  await f.click('button[type=submit]');
  const fb = await f.textContent('.form-status'); const mailHref = await f.getAttribute('.form-status a.btn-primary', 'href');
  console.log(`Unconfigured submit: "${fb.trim().slice(0, 60)}" mailto=${mailHref.slice(0, 120)}…`);
  if (!fb.includes('not been sent')) problems.push('Fallback message missing');
  await f.locator('.form-status').screenshot({ path: `${out}/form-fallback.png` });
  // service path
  await f.check('input[name=path][value=service]');
  console.log(`Service: make=${await vis('#f-make')} task=${await vis('#f-task')} usage=${await vis('#f-usage')}`);
  await f.selectOption('#f-need', 'maintenance');
  console.log(`Maintenance: usage=${await vis('#f-usage')} fleet=${await vis('#f-fleet')}`);
  // configured success (mock the endpoint)
  const s = await ctx.newPage();
  await s.route('**/api/inquiry', (route) => route.request().method() === 'GET' ? route.fulfill({ json: { configured: true } }) : route.fulfill({ json: { ok: true } }));
  await s.goto(BASE + '/contact/?path=service&need=repair', { waitUntil: 'networkidle' });
  await s.fill('#f-name', 'Pat'); await s.fill('#f-phone', '561 555 0100'); await s.fill('#f-city', 'Jupiter');
  await s.fill('#f-make', 'Acme'); await s.fill('#f-model', 'A1'); await s.fill('#f-message', 'Gripper stops mid-cycle with a fault.');
  await s.waitForTimeout(3100);
  await s.click('button[type=submit]');
  await s.waitForSelector('.form-status.is-ok');
  console.log('Configured submit:', (await s.textContent('.form-status')).trim().slice(0, 50));
  await s.locator('.form-status').screenshot({ path: `${out}/form-success.png` });
  // no-JS
  const nj = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } }); const np = await nj.newPage();
  await np.goto(BASE + '/contact/');
  console.log(`No-JS: nav visible=${await np.isVisible('#site-nav a[href="/contact/"]')} make field visible=${await np.isVisible('#f-make')}`);
  await np.screenshot({ path: `${out}/nojs-375.png` });

  await browser.close();
  console.log(problems.length ? `\nPROBLEMS:\n- ${problems.join('\n- ')}` : '\nNo problems found.');
})();
