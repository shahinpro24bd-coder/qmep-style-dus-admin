import { createElement, type CSSProperties, type HTMLAttributes } from "react";
import { T, useEditable } from "@/lib/editable";

type RevealProps = HTMLAttributes<HTMLElement> & { as?: "section" | "div" | "footer" | "article" | "header" };

/**
 * Scroll-reveal wrapper: adds `rx is-in` once its top enters the viewport, so children
 * marked `.rx-up/.rx-left/.rx-right/.rx-zoom/.rx-pop/.rx-clip/.rx-rise` play their entrance
 * (staggered with the `--d` delay, see `dl()`). Don't nest one Reveal inside another.
 */
export function Reveal({ as = "section", className = "", children, ...rest }: RevealProps) {
  // Netflix-style (Shahin 2026-12-24): content is pre-painted from first
  // render — no IntersectionObserver blank waiting state while scrolling.
  return createElement(as, { ...rest, className: `rx is-in ${className}`.trim() }, children);
}

/** Entrance delay for an `.rx-*` element, in milliseconds. */
export const dl = (ms: number, extra?: CSSProperties) => ({ ["--d" as string]: `${ms}ms`, ...extra }) as CSSProperties;

/** Text split into words that slide up one by one inside a Reveal (edit mode shows the plain editable field). */
export function Words({ k, d }: { k?: string | undefined; d: string }) {
  const { edit, get } = useEditable();
  if (edit && k) return <T k={k} d={d} />;
  const words = (k ? get(k, d) : d).split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((w, n) => (
        <span key={n}><span className="svx-word"><span style={{ ["--w" as string]: n }}>{w}</span></span>{n < words.length - 1 ? " " : ""}</span>
      ))}
    </>
  );
}
