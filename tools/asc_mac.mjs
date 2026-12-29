// Prepares the Mac (macOS) version of an App Store record that also has an iPhone and iPad version.
// Same bundle id, so one record and universal purchase. Creates the macOS version, copies the listing text and review
// details from the iOS version, and attaches the processed Mac build.
// Usage: node tools/asc_mac.mjs <version> <mac-build-number> <notes.txt>
import { readFileSync } from 'fs';
import { api, APP_ID, log, versionFor } from './asc_lib.mjs';

const [version, build, notesFile] = process.argv.slice(2);
if (!version || !build || !notesFile) throw new Error('usage: node tools/asc_mac.mjs <version> <mac-build-number> <notes.txt>');

const ios = await versionFor(version, 'IOS');
const mac = await versionFor(version, 'MAC_OS');
log('macOS version', mac.id, mac.attributes.appStoreState);

// version-level fields
const keep = {};
for (const k of ['copyright', 'releaseType']) if (ios.attributes[k]) keep[k] = ios.attributes[k];
if (Object.keys(keep).length) await api('PATCH', `/v1/appStoreVersions/${mac.id}`, { data: { type: 'appStoreVersions', id: mac.id, attributes: keep } });

// localizations: same text as the iOS version
const iosLocs = (await api('GET', `/v1/appStoreVersions/${ios.id}/appStoreVersionLocalizations`)).data;
let macLocs = (await api('GET', `/v1/appStoreVersions/${mac.id}/appStoreVersionLocalizations`)).data;
for (const loc of iosLocs) {
  const a = loc.attributes;
  const fields = {};
  for (const k of ['description', 'keywords', 'marketingUrl', 'promotionalText', 'supportUrl']) if (a[k]) fields[k] = a[k];
  let target = macLocs.find((m) => m.attributes.locale === a.locale);
  if (!target) {
    target = (await api('POST', '/v1/appStoreVersionLocalizations', { data: { type: 'appStoreVersionLocalizations', attributes: { locale: a.locale, ...fields },
      relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: mac.id } } } } })).data;
  } else {
    await api('PATCH', `/v1/appStoreVersionLocalizations/${target.id}`, { data: { type: 'appStoreVersionLocalizations', id: target.id, attributes: fields } });
  }
  log('localization', a.locale);
}

// build
const builds = (await api('GET', `/v1/builds?filter[app]=${APP_ID}&filter[version]=${build}&filter[preReleaseVersion.platform]=MAC_OS&fields[builds]=version,processingState`)).data;
if (builds[0]?.attributes?.processingState !== 'VALID') throw new Error(`Mac build ${build} is not VALID yet`);
await api('PATCH', `/v1/appStoreVersions/${mac.id}/relationships/build`, { data: { type: 'builds', id: builds[0].id } });
log('Mac build', build, 'attached');

// review details: contact from the iOS version, notes from the file
let detail = null;
try { detail = (await api('GET', `/v1/appStoreVersions/${mac.id}/appStoreReviewDetail`)).data; } catch { detail = null; }
const iosDetail = (await api('GET', `/v1/appStoreVersions/${ios.id}/appStoreReviewDetail`)).data;
const attrs = {};
for (const k of ['contactFirstName', 'contactLastName', 'contactPhone', 'contactEmail']) if (iosDetail.attributes[k]) attrs[k] = iosDetail.attributes[k];
attrs.demoAccountRequired = false;
attrs.notes = readFileSync(notesFile, 'utf8').trim();
if (detail) await api('PATCH', `/v1/appStoreReviewDetails/${detail.id}`, { data: { type: 'appStoreReviewDetails', id: detail.id, attributes: attrs } });
else await api('POST', '/v1/appStoreReviewDetails', { data: { type: 'appStoreReviewDetails', attributes: attrs, relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: mac.id } } } } });
log('review details set');
