// Tiny WebAudio chimes, synthesized on the fly — no audio files, no network.
let ctx = null;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.14) {
  const a = ac(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  const start = a.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(freq, start);
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(gain, start + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(g).connect(a.destination);
  o.start(start); o.stop(start + dur + 0.05);
}
export const sfx = {
  found(combo = 0) { const base = 660 + Math.min(combo, 6) * 60; tone(base, 0, 0.22); tone(base * 1.5, 0.07, 0.3); },
  miss() { tone(160, 0, 0.2, 'triangle', 0.12); tone(118, 0.05, 0.24, 'triangle', 0.1); },
  hint() { tone(880, 0, 0.16); tone(1174, 0.1, 0.22); },
  tick() { tone(1046, 0, 0.07, 'square', 0.035); },
  clear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34)); },
  over() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.36, 'triangle')); },
  click() { tone(520, 0, 0.08, 'triangle', 0.07); },
};
