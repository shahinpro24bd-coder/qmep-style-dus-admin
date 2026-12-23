import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// PERMANENT GUARD (Shahin, 2026-12-23): the hero background must always
// play his confirmed made worker/gauge video and must never change by
// itself ("kokhono nije nije jeno eita change na hoye jay"). If this
// test fails, someone changed the hero video — revert unless Shahin
// explicitly ordered a different hero video.
const root = process.cwd();
const read = (p: string) => readFileSync(join(root, p), "utf8");

const LOCKED = {
  desktop: "hero-qmep-worker-hd.mp4",
  mobile: "hero-qmep-worker-mobile-v4.mp4",
  poster: "hero-qmep-worker-poster.webp",
} as const;

describe("hero worker video permanent lock", () => {
  it("hardcodes the exact worker desktop/mobile/poster assets in the hero", () => {
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).toContain(`@/assets/${LOCKED.desktop}.asset.json`);
    expect(home).toContain(`@/assets/${LOCKED.mobile}.asset.json`);
    expect(home).toContain(`@/assets/${LOCKED.poster}.asset.json`);
    // The rejected onsite clip must never come back as the hero.
    expect(home).not.toContain("hero-onsite");
    // No CMS/content override may replace the hero video.
    expect(home).not.toMatch(/get\([^)]*hero[^)]*video/i);
    const index = read("src/routes/index.tsx");
    expect(index).toContain(`@/assets/${LOCKED.poster}.asset.json`);
  });

  it("asset pointers name the exact locked files with exact sizes", () => {
    for (const name of Object.values(LOCKED)) {
      const pointer = JSON.parse(read(`src/assets/${name}.asset.json`)) as {
        url: string;
        original_filename: string;
        size: number;
      };
      expect(pointer.original_filename).toBe(name);
      expect(pointer.url).toBe(`/media/${name}`);
      expect(statSync(join(root, "public", "media", name)).size).toBe(pointer.size);
    }
  });

  it("priority hero video cannot swap source or remount", () => {
    const siteVideo = read("src/components/site/SiteVideo.tsx");
    // Fixed React key: prop changes cannot remount the hero element.
    expect(siteVideo).toContain('key={priority ? "priority-fixed"');
    // Chosen encode is locked; other sources are removed after metadata.
    expect(siteVideo).toContain("lockSource");
    expect(siteVideo).toContain("s.remove()");
    // Full-file native loop, off-screen pause / in-view resume.
    expect(siteVideo).toContain("loop");
    expect(siteVideo).toContain("heroIo");
  });
});
