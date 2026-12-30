import { createFileRoute } from "@tanstack/react-router";
import { CareersPage } from "@/components/site/pages/CareersPage";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { title: "Careers at QMEP | MEP Jobs in Dubai" },
      { name: "description", content: "Explore Projects & Operations, MEP Design & BIM, Commercial & Estimation, and HSE & QA/QC career opportunities at QMEP in Dubai, UAE." },
      { property: "og:title", content: "Careers at QMEP — Dubai, UAE" },
      { property: "og:description", content: "Join QMEP's engineering, BIM, estimation and HSE/QA-QC teams across the UAE." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.qmep.ae/careers" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.qmep.ae/careers" }],
  }),
  component: Careers,
});

function Careers() {
  return <CareersPage />;
}