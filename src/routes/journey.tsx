import { createFileRoute } from "@tanstack/react-router";
import { JourneyPage } from "@/components/site/pages/JourneyPage";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { title: "Our Journey Since 2007 | QMEP Dubai" },
      { name: "description", content: "QMEP journey since 2007 in Dubai: turnkey MEP and interior fit-out, six integrated services, selected sectors and DLP, O&M & AMC aftercare across the UAE." },
      { property: "og:title", content: "Our Journey Since 2007 | QMEP" },
      { property: "og:description", content: "Established in Dubai in 2007. Nearly 20 years of turnkey MEP delivery across the UAE." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.qmep.ae/journey" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.qmep.ae/journey" }],
  }),
  component: JourneyPage,
});
