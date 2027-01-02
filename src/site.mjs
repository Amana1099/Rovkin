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
  // Who we are, in one paragraph. It is used word for word on the home page, the About page, in the Organization data and
  // in llms.txt, so it has to be true everywhere.
  statement:
    'Rovkin Robotics is a medical robotics and limb prosthetics sourcing company based in West Palm Beach, Florida. It helps licensed prosthetic clinics, hospitals and rehabilitation centers across the United States compare products from different makers, get itemized quotes, and plan delivery and training. It doesn’t make devices, fit them or treat patients.',
  // Official company profiles, as [label, https address]. Only pages the company runs itself.
  profiles: [],
  // Copied from the official record at search.sunbiz.org. Fill in all of it or none of it: the build checks.
  // document: 'L…', filed: 'YYYY-MM-DD', status: as shown on the record, url: link to the record, checked: date it was read
  registration: { document: '', filed: '', status: '', url: '', checked: '' },
  // The owner confirmed on December 29, 2026 that `address` is the company's office. LocalBusiness data uses it exactly as written.
  addressConfirmed: true,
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
    fullName: '', // with `title`: both or neither
    title: '',
    portrait: '/assets/img/sam.webp',
    bio: '',
    placeholder: 'Placeholder bio, to be replaced with Sam’s own words: two or three sentences on background, what clinics can bring, and how a first call goes.',
  },
};

export const tel = `tel:${site.phoneE164}`;
export const mailto = (subject = '') =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;

/** Build gate: company facts are complete and come from an official page, or they are not shown at all. */
export function checkCompany(c, today = new Date().toISOString().slice(0, 10)) {
  const problems = [];
  const date = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && v <= today;
  const r = c.registration;
  if (Object.values(r).some(Boolean)) {
    if (!/^[A-Z]\d{11}$/.test(r.document)) problems.push('registration: the document number is one letter and 11 digits');
    if (!date(r.filed) || !date(r.checked)) problems.push('registration: filed and checked must be past dates');
    if (!r.status) problems.push('registration: add the status shown on the record');
    if (!/^https:\/\/search\.sunbiz\.org\//.test(r.url)) problems.push('registration: link to the record at search.sunbiz.org');
  }
  for (const [label, url] of c.profiles) if (!label || !/^https:\/\//.test(url || '')) problems.push(`profiles: "${label}" needs a label and an https address`);
  if (!c.sam.fullName !== !c.sam.title) problems.push('sam: fill in both fullName and title, or neither');
  if (!c.statement.startsWith(`${c.name} is `)) problems.push(`statement must start with "${c.name} is"`);
  return problems;
}
