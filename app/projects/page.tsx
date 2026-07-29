import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Projects",
  description: `Explore case studies of software, machine learning, and digital strategy projects by ${siteConfig.name}.`,
};

export default function ProjectsPage() {
  return (
    <section className="pt-32 pb-20 md:pt-40">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Portfolio"
          title="Projects & Case Studies"
          description="A collection of software, machine learning, and strategy work — from client engagements to community-driven initiatives."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
