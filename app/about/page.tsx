import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, Heart, Award } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import SkillCloud from "@/components/SkillCloud";
import TimelineItem from "@/components/TimelineItem";
import TestimonialSlider from "@/components/TestimonialSlider";
import StatCounter from "@/components/StatCounter";
import { experience } from "@/data/skills";
import { achievements, awards } from "@/data/achievements";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name}'s journey as a software developer, machine learning enthusiast, digital strategist, and community leader.`,
};

const values = [
  {
    icon: Target,
    title: "Mission",
    text: "To build accessible, well-crafted software and share knowledge that helps individuals and businesses grow with technology.",
  },
  {
    icon: Eye,
    title: "Vision",
    text: "A future where high-quality software and technical education are within reach of every community, not just well-funded ones.",
  },
  {
    icon: Heart,
    title: "Values",
    text: "Craftsmanship, honesty with clients, continuous learning, and lifting others up as I climb.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-16 md:pt-40">
        <div className="container-custom grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="mb-4 inline-block rounded-full bg-light px-4 py-1 text-sm font-semibold text-secondary">
              About Me
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary">
              The story behind the code
            </h1>
            <div className="mt-6 space-y-4 text-foreground/80">
              <p>
                I&apos;m {siteConfig.name}, an IT graduate based in {siteConfig.location.split(",")[0]}, working at
                the intersection of software engineering, machine learning, and digital strategy. My path started
                with a curiosity about how apps actually work, and grew into building products used by real people.
              </p>
              <p>
                Alongside client work, I founded a community tech hub that has trained over 800 young people in
                coding and digital literacy — because I believe the skills that changed my own trajectory should
                be accessible to more people, not fewer.
              </p>
              <p>
                Today I split my time between freelance development and ML projects, digital strategy consulting
                for small businesses, and mentoring developers earlier in their journey than me.
              </p>
            </div>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=800&q=80"
              alt={`${siteConfig.name} working at a desk`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 400px"
            />
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="section-padding bg-light/40">
        <div className="container-custom grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card-base p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-accent/20 text-accent">
                <Icon size={26} />
              </div>
              <h3 className="mt-5 text-xl font-bold text-primary">{title}</h3>
              <p className="mt-3 text-sm text-foreground/70">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-primary">
        <div className="container-custom grid grid-cols-2 gap-8 md:grid-cols-4">
          {achievements.map((a) => (
            <StatCounter key={a.label} value={a.value} suffix={a.suffix} label={a.label} />
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading eyebrow="Skills" title="Technical & strategic toolkit" />
          <SkillCloud />
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="section-padding bg-light/40">
        <div className="container-custom max-w-3xl">
          <SectionHeading eyebrow="Journey" title="Experience & Education" />
          <div>
            {experience.map((item, i) => (
             <TimelineItem key={item.title} item={item} index={i} isLast={i === experience.length - 1} />
            ))}
          </div>
        </div>
      </section>

      {/* Achievements / Awards */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading eyebrow="Recognition" title="Achievements & Awards" />
          <div className="grid gap-6 sm:grid-cols-2">
            {awards.map((award) => (
              <div key={award.title} className="card-base flex gap-4 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-light text-accent">
                  <Award size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-primary">{award.title}</h3>
                  <p className="text-sm font-medium text-secondary">
                    {award.issuer} · {award.year}
                  </p>
                  <p className="mt-2 text-sm text-foreground/70">{award.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-light/40">
        <div className="container-custom">
          <SectionHeading eyebrow="Testimonials" title="Kind words from collaborators" />
          <TestimonialSlider />
        </div>
      </section>
    </>
  );
}
