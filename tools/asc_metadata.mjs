// Applies appstore/metadata.json to App Store Connect:
// app name and subtitle on the app info, description/keywords/promo/URLs on the version.
// Usage:
//   node tools/asc_metadata.mjs --dry-run     (checks Apple's limits and our search rules only)
//   node tools/asc_metadata.mjs 1.0           (creates the version if missing, then applies the listing)
import { readFileSync } from 'fs';
import { api, APP_ID, log, versionFor } from './asc_lib.mjs';

const meta = JSON.parse(readFileSync(new URL('../appstore/metadata.json', import.meta.url)));
const LIMITS = { name: 30, subtitle: 30, keywords: 100, promotionalText: 170, description: 4000, whatsNew: 4000 };

let ok = true;
for (const [locale, m] of Object.entries(meta)) {
  if (locale.startsWith('_')) continue;
  for (const [field, max] of Object.entries(LIMITS)) {
    const len = [...(m[field] || '')].length;
    if (len > max) ok = false;
    console.log(`${locale} ${field}: ${len}/${max} ${len > max ? 'TOO LONG' : 'ok'}`);
  }
  if (/\s/.test(m.keywords)) { ok = false; console.log(`${locale} keywords: contain spaces`); }
  const titleWords = new Set(`${m.name} ${m.subtitle}`.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  const dup = m.keywords.split(',').filter((k) => titleWords.has(k.toLowerCase()));
  if (dup.length) { ok = false; console.log(`${locale} keywords repeat name/subtitle words: ${dup.join(', ')}`); }
  for (const url of ['supportUrl', 'marketingUrl', 'privacyPolicyUrl']) {
    if (m[url] && !m[url].startsWith('https://')) { ok = false; console.log(`${locale} ${url}: must be https`); }
  }
}
if (!ok) process.exit(1);
if (process.argv.includes('--dry-run')) { console.log('valid'); process.exit(0); }

const version = process.argv[2] || '1.0';
const ver = await versionFor(version);

const infos = (await api('GET', `/v1/apps/${APP_ID}/appInfos`)).data;
// Name, subtitle and privacy URL belong to the app info, which is locked while a released version exists and nothing
// new is being prepared. They are then left alone (they are only changed together with a new app info).
const info = infos.find((i) => !['READY_FOR_DISTRIBUTION', 'REPLACED_WITH_NEW_INFO'].includes(i.attributes.appStoreState)) || null;
if (!info) log('app info is locked (a version is live): leaving name, subtitle and privacy URL as they are');
const infoLocs = info ? (await api('GET', `/v1/appInfos/${info.id}/appInfoLocalizations`)).data : [];

for (const [locale, m] of Object.entries(meta)) {
  if (locale.startsWith('_')) continue;
  const infoAttrs = { name: m.name, subtitle: m.subtitle, privacyPolicyUrl: m.privacyPolicyUrl };
  const il = infoLocs.find((l) => l.attributes.locale === locale);
  // Name, subtitle and privacy URL can be locked even on a fresh app info; they are unchanged then, so carry on.
  try {
    if (!info) { /* locked, see above */ }
    else if (il) await api('PATCH', `/v1/appInfoLocalizations/${il.id}`, { data: { type: 'appInfoLocalizations', id: il.id, attributes: infoAttrs } });
    else await api('POST', '/v1/appInfoLocalizations', { data: { type: 'appInfoLocalizations', attributes: { locale, ...infoAttrs },
      relationships: { appInfo: { data: { type: 'appInfos', id: info.id } } } } });
  } catch (e) {
    if (!String(e.message).includes('can not be modified')) throw e;
    log(`${locale}: name, subtitle and privacy URL are locked, left as they are`);
  }

  const verAttrs = { description: m.description, keywords: m.keywords, promotionalText: m.promotionalText,
    supportUrl: m.supportUrl, marketingUrl: m.marketingUrl };
  // "What's New" exists only on versions after the first release.
  if (m.whatsNew && version !== '1.0') verAttrs.whatsNew = m.whatsNew;
  // Creating an appInfoLocalization auto-creates the version localization, so read them again first.
  const freshVerLocs = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreVersionLocalizations`)).data;
  const vl = freshVerLocs.find((l) => l.attributes.locale === locale);
  if (vl) await api('PATCH', `/v1/appStoreVersionLocalizations/${vl.id}`, { data: { type: 'appStoreVersionLocalizations', id: vl.id, attributes: verAttrs } });
  else await api('POST', '/v1/appStoreVersionLocalizations', { data: { type: 'appStoreVersionLocalizations', attributes: { locale, ...verAttrs },
    relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: ver.id } } } } });
  log('applied', locale);
}
