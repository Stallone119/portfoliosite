import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, CheckCircle2 } from "lucide-react";
import { projects, getProjectBySlug } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

interface ProjectPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [project.image],
    },
  };
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const otherProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <section className="pt-32 pb-12 md:pt-40">
        <div className="container-custom">
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary"
          >
            <ArrowLeft size={16} /> Back to Projects
          </Link>

          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            {project.category}
          </p>
          <h1 className="mt-2 text-3xl md:text-5xl font-bold text-primary">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-foreground/70">{project.summary}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                View Live Project <ArrowUpRight size={18} />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Github size={18} /> View Code
              </a>
            )}
          </div>

          <div className="relative mt-12 aspect-video w-full overflow-hidden rounded-2xl shadow-card">
            <Image src={project.image} alt={project.title} fill className="object-cover" priority />
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-custom grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-primary">Overview</h2>
              <p className="mt-4 text-foreground/80">{project.description}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-primary">The Problem</h2>
              <p className="mt-4 text-foreground/80">{project.problem}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-primary">The Solution</h2>
              <p className="mt-4 text-foreground/80">{project.solution}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-primary">Results</h2>
              <ul className="mt-4 space-y-3">
                {project.results.map((result) => (
                  <li key={result} className="flex items-start gap-3 text-foreground/80">
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent" />
                    {result}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card-base p-6">
              <h3 className="font-bold text-primary">Project Details</h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-secondary">Role</dt>
                  <dd className="text-foreground/70">{project.role}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-secondary">Timeline</dt>
                  <dd className="text-foreground/70">{project.timeline}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-secondary">Tech Stack</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span key={tech} className="rounded-full bg-light px-3 py-1 text-xs font-medium text-secondary">
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="card-base p-6 bg-primary text-white">
              <h3 className="font-bold text-white">Have a similar project?</h3>
              <p className="mt-2 text-sm text-white/70">
                Let&apos;s talk about how I can help you build something like this.
              </p>
              <Link href="/contact" className="btn-primary mt-4 w-full">
                Get in Touch <ArrowUpRight size={16} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {otherProjects.length > 0 && (
        <section className="section-padding bg-light/40">
          <div className="container-custom">
            <h2 className="mb-8 text-2xl md:text-3xl font-bold text-primary">More Projects</h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
