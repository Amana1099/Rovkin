// The site-wide FAQ. Answers open with the direct answer, because search engines and AI assistants quote the first sentence.
export const faqs = [
  {
    id: 'about', title: 'About Rovkin Robotics',
    items: [
      ['What does Rovkin Robotics do?', 'Rovkin Robotics sources and coordinates medical robotics and limb prosthetics for healthcare facilities. We compare products, request documents from manufacturers, prepare itemized quotes, and schedule demonstrations, delivery and training. We are based in West Palm Beach, Florida.'],
      ['Who does Rovkin work with?', 'Prosthetic and orthotic clinics, hospitals, rehabilitation centers, orthopedic and therapy practices, veterans’ care facilities, senior living operators, and manufacturers of medical robotics and prosthetics.'],
      ['Where does Rovkin operate?', 'Across the United States. We take inquiries from clinics, hospitals and rehabilitation centers nationwide. Our office is in West Palm Beach, Florida.'],
      ['Does Rovkin manufacture prosthetics or robots?', 'No. The products belong to their manufacturers, which are responsible for design, safety, regulatory status, warranty and recalls.'],
      ['Does Rovkin fit prostheses or treat patients?', 'No. Assessment, device selection, fitting and treatment planning are provided by licensed clinicians. If you’re a patient, please start with a certified prosthetist or your care team.'],
    ],
  },
  {
    id: 'prosthetics', title: 'Prosthetics',
    items: [
      ['What kinds of prosthetics can Rovkin help source?', '<a href="/prosthetics/bionic-hands/">Bionic hands</a>, <a href="/prosthetics/electric-hooks/">electric hooks</a>, <a href="/prosthetics/elbows-and-arms/">powered elbows and arms</a>, <a href="/prosthetics/partial-hand-and-fingers/">partial-hand devices</a>, <a href="/prosthetics/microprocessor-knees/">microprocessor and powered knees</a>, <a href="/prosthetics/ankles-and-feet/">ankles and feet</a>, and <a href="/prosthetics/liners-and-suspension/">liners and suspension</a>. Availability depends on each maker’s rules for your clinic.'],
      ['What is the difference between a bionic and a mechanical prosthesis?', 'A bionic prosthesis has motors, sensors or a processor and needs charging. A mechanical one is moved by the user’s own body, springs or hydraulics. Both have a place, and many people own one of each.'],
      ['How much does a microprocessor knee or bionic hand cost?', 'Prices aren’t published because they depend on the configuration, the clinic’s account and the services included. We request an itemized quote for your clinic, with device, components, training and service on separate lines.'],
      ['Can a patient buy a device through Rovkin?', 'No. Prosthetic devices are supplied through licensed clinics. The <a href="https://www.abcop.org/abc-directory" rel="noopener">ABC directory</a> lists certified practitioners by location.'],
      ['What is a K-level?', 'It is Medicare’s rating, from K0 to K4, of how a person walks or could walk with a leg prosthesis. It affects which knees and feet are considered for coverage. See <a href="/guides/prosthetic-k-levels/">K-levels explained</a>.'],
    ],
  },
  {
    id: 'robotics', title: 'Medical robotics',
    items: [
      ['What medical robots are used in hospitals today?', 'Common ones include <a href="/hospital-logistics/">delivery robots</a> for medications, specimens and linen, <a href="/patient-transfer/">powered patient transfer equipment</a>, and <a href="/rehabilitation-robotics/">rehabilitation robots</a> such as gait trainers and exoskeletons. Surgical robots are also widespread, and Rovkin doesn’t source those.'],
      ['Are humanoid robots ready for hospitals?', 'Only for supervised pilots of nonclinical work, in our view. Several are being tested for fetching, deliveries and wayfinding. Treat any claim about patient care with caution and ask for the FDA record. See <a href="/medical-humanoids/">medical humanoids</a>.'],
      ['Do hospital robots replace staff?', 'They take over specific tasks, such as walking specimens to the lab. Staff still assign, load, supervise and clean them.'],
      ['How do we start a robot pilot?', 'Pick one task, time it as it is done today, clear IT and safety reviews, and set an end date. Our <a href="/guides/hospital-robot-pilot-plan/">pilot planning guide</a> covers each step, with a template you can print.'],
    ],
  },
  {
    id: 'compliance', title: 'Compliance and privacy',
    items: [
      ['Does FDA approve or certify companies like Rovkin?', 'No. FDA doesn’t certify or approve companies. It registers establishments and clears, authorizes or approves specific devices. We ask the manufacturer for the record that belongs to each product. See <a href="/guides/fda-registered-cleared-approved/">what the FDA terms mean</a>.'],
      ['How can we verify a credential?', 'Ask who holds it, what it covers and when it expires, then look it up at the issuer. Our <a href="/compliance/">compliance page</a> links to the official ABC, Florida, ISO and FDA lookups.'],
      ['Should we send patient information?', 'No. Please never send names, dates of birth, diagnoses, images or record numbers. We don’t need them to source equipment, and our form rejects messages that appear to contain them.'],
    ],
  },
  {
    id: 'manufacturers', title: 'For manufacturers',
    items: [
      ['How can a manufacturer work with Rovkin?', 'As a referral, dealer, territory or pilot arrangement. <a href="/contact/?path=manufacturer#inquiry">Send an inquiry</a> with your product line, who buys it today and what you want from the US market.'],
      ['Does a listing on this website mean a partnership?', 'No. Products are listed for reference from each maker’s published pages. A company is called a partner only after an agreement is signed.'],
      ['How do we correct or remove a listing?', 'Email or use the <a href="/contact/?path=manufacturer#inquiry">manufacturer form</a>. We’ll check the correction against your published information and update the page.'],
    ],
  },
];
