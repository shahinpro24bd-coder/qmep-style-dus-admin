import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/components/site/pages/ServicesPage";
import { serviceImageUrls } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "MEP Services in Dubai | Mechanical Electrical Plumbing Fire ELV Interior | QMEP" },
      { name: "description", content: "Comprehensive MEP engineering, HVAC, Electrical, Plumbing & Drainage, Fire & Life Safety, ELV & BMS, Interior Design & Fit-Out, DLP, O&M and AMC in the UAE." },
      { property: "og:title", content: "MEP, Fire Safety, ELV & Interior Fit-Out Services | QMEP" },
      { property: "og:description", content: "Turnkey MEP and interior fit-out from concept design and BIM to testing, commissioning, handover and maintenance." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.qmep.ae/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // Service pictures already loaded before the visitor scrolls to them.
    links: [{ rel: "canonical", href: "https://www.qmep.ae/services" }, ...serviceImageUrls.map((href) => ({ rel: "preload", as: "image", href }))],
  }),
  component: Services,
});

function Services() {
  return <ServicesPage />;
}
