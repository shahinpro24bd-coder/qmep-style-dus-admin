import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(join(process.cwd(), "src/styles.css"), "utf8");
const tail = css.slice(css.lastIndexOf("Netflix-style instant scroll"));

// Shahin approved 2026-12-24 after Netflix comparison: sections pre-painted
// at ALL widths, no reveal blank state (PR #58 was phones only).
describe("netflix-style instant scroll (pre-painted, all widths)", () => {
  it("no content-visibility tile skipping anywhere", () => {
    expect(tail).toContain("content-visibility: visible !important");
    expect(tail).not.toContain("@media (max-width");
  });
  it("reveal classes have no opacity-0 waiting state", () => {
    expect(tail).toContain(".rx :is(.rx-up");
    expect(tail).toContain(".abx .rv");
    expect(tail).toContain(".hx-in");
    expect(tail).toContain("opacity: 1 !important");
  });
  it("Reveal renders pre-painted, no IntersectionObserver gate", () => {
    const r = readFileSync(join(process.cwd(), "src/components/site/Reveal.tsx"), "utf8");
    expect(r).toContain("rx is-in");
    expect(r).not.toContain("new IntersectionObserver");
  });
  it("icon fonts preload so glyphs paint on first frame", () => {
    const root = readFileSync(join(process.cwd(), "src/routes/__root.tsx"), "utf8");
    expect(root).toContain("28b4864697d34d13.woff2");
    expect(root).toContain("85b74afe32cc8c7c.woff2");
  });
});
