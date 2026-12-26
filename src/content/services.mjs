// Service pages. Every line here must be something Rovkin does itself (sourcing, comparing, scheduling, following up).
// Installation, clinical training, fitting and repair belong to the manufacturer or a licensed professional.

export const services = [
  {
    path: '/services/sourcing-and-quotes/', request: 'quote', nav: 'Sourcing and quotes', img: 'knee',
    short: 'Compare models and get one itemized quote.',
    title: 'Prosthetics & Medical Equipment Sourcing | Rovkin Robotics',
    description: 'How Rovkin Robotics sources prosthetics and medical robotics: we compare models, confirm account rules and lead times, and give you one itemized quote.',
    h1: 'Sourcing and quotes',
    lead: 'Tell us what the product has to do. We compare the options, check who may buy each one and put the full cost on one page.',
    does: ['Turn your need into a one-page requirement list', 'Shortlist models from the makers’ published specifications', 'Ask each maker about eligibility, lead time and regulatory records', 'Give you a quote with equipment, shipping, training, software and service on separate lines'],
    needs: ['What the product has to do, and for how many users', 'Your facility type and location', 'Space, power and network limits', 'Budget range and buying deadline, if you have them'],
    depends: 'Some makers sell only to licensed clinics or through their own channels. If we can’t supply a product, we’ll say so and point you to the maker.',
    faq: [
      ['How long does a quote take?', 'We reply to every inquiry within one business day. The quote itself depends on how quickly the makers answer, so we tell you what we’re waiting for.'],
      ['Do you charge for sourcing?', 'Ask us at the start. If there is a charge, it appears as its own line on the quote.'],
      ['Can you quote a brand that isn’t on this website?', 'Often, yes. Send the make and model and we’ll check whether we can get it for your facility.'],
    ],
    guide: 'sourcing-prosthetics-from-several-makers', doc: 'clinic-sourcing-worksheet',
  },
  {
    path: '/services/demonstrations-training/', request: 'demo', nav: 'Demonstrations and training', img: 'glove',
    short: 'Set up a trial and the maker’s own training.',
    title: 'Equipment Demonstrations & Staff Training | Rovkin Robotics',
    description: 'We arrange manufacturer demonstrations, trials and training for prosthetics and medical robotics, and give your team a scoring sheet so results compare fairly.',
    h1: 'Demonstrations and training',
    lead: 'See it work in your building, with your staff, before you commit. Then make sure everyone who needs training gets it from the people who made the product.',
    does: ['Request a demonstration, loan unit or site visit from the maker', 'Prepare a scoring sheet for the people who’ll use it', 'Schedule the maker’s clinical, operator and biomedical training', 'Keep a record of who was trained and when a refresher is due'],
    needs: ['The two or three tasks you want to test', 'Dates, room and a named contact on the unit', 'Any vendor access or credentialing rules', 'A list of roles that need training'],
    depends: 'Demo units, trainers and travel are controlled by the manufacturer. Clinical training is always given by the maker or a qualified professional, not by Rovkin.',
    faq: [
      ['Is there a cost for a demonstration?', 'It depends on the maker, the equipment and the distance. We confirm any cost before booking.'],
      ['Can patients take part in a trial?', 'Only under your own clinical oversight and the maker’s instructions. Your facility decides whether that’s appropriate.'],
    ],
    doc: 'equipment-evaluation-scorecard',
  },
  {
    path: '/services/delivery-installation/', nav: 'Delivery and installation', img: 'cart',
    short: 'Shipping, site preparation and acceptance checks.',
    title: 'Delivery & Installation Coordination | Rovkin Robotics',
    description: 'We coordinate shipping, site preparation, authorized installation and acceptance checks for medical robotics and prosthetics, with one contact for every party.',
    h1: 'Delivery and installation',
    lead: 'Loading docks, elevators, network approvals and biomedical checks each have an owner. We keep them on one schedule.',
    does: ['Confirm delivery route, dock hours, door widths and storage', 'Collect the maker’s site requirements and send them to facilities and IT', 'Book the installer the manufacturer authorizes', 'Prepare a checklist for your acceptance test and track open items'],
    needs: ['Site contact, dock rules and delivery hours', 'Floor plan or photos of the area, with no patients in view', 'IT and biomedical contacts', 'Your acceptance testing procedure'],
    depends: 'Installation is done by the manufacturer or an installer it authorizes. Your biomedical and safety teams give final acceptance.',
    faq: [
      ['Who connects a delivery robot to our elevators?', 'Usually the robot’s maker and your elevator company, together. It is often the longest step, so we ask for that survey first.'],
      ['What if something arrives damaged?', 'Note it on the delivery papers, take photos and tell us the same day. We’ll file it with the carrier and the maker.'],
    ],
  },
  {
    path: '/services/maintenance-warranty/', request: 'support', nav: 'Maintenance and warranty', img: 'arm',
    short: 'Service dates, repair requests and warranty claims.',
    title: 'Maintenance & Warranty Coordination | Rovkin Robotics',
    description: 'We track service dates, submit repair requests and follow up warranty claims with the manufacturer for prosthetics, rehabilitation and hospital robotics.',
    h1: 'Maintenance and warranty',
    lead: 'We don’t open the machine. We make sure the right people do, on time, and that the paperwork behind it is complete.',
    does: ['Keep a schedule of service intervals and warranty end dates', 'Send repair requests to the maker or its authorized service provider', 'Ask about loaners, shipping and turnaround up front', 'Follow open claims until they’re closed'],
    needs: ['Make, model and serial number', 'Purchase date and warranty documents', 'A description of the fault, with no patient details', 'Who can release the equipment for service'],
    depends: 'Repairs are carried out only by the manufacturer or a provider it authorizes. Warranty decisions are the manufacturer’s.',
    faq: [
      ['Can you help with equipment we bought elsewhere?', 'We can often help you reach the right service provider. Send the make, model and serial number and we’ll tell you what’s possible.'],
      ['What should we do if equipment may be unsafe?', 'Stop using it. Follow your incident procedure and contact the manufacturer first. We aren’t an emergency service.'],
    ],
  },
];
