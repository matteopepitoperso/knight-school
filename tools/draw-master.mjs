// Draws the lesson master (Professor Aurelius) in three moods as ink-on-pastel SVGs, matching the bot faces.
// Usage: node tools/draw-master.mjs   -> assets/master/aurelius-{ask,good,bad}.svg
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(resolve(dirname(fileURLToPath(import.meta.url)), ".."), "assets/master");
const INK = "#15131a", PAPER = "#ffffff", BG = "#d9d0f2", BLUSH = "#f6b8c8", TEAR = "#bfe6ff";
const ln = (w = 3.4) => `stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

function star(x, y, r) {
  return `<path d="M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28} Z" fill="${PAPER}"/>`;
}

function aurelius(mood) {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="256" height="256"><rect width="200" height="200" fill="${BG}"/>`;
  // long hair behind
  s += `<path d="M46 76 Q34 150 52 204 L148 204 Q166 150 154 76 Z" fill="${PAPER}" ${ln()}/><path d="M62 120 Q58 160 64 196 M72 126 Q70 164 74 200 M138 120 Q142 160 136 196 M128 126 Q130 164 126 200" fill="none" ${ln(2.4)}/>`;
  // robe
  s += `<path d="M14 208 C14 168 52 152 100 152 C148 152 186 168 186 208 Z" fill="${INK}"/>`;
  s += star(40, 186, 5) + star(158, 180, 6) + star(26, 200, 3.4) + star(176, 198, 3.4) + star(60, 172, 3);
  s += `<path d="M80 152 L100 182 L120 152 Z" fill="${PAPER}" ${ln()}/>`;
  // neck
  s += `<path d="M88 128 V156 Q100 164 112 156 V128" fill="${PAPER}" ${ln()}/>`;
  // ears and head
  s += `<ellipse cx="56" cy="94" rx="8" ry="11" fill="${PAPER}" ${ln()}/><ellipse cx="144" cy="94" rx="8" ry="11" fill="${PAPER}" ${ln()}/>`;
  s += `<ellipse cx="100" cy="88" rx="45" ry="52" fill="${PAPER}" ${ln()}/>`;
  // hair on top, with strands
  s += `<path d="M54 88 Q46 38 100 33 Q154 38 146 88 Q142 58 104 52 Q72 56 54 88 Z" fill="${PAPER}" ${ln()}/><path d="M74 46 Q70 56 66 66 M92 38 Q88 48 84 56 M112 38 Q114 48 118 56 M128 46 Q132 56 136 66" fill="none" ${ln(2.4)}/>`;
  // nose
  s += `<path d="M100 90 Q91 104 99 108 Q106 109 107 104" fill="none" ${ln()}/>`;
  // eyes and brows
  const ex = [78, 122];
  if (mood === "good") {
    for (const x of ex) s += `<path d="M${x - 9} 90 Q${x} 78 ${x + 9} 90" fill="none" ${ln(4)}/>`;
    s += `<path d="M66 68 Q78 60 90 67 M110 67 Q122 60 134 68" fill="none" ${ln(4.5)}/>`;
    s += `<circle cx="62" cy="106" r="8" fill="${BLUSH}"/><circle cx="138" cy="106" r="8" fill="${BLUSH}"/>`;
  } else if (mood === "bad") {
    for (const x of ex) s += `<ellipse class="eye" cx="${x}" cy="90" rx="4.6" ry="5.6" fill="${INK}"/><circle cx="${x + 1.5}" cy="88" r="1.5" fill="${PAPER}"/>`;
    s += `<path d="M64 76 L90 65 M110 65 L136 76" fill="none" ${ln(4.5)}/>`;
    s += `<path d="M152 62 Q159 73 152 80 Q145 73 152 62 Z" fill="${TEAR}" ${ln(2.4)}/>`;
  } else {
    for (const x of ex) s += `<ellipse class="eye" cx="${x}" cy="89" rx="4.6" ry="5.6" fill="${INK}"/><circle cx="${x + 1.5}" cy="87" r="1.5" fill="${PAPER}"/>`;
    s += `<path d="M66 72 Q78 68 90 71 M110 62 Q122 56 134 66" fill="none" ${ln(4.5)}/>`;
  }
  // half-moon glasses, low on the nose
  s += `<g fill="rgba(255,255,255,.55)" ${ln(3.2)}><path d="M62 95 H94 Q94 113 78 113 Q62 113 62 95 Z"/><path d="M106 95 H138 Q138 113 122 113 Q106 113 106 95 Z"/></g><path d="M94 96 Q100 92 106 96 M62 96 L51 92 M138 96 L149 92" fill="none" ${ln(3)}/>`;
  // long beard, then mouth, then moustache on top
  s += `<path d="M62 108 Q58 162 90 190 L110 190 Q142 162 138 108 Q124 134 100 134 Q76 134 62 108 Z" fill="${PAPER}" ${ln()}/><path d="M82 150 Q86 170 92 184 M118 150 Q114 170 108 184 M100 142 V186" fill="none" ${ln(2.4)}/>`;
  let mouth;
  if (mood === "good") mouth = `<path d="M86 121 Q100 138 114 121 Q100 126 86 121 Z" fill="${INK}" ${ln(2.6)}/>`;
  else if (mood === "bad") mouth = `<path d="M88 128 Q100 118 112 128" fill="none" ${ln(4)}/>`;
  else mouth = `<path d="M90 124 Q100 127 112 122" fill="none" ${ln(4)}/>`;
  s += mouth;
  s += `<path d="M100 111 C92 103 73 106 70 119 C82 121 92 116 100 117 C108 117 118 121 130 119 C127 106 108 103 100 111 Z" fill="${PAPER}" ${ln()}/>`;
  return s + "</svg>\n";
}

mkdirSync(OUT, { recursive: true });
for (const mood of ["ask", "good", "bad"]) writeFileSync(join(OUT, `aurelius-${mood}.svg`), aurelius(mood));
console.log("wrote", OUT);
