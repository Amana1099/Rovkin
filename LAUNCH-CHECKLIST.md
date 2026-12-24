# Launch checklist: rovkinrobotics.com

Technical steps only. This repository is public, so business approvals, credentials and agreements are tracked in a private file.

## 1. Before merging

- [ ] Open the Netlify deploy preview and click through every page on a phone and a computer.
- [ ] Read `/compliance/`, `/manufacturers/` and `/privacy/` closely. They make promises about how Rovkin works.
- [ ] Confirm someone answers inquiries every business day. The site promises a reply within one business day.

## 2. Domain and HTTPS

- [ ] Netlify → **Domain management**: add `rovkinrobotics.com` and `www.rovkinrobotics.com`.
- [ ] Make **rovkinrobotics.com** the primary domain. `netlify.toml` sends `www` to it, and every canonical URL uses it.
- [ ] At the registrar, switch to Netlify DNS or add the records Netlify shows. Keep the existing **MX**, SPF and TXT records, because they carry email.
- [ ] When the certificate is issued, check that `http://`, `https://www.` and `https://` all end at `https://rovkinrobotics.com/`.

## 3. Email delivery for the form

- [ ] Create a Resend account, add the domain, and add the DNS records it gives you. Wait for **Verified**.
- [ ] Create an API key with **sending access** only.
- [ ] In Netlify, set `RESEND_API_KEY`, `INQUIRY_FROM` and `INQUIRY_TO` (scope: Functions), then redeploy.
- [ ] Check that `/api/inquiry` returns `{"configured":true}`.

## 4. Lead tests on the live site

Use an outside email address, not sam@.

- [ ] **Facility:** Lower-limb page → "Ask about this category". The form opens with that category selected. Send it. The page confirms and the email arrives with every field.
- [ ] **Manufacturer:** Manufacturers page → "Discuss a distribution partnership". Send it and check the email.
- [ ] **Reply:** pressing Reply addresses the visitor, not the website.
- [ ] **Patient information:** a message containing "DOB 1/1/1960" is refused.
- [ ] **Empty form:** errors are listed and nothing is sent.
- [ ] **Spam folder:** the first emails didn't land there.
- [ ] **Old addresses:** `/robot-sales/`, `/service-repairs/` and `/maintenance/` go to the new pages.

## 5. Search engines

- [ ] Google Search Console: verify the domain and submit `https://rovkinrobotics.com/sitemap.xml`.
- [ ] Test the home page in Google's Rich Results Test.

## 6. Keep it accurate

- [ ] Every three months: re-check the technology guide and update the "checked in" date on that page.
- [ ] Before a published credential expires: check the official record again and update `src/content/credentials.mjs`. An expired entry stops the build.
