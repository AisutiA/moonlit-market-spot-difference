// Tiny original WebAudio chimes: no audio files, everything synthesized.
let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function playFound(combo = 1) {
  const base = 660 + Math.min(combo - 1, 6) * 60;
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.335, 0.07, 0.26, 'sine', 0.16);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
}

export function playWrong() {
  tone(196, 0, 0.2, 'triangle', 0.14);
  tone(165, 0.09, 0.26, 'triangle', 0.12);
}

export function playHint() {
  tone(880, 0, 0.3, 'sine', 0.08);
  tone(1175, 0.12, 0.36, 'sine', 0.07);
}

export function playWin() {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.15));
}

export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle', 0.13));
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
