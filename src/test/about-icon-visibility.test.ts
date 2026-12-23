import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// GUARD (Shahin, 2026-12-23: "about er icon ta dekha jacche na"): the About
// "Where Quality Meets Speed" chip bolt sits on a gold tile. A late global
// `.fa{color:#d4af37 !important}` rule turned the bolt gold-on-gold and
// invisible. The scoped navy override must stay.
const css = readFileSync(join(process.cwd(), "src/styles.css"), "utf8");

describe("about chip icon visibility", () => {
  it("keeps the bolt navy on the gold tile, beating the global gold .fa rule", () => {
    expect(css).toMatch(/\.abx-chip-ico \.fa\s*\{[^}]*color:\s*var\(--abx-ink\)\s*!important/);
  });
});
