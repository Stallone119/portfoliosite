import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card-base group block overflow-hidden"
    >
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/10" />
      </div>
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">
          {project.category}
        </p>
        <h3 className="mt-2 text-xl font-bold text-primary">{project.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-foreground/70">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-light px-3 py-1 text-xs font-medium text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors group-hover:text-accent">
          View Case Study <ArrowUpRight size={16} />
        </span>
      </div>
    </Link>
  );
}
