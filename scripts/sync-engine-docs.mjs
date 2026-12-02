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

const SRC = path.resolve(process.argv[2] ?? '../../platform/surogate');
const DOCS = path.join(SRC, 'docs');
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
    if (resolved.startsWith('..')) { // outside docs/: the file on GitHub
      return `[${text}](${GITHUB}${path.normalize(path.join('docs', resolved))}${anchor})`;
    }
    if (target.endsWith('.md') && !SKIP.has(resolved.split(path.sep)[0])) return `[${text}](${route(resolved)}${anchor})`;
    return `[${text}](${GITHUB}docs/${resolved}${anchor})`;
  });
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
  const front = ['---', `title: ${JSON.stringify(title)}`,
    `editUrl: ${JSON.stringify(GITHUB.replace('/blob/', '/edit/') + 'docs/' + rel)}`,
    ...(order.has(rel) ? ['sidebar:', `  order: ${order.get(rel)}`] : []), '---', ''];
  fs.writeFileSync(dest, front.join('\n') + demoteH1(rewrite(body, rel, m ? m[1].trim() : '')).trimStart());
  pages++;
}
fs.writeFileSync(path.join(OUT, '.synced-from'), `invergent-ai/surogate docs/, synced by scripts/sync-engine-docs.mjs\n`);
console.log(`engine docs: ${pages} pages -> ${path.relative(process.cwd(), OUT)}`);
