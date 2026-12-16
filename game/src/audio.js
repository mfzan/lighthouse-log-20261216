// Tiny WebAudio sound kit: gull cries, harbour bells, pencil scratches.
// Everything is synthesised — the game ships no audio files.
let ctx = null, muted = false;
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', gain = 0.12, slideTo = null, delay = 0) {
  if (muted) return;
  try {
    const a = ac(), t0 = a.currentTime + delay;
    const o = a.createOscillator(), gn = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gn.gain.setValueAtTime(0, t0);
    gn.gain.linearRampToValueAtTime(gain, t0 + 0.015);
    gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(gn).connect(a.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  } catch { /* audio is decoration */ }
}
export const sfx = {
  found(streak = 1) { tone(660 + streak * 40, 0.16, 'sine', 0.14); tone(990 + streak * 40, 0.24, 'sine', 0.12, null, 0.09); },
  miss() { tone(180, 0.22, 'triangle', 0.12, 120); },
  hint() { tone(1180, 0.3, 'sine', 0.08, 1560); },
  page() { tone(420, 0.09, 'triangle', 0.06, 640); },
  bell() { tone(880, 0.7, 'sine', 0.14); tone(1320, 0.5, 'sine', 0.06); tone(880, 0.7, 'sine', 0.12, null, 0.35); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.42, 'sine', 0.13, null, i * 0.14)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, 0.4, 'triangle', 0.12, null, i * 0.18)); },
  gull() { tone(1450, 0.28, 'sawtooth', 0.025, 900); },
  toggleMute() { muted = !muted; return muted; },
  get muted() { return muted; },
};
