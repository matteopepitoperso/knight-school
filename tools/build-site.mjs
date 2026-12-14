// Builds dist/: the static app plus the bundled worker, ready for a Sites deploy.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

const copies = ["index.html", "styles.css", "app.js", "js", "vendor", "assets", "data"];

for (const entry of copies) {
  const from = path.join(root, entry);
  const to = path.join(dist, entry);
  if (!fs.existsSync(from)) {
    console.warn(`skip missing ${entry}`);
    continue;
  }
  fs.cpSync(from, to, { recursive: true });
}

// The puzzle data is large; compress it is not needed, only served once.

execFileSync(
  "npx",
  [
    "esbuild",
    "worker.js",
    "--bundle",
    "--format=esm",
    "--platform=neutral",
    "--target=es2022",
    "--outfile=dist/worker.js",
    "--external:node:*",
  ],
  { stdio: "inherit", cwd: root }
);

const manifest = {
  entrypoint: "worker.js",
  compatibilityDate: "2026-12-01",
  modules: [{ name: "worker.js", type: "esm", path: "dist/worker.js" }],
  assetsDirectory: "dist",
  spa: false,
};

fs.writeFileSync(path.join(root, "dist-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log("Built dist/ and dist-manifest.json");
