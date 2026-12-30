import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
const css = readFileSync(join(process.cwd(), "src/styles.css"), "utf8");
describe("round 10 looks-wise", () => {
  it("gold-on-gold icons navy, launcher below drawer, footer padding", () => {
    expect(css).toContain(".hx-btn-primary .fa");
    expect(css).toContain(".qm-float{z-index:990}");
    expect(css).toContain("footer{padding-bottom:96px}");
  });
  it("touch zoom visible, marquee no jump, chat height capped", () => {
    expect(css).toContain("@media(hover:none){.pj-zoom");
    expect(css).toContain(".abx-marquee-track{gap:0}");
    expect(css).toContain("max-height:calc(100dvh - 110px)");
  });
});

describe("round 10 P1/P2", () => {
  it("project showcase media cannot inflate over text", () => {
    expect(css).toContain(".pjx-inner{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}");
    expect(css).toContain(".pjx-media{aspect-ratio:auto;min-width:0}");
  });
  it("why proof readable on active card, industries text not hover-only", () => {
    expect(css).toContain(".wcx-card.is-active .wcx-proof{color:rgba(255,255,255,.94)");
    expect(css).toContain(".ind-text{max-height:160px;opacity:1");
  });
  it("heading spacing, service card clean edge, aligned footers", () => {
    expect(css).toContain("padding-right:.04em !important");
    expect(css).toContain(".svc3-card{clip-path:none !important}");
    expect(css).toContain(".svc3-foot{margin-top:auto !important}");
  });
});

describe("deep recheck r12", () => {
  it("FAQ avatar crops logo panel, no contain", () => {
    expect(css).toContain(".fqc-avatar img,.fqc-msg-avatar img{object-fit:cover !important;object-position:left center");
    expect(css).not.toContain("object-fit:contain !important;padding:5px");
  });
});
