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
  const out = await run(table(['Kit', 'Steps', 'Time'], ['countdown', '80', '67 min'], ['phone', '20', '60 min']));
  assert.match(out, /<th class="num">Steps<\/th>/);
  assert.match(out, /<td class="num" data-label="Time">67 min<\/td>/);
});

test('short text cells stay on one line, long ones wrap', async () => {
  const out = await run(table(['Kit', 'What'], ['countdown', 'Countdown: reach a target number with plus, minus and times']));
  assert.match(out, /<td class="nowrap" data-label="Kit">countdown<\/td>/);
  assert.match(out, /<td data-label="What">Countdown/);
});

test('a mixed column is not numeric', async () => {
  const out = await run(table(['Score'], ['1.0% → 69.5% (200 puzzles)'], ['74.2% → 85.3% exact match']));
  assert.doesNotMatch(out, /class="num"/);
});

test('running twice does not wrap twice', async () => {
  const once = await run(table(['A'], ['1']));
  assert.equal(await run(once), once);
});

test('an option row gets an id, a class and an anchor', async () => {
  const out = await run(table(['Option', 'Default'], ['<code>run_name</code>', 'auto'], ['<code>--port</code>', '8080']));
  assert.match(out, /<tr id="opt-run_name" class="opt"><td class="nowrap" data-label="Option"><code>run_name<\/code><a href="#opt-run_name" class="opt-anchor" aria-label="Link to run_name">#<\/a>/);
  assert.match(out, /<tr id="opt-port" class="opt">/);
});

test('the same option twice on a page gets distinct ids', async () => {
  const out = await run(table(['Option'], ['<code>lr</code>']) + table(['Option'], ['<code>lr</code>']));
  assert.match(out, /id="opt-lr"/);
  assert.match(out, /id="opt-lr-2"/);
});

test('a first cell with prose is not an option', async () => {
  const out = await run(table(['Kit'], ['<a href="countdown">countdown</a>'], ['Use <code>x</code> here']));
  assert.doesNotMatch(out, /opt-/);
});

test('cells carry their column name, and a table of three or more columns can stack', async () => {
  const out = await run('<table><thead><tr><th>Key</th><th>Type</th><th>About</th></tr></thead><tbody><tr><td>a</td><td>int</td><td>x</td></tr></tbody></table>');
  assert.match(out, /^<div class="table-wrap stack"/);
  assert.match(out, /<td class="nowrap" data-label="Type">int<\/td>/);
});
