// Single source of truth for business facts. Everything here was supplied by the owner.
// Change a value here and every page, the footer, the JSON-LD and the email templates update.

// The one official address. Canonicals, the sitemap, robots.txt, llms.txt, social tags and structured data all use it,
// on every build. Deploy previews use it too, so a preview never presents itself as the original.
export const site = {
  name: 'Rovkin Robotics',
  legalName: 'Rovkin Robotics LLC',
  origin: 'https://rovkinrobotics.com',
  indexNowKey: '421417c6f64406e06326bfb224f6b7ff', // public by design: search engines read it at /<key>.txt to confirm our IndexNow submissions
  updated: '2026-12-24', // date the content was last reviewed. Each page's own date is in content/page-dates.json (npm run dates)
  contactName: 'Sam',
  phoneDisplay: '561.704.8210',
  phoneE164: '+15617048210',
  email: 'sam@rovkinrobotics.com',
  address: {
    street: '1501 Belvedere Rd, Ste 500-198',
    city: 'West Palm Beach',
    region: 'FL',
    postal: '33406',
    country: 'US',
  },
  hours: 'Monday to Friday, 9 am to 5 pm Eastern',
  // "Talk to Sam" card on the home page and /contact/. Portrait: add src/assets/img/sam.webp (4:5, at least 800x1000).
  // `bio` takes Sam's own words. While it is empty, private previews show the marked placeholder and the public site
  // shows the facts above and nothing else. Never write a bio or credentials for Sam.
  sam: {
    role: 'Your contact at Rovkin Robotics',
    portrait: '/assets/img/sam.webp',
    bio: '',
    placeholder: 'Placeholder bio, to be replaced with Sam’s own words: two or three sentences on background, what clinics can bring, and how a first call goes.',
  },
};

export const tel = `tel:${site.phoneE164}`;
export const mailto = (subject = '') =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
