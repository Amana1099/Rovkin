// Makes one Rovkin-branded spec sheet (PDF) per model in src/assets/docs/specs/. Run it after changing a model: npm run spec-sheets
// With PRIVATE_PREVIEW=1 it writes to placeholders/specs/ instead.
// The maker's name, the model name and every figure come straight from products.json. Needs Playwright with Chromium.
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile, readdir, unlink } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { factDates, products, sheetSrc, fullName } from '../src/content/products.mjs';
import { kinds } from '../src/content/guide.mjs';
import { site } from '../src/site.mjs';
import { privatePreview } from '../src/media.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const font = async (name) => (await readFile(join(root, `node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`))).toString('base64');
const [head, body, logo] = await Promise.all([font('space-grotesk'), font('ibm-plex-sans'), readFile(join(root, 'src/assets/img/logo.svg'), 'utf8')]);
const a = site.address;

const css = `
@font-face{font-family:H;src:url(data:font/woff2;base64,${head}) format('woff2');font-weight:300 700}
@font-face{font-family:B;src:url(data:font/woff2;base64,${body}) format('woff2');font-weight:100 700}
@page{size:Letter;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{width:216mm;min-height:279mm;display:flex;flex-direction:column;font:400 9.6pt/1.42 B;color:#101D29}
header{background:#101D29;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:8.5mm 16mm}
header svg{width:44mm;height:auto}header p{font:500 10pt/1.3 H;text-align:right;color:#B9C6D0}header p b{display:block;color:#fff;font-weight:600;font-size:11.5pt}
main{flex:1;padding:9mm 16mm 6mm}
.kind{display:inline-block;font-size:8.6pt;font-weight:500;color:#0B6168;border:.6pt solid #0B6168;border-radius:1.2mm;padding:.4mm 2.2mm;margin-bottom:3mm}
h1{font:600 23pt/1.06 H;letter-spacing:-.03em}.by{margin-top:2mm;font-size:10.5pt}.sup{display:inline-block;margin-top:3mm;padding:1.4mm 3mm;background:#FF702E;color:#101D29;font:600 10pt/1.3 H;border-radius:1.2mm}
.text{margin-top:4mm;max-width:150mm}
h2{font:600 13pt/1.2 H;letter-spacing:-.015em;margin:7mm 0 2.4mm}
table{width:100%;border-collapse:collapse}th,td{text-align:left;vertical-align:top;padding:1.75mm 5mm 1.75mm 0;border-top:.6pt solid #C9D5DB}tr:last-child>*{border-bottom:.6pt solid #C9D5DB}th{width:34%;font-weight:600}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:0 9mm}ul{padding-left:4.4mm}li{margin:.9mm 0}li::marker{color:#FF702E}
.note{margin-top:3.4mm;font-size:8pt;line-height:1.42;color:#465663}
.tight{font-size:8.9pt}.tight th,.tight td{padding-block:1.15mm}.tight h2{margin-top:5mm}
.small main{padding-top:6mm;padding-bottom:3mm}.small header{padding-block:6mm}.small h1{font-size:19pt}.small h2{margin:3.6mm 0 1.4mm;font-size:12pt}.small .sup{margin-top:2mm}.small .text{margin-top:2.4mm}.small footer{padding-block:3.6mm}.small.tight th,.small.tight td{padding-block:.85mm}.small li{margin:.5mm 0}.small .note{margin-top:2mm;font-size:7.4pt}
.tiny{font-size:8.1pt}
.two{display:grid;grid-template-columns:1fr 1fr;gap:0 8mm;align-items:start}.two th{width:38%}.two th,.two td{padding-right:3mm}
footer{background:#EDF3F5;border-top:1.4mm solid #FF702E;padding:5.4mm 16mm 6mm;display:grid;grid-template-columns:1fr 1fr 1fr;gap:6mm;font-size:8.8pt;line-height:1.45}
footer b{display:block;font:600 10pt/1.3 H;margin-bottom:.6mm}footer a{color:#0B6168;text-decoration:none}`;

const table = (rows) => `<table>${rows.map(([l, v]) => `<tr><th scope="row">${esc(l)}</th><td>${esc(v)}</td></tr>`).join('')}</table>`;
// Long lists go side by side, split where both halves are about the same height.
const halves = (rows) => {
  const lines = rows.map(([l, v]) => Math.max(Math.ceil(l.length / 20), Math.ceil(v.length / 34)) + 0.6);
  const half = lines.reduce((x, y) => x + y, 0) / 2;
  let n = 0;
  for (let sum = 0; n < rows.length && sum + lines[n] / 2 < half; n++) sum += lines[n];
  return `<div class="two">${table(rows.slice(0, n))}${table(rows.slice(n))}</div>`;
};

const html = async (p, layout) => {
  // No picture: the model's picture belongs to its page, and a sheet is a separate place.
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(fullName(p))} spec sheet | ${site.name}</title><style>${css}</style></head><body class="${['', 'tight', 'tight', 'tight small', 'tight small tiny'][layout]}">
<header>${logo}<p><b>Product specification sheet</b>${esc(p.page.nav)}</p></header>
<main><div><p class="kind">${esc(kinds[p.kind])}</p><h1>${esc(p.name)}</h1><p class="by">${esc(p.noun)} by <b>${esc(p.makerLine)}</b>${p.article ? `<br>Item: ${esc(p.article)}` : ''}</p><p class="sup">${p.us === 'sold' ? 'Available' : 'Quotes'} through ${site.name}</p><p class="text">${p.text.replace(/<[^>]+>/g, '')}</p></div>
${p.features.length ? `<div class="pair"><div><h2>Key features</h2><ul>${p.features.slice(0, 5).map(([x]) => `<li>${esc(x)}</li>`).join('')}</ul></div>${p.indications.length ? `<div><h2>Indications and use</h2><ul>${p.indications.slice(0, 5).map(([x]) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}</div>` : ''}
<h2>Specifications</h2>${layout >= 2 ? halves(p.specs) : table(p.specs)}
<p class="note">Figures are ${esc(p.maker)}’s own, copied unchanged from its published pages and data sheets, ${factDates(p)}. Anything the maker doesn’t publish is left out. Confirm the current figures, US availability and regulatory status for your intended use before ordering. Device selection, fitting and use stay with licensed clinicians and trained staff. The name ${esc(p.name)} belongs to ${esc(p.maker)}.</p></main>
<footer><div><b>${site.name}</b>${esc(a.street)}<br>${a.city}, ${a.region} ${a.postal}</div><div><b>Pricing and availability</b><a href="tel:${site.phoneDisplay.replace(/\D/g, '')}">${site.phoneDisplay}</a><br><a href="mailto:${site.email}">${site.email}</a></div><div><b>This product online</b><a href="${site.origin}${p.path}">${site.origin.replace('https://', '')}${p.path}</a></div></footer>
</body></html>`;
};

// The public site has a sheet for each released page. A private preview has one for every model sold in the US.
const list = products.filter((p) => !p.usSalesEnded && (p.live || privatePreview));
const dir = join(root, privatePreview ? 'placeholders/specs' : 'src/assets/docs/specs');
await mkdir(dir, { recursive: true });
const keep = new Set(list.map((p) => sheetSrc(p).split('/').at(-1)));
for (const f of await readdir(dir)) if (!keep.has(f)) await unlink(join(dir, f));
const only = process.argv.slice(2);
const todo = list.filter((p) => !only.length || only.includes(p.id));
const onePage = 1055; // height of a Letter page in the browser, in pixels
const browser = await chromium.launch();
const work = async () => {
  const page = await browser.newPage();
  for (let p; (p = todo.shift()); ) {
    let height;
    for (const layout of [0, 1, 2, 3, 4]) {
      await page.setContent(await html(p, layout));
      await page.evaluate(() => document.fonts.ready);
      await page.emulateMedia({ media: 'print' });
      height = await page.evaluate(() => document.body.getBoundingClientRect().height);
      if (height <= onePage) break;
    }
    if (height > onePage) console.warn(`⚠ ${p.id}: longer than one page (${Math.round(height)})`);
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
    await writeFile(join(dir, sheetSrc(p).split('/').at(-1)), pdf);
  }
};
await Promise.all([work(), work(), work(), work()]);
await browser.close();
console.log(`${only.length || list.length} spec sheets written to ${privatePreview ? 'placeholders/specs' : 'src/assets/docs/specs'}/`);
