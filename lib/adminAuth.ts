import crypto from "crypto";
const pw = () => process.env.ADMIN_PASSWORD ?? "";
export const token = () => crypto.createHmac("sha256", pw()).update("admin-session").digest("hex");
export function isAdmin(req: Request) {
  if (!pw()) return false;
  const m = (req.headers.get("cookie") ?? "").match(/(?:^|; )admin=([a-f0-9]+)/);
  if (!m) return false;
  const a = Buffer.from(m[1]), b = Buffer.from(token());
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
export function passwordOk(p: string) {
  const h = (s: string) => crypto.createHash("sha256").update(s).digest();
  return !!pw() && crypto.timingSafeEqual(h(p), h(pw()));
}