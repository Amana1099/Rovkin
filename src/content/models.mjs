// Product models shown on the product type pages, grouped by type.
//
// RULES
// - Figures come only from the manufacturer's own published pages (`url`). Where a maker's pages disagree,
//   or we could not find a figure, leave the cell out: the page shows a dash with the note "Not published".
// - Every model is REFERENCE ONLY. A listing is not a partnership (see guide.mjs for partner rules).
// - `photo` needs the maker's written permission for that image on file:
//   `photo: { src: '/assets/img/models/x.webp', alt: '…', credit: 'Maker', permissionOnFile: true }`.
//   With `permissionOnFile: false` the entry is ready but the public site shows a name card instead (see media.mjs).
//   Keep permission letters in the private registry. This repository is public.
// - `ranges` are links to a maker's whole range. They are listed under the models and never counted as models.
// - `checked` is the date we read the maker's figures, when it differs from `checkedOn`.
import { kinds } from './guide.mjs';
import { makerBase, manufacturerOf } from './manufacturers.mjs';

export const checkedOn = '2026-12-24';
const NEW = '2026-12-28';

/** A maker's photo that waits for written permission. */
const photo = (file, alt, credit) => ({ src: `/assets/img/models/${file}.webp`, alt, credit, permissionOnFile: false });

export const models = {
  // ------------------------------------------------------------ Bionic hands
  hands: {
    cols: ['Sizes', 'Weight', 'Grips', 'Water rating'],
    items: [
      {
        id: 'brainco-bionic-hand', name: 'Intelligent Bionic Hand', maker: 'BrainCo', kind: 'myo',
        cells: [null, '530 g', '18 gestures shown', null],
        text: 'Worn prosthetic hand with ten moving joints. It reads nerve and muscle signals from the arm, and each finger can move on its own. The maker’s page is in Chinese, so ask us to confirm U.S. availability and regulatory status first.',
        url: 'https://www.brainco-hz.com/#/product/brain-robotics',
        photo: { src: '/assets/img/models/brainco-bionic-hand.webp', alt: 'Black BrainCo prosthetic hand and forearm socket with thumb and index finger touching', credit: 'BrainCo', permissionOnFile: true },
      },
      {
        id: 'covvi-hand', name: 'COVVI Hand', maker: 'COVVI', kind: 'myo', checked: NEW,
        cells: ['Small, medium, large', '570 to 703 g, by size and wrist', 'More than 24', 'IP44, with its glove on'],
        text: 'COVVI lists the Flex Wrist as available now, and the Straight Wrist and Friction Wrist as available soon. COVVI Touch adds fingertip sensing, but the maker doesn’t list it for the U.S. yet.',
        url: 'https://www.covvi.com/covvi-hand/covvi-collection/',
        photo: photo('covvi-hand', 'COVVI Hand bionic hand', 'COVVI'),
      },
      {
        id: 'i-limb-quantum', name: 'i-Limb Quantum', maker: 'Össur', kind: 'myo',
        cells: [null, null, '24 preset, plus 12 custom', null],
        text: 'Hand with individually powered fingers and a thumb that rotates electronically. Grips can be chosen by gesture, app, muscle signal or Grip Chip.',
        url: 'https://www.ossur.com/en-us/prosthetics/upper-limb/i-limb-quantum',
        photo: photo('ossur-ilimb-quantum', 'Össur i-Limb Quantum bionic hand', 'Össur'),
      },
      {
        id: 'i-limb-ultra', name: 'i-Limb Ultra', maker: 'Össur', kind: 'myo',
        cells: [null, null, '18', null],
        text: 'Powered fingers and thumb, controlled by app or muscle signal, with a natural resting position. The thumb can also be positioned by hand.',
        url: 'https://www.ossur.com/en-us/prosthetics/arms/i-limb-ultra',
        photo: photo('ossur-ilimb-ultra', 'Össur i-Limb Ultra bionic hand', 'Össur'),
      },
      {
        id: 'bebionic', name: 'bebionic hand', maker: 'Ottobock', kind: 'myo',
        cells: ['Small, medium', 'Varies by wrist', '14, with 8 active at a time', null],
        text: 'Multi-grip hand sold with several wrist options, including a flexion wrist that locks in steps. The clinician and user choose which eight grips are active.',
        url: 'https://www.ottobock.com/en-us/product/8E70-61081',
        photo: photo('ottobock-bebionic', 'Ottobock bebionic hand', 'Ottobock'),
      },
      {
        id: 'michelangelo', name: 'Michelangelo hand', maker: 'Ottobock', kind: 'myo',
        cells: [null, 'About 510 g', '7 hand positions', null],
        text: 'Four movable fingers and a separately powered thumb, part of Ottobock’s Axon-Bus system. It swaps with the AxonHook on the same wrist.',
        url: 'https://www.ottobock.com/en-us/product/8E500-60921',
        photo: photo('ottobock-michelangelo', 'Ottobock Michelangelo hand', 'Ottobock'),
      },
      {
        id: 'ability-hand', name: 'Ability Hand', maker: 'PSYONIC', kind: 'myo',
        cells: [null, '490 g', '32 (19 preset)', 'IP64'],
        text: 'Fingertip pressure sensors trigger a vibration on the user’s arm, so grip can be felt as well as seen.',
        url: 'https://www.psyonic.io/ability-hand',
        photo: photo('psyonic-ability-hand', 'PSYONIC Ability Hand', 'PSYONIC'),
      },
      {
        id: 'taska-cx', name: 'TASKA CX', maker: 'TASKA Prosthetics', kind: 'myo',
        cells: ['Small, medium', 'From 430 g', null, 'IP67'],
        text: 'The smaller of TASKA’s two hands. Whether the wrist is also sealed depends on the connection the clinic chooses.',
        url: 'https://www.taskaprosthetics.com/products/taska-cx',
        photo: photo('taska-cx', 'TASKA CX bionic hand', 'TASKA Prosthetics'),
      },
      {
        id: 'taska-handgen2', name: 'TASKA HandGen2', maker: 'TASKA Prosthetics', kind: 'myo',
        cells: ['Medium, large', 'From 556 g', null, 'IP67'],
        text: 'Larger hand with a published overall carry load of 20 kg (44 lb).',
        url: 'https://www.taskaprosthetics.com/products/taska-gen2/',
        photo: photo('taska-handgen2', 'TASKA HandGen2 bionic hand', 'TASKA Prosthetics'),
      },
      {
        id: 'myo-kinisi', name: 'Myo Kinisi', maker: 'Steeper', kind: 'myo',
        cells: ['7¼, 7¾ and 8¼ in', '530 to 565 g', '5 control modes', null],
        text: 'Myoelectric hand from the UK with a published grip force of about 90 N and four wrist options. Speed and grip strength are set in an app.',
        url: 'https://www.steepergroup.com/prosthetics/upper-limb-prosthetics/hands/myo-kinisi/',
        photo: photo('steeper-myo-kinisi', 'Steeper Myo Kinisi hand', 'Steeper'),
      },
      {
        id: 'hero-pro', name: 'Hero PRO', maker: 'Open Bionics', kind: 'myo',
        cells: [null, 'About 1.21 lb, full system', '7 modes', 'IPX7'],
        text: 'Below-elbow system for adults. Wireless sensors, called MyoPods, sit on the arm, so there is no cable between socket and hand.',
        url: 'https://openbionics.com/open-bionics-sets-new-benchmark-with-launch-of-hero-rgd-and-hero-pro/',
        photo: photo('openbionics-hero-pro', 'Open Bionics Hero PRO bionic arm', 'Open Bionics'),
      },
      {
        id: 'hero-rgd', name: 'Hero RGD', maker: 'Open Bionics', kind: 'myo',
        cells: [null, 'About 1.27 lb, full system', null, null],
        text: 'The rugged version of the Hero PRO, with five motors and the same wireless sensors. The maker describes it as waterproof. Ask for the current rating.',
        url: 'https://openbionics.com/en/hero-rgd-2/',
        photo: photo('openbionics-hero-rgd', 'Open Bionics Hero RGD bionic arm', 'Open Bionics'),
      },
      {
        id: 'hero-arm', name: 'Hero Arm', maker: 'Open Bionics', kind: 'myo',
        cells: [null, null, '6 modes', 'Splash-proof only'],
        text: 'The original below-elbow model, offered from age 8. The user guide says to keep it away from water.',
        url: 'https://openbionics.com/en/hero-arm-user-guide/',
        photo: photo('openbionics-hero-arm', 'Open Bionics Hero Arm', 'Open Bionics'),
      },
    ],
  },

  // ------------------------------------------------------------ Electric hooks and grippers
  hooks: {
    cols: ['Grip force', 'Opening', 'Weight', 'Water rating'],
    items: [
      {
        id: 'mc-etd2', name: 'MC ETD2', maker: 'Fillauer (Motion Control)', kind: 'myo',
        cells: [null, null, null, 'IPX7'],
        text: 'Electric split hook with an onboard processor, offered with flexion and powered-flexion wrists. The maker warns that the quick-disconnect wrist itself is not water resistant.',
        url: 'https://fillauer.com/product/etd2-with-multi-flex-wrist/',
      },
      {
        id: 'axonhook', name: 'AxonHook', maker: 'Ottobock', kind: 'myo',
        cells: ['110 N', '130 mm', '440 g', null],
        text: 'Two-finger gripper for the Axon-Bus system. A user can switch between it and the Michelangelo hand in one step.',
        url: 'https://www.ottobock.com/en-ke/product/8E600-60982',
      },
      {
        id: 'electric-greifer', name: 'System Electric Greifer DMC VariPlus', maker: 'Ottobock', kind: 'myo',
        cells: ['Up to 160 N', '95 mm', '520 to 540 g', null],
        text: 'Heavy-duty parallel gripper with a joint that flexes about 45° each way. Two versions differ in how they attach at the wrist.',
        url: 'https://www.ottobock.com/en-us/product/8E33-60891',
      },
    ],
  },

  // ------------------------------------------------------------ Elbows and full arms
  elbows: {
    cols: ['Level of limb loss', 'Published lift', 'Weight', 'Water'],
    items: [
      {
        id: 'utah-arm', name: 'Utah Arm 3+', maker: 'Fillauer (Motion Control)', kind: 'myo',
        cells: ['Above the elbow', null, null, 'Not water resistant'],
        text: 'Myoelectric elbow with microprocessor control, sold to trained O&P professionals. Fillauer’s user guide says to keep the elbow away from moisture.',
        url: 'https://fillauer.com/product/utah-arm-3-package/',
      },
      {
        id: 'dynamicarm-plus', name: 'DynamicArm Plus', maker: 'Ottobock', kind: 'myo',
        cells: ['Above the elbow or higher', 'Up to 11 lb (5 kg)', null, null],
        text: 'Electrically driven elbow that works with Ottobock’s hands and grippers.',
        url: 'https://www.ottobock.com/en-us/product/12K110N-60898',
      },
      {
        id: 'luke-arm', name: 'LUKE arm', maker: 'Mobius Bionics', kind: 'powered',
        cells: ['Below elbow, above elbow, shoulder', null, '1.4, 3.4 or 4.7 kg', 'Light rain and fine dust'],
        text: 'Modular arm in three configurations. The shoulder version has ten powered joints.',
        url: 'https://mobiusbionics.com/luke-arm/',
      },
      {
        id: 'espire', name: 'Espire Elbow (Pro and Hybrid)', maker: 'Steeper, formerly College Park', kind: 'powered',
        cells: ['Above the elbow', '10 lb (4.5 kg) active lift', null, null],
        text: 'Powered elbow with a published overall load limit of 25 lb (11.3 kg). Steeper took over the line in 2020, so confirm who supports existing units.',
        url: 'https://www.steepergroup.com/prosthetics/upper-limb-prosthetics/espire%E2%84%A2-elbow/',
      },
    ],
  },

  // ------------------------------------------------------------ Control systems, shown on the elbows page
  control: {
    cols: ['How it reads the muscles', 'Electrodes', 'Works with'],
    items: [
      {
        id: 'coapt', name: 'Complete Control Gen2', maker: 'Coapt', kind: 'control', checked: NEW,
        cells: ['Pattern recognition', '8 pairs, plus one reference', 'Hands, wrists and elbows from other makers'],
        text: 'Reads the pattern of several muscles at once and drives hands, wrists and elbows from other makers. Coapt says exact electrode placement matters less than with single-site control.',
        url: 'https://coaptengineering.com/technology',
      },
      {
        id: 'ibt-glide', name: 'Glide', maker: 'Infinite Biomedical Technologies', kind: 'control', checked: NEW,
        cells: ['Directional control', '2 to 8', 'Hands, wrists and elbows on its compatibility list'],
        text: 'Directional myoelectric control. IBT publishes a compatibility list, with some power systems and wrists left out, so check it against the hand and wrist you plan to use.',
        url: 'https://www.i-biomed.com/glide',
      },
    ],
  },

  // ------------------------------------------------------------ Partial hand and fingers
  partial: {
    cols: ['For loss at', 'Moved by', 'Fingers covered'],
    items: [
      {
        id: 'pipdriver', name: 'PIPDriver', maker: 'Naked Prosthetics, an Össur line', kind: 'mech',
        cells: ['Middle or end segment of a finger', 'The middle finger joint', 'Index to small finger'],
        text: 'Slim frame over a shortened finger. Bending the remaining joint closes the tip.',
        url: 'https://www.ossur.com/en-gb/np-devices',
      },
      {
        id: 'mcpdriver', name: 'MCPDriver', maker: 'Naked Prosthetics, an Össur line', kind: 'mech',
        cells: ['First segment of a finger', 'The knuckle', 'Index to small finger'],
        text: 'Restores finger length and moves from the knuckle. Enough of the finger must remain to work the ring.',
        url: 'https://www.ossur.com/en-gb/np-devices',
      },
      {
        id: 'thumbdriver', name: 'ThumbDriver', maker: 'Naked Prosthetics, an Össur line', kind: 'mech',
        cells: ['First segment of the thumb', 'The remaining thumb joints', 'Thumb'],
        text: 'Gives the hand something to pinch against after thumb loss.',
        url: 'https://www.ossur.com/en-gb/np-devices',
      },
      {
        id: 'griplock', name: 'GripLock Finger', maker: 'Naked Prosthetics, an Össur line', kind: 'mech',
        cells: ['At or near the knuckle', 'Positioned by the user, no motor', 'Index to small finger'],
        text: 'A finger that locks in stepped positions and releases with a latch. It can be combined with the three Driver devices.',
        url: 'https://www.ossur.com/en-au/prosthetics/upper-limb/griplock-finger',
      },
      {
        id: 'point-digit', name: 'Point Digit', maker: 'Point Designs', kind: 'mech', checked: NEW,
        cells: ['At or near the knuckle', 'Set by the user, 7 to 11 locking positions, no motor', 'Index to small finger'],
        text: 'Titanium finger with a ratchet that locks as it bends and a spring that straightens it again. A smaller version, the Point Digit mini, is also listed.',
        url: 'https://pointdesigns.com/product/point-digit/',
      },
      {
        id: 'point-thumb', name: 'Point Thumb', maker: 'Point Designs', kind: 'mech', checked: NEW,
        cells: ['Thumb, at or near the knuckle', 'Set by the user, 11 locking positions, no motor', 'Thumb'],
        text: 'Titanium thumb with the same kind of ratchet. A separate version for bone-anchored implants has its own instructions and limits.',
        url: 'https://pointdesigns.com/product/point-thumb/',
      },
      {
        id: 'point-partial', name: 'Point Partial', maker: 'Point Designs', kind: 'mech', checked: NEW,
        cells: ['At or near the middle joint of a finger', 'Set by the user, 7 locking positions, no motor', 'Fingers'],
        text: 'Shorter titanium finger for someone who keeps more of the finger than the Point Digit is made for.',
        url: 'https://pointdesigns.com/product/point-partial/',
      },
      {
        id: 'point-pivot-plus', name: 'Point Pivot+', maker: 'Point Designs', kind: 'mech', checked: NEW,
        cells: ['Thumb, at or near its base', 'Set by the user, 19 side-to-side and 3 rotation positions', 'Thumb'],
        text: 'A titanium mounting accessory, not a thumb by itself. It lets a prosthetic thumb swing and turn to meet the fingers.',
        url: 'https://pointdesigns.com/product/point-pivot-plus/',
      },
      {
        id: 'i-digits-quantum', name: 'i-Digits Quantum', maker: 'Össur', kind: 'myo',
        cells: ['Partial hand, below the wrist', 'A motor in each digit', 'One to five digits'],
        text: 'Powered digits on a custom socket, with up to 32 grips. Össur describes it as built for low to moderate loads.',
        url: 'https://www.ossur.com/en-za/prosthetics/arms/i-digits-quantum',
      },
    ],
  },

  // ------------------------------------------------------------ Knees
  knees: {
    cols: ['User weight limit', 'Water rating', 'Battery', 'Activity level'],
    items: [
      {
        id: 'c-leg-4', name: 'C-Leg 4', maker: 'Ottobock', kind: 'mpk',
        cells: ['300 lb (136 kg)', 'Fresh water, limits apply', 'About 2 days, average use', null],
        text: 'Hydraulic knee with sensors that adjust resistance through each step. The water rating depends on the version, so check the serial number on units already in service.',
        url: 'https://www.ottobock.com/en-us/product/3C88-3-3C98-3-22923',
      },
      {
        id: 'genium-x4', name: 'Genium X4', maker: 'Ottobock', kind: 'mpk',
        cells: ['Up to 330 lb (150 kg), by adapter', 'IP68', 'About 5 days', 'K2 to K4'],
        text: 'Microprocessor knee with five activity modes. It may be fitted only by professionals who have completed Ottobock’s training for it.',
        url: 'https://www.ottobock.com/en-gb/product/3B5-4-61135',
      },
      {
        id: 'rheo-knee-xc', name: 'Rheo Knee XC', maker: 'Össur', kind: 'mpk',
        cells: ['300 lb (243 lb for high impact)', 'IP34, fresh water', null, null],
        text: 'Controls resistance with magnetic fluid in place of hydraulic valves. Rain and splashes are fine. Submerging it is not.',
        url: 'https://www.ossur.com/en-us/prosthetics/knees/rheo-knee-xc',
      },
      {
        id: 'navii', name: 'Navii', maker: 'Össur', kind: 'mpk',
        cells: ['300 lb (243 lb for high impact)', 'IP68', 'About 70 hours', null],
        text: 'Össur’s submersible microprocessor knee, with a mechanical lock that engages at three angles.',
        url: 'https://www.ossur.com/en-us/prosthetics/knees/navii',
      },
      {
        id: 'kneuro', name: 'Kneuro', maker: 'BrainRobotics', kind: 'mpk',
        cells: ['330 lb (150 kg)', 'IP67, fresh water', 'About 5 days', 'K2 to K4'],
        text: 'Hydraulic knee from Austin, Texas, with a published unit weight of 3.53 lb (1.6 kg). It charges by USB-C, and the maker lists step-over-step stair climbing.',
        url: 'https://www.brainrobotics.com/kneuro',
      },
      {
        id: 'power-knee', name: 'Power Knee', maker: 'Össur', kind: 'powered',
        cells: ['256 lb (116 kg)', 'IP54, fresh water', 'About 25 hours across 2 batteries', 'K2, K3'],
        text: 'The one motor-driven knee on this list. It lifts and swings the leg instead of only controlling resistance.',
        url: 'https://www.ossur.com/en-us/prosthetics/knees/power-knee',
      },
      {
        id: 'orion3', name: 'Orion3', maker: 'Blatchford', kind: 'mpk',
        cells: ['275 lb (220 lb at K4)', 'IP55', null, 'K3, K4'],
        text: 'Hydraulic microprocessor knee with 130° of flexion.',
        url: 'https://www.blatchfordmobility.com/en-us/products/knees/orion3',
      },
      {
        id: 'linx', name: 'Linx', maker: 'Blatchford', kind: 'mpk',
        cells: ['275 lb (125 kg)', null, null, 'K3'],
        text: 'Knee and foot designed as one system. They share sensor data, so plan to order and service them together.',
        url: 'https://www.blatchfordmobility.com/en-us/products/linx/',
      },
      {
        id: 'quattro', name: 'QUATTRO', maker: 'PROTEOR USA', kind: 'mpk',
        cells: ['300 lb (136 kg)', 'IP67', '2 to 3 days', 'K3, K4'],
        text: 'Microprocessor knee with 135° of flexion and a published unit weight of 3.65 lb.',
        url: 'https://us.proteor.com/knees/proteor-quattro/',
      },
      {
        id: 'allux-2', name: 'Allux 2', maker: 'PROTEOR USA', kind: 'mpk', checked: NEW,
        cells: ['275 lb (220 lb at K4)', 'IP44', 'About 4 days, or 5,000 steps', 'K2 to K4'],
        text: 'Hydraulic knee with four pivot points. The linkage shortens the leg during swing, which adds toe clearance. A back-up battery is included. It isn’t in PROTEOR USA’s current knee collection, so ask about U.S. supply first.',
        url: 'https://us.proteor.com/knees/allux-2/',
      },
      {
        id: 'plie-3', name: 'Plié 3', maker: 'PROTEOR USA', kind: 'mpk', checked: NEW,
        cells: ['275 lb (220 lb for high activity)', 'IP67, fresh water', '24 hours each, 2 included', 'K2 to K4'],
        text: 'Comes with two interchangeable batteries. The maker says to keep it out of salt and chlorinated water.',
        url: 'https://us.proteor.com/knees/plie-3/',
      },
      {
        id: 'cp-icon', name: 'Icon', maker: 'College Park Industries', kind: 'mpk', checked: NEW,
        cells: ['330 lb (150 kg)', 'IP68, fresh water', 'At least 3 days, normal use', 'K2 to K4'],
        text: 'Microprocessor knee that the clinician sets up in the maker’s Stride Studio app. The user guide allows fresh water to 2 meters for an hour.',
        url: 'https://www.college-park.com/icon',
      },
    ],
  },

  // ------------------------------------------------------------ Ankles and feet
  feet: {
    cols: ['How it works', 'User weight limit', 'Activity level', 'Sizes'],
    items: [
      {
        id: 'proprio-foot', name: 'Proprio Foot', maker: 'Össur', kind: 'mpk',
        cells: ['Motor adjusts ankle angle', '275 lb (125 kg)', 'K2, K3', null],
        text: 'Lifts the toe in swing and adapts to slopes and stairs. Allows heels up to 2 in (5 cm).',
        url: 'https://www.ossur.com/en-us/prosthetics/feet/proprio-foot',
      },
      {
        id: 'empower', name: 'Empower', maker: 'Ottobock', kind: 'powered',
        cells: ['Motor adds push-off', '287 lb (130 kg)', 'K3', '25 to 30 cm'],
        text: 'Powered ankle that helps push the user forward at the end of each step.',
        url: 'https://www.ottobock.com/en-us/product/1A1-2-61113',
      },
      {
        id: 'elan', name: 'Elan', maker: 'Blatchford', kind: 'mpk',
        cells: ['Processor adjusts hydraulic ankle', '275 lb', 'K3', '22 to 30 cm'],
        text: 'Hydraulic ankle whose resistance changes with slope and speed.',
        url: 'https://www.blatchfordmobility.com/en-us/products/feet-ankles/elan',
      },
      {
        id: 'echelon', name: 'Echelon', maker: 'Blatchford', kind: 'mech',
        cells: ['Hydraulic ankle, no electronics', '275 lb', 'K3', '22 to 30 cm'],
        text: 'Waterproof hydraulic ankle with nothing to charge.',
        url: 'https://www.blatchfordmobility.com/en-us/products/feet-ankles/echelon',
      },
      {
        id: 'avalon-k2', name: 'AvalonK2', maker: 'Blatchford', kind: 'mech',
        cells: ['Hydraulic ankle, no electronics', '330 lb', 'K2', '22 to 30 cm'],
        text: 'Designed for people who walk shorter distances at a steady pace. A vacuum-suspension version is also listed.',
        url: 'https://www.blatchfordmobility.com/en-us/products/feet-ankles/avalon-k2-prosthetic-foot',
      },
      {
        id: 'taleo', name: 'Taleo', maker: 'Ottobock', kind: 'mech',
        cells: ['Carbon-fiber springs', '330 lb (150 kg)', 'K3', '22 to 30 cm'],
        text: 'Passive carbon foot for everyday walking.',
        url: 'https://www.ottobock.com/en-us/product/1C50-61073',
      },
      {
        id: 'meta-core', name: 'META Core', maker: 'WillowWood', kind: 'mech',
        cells: ['Composite springs', '365 lb (166 kg)', null, null],
        text: 'One of a family of META feet. It has the highest published weight limit on this page.',
        url: 'https://willowwood.com/product/meta-core/',
      },
      {
        id: 'allpro-xts', name: 'AllPro XTS', maker: 'Fillauer', kind: 'mech',
        cells: ['Composite springs', '275 lb (125 kg)', 'K3, K4', null],
        text: 'For moderate to very high activity, from daily walking to sport.',
        url: 'https://media.fillauer.com/website-content/2025/03/M094-All-Languages.pdf',
      },
      {
        id: 'cp-soleus', name: 'Soleus', maker: 'College Park Industries', kind: 'mech', checked: NEW,
        cells: ['Composite springs', '220 to 275 lb, by foot size', 'Moderate to high impact', '21 to 30 cm'],
        text: 'Linked composite springs that respond in three stages, with about 10 mm of vertical give. The limit is 220 lb up to 24 cm, 250 lb at 25 and 26 cm, and 275 lb from 27 cm.',
        url: 'https://www.college-park.com/soleus',
      },
      {
        id: 'cp-odyssey-k3', name: 'Odyssey K3', maker: 'College Park Industries', kind: 'mech', checked: NEW,
        cells: ['Hydraulic ankle, no electronics', '275 lb (125 kg)', 'K3, low to moderate impact', '21 to 30 cm'],
        text: 'A curved hydraulic ankle over a carbon-fiber base. The ankle moves 9° down and 3° up.',
        url: 'https://www.college-park.com/lower-limb/prosthetic-feet/odysseyk3',
      },
      {
        id: 'xtend-foot-fri', name: 'Xtend Foot Fri', maker: 'Lindhe Xtend', kind: 'mech', checked: NEW,
        cells: ['Glass and carbon fiber', '130 to 330 lb, by category', 'Not for running', '23 to 29 cm'],
        text: 'Made for uneven ground. The limit includes anything the person carries, and the foot is set for a 10 mm heel.',
        url: 'https://www.lindhextend.com/en/products/prosthetic-foot-amputee/xtend-foot-fri',
      },
      {
        id: 'solas-sls49', name: 'Solas SLS49', maker: 'Trulife', kind: 'mech', checked: NEW,
        cells: ['Split composite keel', '350 lb (160 kg)', 'K3, K4', '22 to 30 cm'],
        text: 'The split keel lets the two sides of the foot settle separately on uneven ground.',
        url: 'https://trulife.com/products/sls49-solas',
      },
      {
        id: 'kinetic-light', name: 'Kinetic Light NSKF100', maker: 'Trulife', kind: 'mech', checked: NEW,
        cells: ['Multi-axial ankle, no electronics', '350 lb (160 kg)', 'K2', '22 to 30 cm'],
        text: 'The version without a pylon. Trulife uses several part numbers for this foot, so confirm the exact one before ordering.',
        url: 'https://trulife.com/products/kinetic-light-no-pylon-light',
      },
    ],
    ranges: [
      { id: 'proteor-feet', name: 'Foot portfolio', maker: 'PROTEOR USA', text: 'The full range of feet, including the RUSH family and children’s sizes.', url: 'https://us.proteor.com/feet/' },
      { id: 'stg-feet', name: 'Feet catalog', maker: 'ST&G USA', text: 'The full range of feet, including the ToeFlex and Dynamic Step.', url: 'https://stngco.com/prosthetics/foot/' },
    ],
  },

  // ------------------------------------------------------------ Liners and suspension
  liners: {
    cols: ['Material', 'Limb level', 'How it holds'],
    items: [
      {
        id: 'iceross-seal-in-x', name: 'Iceross Seal-In X', maker: 'Össur', kind: 'part',
        cells: ['Silicone', 'Below knee, with an above-knee version', 'Movable seal rings, no sleeve'],
        text: 'The seal can be moved to suit the limb. The above-knee version offers three seal types.',
        url: 'https://www.ossur.com/en-us/prosthetics/liners/iceross-seal-in-x',
      },
      {
        id: 'iceross-synergy', name: 'Iceross Synergy', maker: 'Össur', kind: 'part',
        cells: ['Two silicones, soft and firm', 'Below knee', 'Locking pin, or cushion'],
        text: 'Sold in a locking and a cushion version, so confirm which one the clinic wants before ordering.',
        url: 'https://www.ossur.com/en-us/prosthetics/liners/iceross-synergy-locking',
      },
      {
        id: 'iceross-upper-x', name: 'Iceross Upper-X Locking', maker: 'Össur', kind: 'part',
        cells: ['Silicone', 'Above and below elbow', 'Locking pin'],
        text: 'Made for arms, not legs. Useful alongside a <a href="/prosthetics/bionic-hands/">bionic hand</a> order.',
        url: 'https://www.ossur.com/en-gb/prosthetics/liners/iceross-upper-x-locking',
      },
      {
        id: 'alpha-silicone', name: 'ALPHA Silicone', maker: 'WillowWood', kind: 'part',
        cells: ['Platinum-cured silicone', null, null],
        text: 'Silicone with vitamin E and skin conditioners added.',
        url: 'https://willowwood.com/product-category/products/liners/alpha-silicone/',
      },
      {
        id: 'alpha-hybrid', name: 'ALPHA Hybrid', maker: 'WillowWood', kind: 'part',
        cells: ['Gel reinforced with aramid fiber', null, null],
        text: 'Part of WillowWood’s gel (TPE) family, which also includes Classic, Duo, Basic and SmartTemp.',
        url: 'https://willowwood.com/product/alpha-hybrid-akl/',
      },
      {
        id: 'skeo', name: 'Skeo and Skeo Unique', maker: 'Ottobock', kind: 'part',
        cells: ['Silicone', 'Above and below knee', 'Several systems, by model'],
        text: 'Skeo Unique is made to order from a scan or cast. Ottobock also makes Caleo (TPE) and Uneo (polyurethane) liners.',
        url: 'https://shop.ottobock.us/Prosthetics/Lower-Limb-Prosthetics/Socket-Technologies-Liners/Liners/c/1601',
      },
      {
        id: 'alps-superior-performance', name: 'Superior Performance Liner', maker: 'ALPS South', kind: 'part', checked: NEW,
        cells: ['Gel (GripGel)', 'Below and above knee', 'Locking pin, or cushion'],
        text: 'Even thickness of 3 mm or 6 mm, with extra gel at the end of the limb. ALPS lists other gels under the same name, so say which one you want.',
        url: 'https://easyliner.com/prosthetic-liners/superior-performance-liner/',
      },
      {
        id: 'alps-easyliner', name: 'EasyLiner', maker: 'ALPS South', kind: 'part', checked: NEW,
        cells: ['Gel (EasyGel)', 'Below and above knee', 'Locking pin, or cushion'],
        text: 'Comes in 3, 6 and 9 mm, and in a version that goes from 3 to 6 mm. The locking version has a reinforced end to limit stretch.',
        url: 'https://easyliner.com/prosthetic-liners/',
      },
      {
        id: 'xtend-connect', name: 'Prosthetic Quick Change Adapter (Xtend Connect)', maker: 'Lindhe Xtend', kind: 'part', checked: NEW,
        cells: ['Adapter, not a liner', 'Legs, below the socket', 'Quick connector'],
        text: 'Lets the user take the prosthesis apart to change feet or trousers, or to pack it. Rated to 330 lb (150 kg), or 220 lb (100 kg) for intensive sport.',
        url: 'https://www.lindhextend.com/en/products/prosthetic-quick-change-adapter',
      },
    ],
    ranges: [
      { id: 'anclote-vacuum', name: 'Elevated Vacuum & Suspension Components', maker: 'Anclote Manufacturing', text: 'A hand-operated vacuum pump that needs no battery, with the plates and cushions that go with it.', url: 'https://anclote.net/' },
      { id: 'stg-suspension', name: 'Suspension Systems & Liners', maker: 'ST&G USA', text: 'Silicone liners for above and below the knee, with locks, valves and sleeves.', url: 'https://www.stngco.com/' },
    ],
  },

  // ------------------------------------------------------------ Patient transfer
  transfer: {
    cols: ['Published patient limit', 'How it moves the patient', 'Staff'],
    items: [
      {
        id: 'alta-platform', name: 'ALTA Platform', maker: 'Able Innovations', kind: 'powered',
        cells: ['350 lb', 'A powered surface slides under and carries', 'One trained caregiver, says the maker'],
        text: 'Rolls into place beside the bed and completes the move at the press of a button. The maker says it is working to raise the weight limit. First US hospital site announced in 2026.',
        url: 'https://www.ableinnovations.com/alta-platform',
      },
      {
        id: 'simpull', name: 'SimPull', maker: 'The Patient Company', kind: 'powered',
        cells: ['500 lb', 'Pulls the sheet under the patient', 'One or two, depending on the source'],
        text: 'Works with sheets the hospital already uses. The maker’s own materials describe both one-person and two-person use, so agree the staffing rule with your safe-handling lead.',
        url: 'https://thepatientcompany.com/simpull',
      },
    ],
  },

  // ------------------------------------------------------------ Hospital logistics
  logistics: {
    cols: ['Best for', 'Capacity', 'Access control', 'Runtime'],
    items: [
      {
        id: 'zena-rx', name: 'Zena RX', maker: 'ST Engineering Aethon', kind: 'auto',
        cells: ['Medications, specimens', '164 L in 4 compartments', 'PIN, plus optional fingerprint', '10 hours'],
        text: 'Steel cabinet with four compartments that lock separately, so one run can serve several units.',
        url: 'https://aethon.com/zena-rx/',
      },
      {
        id: 'relayrx', name: 'RelayRx', maker: 'Relay Robotics', kind: 'auto',
        cells: ['Medications, specimens', '41 L (10 gal) bin', 'Staff badge', null],
        text: 'Compact robot with one lockable bin. It rides elevators on its own once they have been connected.',
        url: 'https://relayrobotics.com/relay-delivery-robots-for-hospitals',
      },
      {
        id: 'moxi', name: 'Moxi', maker: 'Diligent Robotics, a Serve Robotics company', kind: 'auto',
        cells: ['Pickups and drop-offs', null, null, null],
        text: 'Has an arm, so it can press elevator buttons and open doors. Used for medications, lab samples and supplies.',
        url: 'https://www.diligentrobots.com/moxi',
      },
      {
        id: 't3', name: 'T3 and T3XL', maker: 'ST Engineering Aethon', kind: 'auto',
        cells: ['Linen, meals, waste, supplies', '750 lb or 1,000 lb carts', 'Not applicable', null],
        text: 'Drives under a cart, lifts it and carries it. T3 is listed for carts up to 44 in, T3XL up to 56 in.',
        url: 'https://aethon.com/t3/',
      },
      {
        id: 'holabot', name: 'HolaBot', maker: 'Pudu Robotics', kind: 'auto',
        cells: ['Supplies, non-sensitive items', '60 kg, 120 L cabin', null, null],
        text: 'General delivery robot with an enclosed, washable cabin (IPX5) that the company also offers to hospitals.',
        url: 'https://www.pudurobotics.com/product/detail/holabot',
      },
    ],
  },

  // ------------------------------------------------------------ Gait training and exoskeletons
  gait: {
    cols: ['Where it’s used', 'User height', 'User weight limit', 'Maker lists it for'],
    items: [
      {
        id: 'lokomat', name: 'Lokomat', maker: 'Hocoma', kind: 'robotic',
        cells: ['Clinic, on a treadmill', 'Up to 2 m', '135 kg (297 lb)', 'Gait therapy'],
        text: 'Robotic leg guidance over a treadmill, with body-weight support and adjustable assistance.',
        url: 'https://www.hocoma.com/us/landing-page/lokomatpro-technical-datasheet-us/',
      },
      {
        id: 'andago', name: 'Andago', maker: 'Hocoma', kind: 'robotic',
        cells: ['Clinic, over ground', '1.35 to 2 m', '135 kg (297 lb)', 'Gait and balance training'],
        text: 'Mobile body-weight support that follows the patient, so therapy isn’t tied to a treadmill or ceiling track.',
        url: 'https://www.hocoma.com/us/solutions/andago/technical-data-sheet/',
      },
      {
        id: 'eksonr', name: 'EksoNR', maker: 'Ekso Bionics', kind: 'robotic',
        cells: ['Clinic', '5′0″ to 6′4″', '220 lb', 'Stroke, brain injury, MS, some spinal cord injuries'],
        text: 'Wearable exoskeleton for walking practice with a therapist beside the patient.',
        url: 'https://eksobionics.com/eksonr/',
      },
      {
        id: 'indego-therapy', name: 'Ekso Indego Therapy', maker: 'Ekso Bionics', kind: 'robotic',
        cells: ['Clinic', '5′1″ to 6′3″', '250 lb', 'Stroke, spinal cord injury'],
        text: 'Modular exoskeleton weighing 39 lb assembled. Femur length and hip width limits also apply.',
        url: 'https://eksobionics.com/ekso-indego-therapy/',
      },
      {
        id: 'indego-personal', name: 'Ekso Indego Personal', maker: 'Ekso Bionics', kind: 'robotic',
        cells: ['Home and community', '5′1″ to 6′3″', '250 lb', 'Spinal cord injury, T3 to L5'],
        text: 'Personal version of the Indego. Eligibility is decided case by case.',
        url: 'https://eksobionics.com/ekso-indego-personal/',
      },
      {
        id: 'rewalk-7', name: 'ReWalk 7', maker: 'Lifeward', kind: 'robotic',
        cells: ['Home and community', '5′3″ to 6′2″, as a guide', '220 lb', 'Spinal cord injury, T7 to L5'],
        text: 'Personal exoskeleton whose labeling covers stairs and curbs. The user needs a trained companion and must be able to use crutches.',
        url: 'https://golifeward.com/products/rewalkpersonal-exoskeleton/',
      },
    ],
  },

  // ------------------------------------------------------------ Hand and arm therapy
  handTherapy: {
    cols: ['Trains', 'Setting', 'How it helps the movement'],
    items: [
      {
        id: 'amadeo', name: 'Amadeo', maker: 'Tyromotion', kind: 'robotic',
        cells: ['Fingers and hand', 'Clinic', 'Moves each finger, with as much help as needed'],
        text: 'Guides the fingers one by one or together. Surface EMG can pick up weak muscle activity.',
        url: 'https://tyromotion.com/en/products/amadeo/',
      },
      {
        id: 'diego', name: 'Diego', maker: 'Tyromotion', kind: 'robotic',
        cells: ['Arm and shoulder', 'Clinic, seated', 'Takes some of the arm’s weight'],
        text: 'Supports one or both arms from above during three-dimensional movement practice.',
        url: 'https://tyromotion.com/en/products/diego/',
      },
      {
        id: 'armeo-power', name: 'Armeo Power', maker: 'Hocoma', kind: 'robotic',
        cells: ['Arm and hand', 'Clinic', 'Powered exoskeleton guides the arm'],
        text: 'For early therapy, when the patient can’t yet move the arm alone.',
        url: 'https://www.hocoma.com/us/solutions/armeo-power/technical-data-sheet/',
      },
      {
        id: 'armeo-spring', name: 'Armeo Spring', maker: 'Hocoma', kind: 'mech',
        cells: ['Arm and hand', 'Clinic', 'Springs offset the arm’s weight, no motors'],
        text: 'For patients who have some movement and need support to use it.',
        url: 'https://www.hocoma.com/us/solutions/armeo-spring-2/technical-data-sheet/',
      },
      {
        id: 'syrebo', name: 'Syrebo rehabilitation gloves', maker: 'Syrebo', kind: 'robotic',
        cells: ['Fingers and hand', 'Clinic and home models', 'Air pressure opens and closes a soft glove'],
        text: 'Modes include passive, mirror and task training. In mirror training, a sensor glove on the stronger hand drives the other.',
        url: 'https://www.syrebo.com/rehabilitation-system-for-clinic/soft-robotic-glove',
      },
    ],
  },

  // ------------------------------------------------------------ Assistive arms
  arms: {
    cols: ['Lifts', 'Reach', 'Arm weight', 'Controlled by'],
    items: [
      {
        id: 'jaco', name: 'Jaco', maker: 'Kinova', kind: 'robotic',
        cells: ['3.5 lb (1.6 kg) mid-reach', '900 mm (35 in)', '5.2 kg (11.5 lb)', 'The wheelchair’s own controls'],
        text: 'Lifts a little less at full stretch: 2.9 lb (1.3 kg). Runs from the wheelchair battery and works with joystick, head array or sip-and-puff.',
        url: 'https://assistive.kinovarobotics.com/product/jaco-robotic-arm',
      },
      {
        id: 'iarm', name: 'iARM', maker: 'Assistive Innovations', kind: 'robotic',
        cells: ['3.3 lb (1.5 kg) at full reach', null, null, 'Joystick, keypad or phone'],
        text: 'Dutch-made arm that mounts on a wheelchair or a tripod and draws on the wheelchair battery.',
        url: 'https://www.assistive-innovations.com/robotarm/robot-iarm',
      },
    ],
  },

  // ------------------------------------------------------------ Humanoids
  humanoids: {
    cols: ['Height', 'Weight', 'Payload', 'Published runtime'],
    items: [
      {
        id: 'robee-m', name: 'RoBee M', maker: 'Oversonic Robotics', kind: 'pilot',
        cells: ['About 180 cm', '150 kg', '5 kg per arm', 'Up to 4 hours'],
        text: 'Italian humanoid on a wheeled base, developed for healthcare. The maker lists moving materials between wards and supporting rehabilitation programs.',
        url: 'https://www.oversonicrobotics.com/robee-m/',
      },
      {
        id: 'gr-3', name: 'GR-3', maker: 'Fourier', kind: 'pilot',
        cells: ['165 cm', '71 kg', 'About 3 kg per arm', 'About 3 hours'],
        text: 'Walking humanoid with a soft outer shell, designed for conversation and companionship more than lifting.',
        url: 'https://support.fftai.com/en/gr3/getting-started/general-information',
      },
      {
        id: 'nurabot', name: 'Nurabot', maker: 'Foxconn with Kawasaki', kind: 'pilot',
        cells: [null, null, null, null],
        text: 'Wheeled nursing assistant with two arms, tested at Taichung Veterans General Hospital in Taiwan for medication and specimen runs. Kawasaki has targeted a market launch in fiscal 2026.',
        url: 'https://kawasakirobotics.com/eu-africa/?p=6250',
      },
    ],
  },

  // ------------------------------------------------------------ Robotic hands (for robots, not worn)
  robotHands: {
    cols: ['Joints', 'Weight', 'Whole-hand payload', 'Touch sensing'],
    items: [
      {
        id: 'revo-3', name: 'Revo 3', maker: 'BrainCo', kind: 'robothand',
        cells: ['21, all driven', null, '20 kg', 'Fingertips and palm, depending on version'],
        text: 'BrainCo publishes 33 grasp patterns, a grip force of at least 100 N and a fingertip pinch of at least 25 N. It comes in four versions that differ only in touch sensing.',
        url: 'https://www.brainco.tech/product/revo3',
        photo: { src: '/assets/img/models/revo-3.webp', alt: 'BrainCo Revo 3 robotic hand on a stand, holding a loop of red string between its fingers', credit: 'BrainCo', permissionOnFile: true },
      },
      {
        id: 'revo-2', name: 'Revo 2', maker: 'BrainCo', kind: 'robothand',
        cells: ['11, with 6 driven', '383 g', '20 kg', 'Touch version only'],
        text: 'The lighter of the two hands, with a published pinch force of at least 15 N. In BrainCo’s own film it picks up and cracks an egg. Basic, Pro and Touch versions are listed.',
        url: 'https://www.brainco.tech/product/revo2',
        photo: { src: '/assets/img/models/revo-2.webp', alt: 'Three BrainCo Revo 2 robotic hands on a white stand, in dark gray, silver and gold', credit: 'BrainCo', permissionOnFile: true },
      },
    ],
  },
};

/** Models in one or more groups, and how many makers they come from. Every count on the site uses these. */
export const countModels = (...keys) => keys.reduce((n, k) => n + models[k].items.length, 0);
export const countMakers = (...keys) => new Set(keys.flatMap((k) => [...models[k].items, ...(models[k].ranges || [])].map((m) => manufacturerOf(m.maker)?.name || makerBase(m.maker)))).size;
export const allGroups = Object.keys(models);
export const prostheticGroups = ['hands', 'hooks', 'elbows', 'control', 'partial', 'knees', 'feet', 'liners'];

/** Build gate: complete entries only, and no maker photo without a clear answer on permission. */
const CLAIM = /\b(?:best|leading|FDA|cleared|approved)\b/i;
export function checkModels(groups) {
  const problems = [];
  const seen = new Set();
  for (const [key, g] of Object.entries(groups)) {
    if (!g.items.length) problems.push(`models: ${key} is empty`);
    for (const m of g.items) {
      const at = `models: ${key}/${m.id}`;
      if (!m.id || !m.name || !m.maker || !m.text || !/^https:\/\//.test(m.url || '')) problems.push(`${at}: incomplete`);
      if (seen.has(m.id)) problems.push(`${at}: duplicate id`);
      seen.add(m.id);
      if (!kinds[m.kind]) problems.push(`${at}: unknown kind "${m.kind}"`);
      if (m.cells.length !== g.cols.length) problems.push(`${at}: needs ${g.cols.length} cells`);
      if (m.photo && !(typeof m.photo.permissionOnFile === 'boolean' && m.photo.src && m.photo.alt && m.photo.credit)) problems.push(`${at}: photo needs src, alt, credit, and permissionOnFile set to true or false`);
      if (CLAIM.test(m.text)) problems.push(`${at}: remove marketing or regulatory wording`);
    }
    for (const r of g.ranges || []) {
      const at = `models: ${key}/${r.id}`;
      if (!r.id || !r.name || !r.maker || !r.text || !/^https:\/\//.test(r.url || '')) problems.push(`${at}: incomplete`);
      if (seen.has(r.id)) problems.push(`${at}: duplicate id`);
      seen.add(r.id);
      if (CLAIM.test(r.text)) problems.push(`${at}: remove marketing or regulatory wording`);
    }
  }
  return problems;
}
