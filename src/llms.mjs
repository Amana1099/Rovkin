// llms.txt: a plain-text map of the site for AI assistants. Every line repeats something already on a page.
import { site } from './site.mjs';
import { types, typeCount } from './content/types.mjs';
import { prosthetics, categories } from './content/categories.mjs';
import { services } from './content/services.mjs';
import { guides, guidePath } from './content/guides.mjs';
import { buyers, NEEDED } from './content/buyers.mjs';
import { documents, docPath } from './content/documents.mjs';
import { checkedOn } from './content/models.mjs';
import { livePages, fullName } from './content/products.mjs';
import { manufacturers } from './content/manufacturers.mjs';

const link = (path, name, text) => `- [${name}](${site.origin}${path}): ${text}`;

export const llmsTxt = () => `# ${site.name}

> ${site.statement}

Patient assessment, device selection, fitting and treatment planning are provided by licensed clinicians. Pricing is on request. Product figures come from each maker's own pages and were last checked on or after ${checkedOn}.

Contact: ${site.contactName}, ${site.phoneDisplay}, ${site.email}. Please send no patient information.

## Prosthetics
${Object.values(prosthetics).map((c) => link(c.path, c.nav, c.description)).join('\n')}
${Object.values(types).filter((t) => t.path.startsWith('/prosthetics')).map((t) => link(t.path, t.nav, `${typeCount(t)} models compared. ${t.define[1]}`)).join('\n')}

## Medical robotics
${link('/transport/', 'Transport', 'Patient transfer equipment and hospital delivery robots, and how they differ.')}
${categories.map((c) => link(c.path, c.nav, c.description)).join('\n')}
${Object.values(types).filter((t) => /^\/(rehab|medical-humanoids)/.test(t.path)).map((t) => link(t.path, t.nav, `${typeCount(t)} models compared. ${t.define[1]}`)).join('\n')}

## Product line
${link('/products/', 'Product line', 'Every model with its published specifications. Pricing on request, shipping nationwide.')}
${livePages.map((p) => `- [${fullName(p)}](${site.origin}${p.path}): ${p.noun}. ${p.specs.slice(0, 3).map(([l, v]) => `${l}: ${v}`).join('. ')}.`).join('\n')}

## Guides
${guides.map((g) => link(guidePath(g.slug), g.h1, g.answer)).join('\n')}

${buyers.length ? `## How to buy\n${buyers.map((b) => link(b.path, b.h1, b.answer.replace(NEEDED, ''))).join('\n')}\n\n` : ''}## Services
${services.map((s) => link(s.path, s.nav, s.description)).join('\n')}

## Reference
${link('/faq/', 'Questions and answers', 'Short answers about products, compliance, privacy and working with Rovkin.')}
${link('/compliance/', 'Credentials and compliance', 'What each credential proves, who holds it and where to check it.')}
${link('/technology-guide/', 'Maker directory', `Manufacturers and the models compared on this site. Prosthetic makers: ${manufacturers.map((m) => m.name).join(', ')}.`)}
${link('/manufacturers/', 'For manufacturers', 'Referral, dealer, territory and pilot arrangements.')}
${documents.map((d) => link(docPath(d.slug), `${d.title} (PDF)`, d.short)).join('\n')}
`;
