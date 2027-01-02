// Zero-dependency static build: renders pages to dist/, copies assets, writes sitemap and robots.
// Usage: node scripts/build.mjs            (production build, root-relative links)
//        node scripts/build.mjs --preview  (file-relative links so dist-preview/ opens anywhere)
import { createHash } from 'node:crypto';
import { mkdir, writeFile, readFile, cp, rm, copyFile, access } from 'node:fs/promises';
import { dirname, join, relative, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../src/pages.mjs';
import { site, checkCompany } from '../src/site.mjs';
import { credentials, checkCredentials } from '../src/content/credentials.mjs';
import { partners, checkPartners } from '../src/content/guide.mjs';
import { models, checkModels } from '../src/content/models.mjs';
import { manufacturers, showcase, checkManufacturers } from '../src/content/manufacturers.mjs';
import { products, checkProducts } from '../src/content/products.mjs';
import { hasFile, privatePreview, standInDir } from '../src/media.mjs';
import { documents, docPath } from '../src/content/documents.mjs';
import { buyers, checkBuyers } from '../src/content/buyers.mjs';
import { llmsTxt } from '../src/llms.mjs';
import { datesFile, fingerprint } from './page-dates.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const preview = process.argv.includes('--preview');
const out = join(root, preview ? 'dist-preview' : 'dist');
const today = new Date().toISOString().slice(0, 10);

// ---- Claims gate: never build a public page with an unverified, incomplete or expired claim.
const problems = [...checkCredentials(credentials, today), ...checkPartners(partners), ...checkModels(models), ...checkProducts(), ...checkManufacturers(manufacturers, showcase),
  ...checkCompany(site, today), ...checkBuyers(buyers, { preview: privatePreview })];
for (const d of documents) await access(join(root, 'src', docPath(d.slug))).catch(() => problems.push(`documents: ${d.slug} has no PDF. Run npm run documents`));
if (problems.length) {
  console.error(`Build stopped by the claims gate:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
// A private build fills the gaps with temporary stand-ins. They never reach the public site or the repository.
if (privatePreview) {
  for (const p of products) if (!hasFile(`/assets/img/models/${p.id}.webp`)) for (const f of [`${p.id}.webp`, `${p.id}-600.webp`]) await cp(new URL(`models/${f}`, standInDir), join(out, 'assets/img/models', f)).catch(() => {});
  await cp(new URL('specs/', standInDir), join(out, 'assets/docs/specs'), { recursive: true }).catch(() => {});
}

// ---- Self-hosted fonts (from the @fontsource-variable npm packages)
const fonts = ['space-grotesk', 'ibm-plex-sans'];
await mkdir(join(out, 'assets/fonts'), { recursive: true });
for (const name of fonts) {
  const pkg = join(root, 'node_modules/@fontsource-variable', name);
  const file = `${name}-latin-wght-normal.woff2`;
  try {
    await access(join(pkg, 'files', file));
  } catch {
    const msg = `Font ${name} not found. Run \`npm install\` first.`;
    if (process.env.NETLIFY) { console.error(msg); process.exit(1); }
    console.warn(`⚠ ${msg} Text will fall back to a system font in this build.`);
    continue;
  }
  await copyFile(join(pkg, 'files', file), join(out, 'assets/fonts', file));
  await copyFile(join(pkg, 'LICENSE'), join(out, `assets/fonts/${name}-LICENSE.txt`)).catch(() => {});
}

// ---- Favicon: the pivot mark, using the original logo.svg paths, on Ink.
await writeFile(
  join(out, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -16 130 130"><rect x="-14" y="-16" width="130" height="130" fill="#101D29"/><path fill="#FF702E" d="M4 27V4H61A33 33 0 0 1 75 67L98 96H68L30 48H61A10.5 10.5 0 0 0 61 27Z M4 38H20L28 48V96H4Z"/><circle cx="60" cy="37.5" r="6.6" fill="#FFFFFF"/></svg>\n`
);

// ---- Pages
function relativize(html, outFile) {
  const fromDir = posix.dirname(outFile);
  return html.replace(/(href|src|srcset)="([^"]+)"/g, (m, attr, val) => {
    const fix = (u) => {
      if (!u.startsWith('/') || u.startsWith('//')) return u;
      if (u.startsWith('/api/')) return u;
      let [p, hash = ''] = u.split('#');
      let [pathPart, query = ''] = p.split('?');
      if (pathPart.endsWith('/')) pathPart += 'index.html';
      let r = posix.relative(fromDir, pathPart.slice(1)) || 'index.html';
      return r + (query ? `?${query}` : '') + (hash ? `#${hash}` : '');
    };
    if (attr === 'srcset') return `${attr}="${val.split(',').map((s) => { const [u, d] = s.trim().split(/\s+/); return `${fix(u)} ${d || ''}`.trim(); }).join(', ')}"`;
    return `${attr}="${fix(val)}"`;
  }).replace(/url\('\/assets/g, "url('../assets");
}

// /assets is cached for a week, so CSS and JS carry a content hash: returning visitors get the new files at once.
const versioned = {};
for (const f of ['css/site.css', 'js/start.js', 'js/site.js']) {
  const hash = createHash('sha256').update(await readFile(join(root, 'src/assets', f))).digest('hex').slice(0, 10);
  versioned[`"/assets/${f}"`] = `"/assets/${f}?v=${hash}"`;
}

for (const page of pages) {
  let html = page.render();
  for (const [from, to] of Object.entries(versioned)) html = html.replaceAll(from, to);
  if (preview) html = relativize(html, page.out);
  const file = join(out, page.out);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

if (preview) {
  // CSS font url is root-relative; make it relative to assets/css/.
  const cssPath = join(out, 'assets/css/site.css');
  await writeFile(cssPath, (await readFile(cssPath, 'utf8')).replaceAll("url('/assets/fonts/", "url('../fonts/"));
}

// ---- sitemap.xml + robots.txt
const urls = pages.filter((p) => p.path);
const pageDates = JSON.parse(await readFile(datesFile, 'utf8'));
// A page that changed without `npm run dates` gets no date: search engines handle a missing date better than a wrong one.
const lastmod = (p) => {
  const d = pageDates[p.path];
  if (d?.print === fingerprint(p.render())) return `<lastmod>${d.date}</lastmod>`;
  console.warn(`⚠ ${p.path} changed and has no recorded date. Run \`npm run dates\`.`);
  return '';
};
await writeFile(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${site.origin}${p.path}</loc>${lastmod(p)}<priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`
);
// Search engines and AI assistants are welcome. The named agents are listed so nobody has to guess.
const agents = ['*', 'Googlebot', 'Bingbot', 'Google-Extended', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Applebot-Extended'];
await writeFile(join(out, 'robots.txt'), `${agents.map((a) => `User-agent: ${a}`).join('\n')}\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.origin}/sitemap.xml\n`);
await writeFile(join(out, 'llms.txt'), llmsTxt());
await writeFile(join(out, `${site.indexNowKey}.txt`), site.indexNowKey);

console.log(`Built ${pages.length} pages → ${relative(root, out)}/`);
