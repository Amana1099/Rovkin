// CLAIMS GATE. A credential appears on the public site only if it is listed here,
// and the build FAILS if an entry is incomplete, unverified or expired.
//
// Add an entry only after checking the official record yourself. This repository is public:
// keep certificates, permission letters and open questions in the private owner registry, not here.
//
// {
//   type: 'practitioner' | 'license' | 'facility' | 'iso13485' | 'fda-registration' | 'fda-product',
//   name:       'Certified Prosthetist (CP)',          exact official name
//   holder:     'Full name of the person, facility, organization or product owner',
//   holderIsRovkin: false,                             true only if the record names Rovkin itself
//   product:    'Exact product name',                  fda-product only
//   authorization: '510(k)' | 'De Novo' | 'PMA',       fda-product only
//   issuer:     'American Board for Certification in Orthotics, Prosthetics & Pedorthics (ABC)',
//   scope:      'What it covers: sites, activities, discipline or intended use',
//   recordUrl:  'https://…',                           official record a buyer can open
//   verifiedOn: '2026-12-24',                          date someone checked the official record
//   expires:    '2027-12-31',                          or null if the record has no expiry
//   logo:       null,                                  '/assets/img/…' only with logoPermissionOnFile: true
//   logoPermissionOnFile: false,
// }
export const credentials = [];

const TYPES = ['practitioner', 'license', 'facility', 'iso13485', 'fda-registration', 'fda-product'];
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Returns a list of problems; empty means every published credential is complete and current. */
export function checkCredentials(list, today = new Date().toISOString().slice(0, 10)) {
  const problems = [];
  list.forEach((c, i) => {
    const at = `credential ${i + 1} (${c.name || 'unnamed'})`;
    for (const k of ['name', 'holder', 'issuer', 'scope', 'recordUrl', 'verifiedOn']) if (!c[k]) problems.push(`${at}: missing ${k}`);
    if (!TYPES.includes(c.type)) problems.push(`${at}: unknown type "${c.type}"`);
    if (c.recordUrl && !/^https:\/\//.test(c.recordUrl)) problems.push(`${at}: recordUrl must be https`);
    if (c.verifiedOn && (!ISO_DATE.test(c.verifiedOn) || c.verifiedOn > today)) problems.push(`${at}: verifiedOn is not a past date`);
    if (c.expires === undefined) problems.push(`${at}: set expires to a date, or null if the record has none`);
    if (c.expires && c.expires < today) problems.push(`${at}: expired ${c.expires}`);
    if (c.type === 'fda-product' && (!c.product || !['510(k)', 'De Novo', 'PMA'].includes(c.authorization))) problems.push(`${at}: needs product and authorization type`);
    if (/fda[\s-]*(certified|approved)/i.test(`${c.name} ${c.scope}`) && c.authorization !== 'PMA') problems.push(`${at}: "FDA certified/approved" wording is not accurate for this record`);
    if (c.logo && !c.logoPermissionOnFile) problems.push(`${at}: logo needs written permission on file`);
  });
  return problems;
}

// Official places a buyer can check each kind of record.
export const lookups = {
  abc: ['ABC directory', 'https://www.abcop.org/abc-directory'],
  florida: ['Florida license search', 'https://mqa-internet.doh.state.fl.us/MQASearchServices/HealthCareProviders'],
  iso: ['How to verify, from ISO', 'https://help.iso.org/en/articles/424922-how-to-verify-an-accredited-certification'],
  fdaReg: ['FDA registration database', 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfRL/rl.cfm'],
  fda510k: ['510(k)', 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm'],
  fdaDeNovo: ['De Novo', 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm'],
  fdaPma: ['PMA', 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm'],
  fdaExplainer: ['FDA’s own explanation', 'https://www.fda.gov/medical-devices/consumers-medical-devices/are-there-fda-registered-or-fda-certified-medical-devices-how-do-i-know-what-fda-approved'],
};

// The five kinds of record, kept apart. `check` lists lookup keys.
export const recordTypes = [
  {
    kind: 'The clinician',
    record: 'ABC certification (CP, CPO) and state license',
    held: 'One named person',
    means: 'A Certified Prosthetist or Certified Prosthetist Orthotist has met the American Board for Certification’s requirements. In Florida, practicing prosthetics also takes a state license.',
    check: ['abc', 'florida'],
  },
  {
    kind: 'The care facility',
    record: 'ABC facility accreditation',
    held: 'One facility, for a stated scope',
    means: 'The patient-care location has been accredited. It doesn’t carry over to its suppliers.',
    check: ['abc'],
  },
  {
    kind: 'The company',
    record: 'ISO 13485:2016 certificate',
    held: 'One organization, for listed sites and activities',
    means: 'An outside certification body has audited its quality management system for medical devices. It isn’t a product approval.',
    check: ['iso'],
  },
  {
    kind: 'The establishment',
    record: 'FDA registration and device listing',
    held: 'The registered establishment',
    means: 'The business has told FDA it exists and which devices it handles. It is not FDA certification, clearance or approval.',
    check: ['fdaReg', 'fdaExplainer'],
  },
  {
    kind: 'The product',
    record: '510(k) clearance, De Novo or PMA approval',
    held: 'The product’s owner, usually the manufacturer',
    means: 'FDA has authorized one specific device for one intended use. Some lower-risk devices are exempt from this review, and we say so when that applies.',
    check: ['fda510k', 'fdaDeNovo', 'fdaPma'],
  },
];
