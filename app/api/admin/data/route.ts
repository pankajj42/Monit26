import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdmin } from "@/lib/adminAuth";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  try {
    const [r, d] = await Promise.all([
      db().query("select id, name, message, response, created_at from rsvps order by created_at desc"),
      db().query("select device_id, label, visits, first_seen, last_seen from devices order by last_seen desc"),
    ]);
    const totals = {
      yes: r.rows.filter((x) => x.response === "YES").length,
      no: r.rows.filter((x) => x.response === "NO").length,
      devices: d.rowCount ?? 0,
      visits: d.rows.reduce((s, x) => s + x.visits, 0),
    };
    return NextResponse.json({ rsvps: r.rows, devices: d.rows, totals });
  } catch (e) { console.error(e); return NextResponse.json({ error: "db" }, { status: 502 }); }
}