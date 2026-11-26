"use client";
import { useState } from "react";
import { games } from "@/config/content";
import { sfx } from "@/lib/sfx";
export default function GamesDeck() {
  const [a, setA] = useState(0); const n = games.length;
  const next = () => { setA((a + 1) % n); sfx.tap(a); };
  return (
    <section className="sec">
      <h2>WE HAVE SOME EPIC GAMES PLANNED FOR YOU!</h2>
      <p>Get ready to laugh, play, compete and have an amazing time!</p>
      <div className="deck">{games.map((g, i) => {
        const p = (i - a + n) % n;
        return (
          <button key={g.title} className="gcard" onClick={p === 0 ? next : () => setA(i)} aria-label={p === 0 ? `${g.title}. Tap for next game` : `Show ${g.title}`}
            style={{ background: g.color, zIndex: 10 - p, transform: `translateY(${p * -20}px) translateZ(${-p * 50}px) scale(${1 - p * 0.06}) rotate(${p ? (p % 2 ? 3 : -3) : 0}deg)`, opacity: p > 2 ? 0 : 1 }}>
            <span className="gi">{g.icon}</span><h3>{g.title}</h3><span className="gt">{g.text}</span>
          </button>);
      })}</div>
      <small>Tap the card for the next game</small>
    </section>
  );
}
