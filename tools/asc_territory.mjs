// Turns App Store availability off (or on) for given territories.
// Usage: node tools/asc_territory.mjs off CHN VNM
// Games need a publishing approval number in mainland China and a licence in Vietnam.
import { api, APP_ID, log } from './asc_lib.mjs';

const [mode, ...codes] = process.argv.slice(2);
if (!['on', 'off'].includes(mode) || !codes.length) throw new Error('usage: node tools/asc_territory.mjs on|off <CODES...>');

const avail = (await api('GET', `/v1/apps/${APP_ID}/appAvailabilityV2`)).data;
let next = `/v2/appAvailabilities/${avail.id}/territoryAvailabilities?include=territory&limit=200`;
const rows = [];
while (next) {
  const page = await api('GET', next);
  rows.push(...page.data);
  next = page.links?.next ? page.links.next.replace('https://api.appstoreconnect.apple.com', '') : null;
}

for (const code of codes) {
  const row = rows.find((r) => r.relationships.territory.data.id === code);
  if (!row) { log('no row for', code); continue; }
  await api('PATCH', `/v1/territoryAvailabilities/${row.id}`, { data: { type: 'territoryAvailabilities', id: row.id,
    attributes: { available: mode === 'on' } } });
  log(code, mode === 'on' ? 'available' : 'unavailable');
}
