import { useEffect, useRef, type Ref } from "react";

/**
 * Site clip with a smart loading order.
 * - `priority` (the home hero) downloads and autoplays straight away, so it starts first.
 * - Every other clip renders its sources immediately but only fetches a few KB (metadata) until
 *   the priority clip can play (or the page has loaded / 2.5s passed). Then it buffers fully and
 *   starts playing just before it scrolls into view, so it is already running when the visitor
 *   reaches it, without stealing bandwidth from the hero.
 * - `mobile` is an optional lighter encode for phones; `av1` an optional smaller AV1 encode;
 *   browsers pick the first source they can play, falling back to the MP4.
 */
let markReady: () => void = () => {};
const priorityReady: Promise<void> =
  typeof window === "undefined"
    ? Promise.resolve()
    : new Promise<void>((resolve) => {
        let done = false;
        markReady = () => { if (!done) { done = true; resolve(); } };
        window.setTimeout(markReady, 2500);
        if (document.readyState === "complete") window.setTimeout(markReady, 400);
        else window.addEventListener("load", () => window.setTimeout(markReady, 400), { once: true });
      });

export const AV1_TYPE = 'video/mp4; codecs="av01.0.08M.08"';

type Props = {
  mp4: string;
  av1?: string | undefined;
  mobile?: string | undefined;
  poster?: string | undefined;
  className?: string;
  priority?: boolean;
  /** Buffer straight away alongside the hero instead of waiting for it (small clips right below the hero). */
  eager?: boolean;
  /** false = the caller controls play/pause (e.g. the footer clip). */
  autoPlay?: boolean;
  /** Loop only this segment (seconds) instead of the whole file — the hero
   *  clip is a montage, and the owner wants one fixed scene forever. */
  loopFrom?: number;
  loopTo?: number;
  videoRef?: Ref<HTMLVideoElement>;
};

export function SiteVideo({ mp4, av1, mobile, poster, className, priority = false, eager = false, autoPlay = true, loopFrom, loopTo, videoRef }: Props) {
  const own = useRef<HTMLVideoElement | null>(null);
  const setRef = (el: HTMLVideoElement | null) => {
    own.current = el;
    if (typeof videoRef === "function") videoRef(el);
    else if (videoRef) (videoRef as { current: HTMLVideoElement | null }).current = el;
  };

  useEffect(() => {
    const v = own.current;
    if (!v) return;
    // Browsers only autoplay muted clips; React doesn't render the `muted` attribute in SSR HTML,
    // so force it on the element before every play attempt.
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    if (priority) {
      const tryPlay = () => { if (v.paused) void v.play().catch(() => {}); };
      const go = () => { markReady(); tryPlay(); };
      const onErr = () => markReady();
      const onVis = () => { if (document.visibilityState === "visible") tryPlay(); };
      // Lock the chosen encode forever: once metadata loads, drop the other
      // <source> elements so a resize/rotation across the mobile breakpoint
      // can never re-run source selection and swap/restart the clip.
      const lockSource = () => {
        const cur = v.currentSrc;
        if (!cur) return;
        v.querySelectorAll("source").forEach((s) => { if (s.src !== cur) s.remove(); });
      };
      // Fixed-scene loop: seek back inside the same scene before the montage
      // cut, so the hero video never changes to another scene. A short
      // opacity dip masks the loop jump.
      let raf = 0;
      let seeking = false;
      const checkSeek = () => {
        if (loopTo === undefined || loopFrom === undefined) return;
        if (!v.paused && !seeking && v.currentTime >= loopTo) {
          seeking = true;
          v.style.opacity = "0.55";
          v.currentTime = loopFrom;
        }
      };
      const segLoop = () => {
        raf = 0;
        checkSeek();
        if (!v.paused) raf = requestAnimationFrame(segLoop);
      };
      const onSeeked = () => { seeking = false; v.style.opacity = ""; };
      const onPlay = () => { if (!raf) raf = requestAnimationFrame(segLoop); };
      const onEnded = () => {
        if (loopFrom !== undefined) { v.currentTime = loopFrom; tryPlay(); }
      };
      if (v.readyState >= 3) go();
      // Autoplay/metadata may already have happened before this effect ran
      // (SSR + hydration), so apply the lock/loop from current state too,
      // and keep timeupdate as a backup trigger for the segment loop.
      if (v.readyState >= 1) lockSource();
      if (!v.paused) onPlay();
      v.addEventListener("timeupdate", checkSeek);
      v.addEventListener("loadedmetadata", lockSource);
      v.addEventListener("loadeddata", tryPlay);
      v.addEventListener("canplay", go);
      v.addEventListener("error", onErr, { once: true });
      v.addEventListener("play", onPlay);
      v.addEventListener("seeked", onSeeked);
      v.addEventListener("ended", onEnded);
      document.addEventListener("visibilitychange", onVis);
      // Fallback: low-power mode / strict browsers start the clip on the first touch or scroll.
      const gesture = () => tryPlay();
      const opts = { once: true, passive: true } as const;
      window.addEventListener("touchstart", gesture, opts);
      window.addEventListener("scroll", gesture, opts);
      window.addEventListener("click", gesture, opts);
      tryPlay();
      // Pause the hero clip while it is off-screen so scrolling stays smooth on phones.
      const heroIo = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver(([e]) => {
        if (e?.isIntersecting) tryPlay(); else v.pause();
      }, { rootMargin: "20% 0px" });
      heroIo?.observe(v);
      return () => {
        heroIo?.disconnect();
        if (raf) cancelAnimationFrame(raf);
        v.removeEventListener("timeupdate", checkSeek);
        v.removeEventListener("loadedmetadata", lockSource);
        v.removeEventListener("loadeddata", tryPlay);
        v.removeEventListener("canplay", go);
        v.removeEventListener("error", onErr);
        v.removeEventListener("play", onPlay);
        v.removeEventListener("seeked", onSeeked);
        v.removeEventListener("ended", onEnded);
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("touchstart", gesture);
        window.removeEventListener("scroll", gesture);
        window.removeEventListener("click", gesture);
      };
    }
    // Phones: only the hero clip plays straight away. Other clips stay on
    // their poster so video decoding never competes with scrolling; an
    // `eager` clip (home About) only starts downloading/playing once it is
    // near the viewport, so its ~15MB never fights the hero on first load.
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 991.98px)").matches) {
      v.preload = "none"; v.pause();
      if (!eager || !autoPlay) return;
      if (typeof IntersectionObserver === "undefined") { v.preload = "auto"; void v.play().catch(() => {}); return; }
      const io = new IntersectionObserver(([e]) => {
        if (e?.isIntersecting) { v.preload = "auto"; if (v.readyState < 2) v.load(); void v.play().catch(() => {}); }
        else v.pause();
      }, { rootMargin: "20% 0px" });
      io.observe(v);
      return () => io.disconnect();
    }
    let alive = true;
    let io: IntersectionObserver | undefined;
    void (eager ? Promise.resolve() : priorityReady).then(() => {
      if (!alive) return;
      if (typeof IntersectionObserver === "undefined") {
        v.preload = "auto";
        if (autoPlay) void v.play().catch(() => {}); else v.load();
        return;
      }
      // Download only when the clip is approaching the viewport (not the
      // whole file up front), play in view, pause off-screen — decoding
      // and buffering far-off clips was competing with scrolling.
      io = new IntersectionObserver(([e]) => {
        if (e?.isIntersecting) {
          if (v.preload !== "auto") { v.preload = "auto"; if (v.readyState < 2) v.load(); }
          if (autoPlay) void v.play().catch(() => {});
        } else v.pause();
      }, { rootMargin: "80% 0px" });
      io.observe(v);
    });
    return () => { alive = false; io?.disconnect(); };
  }, [priority, eager, autoPlay, mp4, av1, mobile, loopFrom, loopTo]);

  return (
    <video
      key={priority ? "priority-fixed" : `${mobile ?? ""}|${av1 ?? ""}|${mp4}`}
      ref={setRef}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={priority} muted playsInline loop
      preload={priority ? "auto" : "none"}
      aria-hidden="true"
    >
      {mobile && <source src={mobile} type="video/mp4" media="(max-width: 767.98px)" />}
      {av1 && <source src={av1} type={AV1_TYPE} />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
