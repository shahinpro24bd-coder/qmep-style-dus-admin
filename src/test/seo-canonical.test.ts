import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");
describe("SEO canonical per page (no visible change)", () => {
  it("root has no homepage canonical forcing duplicates", () => {
    expect(read("../routes/__root.tsx")).not.toContain('rel: "canonical"');
  });
  it.each([["index","https://www.qmep.ae/"],["about","https://www.qmep.ae/about"],["services","https://www.qmep.ae/services"],["projects","https://www.qmep.ae/projects"],["industries","https://www.qmep.ae/industries"],["amc","https://www.qmep.ae/amc"],["careers","https://www.qmep.ae/careers"],["contact","https://www.qmep.ae/contact"]])("%s canonical is itself", (f, url) => {
    expect(read(`../routes/${f}.tsx`)).toContain(`rel: "canonical", href: "${url}"`);
  });
  it("UAE keyword in schema + home description", () => {
    expect(read("../routes/__root.tsx")).toContain("MEP Contractor in Dubai Since 2007");
    expect(read("../routes/__root.tsx")).not.toContain("Best MEP");
    expect(read("../routes/index.tsx")).toContain("MEP Contractor in Dubai Since 2007");
    expect(read("../routes/index.tsx")).not.toContain("Best MEP");
  });
});
