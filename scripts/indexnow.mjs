// Tells Bing and the other IndexNow search engines which pages to read. Usage: npm run indexnow (after a release is live)
// It sends the live sitemap's addresses, and only after the key file answers at the site root. Google doesn't use IndexNow.
import { site } from '../src/site.mjs';

const keyLocation = `${site.origin}/${site.indexNowKey}.txt`;
const key = await fetch(keyLocation).then((r) => (r.ok ? r.text() : ''));
if (key.trim() !== site.indexNowKey) throw new Error(`The key file is not live yet: ${keyLocation}`);
const urlList = [...(await fetch(`${site.origin}/sitemap.xml`).then((r) => r.text())).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site.origin).host, key: site.indexNowKey, keyLocation, urlList }),
});
console.log(`IndexNow answered ${r.status} for ${urlList.length} pages. ${await r.text()}`);
if (!r.ok) process.exitCode = 1;
