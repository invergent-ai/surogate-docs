import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import rehypeParse from 'rehype-parse';
import rehypeStringify from 'rehype-stringify';
import { unified } from 'unified';
import { VFile } from 'vfile';

import rehypeDiagrams from './rehype-diagrams.mjs';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'diagrams-'));
fs.writeFileSync(
  path.join(dir, 'd.svg'),
  '<svg viewBox="0 0 10 10" width="10"><title>t</title><defs><marker id="a"/></defs>' +
    '<rect fill="#0f0f11"/><path marker-end="url(#a)" stroke="#ffaf10"/><text fill="#ffaf10">hi</text></svg>',
);

const run = async (html) =>
  String(
    await unified()
      .use(rehypeParse, { fragment: true })
      .use(rehypeDiagrams)
      .use(rehypeStringify)
      .process(new VFile({ path: path.join(dir, 'page.md'), value: html })),
  );

test('a lone local svg is inlined, themed, labelled and its ids prefixed', async () => {
  const out = await run('<p><img src="d.svg" alt="A drawing"></p>');
  assert.match(out, /^<figure class="diagram"><svg/);
  assert.match(out, /role="img"/);
  assert.match(out, /aria-label="A drawing"/);
  assert.match(out, /<rect fill="#0f0f11" style="fill:var\(--dg-panel\)">/);
  assert.match(out, /marker id="dg1-a"/);
  assert.match(out, /marker-end="url\(#dg1-a\)"/);
  assert.doesNotMatch(out, /<title>/);
  assert.doesNotMatch(out, /width="10"/);
});

test('amber stays amber on shapes but text gets the darker text shade', async () => {
  const out = await run('<p><img src="d.svg" alt="x"></p>');
  assert.match(out, /<path[^>]*stroke="#ffaf10"(?![^>]*style)/);
  assert.match(out, /<text fill="#ffaf10" style="fill:var\(--dg-amber-text\)">/);
});

test('remote images, raster images and missing files are left alone', async () => {
  for (const html of ['<p><img src="https://x.io/a.svg" alt="x"></p>', '<p><img src="a.png" alt="x"></p>', '<p><img src="nope.svg" alt="x"></p>']) {
    assert.equal(await run(html), html);
  }
});

test('use href, aria id lists and style selectors follow the prefixed ids', async () => {
  fs.writeFileSync(
    path.join(dir, 'refs.svg'),
    '<svg viewBox="0 0 10 10" aria-labelledby="ttl"><style>#node{fill:#1b1b1e}</style>' +
      '<g id="node"/><g id="ttl"/><use href="#node"/></svg>',
  );
  const out = await run('<p><img src="refs.svg" alt="x"></p>');
  assert.match(out, /<use href="#dg1-node">/);
  assert.match(out, /aria-labelledby="dg1-ttl"/);
  assert.match(out, /#dg1-node\{fill:var\(--dg-card\)\}/);
});

test('stop-color and inline style colours are themed', async () => {
  fs.writeFileSync(
    path.join(dir, 'grad.svg'),
    '<svg viewBox="0 0 10 10"><linearGradient id="g"><stop stop-color="#1b1b1e"/></linearGradient>' +
      '<rect style="fill:#0f0f11;opacity:.5"/></svg>',
  );
  const out = await run('<p><img src="grad.svg" alt="x"></p>');
  assert.match(out, /stop-color:var\(--dg-card\)/);
  assert.match(out, /fill:var\(--dg-panel\);opacity:\.5/);
});
