import { useEffect, useRef, useState } from "react";
export function useInView<T extends HTMLElement>(margin = "0px", once = false) {
  const ref = useRef<T>(null); const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); if (once) io.disconnect(); } else if (!once) setV(false); }, { rootMargin: margin, threshold: once ? 0 : 0.3 });
    io.observe(el); return () => io.disconnect();
  }, [margin, once]);
  return [ref, v] as const;
}
