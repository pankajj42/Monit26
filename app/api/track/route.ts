import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export const runtime = "nodejs";

function describe(ua: string) {
  const type = /iPad|Tablet/.test(ua) ? "Tablet" : /Mobi|iPhone|Android/.test(ua) ? "Mobile" : "Desktop";
  const os = /iPhone|iPad/.test(ua) ? "iOS" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Other";
  const br = /WhatsApp/.test(ua) ? "WhatsApp" : /Edg\//.test(ua) ? "Edge" : /FxiOS|Firefox/.test(ua) ? "Firefox" : /CriOS|Chrome/.test(ua) ? "Chrome" : /Safari/.test(ua) ? "Safari" : "Other";
  return `${type} · ${os} · ${br}`;
}
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "x";
  const now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < 60000);
  if (recent.length >= 20) return NextResponse.json({ ok: true });
  hits.set(ip, [...recent, now]);
  let b: any; try { b = await req.json(); } catch { return NextResponse.json({ ok: true }); }
  const id = String(b.id ?? "");
  if (!/^[\w-]{16,64}$/.test(id) || !process.env.DATABASE_URL) return NextResponse.json({ ok: true });
  const ua = (req.headers.get("user-agent") ?? "").slice(0, 300);
  try {
    await db().query(
      `insert into devices (device_id, label, user_agent) values ($1,$2,$3)
       on conflict (device_id) do update set visits = devices.visits + 1, last_seen = now(), label = excluded.label, user_agent = excluded.user_agent`,
      [id, describe(ua), ua]);
  } catch (e) { console.error("track failed", e); }
  return NextResponse.json({ ok: true });
}