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

// Service + featured project pictures: preloaded in <head>; decode one by
// one at idle (off the scroll path) so the bitmap is ready before the
// visitor scrolls to Services — no sync-decode jank, no flash.
export function predecodeImages(urls: string[]) {
  if (typeof window === "undefined") return;
  const conn = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g") return;
  const list = Array.from(new Set(urls)).slice(0, 12);
  let i = 0;
  const step = () => {
    if (i >= list.length) return;
    const img = new Image();
    img.decoding = "async";
    img.src = list[i++];
    const done = () => {
      if (typeof window.requestIdleCallback === "function")
        window.requestIdleCallback(step, { timeout: 2000 });
      else window.setTimeout(step, 120);
    };
    if (typeof img.decode === "function") img.decode().then(done, done);
    else { img.onload = done; img.onerror = done; }
  };
  if (typeof window.requestIdleCallback === "function")
    window.requestIdleCallback(step, { timeout: 3000 });
  else window.setTimeout(step, 800);
}
