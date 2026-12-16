// What Apple already knows about the app, with no code in the app and no privacy change. Read only.
// Usage: node tools/asc_stats.mjs [recent-builds=6]
//   TestFlight per build: installs, sessions, crashes, feedback. Crash and screenshot feedback from testers.
//   Performance metrics (launch, hangs, battery) once enough real users exist. Analytics reports once requested.
// App Store analytics (downloads, sessions, retention, crashes of real users) appear after release; request them once
// with the ONGOING analytics report request (ask the owner first, it is an account setting).
import { api, APP_ID, log } from './asc_lib.mjs';

const recent = Number(process.argv[2] || 6);
const builds = (await api('GET', `/v1/builds?filter[app]=${APP_ID}&sort=-uploadedDate&limit=${recent}&fields[builds]=version,processingState,uploadedDate`)).data;

console.log('\nTestFlight, per build (last year)');
console.log('build  uploaded     installs sessions crashes feedback');
for (const build of builds) {
  let v = {};
  try {
    const usage = (await api('GET', `/v1/builds/${build.id}/metrics/betaBuildUsages`)).data;
    v = usage[0]?.dataPoints?.[0]?.values || {};
  } catch { /* no data yet */ }
  const day = (build.attributes.uploadedDate || '').slice(0, 10);
  const cell = (n) => String(n ?? 0).padStart(8);
  console.log(`${String(build.attributes.version).padEnd(6)} ${day.padEnd(12)}${cell(v.installCount)}${cell(v.sessionCount)}${cell(v.crashCount)}${cell(v.feedbackCount)}`);
}

const count = async (path) => (await api('GET', path)).meta?.paging?.total ?? 0;
console.log('\nTesters said');
console.log('  crash reports  :', await count(`/v1/apps/${APP_ID}/betaFeedbackCrashSubmissions`));
console.log('  screenshots    :', await count(`/v1/apps/${APP_ID}/betaFeedbackScreenshotSubmissions`));

const perf = await api('GET', `/v1/apps/${APP_ID}/perfPowerMetrics`);
log('performance metrics:', perf.productData?.length ? `${perf.productData.length} product(s), see Xcode Organizer` : 'none yet (needs real users)');
const reports = (await api('GET', `/v1/apps/${APP_ID}/analyticsReportRequests`)).data;
log('analytics report requests:', reports.length ? reports.map((r) => `${r.id} ${r.attributes.accessType}`).join(', ') : 'none (request one after release, with the owner\'s OK)');
