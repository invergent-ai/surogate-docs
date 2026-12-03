// Sidebar dressing: an icon from Superstar's set for each top-level entry, picked by its label, and readable labels
// for the folder names the engine's synced docs bring in ('pt', 'sft', 'grpo', 'kits').

const RULES = [
  [/^(welcome|overview|introduction|home)$|^surogate (engine|keel|dms|portal)$|^superstar$/i, 'house'],
  [/quickstart|get(ting)? started|start here|first steps/i, 'rocket-launch'],
  [/reinforcement/i, 'target'],
  [/^monitor/i, 'chart-line-up'],
  [/under the hood/i, 'cpu'],
  [/what'?s new|release|changelog/i, 'sparkle'],
  [/copilot/i, 'sparkle'],
  [/example|kit|use case|playbook|recipe/i, 'flask'],
  [/install|deploy|setup|set up/i, 'download-simple'],
  [/inference|serv(e|ing)/i, 'lightning'],
  [/train|fine-tun|distil|rl\b|grpo|model/i, 'brain'],
  [/channel|slack|chat|message|inbox/i, 'chats-circle'],
  [/knowledge|document|file|dms/i, 'files'],
  [/skill|tool/i, 'wrench'],
  [/agent|crew/i, 'robot'],
  [/session|terminal|cli/i, 'terminal-window'],
  [/desktop/i, 'desktop'],
  [/monetiz|billing|pricing|price|plan/i, 'coins'],
  [/security|auth|sign-?in|access|permission|role|token|key/i, 'shield-check'],
  [/user|people|team|organi[sz]|staff|member/i, 'users'],
  [/archive|retention/i, 'archive'],
  [/sign(ing|ature)/i, 'signature'],
  [/capture|scan/i, 'scan'],
  [/search|find/i, 'magnifying-glass'],
  [/builder|process|workflow|flow|rule|decision/i, 'flow-arrow'],
  [/case|queue|task/i, 'tray'],
  [/business|tenant|institution/i, 'buildings'],
  [/portal|site|console|web/i, 'browsers'],
  [/data(set)?|hub|storage/i, 'database'],
  [/integrat|connect|api|webhook|mcp/i, 'plug'],
  [/metric|analytic|report|eval/i, 'chart-line-up'],
  [/market|campaign|social|post/i, 'megaphone'],
  [/sales|lead|prospect|account/i, 'target'],
  [/calendar|schedule/i, 'calendar'],
  [/email|mail/i, 'envelope'],
  [/design|brand|theme/i, 'paint-brush'],
  [/guide|tutorial|how/i, 'book-open-text'],
  [/reference|config/i, 'code'],
  [/setting|admin/i, 'gear-six'],
  [/about|appendix|faq|glossary/i, 'info'],
  [/troubleshoot|help|support|debug/i, 'lifebuoy'],
  [/perform|memory|speed|optim/i, 'gauge'],
];

/** The Phosphor icon for a top-level sidebar entry, by its label; groups fall back to a folder, pages to a page. */
export function sidebarIcon(label, isGroup) {
  for (const [re, icon] of RULES) if (re.test(label)) return `ph:${icon}`;
  return isGroup ? 'ph:folder-simple' : 'ph:file-text';
}

const LABELS = { pt: 'Pretraining', sft: 'Fine-tuning (SFT)', dpo: 'Preferences (DPO)', grpo: 'RL (GRPO)', kits: 'GRPO kits', moe: 'MoE', recipes: 'Recipes' };

/** A readable label: the engine's folder names become words; anything else is kept as written. */
export function sidebarLabel(label) {
  return LABELS[label] ?? label;
}
