// Shared App Store Connect client for every tool in tools/.
// Change APP_ID once here, or set ASC_APP_ID in the shell.
// Install once:  cd tools && npm install
import { readFileSync } from 'fs';
import { homedir } from 'os';
import * as jose from 'jose';

export const APP_ID = process.env.ASC_APP_ID || '0000000000'; // placeholder: the 10-digit app id
const KEY_ID = process.env.ASC_KEY_ID || '94BHS8Z6V5';
const ISSUER = process.env.ASC_ISSUER || 'cc9b6eb7-13b8-495f-9a52-13ce619401f1';
const KEY_PATH = process.env.ASC_KEY_PATH || `${homedir()}/.appstoreconnect/private_keys/AuthKey_${KEY_ID}.p8`;

let cached = null;
let cachedAt = 0;

async function token() {
  if (cached && Date.now() - cachedAt < 19 * 60 * 1000) return cached;
  const key = await jose.importPKCS8(readFileSync(KEY_PATH, 'utf8'), 'ES256');
  cached = await new jose.SignJWT({})
    .setProtectedHeader({ alg: 'ES256', kid: KEY_ID, typ: 'JWT' })
    .setIssuer(ISSUER)
    .setAudience('appstoreconnect-v1')
    .setIssuedAt()
    .setExpirationTime('20m')
    .sign(key);
  cachedAt = Date.now();
  return cached;
}

export async function api(method, path, body) {
  if (APP_ID === '0000000000' && path.includes('/apps/0000000000')) {
    throw new Error('set the real APP_ID in tools/asc_lib.mjs (or export ASC_APP_ID); 0000000000 is a placeholder');
  }
  const jwt = await token();
  const res = await fetch(`https://api.appstoreconnect.apple.com${path}`, {
    method,
    headers: { Authorization: `Bearer ${jwt}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status}: ${text.slice(0, 2000)}`);
  return text ? JSON.parse(text) : {};
}

// Use for paginated lists: const p = await api(...); next = nextPage(p); loop while next.
export const nextPage = (page) =>
  page.links?.next ? page.links.next.replace('https://api.appstoreconnect.apple.com', '') : null;

export const log = (...a) => console.log('•', ...a);

// The editable version, creating it when it does not exist yet.
export async function versionFor(version, platform = 'IOS') {
  const found = (await api('GET', `/v1/apps/${APP_ID}/appStoreVersions?filter[versionString]=${version}&filter[platform]=${platform}`)).data;
  if (found[0]) return found[0];
  const created = (await api('POST', '/v1/appStoreVersions', {
    data: { type: 'appStoreVersions', attributes: { platform, versionString: version },
      relationships: { app: { data: { type: 'apps', id: APP_ID } } } },
  })).data;
  log('created version', version);
  return created;
}
