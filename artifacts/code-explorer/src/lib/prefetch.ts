/**
 * Route chunk prefetching. Each page is a lazy chunk; importing it
 * ahead of the tap means the route change itself never waits on the
 * network or the parser. Prefetch happens on link hover/touch and,
 * for the most likely next pages, quietly while the browser is idle.
 */
const loaders: Record<string, () => Promise<unknown>> = {
  "/": () => import("@/pages/home"),
  "/compare": () => import("@/pages/compare"),
  "/programs": () => import("@/pages/programs"),
  "/python-track": () => import("@/pages/python-track"),
  "/environments": () => import("@/pages/environments"),
  "/automation": () => import("@/pages/automation"),
  "/algorithms": () => import("@/pages/algorithms"),
  "/databases": () => import("@/pages/databases"),
  "/networks": () => import("@/pages/networks"),
  "/craft": () => import("@/pages/craft"),
  "/learning-path": () => import("@/pages/learning-path"),
  "/favorites": () => import("@/pages/favorites"),
  "/search": () => import("@/pages/search"),
  "/quiz": () => import("@/pages/quiz"),
};

const done = new Set<string>();

export function prefetchRoute(path: string) {
  const clean = path.split("#")[0].replace(/\/$/, "") || "/";
  if (done.has(clean)) return;
  const load = loaders[clean] ?? (clean.startsWith("/languages/") ? () => import("@/pages/language") : undefined);
  if (!load) return;
  done.add(clean);
  load().catch(() => done.delete(clean));
}

/** Warm the most likely next pages one at a time while idle. */
export function prefetchLikelyRoutes(currentPath: string) {
  const likely = currentPath === "/" ? ["/python-track", "/search"] : ["/search"];
  const queue = likely.filter((p) => p !== currentPath);
  const step = () => {
    const next = queue.shift();
    if (!next) return;
    prefetchRoute(next);
    schedule(step);
  };
  const schedule = (fn: () => void) => {
    if ("requestIdleCallback" in window) {
      (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void })
        .requestIdleCallback(fn, { timeout: 4000 });
    } else {
      (window as Window).setTimeout(fn, 1200);
    }
  };
  // Never compete with the page the learner is actually loading:
  // wait for it to settle first, then warm chunks while idle.
  window.setTimeout(() => schedule(step), 4000);
}
