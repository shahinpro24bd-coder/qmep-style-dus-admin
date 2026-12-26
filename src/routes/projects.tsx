import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "@/components/site/pages/ProjectsPage";
import { projectImageUrls } from "@/lib/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "MEP Projects in Dubai & UAE | QMEP Portfolio" },
      { name: "description", content: "Explore QMEP's verified UAE projects: Oncology Center Dubai Hospital, Dubai Heritage Village Al Shindagha, 15 Villas Al Lehbab, G+9 Al Warqa, SushiWama Yas Mall and YABA ARZAZ Awqaff Mall." },
      { property: "og:title", content: "Selected Project Portfolio | QMEP" },
      { property: "og:description", content: "Delivering quality across healthcare, cultural heritage, residential and hospitality fit-out projects in the UAE." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.qmep.ae/projects" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // Project cards already loaded before scrolling (same rule as services).
    links: [{ rel: "canonical", href: "https://www.qmep.ae/projects" }, ...projectImageUrls.map((href) => ({ rel: "preload", as: "image", href }))],
  }),
  component: Projects,
});

function Projects() {
  return <ProjectsPage />;
}
