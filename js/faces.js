// Character faces: bundled SVG avatars (DiceBear Lorelei, CC0). One file per character name.
export function faceKey(name) {
  const key = String(name || "you").toLowerCase().replace(/^coach\s+/, "");
  return /^[a-z]+$/.test(key) ? key : "you";
}

export function faceImg(name) {
  return `<img class="face" src="assets/avatars/${faceKey(name)}.svg" alt="" draggable="false">`;
}
