// Pages for the people who buy: how a clinic or hospital gets a product, from whom, and in what order.
// The product pages compare models. These pages must not repeat them: they link there.
//
// - The table of makers and models is built from models.mjs (`groups`), so it can't drift from the catalog.
// - `answer` opens the page: 60 words or fewer, saying what Rovkin does and where it is based.
// - `sections` hold text (`html`), a `table`, or both. Every outside fact in them needs a link in `sources`.
// - A fact we don't have yet is written {{NEEDED: what}}. A private preview shows it marked. A public build stops.
import { site, tel } from '../site.mjs';
import { countModels, countMakers } from './models.mjs';
import { word } from './types.mjs';
import { productById, hasPage } from './products.mjs';
import { privatePreview } from '../media.mjs';

const model = (id, name) => (hasPage(productById[id]) ? `<a href="${productById[id].path}">${name}</a>` : name);

// Pages wait here until they are released: add the key to `ready` once the page has passed its checks. A private build shows them all.
const US = { '@type': 'Country', name: 'United States' };

const ready = ['hands', 'knees', 'rehab', 'hospital'];
const all = [
  {
    key: 'hands', path: '/prosthetics/bionic-hand-suppliers/', hub: 'upper', category: 'upper-limb', groups: ['hands'],
    nav: 'Bionic hand suppliers', short: 'Who sells to clinics, what makers ask for first, and what to have ready.',
    title: 'Bionic Hand Suppliers for US Prosthetic Clinics | Rovkin',
    description: 'How prosthetic clinics across the United States get bionic hands, what makers ask for first, and how Rovkin Robotics compares and quotes them.',
    h1: 'Bionic hand suppliers for US prosthetic clinics',
    answer: `A prosthetic clinic can get a bionic hand from the maker, or from a supplier that quotes several makers at once. Rovkin Robotics, based in West Palm Beach, Florida, supplies clinics nationwide. We compare hands from ${word(countMakers('hands'))} makers, put them on one itemized quote and ship across the United States. We don’t fit devices.`,
    service: 'Bionic hand supply for US prosthetic clinics', area: US,
    makersTitle: 'Who makes the hands we compare',
    makersLead: 'Each link opens the published size, weight, grips and water rating.',
    sections: [
      {
        h2: 'What makers ask a clinic for first',
        html: '<p>Each maker sets its own rules, and one missing course can hold up an order. These are the published ones we could confirm. For the rest, we ask.</p>',
        table: {
          cols: ['Maker', 'What its own pages say', 'Ask before you order'],
          rows: [
            ['TASKA Prosthetics', 'Only a certified prosthetist can fit the hand. The clinician has to be trained and certified first, and TASKA runs the courses.', 'Who takes your order today, and who will handle U.S. support, repairs and training over the warranty period.'],
            ['Össur', 'Its product courses may be required before an order can be processed.', 'Which course applies to the i-Limb model you want.'],
            ['Open Bionics', 'It has its own clinic in Orlando and refers people to partner clinics elsewhere.', 'Whether your clinic can become a partner, and for which model.'],
            ['BrainCo', 'Two editions, with eight or two electrodes, each for its own levels of limb loss.', 'U.S. availability and the FDA record, before anything else.'],
          ],
        },
      },
      {
        h2: 'What to have ready',
        html: '<ul><li>Side and hand size</li><li>The wrist and battery already in the socket</li><li>Whether the hand will meet water, dust or heavy work</li><li>Your budget range and the date you need it</li></ul><p>Leave out the patient’s name, date of birth, diagnosis and record number.</p><p>Some states license prosthetists and others don’t. Keep your state license, if your state issues one, and any ABC or BOC certificate to hand. A maker may ask for them when it opens your account.</p>',
      },
    ],
    roles: [
      ['Your prosthetist', 'Assesses the patient, chooses the hand and fits it.'],
      ['The maker', 'Decides who may buy, trains your team and stands behind the warranty.'],
      ['Rovkin', 'Compares the hands, asks each maker your questions, and puts the answers and costs on one quote.'],
    ],
    faq: [
      ['Does Rovkin Robotics supply bionic hands nationwide?', 'Yes. We serve licensed clinics in every state and ship nationwide. Your quote confirms availability, lead time and any account or training step the maker asks for, with each cost on its own line.'],
      ['Can one clinic order hands from several makers?', 'Yes, if it meets each maker’s rules. Expect a separate account, course and warranty for each brand. Ask them all the same questions, so the answers can be compared.'],
      ['Does our prosthetist need training before the first order?', 'Sometimes. TASKA says a clinician has to be trained and certified to fit its hands, and Össur says a course may be required before it processes an order. Ask on the first call.'],
      ['What if a maker won’t sell to our clinic?', 'We tell you as soon as we know and point you to the maker. Then you can decide whether to apply for an account there, or look at a hand you can order now.'],
      ['How do we ask for a quote?', `Use the <a href="/contact/?path=facility&amp;category=upper-limb#inquiry">contact form</a> or call <a href="${tel}">${site.phoneDisplay}</a>, ${site.hours}. We reply within one business day. The quote itself depends on how fast the makers answer.`],
    ],
    sources: [
      ['TASKA: questions and answers', 'https://www.taskaprosthetics.com/support/faq'],
      ['TASKA: appropriate use guide for clinicians', 'https://dl.taskaprosthetics.com/file/taskaweb-assets/static/support/clinician/en/appropriate-use-guide.pdf'],
      ['Össur: prosthetic product courses (US)', 'https://www.ossur.com/en-us/professionals/education-and-support-prosthetics/prosthetic-product-courses'],
      ['Open Bionics: Orlando clinic', 'https://openbionics.com/visit-our-prosthetic-clinic-in-orlando/'],
      ['Open Bionics: partner clinics', 'https://openbionics.com/visit-an-open-bionics-prosthetics-clinic-near-you/'],
    ],
    see: ['/prosthetics/bionic-hands/', '/guides/sourcing-prosthetics-from-several-makers/', '/services/sourcing-and-quotes/'],
  },
  {
    key: 'knees', path: '/prosthetics/buying-microprocessor-knees/', hub: 'lower', category: 'lower-limb', groups: ['knees'],
    nav: 'Ordering a microprocessor knee', short: 'Maker training, Medicare timing and the order that avoids delays.',
    title: 'Ordering a Microprocessor Knee for a US Clinic | Rovkin',
    description: 'What a US clinic settles before ordering a microprocessor knee: maker training, Medicare prior authorization and timing. Compared by Rovkin Robotics.',
    h1: 'How a US clinic orders a microprocessor knee',
    answer: 'Before a clinic orders a microprocessor knee, settle three things: whether the maker will sell to you, what training your prosthetist needs, and what the payer wants first. Rovkin Robotics, based in West Palm Beach, Florida, gets those answers for several knees at once and ships nationwide. Your clinic makes the clinical choice and files the paperwork.',
    service: 'Microprocessor knee supply for US prosthetic clinics', area: US,
    makersTitle: 'Who makes the knees we compare',
    makersLead: 'Each link opens the published weight limit, water rating and battery life.',
    sections: [
      {
        h2: 'The order that avoids delays',
        html: '<ol><li>The prosthetist writes down user weight, activity level and the parts already in use.</li><li>Ask each maker about the account and the training. Ottobock says only professionals who have completed its course may fit the Genium X4, for example.</li><li>Check the payer’s rule.</li><li>Get the lead time in writing. Then order.</li></ol>',
      },
      {
        h2: 'Medicare timing in every state',
        html: '<p>Medicare requires prior authorization for the knee codes L5856, L5857 and L5858 in all states and territories, before the device is delivered. The request goes to the Medicare contractor for medical equipment in your jurisdiction: Noridian for Jurisdictions A and D, CGS for Jurisdictions B and C.</p><p>CGS says a decision goes out by the fifth business day, and no later than seven calendar days. Ask Noridian for its current times. An approval lasts 120 days. If the knee isn’t delivered in that time, a new request is needed, so know the lead time before you file. Private payers set their own rules.</p>',
      },
      {
        h2: 'Water: ask before you promise',
        html: '<p>A pool, a beach and a rainstorm are three different questions. PROTEOR USA’s owner’s guide says not to immerse the Plié 3 in salt or chlorinated water, even though the knee carries an IP67 rating. Ask each maker about fresh, salt and pool water separately, and get the cleaning steps too.</p>',
      },
    ],
    roles: [
      ['Your prosthetist', 'Sets the activity level, chooses the knee and fits it.'],
      ['Your billing team', 'Chooses the code, sends the prior authorization request and keeps the records.'],
      ['The maker', 'Decides who may buy and fit the knee, trains your team, and handles warranty and service.'],
      ['Rovkin', 'Asks the makers for eligibility, trial, lead time and service terms, and puts them on one quote.'],
    ],
    faq: [
      ['Who supplies microprocessor knees to US clinics?', `The makers do, and so does Rovkin Robotics. Our line has ${word(countModels('knees'))} models from ${word(countMakers('knees'))} makers. We compare them for licensed clinics, confirm what each maker asks for, and prepare one itemized quote with shipping nationwide.`],
      ['How long does Medicare take to answer a prior authorization request?', 'CGS, which covers Jurisdictions B and C, says by the fifth business day and no later than seven calendar days. There is a faster route when waiting could put the patient’s life or health at risk. Noridian covers Jurisdictions A and D. Check your contractor’s page for the current rule.'],
      ['What if the knee arrives after the approval runs out?', 'An approval lasts 120 calendar days. If delivery slips past that, the clinic has to send a new request. That’s why the maker’s lead time matters before you file.'],
      ['What should we ask about pools, the beach and salt water?', 'Ask about fresh, salt and chlorinated water separately, in writing. A water rating alone doesn’t settle it, because some user guides have their own rule for salt and chlorine. Get the cleaning steps too.'],
      ['Will Rovkin handle our Medicare paperwork?', 'No. Your clinic owns the claim, the codes and the medical record. We can ask the maker for its coding support and product documents. Please don’t send us patient details.'],
    ],
    sources: [
      ['CMS: required prior authorization list', 'https://www.cms.gov/Research-Statistics-Data-and-Systems/Monitoring-Programs/Medicare-FFS-Compliance-Programs/DMEPOS/Downloads/DMEPOS_PA_Required-Prior-Authorization-List.pdf'],
      ['CGS: prior authorization for lower limb prostheses, Jurisdiction B', 'https://www.cgsmedicare.com/jb/mr/llp_prior_auth.html'],
      ['CGS: prior authorization for lower limb prostheses, Jurisdiction C', 'https://www.cgsmedicare.com/jc/pa/llp.html'],
      ['Noridian: prior authorization for lower limb prosthetics, Jurisdiction A', 'https://med.noridianmedicare.com/web/jadme/cert-reviews/mr/pre-claim/required-programs/prior-authorization-for-llp'],
      ['Noridian: prior authorization for lower limb prosthetics, Jurisdiction D', 'https://med.noridianmedicare.com/web/jddme/cert-reviews/mr/pre-claim/required-programs/prior-authorization-for-llp'],
      ['CGS: supplier manual, chapter 9 (decision times)', 'https://www.cgsmedicare.com/jc/pubs/pdf/Chpt9.pdf'],
      ['Ottobock: Genium X4', 'https://www.ottobock.com/en-gb/product/3B5-4-61135'],
      ['PROTEOR USA: Plié 3', 'https://us.proteor.com/knees/plie-3/'],
      ['PROTEOR USA: Plié 3 owner’s guide', 'https://us.proteor.com/wp-content/uploads/sites/19/2025/05/CG-03-002-REV-D_Plie-3-Owners-Guide.pdf'],
    ],
    see: ['/prosthetics/microprocessor-knees/', '/guides/microprocessor-vs-powered-vs-mechanical-knees/', '/guides/prosthetic-k-levels/'],
  },
  {
    key: 'rehab', path: '/rehabilitation-robotics/buying-rehabilitation-robots/', hub: 'rehab', category: 'rehabilitation', groups: ['gait', 'handTherapy'],
    from: ['/rehabilitation-robotics/'],
    nav: 'Buying rehabilitation robotics', short: 'FDA record, demonstration, room, training and the full cost.',
    title: 'Buying Rehabilitation Robotics for US Clinics | Rovkin',
    description: 'How a US hospital or therapy clinic buys gait trainers, exoskeletons and hand robots: FDA record, training, room and quote. By Rovkin Robotics.',
    h1: 'Buying rehabilitation robotics for a US hospital or clinic',
    answer: 'Start with the patients you treat most. Then check what each device’s FDA record says it’s for, who has to be trained, and what your room allows. Rovkin Robotics, based in West Palm Beach, Florida, gathers those answers from several makers, sets them side by side and supplies facilities nationwide. Your therapists and physicians choose.',
    service: 'Rehabilitation robotics supply for US hospitals and clinics', area: US,
    makersTitle: 'Who makes the systems we compare',
    makersLead: 'Each link opens the figures the maker publishes.',
    sections: [
      {
        h2: 'Read the FDA record before the brochure',
        html: '<p>Powered exoskeletons for the legs are prescription devices in FDA Class II. The federal rule, 21 CFR 890.3480, calls for clinical testing and a training program. Treadmill systems, arm supports and gloves may fall under other rules, so ask each maker for the record that belongs to its exact model.</p><p>Then match the listed conditions to last year’s caseload. ReWalk 7, for example, is listed for spinal cord injury at T7 to L5 at home and in the community, and at T4 to T6 inside rehabilitation institutions. That’s a narrow group for a general outpatient clinic.</p>',
      },
      {
        h2: 'Bring five people to the demonstration',
        html: '<ul><li>The lead therapist</li><li>A therapist who’ll use it on a busy day</li><li>Someone from facilities</li><li>Someone from IT</li><li>Whoever owns the budget</li></ul><p>Time the setup and the removal. Measure the floor and ceiling. Ask where session data goes. Score every device on the same sheet, the same day.</p>',
      },
      {
        h2: 'Don’t let one price stand for all of it',
        html: '<p>Ask for the device, delivery, installation, training, software, wear parts, service contract and upgrades on separate lines. Ask what a second round of training costs when staff change. If the maker offers a lease, put it beside the purchase over the same number of years.</p>',
      },
    ],
    roles: [
      ['Your therapists', 'Decide who the system suits and lead every session.'],
      ['Your facility', 'Prepares the room and power, and reviews cleaning, data and safety.'],
      ['The maker', 'Runs the demonstration, installs the system, trains your staff and services it.'],
      ['Rovkin', 'Compares the systems, schedules the demonstration and training, and gets every cost quoted on its own line.'],
    ],
    faq: [
      ['Who supplies rehabilitation robotics in the United States?', 'Makers do, and so does Rovkin Robotics. We serve hospitals and therapy clinics in every state: we compare the systems, confirm availability and service with each maker, and put the whole project on one quote with shipping nationwide.'],
      ['Is an exoskeleton a prescription device?', 'A powered exoskeleton for the legs is, under federal rule 21 CFR 890.3480. Other rehabilitation equipment may be classified differently. Ask the maker for the FDA record of the exact model.'],
      ['Can we see a system working before we decide?', 'Ask for a demonstration, a loan unit or a site visit. The maker controls the units and the travel, so there may be a cost. We confirm it before anything is booked.'],
      ['Is a personal exoskeleton a good buy for our clinic?', 'Usually not. Personal models are made for one trained user at home, with a companion. Clinic systems are used with many patients, with a therapist present. The two are easy to mix up.'],
      ['What should we send you to get started?', 'The patient groups in general terms, the room size and ceiling height, your budget range and your buying deadline. No names, diagnoses or records, please.'],
    ],
    sources: [
      ['21 CFR 890.3480: powered lower extremity exoskeleton', 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-890/subpart-D/section-890.3480'],
      ['Lifeward: ReWalk 7', 'https://golifeward.com/products/rewalkpersonal-exoskeleton/'],
      ['FDA letter for ReWalk 7, K241822', 'https://www.accessdata.fda.gov/cdrh_docs/pdf24/K241822.pdf'],
    ],
    see: ['/rehabilitation-robotics/gait-and-exoskeletons/', '/rehabilitation-robotics/hand-and-arm-therapy/', '/guides/fda-registered-cleared-approved/'],
  },
  {
    key: 'hospital', path: '/medical-robotics/buying-hospital-robots/', hub: 'robotics', category: 'logistics', groups: ['logistics', 'transfer', 'humanoids'],
    nav: 'Buying hospital and service robots', short: 'Who sells them, which type suits which job, and what to settle first.',
    title: 'Buying Hospital and Service Robots in the US | Rovkin',
    description: 'Who sells delivery and service robots to US hospitals, which type suits which job, and what to settle before a pilot. By Rovkin Robotics.',
    h1: 'Hospital and service robots: who sells them in the US and how to start',
    answer: 'A hospital can get a delivery or service robot from its maker, or from a supplier that compares several. Rovkin Robotics, based in West Palm Beach, Florida, supplies hospitals nationwide. We help your team name one job, find robots that suit it, and get answers on elevators, doors, data and cost before a pilot.',
    service: 'Hospital and service robot supply for US hospitals', area: US,
    makersTitle: 'Who makes the robots we compare',
    makersLead: 'Three kinds of equipment, each with its own rules. Each link opens the figures the maker publishes.',
    sections: [
      {
        h2: 'Match the robot to one job',
        html: '<p>Start with the trip your staff complain about most.</p>',
        table: {
          cols: ['The job', 'Type to look at', 'Example on this site'],
          rows: [
            ['Medications and lab specimens', 'A robot with locked compartments that can log each pickup', `${model('zena-rx', 'Zena RX')}, ST Engineering Aethon`],
            ['Linen, meals and waste', 'A robot that lifts and carries a cart', `${model('t3', 'T3 and T3XL')}, ST Engineering Aethon`],
            ['Supplies that aren’t sensitive', 'A delivery robot with an enclosed cabin', `${model('holabot', 'HolaBot')}, Pudu Robotics`],
            ['Moving a lying patient sideways', 'Powered transfer equipment, run by trained care staff', `${model('alta-platform', 'ALTA Platform')}, Able Innovations`],
            ['Moving materials between wards', 'A humanoid, as a supervised pilot only', `${model('robee-m', 'RoBee M')}, Oversonic Robotics`],
          ],
        },
      },
      {
        h2: 'Your building sets the schedule',
        html: '<p>A robot that can’t call the elevator works on one floor. Aethon says its robots connect to elevators and access control, so nobody has to hold a badge to a reader. Ask every maker how it does this, who pays for the elevator contractor, and what happens when the network drops.</p><p>Bring IT, security, pharmacy and facilities in before the demonstration, not after.</p>',
      },
      {
        h2: 'Maker, robot dealer or multi-brand supplier',
        html: '<p>Going direct makes sense once you know the robot you want. A robot dealer suits you if it carries that brand and services it nearby. A multi-brand supplier such as Rovkin Robotics helps while you’re still comparing. Ask all three the same thing: who comes when it stops, and how soon?</p>',
      },
    ],
    roles: [
      ['Your departments', 'Own the task, train the staff who work beside the robot and decide whether it helped.'],
      ['IT, safety and infection prevention', 'Approve the network, the routes and the cleaning before the robot arrives.'],
      ['The maker', 'Surveys the building, installs the robot, trains your staff and repairs it.'],
      ['Rovkin', 'Compares the robots, collects the documents, schedules the work and tracks what is still open.'],
    ],
    faq: [
      ['Who sells delivery robots to US hospitals?', 'Makers, robot dealers and suppliers that carry several brands. Rovkin Robotics compares robots from different makers for one job, confirms who installs and services each one, and ships nationwide.'],
      ['Should we buy one or run a pilot first?', 'Run a pilot. Pick one task, time it as it’s done today, and set an end date before you start. Our <a href="/guides/hospital-robot-pilot-plan/">pilot planning guide</a> has the steps and a template.'],
      ['Can a robot use our elevators and locked doors?', 'Some can, once they’re connected to your elevator and access systems. It’s often the longest part of the project. Ask for a site survey before you agree to a date.'],
      ['What should we ask before a robot demonstration?', 'Who installs it, how it calls the elevator, what data it stores and who comes when it stops. Then walk the route with your safety officer at the busiest hour, not the quietest.'],
      ['Does Rovkin sell surgical robots?', 'No. We work on delivery and service robots, patient transfer, rehabilitation robotics, assistive arms and limb prosthetics.'],
    ],
    sources: [
      ['Aethon: Zena RX', 'https://aethon.com/zena-rx/'],
      ['Aethon: robots for laboratories', 'https://aethon.com/laboratory/'],
    ],
    see: ['/hospital-logistics/', '/patient-transfer/', '/medical-humanoids/'],
  },
];
export const buyers = all.filter((b) => privatePreview || ready.includes(b.key));

export const NEEDED = /\{\{NEEDED:\s*([^}]+?)\s*\}\}/g;
const words = (html) => html.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;

/** Build gate: every page answers first, has enough questions, and no fact is still missing on a public build. */
export function checkBuyers(list, { preview = false } = {}) {
  const problems = [];
  for (const b of list) {
    const at = `buyers: ${b.key}`;
    if (!/^\/[a-z0-9/-]+\/$/.test(b.path)) problems.push(`${at} has a bad address`);
    if (words(b.answer) > 60) problems.push(`${at} answer has ${words(b.answer)} words, 60 at most`);
    if (!/Rovkin Robotics/.test(b.answer) || !/West Palm Beach/.test(b.answer)) problems.push(`${at} answer must say who we are and where`);
    if (!b.sections.length || b.sections.some((s) => !s.h2 || !(s.html || s.table)) || b.roles.length < 3 || !b.makersLead) problems.push(`${at} is missing a section`);
    if (b.faq.length < 4) problems.push(`${at} needs at least four questions`);
    if (!b.groups.length || !b.groups.every((g) => countModels(g))) problems.push(`${at} names a product group that is empty`);
    if (!b.sources.length) problems.push(`${at} needs its sources`);
    for (const [label, url] of b.sources) if (!label || !/^https:\/\//.test(url) || url.startsWith(site.origin)) problems.push(`${at}: "${label}" needs an outside https address`);
    if (!preview) for (const [, what] of JSON.stringify(b).matchAll(NEEDED)) problems.push(`${at} still needs: ${what}`);
  }
  return problems;
}
