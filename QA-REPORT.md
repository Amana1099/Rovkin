# QA report: medical repositioning, 2026-12-24

Results are from `npm test`, `tests/browser-check.cjs` (local build and Netlify deploy preview) and an axe-core scan of the local build.

| Check | Result |
|---|---|
| Unit tests: form endpoint, patient-data guard, claims gate, models, structured data, page copy, redirects | 36 / 36 pass |
| Layout at 375, 768 and 1440 px on all 44 pages: no sideways scroll, no broken images, no script errors | Pass |
| No third-party requests on any page | Pass |
| Internal links (48) and in-page anchors (175) resolve | Pass |
| One `<h1>`, a description and a canonical address per indexable page; result pages and 404 are `noindex` | Pass |
| Unique titles (65 characters or fewer) and descriptions (70 to 165) | Pass |
| Structured data parses, every question and answer in it is visible on the page, and no Product data is used | Pass |
| Every guide opens with a short answer and links to at least two sources | Pass |
| Accessibility: axe-core WCAG 2.2 AA and best-practice rules, 42 pages at 390 and 1440 px, with a menu and all questions open | 0 violations |
| Menus: open by mouse, keyboard and touch, one at a time, stay on screen, close with Escape and return focus | Pass |
| Home film: starts muted, loops from end to start, pauses and plays, restarts after the browser stops it and after quick scrolling, phones get the phone version, and reduced motion gets a still picture | Pass |
| Text over the home film: lowest contrast in 17 moments of the film at six widths from 1010 to 2560 px | 5.7 to 1 (large heading), 10.9 to 1 (other text) |
| Keyboard: skip link first, visible focus on every stop, mobile menu opens with Enter and closes with Escape | Pass |
| Form: category and model name carried over from the link, only the relevant fields shown, errors listed, focus moves to the first error | Pass |
| Form: a message with a patient name and date of birth is refused in the browser and on the server, and never forwarded | Pass |
| Form on phone, tablet and desktop: success only after Formspree confirms (simulated), and clear messages for a refusal, a rate limit, no answer and a lost connection, with entries kept and Try again (2026-12-25) | Pass |
| Form: a double click, a repeat and a retry after a timeout deliver one inquiry (2026-12-25) | Pass |
| All 89 different links to the form open the right path, category and request (2026-12-25) | Pass |
| Form and navigation work without JavaScript | Pass |
| Netlify preview: old addresses return 301 to the right pages, unknown addresses return 404, security headers present, form endpoint validates | Pass |
| Copy scan: no "FDA approved", partner, dealer, guarantee or superlative claims, and no industrial or warehouse content | Pass |

BrainCo and BrainRobotics figures were read on the makers' own pages on 2026-12-24. Other product figures were taken from the manufacturers' pages as shown in search results that day. A figure that differed between a maker's pages was left out.

## Not tested here (see LAUNCH-CHECKLIST.md)

- Real delivery through Formspree. The form's address isn't set yet, so the tests use a stand-in and the live site says that sending isn't available.
- Links to manufacturers' sites, except BrainCo and BrainRobotics. They were listed, not opened, because this build environment blocks those sites.
- Search rankings and AI assistant answers. Both depend on indexing after launch.
- Netlify's own rate limit
- The custom domain and its certificate
- Screen readers and physical phones, including iPhone Low Power Mode, where the still picture should replace the film
