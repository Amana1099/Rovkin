// llms.txt: a plain-text map of the site for AI assistants. Every line repeats something already on a page.
import { site } from './site.mjs';
import { types, typeCount } from './content/types.mjs';
import { prosthetics, categories } from './content/categories.mjs';
import { services } from './content/services.mjs';
import { guides, guidePath } from './content/guides.mjs';
import { documents, docPath } from './content/documents.mjs';
import { checkedOn } from './content/models.mjs';
import { manufacturers } from './content/manufacturers.mjs';

const link = (path, name, text) => `- [${name}](${site.origin}${path}): ${text}`;

export const llmsTxt = () => `# ${site.name}

> ${site.name} sources and coordinates limb prosthetics and medical robotics for clinics, hospitals and rehabilitation centers. It is based in West Palm Beach, Florida, serves South Florida first, and takes institutional inquiries from across the United States.

Rovkin does not manufacture devices, fit prostheses or treat patients. Patient assessment, device selection, fitting and treatment planning are provided by licensed clinicians. Manufacturers and models are listed for reference. A listing is not a partnership. Product figures come from each maker's own pages and were last checked on or after ${checkedOn}.

Contact: ${site.contactName}, ${site.phoneDisplay}, ${site.email}. Please send no patient information.

## Prosthetics
${Object.values(prosthetics).map((c) => link(c.path, c.nav, c.description)).join('\n')}
${Object.values(types).filter((t) => t.path.startsWith('/prosthetics')).map((t) => link(t.path, t.nav, `${typeCount(t)} models compared. ${t.define[1]}`)).join('\n')}

## Medical robotics
${link('/transport/', 'Transport', 'Patient transfer equipment and hospital delivery robots, and how they differ.')}
${categories.map((c) => link(c.path, c.nav, c.description)).join('\n')}
${Object.values(types).filter((t) => /^\/(rehab|medical-humanoids)/.test(t.path)).map((t) => link(t.path, t.nav, `${typeCount(t)} models compared. ${t.define[1]}`)).join('\n')}

## Guides
${guides.map((g) => link(guidePath(g.slug), g.h1, g.answer)).join('\n')}

## Services
${services.map((s) => link(s.path, s.nav, s.description)).join('\n')}

## Reference
${link('/faq/', 'Questions and answers', 'Short answers about products, compliance, privacy and working with Rovkin.')}
${link('/compliance/', 'Credentials and compliance', 'What each credential proves, who holds it and where to check it.')}
${link('/technology-guide/', 'Maker directory', `Manufacturers and the models compared on this site. Prosthetic makers listed for reference: ${manufacturers.map((m) => m.name).join(', ')}.`)}
${link('/manufacturers/', 'For manufacturers', 'Referral, dealer, territory and pilot arrangements.')}
${documents.map((d) => link(docPath(d.slug), `${d.title} (PDF)`, d.short)).join('\n')}
`;
