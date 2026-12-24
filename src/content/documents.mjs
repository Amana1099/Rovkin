// Printable documents. scripts/documents.mjs turns these into tagged PDFs in src/assets/docs/.
// Block types: p, h, list (tick boxes), fields (label plus writing line), grid (table with empty cells to fill in).
import { site } from '../site.mjs';

export const documents = [
  {
    slug: 'equipment-evaluation-scorecard', onePage: true, title: 'Equipment evaluation scorecard', for: 'Clinical, biomedical and procurement teams', img: 'transfer',
    short: 'Score up to three products on the same twelve points after a demonstration or trial.',
    intro: 'Use one copy per person, filled in straight after the demonstration. Score each line from 1 (poor) to 5 (excellent). Compare scores before you discuss them.',
    blocks: [
      ['fields', ['Your name and role', 'Department', 'Date', 'Task we tested']],
      ['grid', ['Score 1 to 5', 'Product A', 'Product B', 'Product C'], ['Does the job we bought it for', 'Fits our space and surfaces', 'Safe for our patients’ size and weight', 'Easy to set up under time pressure', 'Easy to clean between patients', 'Clear alarms and emergency stop', 'Works through a power or network failure', 'Training we can realistically complete', 'Fits our existing equipment', 'Data and network security answers', 'Service, loaner and warranty terms', 'Would I use it on a busy shift?', 'Total out of 60']],
      ['h', 'Before anyone signs'],
      ['list', ['The FDA record, or the exemption, matches the exact model and our intended use', 'Instructions for use and cleaning list received', 'Biomedical engineering and infection prevention have reviewed it', 'IT has reviewed the security disclosure, if it connects to anything', 'Service contract, consumables and training are on the quote as separate lines']],
      ['fields', ['Biggest concern', 'What would change your mind']],
    ],
  },
  {
    slug: 'clinic-sourcing-worksheet', title: 'Prosthetic clinic sourcing worksheet', for: 'Licensed prosthetic and orthotic clinics', img: 'knee',
    short: 'The details to gather before you ask for a quote on a hand, knee, foot or component.',
    intro: 'Fill in what you know and leave the rest blank. Please don’t write a patient’s name, date of birth, diagnosis or record number anywhere on this sheet.',
    blocks: [
      ['h', 'Your clinic'],
      ['fields', ['Clinic name and location', 'Contact and role', 'Manufacturer accounts you already hold', 'Product trainings your clinicians have completed']],
      ['h', 'What you need'],
      ['list', ['Hand or hook', 'Wrist or elbow', 'Partial-hand or finger device', 'Knee', 'Ankle or foot', 'Liner or suspension', 'Control system, battery or charger', 'Other component']],
      ['fields', ['Models you are considering', 'Quantity and date needed']],
      ['h', 'Numbers that narrow the list'],
      ['grid', ['Requirement', 'Your figure', 'Notes'], ['User weight range', 'Functional level (lower limb)', 'Build height or clearance', 'Hand or foot size and side', 'Water or dust exposure', 'Existing socket, wrist or adapter', 'Payer or purchasing limits']],
      ['h', 'Ask every maker'],
      ['list', ['Can our clinic open an account, and what training comes first?', 'What is the lead time today?', 'What are the trial and return terms?', 'What does the warranty exclude, and are loaners included?', 'Does the warranty hold with other brands’ components?']],
    ],
  },
  {
    slug: 'robot-pilot-plan', title: 'Hospital robot pilot plan', for: 'Operations, innovation, IT and safety teams', img: 'delivery',
    short: 'A two-page plan for testing a delivery robot or humanoid on one nonclinical task.',
    intro: 'Complete this before a robot arrives on site. If a line can’t be filled in, the pilot isn’t ready to start.',
    blocks: [
      ['fields', ['Task being tested', 'Unit or route', 'Pilot owner', 'Supervisor on each shift', 'Start date and review date']],
      ['h', 'Baseline, measured before the pilot'],
      ['grid', ['Measure', 'Today', 'Target', 'Result'], ['Trips per shift', 'Minutes per trip', 'Late or lost deliveries', 'Staff time spent']],
      ['h', 'Reviews to clear first'],
      ['list', ['Elevators and automatic doors surveyed', 'IT security reviewed, with a separate network segment agreed', 'Camera and data storage rules agreed', 'Pharmacy and lab custody rules agreed, if they are involved', 'Infection prevention approved the cleaner and schedule', 'Fire alarm and emergency code behavior agreed', 'Manual backup route confirmed']],
      ['h', 'Decide in advance'],
      ['fields', ['Expand if', 'Adjust if', 'Stop if']],
      ['h', 'Weekly log'],
      ['grid', ['Week', 'Trips', 'Stops or rescues', 'Near misses', 'Staff comments'], ['1', '2', '3', '4', '5', '6', '7', '8']],
    ],
  },
  {
    slug: 'manufacturer-partnership-overview', onePage: true, title: 'Manufacturer partnership overview', for: 'Makers of prosthetics and medical robotics', img: 'arm',
    short: 'Who we serve, how an arrangement can work, and what we need from you to begin.',
    intro: `Rovkin Robotics sources and coordinates limb prosthetics and medical robotics for healthcare facilities. We are based in West Palm Beach, Florida. This page explains how a manufacturer can work with us.`,
    blocks: [
      ['h', 'Who we focus on'],
      ['p', 'Prosthetic and orthotic clinics, hospitals, rehabilitation centers, orthopedic and therapy practices, veterans’ care facilities and senior living. South Florida first, with institutional inquiries from across the United States.'],
      ['h', 'Ways to work together'],
      ['p', 'Referral. We introduce qualified clinics and facilities. You sell, contract and support directly.'],
      ['p', 'Dealer or reseller. We quote and coordinate orders on your terms and price rules.'],
      ['p', 'Territory distribution. We represent a product line in an agreed area, with shared goals.'],
      ['p', 'Demonstrations and pilots. We find sites, prepare the evaluation and gather feedback.'],
      ['h', 'How your products are presented'],
      ['p', 'Names, logos and images appear only with your written permission. Claims match your approved labeling. We call a company a partner only after an agreement is signed. Clinical questions go to licensed clinicians or to your clinical team, and complaints and safety reports are passed to you promptly.'],
      ['h', 'To begin, please send'],
      ['list', ['Product list with regulatory records and labeling', 'Who may buy: account and eligibility rules', 'Territory, pricing terms, lead times and minimum orders', 'Training, demonstration units and service certification', 'Warranty, returns, liability and insurance requirements', 'Approved images and written permission to use them']],
      ['h', 'Contact'],
      ['p', `${site.contactName}, ${site.name}. Phone ${site.phoneDisplay}. Email ${site.email}. ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postal}.`],
    ],
  },
];
export const docPath = (slug) => `/assets/docs/rovkin-${slug}.pdf`;
export const docBySlug = Object.fromEntries(documents.map((d) => [d.slug, d]));
