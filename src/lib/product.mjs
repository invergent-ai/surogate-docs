// Which product and track a docs page belongs to, from its Starlight route id
// ('work', 'work/channels/slack', 'keel/builder/rules', '' for the home page).

export const PRODUCT_LABEL = { agents: 'Surogate Agents', keel: 'Surogate Keel', dms: 'Surogate DMS', portal: 'Surogate Portal', superstar: 'Superstar', engine: 'Surogate Engine' };
export const PRODUCT_HOME = { agents: '/work/', keel: '/keel/', dms: '/dms/', portal: '/portal/', superstar: '/superstar/', engine: '/engine/' };
export const TRACK_LABEL = { work: 'Work', develop: 'Develop', keel: 'Surogate Keel', dms: 'Surogate DMS', portal: 'Surogate Portal', superstar: 'Superstar', engine: 'Surogate Engine' };
export const TRACK_HOME = { work: '/work/', develop: '/develop/', keel: '/keel/', dms: '/dms/', portal: '/portal/', superstar: '/superstar/', engine: '/engine/' };

/** @returns {'work' | 'develop' | 'keel' | 'dms' | 'portal' | 'superstar' | 'engine' | null} */
export function trackFor(id) {
  const first = id.split('/')[0];
  return first in TRACK_LABEL ? first : null;
}

/** @returns {'agents' | 'keel' | 'dms' | 'portal' | 'superstar' | 'engine' | null} */
export function productFor(id) {
  const track = trackFor(id);
  if (track === null) return null;
  if (track === 'keel') return 'keel';
  if (track === 'dms') return 'dms';
  if (track === 'portal') return 'portal';
  if (track === 'superstar') return 'superstar';
  if (track === 'engine') return 'engine';
  return 'agents';
}
