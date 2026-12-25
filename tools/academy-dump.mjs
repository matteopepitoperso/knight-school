// Compact, read-only listing of an Academy chapter for review and rewriting.
// Usage: node tools/academy-dump.mjs <c1..c6> [sectionId]
import { pathToFileURL } from "node:url";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [chapterId, onlySection] = process.argv.slice(2);
const chapter = (await import(pathToFileURL(`${ROOT}/js/academy/content/${chapterId}.js`))).default;
for (const section of chapter.sections) {
  if (onlySection && section.id !== onlySection) continue;
  console.log(`\n=== SECTION ${section.id}: ${section.title}`);
  for (const lesson of section.lessons) {
    console.log(`\n--- LESSON ${lesson.id}: ${lesson.title} (goal: ${lesson.goal})`);
    lesson.steps.forEach((s, i) => {
      const parts = [`[${i}] ${s.type}`];
      if (s.type === "learn") parts.push(`title=${JSON.stringify(s.title)}`);
      if (s.prompt) parts.push(`prompt=${JSON.stringify(s.prompt)}`);
      if (s.text) parts.push(`text=${JSON.stringify(s.text)}`);
      if (s.options) parts.push(`options=${JSON.stringify(s.options)} answer=${s.answer}`);
      if (s.targets) parts.push(`targets=${JSON.stringify(s.targets)}`);
      if (s.line) parts.push(`line=${JSON.stringify(s.line)}`);
      if (s.alt) parts.push(`alt=${JSON.stringify(s.alt)}`);
      if (s.fen) parts.push(`fen=${s.fen}`);
      if (s.orientation) parts.push(`orientation=${s.orientation}`);
      if (s.marks) parts.push(`marks=${JSON.stringify(s.marks)}`);
      if (s.hint) parts.push(`hint=${JSON.stringify(s.hint)}`);
      if (s.explain) parts.push(`explain=${JSON.stringify(s.explain)}`);
      if (s.type === "puzzles") parts.push(`theme=${s.theme} count=${s.count}`);
      if (s.type === "play") parts.push(`goal=${s.goal} maxMoves=${s.maxMoves}`);
      console.log(parts.join(" | "));
    });
  }
}
