"use client";
import { useEffect, useRef, useState } from "react";
import { party } from "@/config/party";
import { phaseAt } from "@/lib/time";
import { trackVisit } from "@/lib/track";
import Decor from "@/components/Decor";
import GiftIntro from "@/components/GiftIntro";
import ScratchReveal from "@/components/ScratchReveal";
import CountdownReveal from "@/components/CountdownReveal";
import RSVPEnvelopeGame from "@/components/RSVPEnvelopeGame";
import PartyExpired from "@/components/PartyExpired";
import GamesDeck from "@/components/GamesDeck";
import MemorySlider3D from "@/components/MemorySlider3D";
import TicketJigsaw from "@/components/TicketJigsaw";
import PartySchedule from "@/components/PartySchedule";

export default function Page() {
  const [state, setState] = useState<"boot" | "intro" | "open" | "expired">("boot");
  const audio = useRef<HTMLAudioElement | null>(null);
  const [music, setMusic] = useState(true);

  // Expiry check uses a fixed +04:00 instant, so it ignores the visitor's timezone.
  useEffect(() => {
    trackVisit();
    const check = () => { if (phaseAt(Date.now()) === "over") setState("expired"); };
    check(); setState((s) => (phaseAt(Date.now()) === "over" ? "expired" : "intro"));
    const id = setInterval(check, 15000); return () => clearInterval(id);
  }, []);

  const opened = () => {
    setState("open");
    // Audio is created only now, after a user gesture: nothing downloads before the gift opens.
    audio.current ??= Object.assign(new Audio(party.assets.song), { loop: true, volume: 0.5 });
    audio.current.play().catch(() => setMusic(false));
  };
  const toggle = () => { const a = audio.current; if (!a) return; if (a.paused) { a.play().then(() => setMusic(true)).catch(() => {}); } else { a.pause(); setMusic(false); } };

  if (state === "boot") return null;
  if (state === "expired") return <PartyExpired />;
  return (
    <>
      <Decor />
      {state === "intro" && <GiftIntro onOpen={opened} />}
      {state === "open" && (
        <main className="enter">
          <button className="music" onClick={toggle} aria-label={music ? "Pause music" : "Play music"}>{music ? "🔊" : "🔇"}</button>
          <section className="sec hero">
            <h1 className="big">MONIT IS<br />TURNING FIVE!</h1>
            <img src={party.assets.monit} alt="Monit" className="monit" width={280} height={320} />
            <p>Get ready for a day filled with games, laughter, surprises and lots of fun!</p>
            <button className="btn" onClick={() => document.getElementById("meet")?.scrollIntoView({ behavior: "smooth" })}>Let&apos;s go have a look at the party!</button>
          </section>
          <div id="meet">
          <ScratchReveal />
          </div>
          {/* <GamesDeck /> */}
          <CountdownReveal />
          <MemorySlider3D />
          <TicketJigsaw />
          <PartySchedule />
          <RSVPEnvelopeGame />
          <footer className="sec foot">
            <h2>THE FUN IS BETTER WHEN YOU ARE THERE!</h2>
            <small>{party.name} · {party.group} · {party.year}</small>
            <small className="credit">Made with <span style={{ color: "#e11d48" }}>❤️</span> by {party.creator}</small>
          </footer>
        </main>
      )}
    </>
  );
}
