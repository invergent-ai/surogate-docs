// Tables read better when they can be as wide as their content and no wider:
// - each table sits in a scrolling frame (div.table-wrap), so a wide one scrolls inside it instead of being clipped;
// - a column whose cells are all numbers, sizes, times or before → after figures gets class "num": one line,
//   aligned digits;
// - any other short cell (a name, a flag, a slug) gets class "nowrap", so "67 min" or "--steps" never breaks;
// - a row whose first cell is one option name in code (`run_name`, `--port`) becomes linkable, as on an API
//   reference: id "opt-<name>", class "opt", and a "#" link in the cell. The option filter (OptionFilter.astro) uses
//   those rows.
// - on a phone a table of three or more columns stacks: each row becomes a card, each cell labelled with its column
//   name (data-label, read by custom.css), so nothing hides off the right edge.
import { toString } from 'hast-util-to-string';
import { visit } from 'unist-util-visit';

const NUMERIC = /^[\s\d.,%~≈<>≤≥×x+\-–—→()/:$€]*(?:\d[\s\d.,%~≈<>≤≥×x+\-–—→()/:$€]*)?(?:\s?(?:min|s|ms|h|GB|GiB|MB|MiB|B|M|K|k|tok\/s|it\/s|steps?|×))?\s*$/;
const SHORT = 16;
const OPTION = /^-{0,2}[A-Za-z_][\w.\-]*$/;

// The option a row documents, if its first cell is a single code span holding an option name.
function optionOf(row) {
  const first = row.children.find((c) => c.type === 'element' && c.tagName === 'td');
  if (!first) return null;
  const kids = first.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
  if (kids.length !== 1 || kids[0].type !== 'element' || kids[0].tagName !== 'code') return null;
  const name = toString(kids[0]).trim();
  return OPTION.test(name) ? { cell: first, name } : null;
}

const cellsOf = (row) => row.children.filter((c) => c.type === 'element' && (c.tagName === 'td' || c.tagName === 'th'));
const addClass = (el, cls) => {
  const list = [el.properties.className ?? []].flat();
  if (!list.includes(cls)) el.properties.className = [...list, cls];
};

export default function rehypeTables() {
  return (tree) => {
    const used = new Set();
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'table' || !parent || index === undefined) return;
      if (parent.type === 'element' && parent.properties?.className?.includes?.('table-wrap')) return;

      const trs = [];
      visit(node, 'element', (el) => {
        if (el.tagName === 'tr') trs.push(el);
      });
      // Each cell's text once: [row][col] → { cell, text }.
      const rows = trs.map((tr) => cellsOf(tr).map((cell) => ({ cell, text: toString(cell).trim() })));
      const body = rows.filter((r) => r.some((c) => c.cell.tagName === 'td'));
      const width = Math.max(0, ...rows.map((r) => r.length));
      for (let col = 0; col < width; col++) {
        const texts = body.map((r) => r[col]?.text ?? '').filter(Boolean);
        const numeric = texts.length > 0 && texts.every((t) => /\d/.test(t) && NUMERIC.test(t));
        for (const r of rows) {
          const c = r[col];
          if (!c) continue;
          if (numeric) addClass(c.cell, 'num');
          else if (c.cell.tagName === 'td' && c.text.length <= SHORT) addClass(c.cell, 'nowrap');
        }
      }
      const head = rows.find((r) => r.every((c) => c.cell.tagName === 'th'))?.map((c) => c.text) ?? [];
      for (const r of body) r.forEach((c, col) => head[col] && (c.cell.properties.dataLabel = head[col]));
      for (const row of trs) {
        const opt = optionOf(row);
        if (!opt) continue;
        const base = 'opt-' + opt.name.replace(/^-+/, '').replace(/[^\w-]+/g, '-').toLowerCase();
        let id = base;
        for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
        used.add(id);
        row.properties.id = id;
        addClass(row, 'opt');
        opt.cell.children.push({
          type: 'element',
          tagName: 'a',
          properties: { href: `#${id}`, className: ['opt-anchor'], ariaLabel: `Link to ${opt.name}` },
          children: [{ type: 'text', value: '#' }],
        });
      }
      parent.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: { className: width >= 3 && head.length ? ['table-wrap', 'stack'] : ['table-wrap'], tabIndex: 0 },
        children: [node],
      };
    });
  };
}
