import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

import {
  MARKER,
  PUBLISHED,
  curlOf,
  gatewayApiFiles,
  gatewayApiSidebar,
  generatedPagesOnDisk,
  inline,
  loadDocument,
  metaDescription,
  operationPage,
  operations,
  publish,
  typeOf,
} from './gateway-api.mjs';

/** The smallest document the builder takes, with one operation. */
function tiny(overrides = {}) {
  return {
    openapi: '3.1.0',
    servers: [{ url: 'https://api.example' }],
    security: [{ bearer: [] }],
    tags: [{ name: 'Inference' }],
    paths: {
      '/v1/things/{id}': {
        post: {
          operationId: 'make-thing',
          tags: ['Inference'],
          summary: 'Make a thing',
          description: 'Makes `a` thing.',
          parameters: [{ name: 'id', in: 'path', required: true, example: 't1', schema: { type: 'string' } }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { type: 'object', required: ['name'], properties: { name: { type: 'string', description: 'Its name.' }, opts: { type: 'object', properties: { fast: { type: 'boolean', default: false } } } } },
                example: { name: "it's" },
              },
            },
          },
          responses: { 200: { $ref: '#/components/responses/Ok' } },
          ...overrides,
        },
      },
    },
    components: { responses: { Ok: { description: 'Made.', content: { 'application/json': { example: { ok: true } } } } } },
  };
}

test('every committed page and the published document match the OpenAPI document', () => {
  const files = gatewayApiFiles(loadDocument());
  for (const [file, text] of files) assert.equal(fs.readFileSync(file, 'utf8'), text, `${file} is stale: run npm run gateway:api`);
  const extra = generatedPagesOnDisk().filter((file) => !files.has(file));
  assert.deepEqual(extra, [], 'generated pages whose operation is gone: run npm run gateway:api');
  assert.ok(files.has(PUBLISHED));
});

test('the sidebar lists every operation once, under its tag', () => {
  const doc = loadDocument();
  const sidebar = gatewayApiSidebar(doc);
  assert.deepEqual(sidebar[0], { slug: 'ai-gateway/api', label: 'Overview' });
  const listed = sidebar.slice(1).flatMap((group) => group.items.map((item) => item.slug));
  assert.deepEqual(listed.sort(), operations(doc).map((op) => `ai-gateway/api/${op.slug}`).sort());
  assert.deepEqual(sidebar.slice(1).map((group) => group.label), doc.tags.map((tag) => tag.name).filter((name) => operations(doc).some((op) => op.group === name)));
});

test('the published document keeps no build hints and no $ref in examples', () => {
  const doc = loadDocument();
  const text = JSON.stringify(publish(doc));
  assert.doesNotMatch(text, /"x-llmbuzz-/);
  assert.doesNotMatch(JSON.stringify(publish(doc).components ?? {}), /"examples"/);
});

test('a page carries the endpoint, the key, the fields, the samples and the examples', () => {
  const [op] = operations(tiny());
  const page = operationPage(op);
  assert.match(page, /^---\ntitle: "Make a thing"\ndescription: "Makes a thing\."\n---\n/);
  assert.ok(page.includes(MARKER));
  assert.ok(page.includes('`POST https://api.example/v1/things/{id}`'));
  assert.ok(page.includes('An inference key, as `Authorization: Bearer KEY`.'));
  assert.ok(page.includes('- `id` (path string, required)'));
  assert.ok(page.includes('- `name` (string, required): Its name.'));
  assert.ok(page.includes('  - `fast` (boolean, default `false`)'));
  assert.ok(page.includes('```bash title="curl"\ncurl -X POST https://api.example/v1/things/t1'));
  assert.ok(page.includes(`-d '{\n  "name": "it'\\''s"\n}'`));
  assert.ok(page.includes('```json title="200"\n{\n  "ok": true\n}\n```'));
});

test('the document is checked', () => {
  assert.throws(() => operations(tiny({ operationId: 'Make_Thing' })), /operationId must be a slug/);
  assert.throws(() => operations(tiny({ tags: ['Other'] })), /its tag must be one of Inference/);
  assert.throws(() => operations(tiny({ 'x-llmbuzz-auth': 'cookie' })), /x-llmbuzz-auth must be one of/);
  assert.throws(() => operations(tiny({ responses: { 200: { $ref: '#/components/responses/Missing' } } })), /points nowhere/);
  const twice = tiny();
  twice.paths['/v1/again'] = { get: { ...twice.paths['/v1/things/{id}'].post, parameters: [] } };
  assert.throws(() => operations(twice), /used twice/);
});

test('keyless and optional keys', () => {
  assert.equal(operations(tiny({ security: [{}] }))[0].auth, 'none');
  assert.equal(operations(tiny({ security: [{ bearer: [] }, {}] }))[0].auth, 'optional');
  assert.equal(operations(tiny({ 'x-llmbuzz-auth': 'management' }))[0].auth, 'management');
});

test('helpers', () => {
  assert.equal(typeOf({ type: 'array', items: { type: 'string' } }), 'string[]');
  assert.equal(typeOf({ oneOf: [{ type: 'string' }, { type: 'object' }] }), 'string or object');
  assert.equal(typeOf({ type: ['string', 'null'] }), 'string or null');
  assert.deepEqual(inline({ a: { $ref: '#/x/y' } }, { x: { y: { b: 1 } } }), { a: { b: 1 } });
  assert.equal(curlOf({ method: 'GET', url: 'https://a/b', auth: 'none' }), 'curl https://a/b');
  assert.equal(curlOf({ method: 'GET', url: 'https://a/b', auth: 'management' }), 'curl https://a/b \\\n  -H "Authorization: Bearer $LLM_BUZZ_MANAGEMENT_KEY"');
});

test('a meta description keeps the whole sentences that fit, else cuts the first at a word', () => {
  assert.equal(metaDescription('One. Two words.'), 'One. Two words.');
  const long = `${'word '.repeat(40)}end. Next.`;
  const cut = metaDescription(long);
  assert.ok(cut.length <= 160 && cut.endsWith('…') && !cut.includes(' …'));
  assert.equal(metaDescription(`Calls api.llm.buzz first. ${'x'.repeat(170)}.`), 'Calls api.llm.buzz first.');
});
