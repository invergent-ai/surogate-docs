// Layout blocks that plain Markdown can carry, so engine pages synced from GitHub get them too. HTML comments mark
// them, so on GitHub the same file still reads as ordinary headings and paragraphs:
//
//   <!-- steps -->      every following H3 opens a numbered step (shown as an H4), until the next H2 or <!-- /steps -->
//   <!-- columns -->    side by side; <!-- column --> starts the next column; <!-- /columns --> closes the block
//   <!-- facts -->      the next list becomes a row of figures: each item's **bold** start is the figure, the rest its label
//   <!-- cards -->      the next list becomes a grid of cards: each item's **bold** or [linked] start is the title; a
//                       card whose title is its only link becomes one big link
//   <!-- bars -->       the next table becomes before/after bars: first column the name, middle columns a note,
//                       the last two columns two numbers (their headers name the bars)
//   <!-- summary -->    the next list becomes an "In short" box
//   <!-- faq -->        until <!-- /faq -->: each H3, or each paragraph that starts with **bold**, becomes a question
//                       that opens to its answer. H2s stay as section headings.
//   <!-- releases -->   until <!-- /releases -->: each H2 becomes a release on a timeline; the newest two start open
//
// Collapsed headings stay headings inside <summary>, so "On this page" and links to their ids keep working
// (src/scripts/content.ts opens the one a link points into).
//
// Comments that mark nothing are left alone.

import { toString as text } from 'hast-util-to-string';

// Astro hands Markdown comments over as raw HTML, not comment nodes, so both are read.
const marker = (node) =>
  node?.type === 'comment' ? node.value.trim() : node?.type === 'raw' ? (node.value.match(/^\s*<!--([\s\S]*?)-->\s*$/)?.[1].trim() ?? null) : null;
const isEl = (node, ...tags) => node.type === 'element' && tags.includes(node.tagName);
const el = (tagName, className, children) => ({ type: 'element', tagName, properties: className.length ? { className } : {}, children });

// Takes children[start+1 ...] up to the end condition; returns [taken, index after the block].
function take(children, start, isEnd) {
  const taken = [];
  let i = start + 1;
  for (; i < children.length && !isEnd(children[i]); i++) taken.push(children[i]);
  return [taken, i];
}

function steps(children, i) {
  const [body, end] = take(children, i, (n) => marker(n) === '/steps' || isEl(n, 'h1', 'h2'));
  const items = [];
  const lead = [];
  for (const node of body) {
    if (isEl(node, 'h3')) {
      // A step's title is an H4 in the page, so the "On this page" list keeps to the sections, not every step.
      node.tagName = 'h4';
      items.push(el('li', ['d-step'], [node]));
    }
    else if (items.length) items.at(-1).children.push(node);
    else lead.push(node); // text before the first step stays above the list
  }
  const skip = marker(children[end]) === '/steps' ? 1 : 0;
  return [items.length ? [...lead, el('ol', ['d-steps'], items)] : lead, end + skip];
}

function columns(children, i) {
  // A missing <!-- /columns --> ends the block at the next H1/H2, so later sections stay out of the grid.
  const [body, end] = take(children, i, (n) => marker(n) === '/columns' || isEl(n, 'h1', 'h2'));
  const cols = [el('div', ['d-column'], [])];
  for (const node of body) {
    if (marker(node) === 'column') cols.push(el('div', ['d-column'], []));
    else cols.at(-1).children.push(node);
  }
  return [[el('div', ['d-columns'], cols)], end + (marker(children[end]) === '/columns' ? 1 : 0)];
}

const t = (value) => ({ type: 'text', value });
const BLOCK_TAGS = ['p', 'ul', 'ol', 'pre', 'div', 'table', 'blockquote', 'figure', 'dl'];

// Splits a list item into its inline start (the first paragraph, or the inline nodes of a tight item) and the
// blocks after it, so a second paragraph or a nested list is kept instead of dropped.
function splitItem(li) {
  const kids = li.children.filter((n) => !(n.type === 'text' && !n.value.trim()));
  if (isEl(kids[0] ?? {}, 'p')) return [kids[0].children, kids.slice(1)];
  const k = kids.findIndex((n) => n.type === 'element' && BLOCK_TAGS.includes(n.tagName));
  return k < 0 ? [kids, []] : [kids.slice(0, k), kids.slice(k)];
}

const span = (className, children, style) => ({ type: 'element', tagName: 'span', properties: { className, ...(style && { style }) }, children });

// The element right after the marker, skipping blank text; returns [node, its index] or [null, i].
function after(children, i, tag) {
  let j = i + 1;
  while (j < children.length && children[j].type === 'text' && !children[j].value.trim()) j++;
  return isEl(children[j] ?? {}, tag) ? [children[j], j] : [null, i];
}

function facts(children, i) {
  const [list, j] = after(children, i, 'ul');
  if (!list) return [[], i + 1];
  const items = list.children.filter((n) => isEl(n, 'li')).map((li) => {
    const [head, extra] = splitItem(li);
    const [fig, ...rest] = head;
    const figure = isEl(fig ?? {}, 'strong') ? fig.children : [t('')];
    const label = isEl(fig ?? {}, 'strong') ? rest : head;
    if (label[0]?.type === 'text') label[0] = t(label[0].value.replace(/^\s+/, ''));
    return el('div', ['d-fact'], [el('dt', ['d-fact-n'], figure), el('dd', ['d-fact-l'], [...label, ...extra])]);
  });
  return [[el('dl', ['d-facts'], items)], j + 1];
}

function bars(children, i) {
  const [table, j] = after(children, i, 'table');
  if (!table) return [[], i + 1];
  const rows = (sec) => (table.children.find((n) => isEl(n, sec))?.children ?? []).filter((n) => isEl(n, 'tr'));
  const cells = (tr) => tr.children.filter((n) => isEl(n, 'td', 'th'));
  const head = cells(rows('thead')[0] ?? { children: [] }).map(text);
  const body = rows('tbody').map(cells);
  const num = (c) => Number.parseFloat(text(c ?? { children: [] }).replace(/[^\d.-]/g, ''));
  // A cell that is not a number ("n/a", "—") gets no bar and no gain; the rest of the table still draws.
  const values = body.flatMap((r) => [num(r.at(-2)), num(r.at(-1))]).filter(Number.isFinite);
  const top = Math.max(0, ...values);
  // Scores from 0 to 1 and percentages keep their natural scale; anything bigger scales to the table's maximum.
  const max = top <= 1 ? 1 : top <= 100 ? 100 : top;
  const [aName, bName] = [head.at(-2) ?? '', head.at(-1) ?? ''];
  const items = body.map((r) => {
    const [ca, cb] = [r.at(-2), r.at(-1)];
    const [a, b] = [num(ca), num(cb)];
    const gain = Number.isFinite(a) && Number.isFinite(b) ? Math.round((b - a) * 10) / 10 : null;
    const note = r.slice(1, -2).map(text).join(' · ');
    const bar = (name, cell, v, cls) => [
      span(['d-bar-k'], [t(name)]),
      span(['d-bar-track'], [span(['d-bar-fill', cls], [], `width:${Number.isFinite(v) ? Math.round(Math.max(0, v / max) * 10000) / 100 : 0}%`)]),
      span(['d-bar-v'], [t(text(cell))]),
    ];
    return el('li', ['d-bar'], [
      el('div', ['d-bar-head'], [
        span(['d-bar-name'], [...r[0].children, ...(note ? [span(['d-bar-note'], [t(note)])] : [])]),
        span(['d-bar-gain'], [t(gain === null ? '' : `${gain >= 0 ? '+' : '−'}${Math.abs(gain)}`)]),
      ]),
      el('div', ['d-bar-rows'], [...bar(aName, ca, a, 'is-a'), ...bar(bName, cb, b, 'is-b')]),
    ]);
  });
  return [[el('ul', ['d-bars'], items)], j + 1];
}

const hasLink = (nodes) => nodes.some((n) => isEl(n, 'a') || hasLink(n.children ?? []));

function cards(children, i) {
  const [list, j] = after(children, i, 'ul');
  if (!list) return [[], i + 1];
  const items = list.children.filter((n) => isEl(n, 'li')).map((li) => {
    const [head, extra] = splitItem(li);
    const [first, ...rest] = head;
    const titled = isEl(first ?? {}, 'strong', 'a');
    const body = titled ? rest : head;
    if (body[0]?.type === 'text') {
      // "[Link]: does x" reads as a sentence on its card. Only a separator followed by a space is removed (so
      // "-40%" keeps its sign), and only an all-lowercase first word is capitalised (so "vLLM" stays as written).
      const sep = body[0].value.match(/^\s*(?:[:—–]|[-.](?=\s))?\s*/)[0];
      const v = body[0].value.slice(sep.length);
      const word = v.match(/^[^\s,.;:]*/)[0];
      body[0] = t(sep.trim() && word === word.toLowerCase() ? v.charAt(0).toUpperCase() + v.slice(1) : v);
    }
    const title = el('p', ['d-card-t'], titled ? first.children : []);
    const parts = [title, el('p', ['d-card-b'], body), ...extra];
    if (isEl(first ?? {}, 'a') && !hasLink(body)) {
      return { type: 'element', tagName: 'a', properties: { className: ['d-card', 'is-link'], href: first.properties.href }, children: parts };
    }
    return el('div', ['d-card'], parts);
  });
  return [[el('div', ['d-cards'], items)], j + 1];
}

function summary(children, i) {
  const [list, j] = after(children, i, 'ul');
  if (!list) return [[], i + 1];
  return [[el('div', ['d-summary'], [el('p', ['d-summary-t'], [t('In short')]), list])], j + 1];
}

// One collapsible entry: the opening node (a heading, or a question's bold start) as the summary, the rest inside.
const entry = (cls, head, open) => {
  const d = el('details', [cls], [el('summary', [], [head]), el('div', [`${cls}-body`], [])]);
  if (open) d.properties.open = true;
  return d;
};

function collapse(children, i, name, opens) {
  const [body, end] = take(children, i, (n) => marker(n) === `/${name}`);
  const out = [];
  let cur = null;
  for (const node of body) {
    const q = opens(node, out);
    if (q) out.push((cur = q));
    else if (isEl(node, 'h1', 'h2')) {
      out.push(node);
      cur = null;
    }
    else if (cur) cur.children[1].children.push(node);
    else out.push(node);
  }
  return [out, end + (marker(children[end]) === `/${name}` ? 1 : 0)];
}

const boldLead = (n) => isEl(n, 'p') && isEl(n.children.find((c) => !(c.type === 'text' && !c.value.trim())) ?? {}, 'strong');

function faq(children, i) {
  return collapse(children, i, 'faq', (n) => {
    if (isEl(n, 'h3')) return entry('d-faq', n);
    if (!boldLead(n)) return null;
    // "**Question.** Answer" splits into the question (summary) and the answer (first paragraph of the body).
    const k = n.children.findIndex((c) => isEl(c, 'strong'));
    const d = entry('d-faq', el('p', [], n.children[k].children));
    const rest = n.children.slice(k + 1);
    if (rest[0]?.type === 'text') rest[0] = t(rest[0].value.replace(/^\s+/, ''));
    if (rest.some((c) => c.type !== 'text' || c.value.trim())) d.children[1].children.push(el('p', [], rest));
    return d;
  });
}

function releases(children, i) {
  let seen = 0;
  return collapse(children, i, 'releases', (n) => (isEl(n, 'h2') ? entry('d-release', n, seen++ < 2) : null));
}

const BLOCKS = { steps, columns, facts, bars, cards, summary, faq, releases };

function walk(parent) {
  const out = [];
  const kids = parent.children;
  for (let i = 0; i < kids.length; ) {
    const block = BLOCKS[marker(kids[i])];
    if (block) {
      const [nodes, next] = block(kids, i);
      // A block's own content can hold markers too (cards inside a step, facts inside a column).
      for (const n of nodes) if (n.children) walk(n);
      out.push(...nodes);
      i = next;
      continue;
    }
    if (kids[i].children) walk(kids[i]);
    out.push(kids[i]);
    i++;
  }
  parent.children = out;
}

export default function rehypeBlocks() {
  return (tree) => walk(tree);
}
