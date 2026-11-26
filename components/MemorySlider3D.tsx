"use client";
import { useEffect, useRef, useState } from "react";
import { memories } from "@/config/memories";
import { useInView } from "@/lib/useInView";
export default function MemorySlider3D() {
  const [i, setI] = useState(0); const [drag, setDrag] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>();
  const x0 = useRef(0); const n = memories.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const IMAGE_MS = 2500;   // how long a photo stays
const VIDEO_MS = 24000;   // how long a video plays before moving on (even if it's longer)

useEffect(() => {
  if (!inView || drag || n < 2) return;
  const ms = memories[i].type === "video" ? VIDEO_MS : IMAGE_MS;
  const id = setTimeout(() => go(1), ms);   // one timer per slide, restarted whenever the slide changes
  return () => clearTimeout(id);
}, [inView, drag, n, i]);
return (
    <section className="sec">
      <h2>FIVE YEARS OF MONIT MAGIC!</h2>
      <p>Feels like just yesterday... A little trip down memory lane.</p>
      <div ref={ref} className="s3d" tabIndex={0} aria-roledescription="carousel" onKeyDown={(e) => (e.key === "ArrowRight" ? go(1) : e.key === "ArrowLeft" ? go(-1) : null)}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); x0.current = e.clientX; setDrag(true); }}
        onPointerUp={(e) => { const dx = e.clientX - x0.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); setDrag(false); }} onPointerCancel={() => setDrag(false)}>
        <div className="track">{memories.map((m, k) => {
          let d = k - i; if (d > n / 2) d -= n; if (d < -n / 2) d += n; const a = Math.abs(d); if (a > 2) return null;
          return (
            <div key={k} className="slide" style={{ transform: `translateX(${d * 58}%) translateZ(${-a * 130}px) rotateY(${-d * 38}deg) scale(${1 - a * 0.08})`, opacity: a > 1 ? 0 : 1, zIndex: 10 - a }}>
              {m.type === "video" && a === 0 && inView
                ? <video src={m.src} poster={m.poster} autoPlay muted loop playsInline preload="none" />
                : <img src={m.type === "video" ? m.poster : m.src} alt={m.alt ?? ""} loading="lazy" width={800} height={1000} draggable={false} />}
            </div>);
        })}</div>
      </div>
      <div className="nav"><button onClick={() => go(-1)} aria-label="Previous memory">‹</button><button onClick={() => go(1)} aria-label="Next memory">›</button></div>
      <div className="scroll-hint">
          <span>Keep scrolling once you are done admiring him</span>
          <span className="scroll-arrow">↓</span>
        </div>
    </section>
  );
}
