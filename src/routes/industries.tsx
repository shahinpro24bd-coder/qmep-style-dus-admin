import { createFileRoute } from "@tanstack/react-router";
import { IndustriesPage } from "@/components/site/pages/IndustriesPage";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { title: "Industries We Serve | MEP Contractor Dubai | QMEP" },
      { name: "description", content: "Turnkey MEP and interior fit-out solutions across healthcare, residential, hospitality, cultural heritage, commercial, retail and industrial developments in the UAE." },
      { property: "og:title", content: "Industries We Serve | QMEP" },
      { property: "og:description", content: "Multidisciplinary MEP and fit-out expertise tailored to every UAE sector." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.qmep.ae/industries" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.qmep.ae/industries" }],
  }),
  component: Industries,
});

function Industries() {
  return <IndustriesPage />;
}
