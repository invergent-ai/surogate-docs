// Copy the Surogate Engine's docs (github.com/invergent-ai/surogate, docs/) into src/content/docs/engine/.
//
//   node scripts/sync-engine-docs.mjs [path-to-surogate-checkout]   (default ../../platform/surogate)
//
// The engine repo stays the source: its team edits docs next to the code, and this copy is refreshed from it.
// Each page gets Starlight frontmatter (title from its first heading), links between docs pages become site
// routes, the examples' READMEs become recipe pages, and links to anything else point at the file on GitHub.
// Design notes (superpowers/) are not documentation and are skipped. The sidebar is src/lib/engine-sidebar.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const SRC = path.resolve(process.argv[2] ?? '../../platform/surogate');
const DOCS = path.join(SRC, 'docs');
const EXAMPLES = path.join(SRC, 'examples');
const OUT = path.resolve('src/content/docs/engine');
const SKIP = new Set(['superpowers', 'grpo_routing_replay.md']);
const RECIPE_SKIP = new Set(['kits']); // examples/kits/ has its own pages in docs/examples/kits/
const GH = (kind) => `https://github.com/invergent-ai/surogate/${kind}/main/`;
const RAW = 'https://raw.githubusercontent.com/invergent-ai/surogate/main/';

// "Last updated" for a synced page: when the file last changed in the engine repo, not when this repo last
// committed the synced copy. One git log gives every file's date. With no full history to ask (a shallow clone,
// or not a git checkout), pages show no date rather than a wrong one.
function changedOn() {
  const git = (...args) => { try { return execFileSync('git', ['-C', SRC, ...args], { encoding: 'utf8', maxBuffer: 64 << 20 }); } catch { return ''; } };
  const dates = new Map();
  if (git('rev-parse', '--is-shallow-repository').trim() !== 'false') return dates;
  let date = '';
  for (const line of git('log', '--format=@%cs', '--name-only', '--', 'docs', 'examples').split('\n')) {
    if (line.startsWith('@')) date = line.slice(1);
    else if (line && !dates.has(line)) dates.set(line, date);
  }
  return dates;
}
const DATES = changedOn();

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (SKIP.has(e.name)) return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

function route(rel) { // docs-relative .md path -> site route
  const noExt = rel.replace(/\.md$/, '').replace(/(^|\/)index$/, '');
  return '/engine/' + (noExt ? noExt + '/' : '');
}

function recipeRoute(repoPath) { // repo-relative path -> recipe page route, or null
  const m = repoPath.match(/^examples\/(?:(.+)\/)?README\.md$/);
  if (!m) return null;
  if (m[1] && RECIPE_SKIP.has(m[1].split('/')[0])) return null;
  return '/engine/examples/recipes/' + (m[1] ? m[1].replace(/\//g, '-') + '/' : '');
}

/** Where a repo path goes on the site: a docs page, a recipe page, or the file (or folder) on GitHub. */
function resolve(repoPath, anchor, image) {
  const docsPath = repoPath.startsWith('docs/') && repoPath.endsWith('.md') ? repoPath.slice(5) : null;
  if (docsPath && !SKIP.has(docsPath.split('/')[0])) return route(docsPath) + anchor;
  if (image) return RAW + repoPath; // a /blob/ URL is GitHub's HTML viewer, not an image
  const full = path.join(SRC, repoPath);
  const isDir = fs.existsSync(full) && fs.statSync(full).isDirectory();
  const readme = isDir ? path.join(repoPath, 'README.md') : repoPath;
  const recipe = fs.existsSync(path.join(SRC, readme)) && recipeRoute(readme);
  return recipe ? recipe + anchor : GH(isDir ? 'tree' : 'blob') + repoPath + anchor;
}

/** Rewrites every relative Markdown link in a page that lives at repoDir; images inside docs/ keep their path. */
function rewriteLinks(body, repoDir, ownTitle) {
  const top = ownTitle && '#' + ownTitle.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
  return body.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (all, bang, text, href) => {
    if (href === top) return `[${text}](#_top)`; // the page's own first heading became its title
    if (/^(https?:|mailto:|#)/.test(href)) return all;
    const [target, hash = ''] = href.split('#');
    const repoPath = path.normalize(path.join(repoDir, target));
    if (bang && repoPath.startsWith('docs/')) return all; // copied next to the page
    return `${bang}[${text}](${resolve(repoPath, hash ? '#' + hash : '', !!bang)})`;
  });
}

/** For each line, whether it sits inside a fenced code block. */
function inFence(lines) {
  let fence = false;
  return lines.map((line) => {
    const toggles = /^\s*(```|~~~)/.test(line);
    const inside = fence || toggles;
    if (toggles) fence = !fence;
    return inside;
  });
}

// Bold "**Note:**" paragraphs and GitHub's "> [!NOTE]" blocks become Starlight asides; a closing "## Back" section
// (a link to the docs index, for readers on GitHub) is dropped; any later H1 becomes an H2, since the title is the
// page's only H1. Nothing inside code blocks is touched.
const ASIDE = { note: ['note'], tip: ['tip'], important: ['note', 'Important'], warning: ['caution'], caution: ['caution'] };
function shape(body) {
  const lines = body.replace(/\n-{3,}\s*\n+## Back\s*\n[\s\S]*$/, '\n').split('\n');
  const code = inFence(lines);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (code[i]) { out.push(line); continue; }
    const gh = line.match(/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/);
    const bold = line.match(/^\*\*(Note|Tip|Important|Warning|Caution)(?::\*\*|\*\*:)\s*(.*)$/);
    if (!gh && !bold) { out.push(/^#\s+\S/.test(line) ? '#' + line : line); continue; }
    const [kind, title] = ASIDE[(gh ? gh[1] : bold[1]).toLowerCase()];
    const inner = bold && bold[2] ? [bold[2]] : [];
    let j = i + 1;
    if (gh) for (; j < lines.length && /^>/.test(lines[j]); j++) inner.push(lines[j].replace(/^>\s?/, ''));
    else for (; j < lines.length && lines[j].trim() !== ''; j++) inner.push(lines[j]);
    out.push(`:::${kind}${title ? `[${title}]` : ''}`, ...inner, ':::');
    i = j - 1;
  }
  return out.join('\n');
}

/** Writes one synced page: frontmatter, then the body without its first heading, links rewritten and shaped. */
function writePage(file, dest, { title, extra = [] }) {
  const repoPath = path.relative(SRC, file);
  const text = fs.readFileSync(file, 'utf8');
  const h1 = text.match(/^#\s+(.+)\n/m);
  const heading = h1 ? h1[1].trim() : '';
  const body = h1 && text.trimStart().startsWith('#') ? text.replace(h1[0], '') : text;
  const front = ['---', `title: ${JSON.stringify(title ?? (heading || path.basename(file, '.md')))}`,
    `lastUpdated: ${DATES.get(repoPath) || 'false'}`, `editUrl: ${JSON.stringify(GH('edit') + repoPath)}`, '---', '', ...extra];
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, front.join('\n') + shape(rewriteLinks(body, path.dirname(repoPath), heading)).trimStart());
}

fs.rmSync(OUT, { recursive: true, force: true });
let pages = 0;
for (const file of walk(DOCS)) {
  const rel = path.relative(DOCS, file);
  const dest = path.join(OUT, rel);
  if (!rel.endsWith('.md')) { // images
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(file, dest);
    continue;
  }
  writePage(file, dest, { title: rel === 'index.md' ? 'Surogate Engine' : undefined });
  pages++;
}

// The examples' READMEs become pages under /engine/examples/recipes/ (examples/README.md is the recipes index), as
// flat files: sft/glm is /recipes/sft-glm/.
let recipes = 0;
for (const file of fs.existsSync(EXAMPLES) ? walk(EXAMPLES) : []) {
  const repoPath = path.relative(SRC, file);
  const routeTo = path.basename(file) === 'README.md' && recipeRoute(repoPath);
  if (!routeTo) continue;
  const sub = routeTo.replace('/engine/examples/recipes/', '').replace(/\/$/, '');
  writePage(file, path.join(OUT, 'examples', 'recipes', (sub || 'index') + '.md'), {
    title: sub ? undefined : 'Recipes',
    extra: [`<!-- From ${repoPath} in the engine repo; configs and scripts it names are linked on GitHub. -->`, ''],
  });
  recipes++;
}

fs.writeFileSync(path.join(OUT, '.synced-from'), `invergent-ai/surogate docs/, synced by scripts/sync-engine-docs.mjs\n`);
console.log(`engine docs: ${pages} pages and ${recipes} recipes -> ${path.relative(process.cwd(), OUT)}`);
