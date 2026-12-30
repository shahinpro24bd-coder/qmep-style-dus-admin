import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { selectedProjects } from "@/lib/projects";
import { ProjectDetailPage } from "@/components/site/pages/ProjectDetailPage";

export const Route = createFileRoute("/projects_/$slug")({
  loader: ({ params }) => {
    const project = selectedProjects.find((p) => p.id === params.slug);
    if (!project) throw notFound();
    return { slug: project.id };
  },
  head: ({ loaderData }) => {
    const p = selectedProjects.find((x) => x.id === loaderData?.slug);
    const title = p ? `${p.shortTitle} | QMEP Projects` : "Project | QMEP";
    const desc = p ? `${p.overview} Scope: ${p.scope.slice(0, 4).join(", ")}.` : "Selected QMEP project experience in the UAE.";
    const url = `https://www.qmep.ae/projects/${loaderData?.slug ?? ""}`;
    return {
      meta: [
      { name: "robots", content: "index, follow" },
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  notFoundComponent: () => (
    <div className="container py-5 text-center">
      <h1 className="display-5">Project not found</h1>
      <Link to="/projects" className="btn btn-primary mt-3 py-3 px-5">View All Projects</Link>
    </div>
  ),
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useLoaderData();
  return <ProjectDetailPage key={slug} slug={slug} />;
}
