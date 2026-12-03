// Superstar's icon set, shared with the docs: Phosphor Icons 2.1.1 (MIT, src/data/icons/LICENSE-phosphor.txt) plus
// Surogate's own glyphs (sg-*), copied from surogate-superstar/public/icons. Read at build time only: a page gets the
// SVG inline and never loads the JSON.
import duotone from '../data/icons/duotone.json' with { type: 'json' };

/** The inner SVG markup (256 grid) of the duotone glyph for 'ph:name' or 'sg:name'. */
export function glyph(value) {
  const m = /^(ph|sg):([a-z0-9-]+)$/.exec(value);
  if (!m) throw new Error(`icon "${value}" is not ph:<name> or sg:<name>`);
  const markup = duotone[m[1] === 'sg' ? `sg-${m[2]}` : m[2]];
  if (!markup) throw new Error(`icon "${value}" is not in the set`);
  return markup;
}
