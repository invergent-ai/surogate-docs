// Which product and track a docs page belongs to, from its Starlight route id
// ('work', 'work/channels/slack', 'keel/builder/rules', '' for the home page).

/** Every product, in nav order. */
export const PRODUCTS = ['agents', 'engine', 'keel', 'dms', 'portal', 'superstar'];
/** The name in the top bar and on chips. */
export const PRODUCT_SHORT = { agents: 'Agents', engine: 'Engine', keel: 'Keel', dms: 'DMS', portal: 'Portal', superstar: 'Superstar' };
/** Each product's icon from Superstar's set, as a tile in its own colour. */
export const PRODUCT_ICON = {
  agents: ['sg:agent', 'amber'],
  engine: ['sg:gpu', 'ember'],
  keel: ['ph:tree-structure', 'violet'],
  dms: ['ph:files', 'blue'],
  portal: ['ph:browsers', 'teal'],
  superstar: ['sg:superstar', 'rose'],
};
/** One line per product, for cards and the product switcher. */
export const PRODUCT_LINE = {
  agents: 'Run agents for your team, or build and train them.',
  keel: 'Design processes in Keel Builder, and work the cases in the business app.',
  dms: "Keep your institution's documents, from the first upload to the archive.",
  portal: 'Run your portals, and the people and sign-in behind them, from one console.',
  superstar: 'Sell and market with a crew of agents that research and draft, while your team sends.',
  engine: 'Train and serve your own models on your own GPUs: SFT, LoRA, RL and an OpenAI-compatible server.',
};
export const PRODUCT_QUICKSTART = {
  agents: '/work/quickstart/',
  keel: '/keel/quickstart/',
  dms: '/dms/quickstart/',
  portal: '/portal/quickstart/',
  superstar: '/superstar/quickstart/',
  engine: '/engine/getting-started/quickstart-sft/',
};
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
