// Tiny synthesized sound effects (no files to download). Safe to call when audio is blocked.
let ctx: AudioContext | null = null;
export function beep(freq = 520, dur = 0.09, type: OscillatorType = "sine", vol = 0.08, slide = 0) {
  try {
    ctx ??= new (window.AudioContext || (window as any).webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), ctx.currentTime + dur);
    g.gain.setValueAtTime(vol, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
  } catch {}
}
export const sfx = {
  tap: (n = 0) => beep(300 + n * 25, 0.07, "triangle"),
  pop: () => beep(700, 0.1, "square", 0.07, -500),
  win: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 0.15, "triangle"), i * 90)),
  whoosh: () => beep(900, 0.25, "sine", 0.05, -700),
};
