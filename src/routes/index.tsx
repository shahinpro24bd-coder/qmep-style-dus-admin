import { createFileRoute } from "@tanstack/react-router";
import { HomeContent } from "@/components/site/HomeContent";
// Poster of Shahin's locked hero worker video (see HomeContent lock note).
import heroPosterAsset from "@/assets/hero-qmep-worker-poster.webp.asset.json";
import { serviceImageUrls } from "@/lib/site";
import { featuredProjectImageUrls } from "@/lib/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MEP Contractor in Dubai Since 2007 | QMEP" },
      { name: "description", content: "Established in 2007 in Dubai, QMEP Electromechanical and Interior Works LLC delivers turnkey MEP, Fire & Life Safety, ELV/BMS, Interior Fit-Out and AMC solutions across the UAE." },
      { property: "og:title", content: "MEP Contractor in Dubai Since 2007 | QMEP" },
      { property: "og:description", content: "Nearly 20 years of MEP & interior fit-out excellence in the UAE: concept & BIM through installation, TAB, handover, DLP, O&M and AMC." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.qmep.ae/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // Fetch the hero cover picture first so the top of the page never shows an empty frame.
    links: [
      { rel: "canonical", href: "https://www.qmep.ae/" },
      { rel: "preload", as: "image", href: heroPosterAsset.url, fetchPriority: "high" },
      // Service cards: fetch early at low priority (hero/CSS/JS first) so
      // the pictures are already loaded before scrolling to Services.
      ...serviceImageUrls.map((href) => ({ rel: "preload", as: "image", href, fetchPriority: "low" as const })),
      // Featured project tabs: same already-loaded rule as services.
      ...featuredProjectImageUrls.map((href) => ({ rel: "preload", as: "image", href, fetchPriority: "low" as const })),
    ],
  }),
  component: HomeContent,
});

