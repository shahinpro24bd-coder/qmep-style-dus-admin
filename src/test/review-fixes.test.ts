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
  it("chat and WhatsApp combine into one floating launcher", () => {
    const layout = read("src/components/site/Layout.tsx");
    const css = read("src/styles.css");
    expect(layout).toContain("FloatingLauncher");
    expect(layout).not.toContain('className="m-wa"');
    expect(css).toContain(".qm-float-btn");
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

describe("qmep.ae review fixes round 3 (Gemini 7.9)", () => {
  it("home projects show all six in order, no 03 to 06 numbering gap", () => {
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).toContain("const featuredProjects = selectedProjects;");
    expect(home).not.toContain("selectedProjects[5]!");
    expect(home).toContain('to="/projects/$slug"');
    const codes = [...read("src/lib/projects.ts").matchAll(/code: "(\d+)"/g)].map((m) => m[1]);
    expect(codes).toEqual(["01", "02", "03", "04", "05", "06"]);
  });
  it("authority proof strip is honest process wording, no invented approvals", () => {
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).toContain("Approvals & inspections we coordinate");
    expect(home).not.toMatch(/DEWA approved|Civil Defence approved|ISO certified/i);
  });
  it("service summaries are specific, not one repeated lifecycle phrase", () => {
    const site = read("src/lib/site.ts");
    expect(site.match(/Design, supply/g) ?? []).toHaveLength(0);
    expect(site).toContain("verified by TAB");
    expect(site).toContain("central battery backup");
  });
  it("no duplicate CTA banner on home above quote section and footer", () => {
    expect(read("src/components/site/HomeContent.tsx")).not.toContain("CtaBanner");
  });
  it("BOQ upload magic-checks every accepted type server-side", () => {
    const fn = read("src/lib/admin.functions.ts");
    for (const s of ["%PDF", "0xd0", "AC10", "10 * 1024 * 1024"]) expect(fn).toContain(s);
  });
  it("canonicals point to production qmep.ae and public pages are not noindex", () => {
    expect(read("src/routes/index.tsx")).toContain('rel: "canonical", href: "https://www.qmep.ae/"');
    expect(read("src/routes/index.tsx")).not.toContain("noindex");
  });
});

describe("qmep.ae review fixes round 4 (Gemini 8.2)", () => {
  it("mobile header has one primary Get a Quote; secondary actions in drawer", () => {
    const css = read("src/styles.css");
    expect(css).toContain(".qn-actions .qn-cta { display: inline-flex;");
    const layout = read("src/components/site/Layout.tsx");
    expect(layout).toContain("qn-drawer-quote");
    expect(layout.indexOf("qn-drawer-quote")).toBeLessThan(layout.indexOf("qn-drawer-profile"));
  });
  it("proof sits next to Why claims and project scope, no invented badges", () => {
    const sections = read("src/components/site/Sections.tsx");
    expect(sections).toContain("QA/QC engineers and HSE officers on site");
    expect(sections).not.toMatch(/ISO certified|DEWA approved|Civil Defence approved/i);
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).toContain("scope items delivered");
    expect(home).toContain("pjx-proof-note");
  });
  it("project/process tabs and FAQ expose keyboard and aria state", () => {
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).toContain('aria-controls="pjx-panel"');
    expect(home).toContain("onTabKey");
    const sections = read("src/components/site/Sections.tsx");
    expect(sections).toContain('aria-controls="prx-panel"');
    expect(sections).toContain("aria-expanded={history[history.length - 1] === i}");
    expect(read("src/styles.css")).toContain(".pjx-media { aspect-ratio: 16 / 10; }");
  });
  it("quote form explains private file use beside the upload", () => {
    const sections = read("src/components/site/Sections.tsx");
    expect(sections).toContain('aria-describedby={privacyId}');
    expect(sections).toContain("stored privately");
  });
});

describe("qmep.ae emblem years badge", () => {
  it("20-years emblem image is gone; Since 2007 text badge instead", () => {
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).not.toContain("qmep-20-years-emblem");
    expect(home).not.toContain("emblemAsset");
    expect(home).toContain("abx-emblem-text");
    expect(home).toContain("<strong>2007</strong>");
  });
  it("stale CMS 20 / Years of Excellence badge cannot resurface", () => {
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).toContain("badgeStaleYears");
    expect(home).toContain('get("home.about.badgeNum", "6")');
    expect(home).not.toContain('d="20"');
  });
});

describe("qmep.ae review fixes round 5", () => {
  it("counter can never render negative or odd huge values", () => {
    const home = read("src/components/site/HomeContent.tsx");
    expect(home).toContain("badgeParsed >= 1 && badgeParsed <= 99");
    expect(home).toContain("Math.min(1, Math.max(0, (t - t0) / 1600))");
    expect(home).toContain("Math.min(badgeTarget, Math.max(0,");
  });
  it("social icons are only Facebook, YouTube and WhatsApp", () => {
    const layout = read("src/components/site/Layout.tsx");
    expect(layout).not.toMatch(/fa-linkedin|fa-instagram|fa-twitter|fa-x-twitter/i);
    expect(layout).toContain("fa-facebook-f");
    expect(layout).toContain("fa-youtube");
    expect(layout).toContain("fa-whatsapp");
  });
  it("WhatsApp links carry a prefilled inquiry message", () => {
    const site = read("src/lib/site.ts");
    expect(site).toContain("wa.me/971585933214?text=Hi%20QMEP");
    expect(site).toContain("whatsappAmcHref");
    expect(site).toContain("whatsappCareersHref");
  });
  it("quote, AMC and careers leads are saved separately", () => {
    const sections = read("src/components/site/Sections.tsx");
    expect(sections).toContain('"[AMC Inquiry]"');
    expect(sections).toContain("AMC Inquiry — ${v(\"service\")}");
    expect(read("src/components/site/pages/AmcPage.tsx")).toContain('<QuoteForm variant="amc" />');
    const careers = read("src/components/site/pages/CareersPage.tsx");
    expect(careers).toContain('property_type: "Career Application"');
    expect(careers).toContain("company.whatsappCareersHref");
  });
  it("company profile PDF is one click in header, drawer and footer", () => {
    const layout = read("src/components/site/Layout.tsx");
    expect(layout.match(/\/api\/public\/company-profile/g)?.length).toBeGreaterThanOrEqual(3);
  });
});

describe("qmep.ae A-Z recheck", () => {
  it("journey page is QMEP content, not leftover DUS content", () => {
    expect(read("src/routes/journey.tsx")).toContain("QMEP");
    expect(read("src/routes/journey.tsx")).not.toContain("Dristy");
    expect(read("src/components/site/pages/JourneyPage.tsx")).not.toContain("DUS");
    expect(read("src/components/site/pages/JourneyPage.tsx")).toContain("Established in Dubai");
  });
});

describe("qmep.ae review fixes round 6", () => {
  it("one heading font, no serif hero accent, one headline capitalization", () => {
    const css = read("src/styles.css");
    const round6 = css.slice(css.indexOf("Review fix pack round 6"));
    expect(round6).toContain('"Plus Jakarta Sans"');
    expect(round6).toContain(".hx-accent { text-transform: none;");
    expect(round6).not.toContain("font-family: Georgia");
    expect(read("src/routes/__root.tsx")).toContain("Plus+Jakarta+Sans:wght@400;500;600;700;800");
  });
  it("Main Contractors card label matches the card, stale CMS guarded", () => {
    expect(read("src/components/site/HomeContent.tsx")).toContain('sub: "Coordinated Site Execution"');
    expect(read("src/components/site/HomeContent.tsx")).not.toContain("Healthcare & Institutional");
    expect(read("src/components/site/Sections.tsx")).toContain('"aud.1.sub2"');
  });
  it("logo 20-years panel cropped; only Since 2007 version shows", () => {
    const css = read("src/styles.css");
    expect(css).toContain("aspect-ratio: 595 / 220");
    expect(css).toContain("object-position: left center");
  });
  it("no unsupported Best claim in titles or schema", () => {
    for (const f of ["src/routes/__root.tsx", "src/routes/index.tsx"]) {
      expect(read(f)).not.toContain("Best MEP");
      expect(read(f)).toContain("MEP Contractor in Dubai Since 2007");
    }
  });
  it("social icons stay Facebook + YouTube + WhatsApp only", () => {
    const layout = read("src/components/site/Layout.tsx");
    expect(layout).not.toMatch(/fa-linkedin|fa-instagram|fa-twitter|fa-x-twitter/);
    expect(layout).toContain("fa-facebook-f");
    expect(layout).toContain("fa-youtube");
    expect(layout).toContain("fa-whatsapp");
  });
});
