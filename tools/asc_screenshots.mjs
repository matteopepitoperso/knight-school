// Uploads App Store screenshots for every localization of a version, replacing existing ones.
// Usage:
//   node tools/asc_screenshots.mjs <version> <dir-with-pngs> [displayType]
//   node tools/asc_screenshots.mjs 1.0 build/store/iphone
//   node tools/asc_screenshots.mjs 1.0 build/store/ipad APP_IPAD_PRO_3GEN_129
// Files are uploaded in name order (1-*.png, 2-*.png, ...). The display type comes from the image size
// when you do not pass it.
import { createHash } from 'crypto';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';
import { api, log, versionFor } from './asc_lib.mjs';

// App Store slot for each size we capture. Add a row when Apple adds a device.
const SLOTS = {
  '1320x2868': 'APP_IPHONE_67',       // 6.9 inch iPhone
  '1290x2796': 'APP_IPHONE_67',       // 6.7 inch iPhone
  '2880x1800': 'APP_DESKTOP',           // Mac App Store
  '2560x1600': 'APP_DESKTOP',
  '2048x2732': 'APP_IPAD_PRO_3GEN_129', // 12.9 / 13 inch iPad
  '2064x2752': 'APP_IPAD_PRO_3GEN_129',
  '2064x2752': 'APP_IPAD_PRO_3GEN_129', // 13 inch iPad
  '2048x2732': 'APP_IPAD_PRO_3GEN_129', // 12.9 inch iPad
  '2880x1800': 'APP_DESKTOP',         // Mac
  '422x514': 'APP_WATCH_ULTRA',       // Apple Watch, required when the build has a watch app
};

function pngSize(path) {
  const b = readFileSync(path);
  if (b.length < 24 || b.toString('ascii', 12, 16) !== 'IHDR') throw new Error(`not a PNG: ${path}`);
  return `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`;
}

const [version, dir, forcedType] = process.argv.slice(2);
if (!version || !dir) throw new Error('usage: node tools/asc_screenshots.mjs <version> <dir-with-pngs> [displayType]');
const files = readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.png')).sort();
if (!files.length) throw new Error(`no png in ${dir}`);

const displayType = forcedType || SLOTS[pngSize(join(dir, files[0]))];
if (!displayType) throw new Error(`unknown screenshot size ${pngSize(join(dir, files[0]))}; pass the displayType, see SLOTS in this file`);

const PLATFORM = process.env.PLATFORM || "IOS"; // MAC_OS for the Mac version
const ver = await versionFor(version, PLATFORM);
const locs = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreVersionLocalizations`)).data;
if (!locs.length) throw new Error('no localization on this version yet; run asc_metadata.mjs first');

for (const loc of locs) {
  const sets = (await api('GET', `/v1/appStoreVersionLocalizations/${loc.id}/appScreenshotSets`)).data;
  let set = sets.find((s) => s.attributes.screenshotDisplayType === displayType);
  if (set) {
    const old = (await api('GET', `/v1/appScreenshotSets/${set.id}/appScreenshots`)).data;
    for (const o of old) await api('DELETE', `/v1/appScreenshots/${o.id}`);
  } else {
    set = (await api('POST', '/v1/appScreenshotSets', { data: { type: 'appScreenshotSets', attributes: { screenshotDisplayType: displayType },
      relationships: { appStoreVersionLocalization: { data: { type: 'appStoreVersionLocalizations', id: loc.id } } } } })).data;
  }
  for (const f of files) {
    const path = join(dir, f);
    const bytes = readFileSync(path);
    const shot = (await api('POST', '/v1/appScreenshots', { data: { type: 'appScreenshots',
      attributes: { fileName: f, fileSize: statSync(path).size },
      relationships: { appScreenshotSet: { data: { type: 'appScreenshotSets', id: set.id } } } } })).data;
    for (const op of shot.attributes.uploadOperations) {
      const headers = Object.fromEntries(op.requestHeaders.map((h) => [h.name, h.value]));
      const up = await fetch(op.url, { method: op.method, headers, body: bytes.subarray(op.offset, op.offset + op.length) });
      if (!up.ok) throw new Error(`upload ${f} part failed: ${up.status}`);
    }
    await api('PATCH', `/v1/appScreenshots/${shot.id}`, { data: { type: 'appScreenshots', id: shot.id,
      attributes: { uploaded: true, sourceFileChecksum: createHash('md5').update(bytes).digest('hex') } } });
  }
  log(loc.attributes.locale, displayType, files.length, 'screenshots');
}
