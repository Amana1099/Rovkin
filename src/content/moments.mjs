// "Real Moments" pictures on the home page. They are editorial scenes, not maker photos and not Rovkin patients.
// `fallback` is one of our own illustrations, used only if the picture file is missing.
const dir = '/assets/img/homepage/';

export const heroPhoto = {
  src: `${dir}homepage-hero-morning-kitchen.webp`,
  small: `${dir}homepage-hero-morning-kitchen-960.webp`,
  alt: 'A man with a black bionic hand holds a mug and leans over the kitchen table, laughing with a young girl at breakfast',
};

export const moments = [
  {
    src: `${dir}homepage-moment-bionic-hand-craft.webp`, small: `${dir}homepage-moment-bionic-hand-craft-680.webp`, fallback: 'hand',
    alt: 'A woman steadies a loaf of bread with a bionic hand while slicing it with the other',
    title: 'Bread on the board, both hands busy',
    text: 'Holding, steadying, letting go. The small jobs that fill a day.',
    link: ['/prosthetics/bionic-hands/', 'Bionic hands'],
  },
  {
    src: `${dir}homepage-moment-mpk-stairs.webp`, small: `${dir}homepage-moment-mpk-stairs-680.webp`, fallback: 'knee',
    alt: 'A man with a prosthetic leg walks down wide stone steps in a park',
    title: 'The long way through the park',
    text: 'Steps, slopes and uneven ground, at an easy pace.',
    link: ['/prosthetics/microprocessor-knees/', 'Microprocessor knees'],
  },
  {
    src: `${dir}homepage-moment-rugged-workshop.webp`, small: `${dir}homepage-moment-rugged-workshop-680.webp`, fallback: 'hook',
    alt: 'A woodworker holds a beam in place with a prosthetic hand while marking it with a pencil',
    title: 'Back at the bench',
    text: 'One hand holds the work. The other gets on with it.',
    link: ['/prosthetics/upper-limb/', 'Rugged upper limb'],
  },
  {
    src: `${dir}homepage-moment-hero-arm-park.webp`, small: `${dir}homepage-moment-hero-arm-park-680.webp`, fallback: 'elbow',
    alt: 'A teenager with a bionic arm laughs with a friend, holding a basketball',
    title: 'Between games',
    text: 'Some makers build for younger people too, from age 8.',
    link: ['/prosthetics/bionic-hands/#hero-arm', 'Pediatric and youth prosthetics'],
  },
];
