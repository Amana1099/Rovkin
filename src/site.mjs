// Single source of truth for business facts. Everything here was supplied by the owner.
// Change a value here and every page, the footer, the JSON-LD and the email templates update.

export const site = {
  name: 'Rovkin Robotics',
  legalName: 'Rovkin Robotics LLC', // Florida filing in progress (Dec 2026). Confirm acceptance before launch.
  origin: 'https://rovkinrobotics.com', // canonical origin (apex, HTTPS)
  tagline: 'Find the right robot. Keep it running.',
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
  locality: 'West Palm Beach, Florida',
  serviceArea: 'United States and Canada',
  hours: 'Monday to Friday, 9 am to 5 pm Eastern',
};

export const tel = `tel:${site.phoneE164}`;
export const mailto = (subject = '') =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

// Tasks offered on the form. Keys are used in URLs (?task=...) and validated server-side.
export const salesTasks = {
  sort: 'Sort and organize',
  production: 'Support production',
  move: 'Move materials',
  inspect: 'Inspect a facility',
  humanoid: 'Evaluate a humanoid robot',
  prosthetics: 'Robotic prosthetics (clinics)',
  other: 'Something else / not sure',
};

export const serviceNeeds = {
  repair: 'Repair or troubleshooting',
  maintenance: 'Maintenance planning',
};
