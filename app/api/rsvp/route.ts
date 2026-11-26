import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs"; // pg needs the Node runtime, not Edge

const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "x";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600000);
  if (recent.length >= 5) return NextResponse.json({ error: "rate" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let b: any;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "bad" }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true }); // honeypot: silently drop bots

  const name = String(b.name ?? "").trim().slice(0, 60);
  const message = String(b.message ?? "").trim().slice(0, 500);
  if (!name || !message || !["YES", "NO"].includes(b.response))
    return NextResponse.json({ error: "invalid" }, { status: 400 });

  if (!process.env.DATABASE_URL) return NextResponse.json({ error: "not configured" }, { status: 500 });

  try {
    await db().query("insert into rsvps (name, message, response) values ($1, $2, $3)", [name, message, b.response]);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("RSVP insert failed", e);
    return NextResponse.json({ error: "db" }, { status: 502 });
  }
}