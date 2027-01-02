// Turns src/content/documents.mjs into tagged PDFs in src/assets/docs/. Run it after changing a document: npm run documents
// Needs Playwright with Chromium. The website build only copies the finished PDFs, so Netlify doesn't need a browser.
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { documents, docPath } from '../src/content/documents.mjs';
import { site } from '../src/site.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const font = async (name) => (await readFile(join(root, `node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`))).toString('base64');
const [head, body, logo] = await Promise.all([font('space-grotesk'), font('ibm-plex-sans'), readFile(join(root, 'src/assets/img/logo-ink.svg'), 'utf8')]);

const css = `
@font-face{font-family:H;src:url(data:font/woff2;base64,${head}) format('woff2');font-weight:300 700}
@font-face{font-family:B;src:url(data:font/woff2;base64,${body}) format('woff2');font-weight:100 700}
@page{size:Letter;margin:13mm 17mm 17mm}
.onepage{font-size:9.8pt;line-height:1.42}.onepage h1{font-size:22pt}.onepage h2{font-size:12.5pt;margin:12pt 0 4pt}.onepage header{margin-bottom:12pt}.onepage .intro{font-size:10.5pt;margin-bottom:6pt}.onepage p{margin-bottom:5pt}.onepage .l li{padding-block:2.4pt}.onepage .l li:before{top:4.6pt}.onepage th,.onepage td{padding:4.6pt 8pt}.onepage .f li{padding-top:11pt}
*{box-sizing:border-box}body{margin:0;font:400 10.5pt/1.5 B;color:#101D29}
header{display:flex;justify-content:space-between;align-items:center;border-bottom:1.5pt solid #101D29;padding-bottom:9pt;margin-bottom:18pt}
header svg{width:120pt;height:auto}header p{margin:0;color:#465663;font-size:9.5pt}
h1{font:600 25pt/1.08 H;letter-spacing:-.03em;margin:0 0 8pt}h2{font:600 14pt/1.2 H;letter-spacing:-.015em;margin:20pt 0 6pt;break-after:avoid}
p{margin:0 0 7pt;max-width:165mm}.intro{font-size:11.5pt;color:#22323F;margin-bottom:14pt}
.f{display:grid;grid-template-columns:1fr 1fr;gap:4pt 22pt;margin:0 0 6pt;padding:0;list-style:none}.f li{border-bottom:.8pt solid #6B7C88;padding:16pt 0 3pt;font-size:9.5pt;color:#465663;break-inside:avoid}
.f.one{grid-template-columns:1fr}
table{width:calc(100% - 1.5pt);border-collapse:collapse;margin:6pt 0 4pt}th,td{border:.8pt solid #9FB0BA;padding:6.5pt 8pt;text-align:left;vertical-align:top;font-size:10pt}thead th{background:#EDF3F5;font-weight:600}tbody th{font-weight:400;width:46%}.w tbody th{width:9%}tr{break-inside:avoid}
.l{list-style:none;margin:0;padding:0}.l li{padding:4pt 0 4pt 19pt;position:relative;break-inside:avoid}.l li:before{content:'';position:absolute;left:0;top:7pt;width:9.5pt;height:9.5pt;border:1.1pt solid #101D29;border-radius:2pt}`;

const block = ([type, a, b]) => {
  if (type === 'h') return `<h2>${esc(a)}</h2>`;
  if (type === 'p') return `<p>${esc(a)}</p>`;
  if (type === 'list') return `<ul class="l">${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (type === 'fields') return `<ul class="f${a.length < 4 && a.some((x) => x.length > 12 || / if$/.test(x)) ? ' one' : ''}">${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  if (type === 'grid') return `<table class="${a[0] === 'Week' ? 'w' : ''}"><thead><tr>${a.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${b.map((x) => `<tr><th scope="row">${esc(x)}</th>${a.slice(1).map(() => '<td>&nbsp;</td>').join('')}</tr>`).join('')}</tbody></table>`;
  throw new Error(`Unknown block ${type}`);
};

await mkdir(join(root, 'src/assets/docs'), { recursive: true });
const browser = await chromium.launch();
await Promise.all(
  documents.map(async (d) => {
    const page = await browser.newPage();
    await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(d.title)} | ${site.name}</title><style>${css}</style></head><body class="${d.onePage ? 'onepage' : ''}"><header>${logo}<p>${esc(d.for)}</p></header><h1>${esc(d.title)}</h1><p class="intro">${esc(d.intro)}</p>${d.blocks.map(block).join('')}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf({
      format: 'Letter', preferCSSPageSize: true, printBackground: true, tagged: true, outline: true, displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: `<div style="width:100%;padding:0 17mm;font:8pt/1.4 Arial;color:#465663;display:flex;justify-content:space-between;align-items:flex-end"><span><b>${site.name}</b>, ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}<br>${site.phoneDisplay}, ${site.email}. Reviewed ${site.updated}.</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`,
    });
    await writeFile(join(root, 'src', docPath(d.slug)), pdf);
    console.log(`${d.slug}: ${Math.round(pdf.length / 1024)} KB`);
  })
);
await browser.close();
