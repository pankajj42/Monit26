// Counts one visit per browser session. A random ID is kept in localStorage (no cookies, no personal data).
export function trackVisit() {
  try {
    if (sessionStorage.getItem("visited")) return;
    sessionStorage.setItem("visited", "1");
    let id = localStorage.getItem("did");
    if (!id) {
      id = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem("did", id);
    }
    fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }), keepalive: true }).catch(() => {});
  } catch {}
}