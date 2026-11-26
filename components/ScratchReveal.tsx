"use client";
import { useEffect, useRef, useState } from "react";
import { party } from "@/config/party";
import { sfx } from "@/lib/sfx";
import { burst } from "@/lib/confetti";
export default function ScratchReveal() {
  const cv = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const c = cv.current!, g = c.getContext("2d")!;
    const w = c.offsetWidth, h = c.offsetHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = w * dpr; c.height = h * dpr; g.scale(dpr, dpr);
    const grad = g.createLinearGradient(0, 0, w, h);
    ["#FF6B6B", "#FFD23F", "#4CC9F0", "#7B2FF7"].forEach((col, i) => grad.addColorStop(i / 3, col));
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,255,255,.9)"; g.font = "800 22px var(--f-display), sans-serif"; g.textAlign = "center";
    g.fillText("SCRATCH HERE ✨", w / 2, h / 2 + 8);
    let down = false, moves = 0, finished = false;
    const scratch = (e: PointerEvent) => {
      if (!down || finished) return;
      const r = c.getBoundingClientRect();
      g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(e.clientX - r.left, e.clientY - r.top, 24, 0, 7); g.fill();
      if (++moves % 12) return;
      const d = g.getImageData(0, 0, c.width, c.height).data; let t = 0, k = 0;
      for (let i = 3; i < d.length; i += 64) { k++; if (d[i] === 0) t++; }
      if (t / k > 0.5) { finished = true; setDone(true); sfx.win(); burst(); }
    };
    const dn = (e: PointerEvent) => { down = true; c.setPointerCapture(e.pointerId); scratch(e); };
    const up = () => (down = false);
    c.addEventListener("pointerdown", dn); c.addEventListener("pointermove", scratch); c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    return () => { c.removeEventListener("pointerdown", dn); c.removeEventListener("pointermove", scratch); c.removeEventListener("pointerup", up); };
  }, []);
  return (
    <section className="sec">

                  <img src={party.assets.monitCaricature} alt="" className="monit wave" loading="lazy" width={200} height={230} />
                  <h2>Hi! I&apos;m {party.name}, and I&apos;m turning FIVE!</h2>
      <h2>{done ? "Yay! You found the date!" : "Can you scratch to discover when my birthday party is?"}</h2>
      <div className="scratch">
        <div className="date">{party.dateLabel}</div>
        <canvas ref={cv} className={done ? "fade" : ""} aria-label="Scratch card" />
      </div>
      {done && (
        <div className="scroll-hint">
          <span>Scroll down to see what's in store for the party!</span>
          <span className="scroll-arrow">↓</span>
        </div>
      )}
    </section>
  );
}
