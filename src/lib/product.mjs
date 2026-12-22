// Which product and track a docs page belongs to, from its Starlight route id
// ('work', 'work/channels/slack', 'keel/builder/rules', '' for the home page).

/** Every product, in nav order. @type {Array<'agents' | 'engine' | 'gateway' | 'keel' | 'dms' | 'portal' | 'superstar'>} */
export const PRODUCTS = ['agents', 'engine', 'gateway', 'keel', 'dms', 'portal', 'superstar'];
/** The name in the top bar and on chips. */
export const PRODUCT_SHORT = { agents: 'Agents', engine: 'Engine', gateway: 'AI Gateway', keel: 'Keel', dms: 'DMS', portal: 'Portal', superstar: 'Superstar' };
/** One line per product, for cards and the product switcher. */
export const PRODUCT_LINE = {
  agents: 'Run agents for your team, or build and train them.',
  keel: 'Design processes in Keel Builder, and work the cases in the business app.',
  dms: "Keep your institution's documents, from the first upload to the archive.",
  portal: 'Run your portals, and the people and sign-in behind them, from one console.',
  superstar: 'Post for your company and your people with a crew of agents. A person approves every post.',
  engine: 'Train and serve your own models on your own GPUs: SFT, LoRA, RL and an OpenAI-compatible server.',
  gateway: 'Call every model on llm.buzz with one key and the OpenAI, Anthropic or OpenRouter SDK you already use.',
};
export const PRODUCT_QUICKSTART = {
  agents: '/work/quickstart/',
  keel: '/keel/quickstart/',
  dms: '/dms/quickstart/',
  portal: '/portal/quickstart/',
  superstar: '/superstar/quickstart/',
  engine: '/engine/getting-started/quickstart-sft/',
  gateway: '/ai-gateway/quickstart/',
};
export const PRODUCT_LABEL = { agents: 'Surogate Agents', keel: 'Surogate Keel', dms: 'Surogate DMS', portal: 'Surogate Portal', superstar: 'Superstar', engine: 'Surogate Engine', gateway: 'AI Gateway' };
export const PRODUCT_HOME = { agents: '/work/', keel: '/keel/', dms: '/dms/', portal: '/portal/', superstar: '/superstar/', engine: '/engine/', gateway: '/ai-gateway/' };
export const TRACK_LABEL = { work: 'Work', develop: 'Develop', keel: 'Surogate Keel', dms: 'Surogate DMS', portal: 'Surogate Portal', superstar: 'Superstar', engine: 'Surogate Engine', 'ai-gateway': 'AI Gateway' };
export const TRACK_HOME = { work: '/work/', develop: '/develop/', keel: '/keel/', dms: '/dms/', portal: '/portal/', superstar: '/superstar/', engine: '/engine/', 'ai-gateway': '/ai-gateway/' };

/** @returns {'work' | 'develop' | 'keel' | 'dms' | 'portal' | 'superstar' | 'engine' | 'ai-gateway' | null} */
export function trackFor(id) {
  const first = id.split('/')[0];
  return first in TRACK_LABEL ? first : null;
}

/** @returns {'agents' | 'keel' | 'dms' | 'portal' | 'superstar' | 'engine' | 'gateway' | null} */
export function productFor(id) {
  const track = trackFor(id);
  if (track === null) return null;
  if (track === 'keel') return 'keel';
  if (track === 'dms') return 'dms';
  if (track === 'portal') return 'portal';
  if (track === 'superstar') return 'superstar';
  if (track === 'engine') return 'engine';
  if (track === 'ai-gateway') return 'gateway';
  return 'agents';
}
