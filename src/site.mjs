// Single source of truth for business facts. Everything here was supplied by the owner.
// Change a value here and every page, the footer, the JSON-LD and the email templates update.

// The one official address. Canonicals, the sitemap, robots.txt, llms.txt, social tags and structured data all use it,
// on every build. Deploy previews use it too, so a preview never presents itself as the original.
export const site = {
  name: 'Rovkin Robotics',
  legalName: 'Rovkin Robotics LLC',
  origin: 'https://rovkinrobotics.com',
  updated: '2026-12-24', // date the content was last reviewed. Each page's own date is in content/page-dates.json (npm run dates)
  contactName: 'Sam',
  phoneDisplay: '561.704.8210',
  phoneE164: '+15617048210',
  email: 'sam@rovkinrobotics.com',
  address: {
    street: '1501 W Belvedere Rd, Ste 500-198',
    city: 'West Palm Beach',
    region: 'FL',
    postal: '33406',
    country: 'US',
  },
  hours: 'Monday to Friday, 9 am to 5 pm Eastern',
};

export const tel = `tel:${site.phoneE164}`;
export const mailto = (subject = '') =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
