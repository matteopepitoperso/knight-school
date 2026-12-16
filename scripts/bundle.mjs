// Bundles the web app into one minified file for the iOS app: 33 module requests become 1.
// Output: App/Web/js/app.bundle.js (inside js/ on purpose: the code that starts the chess engine workers uses
// `new URL("./engine-worker.js", import.meta.url)`, which must still land in js/). Run by scripts/sync-web.sh.
// The unbundled files stay the source of truth: `npm start` serves them as they are for development.
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";

const result = await build({
  entryPoints: ["app.js"],
  bundle: true,
  minify: true,
  format: "esm",
  target: ["safari16"],
  outfile: "App/Web/js/app.bundle.js",
  legalComments: "none",
  logLevel: "warning",
});

// Point the bundled page at the bundle.
const html = readFileSync("App/Web/index.html", "utf8");
if (!html.includes('src="app.js"')) throw new Error('index.html has no <script src="app.js">');
writeFileSync("App/Web/index.html", html.replace('src="app.js"', 'src="js/app.bundle.js"'));
console.log(`bundled app.js into App/Web/js/app.bundle.js (${result.errors.length} errors)`);
