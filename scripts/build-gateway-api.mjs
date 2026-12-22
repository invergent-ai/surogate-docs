// Rewrite the AI Gateway's API reference pages and its published OpenAPI document from
// src/data/ai-gateway/openapi.json. Run from the site's root:
//
//   npm run gateway:api
//
// The builder is src/lib/gateway-api.mjs; a unit test fails while the files on disk differ from what it writes.
import { writeGatewayApi } from '../src/lib/gateway-api.mjs';

const { written, removed } = writeGatewayApi();
console.log(`gateway:api: wrote ${written} files${removed.length ? `, removed ${removed.join(', ')}` : ''}`);
