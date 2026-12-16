// audio.js — WebAudio synth chimes: find, miss, hint, win. No audio files, fully offline.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

export function playFind(combo = 0) {
  const base = 660 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, 0, 0.22, "triangle", 0.2);
  tone(base * 1.5, 0.07, 0.3, "sine", 0.18);
  tone(base * 2, 0.14, 0.34, "sine", 0.1);
}

export function playMiss() {
  tone(196, 0, 0.18, "square", 0.06);
  tone(147, 0.09, 0.24, "square", 0.06);
}

export function playHint() {
  tone(1175, 0, 0.3, "sine", 0.12);
  tone(1568, 0.12, 0.4, "sine", 0.12);
}

export function playClick() { tone(880, 0, 0.07, "triangle", 0.08); }

export function playWin() {
  [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) =>
    tone(f, i * 0.13, 0.42, "triangle", 0.17));
}
