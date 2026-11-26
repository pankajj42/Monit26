"use client";
import { useEffect, useRef, useState } from "react";
import { START, phaseAt } from "@/lib/time";
import { sfx } from "@/lib/sfx";
import { burst } from "@/lib/confetti";
export default function CountdownReveal() {
  const [open, setOpen] = useState(false);
  const [pull, setPull] = useState(0);
  const [now, setNow] = useState(Date.now());
  const y0 = useRef<number | null>(null);
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const move = (e: React.PointerEvent) => {
    if (y0.current === null) return;
    const d = Math.max(0, Math.min(140, e.clientY - y0.current)); setPull(d);
    if (d > 110) { y0.current = null; setOpen(true); sfx.whoosh(); burst(); }
  };
  const phase = phaseAt(now);
  const left = Math.max(0, START - now);
  const parts: [string, number][] = [["Days", Math.floor(left / 864e5)], ["Hours", Math.floor(left / 36e5) % 24], ["Minutes", Math.floor(left / 6e4) % 60], ["Seconds", Math.floor(left / 1e3) % 60]];
  return (
    <section className="sec">
      <h2>TIME UNTIL THE FUN BEGINS!</h2>
      <div className={`curtain ${open ? "open" : ""}`}>
        <div className="panel l" /><div className="panel r" />
        <div className="clock">
          {phase === "before" ? (<><div className="cd">{parts.map(([l, v]) => <div key={l}><b>{String(v).padStart(2, "0")}</b><span>{l}</span></div>)}</div>
            <p>Every second brings us closer to the fun!</p></>) :
            (<><h3>THE FUN HAS ALREADY BEGUN!</h3><p>Don&apos;t miss out! Monit&apos;s birthday party is happening right now!</p></>)}
        </div>
        {!open && <div className="ribbon" style={{ transform: `translateY(${pull}px)` }}
          onPointerDown={(e) => { y0.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={move}
          onPointerUp={() => { y0.current = null; setPull(0); }} role="button" aria-label="Pull the ribbon" tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && (setOpen(true), burst())}>🎀</div>}
      </div>
      <div>
      {!open && <p>Pull down the ribbon to reveal the party countdown!</p>}
      
      {open && (
        <div className="scroll-hint">
          <span>Continue scrolling for more fun</span>
          <span className="scroll-arrow">↓</span>
        </div>
      )}
      </div>
    </section>
  );
}
