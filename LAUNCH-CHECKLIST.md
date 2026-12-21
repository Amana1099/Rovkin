# Launch checklist: rovkinrobotics.com

Work top to bottom. Nothing here has been published, bought or connected yet.

## 1. Owner confirmations (before going live)

- [ ] **LLC filing.** The footer and Google business details say "Rovkin Robotics LLC". Before the site goes live, confirm Florida (Sunbiz) has accepted the filing under exactly that name. If the name changes, update `legalName` in `src/site.mjs`.
- [x] **Address.** Confirmed as your office and approved to show publicly. The site labels it "Office" and asks people to call or email before visiting, so it doesn't suggest walk-in hours.
- [x] **Service area.** United States and Canada, based in West Palm Beach. The site doesn't promise on-site visits or response times anywhere.
- [ ] **Canada.** Before quoting Canadian jobs, check import duties, any electrical certification needed (for example CSA), and any cross-border service rules with your accountant or advisor.
- [x] **Robot categories.** Owner confirmed: keep all of them. Original note: The site presents cobots, industrial arms, AMRs/AGVs, four-legged inspection robots, humanoids and robotic prosthetics as *examples to discuss*. Remove any you don't want enquiries about.
- [ ] **Robotic prosthetics.** Confirm you want clinic inquiries at all. If yes, check with an advisor whether reselling medical devices in Florida needs any registration before you respond to them.
- [ ] **Brands, authorizations, certifications.** None are named, by design. Add them only with written verification from the manufacturer. Product pages need verified equipment data.
- [x] **Response time.** The site promises a reply within one business day (contact page, contact sections, confirmation messages). Make sure inquiry emails reach someone every business day, including when Sam is away. Hours shown: Monday to Friday, 9 am to 5 pm Eastern (footer, contact page, contact sections, Google business details).
- [x] **Budget bands on the form** (owner confirmed) (under $25k … over $250k). Adjust them to fit how you price.
- [ ] **Privacy notice** (`/privacy/`). Read it. It describes Netlify + Resend + email-only handling. If you change the email provider, or later add a CRM or analytics, update it **before** the change goes live.
- [ ] **Photos.** The task drawings are simple schematics. Real photos of your own work would be stronger; send them when you have them. Don't use stock robot mascots.
- [ ] **Hero image.** It's labelled "Illustrative image" and doesn't name a model. Keep it that way unless you actually supply that model.

## 2. GitHub + Netlify

- [ ] Push the repo to GitHub (see README).
- [ ] Import it into Netlify. The first deploy builds from `netlify.toml`.
- [ ] Open the `*.netlify.app` URL and click through every page.
- [ ] In **Logs → Functions**, confirm `inquiry` appears. Check that the rate-limit rule is listed for it. Code-based rate limits can depend on your Netlify plan, and the in-function limit still applies if it isn't.

## 3. DNS and HTTPS

- [ ] Netlify → **Domain management → Add a domain**: `rovkinrobotics.com`, and add `www.rovkinrobotics.com` too.
- [ ] Set **rovkinrobotics.com** (apex) as the *primary domain*. `netlify.toml` already 301s `www` to the apex, and all canonical URLs use the apex.
- [ ] At your registrar, either:
  - switch nameservers to Netlify DNS (simplest), **or**
  - keep the registrar's DNS: an apex `A`/`ALIAS` record as Netlify instructs, plus `CNAME www → <site>.netlify.app`.
- [ ] Don't delete existing **MX** records. They carry sam@ email. If you move to Netlify DNS, re-create MX, SPF and any existing TXT records there first.
- [ ] Wait for DNS to propagate. Netlify issues the Let's Encrypt certificate automatically. Then turn on **Force HTTPS**.
- [ ] Check: `http://`, `https://www.` and `https://` all land on `https://rovkinrobotics.com/` with a padlock.

## 4. Verified email sending

- [ ] Create a Resend account and add the domain `rovkinrobotics.com` (or a subdomain such as `mail.rovkinrobotics.com`).
- [ ] Add the DNS records Resend gives you (SPF/`TXT`, DKIM `CNAME`/`TXT`, and the MX on the sending subdomain if asked). Wait until Resend shows **Verified**.
- [ ] Add a DMARC record if you don't have one, starting with `_dmarc  TXT  "v=DMARC1; p=none; rua=mailto:sam@rovkinrobotics.com"`.
- [ ] Create an API key with **sending access** only.
- [ ] In Netlify, set `RESEND_API_KEY`, `INQUIRY_FROM` and `INQUIRY_TO` (scope: Functions), then **redeploy**.
- [ ] Check that `https://rovkinrobotics.com/api/inquiry` returns `{"configured":true}`.

## 5. End-to-end lead tests (on the live domain)

Use a real outside email address and phone, not sam@.

- [ ] **Sales, task preselected:** Home → "Move materials → Start an inquiry". The form opens with Sales + Move materials selected, and shows travel distance and aisle width. Submit. The page says "Thanks. Your inquiry was sent." and the email arrives at sam@ with every field.
- [ ] **Reply-to:** press Reply on that email. It should address the visitor's email, not the website.
- [ ] **Service, repair:** Service & Repairs → "Get service for my robot". Make and model are required. Submit with a phone number only, no email. It arrives.
- [ ] **Maintenance:** Usage and fleet size appear and arrive in the email.
- [ ] **Prosthetics:** the clinic notice shows, and weight and facility fields are hidden.
- [ ] **Validation:** submit empty. Errors are listed, focus moves to the first bad field, and nothing is sent.
- [ ] **Spam folder:** check the first emails didn't land in spam. If they did, re-check SPF, DKIM and DMARC.
- [ ] **Rate limit:** send 6 quick submissions. The later ones are refused, and the page offers email and phone instead.
- [ ] **Fallback:** temporarily remove `RESEND_API_KEY` and redeploy. The form shows the "not switched on" note and opens a pre-filled email. Restore the key and redeploy.
- [ ] **No JavaScript:** disable JavaScript in the browser and submit. You should land on `/contact/sent/`.
- [ ] **Phone and email links** work from a phone: tap the number in the header and the email in the footer.

## 6. Search engines

- [ ] Google Search Console: verify the domain (DNS TXT) and submit `https://rovkinrobotics.com/sitemap.xml`.
- [ ] Bing Webmaster Tools: import from Search Console.
- [ ] Test the home page in Google's Rich Results Test. The Organization markup should validate.
- [ ] Optional: a Google Business Profile at the office address. If you don't want people turning up unannounced, set it up as a **service-area business** and hide the address.

## 7. After launch

- [ ] Re-run the browser QA against the live site: `BASE=https://rovkinrobotics.com node tests/browser-check.cjs`.
- [ ] Put a reminder in your calendar to send a test inquiry once a month.
