// Buying guides. Each opens with a direct answer, then the detail, then sources.
// Regulatory and coverage statements must link to the official page. `updated` is the date the facts were last checked.

const cms = ['CMS: Lower Limb Prostheses policy (LCD L33787)', 'https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=33787'];
const updated = '2026-12-24';

export const guides = [
  {
    slug: 'microprocessor-vs-powered-vs-mechanical-knees', updated, img: 'knee', alt: 'Illustration of a white and graphite microprocessor knee on a steel pylon', category: 'lower-limb',
    nav: 'Microprocessor, powered or mechanical knee?',
    title: 'Microprocessor vs Powered vs Mechanical Knees | Rovkin Robotics',
    description: 'What separates microprocessor, powered and mechanical prosthetic knees, who each tends to suit, and the questions a clinic should ask before ordering one.',
    h1: 'Microprocessor, powered or mechanical knee?',
    answer: 'A microprocessor knee uses sensors to adjust resistance while the person walks. A powered knee also has a motor that moves the joint. A mechanical knee has neither, so there is nothing to charge. The right choice depends on activity level, weight, daily routine and payer rules, and it is made by the prosthetist with the patient.',
    table: {
      caption: 'Three kinds of prosthetic knee compared', cols: ['Question', 'Mechanical', 'Microprocessor', 'Powered'],
      rows: [
        ['What controls the swing?', 'Friction, springs, air or hydraulics, set by the clinician', 'Sensors and a processor adjust resistance step by step', 'A processor plus a motor that drives movement'],
        ['Does it push the leg?', 'No', 'No', 'Yes'],
        ['Charging', 'None', 'From about daily to every few days', 'About daily, sometimes with spare batteries'],
        ['Weight', 'Usually lightest', 'Middle', 'Usually heaviest'],
        ['Water', 'Many models tolerate it', 'Ranges from splash-proof to submersible', 'Check closely. The one we list is splash-rated'],
        ['Setup', 'Mechanical adjustment', 'Software and clinician training', 'Software, clinician training and more practice for the user'],
      ],
    },
    sections: [
      ['When a microprocessor knee earns its cost', '<p>The main benefit is stability. The knee reacts when a step goes wrong, on a slope or on uneven ground. That matters most to people who walk at different speeds, use stairs and ramps, or have a history of falls.</p><p>On cost, the answer changes with the time you measure. A Dutch study of 111 people looked at six months and found the gain too small for the price. A reanalysis over a longer period found the knees became good value after four to five years of use. In the US, a 2017 RAND model reached a favorable result over ten years. It was sponsored by the American Orthotic and Prosthetic Association.</p>'],
      ['When a powered knee makes sense', '<p>A motor can help someone who struggles to rise from a chair, climb stairs or walk far on one tired leg. The trade is weight and charging. Össur, for example, lists a 256 lb (116 kg) user limit for its Power Knee, lower than most microprocessor knees on our <a href="/prosthetics/microprocessor-knees/">comparison page</a>.</p>'],
      ['When a mechanical knee is the better answer', '<p>Remote work, no reliable electricity, frequent water, a tight budget or a strong preference for simplicity are all good reasons. It is also a sensible backup for someone whose main knee goes out for service.</p>'],
      ['What Medicare looks at', '<p>Medicare ties knee coverage to a functional level, often called a <a href="/guides/prosthetic-k-levels/">K-level</a>. Since September 1, 2024 the national policy has allowed microprocessor knees for some K2 patients as well as K3 and K4. A failed trial of a simpler knee is not required for K2, but the record has to explain why a simpler knee won’t do. Private payers set their own rules.</p>'],
      ['Seven questions to ask the maker', '<ol><li>What is the weight limit at this patient’s activity level?</li><li>What build height do we need?</li><li>What does the water rating cover, and does it include salt or chlorinated water?</li><li>How long does a charge last in normal use?</li><li>Does our prosthetist need certification first?</li><li>What is the service interval, and is a loaner included?</li><li>Which feet can we pair without affecting the warranty?</li></ol>'],
    ],
    faq: [
      ['Do microprocessor knees prevent falls?', 'No device can promise that. They are designed to resist collapse when a step goes wrong, and coverage policy now asks for stumble recovery in knees for K2 patients. Ask the maker for its published studies.'],
      ['How long does a microprocessor knee last?', 'Many makers publish a three-year warranty and a service schedule. Ottobock gives an expected life of six years for the C-Leg 4 with maintenance.'],
    ],
    sources: [
      cms,
      ['CMS: Response to comments on the final policy (A59857)', 'https://www.cms.gov/medicare-coverage-database/view/article.aspx?articleId=59857&ver=3'],
      ['RAND: Economic Value of Advanced Transfemoral Prosthetics', 'https://www.rand.org/pubs/research_reports/RR2096.html'],
      ['Dutch cost study over six months (111 participants)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12614323/'],
      ['Dutch reanalysis over a longer period', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13035092/'],
      ['Össur: Power Knee', 'https://www.ossur.com/en-us/prosthetics/knees/power-knee'],
    ],
    see: ['/prosthetics/microprocessor-knees/', '/prosthetics/ankles-and-feet/'],
  },
  {
    slug: 'myoelectric-vs-body-powered', updated, img: 'hook', alt: 'Illustration of an electric two-finger gripper on a carbon-fiber forearm', category: 'upper-limb',
    nav: 'Myoelectric or body-powered arm?',
    title: 'Myoelectric vs Body-Powered Prosthetic Arms | Rovkin Robotics',
    description: 'How myoelectric and body-powered prosthetic arms differ in control, grip, durability, upkeep and training, what the research says, and how to choose.',
    h1: 'Myoelectric or body-powered arm?',
    answer: 'A myoelectric arm uses motors controlled by muscle signals. A body-powered arm uses a cable and harness moved by the shoulders. Research has not shown one to be better overall. Myoelectric arms tend to look more natural and suit light work. Body-powered arms tend to be tougher, simpler to maintain and quicker to learn.',
    table: {
      caption: 'Myoelectric and body-powered arms compared', cols: ['Question', 'Myoelectric', 'Body-powered'],
      rows: [
        ['What moves it?', 'Batteries and motors', 'A cable pulled by shoulder movement'],
        ['Grip', 'Can hold a set force without effort', 'Depends on the user’s pull or on rubber bands'],
        ['Feedback', 'Mostly visual. A few models add vibration', 'Felt through cable tension'],
        ['Upkeep', 'Charging, gloves, electronics service', 'Cables and bands, often replaced in the clinic'],
        ['Water and dirt', 'Depends on the model’s rating', 'Generally tolerant'],
        ['Training', 'Longer', 'Shorter'],
      ],
    },
    sections: [
      ['What the evidence says', '<p>A 2015 systematic review by Carey, Lura and Highsmith screened 462 papers and used 31. It found body-powered arms ahead on durability, training time, adjustment, maintenance and feedback. Myoelectric arms did better on appearance and phantom limb pain, and people accepted them more for light work. The authors concluded that evidence was too thin to say either has a general advantage. Newer hands have arrived since then, so treat it as a starting point.</p>'],
      ['Many people use more than one', '<p>A person might wear a <a href="/prosthetics/bionic-hands/">bionic hand</a> to the office and switch to an <a href="/prosthetics/electric-hooks/">electric hook</a> or body-powered hook in the workshop. If that is likely, plan the wrist and socket for both from the start.</p>'],
      ['Partial-hand loss is different', '<p>For missing fingers, the common choice is between a body-driven device moved by the remaining joints and a powered digit. Location matters more than anything else. See <a href="/prosthetics/partial-hand-and-fingers/">partial-hand devices</a>.</p>'],
      ['Questions that settle it', '<ol><li>What does the person need to do on an ordinary Monday?</li><li>Are there reliable muscle signals to control a motorized device?</li><li>How often will it get wet, dusty or knocked?</li><li>Can the person charge it every day?</li><li>How much weight can the limb tolerate?</li><li>Who will repair it, and how far away are they?</li></ol>'],
    ],
    faq: [
      ['Is a bionic arm the same as a myoelectric arm?', '“Bionic” is a marketing word. Most arms sold as bionic are myoelectric, meaning they are controlled by muscle signals.'],
      ['Can children use myoelectric arms?', 'Some models are made for them. Open Bionics, for example, offers the Hero Arm from age 8. A pediatric prosthetist should make the assessment.'],
    ],
    sources: [
      ['Carey, Lura and Highsmith, 2015: systematic review (DOI 10.1682/JRRD.2014.08.0192)', 'https://doi.org/10.1682/JRRD.2014.08.0192'],
      ['Journal of Prosthetics and Orthotics, 2017: myoelectric and body power, design options', 'https://journals.lww.com/jpojournal/fulltext/2017/10001/myoelectric_and_body_power,_design_options_for.1.aspx'],
      ['National Academies: upper-extremity prostheses', 'https://www.ncbi.nlm.nih.gov/books/NBK453290/'],
    ],
    see: ['/prosthetics/bionic-hands/', '/prosthetics/electric-hooks/', '/prosthetics/elbows-and-arms/'],
  },
  {
    slug: 'prosthetic-k-levels', updated, img: 'leg', alt: 'Illustration of a prosthetic leg with a carbon-fiber socket, a white knee unit and a carbon-fiber foot', category: 'lower-limb',
    nav: 'K-levels explained',
    title: 'Prosthetic K-Levels K0 to K4 Explained | Rovkin Robotics',
    description: 'What prosthetic K-levels K0, K1, K2, K3 and K4 mean, who assigns them, and how the level affects which knee and foot Medicare will consider covering.',
    h1: 'Prosthetic K-levels, K0 to K4',
    answer: 'K-levels are Medicare’s five functional levels for people who use a leg prosthesis. They run from K0, no ability to walk or transfer safely, to K4, high-impact activity. The level describes what the person can do or has the potential to do, and it affects which knees, feet and ankles Medicare will consider.',
    table: {
      caption: 'Medicare functional levels for lower-limb prostheses', cols: ['Level', 'What the person can do, or could do', 'Typical user'],
      rows: [
        ['K0', 'Can’t walk or transfer safely, with or without help, and a prosthesis wouldn’t improve quality of life or mobility', 'Not a candidate for a prosthesis under this policy'],
        ['K1', 'Transfers, or walks on level surfaces at a steady pace', 'Walks around the home'],
        ['K2', 'Handles low barriers such as curbs, stairs and uneven ground', 'Walks in the community, with limits'],
        ['K3', 'Walks at varying speeds and gets past most barriers', 'Walks freely in the community, may work or exercise'],
        ['K4', 'Goes beyond basic walking, with high impact or energy', 'Children, active adults and athletes'],
      ],
    },
    sections: [
      ['Who decides the level', '<p>The treating practitioner and the prosthetist assess it from the person’s history, current condition and motivation to walk. The word “potential” matters. Someone early in recovery can be assessed on where they are expected to get to, as long as the record supports it.</p>'],
      ['How it affects knees and feet', '<p>Each group of components in the policy lists the levels it is meant for. Fluid-controlled and microprocessor knees were long limited to K3 and K4. From September 1, 2024 the policy also allows them for K2 patients who meet its criteria. Makers publish levels for their products too, which you’ll see on our <a href="/prosthetics/microprocessor-knees/">knee</a> and <a href="/prosthetics/ankles-and-feet/">foot</a> pages.</p>'],
      ['What the record should show', '<ol><li>The person’s functional history before and after limb loss</li><li>Current condition, including anything else that affects walking</li><li>The level assigned and the reasons for it</li><li>Why the chosen component suits that level</li></ol><p>Your clinic owns this documentation. We can request product information from the maker to go with it.</p>'],
    ],
    faq: [
      ['Can a K-level change?', 'Yes. It can go up with rehabilitation or down with illness. A new assessment should support any change.'],
      ['Do private insurers use K-levels?', 'Many do, but they can set different coverage rules. Check the plan’s own policy.'],
    ],
    sources: [cms, ['CMS: Provider compliance tips for lower limb prostheses', 'https://www.cms.gov/training-education/medicare-learning-networkr-mln/compliance/medicare-provider-compliance-tips/lower-limb-prostheses']],
    see: ['/prosthetics/microprocessor-knees/', '/prosthetics/ankles-and-feet/'],
  },
  {
    slug: 'fda-registered-cleared-approved', updated, img: 'liner', alt: 'Illustration of two prosthetic liners next to a steel lock and coupler', category: '',
    nav: 'FDA registered, cleared or approved?',
    title: 'FDA Registered vs Cleared vs Approved | Rovkin Robotics',
    description: 'What FDA registered, listed, cleared, granted, approved and exempt mean for medical devices, how prosthetic parts are classified, and how to check a claim.',
    h1: 'FDA registered, cleared or approved?',
    answer: 'They are different things. “Registered” means a business is on FDA’s list. It is not a review of any product. “Cleared” means FDA found a device substantially equivalent to one already on the market. “Approved” is for the highest-risk devices, after FDA reviews evidence of safety and effectiveness. Many lower-risk devices are exempt from review.',
    table: {
      caption: 'FDA terms for medical devices', cols: ['Term', 'What it means', 'What it doesn’t mean'],
      rows: [
        ['Registered', 'The establishment has given FDA its name, address and activities', 'That FDA has inspected, certified or approved anything'],
        ['Listed', 'The establishment has told FDA which devices it handles', 'That FDA has reviewed those devices'],
        ['510(k) cleared', 'The device is substantially equivalent to a legally marketed one', 'That it is approved for any other use'],
        ['De Novo granted', 'A new type of low-to-moderate-risk device was authorized', 'That similar devices are covered too'],
        ['PMA approved', 'A high-risk device passed FDA’s most demanding review', 'That the seller or clinic is approved'],
        ['Exempt', 'This type of device doesn’t need a 510(k) before sale', 'That no FDA rules apply'],
      ],
    },
    sections: [
      ['Where prosthetics fit', '<p>FDA’s rules place external limb prosthetic components, such as knees, feet, sockets and powered hands and hooks, in Class I. They are generally exempt from 510(k) review (21 CFR 890.3420). Preassembled lower-limb prostheses are Class II and also exempt (21 CFR 890.3500). Arms whose powered elbow or shoulder moves in more than two ways at once have their own Class II category, which does go through 510(k) review (21 CFR 890.3450).</p><p>So “there is no 510(k)” is often the correct answer for a prosthetic component, and no reason for alarm. Ask the maker which regulation and product code it uses.</p>'],
      ['Where robotics fit', '<p>Rehabilitation exoskeletons, patient transfer equipment and assistive arms each have their own classification. A robot that only carries supplies may not be a medical device at all. The intended use decides, so check the exact model and what the maker says it is for.</p>'],
      ['How to check a claim in five minutes', '<ol><li>Ask the seller for the exact product name, the maker and the 510(k), De Novo or PMA number.</li><li>Search that number in FDA’s <a href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm" rel="noopener">510(k)</a>, <a href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm" rel="noopener">De Novo</a> or <a href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm" rel="noopener">PMA</a> database.</li><li>Compare the name and intended use with what you’re being offered.</li><li>If the answer is “exempt”, ask for the regulation number and product code.</li><li>Be wary of an “FDA registration certificate”. FDA doesn’t issue them.</li></ol>'],
    ],
    faq: [
      ['Can a company be FDA certified?', 'No. FDA does not certify device companies or issue registration certificates to them.'],
      ['Does an exempt device still follow FDA rules?', 'Yes. Registration, listing, labeling and complaint records can all still apply, depending on the device.'],
    ],
    sources: [
      ['FDA: Are there “FDA registered” or “FDA certified” medical devices?', 'https://www.fda.gov/medical-devices/consumers-medical-devices/are-there-fda-registered-or-fda-certified-medical-devices-how-do-i-know-what-fda-approved'],
      ['FDA: what its approval does and doesn’t cover', 'https://www.fda.gov/consumers/consumer-updates/it-really-fda-approved'],
      ['21 CFR 890.3420: external limb prosthetic component', 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-890/subpart-D/section-890.3420'],
      ['21 CFR 890.3450: simultaneously powered upper-extremity prosthesis', 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-890/subpart-D/section-890.3450'],
      ['21 CFR 890.3500: external assembled lower limb prosthesis', 'https://www.law.cornell.edu/cfr/text/21/890.3500'],
    ],
    see: ['/compliance/', '/manufacturers/'],
  },
  {
    slug: 'patient-transfer-equipment-evaluation', updated, img: 'transfer', alt: 'Illustration of a powered transfer platform bridging a hospital bed and a stretcher', category: 'patient-transfer',
    nav: 'Evaluating patient transfer equipment',
    title: 'How to Evaluate Patient Transfer Equipment | Rovkin Robotics',
    description: 'A step-by-step way for hospitals to evaluate powered patient transfer equipment: surfaces, weight limits, staffing, cleaning, power loss and a fair trial.',
    h1: 'How to evaluate patient transfer equipment',
    answer: 'Start with the surfaces, not the brochure. Measure the beds, stretchers and tables you move people between, then check patient weight limits, staffing, cleaning and what happens if power fails. Run a short trial on your own unit, time it from start to finish, and score every product on the same sheet.',
    sections: [
      ['Why hospitals look at this', '<p>OSHA names muscle and joint injuries, mostly from handling patients, as a leading cause of lost workdays in healthcare. It has no legal lifting limit, but its guidance says manual lifting should be minimized in all cases and eliminated when feasible. The figure often quoted is 35 pounds. It comes from research on the NIOSH lifting equation, assumes ideal conditions, and is a guideline and not a regulation.</p>'],
      ['Step 1: list your transfers', '<p>Write down the from and to surfaces, how many moves a shift, and which patients are hardest to move. Two or three routes usually make up most of the work. Buy for those.</p>'],
      ['Step 2: measure', '<ol><li>Highest and lowest height of each surface</li><li>Gap between surfaces when side by side</li><li>Clearance under beds and tables</li><li>Door, elevator and storage dimensions</li><li>Distance to a charging point</li></ol><p>Anything going near an MRI scanner needs written confirmation that it is rated for that zone.</p>'],
      ['Step 3: compare the hard limits', '<p>Published patient limits differ. The system on our <a href="/patient-transfer/">patient transfer page</a> is listed at 350 lb. Ask how many trained staff the instructions require, and whether that changes with patient weight.</p>'],
      ['Step 4: run a fair trial', '<ol><li>Use your own beds, sheets and staff.</li><li>Time the whole job, including fetching, setup, cleaning and putting away.</li><li>Include a night shift.</li><li>Practice a power failure and the emergency stop.</li><li>Ask staff, separately, whether they would use it when busy.</li></ol>'],
      ['Step 5: agree who owns it', '<p>Equipment that lives in a locked closet doesn’t get used. Name an owner on each unit, plan refresher training, and decide how faults are reported.</p>'],
    ],
    faq: [
      ['Does OSHA require powered transfer equipment?', 'There is no federal standard that names it. Employers still have a general duty to address recognized hazards, and some states have safe patient handling laws. Your safety officer should confirm what applies.'],
      ['How long should a trial last?', 'Long enough to cover every shift and your hardest transfers. One to two weeks on one unit is a sensible minimum.'],
    ],
    sources: [
      ['OSHA: facts about safe patient handling (OSHA 3708)', 'https://www.osha.gov/sites/default/files/publications/OSHA3708.pdf'],
      ['OSHA: safe patient handling in healthcare', 'https://www.osha.gov/healthcare/safe-patient-handling'],
      ['OSHA interpretation letter: no standard on weight limits', 'https://www.osha.gov/laws-regs/standardinterpretations/2013-06-04-0'],
      ['When is it safe to manually lift a patient? (CDC archive)', 'https://stacks.cdc.gov/view/cdc/186586'],
    ],
    see: ['/patient-transfer/', '/services/demonstrations-training/'],
    doc: 'equipment-evaluation-scorecard',
  },
  {
    slug: 'hospital-robot-pilot-plan', updated, img: 'delivery', alt: 'Illustration of a white hospital delivery robot next to a teal specimen case', category: 'logistics',
    nav: 'Planning a hospital robot pilot',
    title: 'How to Plan a Hospital Robot Pilot | Rovkin Robotics',
    description: 'How to plan a delivery robot or humanoid pilot in a hospital: pick one task, set a baseline, clear IT and safety review, and agree when to stop.',
    h1: 'How to plan a hospital robot pilot',
    answer: 'Pick one task, one route and one owner. Time the job as it is done today, then clear IT, infection prevention, pharmacy and safety reviews before the robot arrives. Run the pilot for a fixed period and agree in advance what result means expand, adjust or stop. The same plan works for delivery robots and humanoids.',
    sections: [
      ['Choose the task', '<p>Good first tasks are frequent, dull and easy to time: lab specimens from one unit, scheduled pharmacy runs or linen at night. Avoid anything that touches a patient. For humanoids, stay with fetching, restocking and wayfinding, as our <a href="/medical-humanoids/">medical humanoids page</a> explains.</p>'],
      ['Get the baseline first', '<ol><li>Trips per shift</li><li>Minutes per trip, door to door</li><li>Who does it now, and what they stop doing to do it</li><li>Late or lost deliveries</li></ol><p>Two weeks of plain counting is enough. Without it, nobody can say whether the robot helped.</p>'],
      ['Clear these reviews early', '<p><strong>Building:</strong> elevators and automatic doors usually take longest. Get the elevator company involved at the start.</p><p><strong>IT:</strong> ask for the maker’s security disclosure, known as an MDS2, its update process and what the cameras store. Give the robot its own network segment.</p><p><strong>Pharmacy and lab:</strong> agree who may load and unlock each compartment, and how handoffs are logged.</p><p><strong>Infection prevention:</strong> approve the cleaner and the cleaning schedule.</p><p><strong>Life safety:</strong> decide where the robot goes in a fire alarm or code.</p>'],
      ['Run it', '<ol><li>Start with a staffed walk-along week.</li><li>Keep the manual route ready every day.</li><li>Hold a ten-minute review each week with the people on the unit.</li><li>Log every stop, rescue and near miss.</li></ol>'],
      ['Decide', '<p>Write the decision rule before day one. For example: expand if 90% of trips finish without help and staff on the unit vote to keep it. Stop if the same safety problem happens twice.</p>'],
    ],
    faq: [
      ['How long should a hospital robot pilot run?', 'Plan for 60 to 90 days of use after setup. That gives you busy weeks, quiet weeks and at least one thing going wrong.'],
      ['Who should lead the pilot?', 'A manager from the unit that will feel the benefit, with IT and facilities named as deputies. Someone on every shift should know how to stop the robot.'],
    ],
    sources: [
      ['HIMSS: due diligence for medical device security', 'https://www.himss.org/resources/why-due-diligence-key-medical-device-security'],
      ['Aethon: planning for robots in new hospital construction', 'https://aethon.com/robot-ready-hospital-planning/'],
    ],
    see: ['/hospital-logistics/', '/medical-humanoids/'],
    doc: 'robot-pilot-plan',
  },
  {
    slug: 'sourcing-prosthetics-from-several-makers', feature: true, updated: '2026-12-26', img: 'foot', alt: 'Illustration of a carbon-fiber prosthetic foot with a dark ankle unit and a steel pylon', category: 'prosthetics',
    nav: 'Sourcing from several makers',
    title: 'Sourcing Prosthetics From Several Makers | Rovkin Robotics',
    description: 'How a prosthetic clinic can source bionic hands, robotic arms, knees and feet from several makers: accounts, training, compatibility, warranty and quotes.',
    h1: 'How a clinic can source prosthetics from several makers',
    answer: 'Write the requirement first, then ask every maker the same questions. Can our clinic buy it? What training comes first? What does it connect to? What would void the warranty? Get the answers in writing and compare full costs on one sheet. You can do this maker by maker, through a distributor or with a sourcing company.',
    table: {
      caption: 'Three ways to buy from more than one maker', cols: ['Question', 'Direct from each maker', 'Through a distributor', 'With a sourcing company'],
      rows: [
        ['Who do you deal with?', 'One contact per maker', 'One contact for the brands it carries', 'One contact, who asks each maker for you'],
        ['Which brands?', 'That maker’s own', 'The brands it has agreements with', 'Any brand can be compared. Each maker still decides who may buy'],
        ['Who arranges training?', 'You, with the maker', 'You or the distributor, with the maker', 'The sourcing company, with the maker'],
        ['What to confirm', 'Account terms and lead time', 'Whether the maker honors the warranty on its sales', 'Whether the maker honors the warranty, and who takes the order'],
        ['Tends to suit', 'Clinics that mostly fit one brand', 'Regular orders of common components', 'Comparing unfamiliar or costly devices across brands'],
      ],
    },
    sections: [
      ['Step 1: write one page before you call anyone', '<p>Your prosthetist sets the clinical requirement. Turn it into a list a maker can answer:</p><ol><li>Level of limb loss, side and size</li><li>User weight range and, for legs, the <a href="/guides/prosthetic-k-levels/">K-level</a></li><li>Socket, wrist or adapter already in use</li><li>Exposure to water, dust or heavy work</li><li>Budget range and the date you need it</li></ol><p>Leave out the patient’s name, date of birth, diagnosis and record number. We don’t need them to ask for a quote.</p>'],
      ['Step 2: find out who may buy and fit it', '<p>Some makers want training done first. Össur says its product courses may be required before an order can be processed. Ottobock says only professionals who have completed its training may fit the Genium X4 knee. Ask about the account and the course on your first call, because either one can hold up an order.</p>'],
      ['Step 3: confirm the parts work together', '<p>One arm can include parts from several makers: an elbow from one, a wrist or hand from another and a control system from a third. Any <a href="/prosthetics/elbows-and-arms/">robotic prosthetic arm</a> built from more than one brand needs the same check.</p><p>Ask both makers to confirm the exact versions, the connector, the power supply and the combined weight limit in writing. An old brochure isn’t proof.</p>'],
      ['Step 4: read the warranty before the price', '<p>Where you buy can matter as much as what you buy. Some manufacturers’ warranties don’t cover products bought from anyone other than the manufacturer or its authorized dealers, or products that have been altered. Check each maker’s terms.</p><p>Ask every seller, including us, whether the maker will honor the warranty on that sale. Then ask how long it lasts, what it excludes and whether a loaner is included.</p>'],
      ['Step 5: check the payer’s timing', '<p>Medicare requires prior authorization before it will pay for six lower-limb codes: L5856, L5857, L5858, L5973, L5980 and L5987. They include microprocessor knees and certain ankles and feet. The request goes in before the device is provided. The list changes, so check the current version. Private payers set their own rules, and your billing team decides which code applies.</p>'],
      ['Step 6: compare every quote on the same lines', '<ol><li>The device, with its exact version</li><li>Wrist, adapter, battery, charger and glove or cover</li><li>Shipping and lead time as of today</li><li>Training and software</li><li>Trial and return terms</li><li>Warranty, service and loaner terms</li></ol><p>A cheap device with three missing lines isn’t cheap.</p>'],
      ['Where Rovkin fits', '<p>We turn your need into a requirement list, ask each maker the questions above and put the answers on one itemized quote. See <a href="/services/sourcing-and-quotes/">sourcing and quotes</a>. We don’t make devices, assess patients or fit anything. A model shown on this website is there for reference and doesn’t mean we have an agreement with its maker. If a maker sells only direct, we’ll say so and point you to it.</p>'],
    ],
    faq: [
      ['Can one company supply prosthetics from every maker?', 'Not always. Some makers sell only to clinics that hold an account, or only through their own channels. A sourcing company can still compare the options and tell you which ones to order direct.'],
      ['Can Rovkin help a Florida clinic compare bionic hands and robotic arms?', 'Yes. We are based in West Palm Beach, serve South Florida first and take inquiries from clinics across the United States. Start with our <a href="/prosthetics/bionic-hands/">bionic hand</a> and <a href="/prosthetics/elbows-and-arms/">robotic prosthetic arm</a> comparisons.'],
      ['Should we ask for a trial before buying?', 'Ask every maker, because terms differ. Find out how long the trial lasts, who does the setup, what it costs and what happens if the device comes back damaged.'],
    ],
    sources: [
      ['Össur: prosthetic product courses (US)', 'https://www.ossur.com/en-us/professionals/education-and-support-prosthetics/prosthetic-product-courses'],
      ['Ottobock: Genium X4', 'https://www.ottobock.com/en-gb/product/3B5-4-61135'],
      ['CMS: required prior authorization list', 'https://www.cms.gov/Research-Statistics-Data-and-Systems/Monitoring-Programs/Medicare-FFS-Compliance-Programs/DMEPOS/Downloads/DMEPOS_PA_Required-Prior-Authorization-List.pdf'],
      ['CMS: how prior authorization works for prosthetics', 'https://www.cms.gov/data-research/monitoring-programs/medicare-fee-service-compliance-programs/prior-authorization-and-pre-claim-review-initiatives/prior-authorization-process-certain-durable-medical-equipment-prosthetics-orthotics-and-supplies'],
    ],
    see: ['/services/sourcing-and-quotes/', '/prosthetics/elbows-and-arms/', '/prosthetics/bionic-hands/'],
    doc: 'clinic-sourcing-worksheet',
  },
];

export const guideBySlug = Object.fromEntries(guides.map((g) => [g.slug, g]));
export const guidePath = (slug) => `/guides/${slug}/`;
