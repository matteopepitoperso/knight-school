// One-off App Store Connect call, to probe or to check a field by hand.
// Usage:
//   node tools/asc.mjs GET "/v1/apps"
//   node tools/asc.mjs GET "/v1/builds?filter[app]=<APP_ID>&fields[builds]=version,processingState"
//   node tools/asc.mjs PATCH "/v1/appInfos/123" '{"data":{"type":"appInfos","id":"123","attributes":{}}}'
import { api } from './asc_lib.mjs';

const [method, path, body] = process.argv.slice(2);
if (!method || !path) throw new Error('usage: node tools/asc.mjs <METHOD> <path> [json-body]');

const json = body ? JSON.parse(body) : undefined;
const out = await api(method.toUpperCase(), path, json);
console.log(JSON.stringify(out, null, 2).slice(0, 6000));
