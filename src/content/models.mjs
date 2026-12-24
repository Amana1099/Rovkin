// Product models shown on the product type pages, grouped by type.
//
// RULES
// - Figures come only from the manufacturer's own published pages (`url`). Where a maker's pages disagree,
//   or we could not find a figure, leave the cell out: the page shows "Ask the maker".
// - Every model is REFERENCE ONLY. A listing is not a partnership (see guide.mjs for partner rules).
// - `photo` needs the maker's written permission for that image on file, and is shown only with
//   `photo: { src: '/assets/img/models/x.jpg', alt: '…', credit: 'Maker', permissionOnFile: true }`.
//   Keep permission letters in the private registry. This repository is public.
import { kinds } from './guide.mjs';

export const checkedOn = '2026-12-24';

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
        id: 'i-limb-quantum', name: 'i-Limb Quantum', maker: 'Össur', kind: 'myo',
        cells: [null, null, '24 preset, plus 12 custom', null],
        text: 'Hand with individually powered fingers and a thumb that rotates electronically. Grips can be chosen by gesture, app, muscle signal or Grip Chip.',
        url: 'https://www.ossur.com/en-us/prosthetics/upper-limb/i-limb-quantum',
      },
      {
        id: 'i-limb-ultra', name: 'i-Limb Ultra', maker: 'Össur', kind: 'myo',
        cells: [null, null, '18', null],
        text: 'Powered fingers and thumb, controlled by app or muscle signal, with a natural resting position. The thumb can also be positioned by hand.',
        url: 'https://www.ossur.com/en-us/prosthetics/arms/i-limb-ultra',
      },
      {
        id: 'bebionic', name: 'bebionic hand', maker: 'Ottobock', kind: 'myo',
        cells: ['Small, medium', 'Varies by wrist', '14, with 8 active at a time', null],
        text: 'Multi-grip hand sold with several wrist options, including a flexion wrist that locks in steps. The clinician and user choose which eight grips are active.',
        url: 'https://www.ottobock.com/en-us/product/8E70-61081',
      },
      {
        id: 'michelangelo', name: 'Michelangelo hand', maker: 'Ottobock', kind: 'myo',
        cells: [null, 'About 510 g', '7 hand positions', null],
        text: 'Four movable fingers and a separately powered thumb, part of Ottobock’s Axon-Bus system. It swaps with the AxonHook on the same wrist.',
        url: 'https://www.ottobock.com/en-us/product/8E500-60921',
      },
      {
        id: 'ability-hand', name: 'Ability Hand', maker: 'PSYONIC', kind: 'myo',
        cells: [null, '490 g', '32 (19 preset)', 'IP64'],
        text: 'Fingertip pressure sensors trigger a vibration on the user’s arm, so grip can be felt as well as seen.',
        url: 'https://www.psyonic.io/ability-hand',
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
        text: 'Larger hand with a published overall carry load of 20 kg (44 lb).',
        url: 'https://www.taskaprosthetics.com/products/taska-gen2/',
      },
      {
        id: 'myo-kinisi', name: 'Myo Kinisi', maker: 'Steeper', kind: 'myo',
        cells: ['7¼, 7¾ and 8¼ in', '530 to 565 g', '5 control modes', null],
        text: 'Myoelectric hand from the UK with a published grip force of about 90 N and four wrist options. Speed and grip strength are set in an app.',
        url: 'https://www.steepergroup.com/prosthetics/upper-limb-prosthetics/hands/myo-kinisi/',
      },
      {
        id: 'hero-pro', name: 'Hero PRO', maker: 'Open Bionics', kind: 'myo',
        cells: [null, 'About 1.21 lb, full system', '7 modes', 'IPX7'],
        text: 'Below-elbow system for adults. Wireless sensors, called MyoPods, sit on the arm, so there is no cable between socket and hand.',
        url: 'https://openbionics.com/open-bionics-sets-new-benchmark-with-launch-of-hero-rgd-and-hero-pro/',
      },
      {
        id: 'hero-rgd', name: 'Hero RGD', maker: 'Open Bionics', kind: 'myo',
        cells: [null, 'About 1.27 lb, full system', null, null],
        text: 'The rugged version of the Hero PRO, with five motors and the same wireless sensors. The maker describes it as waterproof. Ask for the current rating.',
        url: 'https://openbionics.com/waterproof-bionic-arm-for-veterans/',
      },
      {
        id: 'hero-arm', name: 'Hero Arm', maker: 'Open Bionics', kind: 'myo',
        cells: [null, null, '6 modes', 'Splash-proof only'],
        text: 'The original below-elbow model, offered from age 8. The user guide says to keep it away from water.',
        url: 'https://openbionics.com/en/hero-arm-user-guide/',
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
        url: 'https://www.college-park.com/espire-transition/',
      },
      {
        id: 'coapt', name: 'Complete Control Gen2', maker: 'Coapt', kind: 'control',
        cells: ['Any powered arm it supports', 'Not applicable', null, null],
        text: 'A control system, not an arm. It reads the pattern of several muscles at once and drives hands, wrists and elbows from other makers.',
        url: 'https://coaptengineering.com/technology',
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
        id: 'quattro', name: 'QUATTRO', maker: 'Proteor', kind: 'mpk',
        cells: ['300 lb (136 kg)', 'IP67', '2 to 3 days', 'K3, K4'],
        text: 'Microprocessor knee with 135° of flexion and a published unit weight of 3.65 lb.',
        url: 'https://us.proteor.com/knees/proteor-quattro/',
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
        url: 'https://www.assistive-innovations.com/en/robotic-arms/iarm',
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
        text: 'The hand in our home page film. BrainCo publishes 33 grasp patterns, a grip force of at least 100 N and a fingertip pinch of at least 25 N. It comes in four versions that differ only in touch sensing.',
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

/** Build gate: complete entries only, and no maker photo without permission on file. */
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
      if (m.photo && !(m.photo.permissionOnFile === true && m.photo.src && m.photo.alt && m.photo.credit)) problems.push(`${at}: photo needs src, alt, credit and written permission on file`);
      if (/\b(?:best|leading|FDA|cleared|approved)\b/i.test(m.text)) problems.push(`${at}: remove marketing or regulatory wording`);
    }
  }
  return problems;
}
