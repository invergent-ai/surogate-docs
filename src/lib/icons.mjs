// Superstar's icon set, shared with the docs: Phosphor Icons 2.1.1 (MIT, src/data/icons/LICENSE-phosphor.txt) plus
// Surogate's own glyphs (sg-*), copied from surogate-superstar/public/icons. Read at build time only: a page gets the
// SVG inline and never loads the JSON.
//   'ph:<name>' / 'sg:<name>'  →  the amber duotone glyph
//   with a tile colour         →  the glyph in white on a rounded tile (Phosphor's fill weight; ours keep their duotone)
import duotone from '../data/icons/duotone.json' with { type: 'json' };
import fill from '../data/icons/fill.json' with { type: 'json' };

export const TILES = { amber: '#ffaf10', ember: '#ff6b3d', rose: '#e8457c', violet: '#8b5cf6', blue: '#3b82f6', teal: '#14b8a6', green: '#22c55e', slate: '#64748b', ink: '#1c1b19', sand: '#c8a97e' };

/** The inner SVG markup (256 grid) for 'ph:name' or 'sg:name'; tiled Phosphor icons use the fill weight. */
export function glyph(value, tiled = false) {
  const m = /^(ph|sg):([a-z0-9-]+)$/.exec(value);
  if (!m) throw new Error(`icon "${value}" is not ph:<name> or sg:<name>`);
  const key = m[1] === 'sg' ? `sg-${m[2]}` : m[2];
  const markup = (tiled && m[1] === 'ph' ? fill : duotone)[key];
  if (!markup) throw new Error(`icon "${value}" is not in the set`);
  return markup;
}
