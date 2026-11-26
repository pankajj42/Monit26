import { NextResponse } from "next/server";
import { passwordOk, token } from "@/lib/adminAuth";
export const runtime = "nodejs";
const tries = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "x";
  const now = Date.now(), recent = (tries.get(ip) ?? []).filter((t) => now - t < 600000);
  if (recent.length >= 5) return NextResponse.json({ error: "rate" }, { status: 429 });
  tries.set(ip, [...recent, now]);
  const b = await req.json().catch(() => ({}));
  if (!passwordOk(String(b.password ?? ""))) return NextResponse.json({ error: "wrong" }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set("admin", token(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", maxAge: 8 * 3600, path: "/" });
  return res;
}
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set("admin", "", { maxAge: 0, path: "/" });
  return res;
}