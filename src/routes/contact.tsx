import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/pages/ContactPage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { title: "Contact QMEP | MEP Company in Dubai UAE" },
      { name: "description", content: "Contact QMEP in Hor Al Anz, Deira, Dubai (Tel: +971 4 229 7339, Mobile: +971 58 593 3214) for MEP contracting, interior fit-out, O&M and AMC quotations." },
      { property: "og:title", content: "Contact QMEP — Dubai, UAE" },
      { property: "og:description", content: "Office 101-519, Hor Al Anz, Deira, P.O. Box 66916, Dubai, UAE. Request a quotation today." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.qmep.ae/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.qmep.ae/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return <ContactPage />;
}
