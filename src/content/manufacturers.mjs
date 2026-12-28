// The prosthetic manufacturers in our catalog, and the showcase band that lists them.
//
// - `makers` are the names used in models.mjs, so one company never counts twice.
// - A logo is picked up from src/assets/img/logos/<slug>.png once `logoPermissionOnFile: true` is set here.
//   Until then the band shows the name in our own type.
// - Listing a company here is not a partnership. See guide.mjs for the partner rules.
//
// PRIVATE LABEL LATER: fill `showcase.privateLabel` and change `showcase.mode`. The home page needs no other change.

const m = (slug, name, url, makers = [name], more = {}) => ({ slug, name, url, makers, logoPermissionOnFile: false, ...more });

export const manufacturers = [
  m('ossur', 'Össur', 'https://www.ossur.com/'),
  m('ottobock', 'Ottobock', 'https://www.ottobock.com/'),
  m('blatchford', 'Blatchford', 'https://www.blatchfordmobility.com/'),
  m('fillauer', 'Fillauer', 'https://fillauer.com/'),
  m('proteor-usa', 'PROTEOR USA', 'https://us.proteor.com/'),
  m('willowwood', 'WillowWood', 'https://willowwood.com/'),
  m('brainco', 'BrainCo / BrainRobotics', 'https://www.brainrobotics.com/', ['BrainCo', 'BrainRobotics']),
  m('coapt', 'Coapt', 'https://coaptengineering.com/'),
  m('mobius-bionics', 'Mobius Bionics', 'https://mobiusbionics.com/'),
  m('naked-prosthetics', 'Naked Prosthetics', 'https://www.ossur.com/'),
  m('open-bionics', 'Open Bionics', 'https://openbionics.com/'),
  m('psyonic', 'PSYONIC', 'https://www.psyonic.io/'),
  m('steeper', 'Steeper', 'https://www.steepergroup.com/'),
  m('taska', 'TASKA Prosthetics', 'https://www.taskaprosthetics.com/'),
  m('covvi', 'COVVI', 'https://www.covvi.com/'),
  m('point-designs', 'Point Designs', 'https://pointdesigns.com/'),
  m('ibt', 'Infinite Biomedical Technologies', 'https://www.i-biomed.com/', undefined, { mark: 'Infinite Biomedical Technologies (IBT)' }),
  m('college-park', 'College Park Industries', 'https://www.college-park.com/'),
  m('lindhe-xtend', 'Lindhe Xtend', 'https://www.lindhextend.com/'),
  m('alps-south', 'ALPS South', 'https://easyliner.com/'),
  m('anclote', 'Anclote Manufacturing', 'https://anclote.net/'),
  m('stg-usa', 'ST&G USA', 'https://www.stngco.com/'),
  m('trulife', 'Trulife', 'https://trulife.com/'),
];

export const showcase = {
  mode: 'manufacturers', // 'manufacturers' or 'privateLabel'
  manufacturers: {
    title: 'Top Prosthetic Manufacturers',
    caption: 'Leading prosthetic manufacturers compared across our clinical catalog',
    link: ['/manufacturers/#makers', `See all ${manufacturers.length}`],
    items: manufacturers,
  },
  privateLabel: { title: '', caption: '', link: null, items: [] },
};

/** The short maker name used across the site: "Steeper, formerly College Park" becomes "Steeper". */
export const makerBase = (maker) => maker.split(/ \(|, /)[0];
const byMaker = new Map(manufacturers.flatMap((x) => x.makers.map((name) => [name, x])));
/** The catalog entry for a model's maker, or undefined for companies outside prosthetics. */
export const manufacturerOf = (maker) => byMaker.get(makerBase(maker));

/** Build gate: every slug once, and the chosen showcase is complete. */
export function checkManufacturers(list, show) {
  const problems = [];
  const seen = new Set();
  for (const x of list) {
    if (!/^[a-z0-9-]+$/.test(x.slug) || !x.name || !/^https:\/\//.test(x.url) || !x.makers.length) problems.push(`manufacturers: ${x.slug || x.name} is incomplete`);
    if (seen.has(x.slug)) problems.push(`manufacturers: ${x.slug} is listed twice`);
    seen.add(x.slug);
  }
  const s = show[show.mode];
  if (!s || !s.title || !s.caption || !s.items.length) problems.push(`manufacturers: the "${show.mode}" showcase is empty`);
  return problems;
}
