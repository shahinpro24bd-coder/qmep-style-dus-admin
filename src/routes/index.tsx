import { createFileRoute } from "@tanstack/react-router";
import { HomeContent } from "@/components/site/HomeContent";
// Poster of Shahin's locked hero worker video (see HomeContent lock note).
import heroPosterAsset from "@/assets/hero-qmep-worker-poster.webp.asset.json";
import { featuredProjectImageUrls } from "@/lib/projects";
import { faqs } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { title: "MEP Contractor in Dubai Since 2007 | QMEP" },
      { name: "description", content: "QMEP, Dubai MEP contractor since 2007: turnkey mechanical, electrical, plumbing, fire safety, ELV/BMS, interior fit-out and AMC across the UAE." },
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
      // Service + first project pictures render as eager <img>, so React
      // already emits their preloads; manual copies duplicated them.
      // Remaining project tabs are not in the DOM yet: preload low.
      ...featuredProjectImageUrls.slice(1).map((href) => ({ rel: "preload", as: "image", href, fetchPriority: "low" as const })),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: HomeContent,
});

