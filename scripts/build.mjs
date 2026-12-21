// Zero-dependency static build: renders pages to dist/, copies assets, writes sitemap and robots.
// Usage: node scripts/build.mjs            (production build, root-relative links)
//        node scripts/build.mjs --preview  (file-relative links so dist-preview/ opens anywhere)
import { mkdir, writeFile, cp, rm, copyFile, access } from 'node:fs/promises';
import { dirname, join, relative, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../src/pages.mjs';
import { site } from '../src/site.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const preview = process.argv.includes('--preview');
const out = join(root, preview ? 'dist-preview' : 'dist');
const today = new Date().toISOString().slice(0, 10);

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
// Keep hero.png in the repo as the original, but don't ship 1.8 MB nobody requests.
await rm(join(out, 'assets/img/hero.png'), { force: true });

// ---- Self-hosted Space Grotesk (from the @fontsource-variable/space-grotesk npm package)
const fontSrc = join(root, 'node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2');
await mkdir(join(out, 'assets/fonts'), { recursive: true });
try {
  await access(fontSrc);
  await copyFile(fontSrc, join(out, 'assets/fonts/space-grotesk-latin-wght-normal.woff2'));
  await copyFile(join(root, 'node_modules/@fontsource-variable/space-grotesk/LICENSE'), join(out, 'assets/fonts/OFL-LICENSE.txt')).catch(() => {});
} catch {
  const msg = 'Space Grotesk font not found. Run `npm install` first.';
  if (process.env.NETLIFY) { console.error(msg); process.exit(1); }
  console.warn(`⚠ ${msg} Headings will fall back to Arial in this build.`);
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

for (const page of pages) {
  let html = page.render().replace('BUILD_DATE', today);
  if (preview) html = relativize(html, page.out);
  const file = join(out, page.out);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

if (preview) {
  // CSS font url is root-relative; make it relative to assets/css/.
  const { readFile } = await import('node:fs/promises');
  const cssPath = join(out, 'assets/css/site.css');
  await writeFile(cssPath, (await readFile(cssPath, 'utf8')).replaceAll("url('/assets/fonts/", "url('../fonts/"));
}

// ---- sitemap.xml + robots.txt
const urls = pages.filter((p) => p.path);
await writeFile(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${site.origin}${p.path}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`
);
await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.origin}/sitemap.xml\n`);

console.log(`Built ${pages.length} pages → ${relative(root, out)}/`);
