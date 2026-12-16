// Waits until an uploaded build has finished processing at Apple.
// Usage: node tools/asc_wait.mjs <build-number> [minutes]   (exit 0 = VALID, 1 = INVALID or timed out)
import { api, APP_ID, log } from './asc_lib.mjs';

const [build, minutes = '40'] = process.argv.slice(2);
if (!build) throw new Error('usage: node tools/asc_wait.mjs <build-number> [minutes]');
const deadline = Date.now() + Number(minutes) * 60_000;

while (Date.now() < deadline) {
  const rows = (await api('GET', `/v1/builds?filter[app]=${APP_ID}&filter[version]=${build}&fields[builds]=version,processingState`)).data;
  const state = rows[0]?.attributes?.processingState;
  if (state === 'VALID') { log(`build ${build} is VALID`); process.exit(0); }
  if (state === 'INVALID' || state === 'FAILED') { log(`build ${build} is ${state}`); process.exit(1); }
  log(`build ${build}: ${state || 'not visible yet'}`);
  await new Promise((resolve) => setTimeout(resolve, 45_000));
}
log(`build ${build} still processing after ${minutes} minutes`);
process.exit(1);
