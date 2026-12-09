import assert from 'node:assert/strict';
import { test } from 'node:test';
import rehypeParse from 'rehype-parse';
import rehypeStringify from 'rehype-stringify';
import { unified } from 'unified';

import rehypeBlocks from './rehype-blocks.mjs';

const run = async (html) =>
  String(await unified().use(rehypeParse, { fragment: true }).use(rehypeBlocks).use(rehypeStringify).process(html));

test('H3s after a steps marker become numbered steps, ending at the next H2', async () => {
  assert.equal(
    await run('<!-- steps --><p>Intro</p><h3>One</h3><p>a</p><h3>Two</h3><pre>b</pre><h2>After</h2>'),
    '<p>Intro</p><ol class="d-steps"><li class="d-step"><h4>One</h4><p>a</p></li><li class="d-step"><h4>Two</h4><pre>b</pre></li></ol><h2>After</h2>',
  );
});

test('a closing marker ends the steps early', async () => {
  assert.equal(
    await run('<!-- steps --><h3>One</h3><!-- /steps --><p>out</p>'),
    '<ol class="d-steps"><li class="d-step"><h4>One</h4></li></ol><p>out</p>',
  );
});

test('columns split at each column marker', async () => {
  assert.equal(
    await run('<!-- columns --><p>left</p><!-- column --><p>right</p><!-- /columns --><p>after</p>'),
    '<div class="d-columns"><div class="d-column"><p>left</p></div><div class="d-column"><p>right</p></div></div><p>after</p>',
  );
});

test('other comments are left alone', async () => {
  assert.equal(await run('<!-- From x --><p>a</p>'), '<!-- From x --><p>a</p>');
});

test('markers arriving as raw HTML (as Astro passes Markdown comments) work too', async () => {
  const tree = { type: 'root', children: [
    { type: 'raw', value: '<!-- steps -->' },
    { type: 'element', tagName: 'h3', properties: {}, children: [{ type: 'text', value: 'One' }] },
  ] };
  rehypeBlocks()(tree);
  assert.equal(tree.children[0].properties.className[0], 'd-steps');
});

test('facts: a list becomes figures with labels', async () => {
  assert.equal(
    await run('<!-- facts -->\n<ul>\n<li><strong>67 min</strong> on one GPU</li>\n<li><strong>0</strong> answers</li>\n</ul><p>after</p>'),
    '<dl class="d-facts"><div class="d-fact"><dt class="d-fact-n">67 min</dt><dd class="d-fact-l">on one GPU</dd></div>' +
      '<div class="d-fact"><dt class="d-fact-n">0</dt><dd class="d-fact-l">answers</dd></div></dl><p>after</p>',
  );
});

test('bars: a table becomes before/after bars with the gain', async () => {
  const out = await run(
    '<!-- bars -->\n<table><thead><tr><th>Kit</th><th>Task</th><th>Before</th><th>After</th></tr></thead>' +
      '<tbody><tr><td>countdown</td><td>reasoning</td><td>1.0</td><td>69.5</td></tr></tbody></table><p>after</p>',
  );
  assert.match(out, /^<ul class="d-bars"><li class="d-bar">/);
  assert.match(out, /<span class="d-bar-name">countdown<span class="d-bar-note">reasoning<\/span><\/span><span class="d-bar-gain">\+68\.5<\/span>/);
  assert.match(out, /<span class="d-bar-k">Before<\/span>.*style="width:1%"/);
  assert.match(out, /style="width:69\.5%".*<span class="d-bar-v">69\.5<\/span>/);
  assert.match(out, /<\/ul><p>after<\/p>$/);
  assert.doesNotMatch(out, /<table/);
});

test('cards: bold titles make plain cards, a lone link makes the whole card a link', async () => {
  assert.equal(
    await run('<!-- cards -->\n<ul>\n<li><strong>It cheated.</strong> A story.</li>\n<li><a href="/x">Go</a>: read more.</li>\n</ul>'),
    '<div class="d-cards"><div class="d-card"><p class="d-card-t">It cheated.</p><p class="d-card-b">A story.</p></div>' +
      '<a class="d-card is-link" href="/x"><p class="d-card-t">Go</p><p class="d-card-b">Read more.</p></a></div>',
  );
});

test('a non-numeric bars cell draws no bar for itself and leaves the other rows intact', async () => {
  const out = await run(
    '<!-- bars --><table><thead><tr><th>k</th><th>A</th><th>B</th></tr></thead><tbody>' +
      '<tr><td>a</td><td>n/a</td><td>50</td></tr><tr><td>b</td><td>10</td><td>20</td></tr></tbody></table>',
  );
  assert.doesNotMatch(out, /NaN/);
  assert.match(out, /width:10%/);
  assert.match(out, /<span class="d-bar-gain">\+10<\/span>/);
});

test('bars keep a 0-1 scale for scores and round widths', async () => {
  const out = await run(
    '<!-- bars --><table><thead><tr><th>k</th><th>A</th><th>B</th></tr></thead><tbody>' +
      '<tr><td>acc</td><td>0.42</td><td>0.71</td></tr></tbody></table>',
  );
  assert.match(out, /width:42%/);
  assert.match(out, /width:71%/);
});

test('cards keep a second paragraph and a nested list', async () => {
  const out = await run(
    '<!-- cards --><ul><li><p><strong>One.</strong> First.</p><p>Second.</p></li><li><strong>Two.</strong> Body<ul><li>x</li></ul></li></ul>',
  );
  assert.match(out, /<p>Second\.<\/p>/);
  assert.match(out, /<p class="d-card-b">Body<\/p><ul><li>x<\/li><\/ul>/);
});

test('card bodies keep signs and mixed-case words', async () => {
  const out = await run('<!-- cards --><ul><li><strong>Memory</strong>: -40% with QLoRA</li><li><a href="/s">Serving</a>: vLLM-compatible API</li></ul>');
  assert.match(out, /-40% with QLoRA/);
  assert.match(out, /vLLM-compatible API/);
});

test('markers inside a step or a column are processed', async () => {
  const out = await run('<!-- steps --><h3>A</h3><!-- cards --><ul><li><strong>x</strong> y</li></ul><h2>B</h2>');
  assert.match(out, /<div class="d-cards">/);
  assert.doesNotMatch(out, /<!--/);
});

test('a steps marker with no H3 emits no empty list', async () => {
  assert.equal(await run('<!-- steps --><p>text</p><h2>Next</h2>'), '<p>text</p><h2>Next</h2>');
});

test('columns without a closing marker end at the next H2', async () => {
  assert.equal(
    await run('<!-- columns --><p>l</p><!-- column --><p>r</p><h2>Next</h2><p>after</p>'),
    '<div class="d-columns"><div class="d-column"><p>l</p></div><div class="d-column"><p>r</p></div></div><h2>Next</h2><p>after</p>',
  );
});

test('summary boxes the next list', async () => {
  assert.equal(
    await run('<!-- summary --><ul><li>a</li></ul>'),
    '<div class="d-summary"><p class="d-summary-t">In short</p><ul><li>a</li></ul></div>',
  );
});

test('faq turns H3 questions into details, keeping the heading and H2 sections', async () => {
  assert.equal(
    await run('<!-- faq --><h2>Cases</h2><h3>Why?</h3><p>Because.</p><h3>How?</h3><p>So.</p><!-- /faq --><p>out</p>'),
    '<h2>Cases</h2><details class="d-faq"><summary><h3>Why?</h3></summary><div class="d-faq-body"><p>Because.</p></div></details>' +
      '<details class="d-faq"><summary><h3>How?</h3></summary><div class="d-faq-body"><p>So.</p></div></details><p>out</p>',
  );
});

test('faq splits a bold-lead paragraph into question and answer, and keeps what follows', async () => {
  assert.equal(
    await run('<!-- faq --><p><strong>Stuck?</strong> Restart it.</p><ul><li>x</li></ul>'),
    '<details class="d-faq"><summary><p>Stuck?</p></summary><div class="d-faq-body"><p>Restart it.</p><ul><li>x</li></ul></div></details>',
  );
});

test('releases collapse each H2 and open only the newest two', async () => {
  const out = await run('<!-- releases --><h2>3</h2><p>c</p><h2>2</h2><p>b</p><h2>1</h2><p>a</p>');
  assert.equal((out.match(/<details class="d-release" open>/g) ?? []).length, 2);
  assert.match(out, /<details class="d-release"><summary><h2>1<\/h2><\/summary>/);
});
