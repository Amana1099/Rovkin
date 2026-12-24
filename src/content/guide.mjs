// Public reference directory of manufacturers. Every entry is REFERENCE ONLY unless `partner` is set,
// and `partner` may be set only with a signed agreement on file:  partner: { since: '2027-01-15', agreementOnFile: true }
// Facts were checked against the manufacturers' published pages in December 2026. No clearance or
// approval status is stated here because it depends on the exact model and intended use.

export const kinds = {
  myo: 'Myoelectric',
  mpk: 'Microprocessor-controlled',
  powered: 'Powered',
  mech: 'Mechanical',
  auto: 'Autonomous vehicle',
  robotic: 'Robotic',
  pilot: 'Emerging',
};

export const guide = [
  {
    id: 'upper-limb',
    title: 'Hands, arms and fingers',
    link: ['/prosthetics/upper-limb/', 'Upper-limb prosthetics'],
    entries: [
      { maker: 'Össur', products: 'i-Limb hands', kind: 'myo', note: 'Multi-articulating hands with individually moving fingers.', url: 'https://www.ossur.com/en-us/prosthetics' },
      { maker: 'Ottobock', products: 'bebionic and michelangelo hands', kind: 'myo', note: 'Hands controlled by signals from the user’s muscles.', url: 'https://www.ottobock.com/en-us/home' },
      { maker: 'Open Bionics', products: 'Hero Arm, Hero PRO, Hero RGD', kind: 'myo', note: 'Multi-grip arms and hands. The company runs training for prosthetists and therapists.', url: 'https://openbionics.com/en/clinicians/' },
      { maker: 'PSYONIC', products: 'Ability Hand', kind: 'myo', note: 'Multi-articulating hand with fingertip touch sensors and vibration feedback.', url: 'https://www.psyonic.io/' },
      { maker: 'TASKA Prosthetics', products: 'TASKA CX, TASKA HandGen2', kind: 'myo', note: 'Multi-articulating hands with published water-resistance ratings.', url: 'https://www.taskaprosthetics.com/' },
      { maker: 'Fillauer (Motion Control)', products: 'Utah Arm 3+, ETD2', kind: 'myo', note: 'Microprocessor-controlled elbow and an electric gripping device. Sold to trained O&P professionals.', url: 'https://fillauer.com/product/utah-arm-3-package/' },
      { maker: 'Steeper', products: 'Myo Kinisi', kind: 'myo', note: 'Myoelectric hand from the UK, with wrist and size options.', url: 'https://www.steepergroup.com/prosthetics/upper-limb-prosthetics/hands/myo-kinisi/' },
      { maker: 'Naked Prosthetics (an Össur line)', products: 'PIPDriver, MCPDriver, ThumbDriver', kind: 'mech', note: 'Custom finger and thumb devices moved by the user’s own remaining joints. No motors.', url: 'https://www.npdevices.com/' },
    ],
  },
  {
    id: 'lower-limb',
    title: 'Knees, ankles, feet and liners',
    link: ['/prosthetics/lower-limb/', 'Lower-limb prosthetics'],
    entries: [
      { maker: 'Össur', products: 'Power Knee', kind: 'powered', note: 'Microprocessor knee with a motor that actively moves the joint.', url: 'https://www.ossur.com/en-us/prosthetics/products/knees' },
      { maker: 'Össur', products: 'Rheo Knee, Rheo Knee XC', kind: 'mpk', note: 'Knees that vary their resistance with magnetic fluid.', url: 'https://www.ossur.com/en-us/prosthetics/knees/rheo-knee' },
      { maker: 'Ottobock', products: 'C-Leg 4, Genium X4', kind: 'mpk', note: 'Ottobock states the Genium X4 may be fitted only by clinicians it has certified.', url: 'https://www.ottobock.com/en-us/ottobock-microprocessor-knees' },
      { maker: 'Blatchford', products: 'Orion3, Linx', kind: 'mpk', note: 'Orion3 is a hydraulic knee. Linx links a knee and foot in one controlled system.', url: 'https://www.blatchfordmobility.com/en-us/for-professionals/our-products/' },
      { maker: 'WillowWood', products: 'ALPHA liners, META feet', kind: 'mech', note: 'Socket liners and passive prosthetic feet.', url: 'https://willowwood.com/' },
    ],
  },
  {
    id: 'assistive-arms',
    title: 'Wheelchair-mounted arms',
    link: ['/assistive-robotic-arms/', 'Assistive robotic arms'],
    entries: [
      { maker: 'Kinova', products: 'Jaco', kind: 'robotic', note: 'Mounts on a power wheelchair and works from its joystick, head array or sip-and-puff control.', url: 'https://assistive.kinovarobotics.com/product/jaco-robotic-arm' },
    ],
  },
  {
    id: 'patient-transfer',
    title: 'Patient transfer',
    link: ['/patient-transfer/', 'Patient transfer'],
    entries: [
      { maker: 'Able Innovations', products: 'ALTA Platform', kind: 'powered', note: 'Platform that moves under a patient for lateral transfers, run by a caregiver. First US hospital site announced in March 2026.', url: 'https://ableinnovations.com/' },
      { maker: 'The Patient Company', products: 'SimPull', kind: 'powered', note: 'Attaches to the sheet under the patient and powers the pull from one surface to the next.', url: 'https://www.thepatientcompany.com/' },
    ],
  },
  {
    id: 'logistics',
    title: 'Hospital delivery',
    link: ['/hospital-logistics/', 'Hospital logistics'],
    entries: [
      { maker: 'ST Engineering Aethon', products: 'TUG, Zena RX', kind: 'auto', note: 'Delivery robots for hospitals. Zena RX carries medications and specimens in locked compartments.', url: 'https://aethon.com/st-engineering-aethon-launches-zena-rx/' },
      { maker: 'Diligent Robotics', products: 'Moxi', kind: 'auto', note: 'Mobile robot with an arm for supply, lab and pharmacy runs. Serve Robotics has agreed to acquire the company.', url: 'https://www.diligentrobots.com/moxi' },
      { maker: 'Pudu Robotics', products: 'HolaBot', kind: 'auto', note: 'General delivery robot the company also positions for hospitals.', url: 'https://www.pudurobotics.com/product/detail/holabot' },
    ],
  },
  {
    id: 'rehabilitation',
    title: 'Rehabilitation',
    link: ['/rehabilitation-robotics/', 'Rehabilitation robotics'],
    entries: [
      { maker: 'Hocoma', products: 'Lokomat', kind: 'robotic', note: 'Robotic gait trainer used on a treadmill with body-weight support.', url: 'https://www.hocoma.com/us/solutions/lokomat/' },
      { maker: 'Ekso Bionics', products: 'EksoNR', kind: 'robotic', note: 'Wearable exoskeleton for gait training in rehabilitation settings.', url: 'https://eksobionics.com/eksonr' },
      { maker: 'Syrebo', products: 'Hand rehabilitation gloves', kind: 'robotic', note: 'Air-powered soft gloves for hand therapy, made in Shanghai.', url: 'https://www.syrebo.com/' },
    ],
  },
  {
    id: 'humanoids',
    title: 'Healthcare humanoids',
    link: ['/medical-humanoids/', 'Medical humanoids'],
    entries: [
      { maker: 'Oversonic Robotics', products: 'RoBee M', kind: 'pilot', note: 'Wheeled humanoid from Italy, developed for healthcare settings.', url: 'https://www.oversonicrobotics.com/robee-m/' },
    ],
  },
];

export function checkGuide(sections) {
  const problems = [];
  for (const s of sections)
    for (const e of s.entries) {
      if (!e.maker || !e.products || !e.note || !/^https:\/\//.test(e.url || '')) problems.push(`guide: incomplete entry in ${s.id}: ${e.maker}`);
      if (!kinds[e.kind]) problems.push(`guide: unknown kind "${e.kind}" for ${e.maker}`);
      if (e.partner && !(e.partner.agreementOnFile === true && e.partner.since)) problems.push(`guide: ${e.maker} is marked as a partner without a signed agreement on file`);
    }
  return problems;
}
