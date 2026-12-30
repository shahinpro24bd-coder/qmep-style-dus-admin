import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (p: string) => readFileSync(join(root, p), "utf8");

// PR #59 live check: fast scroll left one Projects card image pending
// (navy placeholder). Project pictures get the service-image rule:
// preloaded in head, idle pre-decoded, eager, dimensions, no flash.
describe("project images already loaded (no navy placeholder)", () => {
  it("home preloads featured project pictures, /projects preloads all", () => {
    const home = read("src/routes/index.tsx");
    expect(home).toContain("featuredProjectImageUrls.slice(1)");
    expect(home).toContain('rel: "preload", as: "image"');
    // /projects cards are eager imgs (auto-preload); manual copies
    // duplicated them (round 9).
    const projects = read("src/routes/projects.tsx");
    expect(projects).not.toContain("projectImageUrls");
    expect(read("src/lib/projects.ts")).toContain("featuredProjectImageUrls");
  });

  it("idle pre-decode covers services + featured projects, async only", () => {
    expect(read("src/routes/__root.tsx")).toContain(
      "predecodeImages([...serviceImageUrls, ...featuredProjectImageUrls])",
    );
    expect(read("src/lib/preload-images.ts")).toContain("slice(0, 12)");
  });

  it("home tab + project card images eager with dimensions, no sync decode", () => {
    expect(read("src/components/site/HomeContent.tsx")).toContain(
      'loading="eager" fetchPriority="auto" decoding="async" width={1000} height={625}',
    );
    expect(read("src/components/site/pages/ProjectsPage.tsx")).toContain(
      'loading="eager" fetchPriority="auto" decoding="async" width={1000} height={625}',
    );
    for (const f of [
      "src/components/site/HomeContent.tsx",
      "src/components/site/pages/ProjectsPage.tsx",
    ]) {
      expect(read(f)).not.toContain('decoding="sync"');
    }
  });

  it("no flash/fade on project media, Netflix pre-painted kept", () => {
    const css = read("src/styles.css");
    expect(css).toContain(
      ".pjx-media img, .pj-media img { opacity: 1 !important; animation: none !important; }",
    );
    expect(css).toContain("content-visibility: visible !important");
  });
});
