# QA report: build of 2026-12-21

Run before handoff. Results are from `npm test` and `tests/browser-check.cjs` against the local build.

| Check | Result |
|---|---|
| Unit tests for the form endpoint (validation, spam, rate limit, 503 when unconfigured, provider success and failure, cross-origin, no-JS redirect) | 17 / 17 pass |
| Layout at 375, 768 and 1440 px: no horizontal scroll on any of 9 pages | Pass |
| Internal links and in-page anchors resolve | Pass |
| Phone (`tel:`) and email (`mailto:`) links on every page | Pass |
| One `<h1>`, unique title and description, and canonical per indexable page; result pages and 404 are `noindex` | Pass |
| Organization JSON-LD (only owner-supplied facts) on every page | Pass |
| Keyboard: skip link is the first tab stop, logical order, visible focus on every stop | Pass |
| Mobile menu opens with Enter and closes with Escape, with `aria-expanded` kept in sync | Pass |
| Form: task preselected from URL, only relevant fields shown, validation messages, focus moves to the first error | Pass |
| Form: honest fallback when delivery isn't configured (says "not sent", offers a pre-filled email and the phone) | Pass |
| Form: success message only after the server confirms delivery | Pass (endpoint mocked) |
| Without JavaScript: navigation visible, all fields shown, posts to the function and redirects to a result page | Pass |
| Reduced motion: no animations exist, and scroll smoothing is off under `prefers-reduced-motion` | Pass |
| Contrast (WCAG AA): all text pairs measure 5.3:1 to 17:1. Orange on white is used only for decorative bars and underlines | Pass |
| No third-party requests, cookies or trackers; strict CSP in `netlify.toml` | Pass |

## Not testable here (do on the live site; see LAUNCH-CHECKLIST.md)

- Real email delivery through Resend, and whether messages land in spam
- Netlify's platform rate-limit rule (plan-dependent)
- DNS, HTTPS certificate, `www` → apex redirect
- Space Grotesk rendering. The font installs from npm during the Netlify build. The local screenshots show the Arial fallback for headings because this build environment had no network access.
