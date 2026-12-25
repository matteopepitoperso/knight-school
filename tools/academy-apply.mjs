// Applies a rewrite file (say / done lines and replacement steps) to one Academy section.
// Usage: node tools/academy-apply.mjs <sectionId> <rewrite.json> [--write] [--full]
//   default: builds the changed section in a temp file and runs the validator on it (structure and legality;
//   add --full for the Stockfish checks too). --write also rewrites js/academy/content/<chapter>-s<n>.js.
// rewrite.json: { "<lessonId>": { "<stepIndex>": { "say": "...", "done": "...", "hint": "(optional)", "replace": { ...whole new step... } } } }
// Every step except `puzzles` needs a say and a done. `replace` swaps the step (needed for choose and learn steps).
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const [sectionId, rewriteFile] = args.filter((a) => !a.startsWith("--"));
const WRITE = args.includes("--write");
const FULL = args.includes("--full");
if (!sectionId || !rewriteFile) {
  console.error("usage: node tools/academy-apply.mjs <sectionId> <rewrite.json> [--write] [--full]");
  process.exit(2);
}
const chapterId = sectionId.match(/^c\d/)[0];
const sectionFile = join(ROOT, `js/academy/content/${chapterId}-s${sectionId.slice(chapterId.length + 1)}.js`);
const chapter = (await import(pathToFileURL(join(ROOT, `js/academy/content/${chapterId}.js`)))).default;
const section = structuredClone(chapter.sections.find((s) => s.id === sectionId));
if (!section) throw new Error(`no section ${sectionId}`);
const rewrite = JSON.parse(readFileSync(rewriteFile, "utf8"));

const problems = [];
for (const lesson of section.lessons) {
  const edits = rewrite[lesson.id] || {};
  lesson.steps = lesson.steps.map((step, i) => {
    const edit = edits[String(i)];
    if (step.type === "puzzles") return step;
    if (!edit) {
      problems.push(`${lesson.id} step ${i} (${step.type}): no entry in the rewrite file`);
      return step;
    }
    const next = edit.replace ? { ...edit.replace } : { ...step };
    if (next.say !== undefined || next.done !== undefined) delete next.say, delete next.done;
    // keep key order readable: type, say, then the rest, done near explain
    const { type, ...rest } = next;
    if (edit.hint) rest.hint = edit.hint;
    return { type, say: edit.say, ...rest, done: edit.done };
  });
}
if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`${problems.length} step(s) missing. Fix the rewrite file and run again.`);
  process.exit(1);
}

const out = { ...chapter, sections: chapter.sections.map((s) => (s.id === sectionId ? section : s)) };
const dir = join(tmpdir(), "ks-academy-check");
mkdirSync(dir, { recursive: true });
const tmpFile = join(dir, `${sectionId}.js`);
writeFileSync(tmpFile, `export default ${JSON.stringify(out, null, 2)};\n`);
const run = spawnSync(process.execPath, [join(ROOT, "tools/academy-validate.mjs"), tmpFile, `--only=${sectionId}`, ...(FULL ? [] : ["--fast"])], { stdio: "inherit" });
if (run.status !== 0) {
  console.error("Validation failed: not written.");
  process.exit(1);
}
if (WRITE) {
  const header = (readFileSync(sectionFile, "utf8").split("\n")[0] || "").startsWith("//") ? readFileSync(sectionFile, "utf8").split("\n")[0] + "\n" : "";
  writeFileSync(sectionFile, `${header}export default ${JSON.stringify(section, null, 2)};\n`);
  console.log(`wrote ${sectionFile}`);
}
