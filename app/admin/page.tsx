"use client";
import { useEffect, useState } from "react";
type Rsvp = { id: number; name: string; message: string; response: "YES" | "NO"; created_at: string };
type Device = { device_id: string; label: string; visits: number; first_seen: string; last_seen: string };
type Data = { rsvps: Rsvp[]; devices: Device[]; totals: { yes: number; no: number; devices: number; visits: number } };
const fmt = (s: string) => new Date(s).toLocaleString("en-GB", { timeZone: "Asia/Muscat", dateStyle: "medium", timeStyle: "short" });

export default function Admin() {
  const [state, setState] = useState<"loading" | "locked" | "ready">("loading");
  const [data, setData] = useState<Data | null>(null);
  const [pw, setPw] = useState(""); const [err, setErr] = useState("");
  const [tab, setTab] = useState<"rsvp" | "devices">("rsvp");

  const load = async () => {
    const r = await fetch("/api/admin/data", { cache: "no-store" });
    if (r.status === 401) return setState("locked");
    if (!r.ok) { setErr("Couldn't load data."); return setState("locked"); }
    setData(await r.json()); setState("ready");
  };
  useEffect(() => { load(); }, []);
  const login = async (e: React.FormEvent) => {
    e.preventDefault(); setErr("");
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    if (r.ok) { setPw(""); setState("loading"); load(); } else setErr(r.status === 429 ? "Too many attempts. Try again later." : "Wrong password.");
  };
  const logout = async () => { await fetch("/api/admin/login", { method: "DELETE" }); setData(null); setState("locked"); };

  if (state === "loading") return <div className="adm"><p>Loading…</p></div>;
  if (state === "locked") return (
    <div className="adm"><form className="acard" onSubmit={login}>
      <h2>Admin</h2>
      <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Password" autoFocus />
      {err && <p className="err">{err}</p>}
      <button className="btn" type="submit">Enter</button>
    </form></div>
  );
  const t = data!.totals;
  return (
    <div className="adm">
      <div className="arow"><h2>Party dashboard</h2><span><button className="abtn" onClick={load}>Refresh</button> <button className="abtn" onClick={logout}>Log out</button></span></div>
      <div className="stats">
        <div><b>{t.yes}</b>Coming</div><div><b>{t.no}</b>Not coming</div><div><b>{t.devices}</b>Devices</div><div><b>{t.visits}</b>Visits</div>
      </div>
      <div className="tabs">
        <button className={tab === "rsvp" ? "on" : ""} onClick={() => setTab("rsvp")}>RSVPs ({data!.rsvps.length})</button>
        <button className={tab === "devices" ? "on" : ""} onClick={() => setTab("devices")}>Devices ({t.devices})</button>
      </div>
      <div className="tw">
        {tab === "rsvp" ? (
          <table><thead><tr><th>Name</th><th>Reply</th><th>Message</th><th>Received (Oman)</th></tr></thead>
            <tbody>{data!.rsvps.map((r) => <tr key={r.id}><td>{r.name}</td><td className={r.response === "YES" ? "y" : "n"}>{r.response}</td><td>{r.message}</td><td>{fmt(r.created_at)}</td></tr>)}
              {!data!.rsvps.length && <tr><td colSpan={4}>No replies yet.</td></tr>}</tbody></table>
        ) : (
          <table><thead><tr><th>Device</th><th>Visits</th><th>First seen</th><th>Last seen</th><th>ID</th></tr></thead>
            <tbody>{data!.devices.map((d) => <tr key={d.device_id}><td>{d.label}</td><td>{d.visits}</td><td>{fmt(d.first_seen)}</td><td>{fmt(d.last_seen)}</td><td>{d.device_id.slice(0, 8)}</td></tr>)}
              {!data!.devices.length && <tr><td colSpan={5}>No visits yet.</td></tr>}</tbody></table>
        )}
      </div>
    </div>
  );
}