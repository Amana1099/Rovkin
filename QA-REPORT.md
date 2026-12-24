# QA report: medical repositioning, 2026-12-24

Results are from `npm test`, `tests/browser-check.cjs` (local build and Netlify deploy preview) and an axe-core scan of the local build.

| Check | Result |
|---|---|
| Unit tests: form endpoint, patient-data guard, claims gate, page copy, redirects | 32 / 32 pass |
| Layout at 375, 768 and 1440 px on all 20 pages: no sideways scroll, no broken images, no script errors | Pass |
| No third-party requests on any page | Pass |
| Internal links (20 pages) and in-page anchors (28) resolve | Pass |
| One `<h1>`, a description and a canonical address per indexable page; result pages and 404 are `noindex` | Pass |
| Unique titles (65 characters or fewer) and descriptions (70 to 165) | Pass |
| Accessibility: axe-core WCAG 2.2 AA and best-practice rules, 18 pages at 390 and 1440 px | 0 violations |
| Keyboard: skip link first, visible focus on every stop, mobile menu opens with Enter and closes with Escape | Pass |
| Form: category preselected from the link, only the relevant fields shown, errors listed, focus moves to the first error | Pass |
| Form: a message with a patient name and date of birth is refused in the browser and on the server, and never forwarded | Pass |
| Form: honest fallback when sending isn't available, and entries kept after a failed send | Pass |
| Form: success only after the server confirms (email provider simulated) | Pass |
| Form: works without JavaScript | Pass |
| Home page layout shift while loading | 0 |
| Netlify preview: old addresses return 301 to the right pages, unknown addresses return 404, security headers present, form endpoint validates | Pass |
| Copy scan: no "FDA approved", partner, dealer, guarantee or superlative claims, and no industrial or warehouse content | Pass |

## Not tested here (see LAUNCH-CHECKLIST.md)

- Real email delivery. The form's email service isn't connected yet, so the site offers a pre-filled email and the phone number instead.
- Links to manufacturers' sites. They were listed, not opened, because this build environment blocks those sites.
- Netlify's own rate limit
- The custom domain and its certificate
- Screen readers and physical phones
