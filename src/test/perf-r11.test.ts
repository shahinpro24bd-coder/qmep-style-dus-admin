import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (p: string) => readFileSync(join(root, p), "utf8");

// Round 11 (2026-12-30): site felt like it hangs on phones. Guard the
// weights that caused it so they cannot silently grow back.
describe("perf round 11 guards", () => {
  it("section/footer videos are web encodes, not 4K masters", () => {
    for (const name of ["services-bg-hd.mp4", "why-engineer-hd.mp4"]) {
      expect(statSync(join(root, "public", "media", name)).size).toBeLessThan(3.5 * 1024 * 1024);
    }
    expect(
      statSync(join(root, "public", "media", "about-electromechanical-whole-enhanced.mp4")).size,
    ).toBeLessThan(2.5 * 1024 * 1024);
    expect(
      statSync(join(root, "public", "media", "hero-qmep-worker-mobile-v4.mp4")).size,
    ).toBeLessThan(8 * 1024 * 1024);
  });

  it("chat code loads on first open, not with the layout", () => {
    const layout = read("src/components/site/Layout.tsx");
    expect(layout).toContain('lazy(() => import("@/components/site/ChatBot"))');
    expect(layout).not.toContain('import ChatBot from');
  });

  it("public pages do not parse Supabase or sonner up front", () => {
    const start = read("src/start.ts");
    expect(start).toContain('await import("@/integrations/supabase/client")');
    expect(start).not.toContain("auth-attacher\"");
    const rootRoute = read("src/routes/__root.tsx");
    expect(rootRoute).toContain('lazy(() => import("@/components/ui/sonner")');
    expect(rootRoute).toContain("{bare && (");
  });

  it("CMS loader serves stale cache instead of blocking visitors", () => {
    const cms = read("src/lib/cms.functions.ts");
    expect(cms).toContain("Stale-while-revalidate");
    expect(cms).toContain("refreshSiteContent");
  });
});
