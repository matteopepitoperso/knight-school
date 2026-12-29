// App Review information for a version: notes from a file, plus one optional attachment
// (the device screen recording Apple asks for on a first submission).
// Usage: node tools/asc_review.mjs <version> <notes.txt> [demo.mp4]
import { createHash } from 'crypto';
import { readFileSync, statSync } from 'fs';
import { basename } from 'path';
import { api, log, versionFor } from './asc_lib.mjs';

const [version, notesFile, ...attachments] = process.argv.slice(2);
if (!version || !notesFile) throw new Error('usage: node tools/asc_review.mjs <version> <notes.txt> [attachment]');

const ver = await versionFor(version, process.env.PLATFORM || "IOS");
const detail = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreReviewDetail`)).data;
const notes = readFileSync(notesFile, 'utf8').trim();
if (notes.length > 4000) throw new Error(`notes too long: ${notes.length}/4000`);
await api('PATCH', `/v1/appStoreReviewDetails/${detail.id}`, { data: { type: 'appStoreReviewDetails', id: detail.id,
  attributes: { notes, demoAccountRequired: false } } });
log('notes updated', notes.length, 'chars');

for (const path of attachments) {
  const bytes = readFileSync(path);
  const res = (await api('POST', '/v1/appStoreReviewAttachments', { data: { type: 'appStoreReviewAttachments',
    attributes: { fileName: basename(path), fileSize: statSync(path).size },
    relationships: { appStoreReviewDetail: { data: { type: 'appStoreReviewDetails', id: detail.id } } } } })).data;
  for (const op of res.attributes.uploadOperations) {
    const headers = Object.fromEntries(op.requestHeaders.map((h) => [h.name, h.value]));
    const up = await fetch(op.url, { method: op.method, headers, body: bytes.subarray(op.offset, op.offset + op.length) });
    if (!up.ok) throw new Error(`upload ${path} failed: ${up.status}`);
  }
  await api('PATCH', `/v1/appStoreReviewAttachments/${res.id}`, { data: { type: 'appStoreReviewAttachments', id: res.id,
    attributes: { uploaded: true, sourceFileChecksum: createHash('md5').update(bytes).digest('hex') } } });
  log('attachment uploaded', basename(path), Math.round(bytes.length / 1e6), 'MB');
}
