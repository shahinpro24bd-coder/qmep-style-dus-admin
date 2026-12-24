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

/**
 * One-by-one playback coordinator (owner report 2026-12-23 night:
 * "age ekta ekta cholto, ekhon choltese na"). Every non-priority clip
 * registers its visible ratio; only the most-visible clip may play, all
 * others pause. This restores the old one-at-a-time behaviour on every
 * screen size instead of several clips decoding together (hang/stutter)
 * or — as on phones before — section clips never playing at all.
 */
type ClipEntry = { ratio: number; setPlaying: (on: boolean) => void };
const clipRegistry = new Set<ClipEntry>();
function refreshClipWinner() {
  let winner: ClipEntry | undefined;
  for (const entry of clipRegistry) {
    if (entry.ratio >= 0.05 && (!winner || entry.ratio > winner.ratio)) winner = entry;
  }
  for (const entry of clipRegistry) entry.setPlaying(entry === winner);
}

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
  videoRef?: Ref<HTMLVideoElement>;
};

export function SiteVideo({ mp4, av1, mobile, poster, className, priority = false, eager = false, autoPlay = true, videoRef }: Props) {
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
      // The hero is ONE made video, always, played in full: the native
      // `loop` attribute repeats the whole file (all scenes, full
      // duration) forever — never a segment, never another clip.
      // Lock the chosen encode forever: once metadata loads, drop the other
      // <source> elements so a resize/rotation across the mobile breakpoint
      // can never re-run source selection and swap/restart the clip.
      const lockSource = () => {
        const cur = v.currentSrc;
        if (!cur) return;
        v.querySelectorAll("source").forEach((s) => { if (s.src !== cur) s.remove(); });
      };
      if (v.readyState >= 3) go();
      // Autoplay/metadata may already have happened before this effect ran
      // (SSR + hydration), so apply the lock from current state too.
      if (v.readyState >= 1) lockSource();
      v.addEventListener("loadedmetadata", lockSource);
      v.addEventListener("loadeddata", tryPlay);
      v.addEventListener("canplay", go);
      v.addEventListener("error", onErr, { once: true });
      document.addEventListener("visibilitychange", onVis);
      // Fallback: low-power mode / strict browsers start the clip on the first touch or scroll.
      const gesture = () => tryPlay();
      const opts = { once: true, passive: true } as const;
      window.addEventListener("touchstart", gesture, opts);
      window.addEventListener("scroll", gesture, opts);
      window.addEventListener("click", gesture, opts);
      tryPlay();
      // Pause the hero clip once it is mostly scrolled away so only ONE
      // clip decodes at a time (the old 20% rootMargin kept the hero
      // playing alongside the About clip). It resumes in the hero.
      const heroIo = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver(([e]) => {
        if (e && e.intersectionRatio >= 0.35) tryPlay(); else v.pause();
      }, { rootMargin: "0px", threshold: [0, 0.35, 0.5] });
      heroIo?.observe(v);
      return () => {
        heroIo?.disconnect();
        v.removeEventListener("loadedmetadata", lockSource);
        v.removeEventListener("loadeddata", tryPlay);
        v.removeEventListener("canplay", go);
        v.removeEventListener("error", onErr);
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("touchstart", gesture);
        window.removeEventListener("scroll", gesture);
        window.removeEventListener("click", gesture);
      };
    }
    // Every non-priority clip, phones included: buffer when near the
    // viewport, PLAY only while actually visible, and only the single
    // most-visible clip plays (coordinator above) — one by one, like
    // before. The old phone rule paused every non-eager clip forever, so
    // Services/Why videos never played on mobile at all.
    const watchVisibility = (nearMargin: string) => {
      // Robust autoplay (owner phone report 2026-12-23: About clip looked
      // static/not playing). The old code called load() then play() once;
      // on a slow phone that single play() could be rejected/aborted before
      // data arrived and nothing ever retried, leaving the poster frozen.
      // Now: load exactly once, remember that the clip should be playing
      // while visible, and retry on every readiness signal.
      let wantPlay = false;
      let loadStarted = v.readyState > 0;
      const ensureLoad = () => {
        v.preload = "auto";
        if (!loadStarted && v.readyState === 0) { loadStarted = true; v.load(); }
      };
      const tryPlay = () => {
        if (!wantPlay || !autoPlay || document.visibilityState !== "visible") return;
        v.muted = true; v.defaultMuted = true; v.setAttribute("muted", "");
        if (v.paused) void v.play().catch(() => { /* canplay/gesture retries below */ });
      };
      const onReady = () => tryPlay();
      const onVis = () => tryPlay();
      const gesture = () => tryPlay();
      const gestureOpts = { passive: true } as const;
      v.addEventListener("loadedmetadata", onReady);
      v.addEventListener("loadeddata", onReady);
      v.addEventListener("canplay", onReady);
      v.addEventListener("canplaythrough", onReady);
      document.addEventListener("visibilitychange", onVis);
      window.addEventListener("touchstart", gesture, gestureOpts);
      window.addEventListener("scroll", gesture, gestureOpts);
      window.addEventListener("click", gesture, gestureOpts);
      const cleanup = () => {
        v.removeEventListener("loadedmetadata", onReady);
        v.removeEventListener("loadeddata", onReady);
        v.removeEventListener("canplay", onReady);
        v.removeEventListener("canplaythrough", onReady);
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("touchstart", gesture);
        window.removeEventListener("scroll", gesture);
        window.removeEventListener("click", gesture);
      };
      if (typeof IntersectionObserver === "undefined") {
        wantPlay = true;
        ensureLoad();
        tryPlay();
        return cleanup;
      }
      const nearIo = new IntersectionObserver(([e]) => {
        if (e?.isIntersecting) ensureLoad();
      }, { rootMargin: nearMargin });
      // Register with the one-by-one coordinator: this clip plays only
      // while it is the most-visible section clip on screen.
      const entry: ClipEntry = {
        ratio: 0,
        setPlaying: (on) => {
          if (on) { wantPlay = true; ensureLoad(); tryPlay(); }
          else { wantPlay = false; v.pause(); }
        },
      };
      clipRegistry.add(entry);
      const visIo = new IntersectionObserver(([e]) => {
        entry.ratio = e?.isIntersecting ? e.intersectionRatio : 0;
        refreshClipWinner();
      }, { rootMargin: "0px", threshold: [0, 0.05, 0.25, 0.5, 0.75, 1] });
      nearIo.observe(v);
      visIo.observe(v);
      // Eager clips (home About, right below the hero) start buffering as
      // soon as the hero can play, so the clip is already running — not
      // still downloading behind its poster — when the visitor scrolls to it.
      if (eager) void priorityReady.then(() => ensureLoad());
      return () => {
        nearIo.disconnect(); visIo.disconnect(); cleanup();
        clipRegistry.delete(entry); refreshClipWinner();
      };
    };
    if (!autoPlay) return;
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 991.98px)").matches) {
      // Phones: same one-by-one visible playback as desktop. Eager About
      // buffers early; other clips buffer when near, play when visible.
      v.preload = eager ? "metadata" : "none";
      return watchVisibility("120% 0px");
    }
    let alive = true;
    let stop: (() => void) | undefined;
    void (eager ? Promise.resolve() : priorityReady).then(() => {
      if (!alive) return;
      stop = watchVisibility("80% 0px");
    });
    return () => { alive = false; stop?.(); };
  }, [priority, eager, autoPlay, mp4, av1, mobile]);

  return (
    <video
      key={priority ? "priority-fixed" : `${mobile ?? ""}|${av1 ?? ""}|${mp4}`}
      ref={setRef}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={priority}
      preload={priority ? "auto" : eager ? "metadata" : "none"}
      aria-hidden="true"
    >
      {mobile && <source src={mobile} type="video/mp4" media="(max-width: 767.98px)" />}
      {av1 && <source src={av1} type={AV1_TYPE} />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
