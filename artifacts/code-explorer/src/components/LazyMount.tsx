import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Mounts children only when the placeholder nears the viewport, so a
 * 39-lesson page does not build every learning guide up front.
 * The placeholder keeps roughly the same height to avoid scroll jumps.
 */
export function LazyMount({ children, minHeight = 308 }: { children: ReactNode; minHeight?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "700px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  if (near) return <>{children}</>;
  return (
    <div ref={ref} aria-hidden="true" style={{ minHeight }}>
      {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} className="min-h-11 border-t border-[#313244] px-4 py-2.5">
          <div className="h-3 w-40 max-w-[60%] rounded bg-[#313244]/60" />
        </div>
      ))}
    </div>
  );
}
