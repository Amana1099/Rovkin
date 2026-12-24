// Single source of truth for business facts. Everything here was supplied by the owner.
// Change a value here and every page, the footer, the JSON-LD and the email templates update.

// Canonical addresses must point to a site that answers. On a production build Netlify sets URL to the project's
// primary domain, so canonicals, the sitemap and structured data follow it automatically: the netlify.app address
// until rovkinrobotics.com is connected, then rovkinrobotics.com from the next deploy on.
const env = globalThis.process?.env ?? {};
const DOMAIN = 'https://rovkinrobotics.com';
export const liveOrigin = (e) => (e.NETLIFY && e.CONTEXT === 'production' && /^https:\/\//.test(e.URL || '') ? e.URL.replace(/\/$/, '') : DOMAIN);

export const site = {
  name: 'Rovkin Robotics',
  legalName: 'Rovkin Robotics LLC',
  origin: liveOrigin(env),
  updated: '2026-12-24', // date the content was last reviewed: shown in the sitemap and structured data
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
