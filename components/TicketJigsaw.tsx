"use client";
import { useState } from "react";
import { party } from "@/config/party";
import { sfx } from "@/lib/sfx";
import { burst } from "@/lib/confetti";
import GoogleMapEmbed from "./GoogleMapEmbed";
const T = { textAnchor: "middle" as const, fontFamily: "var(--f-display), sans-serif", fontWeight: 800 };
// One 400x400 artwork; each puzzle piece shows one 200x200 quadrant of it.
function Art() {
  const v = party.venue.split(", ");
  return (<>
    <rect width="400" height="400" fill="#FFF8EC" /><rect x="0" y="0" width="400" height="14" fill="#FF6B6B" /><rect y="386" width="400" height="14" fill="#4CC9F0" />
    <rect x="198" y="0" width="4" height="400" fill="#FFD23F" opacity=".5" /><rect y="198" width="400" height="4" fill="#FFD23F" opacity=".5" />
    <text x="100" y="105" fontSize="46" fill="#7B2FF7" {...T}>MONIT</text><text x="100" y="145" fontSize="26" fill="#2B1B4D" {...T}>JANGID&apos;S</text>
    <text x="300" y="115" fontSize="78" fill="#FF6B6B" {...T}>{party.age}TH</text><text x="300" y="150" fontSize="15" fill="#2B1B4D" {...T}>BIRTHDAY PARTY</text>
    <text x="100" y="255" fontSize="34" fill="#7B2FF7" {...T}>28 NOV</text><text x="100" y="290" fontSize="26" fill="#2B1B4D" {...T}>{party.year}</text>
    <text x="100" y="340" fontSize="19" fill="#FF6B6B" {...T}>5 PM – 8 PM</text><text x="100" y="362" fontSize="14" fill="#2B1B4D" {...T}>Oman time</text>
    {v.map((l, k) => <text key={k} x="300" y={250 + k * 24} fontSize="17" fill="#2B1B4D" {...T}>{l}</text>)}
    <text x="300" y="350" fontSize="20" fill="#FF6B6B" {...T}>ADMIT ONE 🎟️</text>
  </>);
}
const START = [90, 270, 180, 90]; // never 0: pieces begin wrongly rotated
const Q = [[0, 0], [200, 0], [0, 200], [200, 200]];
export default function TicketJigsaw() {
  const [rot, setRot] = useState(START); const [solved, setSolved] = useState(false);
  const ok = (k: number) => rot[k] % 360 === 0;
  const turn = (k: number) => {
    if (solved) return;
    const r = rot.map((v, j) => (j === k ? v + 90 : v)); setRot(r); sfx.tap(k);
    if (r[k] % 360 === 0) sfx.win();
    if (r.every((v) => v % 360 === 0)) setTimeout(() => { setSolved(true); burst(); sfx.win(); }, 500);
  };
  return (
    <section className="sec">
      <h2>YOUR OFFICIAL ADMISSION TICKET!</h2>
      <p>{solved ? "Your ticket is ready!" : "Four pieces. One ticket. Can you put everything together?"}</p>
      {!solved && <p><b>Tap each puzzle piece to rotate it into the correct position!</b></p>}
      <div className={`puzzle ${solved ? "solved" : ""}`}>{Q.map(([x, y], k) => (
        <button key={k} className={`piece ${ok(k) ? "ok" : "bad"}`} onClick={() => turn(k)} aria-label={`Puzzle piece ${k + 1}, ${ok(k) ? "correct" : "needs rotating"}`}>
          <svg viewBox={`${x} ${y} 200 200`} style={{ transform: `rotate(${rot[k]}deg)` }}><Art /></svg>
        </button>))}</div>
      {solved && <div className="tdetails"><h3>MONIT JANGID&apos;S 5TH BIRTHDAY PARTY</h3>
        <p>📅 {party.dateLabel}<br />🕔 {party.timeLabel}<br />📍 {party.venue}</p>
        <a className="btn" href={party.mapsUrl} target="_blank" rel="noopener noreferrer">Directions</a></div>}
      <GoogleMapEmbed />
    </section>
  );
}
