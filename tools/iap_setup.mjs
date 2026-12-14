// Creates (or completes) a non-consumable in-app purchase in App Store Connect. Idempotent: a second
// run skips what already exists. Usage:
//   node tools/iap_setup.mjs --product com.example.appname.premium --price 0.99 \
//     --shot build/iap-review.png --name "Premium" --desc "Unlocks every theme." [--desc-fr "Débloque tous les thèmes."]
// Before this works, the Paid Apps Agreement (banking and tax) must be active in App Store Connect.
// The first non-consumable must be submitted together with an app version (playbook section 7).
import { createHash } from 'crypto';
import { readFileSync, statSync } from 'fs';
import { basename } from 'path';
import { api, APP_ID, log, nextPage } from './asc_lib.mjs';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((pairs, arg, i, all) => {
    if (arg.startsWith('--')) pairs.push([arg.slice(2), all[i + 1]]);
    return pairs;
  }, []),
);
const { product, price, shot, name, 'desc': descEN, 'desc-fr': descFR, 'review-note': reviewNote } = args;
if (!product || !price || !shot || !name || !descEN) {
  throw new Error('usage: iap_setup.mjs --product <id> --price <e.g. 0.99> --shot <png> --name "<name>" --desc "<en description>" [--desc-fr "..."] [--review-note "..."]');
}
if ([...descEN].length > 55) throw new Error(`en description is ${[...descEN].length} chars; Apple allows 55`);
if (descFR && [...descFR].length > 55) throw new Error(`fr description is ${[...descFR].length} chars; Apple allows 55`);

// 1. The product.
let iap = (await api('GET', `/v1/apps/${APP_ID}/inAppPurchasesV2?filter[productId]=${product}`)).data[0];
if (!iap) {
  iap = (await api('POST', '/v2/inAppPurchases', { data: {
    type: 'inAppPurchases',
    attributes: {
      name,
      productId: product,
      inAppPurchaseType: 'NON_CONSUMABLE',
      reviewNote: reviewNote || `Unlocks ${name}. Restore purchases is inside the app.`,
      familySharable: false,
    },
    relationships: { app: { data: { type: 'apps', id: APP_ID } } },
  } })).data;
  log('created', product, iap.id);
} else log('exists', product, iap.id, iap.attributes.state);

// 2. Localizations. The description limit is 55 characters.
const locs = (await api('GET', `/v2/inAppPurchases/${iap.id}/inAppPurchaseLocalizations`)).data;
const wanted = { 'en-US': [name, descEN], ...(descFR ? { 'fr-FR': [name, descFR] } : {}) };
for (const [locale, [locName, locDesc]] of Object.entries(wanted)) {
  if (locs.some((l) => l.attributes.locale === locale)) { log('localization exists', locale); continue; }
  await api('POST', '/v1/inAppPurchaseLocalizations', { data: {
    type: 'inAppPurchaseLocalizations', attributes: { locale, name: locName, description: locDesc },
    relationships: { inAppPurchaseV2: { data: { type: 'inAppPurchases', id: iap.id } } },
  } });
  log('localization added', locale);
}

// 3. Price. Base territory France, euros; Apple derives the other storefronts.
let schedule = null;
try { schedule = (await api('GET', `/v2/inAppPurchases/${iap.id}/iapPriceSchedule`)).data; } catch { /* none yet */ }
if (!schedule) {
  let point = null;
  for (let p = `/v2/inAppPurchases/${iap.id}/pricePoints?filter[territory]=FRA&limit=200`; p && !point; ) {
    const page = await api('GET', p);
    point = page.data.find((x) => x.attributes.customerPrice === price);
    p = nextPage(page);
  }
  if (!point) throw new Error(`no FRA price point at ${price}`);
  await api('POST', '/v1/inAppPurchasePriceSchedules', {
    data: { type: 'inAppPurchasePriceSchedules', relationships: {
      inAppPurchase: { data: { type: 'inAppPurchases', id: iap.id } },
      baseTerritory: { data: { type: 'territories', id: 'FRA' } },
      manualPrices: { data: [{ type: 'inAppPurchasePrices', id: '${p1}' }] },
    } },
    included: [{ type: 'inAppPurchasePrices', id: '${p1}', attributes: { startDate: null },
                 relationships: { inAppPurchasePricePoint: { data: { type: 'inAppPurchasePricePoints', id: point.id } } } }],
  });
  log('price set', price, 'EUR (base FRA)');
} else log('price schedule exists');

// 4. Availability: every territory, including future ones.
let avail = null;
try { avail = (await api('GET', `/v2/inAppPurchases/${iap.id}/inAppPurchaseAvailability`)).data; } catch { /* none yet */ }
if (!avail) {
  const territories = [];
  for (let p = '/v1/territories?limit=200'; p; ) {
    const page = await api('GET', p);
    territories.push(...page.data.map((t) => ({ type: 'territories', id: t.id })));
    p = nextPage(page);
  }
  await api('POST', '/v1/inAppPurchaseAvailabilities', { data: {
    type: 'inAppPurchaseAvailabilities', attributes: { availableInNewTerritories: true },
    relationships: { inAppPurchase: { data: { type: 'inAppPurchases', id: iap.id } },
                     availableTerritories: { data: territories } },
  } });
  log('available in', territories.length, 'territories');
} else log('availability exists');

// 5. Review screenshot: required before the product can be submitted.
let existing = null;
try { existing = (await api('GET', `/v2/inAppPurchases/${iap.id}/appStoreReviewScreenshot`)).data; } catch { /* none yet */ }
if (!existing) {
  const bytes = readFileSync(shot);
  const res = (await api('POST', '/v1/inAppPurchaseAppStoreReviewScreenshots', { data: {
    type: 'inAppPurchaseAppStoreReviewScreenshots',
    attributes: { fileName: basename(shot), fileSize: statSync(shot).size },
    relationships: { inAppPurchaseV2: { data: { type: 'inAppPurchases', id: iap.id } } },
  } })).data;
  for (const op of res.attributes.uploadOperations) {
    const headers = Object.fromEntries(op.requestHeaders.map((h) => [h.name, h.value]));
    const up = await fetch(op.url, { method: op.method, headers, body: bytes.subarray(op.offset, op.offset + op.length) });
    if (!up.ok) throw new Error(`upload part failed ${up.status}`);
  }
  await api('PATCH', `/v1/inAppPurchaseAppStoreReviewScreenshots/${res.id}`, { data: {
    type: 'inAppPurchaseAppStoreReviewScreenshots', id: res.id,
    attributes: { uploaded: true, sourceFileChecksum: createHash('md5').update(bytes).digest('hex') },
  } });
  log('review screenshot uploaded');
} else log('review screenshot exists');

const final = (await api('GET', `/v2/inAppPurchases/${iap.id}`)).data;
log('state:', final.attributes.state, '(MISSING_METADATA -> READY_TO_SUBMIT when the screenshot is processed)');
