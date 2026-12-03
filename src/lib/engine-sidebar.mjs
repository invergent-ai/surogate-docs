// The engine's sidebar, grouped by what the reader wants to do: each training method has its own group, holding its
// quickstart, guides, walkthroughs and recipes. The pages are synced from the engine repo every day
// (scripts/sync-engine-docs.mjs), so the list checks itself against the files on disk: a page that no longer exists
// is left out with a warning instead of failing the deploy, and a page nobody listed yet shows under "More pages".
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.resolve('src/content/docs/engine');

/** Every synced page as its slug under engine/ ('' for the landing, 'examples' for examples/index.md). */
function pages(dir = DIR, prefix = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const rel = prefix + e.name;
    if (e.isDirectory()) return pages(path.join(dir, e.name), rel + '/');
    return /\.mdx?$/.test(e.name) ? [rel.replace(/\.mdx?$/, '').replace(/(^|\/)?index$/, '')] : [];
  });
}

/**
 * Groups of { label, collapsed, items }, where an item is a [slug, label] pair or another group, → Starlight sidebar
 * entries; appends "More pages" for synced pages the groups don't name.
 */
export function engineSidebar(groups) {
  const onDisk = new Set(pages());
  const listed = new Set();
  const entries = (items) =>
    items.flatMap((item) => {
      if (!Array.isArray(item)) return [{ ...item, items: entries(item.items) }];
      const [slug, label] = item;
      listed.add(slug);
      if (onDisk.has(slug)) return [{ slug: slug ? `engine/${slug}` : 'engine', label }];
      console.warn(`[engine sidebar] engine/${slug} is listed but no longer exists; left out.`);
      return [];
    });
  const out = entries(groups);
  const unlisted = [...onDisk].filter((p) => !listed.has(p)).sort();
  if (unlisted.length) out.push({ label: 'More pages', collapsed: true, items: unlisted.map((p) => (p ? `engine/${p}` : 'engine')) });
  return out;
}
