// Main navigation. Each top-level item is a normal link to its hub page. The panel is an extra:
// it opens on hover, by the arrow button or by keyboard, and every page in it is also linked from the hub.
// `covers` lists other hub pages that light up the same menu item.
import { types } from './content/types.mjs';
import { prosthetics, byKey } from './content/categories.mjs';
import { services } from './content/services.mjs';
import { guides, guidePath } from './content/guides.mjs';
import { buyers } from './content/buyers.mjs';

const t = (k) => [types[k].path, types[k].nav, types[k].short];
const c = (k, short) => [byKey[k].path, byKey[k].nav, short || byKey[k].short];

export const nav = [
  { id: 'products', href: '/products/', label: 'Products' },
  {
    id: 'prosthetics', href: '/prosthetics/', label: 'Prosthetics',
    groups: [
      { title: 'Arms and hands', href: prosthetics.upper.path, items: ['hands', 'hooks', 'elbows', 'partial'].map(t) },
      { title: 'Legs and feet', href: prosthetics.lower.path, items: ['knees', 'feet', 'liners'].map(t) },
    ],
    feature: { href: guidePath('prosthetic-k-levels'), img: 'row-11-prosthetics-prosthetic-k-levels-guide', kicker: 'Guide', label: 'Prosthetic K-levels, K0 to K4' },
  },
  {
    id: 'robotics', href: '/medical-robotics/', label: 'Medical Robotics',
    covers: ['/transport/', '/rehabilitation-robotics/', '/medical-humanoids/'],
    groups: [
      {
        title: 'Transport', href: '/transport/',
        items: [c('patient-transfer', 'Bed to stretcher, stretcher to imaging table.'), c('logistics', 'Medication, specimen, linen and meal robots.')],
      },
      {
        title: 'Rehabilitation', href: '/rehabilitation-robotics/',
        items: [...['gait', 'handTherapy'].map(t), c('assistive-arms', 'Wheelchair-mounted arms for reaching and lifting.')],
      },
      {
        title: 'Humanoids', href: '/medical-humanoids/',
        items: [
          ['/medical-humanoids/#models', 'Humanoid models', 'RoBee M, GR-3 and Nurabot, with published figures.'],
          t('robotHands'),
          [guidePath('hospital-robot-pilot-plan'), 'How to plan a pilot', 'Baseline, reviews, trial and decision rule.'],
        ],
      },
    ],
    feature: { href: guidePath('patient-transfer-equipment-evaluation'), img: 'row-12-medical-robotics-patient-transfer-guide', kicker: 'Guide', label: 'How to evaluate patient transfer equipment' },
  },
  {
    id: 'services', href: '/services/', label: 'Services',
    groups: [
      { title: 'Before you buy', href: '/services/', items: services.slice(0, 2).map((s) => [s.path, s.nav, s.short]) },
      { title: 'After you buy', href: '/services/', items: services.slice(2).map((s) => [s.path, s.nav, s.short]) },
    ],
    feature: { href: '/downloads/', img: 'row-13-services-worksheets-to-download', kicker: 'Free PDFs', label: 'Worksheets and scorecards for your team' },
  },
  {
    id: 'resources', href: '/guides/', label: 'Resources',
    groups: [
      { title: 'Buying guides', href: '/guides/', items: guides.slice(0, 4).map((g) => [guidePath(g.slug), g.nav]).concat([['/guides/', 'All guides']]) },
      ...(buyers.length ? [{ title: 'How to buy', href: '/guides/#how-to-buy', items: buyers.map((b) => [b.path, b.nav]) }] : []),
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
    feature: { href: guidePath('fda-registered-cleared-approved'), img: 'row-14-resources-fda-terms-guide', kicker: 'Guide', label: 'FDA registered, cleared or approved?' },
  },
  { id: 'manufacturers', href: '/manufacturers/', label: 'Manufacturers' },
];
