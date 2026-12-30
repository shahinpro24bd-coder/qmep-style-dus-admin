import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (p: string) => readFileSync(join(root, p), "utf8");

// Shahin 2026-12-24: service images loaded late; they must already be
// loaded before the visitor scrolls to the services section.
describe("service images preloaded (no late load)", () => {
  it("no duplicate manual preloads (eager imgs auto-preload)", () => {
    // Round 9: manual head preloads duplicated React's auto-preload from
    // eager <img> tags (21 preloads, 7 duplicates on home). Eager imgs
    // still guarantee already-loaded service pictures.
    for (const f of ["src/routes/index.tsx", "src/routes/services.tsx"]) {
      expect(read(f)).not.toContain("serviceImageUrls");
    }
    // Hero poster stays the only high-priority preload on home.
    expect(read("src/routes/index.tsx")).toContain('fetchPriority: "high"');
  });

  it("service card/detail images are eager with fixed dimensions", () => {
    expect(read("src/components/site/Sections.tsx")).toContain(
      'className="svc3-img" alt={s.title} loading="eager" fetchPriority="auto" decoding="async" width={600} height={900}',
    );
    expect(read("src/components/site/pages/ServicesPage.tsx")).toContain(
      'className="svd-img" alt={s.title} loading="eager" fetchPriority="auto" decoding="async" width={600} height={900}',
    );
  });

  it("interior card uses the optimized 600x900 encode, not the 169KB original", () => {
    const site = read("src/lib/site.ts");
    expect(site).toContain("service-interior-card.webp.asset.json");
    const pointer = JSON.parse(read("src/assets/service-interior-card.webp.asset.json")) as { size: number };
    expect(pointer.size).toBeLessThan(80 * 1024);
    expect(statSync(join(root, "public/media/service-interior-card.webp")).size).toBe(pointer.size);
  });
});

// Shahin 2026-12-24: still flashing — reveal fade/clip + async decode blanked
// already-loaded images while scrolling. No flash allowed.
describe("service images no flash", () => {
  it("cards/media have no reveal fade or clip animation", () => {
    const css = read("src/styles.css");
    expect(css).toContain(".svc3-item{opacity:1 !important;transform:none !important;transition:none !important}");
    expect(css).toContain(".svc3-img,.svd-img{opacity:1 !important;animation:none !important}");
    expect(read("src/components/site/pages/ServicesPage.tsx")).not.toContain("rx-clip");
  });
});
// Scroll-hang guard: no sync decode, services exempt from content-visibility.
import { readFileSync as _r } from "node:fs";
describe("scroll hang guard", () => {
  it("async decode + predecode + cv exempt", () => {
    expect(_r("src/components/site/Sections.tsx", "utf8")).not.toContain('decoding="sync"');
    expect(_r("src/lib/preload-images.ts", "utf8")).toContain("predecodeImages");
    expect(_r("src/styles.css", "utf8")).toContain("section.svc3");
  });
});
