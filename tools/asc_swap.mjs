// Puts a build into App Review: replaces the one waiting there (if any), attaches the build, then you run the
// metadata, screenshot and review-note uploads and submit. This script does the attach and the cancel.
// Usage: node tools/asc_swap.mjs <version> <build-number>
// It refuses to touch a submission that Apple has already started reviewing (IN_REVIEW).
// Only run it when the owner has said to send a build to review: each swap restarts Apple's queue.
import { api, APP_ID, log, versionFor } from './asc_lib.mjs';

const [version, build] = process.argv.slice(2);
if (!version || !build) throw new Error('usage: node tools/asc_swap.mjs <version> <build-number>');

const builds = (await api('GET', `/v1/builds?filter[app]=${APP_ID}&filter[version]=${build}&fields[builds]=version,processingState`)).data;
if (builds[0]?.attributes?.processingState !== 'VALID') throw new Error(`build ${build} is not VALID yet (run tools/asc_wait.mjs ${build})`);

const PLATFORM = process.env.PLATFORM || 'IOS';
const ver = await versionFor(version, PLATFORM);
const state = () => versionFor(version, PLATFORM).then((v) => v.attributes.appStoreState);
const current = await state();
log('version', version, 'is', current);
if (current === 'IN_REVIEW') throw new Error('Apple is reviewing this version right now. Do not swap; wait for the result.');

if (current === 'WAITING_FOR_REVIEW') {
  const subs = (await api('GET', `/v1/reviewSubmissions?filter[app]=${APP_ID}&filter[platform]=${PLATFORM}&fields[reviewSubmissions]=state&limit=10`)).data; // this platform only: iOS and Mac can both be waiting
  const waiting = subs.find((s) => s.attributes.state === 'WAITING_FOR_REVIEW');
  if (!waiting) throw new Error('version waits for review but no waiting submission was found');
  await api('PATCH', `/v1/reviewSubmissions/${waiting.id}`, { data: { type: 'reviewSubmissions', id: waiting.id, attributes: { canceled: true } } });
  log('cancelling the waiting submission', waiting.id);
  for (let i = 0; i < 20 && (await state()) === 'WAITING_FOR_REVIEW'; i += 1) await new Promise((r) => setTimeout(r, 3000));
  log('version is now', await state());
}

await api('PATCH', `/v1/appStoreVersions/${ver.id}/relationships/build`, { data: { type: 'builds', id: builds[0].id } });
log(`build ${build} attached to version ${version}`);
