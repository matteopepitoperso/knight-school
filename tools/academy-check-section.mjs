// Checks a NEW section of chapter 7 (written as one JSON file) with the Academy validator, in its real position.
// Usage: node tools/academy-check-section.mjs <c7sN.json> [--full]   (--full adds the Stockfish checks)
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const file = process.argv.slice(2).find((a) => !a.startsWith("--"));
const FULL = process.argv.includes("--full");
if (!file) {
  console.error("usage: node tools/academy-check-section.mjs <c7sN.json> [--full]");
  process.exit(2);
}
const section = JSON.parse(readFileSync(file, "utf8"));
const n = Number(section.id.replace(/^c7s/, ""));
const placeholders = Array.from({ length: n - 1 }, (_, i) => ({ id: `c7s${i + 1}`, title: "placeholder", blurb: "placeholder", lessons: [] }));
const chapter = { id: "c7", number: 7, title: "The middlegame", subtitle: "Plans, attack, defence and technique", color: "#9d7bff", icon: "crown", sections: [...placeholders, section] };
const dir = join(tmpdir(), "ks-academy-check7");
mkdirSync(dir, { recursive: true });
const tmp = join(dir, `${section.id}.js`);
writeFileSync(tmp, `export default ${JSON.stringify(chapter, null, 2)};\n`);
const run = spawnSync(process.execPath, [join(ROOT, "tools/academy-validate.mjs"), tmp, `--only=${section.id}`, ...(FULL ? [] : ["--fast"])], { stdio: "inherit" });
process.exit(run.status ?? 1);
