import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = readFileSync(join(process.cwd(), "src/routes/__root.tsx"), "utf8");

// Shahin ordered 2026-12-26: premium favicon from existing Q-check logo,
// navy rounded square, readable at 16px, cache-busted v2 filenames.
describe("favicon v2 (navy Q-check)", () => {
  it("head links ico + 512 png + apple-touch + theme-color", () => {
    expect(root).toContain('href: "/favicon-v2.ico"');
    expect(root).toContain('href: "/favicon-v2.png"');
    expect(root).toContain('href: "/apple-touch-icon-v2.png"');
    expect(root).toContain('{ name: "theme-color", content: "#0a1f44" }');
    expect(root).not.toContain('href: "/favicon.png"');
  });
  it("icon files exist in public/", () => {
    for (const f of ["favicon-v2.ico", "favicon-v2.png", "apple-touch-icon-v2.png", "icon-192-v2.png", "icon-maskable-512-v2.png"]) {
      expect(existsSync(join(process.cwd(), "public", f)), f).toBe(true);
    }
  });
});
