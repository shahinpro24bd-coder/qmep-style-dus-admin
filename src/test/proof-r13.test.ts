import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
const sections = readFileSync(join(process.cwd(), "src/components/site/Sections.tsx"), "utf8");
describe("proof r13 heading word spacing", () => {
  it("space sits outside overflow-hidden word spans (trailing space inside collapses visually)", () => {
    expect(sections).not.toContain('{w}{n < words.length - 1 ? " " : ""}');
    expect(sections).toContain('className="svx-word"><span style={{ ["--w" as string]: n }}>{w}</span></span>{n < words.length - 1 ? " " : ""}');
  });
});
