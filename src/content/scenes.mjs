// Pictures for page tops, rows, link cards and the menu. Each one is our own, shows the exact real products named here, and has one place on the site.
// Files: /assets/img/scenes/<name>.webp with a small <name>-680.webp, and <name>.jpg for shared links. A picture without a file is not shown.
import { hasFile } from '../media.mjs';
import data from './scenes.json' with { type: 'json' };

export const sceneOf = (name) => {
  const s = name && data[name];
  const src = `/assets/img/scenes/${name}.webp`;
  return s && hasFile(src) ? { ...s, src, small: `/assets/img/scenes/${name}-680.webp`, share: `/assets/img/scenes/${name}.jpg` } : null;
};
export const scenes = data;
