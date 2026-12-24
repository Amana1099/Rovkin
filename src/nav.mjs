// Main navigation. Each top-level item is a normal link to its hub page. The panel is an extra:
// it opens on hover, by the arrow button or by keyboard, and every page in it is also linked from the hub.
import { types } from './content/types.mjs';
import { prosthetics, byKey } from './content/categories.mjs';
import { services } from './content/services.mjs';
import { guides, guidePath } from './content/guides.mjs';

const t = (k) => [types[k].path, types[k].nav, types[k].short];
const c = (k, short) => [byKey[k].path, byKey[k].nav, short || byKey[k].short];

export const nav = [
  {
    id: 'prosthetics', href: '/prosthetics/', label: 'Prosthetics',
    groups: [
      { title: 'Arms and hands', href: prosthetics.upper.path, items: ['hands', 'hooks', 'elbows', 'partial'].map(t) },
      { title: 'Legs and feet', href: prosthetics.lower.path, items: ['knees', 'feet', 'liners'].map(t) },
    ],
    feature: { href: guidePath('prosthetic-k-levels'), img: 'knee', kicker: 'Guide', label: 'Prosthetic K-levels, K0 to K4' },
  },
  {
    id: 'transport', href: '/transport/', label: 'Transport',
    groups: [
      { title: 'Moving patients', href: byKey['patient-transfer'].path, items: [c('patient-transfer', 'Bed to stretcher, stretcher to imaging table.')] },
      { title: 'Moving supplies', href: byKey.logistics.path, items: [c('logistics', 'Medication, specimen, linen and meal robots.')] },
    ],
    feature: { href: guidePath('patient-transfer-equipment-evaluation'), img: 'transfer', kicker: 'Guide', label: 'How to evaluate patient transfer equipment' },
  },
  {
    id: 'rehabilitation', href: '/rehabilitation-robotics/', label: 'Rehabilitation',
    groups: [
      { title: 'Therapy', href: '/rehabilitation-robotics/', items: ['gait', 'handTherapy'].map(t) },
      { title: 'Daily living', href: byKey['assistive-arms'].path, items: [c('assistive-arms', 'Wheelchair-mounted arms for reaching and lifting.')] },
    ],
    feature: { href: types.gait.path, img: 'rehab', kicker: 'Compare', label: 'Six gait trainers and exoskeletons' },
  },
  {
    id: 'humanoids', href: '/medical-humanoids/', label: 'Humanoids',
    groups: [
      {
        title: 'Medical humanoids', href: '/medical-humanoids/',
        items: [
          ['/medical-humanoids/#models', 'Humanoid models', 'RoBee M, GR-3 and Nurabot, with published figures.'],
          t('robotHands'),
          ['/medical-humanoids/#fit', 'What fits a pilot', 'Tasks to test, and tasks to keep off the list.'],
          [guidePath('hospital-robot-pilot-plan'), 'How to plan a pilot', 'Baseline, reviews, trial and decision rule.'],
        ],
      },
    ],
    feature: { href: types.robotHands.path, img: 'revo3', kicker: 'New', label: 'BrainCo Revo 3 and Revo 2 robotic hands' },
  },
  {
    id: 'services', href: '/services/', label: 'Services',
    groups: [
      { title: 'Before you buy', href: '/services/', items: services.slice(0, 2).map((s) => [s.path, s.nav, s.short]) },
      { title: 'After you buy', href: '/services/', items: services.slice(2).map((s) => [s.path, s.nav, s.short]) },
    ],
    feature: { href: '/downloads/', img: 'cart', kicker: 'Free PDFs', label: 'Worksheets and scorecards for your team' },
  },
  {
    id: 'resources', href: '/guides/', label: 'Resources',
    groups: [
      { title: 'Buying guides', href: '/guides/', items: guides.slice(0, 4).map((g) => [guidePath(g.slug), g.nav]).concat([['/guides/', 'All guides']]) },
      {
        title: 'Reference', href: '/faq/',
        items: [
          ['/faq/', 'Questions and answers'],
          ['/downloads/', 'Downloads'],
          ['/technology-guide/', 'Maker directory'],
          ['/compliance/', 'Credentials and compliance'],
          ['/about/', 'About Rovkin'],
        ],
      },
    ],
    feature: { href: guidePath('fda-registered-cleared-approved'), img: 'liner', kicker: 'Guide', label: 'FDA registered, cleared or approved?' },
  },
  { id: 'manufacturers', href: '/manufacturers/', label: 'Manufacturers' },
];
