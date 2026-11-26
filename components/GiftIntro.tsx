"use client";
import { useRef, useState } from "react";
import { party } from "@/config/party";
import { sfx } from "@/lib/sfx";
import { burst } from "@/lib/confetti";
const MSGS = ["Come on! Tap harder!", "That wasn't enough!", "Try again!", "Keep going!", "Come on, you can do it!", "A little more!", "Almost there!", "Don't give up now!"];
export default function GiftIntro({ onOpen }: { onOpen: () => void }) {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const [wob, setWob] = useState(0);
  const lock = useRef(false);
  const tap = () => {
    if (lock.current) return;
    const next = n + 1; setN(next); setWob((w) => w + 1);
    if (next >= party.tapsToOpen) {
      lock.current = true; setDone(true); sfx.win(); burst();
      setTimeout(burst, 350); setTimeout(onOpen, 1500); return;
    }
    sfx.tap(next);
  };
  const pct = (n / party.tapsToOpen) * 100;
  return (
    <div className={`intro ${done ? "gone" : ""}`}>
      <h1 className="big small">YOU&apos;RE INVITED TO THE BIGGEST LITTLE PARTY!</h1>
      <p>{n === 0 ? "Tap here to open your invitation." : done ? "Surprise!" : MSGS[(n - 1) % MSGS.length]}</p>
      <button className="gift-wrap" onPointerDown={(e) => { e.preventDefault(); tap(); }} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), tap())}
        aria-label="Tap the gift box to open your invitation" style={{ ["--p" as string]: `${pct}%` }}>
        <span className="ring" />
        <span key={wob} className={`gift ${done ? "open" : "idle"} ${wob ? "shake" : ""}`}>
          <i className="lid" /><i className="box" /><i className="rib-v" />
        </span>
      </button>
    </div>
  );
}
