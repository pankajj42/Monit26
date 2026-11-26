"use client";
import { useRef, useState } from "react";
import { sfx } from "@/lib/sfx";
import { burst } from "@/lib/confetti";
const TAUNTS = ["Nooo! Please come!", "Monit is really expecting you!", "You're his best friend!", "I've saved you a piece of cake!", "We'll have so much fun!", "Come on, please don't miss it!", "Monit is going to miss you!", "There are games waiting for you!", "Just think about the cake!"];
const DODGES = 8;
type Step = "write" | "folding" | "drag" | "saving" | "done";
export default function RSVPEnvelopeGame() {
  const [name, setName] = useState(""); const [msg, setMsg] = useState("");
  const [step, setStep] = useState<Step>("write");
  const [fold, setFold] = useState(0);
  const [reply, setReply] = useState<"YES" | "NO" | null>(null);
  const [err, setErr] = useState("");
  const [hp, setHp] = useState(""); // honeypot
  const [dodges, setDodges] = useState(0);
  const [taunt, setTaunt] = useState("");
  const [no, setNo] = useState({ x: 0, y: 0, s: 1, r: 0 });
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [over, setOver] = useState<"YES" | "NO" | null>(null);
  const area = useRef<HTMLDivElement>(null), yesEl = useRef<HTMLDivElement>(null), noEl = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const dodging = useRef(false);

  const fire = () => {
    if (!name.trim() || !msg.trim()) { setErr("Please write your name and a message first."); return; }
    setErr(""); setStep("folding"); sfx.whoosh();
    [1, 2, 3, 4].forEach((n) => setTimeout(() => { setFold(n); sfx.tap(n); }, n * 650));
    setTimeout(() => setStep("drag"), 4 * 650 + 700);
  };
  const hit = (el: HTMLElement | null, x: number, y: number) => { if (!el) return false; const r = el.getBoundingClientRect(); return x > r.left && x < r.right && y > r.top && y < r.bottom; };
  const dodge = () => {
    if (dodging.current) return; dodging.current = true;
    const a = area.current!.getBoundingClientRect(), n = dodges + 1; setDodges(n);
    setTaunt(TAUNTS[(n - 1) % TAUNTS.length]); sfx.tap(n + 6);
    const mx = a.width / 2 - 90, my = a.height / 2 - 70;
    const spots = [[-mx, -my], [mx, my], [mx, -my], [-mx, my], [0, my], [0, -my], [mx, 0], [-mx, 0]];
    const p = spots[Math.floor(Math.random() * spots.length)];
    setNo({ x: p[0] * (0.6 + Math.random() * 0.4), y: p[1] * (0.6 + Math.random() * 0.4), s: n >= 5 ? (n % 2 ? 0.35 : 1.15) : 1, r: n >= 6 ? 360 * n : (Math.random() - 0.5) * 40 });
    setTimeout(() => (dodging.current = false), 450);
    if (n === DODGES) setTimeout(() => { setNo({ x: 0, y: 0, s: 1, r: 0 }); setTaunt("Okay okay… I'll stay still now."); }, 900);
  };
  const down = (e: React.PointerEvent) => { e.currentTarget.setPointerCapture(e.pointerId); start.current = { x: e.clientX, y: e.clientY }; setDrag({ x: 0, y: 0 }); };
  const move = (e: React.PointerEvent) => {
    if (!start.current) return;
    setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
    setOver(hit(yesEl.current, e.clientX, e.clientY) ? "YES" : hit(noEl.current, e.clientX, e.clientY) ? "NO" : null);
    if (dodges < DODGES && noEl.current) {
      const r = noEl.current.getBoundingClientRect();
      if (Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < 110) dodge();
    }
  };
  const up = (e: React.PointerEvent) => {
    start.current = null; setDrag(null); setOver(null);
    if (hit(yesEl.current, e.clientX, e.clientY)) send("YES");
    else if (dodges >= DODGES && hit(noEl.current, e.clientX, e.clientY)) send("NO");
  };
  const send = async (r: "YES" | "NO") => {
    setReply(r); setStep("saving"); setErr("");
    try {
      const res = await fetch("/api/rsvp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, message: msg, response: r, website: hp }) });
      if (!res.ok) throw new Error();
      setStep("done"); sfx.win(); if (r === "YES") { burst(); setTimeout(burst, 400); }
    } catch { setErr("We couldn't save your reply. Please try again."); setStep("drag"); setReply(null); }
  };
  const showBoxes = step === "drag" || step === "saving";
  return (
    <section className="sec rsvp" ref={area}>
      <h2>WILL YOU JOIN THE PARTY?</h2><p>Monit is waiting to hear from you!</p>
      {taunt && step === "drag" && <div className="taunt" key={taunt}>{taunt}</div>}
      {(step === "write" || step === "folding") && (
        <div className={`paper f${fold}`}>
          <label>My name is:<input value={name} disabled={step !== "write"} onChange={(e) => setName(e.target.value)} maxLength={60} /></label>
          <label>Write a message for Monit:<textarea value={msg} disabled={step !== "write"} onChange={(e) => setMsg(e.target.value)} maxLength={500} rows={4} /></label>
          <input className="hp" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} aria-hidden />
          {err && <p className="err" role="alert">{err}</p>}
          {step === "write" && <button className="btn" onClick={fire}>FOLD MY NOTE INTO AN ENVELOPE</button>}
          <i className="flap t" /><i className="flap l" /><i className="flap r" /><i className="flap b" />
          <div className="scroll-hint">
          <span>Fill in to have more fun</span>
        </div>
        </div>
      )}
      {showBoxes && (
        <div className="stage">
          {err && <p className="err" role="alert">{err}</p>}
          <div ref={yesEl} className={`drop yes ${over === "YES" ? "hot" : ""} ${dodges > 0 && dodges < DODGES + 1 ? "pulse" : ""}`}>YES — I&apos;LL BE THERE!</div>
          <div ref={noEl} className={`drop no ${over === "NO" ? "hot" : ""}`} style={{ transform: `translate(${no.x}px,${no.y}px) scale(${no.s}) rotate(${no.r}deg)` }}>NO — I CAN&apos;T MAKE IT.</div>
          <div className="env" style={{ transform: drag ? `translate(${drag.x}px,${drag.y}px) scale(1.08)` : undefined, touchAction: "none" }}
            onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="button" aria-label="Drag the envelope into YES or NO">
            ✉️<b>{name}</b><span className="seal">🔴</span>
          </div>
          <p>Drag the envelope into a box!</p>
        </div>
      )}
      {step === "done" && reply && (
        <div className="result">
          <h3>{reply === "YES" ? "HOORAY! WE CAN'T WAIT TO SEE YOU!" : "OH NO! WE'LL MISS YOU!"}</h3>
          <p>{reply === "YES" ? "Monit is already excited to celebrate with you!" : "Monit was really hoping to see you. Maybe next time!"}</p>
          <p><b>{name}</b>: “{msg}”</p>
          {/* <button className="btn alt" onClick={() => { setStep("drag"); setReply(null); }}>Change my choice</button> */}
        </div>
      )}
    </section>
  );
}
