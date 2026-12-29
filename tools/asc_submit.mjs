// Submits an App Store version for review, and tries to add in-app purchases to the same draft.
// Usage: node tools/asc_submit.mjs <version> [iapId ...]
// Note: the first non-consumable cannot go alone (FIRST_NON_CONSUMABLE_MUST_BE_SUBMITTED_ON_VERSION).
// The API could not attach the purchases in the app that tried it first. If they do not attach here,
// do the last step in the website: each IAP page > Add for Review, then the version page > Add for
// Review, then Submit for Review. See playbook section 7.
import { api, APP_ID, log, versionFor } from './asc_lib.mjs';

const [version, ...iapIds] = process.argv.slice(2);
if (!version) throw new Error('usage: node tools/asc_submit.mjs <version> [iapId ...]');
const PLATFORM = process.env.PLATFORM || "IOS";
const ver = await versionFor(version, PLATFORM);

// Reuse an open draft submission if one exists, so a second run does not create a second draft.
const open = (await api('GET', `/v1/reviewSubmissions?filter[app]=${APP_ID}&filter[platform]=${PLATFORM}&filter[state]=READY_FOR_REVIEW`)).data;
let sub = open[0];
if (!sub) {
  sub = (await api('POST', '/v1/reviewSubmissions', { data: { type: 'reviewSubmissions', attributes: { platform: PLATFORM },
    relationships: { app: { data: { type: 'apps', id: APP_ID } } } } })).data;
  log('review submission created', sub.id);
} else log('reusing draft submission', sub.id);

const items = (await api('GET', `/v1/reviewSubmissions/${sub.id}/items?include=appStoreVersion`)).data;
if (!items.some((i) => i.relationships?.appStoreVersion?.data?.id === ver.id)) {
  await api('POST', '/v1/reviewSubmissionItems', { data: { type: 'reviewSubmissionItems',
    relationships: { reviewSubmission: { data: { type: 'reviewSubmissions', id: sub.id } },
                     appStoreVersion: { data: { type: 'appStoreVersions', id: ver.id } } } } });
  log('version', version, 'added');
}

for (const id of iapIds) {
  try {
    await api('POST', '/v1/inAppPurchaseSubmissions', { data: { type: 'inAppPurchaseSubmissions',
      relationships: { inAppPurchaseV2: { data: { type: 'inAppPurchases', id } } } } });
    log('in-app purchase', id, 'added for review');
  } catch (e) {
    log('in-app purchase', id, 'not added:', String(e.message).slice(0, 600));
    log('finish in the website: IAP page > Add for Review, version page > Add for Review, Submit for Review');
  }
}

const done = (await api('PATCH', `/v1/reviewSubmissions/${sub.id}`, { data: { type: 'reviewSubmissions', id: sub.id, attributes: { submitted: true } } })).data;
log('submitted:', done.attributes.state);
