// Labels and partner rules for the manufacturer directory. The directory itself is built from models.mjs.
//
// Every maker is REFERENCE ONLY unless it appears in `partners`, and an entry there needs a signed agreement on file:
//   { maker: 'Exact maker name', since: '2027-01-15', agreementOnFile: true }
// Written permission to use a maker's photos is a different thing. It belongs on the photo (see models.mjs), not here.

export const kinds = {
  myo: 'Myoelectric',
  mpk: 'Microprocessor-controlled',
  powered: 'Powered',
  mech: 'Mechanical',
  control: 'Control system',
  part: 'Component',
  auto: 'Autonomous vehicle',
  robotic: 'Robotic',
  pilot: 'Emerging',
  robothand: 'For robots, not worn',
};

export const partners = [];

export function checkPartners(list) {
  return list
    .filter((p) => !(p.maker && p.agreementOnFile === true && /^\d{4}-\d{2}-\d{2}$/.test(p.since || '')))
    .map((p) => `partners: ${p.maker || 'unnamed'} is marked as a partner without a signed agreement on file`);
}
