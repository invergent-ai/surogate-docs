// Tables read better when they can be as wide as their content and no wider:
// - each table sits in a scrolling frame (div.table-wrap), so a wide one scrolls inside it instead of being clipped;
// - a column whose cells are all numbers, sizes, times or before → after figures gets class "num": one line,
//   aligned digits;
// - any other short cell (a name, a flag, a slug) gets class "nowrap", so "67 min" or "--steps" never breaks.
import { toString } from 'hast-util-to-string';
import { visit } from 'unist-util-visit';

const NUMERIC = /^[\s\d.,%~≈<>≤≥×x+\-–—→()/:$€]*(?:\d[\s\d.,%~≈<>≤≥×x+\-–—→()/:$€]*)?(?:\s?(?:min|s|ms|h|GB|GiB|MB|MiB|B|M|K|k|tok\/s|it\/s|steps?|×))?\s*$/;
const SHORT = 16;

const cellsOf = (row) => row.children.filter((c) => c.type === 'element' && (c.tagName === 'td' || c.tagName === 'th'));
const addClass = (el, cls) => {
  const list = [el.properties.className ?? []].flat();
  if (!list.includes(cls)) el.properties.className = [...list, cls];
};

export default function rehypeTables() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'table' || !parent || index === undefined) return;
      if (parent.type === 'element' && parent.properties?.className?.includes?.('table-wrap')) return;

      const rows = [];
      visit(node, 'element', (el) => {
        if (el.tagName === 'tr') rows.push(cellsOf(el));
      });
      const body = rows.filter((r) => r.some((c) => c.tagName === 'td'));
      const width = Math.max(0, ...rows.map((r) => r.length));
      for (let col = 0; col < width; col++) {
        const texts = body.map((r) => (r[col] ? toString(r[col]).trim() : '')).filter(Boolean);
        const numeric = texts.length > 0 && texts.every((t) => /\d/.test(t) && NUMERIC.test(t));
        for (const r of rows) {
          const cell = r[col];
          if (!cell) continue;
          if (numeric) addClass(cell, 'num');
          else if (cell.tagName === 'td' && toString(cell).trim().length <= SHORT) addClass(cell, 'nowrap');
        }
      }
      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-wrap'], tabIndex: 0 },
        children: [node],
      };
    });
  };
}
