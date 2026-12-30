import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/site/pages/ProjectsPage";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { title: "MEP Projects in Dubai & UAE | QMEP Portfolio" },
      { name: "description", content: "QMEP UAE project portfolio: Dubai Hospital Oncology Center, Heritage Village, Al Lehbab villas, Al Warqa G+9 and hospitality fit-outs." },
      { property: "og:title", content: "Selected Project Portfolio | QMEP" },
      { property: "og:description", content: "Delivering quality across healthcare, cultural heritage, residential and hospitality fit-out projects in the UAE." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.qmep.ae/projects" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // Eager project <img> tags emit their own preloads (React).
    links: [{ rel: "canonical", href: "https://www.qmep.ae/projects" }],
  }),
  component: Projects,
});

function Projects() {
  return <ProjectsPage />;
}
