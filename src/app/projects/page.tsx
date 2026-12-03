import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import ProjectsContent from "@/components/page/ProjectsContent";

export const metadata: Metadata = pageMeta({
  title: "Custom Software Projects & Case Studies | Owlsey",
  description:
    "Case studies of web apps, SaaS products, internal tools and integrations Owlsey has built — client work and products of our own, from scope to production.",
  path: "/projects",
  keywords: ["custom software case studies", "software development portfolio", "web application case study", "SaaS case study"],
});

export default function ProjectsPage() {
  return <ProjectsContent />;
}
