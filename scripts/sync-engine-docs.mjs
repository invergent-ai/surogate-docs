// Copy the Surogate Engine's docs (github.com/invergent-ai/surogate, docs/) into src/content/docs/engine/.
//
//   node scripts/sync-engine-docs.mjs [path-to-surogate-checkout]   (default ../../platform/surogate)
//
// The engine repo stays the source: its team edits docs next to the code, and this copy is refreshed from it.
// Each page gets Starlight frontmatter (title from its first heading, sidebar order from docs/index.md),
// links between docs pages become site routes, and links to files outside docs/ (examples, configs)
// point at the file on GitHub. Design notes (superpowers/) are not documentation and are skipped.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const SRC = path.resolve(process.argv[2] ?? '../../platform/surogate');
const DOCS = path.join(SRC, 'docs');

// "Last updated" for a synced page: when the file last changed in the engine repo, not when this repo last
// committed the synced copy. With no full history to ask (a shallow clone, or not a git checkout), the page shows
// no date rather than a wrong one.
const git = (...args) => { try { return execFileSync('git', ['-C', SRC, ...args], { encoding: 'utf8' }).trim(); } catch { return ''; } };
const fullHistory = git('rev-parse', '--is-shallow-repository') === 'false';
const lastUpdated = (file) => `lastUpdated: ${(fullHistory && git('log', '-1', '--format=%cs', '--', file)) || 'false'}`;
const OUT = path.resolve('src/content/docs/engine');
const GITHUB = 'https://github.com/invergent-ai/surogate/blob/main/';
const SKIP = new Set(['superpowers', 'grpo_routing_replay.md']);

// The order pages appear in the engine's own table of contents.
const toc = fs.readFileSync(path.join(DOCS, 'index.md'), 'utf8');
const order = new Map([...toc.matchAll(/\]\(([^)#]+\.md)\)/g)].map((m, i) => [path.normalize(m[1]), i + 1]));

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (SKIP.has(e.name)) return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

function route(rel) { // docs-relative .md path -> site route
  const noExt = rel.replace(/\.md$/, '');
  return '/engine/' + (noExt === 'index' ? '' : noExt.replace(/(^|\/)index$/, '') + '/');
}

function rewrite(body, rel, title) {
  const dir = path.dirname(rel);
  const top = '#' + title.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');
  return body.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (all, bang, text, href) => {
    if (href === top) return `[${text}](#_top)`; // the page's own first heading became its title
    if (bang || /^(https?:|mailto:|#)/.test(href)) return all; // images keep their relative path
    const [target, hash = ''] = href.split('#');
    const resolved = path.normalize(path.join(dir, target));
    const anchor = hash ? '#' + hash : '';
    if (resolved.startsWith('..')) { // outside docs/: an example README is a page here, anything else the file on GitHub
      const repoPath = path.normalize(path.join('docs', resolved));
      const recipe = recipeRoute(repoPath);
      if (recipe) return `[${text}](${recipe}${anchor})`;
      return `[${text}](${GITHUB}${repoPath}${anchor})`;
    }
    if (/^index\.mdx?$/.test(resolved)) return `[${text}](/engine/${anchor})`;
    if (target.endsWith('.md') && !SKIP.has(resolved.split(path.sep)[0])) return `[${text}](${route(resolved)}${anchor})`;
    return `[${text}](${GITHUB}docs/${resolved}${anchor})`;
  });
}

// The examples' READMEs become pages under /engine/examples/recipes/ (examples/README.md is the recipes index).
// examples/kits/ already has its own pages in docs/examples/kits/.
const EXAMPLES = path.join(SRC, 'examples');
const RECIPE_SKIP = new Set(['kits']);
function recipeRoute(repoPath) { // repo-relative path -> recipe page route, or null
  const m = repoPath.match(/^examples\/(?:(.+)\/)?README\.md$/);
  if (!m) return null;
  if (m[1] && RECIPE_SKIP.has(m[1].split('/')[0])) return null;
  return '/engine/examples/recipes/' + (m[1] ? m[1].replace(/\//g, '-') + '/' : '');
}
function rewriteRecipe(body, repoDir) { // links in a README: other READMEs are pages, the rest files on GitHub
  return body.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (all, bang, text, href) => {
    if (/^(https?:|mailto:|#)/.test(href)) return all;
    const [target, hash = ''] = href.split('#');
    const repoPath = path.normalize(path.join(repoDir, target));
    const anchor = hash ? '#' + hash : '';
    const docsPath = repoPath.startsWith('docs/') && repoPath.endsWith('.md') ? repoPath.slice(5) : null;
    if (docsPath && !SKIP.has(docsPath.split('/')[0])) return `[${text}](${route(docsPath)}${anchor})`;
    // Images are served raw: a /blob/ URL is GitHub's HTML viewer, not an image.
    if (bang) return `![${text}](${GITHUB.replace('github.com', 'raw.githubusercontent.com').replace('/blob/', '/')}${repoPath})`;
    const full = path.join(SRC, repoPath);
    const isDir = fs.existsSync(full) && fs.statSync(full).isDirectory();
    const readme = isDir ? path.join(repoPath, 'README.md') : repoPath;
    const recipe = fs.existsSync(path.join(SRC, readme)) ? recipeRoute(readme) : null;
    if (recipe) return `[${text}](${recipe}${anchor})`;
    const kind = isDir ? 'tree' : 'blob';
    return `[${text}](${GITHUB.replace('/blob/', `/${kind}/`)}${repoPath}${anchor})`;
  });
}

// Bold "**Note:**" paragraphs and GitHub's "> [!NOTE]" blocks become Starlight asides; a closing "## Back" section
// (a link to the docs index, for readers on GitHub) is dropped, since the site has its own navigation.
const ASIDE = { note: ['note'], tip: ['tip'], important: ['note', 'Important'], warning: ['caution'], caution: ['caution'] };
function asides(body) {
  body = body.replace(/\n-{3,}\s*\n+## Back\s*\n[\s\S]*$/, '\n');
  const lines = body.split('\n');
  const out = [];
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    const gh = !fence && line.match(/^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/);
    const bold = !fence && line.match(/^\*\*(Note|Tip|Important|Warning|Caution)(?::\*\*|\*\*:)\s*(.*)$/);
    if (!gh && !bold) { out.push(line); continue; }
    const [kind, title] = ASIDE[(gh ? gh[1] : bold[1]).toLowerCase()];
    const inner = [];
    if (bold && bold[2]) inner.push(bold[2]);
    let j = i + 1;
    if (gh) for (; j < lines.length && /^>/.test(lines[j]); j++) inner.push(lines[j].replace(/^>\s?/, ''));
    else for (; j < lines.length && lines[j].trim() !== ''; j++) inner.push(lines[j]);
    out.push(`:::${kind}${title ? `[${title}]` : ''}`, ...inner, ':::');
    i = j - 1;
  }
  return out.join('\n');
}

function demoteH1(body) { // the title is the page's only H1; later ones become H2 (not inside code blocks)
  let fence = false;
  return body.split('\n').map((line) => {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    return !fence && /^#\s+\S/.test(line) ? '#' + line : line;
  }).join('\n');
}

fs.rmSync(OUT, { recursive: true, force: true });
let pages = 0;
for (const file of walk(DOCS)) {
  const rel = path.relative(DOCS, file);
  const dest = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (!rel.endsWith('.md')) { fs.copyFileSync(file, dest); continue; } // images
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/^#\s+(.+)\n/m);
  const title = rel === 'index.md' ? 'Surogate Engine' : (m ? m[1].trim() : path.basename(rel, '.md'));
  const body = m && text.trimStart().startsWith('#') ? text.replace(m[0], '') : text;
  const front = ['---', `title: ${JSON.stringify(title)}`, lastUpdated(file),
    `editUrl: ${JSON.stringify(GITHUB.replace('/blob/', '/edit/') + 'docs/' + rel)}`,
    ...(order.has(rel) ? ['sidebar:', `  order: ${order.get(rel)}`] : []), '---', ''];
  fs.writeFileSync(dest, front.join('\n') + demoteH1(asides(rewrite(body, rel, m ? m[1].trim() : ''))).trimStart());
  pages++;
}
let recipes = 0;
for (const file of fs.existsSync(EXAMPLES) ? walk(EXAMPLES) : []) {
  if (path.basename(file) !== 'README.md') continue;
  const repoPath = path.relative(SRC, file);
  const routeTo = recipeRoute(repoPath);
  if (!routeTo) continue;
  const sub = routeTo.replace('/engine/examples/recipes/', '');
  // Flat pages (sft/glm -> sft/glm.md is still /recipes/sft/glm/ but sits in the one Recipes group): a nested
  // index.md would make a sidebar group per recipe.
  const dest = path.join(OUT, 'examples', 'recipes', sub ? sub.replace(/\/$/, '') + '.md' : 'index.md');
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/^#\s+(.+)\n/m);
  const title = sub ? (m ? m[1].trim() : sub.replace(/\/$/, '')) : 'Recipes';
  const body = m && text.trimStart().startsWith('#') ? text.replace(m[0], '') : text;
  const front = ['---', `title: ${JSON.stringify(title)}`, lastUpdated(file),
    `editUrl: ${JSON.stringify(GITHUB.replace('/blob/', '/edit/') + repoPath)}`,
    'sidebar:', `  order: ${sub ? 10 : 0}`, ...(sub ? [] : ['  label: "All recipes"']), '---', '',
    `<!-- From ${repoPath} in the engine repo; configs and scripts it names are linked on GitHub. -->`, ''];
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, front.join('\n') + demoteH1(asides(rewriteRecipe(body, path.dirname(repoPath)))).trimStart());
  recipes++;
}
console.log(`engine recipes: ${recipes} pages`);
fs.writeFileSync(path.join(OUT, '.synced-from'), `invergent-ai/surogate docs/, synced by scripts/sync-engine-docs.mjs\n`);
console.log(`engine docs: ${pages} pages -> ${path.relative(process.cwd(), OUT)}`);
