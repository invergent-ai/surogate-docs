// The AI Gateway's docs are written for callers of llm.buzz: they never carry the operator's material (the
// `sgrouter` command, an `SGR_` variable, `.exp/`, `settings.toml`, a local host) and never name a relay
// member (a `llm-buzz-<n>` connection, an internal relay name or a canary host). The same rules guarded these
// pages when llm.buzz built them, and guard the gateway's own website copy.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

/** Text a page must not contain, each with a pattern. */
export const FORBIDDEN = [
  ['sgrouter', /\bsgrouter\b/i],
  ['SGR_', /\bSGR_/],
  ['.exp/', /\.exp\//],
  ['settings.toml', /settings\.toml/i],
  ['127.0.0.1', /127\.0\.0\.1/],
  ['localhost', /localhost/i],
  ['a relay member', /llm-buzz-\d|llm\.buzz relay|relay\.invalid|canary/i],
];

/** The section's pages, its OpenAPI document and the published copy. */
function sources() {
  const pages = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) return pages(file);
      return /\.mdx?$/.test(entry.name) ? [file] : [];
    });
  return [...pages('src/content/docs/ai-gateway'), 'src/data/ai-gateway/openapi.json', 'public/ai-gateway/openapi.json'];
}

test('the AI Gateway docs carry no operator material and name no relay member', () => {
  const files = sources();
  assert.ok(files.length > 30, 'the section has its pages');
  const found = [];
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    for (const [name, pattern] of FORBIDDEN) if (pattern.test(text)) found.push(`${file}: ${name}`);
  }
  assert.deepEqual(found, []);
});

test('the guard finds what it looks for', () => {
  const hits = (text) => FORBIDDEN.filter(([, pattern]) => pattern.test(text)).map(([name]) => name);
  assert.deepEqual(hits('Run sgrouter run'), ['sgrouter']);
  assert.deepEqual(hits('set SGR_DATABASE_URL'), ['SGR_']);
  assert.deepEqual(hits('http://127.0.0.1:8000 and eu.localhost'), ['127.0.0.1', 'localhost']);
  assert.deepEqual(hits('served by llm-buzz-2'), ['a relay member']);
  assert.deepEqual(hits('Call https://api.llm.buzz/api/v1 with your key; the console sets sgr_console=1.'), []);
});
