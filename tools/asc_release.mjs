// Prepares an App Store version for review: content rights, categories, age rating, free price,
// availability, copyright, review contact + notes, and the build. Idempotent.
// Usage:
//   node tools/asc_release.mjs <version> <build-number> [notes-file]
// Defaults: notes-file = appstore/review-notes.txt. Review contact comes from the environment
// (REVIEW_FIRST, REVIEW_LAST, REVIEW_PHONE, REVIEW_EMAIL) and is never committed.
// Categories: ASC_CATEGORY (default GAMES), ASC_SUBCATEGORY_ONE (GAMES_STRATEGY), ASC_SUBCATEGORY_TWO (empty).
import { existsSync, readFileSync } from 'fs';
import { api, APP_ID, log, versionFor } from './asc_lib.mjs';

const [version = '1.0', buildNumber, notesArg] = process.argv.slice(2);
if (!buildNumber) throw new Error('usage: node tools/asc_release.mjs <version> <build> [notes-file]');

const CONTENT_RIGHTS = process.env.ASC_CONTENT_RIGHTS || 'DOES_NOT_USE_THIRD_PARTY_CONTENT';
const CATEGORY = process.env.ASC_CATEGORY || 'GAMES';
const SUB_ONE = process.env.ASC_SUBCATEGORY_ONE || 'GAMES_STRATEGY';
const SUB_TWO = process.env.ASC_SUBCATEGORY_TWO || '';
const COPYRIGHT = process.env.ASC_COPYRIGHT || `2026 ${process.env.ASC_AUTHOR || '<Your Name>'}`;

// 1. Content rights.
await api('PATCH', `/v1/apps/${APP_ID}`, { data: { type: 'apps', id: APP_ID, attributes: { contentRightsDeclaration: CONTENT_RIGHTS } } });
log('content rights:', CONTENT_RIGHTS);

// 2. Categories on the editable app info.
const infos = (await api('GET', `/v1/apps/${APP_ID}/appInfos`)).data;
const info = infos.find((i) => i.attributes.appStoreState !== 'READY_FOR_DISTRIBUTION') || infos[0];
const categoryRel = {
  primaryCategory: { data: { type: 'appCategories', id: CATEGORY } },
  ...(SUB_ONE ? { primarySubcategoryOne: { data: { type: 'appCategories', id: SUB_ONE } } } : {}),
  ...(SUB_TWO ? { primarySubcategoryTwo: { data: { type: 'appCategories', id: SUB_TWO } } } : {}),
};
await api('PATCH', `/v1/appInfos/${info.id}`, { data: { type: 'appInfos', id: info.id, relationships: categoryRel } });
log('category:', CATEGORY, SUB_ONE, SUB_TWO);

// 3. Age rating. Sentiment fields take NONE / INFREQUENT_OR_MILD, switches take true / false.
// Apple adds new questions over time: a PATCH that misses one returns 409, so retry and answer the new ones.
const age = (await api('GET', `/v1/appInfos/${info.id}/ageRatingDeclaration`)).data;
const attrs = {
  alcoholTobaccoOrDrugUseOrReferences: 'NONE', contests: 'NONE', gamblingSimulated: 'NONE',
  horrorOrFearThemes: 'NONE', matureOrSuggestiveThemes: 'NONE', medicalOrTreatmentInformation: 'NONE',
  profanityOrCrudeHumor: 'NONE', sexualContentGraphicAndNudity: 'NONE', sexualContentOrNudity: 'NONE',
  violenceCartoonOrFantasy: 'NONE', violenceRealistic: 'NONE', violenceRealisticProlongedGraphicOrSadistic: 'NONE',
  gambling: false, unrestrictedWebAccess: false, lootBox: false,
  messagingAndChat: false, userGeneratedContent: false, advertising: false, parentalControls: false,
  ageAssurance: false, healthOrWellnessTopics: false, socialMedia: false,
};
for (let attempt = 0; attempt < 8; attempt++) {
  try {
    await api('PATCH', `/v1/ageRatingDeclarations/${age.id}`, { data: { type: 'ageRatingDeclarations', id: age.id, attributes: attrs } });
    break;
  } catch (e) {
    const m = String(e.message).match(/"pointer" : "\/data\/attributes\/(\w+)"/);
    if (m && String(e.message).includes('ATTRIBUTE.REQUIRED') && !(m[1] in attrs)) {
      log('age rating: new required question', m[1], '- answering no');
      attrs[m[1]] = false;
      continue;
    }
    if (!m || !(m[1] in attrs)) throw e;
    log('age rating: API does not accept', m[1], '- skipping it');
    delete attrs[m[1]];
  }
}
log('age rating set');

// 4. Price: free. A schedule with no manual price is NOT free, so set the free point explicitly.
let hasPrice = false;
try { hasPrice = (await api('GET', `/v1/appPriceSchedules/${APP_ID}/manualPrices`)).data.length > 0; } catch { /* none */ }
if (!hasPrice) {
  let free = null;
  for (let p = `/v1/apps/${APP_ID}/appPricePoints?filter[territory]=USA&limit=200`; p && !free; ) {
    const page = await api('GET', p);
    free = page.data.find((x) => x.attributes.customerPrice === '0.0' || x.attributes.customerPrice === '0');
    p = page.links?.next ? page.links.next.replace('https://api.appstoreconnect.apple.com', '') : null;
  }
  if (!free) throw new Error('no free price point found for USA');
  await api('POST', '/v1/appPriceSchedules', {
    data: { type: 'appPriceSchedules', relationships: {
      app: { data: { type: 'apps', id: APP_ID } },
      baseTerritory: { data: { type: 'territories', id: 'USA' } },
      manualPrices: { data: [{ type: 'appPrices', id: '${p1}' }] } } },
    included: [{ type: 'appPrices', id: '${p1}', attributes: { startDate: null },
                 relationships: { appPricePoint: { data: { type: 'appPricePoints', id: free.id } } } }],
  });
  log('price: free');
} else log('price schedule exists');

// 5. Availability: every territory. Remove China and Vietnam with asc_territory.mjs (playbook section 6).
let hasAvail = false;
try { hasAvail = !!(await api('GET', `/v1/apps/${APP_ID}/appAvailabilityV2`)).data; } catch { /* none */ }
if (!hasAvail) {
  const terr = [];
  for (let p = '/v1/territories?limit=200'; p; ) {
    const page = await api('GET', p);
    terr.push(...page.data.map((t) => t.id));
    p = page.links?.next ? page.links.next.replace('https://api.appstoreconnect.apple.com', '') : null;
  }
  await api('POST', '/v2/appAvailabilities', {
    data: { type: 'appAvailabilities', attributes: { availableInNewTerritories: true }, relationships: {
      app: { data: { type: 'apps', id: APP_ID } },
      territoryAvailabilities: { data: terr.map((t, i) => ({ type: 'territoryAvailabilities', id: `\${t${i}}` })) } } },
    included: terr.map((t, i) => ({ type: 'territoryAvailabilities', id: `\${t${i}}`, attributes: { available: true },
      relationships: { territory: { data: { type: 'territories', id: t } } } })),
  });
  log('available in', terr.length, 'territories');
} else log('availability exists');

// 6. Version: copyright, build, review details.
const ver = await versionFor(version);
await api('PATCH', `/v1/appStoreVersions/${ver.id}`, { data: { type: 'appStoreVersions', id: ver.id,
  attributes: { copyright: COPYRIGHT, releaseType: 'AFTER_APPROVAL' } } });
const build = (await api('GET', `/v1/builds?filter[app]=${APP_ID}&filter[version]=${buildNumber}&fields[builds]=version,processingState`)).data[0];
if (!build || build.attributes.processingState !== 'VALID') throw new Error(`build ${buildNumber} not VALID yet`);
await api('PATCH', `/v1/appStoreVersions/${ver.id}/relationships/build`, { data: { type: 'builds', id: build.id } });
log('version', version, 'copyright set, build', buildNumber, 'attached');

// 7. Review contact and notes.
const notesArgPath = notesArg || new URL('../appstore/review-notes.txt', import.meta.url).pathname;
const notes = existsSync(notesArgPath) ? readFileSync(notesArgPath, 'utf8').trim() : undefined;
if (notes && notes.length > 4000) throw new Error(`review notes too long: ${notes.length}/4000`);
const reviewAttrs = {
  contactFirstName: process.env.REVIEW_FIRST, contactLastName: process.env.REVIEW_LAST,
  contactPhone: process.env.REVIEW_PHONE, contactEmail: process.env.REVIEW_EMAIL,
  demoAccountRequired: false, ...(notes ? { notes } : {}),
};
if (!reviewAttrs.contactPhone || !reviewAttrs.contactEmail) throw new Error('set REVIEW_FIRST/LAST/PHONE/EMAIL');
let detail = null;
try { detail = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreReviewDetail`)).data; } catch { /* none */ }
if (detail) await api('PATCH', `/v1/appStoreReviewDetails/${detail.id}`, { data: { type: 'appStoreReviewDetails', id: detail.id, attributes: reviewAttrs } });
else await api('POST', '/v1/appStoreReviewDetails', { data: { type: 'appStoreReviewDetails', attributes: reviewAttrs,
  relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: ver.id } } } } });
log('review contact + notes set');
