import assert from 'node:assert/strict';
import { test } from 'node:test';
import rehypeParse from 'rehype-parse';
import rehypeStringify from 'rehype-stringify';
import { unified } from 'unified';

import rehypeTables from './rehype-tables.mjs';

const run = async (html) =>
  String(await unified().use(rehypeParse, { fragment: true }).use(rehypeTables).use(rehypeStringify).process(html));

const table = (head, ...rows) =>
  `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;

test('a table is wrapped in a scrolling frame', async () => {
  const out = await run(table(['A'], ['x']));
  assert.match(out, /^<div class="table-wrap" tabindex="0"><table>/);
});

test('a column of figures is marked numeric, head included', async () => {
  const out = await run(table(['Kit', 'Steps', 'Time'], ['aha', '80', '67 min'], ['phone', '20', '60 min']));
  assert.match(out, /<th class="num">Steps<\/th>/);
  assert.match(out, /<td class="num">67 min<\/td>/);
});

test('short text cells stay on one line, long ones wrap', async () => {
  const out = await run(table(['Kit', 'What'], ['aha', 'Countdown: reach a target number with plus, minus and times']));
  assert.match(out, /<td class="nowrap">aha<\/td>/);
  assert.match(out, /<td>Countdown/);
});

test('a mixed column is not numeric', async () => {
  const out = await run(table(['Score'], ['1.0% → 69.5% (200 puzzles)'], ['74.2% → 85.3% exact match']));
  assert.doesNotMatch(out, /class="num"/);
});

test('running twice does not wrap twice', async () => {
  const once = await run(table(['A'], ['1']));
  assert.equal(await run(once), once);
});
