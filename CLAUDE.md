# Rovkin Robotics website

Standing rules from the site owner, December 29, 2026. If an older note in this repository disagrees, these win. How the site is built and tested is in README.md.

This repository is public. Keep unreleased work, open questions, agreements and private notes out of it, including commit messages. Before starting, read the private rules for this site in the operations record (`config/standing-rules`).

## All of the owner's sites

- **Going live** (December 31, 2026): changes to this site go live without asking the owner, once QA passes. Order: build, private preview, QA pass, live, live check. Merging to `main` publishes the site, so merge only after the QA pass. Anything the owner is reviewing waits for the owner: check the private rules first.
- **Emails and money** (December 31, 2026): routine emails are fine to send. Spend nothing without the owner's OK.
- **Work self-sufficiently** (December 31, 2026): decide anything the known rules cover, and ask the owner only what truly needs the owner.
- Product images must show the real products. No generic or invented products.
- **No labels on product pictures** (January 1, 2027): captions, alt text and page data describe the product, never how the picture was made.
- **Outdoor pump photo, never use it** (December 31, 2026): the picture of outdoor pump enclosures on red steel frames, seen from above, is off every site for good. Never add it here, under any name.
- **One picture, one place** (December 31, 2026): never use the same image more than once on this site. Each picture appears in exactly one place. Crops and resized copies of the same photo count as the same picture. Never fill a spot by reusing another picture from the site: ask for a new one.
  - **No exceptions** (January 1, 2027): a product's card, its own page and its spec sheet are three separate places. A link card is a separate place from the page it opens. Keep a repeated picture in one place, and ask for a new, unique picture for each other place through the normal picture process. Until it arrives, a link card is text only, and the other places go without a picture. This is settled.
- **SEO, GEO and AEO:** always aim for 10/10, with nationwide coverage (December 31, 2026). Before a site or page goes live, check unique titles and meta descriptions, schema (Organization, Product, FAQPage, BreadcrumbList, and Service or LocalBusiness with areaServed = United States), sitemap.xml, robots.txt, canonicals, image alt text, Open Graph, fast Core Web Vitals, FAQ answers written for AI assistants, and nationwide service wording that is not tied to one city. Report the score after the check. LocalBusiness only where a real address is confirmed. FAQ answers use only published facts.

## This site

- **Address:** 1501 Belvedere Rd, Ste 500-198, West Palm Beach, FL 33406. No "W". It is the company's office. The business data for search engines uses exactly this address, and only the phone number and hours already on the contact page. No map coordinates.
- **Territory for manufacturers** (January 1, 2027): nationwide, across the United States. Never "South Florida" or "South Florida first" as the territory, on any page, in any PDF or in the data for search engines. The West Palm Beach office address stays as it is. This is settled.
- Only makers and models already in `src/content/` appear. Never add a maker without the owner's OK.
- Show only real products, with real specs from the maker's official data sheet first, then the maker's own pages. Leave out any spec that isn't published. Never change a performance figure.
- **Product pictures:** Rovkin Robotics' own branded pictures, in one consistent look, on the pages and in the PDFs. Each one shows the exact real product: check it against the maker's own photos before using it. Never publish a maker's stock photo. This covers every maker, BrainCo included, with no exceptions, and a photo permission noted in README.md doesn't change it. A maker's photo may stand in only on a private preview.
- **Product line** (January 1, 2027): every real model gets its own page in one Rovkin product line, with our own pictures made from the real product references (never the maker's gallery photos), a spec table, key features, indications, downloads and a request-a-quote button. Each page is linked from its category page and from /products/. Category pages show the real product cards, never generic pictures.
  - No prices: "Pricing on request." Availability and shipping are nationwide.
  - Where the brand publishes spec sheets or brochures for the product, its page links to them as downloads.
  - Keep brand and model names. Don't draw attention to where a brand comes from or to dealer status. Never write "official", "authorized" or "exclusive" dealer or distributor, and show no brand logo that suggests a partnership, until the owner confirms an agreement with that maker. Use wording such as "Available through Rovkin Robotics."
  - Batches go live as each passes QA. `src/content/released.json` records the day each product page went live.
- PDFs and spec sheets are Rovkin-branded and keep the maker and model names. A spec sheet has no picture until it has one of its own.
- The home page film stays as it is and runs without a caption. Keep the Pause video button.
- Follow the photo permission and compliance rules in README.md.
