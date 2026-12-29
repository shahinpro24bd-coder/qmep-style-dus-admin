import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

// External review fix pack 2026-12-29: dead social links, years claim,
// company-name consistency, chat/WhatsApp overlap, heading word spacing.
describe("qmep.ae review fixes", () => {
  it("no dead social links; real Facebook + YouTube in header and footer", () => {
    const layout = read("src/components/site/Layout.tsx");
    const site = read("src/lib/site.ts");
    expect(layout).not.toContain('href="#"');
    expect(site).toContain("https://youtube.com/@qmepuae");
    expect(site).toContain("facebook.com/people/QMEP-Electromechanical-And-Interior-Works-LLC/61597506310391/");
    expect(layout.match(/company\.facebookHref/g)?.length).toBe(2);
    expect(layout.match(/company\.youtubeHref/g)?.length).toBe(2);
  });
  it("no 20+ years claim; Since 2007 / nearly 20 years only", () => {
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).not.toContain('d="20"');
    expect(home).not.toContain('d="Years of"');
    expect(home).toContain('t: "Established 2007"');
  });
  it("visible company name is one consistent form", () => {
    for (const f of ["src/components/site/HomeContent.tsx", "src/components/site/pages/AboutPage.tsx", "src/lib/projects.ts"]) {
      expect(read(f)).not.toContain("QMEP Electromechanical Works LLC");
    }
  });
  it("animated headings keep real spaces between words", () => {
    expect(read("src/components/site/Reveal.tsx")).toContain('n < words.length - 1 ? " " : ""');
    expect(read("src/components/site/Sections.tsx").match(/words\.length - 1 \? " " : ""/g)?.length).toBeGreaterThanOrEqual(6);
  });
  it("desktop chat toggle clears the WhatsApp stack", () => {
    const css = read("src/styles.css");
    expect(css).toContain(".qm-chat-toggle { bottom: 156px !important;");
  });
});
