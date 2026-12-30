import { createFileRoute } from "@tanstack/react-router";
import { AmcPage } from "@/components/site/pages/AmcPage";

export const Route = createFileRoute("/amc")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { title: "AMC & Maintenance Services Dubai | QMEP" },
      { name: "description", content: "DLP support, preventive and corrective O&M and tailored Annual Maintenance Contracts (AMC) for buildings in Dubai and across the UAE." },
      { property: "og:title", content: "DLP, O&M & Annual Maintenance Contracts | QMEP" },
      { property: "og:description", content: "Tailored maintenance programmes ensuring reliability, safety, efficiency and longevity of building services." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.qmep.ae/amc" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.qmep.ae/amc" }],
  }),
  component: Amc,
});

function Amc() {
  return <AmcPage />;
}
