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
  const T = 2.2; // line weight: thin and even, like the bot faces
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="256" height="256"><rect width="200" height="200" fill="${BG}"/>`;
  // long hair behind: one soft rounded mass
  s += `<path d="M52 84 C36 104 38 150 54 176 C70 188 130 188 146 176 C162 150 164 104 148 84 Z" fill="${PAPER}" ${ln(T)}/>`;
  s += `<path d="M56 126 C54 146 56 162 62 174 M144 126 C146 146 144 162 138 174" fill="none" ${ln(1.7)}/>`;
  // robe with round shoulders, stars, and a soft white collar
  s += `<path d="M8 210 C8 170 48 152 100 152 C152 152 192 170 192 210 Z" fill="${INK}"/>`;
  s += star(38, 188, 5) + star(162, 182, 6) + star(24, 202, 3.4) + star(178, 200, 3.4) + star(58, 174, 3) + star(146, 172, 3);
  s += `<path d="M76 156 C84 176 92 182 100 184 C108 182 116 176 124 156" fill="${PAPER}" ${ln(T)}/>`;
  // neck
  s += `<path d="M90 130 V156 C94 162 106 162 110 156 V130" fill="${PAPER}" ${ln(T)}/>`;
  // ears and round head
  s += `<circle cx="55" cy="96" r="9" fill="${PAPER}" ${ln(T)}/><circle cx="145" cy="96" r="9" fill="${PAPER}" ${ln(T)}/>`;
  s += `<path d="M100 36 C132 36 148 62 148 92 C148 122 128 142 100 142 C72 142 52 122 52 92 C52 62 68 36 100 36 Z" fill="${PAPER}" ${ln(T)}/>`;
  // swept fringe, with a few curved strands
  s += `<path d="M52 94 C42 48 76 26 104 30 C134 34 160 54 148 94 C146 74 132 62 110 60 C86 58 62 68 52 94 Z" fill="${PAPER}" ${ln(T)}/>`;
  s += `<path d="M72 44 C66 54 62 64 60 74 M90 36 C84 46 80 54 78 62 M116 36 C120 44 124 52 126 60" fill="none" ${ln(1.7)}/>`;
  // nose
  s += `<path d="M100 92 C95 101 94 106 99 108 C103 109 106 107 106 104" fill="none" ${ln(T)}/>`;
  // eyes and brows
  const ex = [78, 122];
  if (mood === "good") {
    for (const x of ex) s += `<path d="M${x - 8} 90 C${x - 5} 80 ${x + 5} 80 ${x + 8} 90" fill="none" ${ln(2.6)}/>`;
    s += `<path d="M66 68 C72 60 84 60 90 66 M110 66 C116 60 128 60 134 68" fill="none" ${ln(3)}/>`;
    s += `<circle cx="63" cy="108" r="8" fill="${BLUSH}"/><circle cx="137" cy="108" r="8" fill="${BLUSH}"/>`;
  } else if (mood === "bad") {
    for (const x of ex) s += `<ellipse class="eye" cx="${x}" cy="90" rx="4.4" ry="5.4" fill="${INK}"/><circle cx="${x + 1.4}" cy="88" r="1.4" fill="${PAPER}"/>`;
    s += `<path d="M66 76 C74 72 82 68 90 65 M110 65 C118 68 126 72 134 76" fill="none" ${ln(3)}/>`;
    s += `<path d="M152 62 C157 70 158 76 152 80 C146 76 147 70 152 62 Z" fill="${TEAR}" ${ln(1.7)}/>`;
  } else {
    for (const x of ex) s += `<ellipse class="eye" cx="${x}" cy="89" rx="4.4" ry="5.4" fill="${INK}"/><circle cx="${x + 1.4}" cy="87" r="1.4" fill="${PAPER}"/>`;
    s += `<path d="M66 72 C73 67 83 67 90 70 M110 62 C117 56 128 57 134 65" fill="none" ${ln(3)}/>`;
  }
  // half-moon glasses: true semicircles, low on the nose
  s += `<g fill="rgba(255,255,255,.5)" ${ln(2.2)}><path d="M63 95 H93 A15 15 0 0 1 63 95 Z"/><path d="M107 95 H137 A15 15 0 0 1 107 95 Z"/></g><path d="M93 96 C97 92 103 92 107 96 M63 96 L52 92 M137 96 L148 92" fill="none" ${ln(2.2)}/>`;
  // soft teardrop beard, mouth, curled moustache
  s += `<path d="M58 108 C50 144 66 176 100 180 C134 176 150 144 142 108 C130 130 116 138 100 138 C84 138 70 130 58 108 Z" fill="${PAPER}" ${ln(T)}/>`;
  s += `<path d="M84 150 C86 162 90 170 95 175 M116 150 C114 162 110 170 105 175" fill="none" ${ln(1.7)}/>`;
  let mouth;
  if (mood === "good") mouth = `<path d="M87 123 C90 136 110 136 113 123 C106 127 94 127 87 123 Z" fill="${INK}" ${ln(2.2)}/>`;
  else if (mood === "bad") mouth = `<path d="M89 129 C93 121 107 121 111 129" fill="none" ${ln(2.6)}/>`;
  else mouth = `<path d="M91 125 C97 128 105 128 111 123" fill="none" ${ln(2.6)}/>`;
  s += mouth;
  s += `<path d="M100 112 C94 103 76 104 68 115 C65 121 73 125 80 121 C88 117 95 117 100 119 C105 117 112 117 120 121 C127 125 135 121 132 115 C124 104 106 103 100 112 Z" fill="${PAPER}" ${ln(T)}/>`;
  return s + "</svg>\n";
}

mkdirSync(OUT, { recursive: true });
for (const mood of ["ask", "good", "bad"]) writeFileSync(join(OUT, `aurelius-${mood}.svg`), aurelius(mood));
console.log("wrote", OUT);
