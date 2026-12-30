import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site/pages/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { title: "About QMEP | MEP Contractor in Dubai Since 2007" },
      { name: "description", content: "Established in 2007 in Dubai, QMEP brings nearly 20 years of UAE MEP and interior fit-out experience backed by formal Quality, HSE and Sustainability Policies." },
      { property: "og:title", content: "About QMEP Electromechanical and Interior Works LLC" },
      { property: "og:description", content: "Speed and Quality are our core strengths. Read our Vision, Mission and our Quality, HSE and Sustainability Policies." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.qmep.ae/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.qmep.ae/about" }],
  }),
  component: About,
});

function About() {
  return <AboutPage />;
}
