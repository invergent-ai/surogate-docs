// The AI Gateway's API reference, built from llm.buzz's OpenAPI document (src/data/ai-gateway/openapi.json).
//
// The document is hand-written and is the one source of the reference: each operation becomes a page under
// src/content/docs/ai-gateway/api/, the sidebar's API reference groups are read from it, and the published copy at
// /ai-gateway/openapi.json is it with every `$ref` inside an example inlined, code samples as strings and none of
// the `x-llmbuzz-*` hints the pages are built from. Edit the document, then run `npm run gateway:api` to rewrite
// the pages and the published copy; a unit test fails while either differs from what the document gives.
//
// The pages are plain Markdown: the endpoint, what it does, the key it takes, its parameters, body fields and
// responses, then a curl call built from the body's example and the document's own code samples, and an example
// of each response that has one.
import fs from 'node:fs';
import path from 'node:path';

/** The document, the pages and the published copy, relative to the site's root. */
export const SOURCE = 'src/data/ai-gateway/openapi.json';
export const PAGES = 'src/content/docs/ai-gateway/api';
export const PUBLISHED = 'public/ai-gateway/openapi.json';

/** The first line of every generated page's body, which also tells the writer which files are its own. */
export const MARKER = `<!-- Generated from ${SOURCE} by \`npm run gateway:api\`. Edit the document, not this page. -->`;

const METHODS = ['get', 'post', 'patch', 'put', 'delete'];
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** The key each operation takes, as its page words it, by `x-llmbuzz-auth` (or keyless / optional security). */
export const AUTH_WORDS = {
  none: 'None. The public catalog is keyless.',
  optional: 'Optional. With an inference key it answers the models that key can call; without one, the public catalog.',
  bearer: 'An inference key, as `Authorization: Bearer KEY`.',
  'x-api-key': 'An inference key, as `Authorization: Bearer KEY` or in `x-api-key`, the header the Anthropic SDK sends.',
  management:
    "A management key, created on the console's Keys page, as `Authorization: Bearer KEY`. The samples read it from `$LLM_BUZZ_MANAGEMENT_KEY`; an inference key gets 403 `management_key_required`.",
  any: 'Any key, inference or management, as `Authorization: Bearer KEY`.',
};

/** The environment variable a curl sample reads the key from: a management key has its own. */
export const KEY_VARIABLES = { inference: '$LLM_BUZZ_KEY', management: '$LLM_BUZZ_MANAGEMENT_KEY' };

/** A key of the document that only this build reads, never published. */
const INTERNAL_KEY = /^x-llmbuzz-/;

/** Read the document. */
export function loadDocument(root = '.') {
  return JSON.parse(fs.readFileSync(path.join(root, SOURCE), 'utf8'));
}

/**
 * Resolve every local `$ref` such as `#/components/schemas/Error`, recursively, inside any value.
 *
 * @param {unknown} value The value.
 * @param {object} doc The OpenAPI document.
 * @returns {unknown} The value with every `$ref` replaced by its target.
 */
export function inline(value, doc) {
  if (Array.isArray(value)) return value.map((item) => inline(item, doc));
  if (value === null || typeof value !== 'object') return value;
  if (typeof value.$ref === 'string') {
    const target = value.$ref
      .replace(/^#\//, '')
      .split('/')
      .reduce((node, key) => node?.[key], doc);
    if (target === undefined) throw new Error(`gateway-api: ${value.$ref} points nowhere`);
    return inline(target, doc);
  }
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, inline(item, doc)]));
}

/**
 * A field's type in words: `string`, `object[]`, or each choice of a `oneOf` joined by "or".
 *
 * @param {any} field The field's schema, references resolved.
 * @returns {string} The type.
 */
export function typeOf(field) {
  const choices = field?.oneOf ?? field?.anyOf;
  if (Array.isArray(choices)) return choices.map(typeOf).join(' or ');
  if (Array.isArray(field?.type)) return field.type.join(' or ');
  if (field?.type === 'array') return field.items?.type || field.items?.oneOf ? `${typeOf(field.items)}[]` : 'array';
  return field?.type ?? 'object';
}

/**
 * The document without the build's own fields, at any depth: every `x-llmbuzz-*` key. Other `x-` keys, such as
 * `x-codeSamples`, stay.
 *
 * @param {unknown} value The value.
 * @returns {unknown} A copy without them.
 */
export function stripInternal(value) {
  if (Array.isArray(value)) return value.map(stripInternal);
  if (value === null || typeof value !== 'object') return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => !INTERNAL_KEY.test(key))
      .map(([key, item]) => [key, stripInternal(item)]),
  );
}

/**
 * A curl call for an operation, with its example path parameters and body.
 *
 * @param {{ method: string, url: string, auth: string, body: unknown }} op The call.
 * @returns {string} The command.
 */
export function curlOf({ method, url, auth, body }) {
  const lines = [`curl ${method === 'GET' ? '' : `-X ${method} `}${url}`];
  if (auth !== 'none') lines.push(`  -H "Authorization: Bearer ${auth === 'management' ? KEY_VARIABLES.management : KEY_VARIABLES.inference}"`);
  if (body !== undefined) {
    lines.push('  -H "Content-Type: application/json"');
    lines.push(`  -d '${JSON.stringify(body, null, 2).replace(/'/g, "'\\''")}'`);
  }
  return lines.join(' \\\n');
}

/**
 * The fields of an object schema, nested objects as children.
 *
 * @param {any} schema The schema, references resolved.
 * @returns {{ name: string, type: string, required: boolean, enum: unknown[] | null, default: string | null, description: string, children: object[] }[]}
 */
function fieldsOf(schema) {
  const required = new Set(schema?.required ?? []);
  return Object.entries(schema?.properties ?? {}).map(([name, field]) => ({
    name,
    type: typeOf(field),
    required: required.has(name),
    enum: field.enum ?? null,
    default: field.default === undefined ? null : JSON.stringify(field.default),
    description: field.description ?? '',
    children: field.properties ? fieldsOf(field) : [],
  }));
}

/**
 * Every operation of the document, in its order, checked: an operationId that is a slug and used once, a tag the
 * document declares, an auth the pages can word, and every `$ref` resolving.
 *
 * @param {any} doc The document.
 * @returns {object[]} The operations.
 */
export function operations(doc) {
  const groups = (doc.tags ?? []).map((tag) => tag.name);
  const origin = doc.servers?.[0]?.url;
  if (!origin) throw new Error('gateway-api: the document names no server');
  const seen = new Set();
  const ops = [];
  for (const [route, item] of Object.entries(doc.paths ?? {})) {
    for (const method of METHODS) {
      const op = item[method];
      if (!op) continue;
      const where = `${SOURCE}: ${method.toUpperCase()} ${route}`;
      if (!SLUG.test(op.operationId ?? '')) throw new Error(`${where}: operationId must be a slug`);
      if (seen.has(op.operationId)) throw new Error(`${where}: operationId ${op.operationId} is used twice`);
      seen.add(op.operationId);
      const group = op.tags?.[0];
      if (!groups.includes(group)) throw new Error(`${where}: its tag must be one of ${groups.join(', ')}`);
      const resolved = inline(op, doc);
      const security = resolved.security ?? doc.security ?? [];
      const keyless = security.every((entry) => Object.keys(entry).length === 0);
      const optional = !keyless && security.some((entry) => Object.keys(entry).length === 0);
      const auth = keyless ? 'none' : optional ? 'optional' : (resolved['x-llmbuzz-auth'] ?? 'bearer');
      if (!AUTH_WORDS[auth]) throw new Error(`${where}: x-llmbuzz-auth must be one of ${Object.keys(AUTH_WORDS).join(', ')}`);
      const params = (resolved.parameters ?? []).map((param) => ({
        name: param.name,
        type: `${param.in} ${param.schema?.type ?? 'string'}`,
        required: param.required === true,
        enum: param.schema?.enum ?? null,
        default: param.schema?.default === undefined ? null : JSON.stringify(param.schema.default),
        description: param.description ?? '',
        children: [],
      }));
      let filled = route;
      for (const param of resolved.parameters ?? []) {
        if (param.in === 'path') filled = filled.replace(`{${param.name}}`, param.example ?? `{${param.name}}`);
      }
      const json = resolved.requestBody?.content?.['application/json'];
      const responses = Object.entries(resolved.responses ?? {}).map(([status, response]) => {
        const content = response.content?.['application/json'];
        return {
          status,
          description: response.description ?? '',
          example: content?.example === undefined ? null : JSON.stringify(content.example, null, 2),
          fields: status.startsWith('2') ? fieldsOf(content?.schema) : [],
        };
      });
      const websocket = responses.some((response) => response.status === '101');
      const samples = websocket ? [] : [{ label: 'curl', lang: 'bash', code: curlOf({ method: method.toUpperCase(), url: `${origin}${filled}`, auth, body: json?.example }) }];
      for (const sample of resolved['x-codeSamples'] ?? []) samples.push({ label: sample.label, lang: sample.lang, code: [sample.source].flat().join('\n') });
      ops.push({
        slug: resolved.operationId,
        method: method.toUpperCase(),
        path: route,
        url: `${origin}${route}`,
        group,
        summary: resolved.summary,
        description: resolved.description ?? '',
        auth,
        also: resolved['x-llmbuzz-also'] ?? [],
        params,
        body: json?.schema ? { required: resolved.requestBody.required === true, fields: fieldsOf(json.schema) } : null,
        responses,
        samples,
      });
    }
  }
  return ops;
}

/** One field as Markdown list lines, its children nested under it. */
function fieldLines(field, indent = '') {
  const flags = [
    field.type,
    field.required ? 'required' : null,
    field.enum ? `one of ${field.enum.map((v) => `\`${v}\``).join(', ')}` : null,
    field.default !== null ? `default \`${field.default}\`` : null,
  ]
    .filter(Boolean)
    .join(', ');
  const text = field.description ? `: ${field.description}` : '';
  return [`${indent}- \`${field.name}\` (${flags})${text}`, ...field.children.flatMap((child) => fieldLines(child, `${indent}  `))];
}

/** A string as a front-matter value. */
const quoted = (text) => JSON.stringify(text);

/** A description's text without Markdown. */
function plain(text) {
  return text.replace(/`([^`]*)`/g, '$1').replace(/\*\*([^*]*)\*\*/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim();
}

/** The longest meta description search engines show whole. */
const META_MAX = 160;

/**
 * A page's meta description: the description's whole sentences that fit in META_MAX characters, or its first
 * sentence cut at a word when that alone is longer.
 *
 * @param {string} text The description, plain.
 * @returns {string} The meta description.
 */
export function metaDescription(text) {
  const sentences = text.split(/(?<=[.!?])\s+/);
  let out = '';
  for (const sentence of sentences) {
    const next = `${out} ${sentence.trim()}`.trim();
    if (next.length > META_MAX) break;
    out = next;
  }
  if (out) return out;
  const cut = text.slice(0, META_MAX - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '')}…`;
}

/**
 * One operation's page.
 *
 * @param {object} op The operation, from `operations`.
 * @returns {string} The page's Markdown, front matter included.
 */
export function operationPage(op) {
  const success = op.responses.find((r) => r.status.startsWith('2') || r.status === '101');
  const examples = op.responses.filter((r) => r.example);
  const lines = [
    '---',
    `title: ${quoted(op.summary)}`,
    `description: ${quoted(metaDescription(plain(op.description)) || op.summary)}`,
    '---',
    '',
    MARKER,
    '',
    `\`${op.method} ${op.url}\``,
    '',
    op.description,
    '',
  ];
  if (op.also.length) lines.push(`Also answers ${op.also.map((route) => `\`${route}\``).join(', ')}.`, '');
  lines.push('## Authorization', '', AUTH_WORDS[op.auth], '');
  if (op.auth !== 'none') lines.push('See [Authentication](/ai-gateway/authentication/) for keys and their limits.', '');
  if (op.params.length) lines.push('## Parameters', '', ...op.params.flatMap((p) => fieldLines(p)), '');
  if (op.body) lines.push('## Body', '', `\`application/json\`${op.body.required ? ', required' : ''}.`, '', ...op.body.fields.flatMap((f) => fieldLines(f)), '');
  lines.push('## Responses', '', ...op.responses.map((r) => `- \`${r.status}\`${r.description ? `: ${r.description}` : ''}`), '');
  if (success?.fields.length) lines.push(`### The \`${success.status}\` body`, '', ...success.fields.flatMap((f) => fieldLines(f)), '');
  if (op.samples.length) {
    lines.push('## Request examples', '');
    for (const sample of op.samples) lines.push(`\`\`\`${sample.lang} title=${quoted(sample.label)}`, sample.code, '```', '');
  }
  if (examples.length) {
    lines.push('## Response examples', '');
    for (const r of examples) lines.push(`\`\`\`json title=${quoted(r.status)}`, r.example, '```', '');
  }
  return `${lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd()}\n`;
}

/**
 * The published document: every `$ref` inside an example inlined, the responses inlined, code samples as strings,
 * and none of the build's own fields.
 *
 * @param {any} doc The document.
 * @returns {object} The document to publish.
 */
export function publish(doc) {
  const published = inline({ ...doc, paths: undefined, components: undefined }, doc);
  published.paths = Object.fromEntries(
    Object.entries(doc.paths).map(([route, item]) => [
      route,
      Object.fromEntries(
        Object.entries(item).map(([method, op]) => {
          const copy = { ...op };
          if (copy.requestBody?.content?.['application/json']?.example) copy.requestBody = inline(copy.requestBody, doc);
          copy.responses = Object.fromEntries(
            Object.entries(op.responses ?? {}).map(([status, response]) => [status, response.$ref ? response : { ...response, content: response.content && inline(response.content, doc) }]),
          );
          if (copy['x-codeSamples']) copy['x-codeSamples'] = copy['x-codeSamples'].map((sample) => ({ ...sample, source: [sample.source].flat().join('\n') }));
          return [method, copy];
        }),
      ),
    ]),
  );
  published.components = { ...doc.components };
  delete published.components.examples;
  if (doc.components?.responses) published.components.responses = inline(doc.components.responses, doc);
  return stripInternal(published);
}

/**
 * The sidebar's API reference entries: the overview, then one collapsed group per tag of the document, its
 * operations in the document's order.
 *
 * @param {any} [doc] The document; read from SOURCE by default.
 * @returns {object[]} Starlight sidebar entries.
 */
export function gatewayApiSidebar(doc = loadDocument()) {
  const ops = operations(doc);
  return [
    { slug: 'ai-gateway/api', label: 'Overview' },
    ...(doc.tags ?? [])
      .map((tag) => ({ label: tag.name, collapsed: true, items: ops.filter((op) => op.group === tag.name).map((op) => ({ slug: `ai-gateway/api/${op.slug}`, label: op.summary })) }))
      .filter((group) => group.items.length > 0),
  ];
}

/**
 * Every file the document gives: each operation's page by its path, and the published copy.
 *
 * @param {any} doc The document.
 * @returns {Map<string, string>} Path relative to the site's root → contents.
 */
export function gatewayApiFiles(doc) {
  const files = new Map();
  for (const op of operations(doc)) files.set(path.join(PAGES, `${op.slug}.md`), operationPage(op));
  files.set(PUBLISHED, `${JSON.stringify(publish(doc), null, 2)}\n`);
  return files;
}

/**
 * The generated pages on disk: the Markdown files under PAGES that start their body with MARKER.
 *
 * @param {string} root The site's root.
 * @returns {string[]} Their paths relative to the root.
 */
export function generatedPagesOnDisk(root = '.') {
  const dir = path.join(root, PAGES);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.md') && fs.readFileSync(path.join(dir, name), 'utf8').includes(MARKER))
    .map((name) => path.join(PAGES, name));
}

/**
 * Write the pages and the published copy, and remove a generated page whose operation is gone.
 *
 * @param {string} [root] The site's root.
 * @returns {{ written: number, removed: string[] }} What changed.
 */
export function writeGatewayApi(root = '.') {
  const files = gatewayApiFiles(loadDocument(root));
  const removed = generatedPagesOnDisk(root).filter((file) => !files.has(file));
  for (const file of removed) fs.rmSync(path.join(root, file));
  for (const [file, text] of files) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), text);
  }
  return { written: files.size, removed };
}
