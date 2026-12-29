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

describe("qmep.ae review fixes round 2", () => {
  it("every selected project has its own page route", () => {
    expect(read("src/routes/projects_.$slug.tsx")).toContain("selectedProjects.find");
    expect(read("src/components/site/pages/ProjectsPage.tsx")).toContain('to="/projects/$slug"');
    expect(read("src/lib/projects.ts").match(/id: "/g)?.length).toBe(6);
  });
  it("company profile PDF download in header, generated from site content", () => {
    expect(read("src/components/site/Layout.tsx")).toContain("/api/public/company-profile");
    const pdf = read("src/lib/company-profile-pdf.ts");
    expect(pdf).toContain("selectedProjects");
    expect(pdf).not.toMatch(/ISO 9001|DEWA approved|Civil Defence approved/i);
  });
  it("quote form accepts drawings/BOQ with type and size limits", () => {
    expect(read("src/components/site/Sections.tsx")).toContain('accept=".pdf,.xls,.xlsx,.csv,.dwg"');
    const fn = read("src/lib/admin.functions.ts");
    expect(fn).toContain("uploadQuoteAttachment");
    expect(fn).toContain("10 * 1024 * 1024");
    expect(fn).toContain("quote-uploads/");
  });
});
