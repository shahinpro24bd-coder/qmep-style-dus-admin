import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(join(process.cwd(), "src/styles.css"), "utf8");
const tail = css.slice(css.lastIndexOf("Phone scroll paint fix"));

// Shahin recording 2026-12-24: fast scroll = jumps + blank pale sections +
// blank-white trust card. Guard the mobile paint rules that fix it.
describe("phone scroll paint (no blank sections)", () => {
  it("mobile sections/images are never content-visibility skipped", () => {
    expect(tail).toContain("content-visibility: visible !important");
  });
  it("mobile reveal content has no opacity-0 waiting state", () => {
    expect(tail).toContain(".rx :is(.rx-up");
    expect(tail).toContain("opacity: 1 !important");
  });
  it("mobile backdrop blur stays off and trust text always visible", () => {
    expect(tail).toContain("backdrop-filter: none !important");
    expect(tail).toContain("hxTrustRotateFix");
  });
  it("hero pauses earlier while scrolling away", () => {
    const v = readFileSync(join(process.cwd(), "src/components/site/SiteVideo.tsx"), "utf8");
    expect(v).toContain("intersectionRatio >= 0.35");
  });
});
