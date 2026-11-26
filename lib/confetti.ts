// Lightweight DOM confetti: CSS-animated, auto-removed. No dependency.
const COLORS = ["#FF6B6B", "#FFD23F", "#4CC9F0", "#7B2FF7", "#5ED6A5", "#FF9F1C"];
export function confetti(x: number, y: number, n = 40) {
  if (typeof document === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < n; i++) {
    const d = document.createElement("i"); d.className = "cf";
    const a = Math.random() * Math.PI * 2, r = 80 + Math.random() * 180;
    d.style.cssText = `left:${x}px;top:${y}px;background:${COLORS[i % 6]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r - 120}px;--rot:${Math.random() * 720}deg`;
    document.body.appendChild(d); setTimeout(() => d.remove(), 1400);
  }
}
export const burst = () => { confetti(innerWidth * 0.2, innerHeight * 0.6, 35); confetti(innerWidth * 0.8, innerHeight * 0.6, 35); };
