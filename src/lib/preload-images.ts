// Warms the browser cache with a few admin-uploaded images only, long after
// the page has settled. Bundled site images are NOT preloaded: downloading
// and decoding every picture up front competed with scrolling on phones
// (network + image decode + memory), which felt like hang/jank. Below-fold
// images already load lazily as the visitor approaches them.
export function preloadSiteImages(extra: string[] = []) {
  const urls = Array.from(new Set(extra)).slice(0, 6);
  if (!urls.length || typeof window === "undefined") return;
  const conn = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g") return;
  const run = () => {
    urls.forEach((u, i) => {
      window.setTimeout(() => {
        const img = new Image();
        img.decoding = "async";
        (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = "low";
        img.src = u;
      }, i * 400);
    });
  };
  const idle = () =>
    typeof window.requestIdleCallback === "function"
      ? window.requestIdleCallback(run, { timeout: 4000 })
      : window.setTimeout(run, 1500);
  if (document.readyState === "complete") window.setTimeout(idle, 4000);
  else window.addEventListener("load", () => window.setTimeout(idle, 4000), { once: true });
}
