# Launch checklist: rovkinrobotics.com

Technical steps only. This repository is public, so business approvals, credentials and agreements are tracked in a private file.

## 1. Before merging

- [ ] Open the Netlify deploy preview and click through every page on a phone and a computer.
- [ ] Read `/compliance/`, `/manufacturers/` and `/privacy/` closely. They make promises about how Rovkin works.
- [ ] Confirm someone answers inquiries every business day. The site promises a reply within one business day.

## 2. Domain and HTTPS

- [x] Netlify: `rovkinrobotics.com` is the primary domain of the `rovkin-robotics` project.
- [x] The site's code uses `https://rovkinrobotics.com` everywhere, and `netlify.toml` redirects `www` and the old `rovkin-robotics.netlify.app` address to it.
- [ ] Netlify → **Domain management**: check that `www.rovkinrobotics.com` is listed too and has a DNS record. The redirect only works once it does.
- [ ] Email for `@rovkinrobotics.com`: check that the domain has **MX** records from your email provider and that a test message to sam@ arrives. Never remove MX, SPF or TXT records you didn't add for the website.
- [ ] Check that `http://`, `https://www.` and `https://` all end at `https://rovkinrobotics.com/`.

## 3. Delivery for the form (Formspree)

- [ ] In Formspree, create the project **Rovkin Robotics** and the form **Rovkin Robotics — Website Inquiries**. Don't reuse another company's form.
- [ ] Send notifications to `inquiries@rovkinrobotics.com` and confirm that address from its email.
- [ ] In Google Workspace, check that the group has both recipients, accepts mail from outside the organization, and doesn't hold it for review.
- [ ] In the form's settings, turn reCAPTCHA off. If you restrict it to a domain, use `rovkinrobotics.com`.
- [ ] Check that Formspree's usage notices go to an inbox someone reads. The free plan covers 50 inquiries a month. Over that, inquiries are held without an email.
- [ ] In Netlify, set `FORMSPREE_ENDPOINT` (scope: Functions, production only), then redeploy.
- [ ] Check that `/api/inquiry` returns `{"configured":true}`.
- [ ] After the live test passes, remove the unused `INQUIRY_FROM`, `INQUIRY_TO` and `RESEND_API_KEY` from Netlify.

## 4. Lead tests on the live site

Use an outside email address, not sam@.

- [ ] **Facility:** Lower-limb page → "Ask about this category". The form opens with that category selected. Send it. The page confirms, Formspree records it once, and both inboxes get it with every field.
- [ ] **Manufacturer:** Manufacturers page → "Discuss a distribution partnership". Send it and check the email.
- [ ] **Reply:** in both inboxes, pressing Reply addresses the visitor, not the website or the group.
- [ ] **Patient information:** a message containing "DOB 1/1/1960" is refused.
- [ ] **Double click:** pressing Send twice delivers one inquiry.
- [ ] **Empty form:** errors are listed and nothing is sent.
- [ ] **Spam folder:** the first emails didn't land there.
- [ ] **Old addresses:** `/robot-sales/`, `/service-repairs/` and `/maintenance/` go to the new pages.

## 5. Search engines

The site itself is ready to be read. These steps get it found. None of them can promise a ranking or a mention by an AI assistant.

Do these once the domain works, in this order:

- [ ] **Google Search Console:** verify the domain and submit `https://rovkinrobotics.com/sitemap.xml`. Request indexing for the home page, `/prosthetics/`, the product type pages and the guides.
- [ ] **Bing Webmaster Tools:** import the site from Search Console and submit the same sitemap. Bing's index also feeds other assistants, so don't skip it.
- [ ] **Rich Results Test:** run the home page, one product type page and one guide.
- [ ] **Google Business Profile:** create or claim it. Name, address and phone must match the website exactly.
- [ ] **LinkedIn company page:** same name, address, phone and one-sentence description as the website. Link to the site.
- [ ] **Links from others:** ask manufacturers with a signed agreement to list Rovkin on their dealer or partner page. Join the local chamber of commerce and relevant trade directories. Links and mentions on other sites matter more than anything left to do on this one.
- [ ] **Add those profile addresses** to `sameAs` in `orgJsonLd` (`src/partials.mjs`) so search engines connect them.

Every month:

- [ ] In Search Console, look at the questions people searched for. If one isn't answered on the site, add it to `src/content/faqs.mjs` or write a guide.
- [ ] Ask ChatGPT, Claude, Gemini and Perplexity the same five buyer questions and note whether Rovkin or its pages are cited.

## 6. Keep it accurate

- [ ] Every three months: re-check the models in `src/content/models.mjs` against the makers' pages, then update `checkedOn` there. The date shows on every product page.
- [ ] Every six months: re-check each guide's sources and update its `updated` date. Medicare policy and FDA pages change.
- [ ] Before a published credential expires: check the official record again and update `src/content/credentials.mjs`. An expired entry stops the build.
