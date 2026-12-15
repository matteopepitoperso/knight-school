// Character faces: bundled SVG avatars (DiceBear Lorelei, CC0). One file per character name.
import { getState } from "./store.js";

export function faceKey(name) {
  const key = String(name || "you").toLowerCase().replace(/^coach\s+/, "");
  return /^[a-z]+$/.test(key) ? key : "you";
}

export function faceImg(name) {
  return `<img class="face" src="assets/avatars/${faceKey(name)}.svg" alt="" draggable="false">`;
}

// Faces you can pick for yourself.
export const PRESET_FACES = ["you", "bella", "kai", "mira", "otto", "pax", "sol", "vera", "zeta", "ada"];

// Your own picture: a preset face or a photo you chose (stored small, as a data URL).
export function myFaceImg() {
  const avatar = getState().profile.avatar;
  if (avatar && avatar.photo) return `<img class="face" src="${avatar.photo}" alt="" draggable="false">`;
  return faceImg(avatar && avatar.face ? avatar.face : "you");
}
