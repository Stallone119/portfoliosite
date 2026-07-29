import Link from "next/link";
import { ArrowUpRight, Code2, BrainCircuit, LineChart } from "lucide-react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import TestimonialSlider from "@/components/TestimonialSlider";
import { getFeaturedProjects } from "@/data/projects";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();

  return (
    <>
      <Hero />

      {/* Mini About */}
      <section className="section-padding bg-light/40">
        <div className="container-custom grid gap-12 md:grid-cols-3">
          <div className="md:col-span-1">
            <SectionHeading eyebrow="About Me" title="A builder at heart" align="left" />
          </div>
          <div className="md:col-span-2 space-y-4 text-foreground/80">
            <p>
              I&apos;m an IT graduate who works across the full stack of building things: writing production
              software, applying machine learning to real problems, shaping digital strategy for growing
              businesses, and teaching the next generation of developers.
            </p>
            <p>
              What ties it together is a simple belief: technology should be useful, not just impressive.
              Whether I&apos;m shipping a client&apos;s MVP or mentoring a first-time coder, I aim for clarity,
              craftsmanship, and results you can measure.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:text-accent"
            >
              More about my story <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* What I do */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            eyebrow="What I Do"
            title="Four ways I can help your project succeed"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Code2, title: "Full-Stack Development", desc: "Production-ready web apps built for scale." },
              { icon: BrainCircuit, title: "Machine Learning", desc: "Practical AI features that solve real problems." },
              { icon: LineChart, title: "Digital Strategy", desc: "Data-informed roadmaps and analytics." },
              { icon: ArrowUpRight, title: "Training & Mentorship", desc: "Workshops and 1:1 technical mentoring." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card-base p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light text-primary">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-bold text-primary">{title}</h3>
                <p className="mt-2 text-sm text-foreground/70">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding bg-light/40">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="A snapshot of recent work across web development, machine learning, and digital strategy."
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/projects" className="btn-secondary">
              View All Projects <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading eyebrow="Testimonials" title="What clients & collaborators say" />
          <TestimonialSlider />
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="rounded-2xl bg-primary px-8 py-16 text-center md:px-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Have a project in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              I&apos;m currently taking on new freelance and contract work. Let&apos;s talk about how I can
              help bring your idea to life.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">
                Get in Touch <ArrowUpRight size={18} />
              </Link>
              <Link href="/services" className="btn-secondary !border-white !text-white hover:!bg-white hover:!text-primary">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
