// Records when each page's content last changed. The sitemap and structured data use these dates.
// Usage: npm run dates    (after changing content, before committing; a unit test fails if it was forgotten)
// A page's date moves only when its words, links or pictures change. Menu, footer and styling changes don't count.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export const datesFile = new URL('../src/content/page-dates.json', import.meta.url);

/** A short code for what a visitor can read, follow or see on the page. */
export function fingerprint(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  const parts = [
    html.match(/<title>(.*?)<\/title>/)[1],
    html.match(/<meta name="description" content="([^"]*)"/)[1],
    main.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
    ...[...main.matchAll(/\s(?:href|src|alt)="([^"]*)"/g)].map((m) => m[1]),
  ];
  return createHash('sha256').update(parts.join('\n')).digest('hex').slice(0, 12);
}

/** Keeps the date of every unchanged page and gives changed or new pages the date `today`. */
export function updateDates(pages, old, today) {
  return Object.fromEntries(pages.filter((p) => p.path).map((p) => {
    const print = fingerprint(p.render());
    return [p.path, old[p.path]?.print === print ? old[p.path] : { date: today, print }];
  }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { pages } = await import('../src/pages.mjs');
  const old = JSON.parse(await readFile(datesFile, 'utf8').catch(() => '{}'));
  const next = updateDates(pages, old, new Date().toISOString().slice(0, 10));
  await writeFile(datesFile, `${JSON.stringify(next, null, 1)}\n`);
  const changed = Object.keys(next).filter((k) => old[k]?.date !== next[k].date || old[k]?.print !== next[k].print);
  console.log(changed.length ? `New date for: ${changed.join(', ')}` : 'No page content changed. All dates kept.');
}
