// Compares every picture used on the site with every other one by what it shows, then records the files it compared
// in src/content/pictures.json. Run it after adding or changing a picture: npm run pictures
// It finds copies, other sizes, crops and mirrored copies under any file name. Needs Playwright with Chromium.
// Pictures that were compared before and haven't changed are not compared with each other again. Add -- --all to do so.
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';

const PICTURE = /\/assets\/(?:img|video)\/[\w./-]+?\.(?:webp|jpe?g|png|avif|gif|svg)\b/g;
const BRAND = /^\/assets\/img\/(?:logo|icon|favicon)[\w-]*\.\w+$/; // logo and icons
export const CARD = '/assets/img/og-image.jpg'; // the plain brand card, shared by every page without a picture of its own
export const asset = (src) => new URL(`../src${src}`, import.meta.url);
export const hashOf = (src) => createHash('sha256').update(readFileSync(asset(src))).digest('hex').slice(0, 16);
const RECORD = asset('/content/pictures.json');
/** The files that were compared with each other: { address: hash }. */
export const compared = () => (existsSync(RECORD) ? JSON.parse(readFileSync(RECORD, 'utf8')) : {});
export const picturesIn = (html) => [...new Set([...html.matchAll(PICTURE)].map(([src]) => src))].filter((src) => !BRAND.test(src));
/** "/assets/img/knee-680.webp" → "img/knee". Every size, crop and format of a picture has the same name. */
export const nameOf = (src) => src.replace(/^\/assets\//, '').replace(/\.\w+$/, '').replace(/-(?:\d{3,4}|phone|desktop|small|large|crop|thumb)$/, '');

/** Two pictures with this score or more count as the same one. Tested: 57 copies, crops and mirrored copies scored 0.93 to 1, different pictures at most 0.83. */
export const SAME = 0.9;

/** Looked at side by side: different products of a similar shape on the same plain backdrop. */
const KNEES = ['allux-2', 'c-leg-4', 'genium-x4', 'navii', 'orion3', 'plie-3', 'power-knee', 'quattro', 'rheo-knee-xc'];
const DIFFERENT = new Set([
  ...KNEES.flatMap((a, i) => KNEES.slice(i + 1).map((b) => [a, b])), // nine knees from four makers, each in its own picture
  ['covvi-hand', 'i-limb-quantum'], ['junior-myo', 'navii'], ['iarm', 'navii'],
].map(([a, b]) => `img/models/${a} and img/models/${b}`));

/** Gray pixels, row by row → a picture from which any area can be averaged quickly. */
export function picture(w, h, gray) {
  const sums = new Float64Array((w + 1) * (h + 1));
  for (let y = 0; y < h; y++) for (let x = 0, row = 0; x < w; x++) { row += gray[y * w + x]; sums[(y + 1) * (w + 1) + x + 1] = sums[y * (w + 1) + x + 1] + row; }
  return { w, h, sums };
}
const mirrored = ({ w, h, gray }) => picture(w, h, gray.map((_, i) => gray[i - (i % w) + w - 1 - (i % w)]));

/** Averages an area of a picture into cols × rows cells, then evens out brightness and contrast. */
function cells({ w, h, sums }, x, y, width, height, cols, rows) {
  const at = (px, py) => {
    const x0 = Math.min(w - 1, Math.floor(px)), y0 = Math.min(h - 1, Math.floor(py)), fx = px - x0, fy = py - y0, i = y0 * (w + 1) + x0;
    return (sums[i] * (1 - fx) + sums[i + 1] * fx) * (1 - fy) + (sums[i + w + 1] * (1 - fx) + sums[i + w + 2] * fx) * fy;
  };
  const edge = new Float64Array((cols + 1) * (rows + 1)), out = new Float64Array(cols * rows);
  for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) edge[r * (cols + 1) + c] = at(Math.min(w, x + (c * width) / cols), Math.min(h, y + (r * height) / rows));
  let mean = 0, size = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = r * (cols + 1) + c; mean += out[r * cols + c] = edge[i + cols + 2] - edge[i + 1] - edge[i + cols + 1] + edge[i]; }
  mean /= out.length;
  for (let i = 0; i < out.length; i++) { out[i] -= mean; size += out[i] ** 2; }
  size = Math.sqrt(size) || 1;
  return out.map((v) => v / size);
}
const alike = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0);

/** How well `part` matches the best area of `whole` with its shape, from about a third of the width up to all of it. 1 is a perfect match. */
export function find(whole, part) {
  const grid = (n) => (part.w >= part.h ? [n, Math.max(6, Math.round((n * part.h) / part.w))] : [Math.max(6, Math.round((n * part.w) / part.h)), n]);
  const shape = part.h / part.w, widest = Math.min(whole.w, whole.h / shape);
  // First a rough look everywhere, at every size
  const [cols, rows] = grid(14), rough = cells(part, 0, 0, part.w, part.h, cols, rows), starts = [];
  for (let width = widest; width >= widest * 0.3; width *= 0.88) {
    let best = [-1];
    for (let y = 0; y <= whole.h - width * shape + 0.01; y += (width * shape) / rows) for (let x = 0; x <= whole.w - width + 0.01; x += width / cols) {
      const score = alike(cells(whole, x, y, width, width * shape, cols, rows), rough);
      if (score > best[0]) best = [score, x, y, width];
    }
    starts.push(best);
  }
  starts.sort((a, b) => b[0] - a[0]);
  if (starts[0][0] < 0.7) return starts[0][0];
  // Then line the best candidates up exactly
  const [fineCols, fineRows] = grid(32), fine = cells(part, 0, 0, part.w, part.h, fineCols, fineRows);
  const score = (x, y, width) => (x < 0 || y < 0 || width < 20 || x + width > whole.w + 0.01 || y + width * shape > whole.h + 0.01 ? -1 : alike(cells(whole, x, y, width, width * shape, fineCols, fineRows), fine));
  return Math.max(...starts.slice(0, 6).map(([, x, y, width]) => {
    let now = score(x, y, width);
    for (let step = 8; step > 0.3;) {
      let next = [now];
      for (const dx of [-step, 0, step]) for (const dy of [-step, 0, step]) for (const dw of [-step, 0, step]) { const s = score(x + dx, y + dy, width + dw); if (s > next[0] + 1e-5) next = [s, x + dx, y + dy, width + dw]; }
      if (next.length > 1) [now, x, y, width] = next; else step /= 2;
    }
    return now;
  }));
}

/** Every pair of pictures by score, best first. Each item is { name, w, h, gray }; items with the same name are one picture. Two `done` items are skipped. */
export function compare(items, part = 0, parts = 1) {
  const ready = items.map((p) => ({ name: p.name, done: p.done, plain: picture(p.w, p.h, p.gray), flipped: mirrored(p) })), pairs = new Map();
  let turn = 0;
  for (const a of ready) for (const b of ready) {
    if (a.name === b.name || (a.done && b.done) || turn++ % parts !== part) continue;
    const key = [a.name, b.name].sort().join(' and ');
    pairs.set(key, Math.max(pairs.get(key) ?? -1, find(a.plain, b.plain), find(a.plain, b.flipped)));
  }
  return [...pairs].sort((a, b) => b[1] - a[1]);
}

/** The same comparison, shared among the processor's cores. */
async function compareAll(items) {
  const parts = Math.min(8, availableParallelism()), pairs = new Map();
  const found = await Promise.all(Array.from({ length: parts }, (_, part) => new Promise((resolve, reject) => {
    new Worker(fileURLToPath(import.meta.url), { workerData: { items, part, parts } }).on('message', resolve).on('error', reject);
  })));
  for (const [key, score] of found.flat()) pairs.set(key, Math.max(pairs.get(key) ?? -1, score));
  return [...pairs].sort((a, b) => b[1] - a[1]);
}

/** Opens picture files in a browser and returns each as { w, h, gray }, 240 px on its long side. */
export async function open(files) {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch(), page = await browser.newPage(), out = [];
  for (const file of files) {
    const end = String(file).split('.').pop(), type = { jpg: 'jpeg', svg: 'svg+xml' }[end] || end;
    out.push(await page.evaluate(async (url) => {
      const img = new Image(); img.src = url; await img.decode();
      const scale = 240 / Math.max(img.naturalWidth, img.naturalHeight), canvas = document.createElement('canvas');
      const small = await createImageBitmap(img, { resizeWidth: Math.round(img.naturalWidth * scale), resizeHeight: Math.round(img.naturalHeight * scale), resizeQuality: 'high' });
      const w = (canvas.width = small.width), h = (canvas.height = small.height), ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(small, 0, 0);
      const px = ctx.getImageData(0, 0, w, h).data;
      return { w, h, gray: Array.from({ length: w * h }, (_, i) => Math.round(px[i * 4] * 0.299 + px[i * 4 + 1] * 0.587 + px[i * 4 + 2] * 0.114)) };
    }, `data:image/${type};base64,${readFileSync(file).toString('base64')}`));
  }
  await browser.close();
  return out;
}

async function run() {
  const { pages } = await import('../src/pages.mjs');
  const used = [...new Set(pages.flatMap((p) => picturesIn(p.render())))].filter((src) => src !== CARD).sort();
  const before = process.argv.includes('--all') ? {} : compared(), opened = await open(used.map(asset));
  const items = used.map((src, i) => ({ src, name: nameOf(src), done: before[src] === hashOf(src), ...opened[i] }));
  // Sizes and formats of one picture look alike, so one file for each name and shape is enough, as long as they really do look alike.
  const shapes = new Map(), odd = [];
  for (const item of items) {
    const key = `${item.name} ${(item.w / item.h).toFixed(1)}`, first = shapes.get(key);
    if (!first) { shapes.set(key, item); continue; }
    first.done &&= item.done;
    if (find(picture(first.w, first.h, first.gray), picture(item.w, item.h, item.gray)) < SAME) odd.push(`${item.src} has the name of ${first.src} but shows something else`);
  }
  const pairs = await compareAll([...shapes.values()]), same = pairs.filter(([pair, score]) => score >= SAME && !DIFFERENT.has(pair));
  for (const line of odd) console.error(`✗ ${line}`);
  for (const [pair, score] of same) console.error(`✗ ${pair} show the same picture (${score.toFixed(2)})`);
  if (odd.length || same.length) { console.error('Each picture shows in one place only. Nothing was recorded.'); process.exit(1); }
  writeFileSync(RECORD, `${JSON.stringify(Object.fromEntries(used.map((src) => [src, hashOf(src)])), null, 2)}\n`);
  console.log(`${new Set(items.map((i) => i.name)).size} pictures, ${used.length} files: no two show the same. ${pairs.length ? `Pairs compared now: ${pairs.length}. Closest: ${pairs[0][0]} (${pairs[0][1].toFixed(2)}).` : 'Nothing new to compare.'}`);
}
if (!isMainThread) parentPort.postMessage(compare(workerData.items, workerData.part, workerData.parts));
else if (process.argv[1] === fileURLToPath(import.meta.url)) await run();
