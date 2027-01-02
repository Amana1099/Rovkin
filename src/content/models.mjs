// Product models shown on the product type pages, grouped by type.
//
// RULES
// - Figures come only from the manufacturer's own published pages (`url`). Where a maker's pages disagree,
//   or we could not find a figure, leave the cell out: the page shows a dash with the note "Not published".
// - Every model is REFERENCE ONLY. A listing is not a partnership (see guide.mjs for partner rules).
// - Each model has its own page. Its official figures are in products.json (see products.mjs).
//   Keep permission letters in the private registry. This repository is public.
// - `usSalesEnded: true` means the maker's own site says it no longer sells the model in the US. The page says so and has no spec sheet.
// - `checked` is the date we read the maker's figures, when it differs from `checkedOn`.
import { kinds } from './guide.mjs';
import { makerBase, manufacturerOf } from './manufacturers.mjs';

export const checkedOn = '2026-12-29';
const day = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
/** "last checked December 24, 2026", "checked December 24 to 28, 2026" or "checked December 29, 2026 to January 1, 2027". */
export const checkedBetween = (dates) => {
  const sorted = [...dates].sort(), [first, last] = [sorted[0], sorted.at(-1)];
  if (first === last) return `last checked ${day(first)}`;
  if (first.slice(0, 7) === last.slice(0, 7)) return `checked ${day(first).split(',')[0]} to ${Number(last.slice(8))}, ${last.slice(0, 4)}`;
  return `checked ${day(first)} to ${day(last)}`;
};
const JAN = '2027-01-01';

export const models = {
  // ------------------------------------------------------------ Bionic hands
  hands: {
    cols: ['Sizes', 'Weight', 'Grips', 'Water rating'],
    items: [
      {
        id: 'brainco-bionic-hand', name: 'Intelligent Bionic Hand', maker: 'BrainCo', kind: 'myo',
        cells: ['Two: standard and Mini', '546 g, Mini 512 g', '18 gestures shown', null],
        text: 'Worn prosthetic hand that reads nerve and muscle signals from the arm, so each finger can move on its own. It comes in standard and Mini sizes, each with eight or two electrodes. We confirm U.S. availability and regulatory status with your quote.',
        url: 'https://www.brainco-hz.com/',
      },
      {
        id: 'covvi-hand', name: 'COVVI Hand', maker: 'COVVI', kind: 'myo',
        cells: ['Small, medium, large', '570 to 703 g, by size and wrist', 'More than 24', 'IP44, with its glove on'],
        text: 'Bionic hand with motors in the fingers and a powered thumb. It is offered with a Flex, Straight or Friction wrist. We confirm which wrists ship today with your quote.',
        url: 'https://www.covvi.com/covvi-hand/covvi-collection/',
      },
      {
        id: 'i-limb-quantum', name: 'i-Limb Quantum', maker: 'Össur', kind: 'myo',
        cells: ['Extra small to large', '472 to 558 g, by size', '24 preset, plus 12 custom', null],
        text: 'Hand with individually powered fingers and a thumb that rotates electronically. Grips can be chosen by gesture, app, muscle signal or Grip Chip.',
        url: 'https://www.ossur.com/en-us/prosthetics/upper-limb/i-limb-quantum',
      },
      {
        id: 'i-limb-ultra', name: 'i-Limb Ultra', maker: 'Össur', kind: 'myo',
        cells: ['Extra small to large', '472 to 528 g, by size', '18', 'Not waterproof'],
        text: 'Powered fingers and thumb, controlled by app or muscle signal, with a natural resting position. The thumb can also be positioned by hand.',
        url: 'https://www.ossur.com/en-us/prosthetics/arms/i-limb-ultra',
      },
      {
        id: 'bebionic', name: 'bebionic hand', maker: 'Ottobock', kind: 'myo',
        cells: ['Small, medium', '402 to 689 g, by size and wrist', '14, with 8 active at a time', null],
        text: 'Multi-grip hand sold with several wrist options, including a flexion wrist that locks in steps. The clinician and user choose which eight grips are active.',
        url: 'https://www.ottobock.com/en-us/product/8E70-61081',
      },
      {
        id: 'michelangelo', name: 'Michelangelo hand', maker: 'Ottobock', kind: 'myo', checked: JAN,
        cells: ['Size 7¾', 'About 510 g', '7 hand positions', null],
        text: 'Four movable fingers and a separately powered thumb, part of Ottobock’s Axon-Bus system. It swaps with the AxonHook on the same wrist.',
        url: 'https://www.ottobock.com/en-us/product/8E500-60921',
      },
      {
        id: 'taska-cx', name: 'TASKA CX', maker: 'TASKA Prosthetics', kind: 'myo',
        cells: ['Small, medium', 'From 430 g', null, 'IP67'],
        text: 'The smaller of TASKA’s two hands. Whether the wrist is also sealed depends on the connection the clinic chooses.',
        url: 'https://www.taskaprosthetics.com/products/taska-cx',
      },
      {
        id: 'taska-handgen2', name: 'TASKA HandGen2', maker: 'TASKA Prosthetics', kind: 'myo',
        cells: ['Medium, large', 'From 556 g', null, 'IP67'],
        text: 'Larger hand with a published overall carry load of 20 kg. Its knuckles release to protect the fingers and can be reset, and the thumb rotates by motor. Confirm which wrist the clinic needs, because the quick-disconnect version is heavier than the low-profile one.',
        url: 'https://www.taskaprosthetics.com/products/taska-gen2/',
      },
      {
        id: 'myo-kinisi', name: 'Myo Kinisi', maker: 'Steeper', kind: 'myo',
        cells: ['7¼, 7¾ and 8¼ in', '530 to 565 g', '5 control modes', 'Not waterproof'],
        text: 'Myoelectric hand with a published grip force of about 90 N and four wrist options. Opening and closing speed, auto-grip and the control mode are set in an app.',
        url: 'https://www.steepergroup.com/prosthetics/upper-limb-prosthetics/hands/myo-kinisi/',
      },
      {
        id: 'hero-pro', name: 'Hero PRO', maker: 'Open Bionics', kind: 'myo',
        cells: ['Small, medium, large', '1.21 lb, full system', '7 modes', 'IP27, not for immersion'],
        text: 'Below-elbow system for adults. Wireless sensors, called MyoPods, sit on the arm, so there is no cable between socket and hand.',
        url: 'https://openbionics.com/hero-pro-3/',
      },
      {
        id: 'hero-rgd', name: 'Hero RGD', maker: 'Open Bionics', kind: 'myo', checked: JAN,
        cells: ['Medium, large', 'About 1.27 lb, full system', '7 modes', 'IP28, fresh water only'],
        text: 'The rugged version of the Hero PRO, with five motors and the same wireless sensors. The maker rates it IP28: fresh water up to 1.1 m deep for up to 31 minutes. It isn’t meant for salt water or diving.',
        url: 'https://openbionics.com/hero-rgd/',
      },
      {
        id: 'hero-arm', name: 'Hero Arm', maker: 'Open Bionics', kind: 'myo',
        cells: ['3 hand sizes', null, 'Up to 6', 'IP20, not waterproof'],
        text: 'Open Bionics’ original below-elbow arm, offered from age 8. The user guide says to keep it away from water.',
        url: 'https://openbionics.com/en/hero-arm-user-guide/',
      },
      {
        id: 'junior-myo', name: 'Junior Myo', maker: 'Steeper', kind: 'myo',
        cells: ['6¾ in', '320 g', '9 control modes', 'Not waterproof'],
        text: 'A single-size myoelectric hand for children from age 8 through to small adult hands. It opens and closes in one grip, driven by electrodes or switches, with nine ways to set up the control. Confirm the wrist fitting, because it comes with four different ones.',
        url: 'https://www.steepergroup.com/prosthetics/upper-limb-prosthetics/hands/junior-myo/',
      },
    ],
  },

  // ------------------------------------------------------------ Electric hooks and grippers
  hooks: {
    cols: ['Grip force', 'Opening', 'Weight', 'Water rating'],
    items: [
      {
        id: 'axonhook', name: 'AxonHook', maker: 'Ottobock', kind: 'myo',
        cells: ['110 N', '130 mm', '440 g', 'Protected against water spray'],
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
        id: 'dynamicarm-plus', name: 'DynamicArm Plus', maker: 'Ottobock', kind: 'myo',
        cells: ['Above the elbow or higher', 'Up to 11 lb (5 kg)', null, null],
        text: 'Electrically driven elbow that works with Ottobock’s hands and grippers.',
        url: 'https://www.ottobock.com/en-us/product/12K110N-60898',
      },
      {
        id: 'espire', name: 'Espire Elbow (Pro and Hybrid)', maker: 'Steeper', kind: 'powered',
        cells: ['Above the elbow', '4 kg active lift, Pro', null, 'IP22, not water-resistant'],
        text: 'Two elbows for people with limb loss above the elbow. The Pro bends under power; the Hybrid has no motor in the joint and uses an adjustable counterbalance and an electric lock. Both have a published weight limit of 25 lb (11.3 kg).',
        url: 'https://www.steepergroup.com/prosthetics/upper-limb-prosthetics/espire%E2%84%A2-elbow/',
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
        url: 'https://www.ossur.com/en-us/prosthetics/upper-limb/pipdriver',
      },
      {
        id: 'mcpdriver', name: 'MCPDriver', maker: 'Naked Prosthetics, an Össur line', kind: 'mech',
        cells: ['First segment of a finger', 'The knuckle', 'Index to small finger'],
        text: 'Restores finger length and moves from the knuckle. Enough of the finger must remain to work the ring.',
        url: 'https://www.ossur.com/en-us/prosthetics/upper-limb/mcpdriver',
      },
      {
        id: 'thumbdriver', name: 'ThumbDriver', maker: 'Naked Prosthetics, an Össur line', kind: 'mech',
        cells: ['First segment of the thumb', 'The remaining thumb joints', 'Thumb'],
        text: 'Gives the hand something to pinch against after thumb loss.',
        url: 'https://www.ossur.com/en-us/prosthetics/upper-limb/thumbdriver',
      },
      {
        id: 'griplock', name: 'GripLock Finger', maker: 'Naked Prosthetics, an Össur line', kind: 'mech',
        cells: ['Partial hand, proximal to the knuckle (MCP joint)', 'Positioned by the user, no motor', 'Index to small finger'],
        text: 'A finger that locks in stepped positions and releases with a latch. It can be combined with the three Driver devices.',
        url: 'https://www.ossur.com/en-au/prosthetics/upper-limb/griplock-finger',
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
        cells: ['300 lb (136 kg)', 'IP68, not corrosion resistant', 'About 2 days, average use', 'K2 to K4'],
        text: 'Hydraulic knee with sensors that adjust resistance through each step. The water rating depends on the version, so check the serial number on units already in service.',
        url: 'https://www.ottobock.com/en-us/product/3C88-3-3C98-3-22923',
      },
      {
        id: 'genium-x4', name: 'Genium X4', maker: 'Ottobock', kind: 'mpk',
        cells: ['Up to 330 lb (150 kg), by adapter', 'IP66/IP68, not with torsion adapter', 'About 5 days', 'K2 to K4'],
        text: 'Microprocessor knee with five activity modes. It may be fitted only by professionals who have completed Ottobock’s training for it.',
        url: 'https://www.ottobock.com/en-gb/product/3B5-4-61135',
      },
      {
        id: 'rheo-knee-xc', name: 'Rheo Knee XC', maker: 'Össur', kind: 'mpk',
        cells: ['300 lb (243 lb for high impact)', 'IP34, fresh water', '48 to 72 hours, by activity', 'K2 to K4'],
        text: 'Controls resistance with magnetic fluid in place of hydraulic valves. Rain and splashes are fine. Submerging it is not.',
        url: 'https://www.ossur.com/en-us/prosthetics/knees/rheo-knee-xc',
      },
      {
        id: 'navii', name: 'Navii', maker: 'Össur', kind: 'mpk',
        cells: ['300 lb (243 lb for high impact)', 'IP68', 'About 70 hours', 'K2 to K4'],
        text: 'Össur’s submersible microprocessor knee, with a mechanical lock that engages at three angles.',
        url: 'https://www.ossur.com/en-us/prosthetics/knees/navii',
      },
      {
        id: 'power-knee', name: 'Power Knee', maker: 'Össur', kind: 'powered',
        cells: ['256 lb (116 kg)', 'IP54, fresh water', 'About 25 hours per battery', 'K2, K3'],
        text: 'Motor-driven knee that lifts and swings the leg instead of only controlling resistance.',
        url: 'https://www.ossur.com/en-us/prosthetics/knees/power-knee',
      },
      {
        id: 'orion3', name: 'Orion3', maker: 'Blatchford', kind: 'mpk',
        cells: ['275 lb (220 lb at K4)', 'IP55', 'Up to 3 days', 'K2 to K4'],
        text: 'Hybrid hydraulic and pneumatic microprocessor knee with 130° of flexion.',
        url: 'https://www.blatchfordmobility.com/en-us/products/knees/orion3',
      },
      {
        id: 'linx', name: 'Linx', maker: 'Blatchford', kind: 'mpk',
        cells: ['275 lb (125 kg)', 'Weatherproof', 'Up to 3 days', 'K3'],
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
        id: 'allux-2', name: 'Allux 2', maker: 'PROTEOR USA', kind: 'mpk',
        cells: ['275 lb (220 lb at K4)', 'IP44', 'About 4 days at 5,000 steps a day', 'K2 to K4'],
        text: 'Hydraulic knee with four pivot points. The linkage shortens the leg during swing, which adds toe clearance. A back-up battery is included. It isn’t in PROTEOR USA’s current knee collection, so ask about U.S. supply first.',
        url: 'https://us.proteor.com/knees/allux-2/',
      },
      {
        id: 'plie-3', name: 'Plié 3', maker: 'PROTEOR USA', kind: 'mpk',
        cells: ['275 lb (220 lb for high activity)', 'IP67, fresh water', '24 hours each, 2 included', 'K2 to K4'],
        text: 'Comes with two interchangeable batteries. The maker says to keep it out of salt and chlorinated water.',
        url: 'https://us.proteor.com/knees/plie-3/',
      },
    ],
  },

  // ------------------------------------------------------------ Ankles and feet
  feet: {
    cols: ['How it works', 'User weight limit', 'Activity level', 'Sizes'],
    items: [
      {
        id: 'proprio-foot', name: 'Proprio Foot', maker: 'Össur', kind: 'mpk',
        cells: ['Motor adjusts ankle angle', 'Up to 275 lb (125 kg), by size', 'K2, K3', '22 to 30 cm'],
        text: 'Lifts the toe in swing and adapts to slopes and stairs. Allows heels up to 2 in (5 cm).',
        url: 'https://www.ossur.com/en-us/prosthetics/feet/proprio-foot',
      },
      {
        id: 'empower', name: 'Empower', maker: 'Ottobock', kind: 'powered',
        cells: ['Motor adds push-off', 'Up to 287 lb (130 kg), by size', 'K3', '25 to 30 cm'],
        text: 'Powered ankle that helps push the user forward at the end of each step.',
        url: 'https://www.ottobock.com/en-us/product/1A1-2-61113',
      },
      {
        id: 'taleo', name: 'Taleo', maker: 'Ottobock', kind: 'mech',
        cells: ['Carbon-fiber springs', 'Up to 330 lb (150 kg), by size', 'K3', '22 to 30 cm'],
        text: 'Passive carbon foot for everyday walking.',
        url: 'https://www.ottobock.com/en-us/product/1C50-61073',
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
        id: 'xtend-foot-fri', name: 'Xtend Foot Fri', maker: 'Lindhe Xtend', kind: 'mech',
        cells: ['Glass and carbon fiber', '130 to 330 lb, by category', 'K3 to K4', '23 to 29 cm'],
        text: 'Made for uneven ground. The limit includes anything the person carries, and the foot is set for a 10 mm heel.',
        url: 'https://www.lindhextend.com/en/products/prosthetic-foot-amputee/xtend-foot-fri',
      },
      {
        id: 'solas-sls49', name: 'Solas SLS49', maker: 'Trulife', kind: 'mech',
        cells: ['Split composite keel', '350 lb (160 kg), 274 lb at high impact', 'K3, K4', '22 to 30 cm'],
        text: 'The split keel lets the two sides of the foot settle separately on uneven ground. Do not put it under water: Trulife says it must not be immersed.',
        url: 'https://trulife.com/products/sls49-solas',
      },
      {
        id: 'kinetic', name: 'Kinetic SKF20', maker: 'Trulife', kind: 'mech',
        cells: ['Multi-axial ankle, composite keel', 'Up to 350 lb (160 kg), by size', 'K2', '22 to 30 cm'],
        text: 'A K2 foot with a built-in multi-direction ankle, supplied already joined to its pylon. The foot shell cannot be removed. The 350 lb limit applies only to sizes 26 to 30 cm, so check smaller sizes on Trulife’s chart.',
        url: 'https://trulife.com/products/kinetic-dark',
      },
      {
        id: 'kinetic-edge', name: 'Kinetic Edge NSKF300', maker: 'Trulife', kind: 'mech',
        cells: ['Multi-axial ankle, composite keel', 'Up to 350 lb (160 kg), by size', 'K2', '22 to 30 cm'],
        text: 'A K2 foot with a built-in ankle that moves in several directions and a removable sandal-toe shell. It has a livelier keel than the Kinetic Light. The 350 lb limit applies only to sizes 26 to 30 cm, so check smaller sizes on Trulife’s chart.',
        url: 'https://trulife.com/products/kinetic-edge-light',
      },
      {
        id: 'kinetic-light', name: 'Kinetic Light NSKF100', maker: 'Trulife', kind: 'mech',
        cells: ['Multi-axial ankle, no electronics', 'Up to 350 lb (160 kg), by size', 'K2', '22 to 30 cm'],
        text: 'The version without a pylon. Trulife uses several part numbers for this foot, so confirm the exact one before ordering.',
        url: 'https://trulife.com/products/kinetic-light-no-pylon-light',
      },
      {
        id: 'childs-play-energy', name: 'Child’s Play Energy SEF13', maker: 'Trulife', kind: 'mech',
        cells: ['Dynamic response composite keel', '144 lb (65 kg)', 'Low to high activity', '13 to 21 cm'],
        text: 'A child’s version of Trulife’s Energy foot, with a springy keel inside a finished foot shape. It fits all lower-limb levels including Symes, and starts at size 13 cm. Move up a keel level for a long below-knee limb or heavy loads.',
        url: 'https://trulife.com/products/childs-play-energy-light',
      },
      {
        id: 'proteor-rogue-2', name: 'RUSH ROGUE 2', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Fiberglass with shock and rotation unit', '365 lb (166 kg)', 'K3, K4', '22 to 29 cm'],
        text: 'A fiberglass foot with a built-in unit that gives under vertical load and lets the foot rotate up to 15 degrees each way. It is waterproof and also comes in EVAQ8 vacuum and H2O barefoot versions. At high impact the category chart stops at 350 lb, so match weight and activity before ordering.',
        url: 'https://us.proteor.com/feet-2-2/rogue-2/',
      },
      {
        id: 'proteor-rampage', name: 'RUSH RAMPAGE', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Fiberglass keel and sole plate', '365 lb (166 kg)', 'K3, K4', '22 to 29 cm'],
        text: 'A waterproof fiberglass foot that PROTEOR made lighter and easier to fit with a cosmetic cover than its earlier RUSH feet. It needs 168 to 184 mm of build height depending on size. At high impact the category chart stops at 350 lb.',
        url: 'https://us.proteor.com/feet-2-2/rampage/',
      },
      {
        id: 'proteor-rampage-lp', name: 'RUSH RAMPAGE LP', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Fiberglass, low profile', '365 lb (166 kg), 315 lb at high impact', 'K3, K4', '22 to 29 cm'],
        text: 'The lower version of the RAMPAGE for people with less room under the socket: it needs 114 to 121 mm. It is waterproof fiberglass and also comes in EVAQ8 and H2O versions. The full 365 lb applies at low impact only. The limit is 350 lb at moderate impact and 315 lb at high impact.',
        url: 'https://us.proteor.com/feet-2-2/rampage-lp-2/',
      },
      {
        id: 'proteor-hipro', name: 'RUSH HiPro', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Fiberglass keel and sole plate', '365 lb (166 kg)', 'K3, K4', '22 to 29 cm'],
        text: 'A flexible glass composite foot made for all kinds of ground. It is waterproof and needs 165 to 181 mm of build height depending on size. At high impact the category chart stops at 350 lb.',
        url: 'https://us.proteor.com/feet-2-2/hipro/',
      },
      {
        id: 'proteor-rush-evaq8', name: 'RUSH EVAQ8 feet', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Fiberglass with walking-driven vacuum pump', '365 lb (166 kg), 350 lb or less at high impact', 'K3, K4', '22 to 29 cm'],
        text: 'A vacuum system in the rubber heel pulls vacuum with every step to help hold the socket on the limb. PROTEOR offers it on four RUSH feet: ROGUE 2, RAMPAGE, HiPro and RAMPAGE LP. A hose links the foot to the socket, and its valves and tubing may need periodic cleaning.',
        url: 'https://us.proteor.com/feet-2-2/evaq8-portfolio/',
      },
      {
        id: 'proteor-rush-h2o', name: 'RUSH H2O feet', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Fiberglass with built-in grip sole', '365 lb (166 kg)', 'K3, K4, barefoot use', '22 to 29 cm'],
        text: 'Waterproof fiberglass feet for showering, pools and other barefoot use, with a grip sole and rubber toe instead of a foot shell. PROTEOR makes four: ROGUE 2, RAMPAGE, HiPro and RAMPAGE LP. They are not everyday outdoor feet: PROTEOR says heavy use on pavement, rocks or concrete can damage them early and voids the warranty.',
        url: 'https://us.proteor.com/feet-2-2/h2o-portfolio/',
      },
      {
        id: 'proteor-rover', name: 'RUSH ROVER', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Fiberglass, very low profile', '365 lb (166 kg)', 'K3, K4', '22 to 30 cm'],
        text: 'A very low waterproof fiberglass foot for long residual limbs, needing 54 to 64 mm of build height. At 950 g in size 26 it weighs more than the taller RAMPAGE and HiPro. It is missing from PROTEOR USA’s November 2025 ordering guide, so confirm availability first.',
        url: 'https://us.proteor.com/feet-2-2/rover/',
      },
      {
        id: 'proteor-kid', name: 'RUSH Kid', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Fiberglass, very low profile', '135 lb (61 kg), 120 lb at high impact', 'K3, K4', '19 to 21 cm'],
        text: 'A waterproof fiberglass foot for children, with a 51 mm build height. It covers sizes 19 to 21 cm up to 135 lb, or 120 lb at high impact. It is missing from PROTEOR USA’s November 2025 ordering guide, so confirm availability first.',
        url: 'https://us.proteor.com/feet-2-2/kid/',
      },
      {
        id: 'proteor-chopart', name: 'RUSH Chopart', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Glass composite plate bonded to socket', '365 lb (166 kg)', 'K2, K3, K4', '19 to 30 cm'],
        text: 'A foot plate for partial-foot amputations (Chopart, Lisfranc, Pirogoff and Boyd), bonded and laminated to the socket instead of bolted to a pylon. It takes up about 1.125 in under the heel in size 26. A separate child weight chart stops at 135 lb.',
        url: 'https://us.proteor.com/feet-2-2/chopart/',
      },
      {
        id: 'proteor-shockwave', name: 'ShockWave', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Carbon with shock and rotation unit', '325 lb (147 kg)', 'K3, K4', '23 to 30 cm'],
        text: 'A carbon foot with a built-in unit that absorbs vertical load and allows rotation, for active walkers. The limit falls to 255 lb for high-impact use. PROTEOR’s own documents print slightly different build heights, so confirm clearance for the exact size.',
        url: 'https://us.proteor.com/feet-2-2/shockwave/',
      },
      {
        id: 'proteor-agilix', name: 'PROTEOR Agilix', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Carbon keel and sole plate, multi-axial', '365 lb (166 kg)', 'K3', '22 to 31 cm'],
        text: 'A light carbon foot for K3 walkers that absorbs vertical shock and moves in several directions. PROTEOR designed it for low to moderate impact and does not recommend it for high-impact or K4 users.',
        url: 'https://us.proteor.com/feet-2-2/agilix/',
      },
      {
        id: 'proteor-dynadapt', name: 'DynAdapt', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Carbon keel and sole plate, multi-axial', '365 lb (166 kg)', 'K3, K4', '22 to 31 cm'],
        text: 'A slim carbon foot whose narrow ankle is easy to cover cosmetically. The toe and heel are both split, so each side can settle on uneven ground. The limit falls to 285 lb for high-impact use, above which it is a special order.',
        url: 'https://us.proteor.com/feet-2-2/dynadapt/',
      },
      {
        id: 'proteor-sierra', name: 'Sierra', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Carbon keel and sole plate', '365 lb (166 kg)', 'K3', '22 to 31 cm'],
        text: 'A carbon foot with an angled top that lengthens the spring for a softer, smoother step. A full-length heel brings the foot flat early for a steady base. The limit falls to 285 lb for high-impact use.',
        url: 'https://us.proteor.com/feet-2-2/sierra/',
      },
      {
        id: 'proteor-highlander', name: 'Highlander', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Carbon keel and sole plate', '365 lb (166 kg)', 'K3', '22 to 31 cm'],
        text: 'A carbon foot for active people with long residual limbs, with a split toe for uneven ground. PROTEOR says it is often preferred by above-knee users for its stability. Heavier users, or high-impact use above 285 lb, need the Highlander MAX.',
        url: 'https://us.proteor.com/feet-2-2/highlander/',
      },
      {
        id: 'proteor-highlander-max', name: 'Highlander MAX', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Carbon keel and sole plate, heavy duty', '500 lb (226 kg)', 'K3', '26 to 31 cm'],
        text: 'The heavy-duty Highlander, for users up to 500 lb at low impact. It comes in the three stiffest categories and only in sizes 26 to 31 cm. It is made to order, and the connecting parts must carry the same load, so confirm the 34 mm component kit.',
        url: 'https://us.proteor.com/feet-2-2/highlander/',
      },
      {
        id: 'proteor-pacifica', name: 'Pacifica', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Carbon, low profile', '365 lb (166 kg)', 'K3', '24 to 31 cm'],
        text: 'A low carbon foot for long residual limbs, with the connector sitting inside the foot shell for easier cosmetic finishing. It leaves room for a rotator or shock absorber above it. If clearance is tighter, compare the Pacifica LP.',
        url: 'https://us.proteor.com/feet-2-2/pacifica/',
      },
      {
        id: 'proteor-pacifica-lp', name: 'Pacifica LP', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Carbon, very low profile', '365 lb (166 kg)', 'K3', '22 to 31 cm'],
        text: 'The lower of the two Pacifica feet, for long residual limbs where every millimeter counts. The page says it needs less than 2 in of clearance, but PROTEOR’s own documents print different build heights, so confirm the figure for the exact size. It is carbon and water-resistant, not waterproof.',
        url: 'https://us.proteor.com/feet-2-2/pacifica/',
      },
      {
        id: 'proteor-ethos-lp', name: 'ETHOS LP', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Carbon and fiberglass, low profile', '365 lb (166 kg)', 'K3 (child version K4)', '22 to 30 cm; child 19 to 21 cm'],
        text: 'A low foot with a fiberglass core and carbon outer layers, and a rubber plate that lets it tilt and rotate. It needs only 57 to 63 mm for adults and is waterproof. The adult limit falls to 285 lb for high-impact use, and the child version stops at 132 lb.',
        url: 'https://us.proteor.com/feet-2-2/ethos-lp/',
      },
      {
        id: 'proteor-dynastep', name: 'DynaStep', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Split-toe spring blade in molded foam', '176 or 220 lb (80 or 100 kg), by size', 'K2', '22 to 29 cm'],
        text: 'An energy-returning foot for K2 walkers, with the blade molded inside a finished foam foot. It can be paired with the 1D111 multi-axis ankle for more movement on uneven ground. It must be kept dry, and the weight limit is low, so check both before choosing it.',
        url: 'https://us.proteor.com/feet-2-2/proteor-dyna-step/',
      },
      {
        id: 'proteor-gery', name: 'Gery', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Foam foot with inner core', '330 lb (150 kg)', 'K1, K2', '22 to 29 cm'],
        text: 'A light foam foot for K1 and K2 users that adjusts to shoes with different heel heights. PROTEOR says it is not suitable for people with both legs amputated. Confirm water use: the instructions allow fresh water only, not salt or chlorinated water.',
        url: 'https://us.proteor.com/feet-2-2/gery/',
      },
      {
        id: 'proteor-easyrun', name: 'EasyRun Blade', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Curved fiberglass running blade', '242 lb (110 kg)', 'Jogging and running', '6 stiffness categories'],
        text: 'A running blade for everyday joggers rather than sprinters, with a replaceable grip sole. PROTEOR’s instructions describe it for exercise, meaning jogging or running. It is missing from PROTEOR USA’s November 2025 ordering guide, so confirm availability first.',
        url: 'https://us.proteor.com/feet-2-2/easyrun-blade/',
      },
      {
        id: 'proteor-hopper', name: 'Hopper Blade', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Carbon running blade', '242 lb (110 kg)', 'Fitness walking to running', '2 heights, 5 stiffness levels each'],
        text: 'A sports blade made by Hopper from reused aerospace carbon, sold in the US through PROTEOR USA. There are two heights: Audacieuse needs 24 cm of clearance and Intrépide needs 19 cm. Measure clearance with the shoe on before choosing.',
        url: 'https://us.proteor.com/feet-2-2/hopper/',
      },
      {
        id: 'proteor-exoneo-core', name: 'EXONEO CORE', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Springs, toe joint and cushioned heel', '330 lb (150 kg)', 'K1, K2', '21 to 29 cm'],
        text: 'A foot for K1 and K2 walkers that uses springs, a moving toe joint and a soft heel to absorb load. It absorbs up to 20 mm at the heel and needs under 80 mm of build height. It comes in sandal toe only, and small sizes have lower weight limits.',
        url: 'https://us.proteor.com/feet-2-2/exoneo-core/',
      },
      {
        id: 'proteor-outsider', name: 'OUTSIDER by HOPPER', maker: 'PROTEOR USA', kind: 'mech',
        cells: ['Split carbon blade with foam heel and sole', '243 or 287 lb (110 or 130 kg), by size', 'Walking and running', '24 to 30 cm'],
        text: 'A light carbon foot meant for both daily walking and running, with no need to switch prostheses between them. The heel and sole are one continuous foam pad. The maker does not state a K-level on the page, so confirm suitability with PROTEOR USA.',
        url: 'https://us.proteor.com/feet-2-2/outsider/',
      },
    ],
  },

  // ------------------------------------------------------------ Liners and suspension
  liners: {
    cols: ['Material', 'Limb level', 'How it holds'],
    items: [
      {
        id: 'iceross-seal-in-x', name: 'Iceross Seal-In X', maker: 'Össur', kind: 'part',
        cells: ['Silicone', 'Below knee, with an above-knee version', 'Movable seal rings, no sleeve'],
        text: 'The seal ring can be moved to suit the limb. Both the below-knee and above-knee versions take three seal types: X-Classic, X-Grip and X-Volume.',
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
        id: 'skeo', name: 'Skeo and Skeo Unique', maker: 'Ottobock', kind: 'part',
        cells: ['Silicone', 'Above and below knee', 'Several systems, by model'],
        text: 'Skeo Unique is made to order from a scan or cast. Ottobock also makes Caleo (TPE) and Uneo (polyurethane) liners.',
        url: 'https://shop.ottobock.us/Prosthetics/Lower-Limb-Prosthetics/Socket-Technologies-Liners/Liners/c/1601',
      },
      {
        id: 'xtend-connect', name: 'Xtend Connect Prime', maker: 'Lindhe Xtend', kind: 'part',
        cells: ['Adapter, not a liner', 'Legs, below the socket', 'Quick connector'],
        text: 'Lets the user take the prosthesis apart to change feet or trousers, or to pack it. Rated to 330 lb (150 kg), or 220 lb (100 kg) for intensive sport.',
        url: 'https://www.lindhextend.com/en/products/prosthetic-quick-change-adapter',
      },
    ],
  },

  // ------------------------------------------------------------ Patient transfer
  transfer: {
    cols: ['Published patient limit', 'How it moves the patient', 'Staff'],
    items: [
      {
        id: 'alta-platform', name: 'ALTA Platform', maker: 'Able Innovations', kind: 'powered',
        cells: ['352 lb (160 kg)', 'A powered surface slides under and carries', 'One trained caregiver, says the maker'],
        text: 'Rolls into place beside the bed and completes the move at the press of a button. The maker says it is working to raise the weight limit. First US hospital site announced in 2026.',
        url: 'https://www.ableinnovations.com/alta-platform',
      },
    ],
  },

  // ------------------------------------------------------------ Hospital logistics
  logistics: {
    cols: ['Best for', 'Capacity', 'Access control', 'Runtime'],
    items: [
      {
        id: 'zena-rx', name: 'Zena RX', maker: 'ST Engineering Aethon', kind: 'auto',
        cells: ['Medications, specimens', '164 L in 4 compartments', 'PIN code plus fingerprint scan', '10 hours'],
        text: 'Steel cabinet with four compartments that lock separately, so one run can serve several units.',
        url: 'https://aethon.com/zena-rx/',
      },
      {
        id: 't3', name: 'T3 and T3XL', maker: 'ST Engineering Aethon', kind: 'auto',
        cells: ['Linen, meals, waste, supplies', '750 lb or 1,000 lb carts', 'Not applicable', '9.0 hours (T3)'],
        text: 'Drives under a cart, lifts it and carries it. T3 is listed for carts up to 44 in, T3XL up to 56 in.',
        url: 'https://aethon.com/t3/',
      },
      {
        id: 'holabot', name: 'HolaBot', maker: 'Pudu Robotics', kind: 'auto',
        cells: ['Supplies, non-sensitive items', '60 kg, 120 L cabin', null, '12 h with no load'],
        text: 'General delivery robot with an enclosed, splash-resistant cabin (IPX5) that the company also offers to hospitals. Loading boxes and pagers are bought separately. Confirm with Pudu that it is still sold, because it is no longer in the current product menu.',
        url: 'https://www.pudurobotics.com/product/detail/holabot',
      },
      {
        id: 'flashbot-max', name: 'FlashBot Max', maker: 'Pudu Robotics', kind: 'auto',
        cells: ['Lightweight medical deliveries', '20 kg in 2 to 4 compartments', 'PIN or NFC', '9 h with no load'],
        text: 'Delivery robot with closed compartments that open by PIN or NFC. Pudu lists it for light medical deliveries, and it can ride elevators to serve several floors. Confirm which elevator connection your building needs, cloud or hardware.',
        url: 'https://www.pudurobotics.com/en/products/flashbot-new',
      },
      {
        id: 'pudu-t300', name: 'PUDU T300', maker: 'Pudu Robotics', kind: 'auto',
        cells: ['Heavy loads and carts', '300 kg', 'Not applicable', '8 h full load, 12 h empty'],
        text: 'Open platform robot for heavy loads, with attachments for lifting and towing carts. Pudu lists it for hospitals and says it can take elevators between floors. The maker shows no locking compartments, so confirm how loads are secured.',
        url: 'https://www.pudurobotics.com/en/products/pudut300',
      },
    ],
  },

  // ------------------------------------------------------------ Gait training and exoskeletons
  gait: {
    cols: ['Where it’s used', 'User height', 'User weight limit', 'Maker lists it for'],
    items: [
      {
        id: 'lokomat', name: 'Lokomat', maker: 'Hocoma', kind: 'robotic', usSalesEnded: true,
        cells: ['Clinic, on a treadmill', 'Up to 2 m or 1.95 m, by version', '135 kg (297 lb)', 'Gait therapy'],
        text: 'Robotic leg guidance over a treadmill, with body-weight support and adjustable assistance. Hocoma’s U.S. website says it has ended its sales in the United States, so ask us about availability first.',
        url: 'https://www.hocoma.com/us/solutions/lokomat/technical-data-sheet/',
      },
      {
        id: 'andago', name: 'Andago', maker: 'Hocoma', kind: 'robotic', usSalesEnded: true,
        cells: ['Clinic, over ground', '1.35 to 2 m', '135 kg (297 lb)', 'Gait and balance training'],
        text: 'Mobile body-weight support that follows the patient, so therapy isn’t tied to a treadmill or ceiling track. Hocoma’s U.S. website says it has ended its sales in the United States, so ask us about availability first.',
        url: 'https://www.hocoma.com/us/solutions/andago/technical-data-sheet/',
      },
      {
        id: 'rewalk-7', name: 'ReWalk 7', maker: 'Lifeward', kind: 'robotic',
        cells: ['Home, community and rehabilitation institutions', '5′3″ to 6′3″ (160 to 190 cm)', '220 lb', 'Spinal cord injury: T7 to L5 at home and in the community, T4 to T6 in rehabilitation institutions'],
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
        text: 'Guides the fingers one by one or together. An optional surface EMG module, sold in selected countries only, can pick up muscle activity even when little or no finger movement is visible.',
        url: 'https://www.tyromotion.com/product/amadeo-hand-rehabilitation/',
      },
      {
        id: 'diego', name: 'Diego', maker: 'Tyromotion', kind: 'robotic',
        cells: ['Arm and shoulder', 'Clinic, seated', 'Takes some of the arm’s weight'],
        text: 'Supports one or both arms from above during three-dimensional movement practice.',
        url: 'https://www.tyromotion.com/product/diego-arm-rehabilitation-device/',
      },
      {
        id: 'armeo-power', name: 'Armeo Power', maker: 'Hocoma', kind: 'robotic', usSalesEnded: true,
        cells: ['Arm and hand', 'Clinic', 'Powered exoskeleton guides the arm'],
        text: 'For early therapy, when the patient can’t yet move the arm alone. Hocoma’s U.S. website says it has ended its sales in the United States, so ask us about availability first.',
        url: 'https://www.hocoma.com/us/solutions/armeo-power/technical-data-sheet/',
      },
      {
        id: 'armeo-spring', name: 'Armeo Spring', maker: 'Hocoma', kind: 'mech', usSalesEnded: true,
        cells: ['Arm and hand', 'Clinic', 'Springs offset the arm’s weight, no motors'],
        text: 'For patients who have some movement and need support to use it. Hocoma’s U.S. website says it has ended its sales in the United States, so ask us about availability first.',
        url: 'https://www.hocoma.com/us/solutions/armeo-spring-2/technical-data-sheet/',
      },
      {
        id: 'syrebo', name: 'Syrebo rehabilitation gloves', maker: 'Syrebo', kind: 'robotic',
        cells: ['Fingers and hand', 'Clinic and home models', 'Air pressure opens and closes a soft glove'],
        text: 'Modes include passive, mirror and task training. In mirror training, a sensor glove on the stronger hand drives the other.',
        url: 'https://www.syrebo.com/rehabilitation-system-for-clinic/hand-rehabilitation-robot-sy-hr06e',
      },
    ],
  },

  // ------------------------------------------------------------ Assistive arms
  arms: {
    cols: ['Lifts', 'Reach', 'Arm weight', 'Controlled by'],
    items: [
      {
        id: 'jaco', name: 'Jaco', maker: 'Kinova', kind: 'robotic',
        cells: ['3.53 lb (1.6 kg) mid-reach', '90 cm (35.43 in)', '5.2 kg (11.46 lb)', 'The wheelchair’s own controls'],
        text: 'Lifts a little less at full stretch: 2.87 lb (1.3 kg). Runs from the wheelchair battery and works with joystick, head array or sip-and-puff.',
        url: 'https://assistive.kinovarobotics.com/product/jaco-robotic-arm',
      },
      {
        id: 'iarm', name: 'iARM', maker: 'Assistive Innovations', kind: 'robotic',
        cells: ['1.5 kg', null, null, 'Joystick, keypad or phone'],
        text: 'Robotic arm that mounts on a wheelchair or a tripod and draws on the wheelchair battery.',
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
        cells: ['180 cm', '150 kg', '5 kg per arm', 'Up to 4 hours, typical use'],
        text: 'Humanoid with jointed legs and omnidirectional wheels under its feet, developed for healthcare. The maker lists moving materials between wards and supporting rehabilitation programs.',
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
        url: 'https://global.kawasaki.com/en/corp/newsroom/news/detail/?f=20250704_7252',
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
      },
      {
        id: 'revo-2', name: 'Revo 2', maker: 'BrainCo', kind: 'robothand',
        cells: ['11, with 6 driven', '383 g without wrist', '20 kg', 'Touch version only'],
        text: 'A compact robot hand with a published weight of 383 g without the wrist and a pinch force of at least 15 N. Basic, Pro and Touch versions are listed; only Touch senses contact, so confirm which one is quoted.',
        url: 'https://www.brainco.tech/product/revo2',
      },
      {
        id: 'revo-1', name: 'Revo 1', maker: 'BrainCo', kind: 'robothand',
        cells: ['10, with 6 driven', '540 g ±5 g', '30 kg', 'Touch version only'],
        text: 'A five-finger robot hand with ten joints, six of them driven. BrainCo publishes a whole-hand load of 30 kg, more than it publishes for the later Revo 2 and Revo 3. The maker’s U.S. site lists only the newer two, so confirm U.S. availability and which version is quoted.',
        url: 'https://www.brainco-hz.com/#/product/dexterous',
      },
    ],
  },
};

/** Models in one or more groups, and how many makers they come from. Every count on the site uses these. */
export const countModels = (...keys) => keys.reduce((n, k) => n + models[k].items.length, 0);
export const countMakers = (...keys) => new Set(keys.flatMap((k) => [...models[k].items, ...(models[k].ranges || [])].map((m) => manufacturerOf(m.maker)?.name || makerBase(m.maker)))).size;
export const allGroups = Object.keys(models);
export const prostheticGroups = ['hands', 'hooks', 'elbows', 'partial', 'knees', 'feet', 'liners'];

/** Build gate: complete entries only, and no maker photo. */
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
      if (m.photo) problems.push(`${at}: maker photos don’t belong on the site. Our own pictures go in src/assets/img/models/`);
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
