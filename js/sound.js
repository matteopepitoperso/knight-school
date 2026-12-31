// Sound, synthesised with the Web Audio API: no audio files, no licences, nothing to download.
// Effects: moves, captures, check, win, loss, draw, puzzle solved or missed, streak.
// Music: a soft generative ambient loop (slow chords and sparse bell notes), off until the player allows it.

let ctx = null;
let master = null;
let sfxOn = true;
let musicOn = true;
let musicTimer = null;
let musicGain = null;
let noiseBuffer = null;

const SFX_LEVEL = 0.9;
const MUSIC_LEVEL = 0.07;

function ensure() {
  if (ctx) return ctx;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx = new Ctor();
  } catch {
    return null;
  }
  master = ctx.createGain();
  master.gain.value = SFX_LEVEL;
  master.connect(ctx.destination);
  noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.25), ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  return ctx;
}

/** Browsers only start audio after a tap. Call this from the first user gesture. */
export function unlockAudio() {
  // On iOS the web view's audio can be "interrupted" (a call, Siri, another app) as well as "suspended": resume both.
  try {
    if (navigator.audioSession) navigator.audioSession.type = "playback"; // sound even with the ringer switch on silent
  } catch {
    /* not supported */
  }
  const audio = ensure();
  if (!audio) return;
  if (audio.state !== "running") {
    const done = audio.resume();
    if (done && done.catch) done.catch(() => {});
    // A one-sample silent buffer started inside the gesture wakes iOS audio up.
    try {
      const src = audio.createBufferSource();
      src.buffer = audio.createBuffer(1, 1, 22050);
      src.connect(audio.destination);
      src.start(0);
    } catch {
      /* ignore */
    }
  }
  if (!audio.onstatechange) audio.onstatechange = () => { if (document.visibilityState === "visible" && audio.state !== "running") audio.resume().catch(() => {}); };
  if (musicOn) startMusic();
}

/** "running", "suspended", "interrupted" or "none": for the Settings test button. */
export const audioState = () => (ctx ? ctx.state : "none");

/** True once the browser lets us make noise (the first tap or touch can still leave it suspended on iOS). */
export const audioReady = () => !!ctx && ctx.state === "running";

const now = () => ctx.currentTime;

function tone({ freq, type = "sine", start = 0, length = 0.3, gain = 0.3, attack = 0.005, slideTo = null, bus = null }) {
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t = now() + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + length);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + attack);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(bus || master);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

function click({ freq = 1200, q = 1.4, length = 0.05, gain = 0.5, start = 0 }) {
  const src = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const amp = ctx.createGain();
  const t = now() + start;
  src.buffer = noiseBuffer;
  filter.type = "bandpass";
  filter.frequency.value = freq;
  filter.Q.value = q;
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  src.connect(filter).connect(amp).connect(master);
  src.start(t);
  src.stop(t + length + 0.02);
}

function play(fn) {
  if (!sfxOn) return;
  const audio = ensure();
  if (!audio) return;
  if (audio.state === "suspended") audio.resume();
  try {
    fn();
  } catch {
    /* sound must never break the game */
  }
}

export const sound = {
  // A wooden piece set down: a short knock plus a low thud.
  move() {
    play(() => {
      click({ freq: 1500, q: 1.2, length: 0.045, gain: 0.55 });
      tone({ freq: 190, slideTo: 120, length: 0.07, gain: 0.35 });
    });
  },
  // A capture is heavier and has two knocks.
  capture() {
    play(() => {
      click({ freq: 900, q: 0.9, length: 0.07, gain: 0.75 });
      click({ freq: 1800, q: 1.4, length: 0.04, gain: 0.4, start: 0.045 });
      tone({ freq: 150, slideTo: 80, length: 0.12, gain: 0.5 });
    });
  },
  castle() {
    play(() => {
      click({ freq: 1500, length: 0.045, gain: 0.5 });
      tone({ freq: 190, slideTo: 120, length: 0.07, gain: 0.3 });
      click({ freq: 1300, length: 0.045, gain: 0.5, start: 0.11 });
      tone({ freq: 200, slideTo: 130, length: 0.07, gain: 0.3, start: 0.11 });
    });
  },
  check() {
    play(() => {
      click({ freq: 1500, length: 0.045, gain: 0.5 });
      tone({ freq: 988, length: 0.22, gain: 0.18, start: 0.06, type: "triangle" });
      tone({ freq: 1319, length: 0.28, gain: 0.14, start: 0.12, type: "triangle" });
    });
  },
  promote() {
    play(() => {
      [523, 659, 784, 1047].forEach((freq, i) => tone({ freq, length: 0.22, gain: 0.2, start: i * 0.07, type: "triangle" }));
    });
  },
  // A short bright bell: the puzzle is solved.
  correct() {
    play(() => {
      tone({ freq: 1319, length: 0.5, gain: 0.22 });
      tone({ freq: 2637, length: 0.3, gain: 0.08, start: 0.01 });
      tone({ freq: 1760, length: 0.5, gain: 0.16, start: 0.09 });
    });
  },
  // A soft low buzz: not that move.
  wrong() {
    play(() => {
      tone({ freq: 160, slideTo: 110, length: 0.22, gain: 0.22, type: "sawtooth" });
    });
  },
  win() {
    play(() => {
      [523, 659, 784, 1047, 1319].forEach((freq, i) => {
        tone({ freq, length: 0.45, gain: 0.22, start: i * 0.1, type: "triangle" });
        tone({ freq: freq * 2, length: 0.3, gain: 0.05, start: i * 0.1 + 0.02 });
      });
      tone({ freq: 1568, length: 0.9, gain: 0.16, start: 0.55, type: "triangle" });
    });
  },
  loss() {
    play(() => {
      [440, 392, 330, 262].forEach((freq, i) => tone({ freq, length: 0.5, gain: 0.2, start: i * 0.16, type: "sine" }));
    });
  },
  draw() {
    play(() => {
      tone({ freq: 392, length: 0.4, gain: 0.2, type: "triangle" });
      tone({ freq: 392, length: 0.5, gain: 0.18, start: 0.22, type: "triangle" });
    });
  },
  // The daily streak goes up: a rising fanfare.
  streak() {
    play(() => {
      [392, 523, 659, 784, 1047, 1319].forEach((freq, i) => {
        tone({ freq, length: 0.5, gain: 0.2, start: i * 0.085, type: "triangle" });
      });
      tone({ freq: 2093, length: 0.8, gain: 0.08, start: 0.5 });
    });
  },
  tap() {
    play(() => click({ freq: 2200, q: 2, length: 0.02, gain: 0.18 }));
  },
};

/** The sound for a chess.js move object (or the one just played). */
// Haptics, like a magnetic board: a soft tick on pick-up, a tick over each square you can go to, a crisp click when the piece
// lands, a clack for a capture, two clicks for castling, a sharp one for check. A Profile switch turns them off.
let hapticsOn = true;
export function setHaptics(on) {
  hapticsOn = !!on;
}
export function haptic(kind) {
  if (!hapticsOn) return;
  try {
    window.webkit?.messageHandlers?.haptic?.postMessage(kind);
  } catch {
    /* no haptics in a browser */
  }
}

export function moveSound(move, givesCheck) {
  if (!move) return;
  if (move.promotion) {
    sound.promote();
    haptic("success");
  } else if (move.san && move.san.startsWith("O-O")) {
    sound.castle();
    haptic("rigid");
    setTimeout(() => haptic("rigid"), 110); // the king, then the rook
  } else if (move.captured) {
    sound.capture();
    haptic("heavy"); // a clack
  } else {
    sound.move();
    haptic("rigid"); // a crisp click as the piece lands
  }
  if (givesCheck) {
    setTimeout(() => {
      sound.check();
      haptic("rigid");
    }, 90);
  }
}

/* ---------- music ---------- */

// Four slow chords (Cmaj7, Am7, Fmaj7, G6) in a soft pad, with a sparse pentatonic bell on top.
const CHORDS = [
  [130.81, 196.0, 246.94, 329.63],
  [110.0, 164.81, 196.0, 261.63],
  [87.31, 130.81, 164.81, 220.0],
  [98.0, 146.83, 196.0, 246.94],
];
const BELLS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
let chordIndex = 0;

function pad(freqs, length) {
  const t = now();
  for (const freq of freqs) {
    for (const detune of [-5, 5]) {
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = "triangle";
      osc.frequency.value = freq;
      osc.detune.value = detune;
      filter.type = "lowpass";
      filter.frequency.value = 900;
      amp.gain.setValueAtTime(0.0001, t);
      amp.gain.linearRampToValueAtTime(0.16, t + length * 0.4);
      amp.gain.linearRampToValueAtTime(0.0001, t + length);
      osc.connect(filter).connect(amp).connect(musicGain);
      osc.start(t);
      osc.stop(t + length + 0.1);
    }
  }
}

function bell(freq, start) {
  const t = now() + start;
  for (const [mult, gain, decay] of [[1, 0.5, 2.4], [2.01, 0.12, 1.2]]) {
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq * mult;
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(gain, t + 0.01);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    osc.connect(amp).connect(musicGain);
    osc.start(t);
    osc.stop(t + decay + 0.1);
  }
}

function startMusic() {
  if (musicTimer || !musicOn) return;
  const audio = ensure();
  if (!audio) return;
  if (!musicGain) {
    musicGain = audio.createGain();
    musicGain.gain.value = MUSIC_LEVEL;
    const echo = audio.createDelay(1.5);
    const feedback = audio.createGain();
    echo.delayTime.value = 0.62;
    feedback.gain.value = 0.35;
    musicGain.connect(master);
    musicGain.connect(echo);
    echo.connect(feedback).connect(echo);
    echo.connect(master);
  }
  const bar = 6;
  const step = () => {
    if (!musicOn || document.hidden) return;
    pad(CHORDS[chordIndex % CHORDS.length], bar + 1);
    const count = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i += 1) {
      bell(BELLS[Math.floor(Math.random() * BELLS.length)], 0.6 + Math.random() * (bar - 1.2));
    }
    chordIndex += 1;
  };
  step();
  musicTimer = setInterval(step, bar * 1000);
}

function stopMusic() {
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = null;
}

export function setSfx(on) {
  sfxOn = !!on;
}

export function setMusic(on) {
  musicOn = !!on;
  if (!musicOn) stopMusic();
  else if (ctx && ctx.state === "running") startMusic();
}

// Quiet while the app is in the background.
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopMusic();
    if (ctx && ctx.state === "running") ctx.suspend();
  } else if (ctx) {
    ctx.resume().then(() => {
      if (musicOn) startMusic();
    });
  }
});
