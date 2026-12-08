// Drawings that follow the light/dark theme. A paragraph holding only a local .svg image becomes the SVG itself,
// inline, so its colours can come from the theme. The source files keep plain dark-palette hex colours (so they read
// on GitHub); here each known palette colour is swapped for a --dg-* variable from tokens.css.
//
// The drawing carries its own heading, so no caption is added; the alt text becomes its accessible label.
// Element ids get a per-drawing prefix, so two drawings on one page cannot share a marker id.
import fs from 'node:fs';
import path from 'node:path';
import { fromHtml } from 'hast-util-from-html';

// Colours the drawings use, as written in the source files -> the theme variable that replaces them.
const SURFACES = {
  '#0f0f11': '--dg-panel',
  '#1b1b1e': '--dg-card',
  '#2a2a2e': '--dg-chip',
  '#52525b': '--dg-dot',
  '#fafafa': '--dg-ink',
  '#c9c9cf': '--dg-text',
  '#8b8b94': '--dg-muted',
  'rgba(255,255,255,0.1)': '--dg-line',
  'rgba(255,255,255,0.14)': '--dg-line',
  'rgba(255,255,255,0.06)': '--dg-grid',
  'rgba(255,255,255,0.08)': '--dg-grid',
  'rgba(255,255,255,0.25)': '--dg-axis',
};
// Accent colours stay as they are on shapes, but text in them needs a darker shade on a light page.
const TEXT_ACCENTS = {
  '#ffaf10': '--dg-amber-text',
  '#ffcf70': '--dg-amber-soft-text',
  '#10b981': '--dg-green-text',
  '#6ee7b7': '--dg-green-soft-text',
  '#ef4444': '--dg-red-text',
  '#93c5fd': '--dg-blue-text',
};

const norm = (c) => String(c).toLowerCase().replace(/\s+/g, '');

const themed = (c, isText, prop) => SURFACES[norm(c)] ?? (isText && prop === 'fill' ? TEXT_ACCENTS[norm(c)] : undefined);

// One swap for every place a colour can sit: declarations in a style attribute, in a <style> rule, or built
// from the fill/stroke/stop-color attributes. Declarations a colour can't be mapped for are left as written.
const themeCss = (css, isText) =>
  css.replace(/(fill|stroke|stop-color)\s*:\s*([^;}]+)/g, (m, prop, c) => {
    const v = themed(c, isText, prop);
    return v ? `${prop}:var(${v})` : m;
  });

const ATTRS = [['fill', 'fill'], ['stroke', 'stroke'], ['stopColor', 'stop-color']];

function theme(node, inText) {
  if (node.type !== 'element') return;
  const p = node.properties;
  const isText = inText || node.tagName === 'text';
  // Attribute colours go first, so an inline style on the same element still wins, as in plain CSS.
  const fromAttrs = ATTRS.filter(([a]) => p[a] != null)
    .map(([a, prop]) => themeCss(`${prop}:${p[a]}`, isText))
    .filter((d) => d.includes('var('));
  const inline = typeof p.style === 'string' ? themeCss(p.style, isText) : '';
  if (fromAttrs.length || inline) p.style = [...fromAttrs, inline].filter(Boolean).join(';');
  if (node.tagName === 'style') {
    for (const c of node.children) {
      // A rule whose selector names <text> colours text, so it gets the text shade of an accent.
      if (c.type === 'text') c.value = c.value.replace(/([^{}]+)\{([^}]*)\}/g, (m, sel, body) => `${sel}{${themeCss(body, /\btext\b/.test(sel))}}`);
    }
  }
  for (const child of node.children ?? []) theme(child, isText);
}

// Every way a drawing can point at one of its own ids: url(#x) in attributes and styles, href="#x" on <use>,
// id lists in aria-labelledby/-describedby, and #x selectors in a <style> block.
const ID_LISTS = ['ariaLabelledBy', 'ariaDescribedBy'];

function prefixIds(node, pre) {
  if (node.type !== 'element') return;
  const p = node.properties;
  if (p.id) p.id = `${pre}-${p.id}`;
  for (const [k, v] of Object.entries(p)) {
    if (typeof v === 'string' && v.includes('url(#')) p[k] = v.replaceAll('url(#', `url(#${pre}-`);
    if ((k === 'href' || k === 'xLinkHref') && typeof v === 'string' && v.startsWith('#')) p[k] = `#${pre}-${v.slice(1)}`;
    if (ID_LISTS.includes(k)) p[k] = (Array.isArray(v) ? v : String(v).split(/\s+/)).map((id) => `${pre}-${id}`);
  }
  if (node.tagName === 'style') {
    for (const c of node.children) {
      if (c.type === 'text') c.value = c.value.replace(/url\(#/g, `url(#${pre}-`).replace(/#([A-Za-z][\w-]*)(?=[^{}]*\{)/g, `#${pre}-$1`);
    }
  }
  for (const child of node.children ?? []) prefixIds(child, pre);
}

function loneSvg(node) {
  if (node.type !== 'element' || node.tagName !== 'p') return null;
  const content = node.children.filter((c) => !(c.type === 'text' && c.value.trim() === ''));
  if (content.length !== 1) return null;
  const [img] = content;
  if (img.type !== 'element' || img.tagName !== 'img') return null;
  const src = String(img.properties.src ?? '');
  return /^(?!https?:|\/)[^?#]+\.svg$/i.test(src) ? img : null;
}

export default function rehypeDiagrams() {
  return (tree, file) => {
    const dir = file.path ? path.dirname(file.path) : null;
    if (!dir) return;
    let n = 0;
    const walk = (parent) => {
      parent.children = parent.children.map((node) => {
        const img = loneSvg(node);
        if (!img) {
          if (node.children) walk(node);
          return node;
        }
        const svgPath = path.resolve(dir, decodeURI(String(img.properties.src)));
        if (!fs.existsSync(svgPath)) return node;
        const svg = fromHtml(fs.readFileSync(svgPath, 'utf8'), { fragment: true, space: 'svg' }).children.find(
          (c) => c.type === 'element' && c.tagName === 'svg',
        );
        if (!svg) return node;
        n += 1;
        prefixIds(svg, `dg${n}`);
        theme(svg, false);
        delete svg.properties.width;
        delete svg.properties.height;
        svg.properties.role = 'img';
        svg.properties.ariaLabel = String(img.properties.alt ?? '');
        svg.children = svg.children.filter((c) => !(c.type === 'element' && c.tagName === 'title'));
        return { type: 'element', tagName: 'figure', properties: { className: ['diagram'] }, children: [svg] };
      });
    };
    walk(tree);
  };
}
