import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (p: string) => readFileSync(join(root, p), "utf8");

describe("About whole real video enhanced playback (2026-12-24)", () => {
  it("uses enhanced whole-video encodes, not still-image/blurry/4K clips", () => {
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).toContain("about-electromechanical-whole-enhanced.mp4.asset.json");
    expect(home).toContain("about-electromechanical-whole-enhanced-mobile.mp4.asset.json");
    expect(home).not.toContain("about-electromechanical-hd.mp4.asset.json");
    expect(home).not.toContain("about-electromechanical-smooth.mp4.asset.json");
    expect(home).not.toContain("about-electromechanical-sharp-v2.mp4.asset.json");
    expect(home).toContain("about-electromechanical-whole-enhanced-poster.webp.asset.json");
    for (const name of [
      "about-electromechanical-whole-enhanced.mp4",
      "about-electromechanical-whole-enhanced-mobile.mp4",
    ]) {
      const pointer = JSON.parse(read(`src/assets/${name}.asset.json`)) as {
        original_filename: string;
        size: number;
      };
      expect(pointer.original_filename).toBe(name);
      expect(pointer.size).toBeLessThan(6 * 1024 * 1024);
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
    // Review fix 2026-12-29: About clip is no longer eager (it buffered
    // ~2MB right after the hero); it now buffers when near the viewport
    // via watchVisibility and still plays while visible, one by one.
    expect(home).toContain('<SiteVideo className="abx-video"');
    expect(home).not.toContain('<SiteVideo eager className="abx-video"');
  });
});
