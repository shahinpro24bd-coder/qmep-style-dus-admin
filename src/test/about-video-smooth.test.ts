import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (p: string) => readFileSync(join(root, p), "utf8");

describe("About video sharp smooth playback (2026-12-23 new sharp video)", () => {
  it("uses the new sharp encodes, not the blurry/4K clips", () => {
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).toContain("about-electromechanical-sharp-v2.mp4.asset.json");
    expect(home).toContain("about-electromechanical-sharp-v2-mobile.mp4.asset.json");
    expect(home).not.toContain("about-electromechanical-hd.mp4.asset.json");
    expect(home).not.toContain("about-electromechanical-smooth.mp4.asset.json");
    expect(home).toContain("about-electromechanical-sharp-v2-poster.webp.asset.json");
    for (const name of [
      "about-electromechanical-sharp-v2.mp4",
      "about-electromechanical-sharp-v2-mobile.mp4",
    ]) {
      const pointer = JSON.parse(read(`src/assets/${name}.asset.json`)) as {
        original_filename: string;
        size: number;
      };
      expect(pointer.original_filename).toBe(name);
      expect(pointer.size).toBeLessThan(5 * 1024 * 1024);
      expect(statSync(join(root, "public", "media", name)).size).toBe(pointer.size);
    }
  });

  it("plays only while actually visible, buffering when near", () => {
    const siteVideo = read("src/components/site/SiteVideo.tsx");
    expect(siteVideo).toContain('rootMargin: "0px", threshold: [0, 0.05, 0.25, 0.5, 0.75, 1]');
    expect(siteVideo).toContain('addEventListener("canplay", onReady)');
    expect(siteVideo).toContain("wantPlay");
    expect(siteVideo).toContain('eager ? "metadata"');
    expect(siteVideo).toContain("watchVisibility");
    // One-by-one coordinator: only the most-visible clip plays, on phones
    // too — the old phone rule paused non-eager clips forever.
    expect(siteVideo).toContain("refreshClipWinner");
    expect(siteVideo).toContain("clipRegistry");
    expect(siteVideo).not.toContain('if (!eager) { v.preload = "none"; v.pause(); return; }');
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).toContain('<SiteVideo eager className="abx-video"');
  });
});
