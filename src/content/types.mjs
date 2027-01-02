// Product type pages. Each one shows the models in models.mjs[`models`] and lives under a hub.
// `category` is the value preselected on the inquiry form.
// Counts in the text come from models.mjs, so they can't drift from what the page shows.
import { countModels, countMakers } from './models.mjs';

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
export const word = (n) => WORDS[n] || String(n);
const count = (key) => word(countModels(key));
const Count = (key) => count(key).replace(/^./, (c) => c.toUpperCase());
const makers = (key) => word(countMakers(key));

export const types = {
  hands: {
    path: '/prosthetics/bionic-hands/', nav: 'Bionic hands', hub: 'upper', models: 'hands', category: 'upper-limb', img: 'top-bionic-hands',
    short: 'Fingers that move individually, controlled by muscle signals.',
    title: 'Bionic Hands Compared: Models & Specs | Rovkin Robotics',
    description: `${Count('hands')} bionic hands side by side: size, weight, grips and water rating from each maker’s own pages, plus what a prosthetic clinic should check first.`,
    h1: 'Bionic hands',
    lead: `Published sizes, weights, grips and water ratings for ${count('hands')} hands from ${makers('hands')} makers, for licensed clinics narrowing a shortlist.`,
    define: ['What is a bionic hand?', 'A bionic hand is a hand prosthesis with motors in it. Sensors on the skin read signals from the muscles that remain in the arm, and the hand opens, closes or changes grip in response. Clinicians call it a myoelectric hand. When the fingers move individually, it is also called multi-articulating.'],
    checks: [
      ['Hand size', 'Not every model comes in every size. Match the hand to the other side first, because it can rule out half the list.'],
      ['Work and water', 'Dishes, rain and yard work need a sealed hand. Ask whether the rating covers the wrist connection too.'],
      ['Wrist connection', 'A hand has to match the wrist and battery already in the socket, or the socket plan has to change.'],
      ['Clinic eligibility', 'Several makers want product training before a first fitting. Allow time for it in the schedule.'],
    ],
    faq: [
      ['How much does a bionic hand cost?', 'There is no single price. The total includes the hand, wrist, socket, sensors, batteries, fitting and training, and makers quote licensed clinics, not the public. We request itemized pricing for the exact configuration your clinic specifies.'],
      ['Which bionic hand is best?', 'No one hand is best for everyone. Hand size, daily tasks, exposure to water, muscle signals and payer rules all matter. We compare the published figures, and the prosthetist decides with the patient.'],
      ['Are bionic hands waterproof?', 'Some are sealed. TASKA publishes IP67 for its CX and HandGen2, and Open Bionics rates the Hero RGD IP28 for fresh water. COVVI lists IP44, with its glove on. The original Hero Arm is not waterproof.'],
      ['Can a bionic hand feel?', 'Not in the way a natural hand does. A few models give feedback, for example by turning fingertip pressure into a vibration on the arm.'],
    ],
    related: ['hooks', 'elbows', 'partial'], guide: 'myoelectric-vs-body-powered',
  },
  hooks: {
    path: '/prosthetics/electric-hooks/', nav: 'Electric hooks and grippers', hub: 'upper', models: 'hooks', category: 'upper-limb', img: 'top-electric-hooks',
    short: 'Strong, simple grip for work and tools.',
    title: 'Electric Prosthetic Hooks & Grippers | Rovkin Robotics',
    description: 'Electric hooks and grippers for prosthetic arms compared by grip force, opening and weight, with what to confirm before a clinic orders.',
    h1: 'Electric hooks and grippers',
    lead: 'When the job is gripping hard and seeing what you grip, a two-finger device often does it better than a hand.',
    define: ['What is an electric hook?', 'An electric hook, or electric terminal device, is a motorized gripper that takes the place of a prosthetic hand. It opens and closes from the same muscle signals as a myoelectric hand. It has fewer moving parts and a clear view of the object, so many people keep one for work and a hand for the rest of the day.'],
    checks: [
      ['Swap with the hand', 'If the user will switch between a hook and a hand, both have to fit the same wrist and run on the same control setup.'],
      ['Water and dust', 'A sealed hook can still sit on a wrist that isn’t. Ask for both ratings.'],
      ['Wrist movement', 'Bending at the wrist saves awkward shoulder movement. Some models build it in, others need a separate wrist.'],
      ['Tips and wear parts', 'Grip pads wear out. Ask for part numbers, prices and whether the clinic can replace them.'],
    ],
    faq: [
      ['Is an electric hook stronger than a bionic hand?', 'Often, yes. Ottobock publishes up to 160 N for its System Electric Greifer. Steeper publishes about 90 N for its Myo Kinisi hand. Compare models with the same measurement, because makers test in different ways.'],
      ['Can one person use both a hook and a hand?', 'Yes, if both fit the same wrist. Ottobock, for example, designed the AxonHook and Michelangelo hand to swap in one step.'],
      ['What about body-powered hooks?', 'They use a cable and harness and have no battery. They are durable and simple to maintain. See our guide on <a href="/guides/myoelectric-vs-body-powered/">myoelectric and body-powered arms</a>.'],
    ],
    related: ['hands', 'elbows', 'partial'], guide: 'myoelectric-vs-body-powered',
  },
  elbows: {
    path: '/prosthetics/elbows-and-arms/', nav: 'Elbows and full arms', hub: 'upper', models: 'elbows', category: 'upper-limb', img: 'top-elbows-and-arms',
    short: 'Powered elbows for limb loss above the elbow.',
    title: 'Robotic Prosthetic Arms & Powered Elbows | Rovkin Robotics',
    description: 'Robotic prosthetic arms and powered elbows for limb loss above the elbow, with published lift limits and what a clinic should confirm before ordering.',
    h1: 'Robotic prosthetic arms and powered elbows',
    lead: 'Compare robotic prosthetic arms for limb loss above the elbow. The elbow decides which hands and wrists are possible, so start there and then choose the hand.',
    define: ['What is a robotic prosthetic arm?', 'A robotic prosthetic arm is an artificial arm with motors in the elbow, wrist or hand. Many are controlled by signals from the user’s own muscles. Clinicians usually call it a powered or myoelectric prosthesis. A prosthetist fits it, and it is often built from parts by more than one maker.'],
    checks: [
      ['Lift and load limits', 'Active lift and locked load are two different numbers. Get both for the whole arm, including the hand.'],
      ['Total weight', 'Every gram hangs from the socket. Add up elbow, wrist, hand and battery before you compare.'],
      ['Which hands it accepts', 'Ask for the maker’s current compatibility list and not an older brochure.'],
      ['Control sites', 'A higher-level loss leaves fewer muscles to read. Pattern recognition may help, and it adds a component and training time.'],
    ],
    faq: [
      ['What is a powered prosthetic elbow?', 'It uses a motor to bend and straighten a prosthetic arm, so the user can place the hand without a cable and harness doing the lifting. It is used after limb loss above the elbow or at the shoulder.'],
      ['Is this the same as a robotic arm on a wheelchair?', 'No. A prosthetic arm is worn by someone with limb loss. A <a href="/assistive-robotic-arms/">wheelchair-mounted robotic arm</a> is attached to the chair, for people who have limited use of their own arms.'],
      ['Can a powered elbow work with another maker’s hand?', 'Often. It depends on the wrist connector, voltage and control system. We ask both makers to confirm the pairing in writing before anything is ordered.'],
      ['What is pattern recognition?', 'It is a control method that reads several muscles together and learns the pattern for each movement. The user thinks about closing the hand or bending the elbow, and the system matches the pattern.'],
      ['Are powered elbows waterproof?', 'Don’t assume so. Water resistance differs by model, so check the manufacturer’s user guide before ordering.'],
    ],
    related: ['hands', 'hooks', 'liners'], guide: 'myoelectric-vs-body-powered', next: 'sourcing-prosthetics-from-several-makers',
  },
  partial: {
    path: '/prosthetics/partial-hand-and-fingers/', nav: 'Partial hand and fingers', hub: 'upper', models: 'partial', category: 'upper-limb', img: 'top-partial-hand-and-fingers',
    short: 'Mechanical and powered devices for finger and thumb loss.',
    title: 'Prosthetic Fingers & Partial-Hand Devices | Rovkin Robotics',
    description: 'Prosthetic fingers and partial-hand devices compared by where the finger was lost, which joint moves the device, and whether it needs a battery.',
    h1: 'Partial-hand and finger devices',
    lead: 'The right device depends on exactly where the finger or thumb was lost. This page sorts models by that first.',
    define: ['What is a partial-hand prosthesis?', 'A partial-hand prosthesis replaces one or more fingers, the thumb or part of the palm while the wrist stays intact. Most are body-driven: the person’s own remaining joints move them, with no motor or battery. A few have a small motor in each digit.'],
    checks: [
      ['Which joints remain', 'A device that moves from the middle joint needs that joint to bend. The clinician’s measurements decide this.'],
      ['Custom build time', 'Most are made to measure. Ask for the casting kit, turnaround and remake policy together.'],
      ['Workplace use', 'Tell the maker about gloves, chemicals and vibration if the user is going back to manual work.'],
      ['More than one digit', 'Devices can sometimes be combined on one hand. Ask the maker to review the layout.'],
    ],
    faq: [
      ['Do prosthetic fingers need batteries?', 'Most don’t. The PIPDriver, MCPDriver and ThumbDriver are moved by the user’s own joints. The i-Digits Quantum is powered and does need charging.'],
      ['What is the difference between a PIPDriver and an MCPDriver?', 'Where the finger was lost. The PIPDriver suits loss in the middle or end segment and moves from the middle joint. The MCPDriver suits loss in the first segment and moves from the knuckle.'],
      ['Can you order for a patient directly?', 'No. These are fitted by licensed clinicians. Your prosthetist or hand therapist can contact us about supply.'],
    ],
    related: ['hands', 'hooks', 'liners'], guide: 'myoelectric-vs-body-powered',
  },
  knees: {
    path: '/prosthetics/microprocessor-knees/', nav: 'Microprocessor and powered knees', hub: 'lower', models: 'knees', category: 'lower-limb', img: 'top-microprocessor-knees',
    short: `${Count('knees')} knees compared by weight limit, water and battery.`,
    title: 'Microprocessor & Powered Knees Compared | Rovkin Robotics',
    description: `${Count('knees')} microprocessor and powered prosthetic knees compared by weight limit, water rating, battery life and activity level, from the makers’ own pages.`,
    h1: 'Microprocessor and powered knees',
    lead: `Weight limit, water rating, battery life and activity level for ${count('knees')} knees from ${makers('knees')} makers, so a clinic can shorten the list before calling anyone.`,
    define: ['What is a microprocessor knee?', 'A microprocessor knee is a prosthetic knee with sensors and a small computer that adjust how easily the joint bends, many times a second. That helps it react to slopes, changes of speed and stumbles. It does not push the leg forward. A powered knee adds a motor that does.'],
    checks: [
      ['Weight limit and activity level', 'Read these together. Some knees have a lower limit for high-impact users.'],
      ['Clinician certification', 'Ottobock limits Genium X4 fitting to professionals trained on it. Check each maker’s rule before you quote the patient’s plan.'],
      ['Charging routine', 'Battery life runs from about a day to several days. Match it to how the person lives and travels.'],
      ['Payer documentation', 'Medicare’s policy sets criteria by functional level. Your clinic owns the paperwork, and we can request the maker’s coding support.'],
      ['Service and loaners', 'Ask about service intervals, turnaround and what the patient wears in the meantime.'],
    ],
    faq: [
      ['Does Medicare cover microprocessor knees for K2 patients?', 'It can. The Lower Limb Prostheses policy (LCD L33787) added coverage for functional level 2 from September 1, 2024, when all listed criteria are met. Read the <a href="https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=33787" rel="noopener">current policy at CMS</a> before relying on this, because policies change.'],
      ['What is the difference between a microprocessor knee and a powered knee?', 'A microprocessor knee controls resistance. A powered knee also has a motor that bends and straightens the joint. Powered knees weigh more and need more charging.'],
      ['Which microprocessor knees can get wet?', 'Published ratings differ. Navii, Genium X4 and C-Leg 4 are listed as IP68, QUATTRO and Plié 3 as IP67, Orion3 as IP55, Power Knee as IP54, Allux 2 as IP44 and Rheo Knee XC as IP34. Salt and chlorinated water have separate rules, so read the user guide.'],
      ['How long does the battery last?', 'Makers publish about 25 hours for each Power Knee battery, 24 hours for each of the Plié 3’s two batteries, about 2 days for C-Leg 4, 2 to 3 days for QUATTRO and Rheo Knee XC, up to 3 days for Orion3 and Linx, about 70 hours for Navii, about 4 days for Allux 2 and about 5 days for Genium X4. Real use varies.'],
    ],
    related: ['feet', 'liners'], guide: 'microprocessor-vs-powered-vs-mechanical-knees',
  },
  feet: {
    path: '/prosthetics/ankles-and-feet/', nav: 'Ankles and feet', hub: 'lower', models: 'feet', category: 'lower-limb', img: 'top-ankles-and-feet',
    short: 'Powered, microprocessor, hydraulic and carbon-fiber feet.',
    title: 'Prosthetic Feet & Ankles: Models & Limits | Rovkin Robotics',
    description: 'Powered, microprocessor, hydraulic and carbon-fiber prosthetic feet compared by weight limit, activity level and size range from the makers’ published pages.',
    h1: 'Prosthetic ankles and feet',
    lead: `${Count('feet')} feet in four families: powered, microprocessor, hydraulic, and carbon or glass fiber. The list includes feet for running, barefoot use and children.`,
    define: ['What are the types of prosthetic feet?', 'There are four broad families. Carbon and glass fiber feet store and return energy like a spring. Hydraulic ankles let the foot flex with the ground. Microprocessor ankles adjust that movement by sensor. Powered ankles add a motor that helps push off. The first two need no charging.'],
    checks: [
      ['Build height', 'Ankles with electronics or hydraulics are taller. Measure clearance before looking at anything else.'],
      ['Heel height and shoes', 'Some feet allow for different heels and some are set for one. Ask what the person actually wears.'],
      ['Stiffness category', 'Most carbon feet are ordered by body weight, foot size and activity. A wrong category means a return.'],
      ['Pairing with the knee', 'If the knee comes from another maker, ask both whether the warranty holds.'],
    ],
    faq: [
      ['What does a microprocessor ankle do?', 'It senses slope and walking phase and changes the ankle’s angle or resistance. The aim is better toe clearance and steadier footing on ramps and stairs. It needs charging.'],
      ['Which prosthetic feet have the highest weight limit?', 'On this page, PROTEOR USA lists 500 lb (226 kg) for the Highlander MAX and 365 lb (166 kg) for many of its other feet. Trulife lists 350 lb (160 kg) for its Solas and Kinetic feet. These limits are usually for low-impact use, and most fall for high-impact use, so check the maker’s chart.'],
      ['Can a prosthetic foot be used with any shoe?', 'No. The foot is aligned for a particular heel height. A few models, such as the Proprio Foot, let the user adjust for heels up to 2 inches.'],
    ],
    related: ['knees', 'liners'], guide: 'prosthetic-k-levels',
  },
  liners: {
    path: '/prosthetics/liners-and-suspension/', nav: 'Liners and suspension', hub: 'lower', models: 'liners', category: 'lower-limb', img: 'top-liners-and-suspension',
    short: 'Silicone, gel and polyurethane liners, pins and seals.',
    title: 'Prosthetic Liners & Suspension Systems | Rovkin Robotics',
    description: 'Prosthetic liners by material and suspension type: silicone, gel and polyurethane with pin, seal or vacuum. What clinics should confirm before a repeat order.',
    h1: 'Liners and suspension',
    lead: 'The least glamorous part of a prosthesis is the one the patient feels all day. It is also the one your clinic reorders most.',
    define: ['What does a prosthetic liner do?', 'A liner is a soft sleeve worn over the residual limb, inside the socket. It cushions the limb and helps hold the prosthesis on. Suspension is the method that does the holding: a locking pin, a seal, a sleeve, or a vacuum pump.'],
    checks: [
      ['Material', 'Silicone is stable and durable. Gel (TPE) is softer and can be shaped with heat. Polyurethane flows to spread pressure.'],
      ['Suspension match', 'Pin, seal and vacuum systems each need the right liner and socket. Changing one usually changes the others.'],
      ['Skin and allergies', 'The clinician should review ingredients such as mineral oil or vitamin E for the patient.'],
      ['Reorder plan', 'Set sizes, quantities and lead times once, then repeat. We can track the schedule for your clinic.'],
    ],
    faq: [
      ['What is the difference between silicone and gel liners?', 'Silicone holds its shape and tends to last longer. Gel, or TPE, is softer and can be warmed and reshaped. The clinician picks the material to suit the limb and activity.'],
      ['How often are liners replaced?', 'It depends on the material, use and payer rules. Ask the maker for its replacement guidance and build it into the reorder schedule.'],
      ['What is elevated vacuum suspension?', 'A pump draws air out of the space between the liner and the socket, which holds the prosthesis on. Some pumps run on a battery. Others are worked by hand.'],
      ['Are there liners for arms?', 'Yes. Össur’s Iceross Upper-X Locking, for example, is made for limb loss above or below the elbow.'],
    ],
    related: ['knees', 'feet', 'elbows'], guide: 'prosthetic-k-levels',
  },
  gait: {
    path: '/rehabilitation-robotics/gait-and-exoskeletons/', nav: 'Gait trainers and exoskeletons', hub: 'rehab', models: 'gait', category: 'rehabilitation', img: 'top-gait-and-exoskeletons',
    short: 'Clinic systems and personal exoskeletons for walking.',
    title: 'Exoskeletons & Gait Trainers for Clinics | Rovkin Robotics',
    description: 'Robotic gait trainers and exoskeletons compared by setting, user height and weight limits, and the conditions each maker lists. For rehabilitation programs.',
    h1: 'Gait trainers and exoskeletons',
    lead: 'Two groups that are easy to mix up: systems a therapist uses in the clinic, and exoskeletons a trained person takes home.',
    define: ['What is a rehabilitation exoskeleton?', 'A rehabilitation exoskeleton is a wearable frame with motors at the hips and knees that helps a person stand and step. In a clinic, a therapist uses it to deliver repeated walking practice. A robotic gait trainer does a similar job on a treadmill, with a harness taking some of the body’s weight.'],
    checks: [
      ['Who fits', 'Height, weight, hip width and leg length limits exclude more patients than programs expect. Check them against last year’s caseload.'],
      ['Listed conditions', 'Each product names the conditions and injury levels it is for. Match those to your patients.'],
      ['Clinic or home', 'Personal models need training, a companion and home support. Buying one for clinic use is usually a mistake.'],
      ['Room and power', 'Treadmill systems need floor area, ceiling height and dedicated power. Wearable systems need a clear walkway and charging space.'],
      ['Therapist time', 'Time the fitting and removal. It decides how many sessions a day are realistic.'],
    ],
    faq: [
      ['What is the difference between a gait trainer and an exoskeleton?', 'A gait trainer stays in one room and guides the legs over a treadmill or supports body weight on wheels. An exoskeleton is worn, and the person walks over ground in it.'],
      ['Which conditions are exoskeletons used for?', 'It depends on the product. ReWalk 7 is listed for spinal cord injury at T7 to L5 at home and in the community, and at T4 to T6 inside rehabilitation institutions.'],
      ['Can someone use an exoskeleton at home?', 'Some models are made for it, including ReWalk 7. The person needs a clinical evaluation, training and usually a trained companion.'],
    ],
    related: ['handTherapy'], relatedPaths: ['/assistive-robotic-arms/'], guide: null,
  },
  handTherapy: {
    path: '/rehabilitation-robotics/hand-and-arm-therapy/', nav: 'Hand and arm therapy', hub: 'rehab', models: 'handTherapy', category: 'rehabilitation', img: 'top-hand-and-arm-therapy',
    short: 'Robotic gloves, finger trainers and arm supports.',
    title: 'Hand & Arm Rehabilitation Robots | Rovkin Robotics',
    description: 'Robotic gloves, finger trainers and arm supports for occupational and physical therapy, compared by what they train, where they’re used and how they assist.',
    h1: 'Hand and arm therapy',
    lead: 'Equipment that helps therapists give more repetitions in a session, from soft gloves to powered arm exoskeletons.',
    define: ['What is a hand rehabilitation robot?', 'It is a device that moves, or helps a person move, the fingers, hand or arm through repeated therapy exercises. Some are gloves driven by air. Others are tabletop units or arm frames. The therapist sets the exercise, the range and the amount of help.'],
    checks: [
      ['Stage of recovery', 'Some devices move a hand that can’t move yet. Others support a hand that can. Buy for the patients you see most.'],
      ['Cleaning', 'Gloves and straps touch skin all day. Get the approved cleaner list and the price of spare soft goods.'],
      ['Sizes and sides', 'Check left, right and small-hand options before counting how many units you need.'],
      ['Data', 'If the device stores session data, IT should review where it goes and who can see it.'],
    ],
    faq: [
      ['Is robotic hand therapy better than regular therapy?', 'We don’t claim that. In the UK’s <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6620612/" rel="noopener">RATULS trial</a> of 770 people, training with one robotic system did not improve arm function after stroke more than usual care did. Programs mostly use robotics to add practice alongside therapy.'],
      ['Are robotic gloves for the clinic or the home?', 'Both exist. Syrebo, for example, lists separate clinic and home models. Home use still needs a clinician to set the program.'],
      ['Is a rehabilitation glove the same as a bionic hand?', 'No. A glove helps a person move their own hand. A <a href="/prosthetics/bionic-hands/">bionic hand</a> replaces a missing one.'],
    ],
    related: ['gait'], relatedPaths: ['/assistive-robotic-arms/'], guide: null,
  },
  robotHands: {
    path: '/medical-humanoids/robotic-hands/', nav: 'Robotic hands', hub: 'humanoids', models: 'robotHands', category: 'humanoids', img: 'top-robotic-hands',
    short: 'BrainCo Revo 1, Revo 2 and Revo 3, for robots and research labs.',
    title: 'Robotic Hands: BrainCo Revo 1, 2 & 3 | Rovkin Robotics',
    description: 'BrainCo Revo 1, Revo 2 and Revo 3 robotic hands compared by joints, weight, payload and touch sensing, and how a robotic hand differs from a prosthetic hand.',
    h1: 'Robotic hands',
    lead: 'In BrainCo’s own films, Revo hands cut paper, turn a puzzle cube and crack an egg. They are built for robots and research labs, not for a person to wear.',
    define: ['What is a dexterous robotic hand?', 'A dexterous robotic hand is a motor-driven hand that attaches to a robot arm. Software moves the fingers, and sensors tell it how firmly it is holding something. A prosthetic hand does similar work, but it is worn in a socket, controlled by the person wearing it and fitted by a licensed prosthetist.'],
    checks: [
      ['Robot arm and controller', 'Confirm the mounting plate, voltage and data connection against the arm you already have.'],
      ['Touch version', 'The versions differ in what they can feel. Match that to the objects you plan to handle.'],
      ['Software time', 'A hand arrives without your task built in. Plan staff or integrator hours to program and test it.'],
      ['Intended use', 'Ask the maker to state the intended use in writing before the hand goes anywhere near patients.'],
    ],
    faq: [
      ['Is the BrainCo Revo 3 a prosthetic hand?', 'No. BrainCo describes it as a hand for industrial automation, research and robots. For a hand someone can wear, BrainCo makes the Intelligent Bionic Hand, which is on our <a href="/prosthetics/bionic-hands/">bionic hands page</a>.'],
      ['What is the difference between Revo 3 and Revo 2?', 'Revo 3 has 21 driven joints and can sense touch across the palm, depending on the version. Revo 2 has 11 joints, 6 of them driven, and weighs 383 g without the wrist. BrainCo publishes a 20 kg whole-hand payload for both. The earlier Revo 1 is listed at 30 kg.'],
      ['Who would buy a robotic hand?', 'Mostly universities, rehabilitation research labs and hospital innovation teams that already have a robot arm or humanoid. A clinic fitting patients needs a prosthetic hand instead.'],
    ],
    related: ['hands'], relatedPaths: ['/medical-humanoids/', '/assistive-robotic-arms/'], guide: 'hospital-robot-pilot-plan',
  },
};

/** How many models a type page holds. */
export const typeCount = (t) => countModels(t.models);
